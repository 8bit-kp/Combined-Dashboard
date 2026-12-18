import { pillars } from "@/data/config/score";
import { sourceLabel } from "@/data/config/sources";
import type { CustomerData } from "@/data/mock/schema";
import type { ReportingMonth } from "@/types/customer";
import type { DecisionVM, PillarVM, ScoreVM, SourceStatusVM } from "@/types/executive";
import type { SourceKey } from "@/types/sources";
import { scoreNarrative } from "../narrative";
import { addDaysIso, addMonths, addQuarters, daysBetween, monthEndIso, quarterOf } from "../period";
import { bandFor, scoreForQuarter } from "../score";
import { valueAtOrLast } from "../series";

/** Reports are presented a week after month end; "soon" and "next 90 days" count from then. */
const REPORT_LAG_DAYS = 7;
const SOON_DAYS = 14;

/** Days from the report date to `iso` and how urgent that is (overdue / due within 14 days). */
export function dueState(month: ReportingMonth, iso: string): { daysLeft: number; urgency: "overdue" | "soon" | "normal" } {
  const daysLeft = daysBetween(reportDateFor(month), iso);
  return { daysLeft, urgency: daysLeft < 0 ? "overdue" : daysLeft <= SOON_DAYS ? "soon" : "normal" };
}

/** Live sync status for the given source categories. */
export function sourceStatuses(data: CustomerData, keys: readonly SourceKey[]): SourceStatusVM[] {
  return keys.map((key) => {
    const s = data.sources.find((x) => x.key === key);
    // A category with no connected tool is a Consltek-run input (GRC as a Service): nothing to sync.
    return { key, label: sourceLabel[key], status: s?.status ?? "internal", lastSyncMinutes: s?.lastSyncMinutes ?? 0 };
  });
}

export function reportDateFor(month: ReportingMonth): string {
  return addDaysIso(monthEndIso(month), REPORT_LAG_DAYS);
}

/** Score for the quarter containing `month`, with pillars, last quarter and 6-quarter history. */
export function buildScore(data: CustomerData, month: ReportingMonth): ScoreVM {
  const quarter = quarterOf(month);
  const current = scoreForQuarter(data.score.pillars, quarter);
  const last = scoreForQuarter(data.score.pillars, addQuarters(quarter, -1));
  const pillarVm: PillarVM[] = pillars.map((p) => {
    const now = current?.pillars.find((x) => x.key === p.key);
    const before = last?.pillars.find((x) => x.key === p.key);
    return {
      key: p.key,
      name: p.name,
      weight: p.weight,
      score: now?.score ?? 0,
      target: p.target,
      points: now?.points ?? 0,
      ...(before && now ? { change: now.score - before.score } : {}),
      href: p.href,
    };
  });
  const value = current?.value ?? 0;
  const band = bandFor(value);
  const history = [0, 1, 2, 3, 4, 5]
    .map((k) => addQuarters(quarter, k - 5))
    .flatMap((q) => {
      const s = scoreForQuarter(data.score.pillars, q);
      return s ? [{ quarter: q, value: s.value }] : [];
    });
  return {
    quarter,
    value,
    band: band.band,
    bandLabel: band.label,
    target: data.score.target,
    peerMedian: data.score.peerMedian,
    ...(last ? { lastQuarter: last.value } : {}),
    narrative: scoreNarrative(value, last?.value, pillarVm),
    history,
    pillars: pillarVm,
  };
}

/** Decisions open at the report for `month`, numbered by due date (S01 T01 numbering). */
export function openDecisions(data: CustomerData, month: ReportingMonth): DecisionVM[] {
  return data.decisions
    .filter((d) => d.raised <= month && (d.closedIn === undefined || d.closedIn > month))
    .sort((a, b) => a.decideBy.localeCompare(b.decideBy))
    .map((d, i) => {
      const { daysLeft, urgency } = dueState(month, d.decideBy);
      return {
        id: d.id,
        number: i + 1,
        item: d.item,
        recommendedAction: d.recommendedAction,
        owner: d.owner,
        decideBy: d.decideBy,
        daysLeft,
        urgency,
      };
    });
}

/** Highest-clicking department for `month` (department rates scale with the overall rate). */
export function topDepartment(data: CustomerData, month: ReportingMonth): { name: string; clickRate: number } | undefined {
  const now = valueAtOrLast(data.metrics.phishClickRate, month);
  const end = data.metrics.phishClickRate.values[data.metrics.phishClickRate.values.length - 1] ?? now;
  const top = [...data.departments].sort((a, b) => b.clickRate - a.clickRate)[0];
  return top ? { name: top.name, clickRate: Math.round(((top.clickRate * now) / end) * 10) / 10 } : undefined;
}

// ── Policies (S01 compliance card, S02 governance pillar, S08 policy library) ──

export type PolicyStatus = "overdue" | "due" | "current";

/** Months ahead a review counts as "due" (S08: "Due Jan 2027" three months out). */
export const POLICY_DUE_WINDOW_MONTHS = 3;

export interface PolicyState {
  name: string;
  owner: string;
  lastReviewed: ReportingMonth | null;
  nextDue: ReportingMonth | null;
  status: PolicyStatus;
  key: boolean;
}

/** Status of every policy at `month`: overdue when the next review month has passed, due within the window, else current. */
export function policyStates(data: CustomerData, month: ReportingMonth): PolicyState[] {
  return data.compliance.policies.map((p) => {
    const last = [...p.reviews].filter((r) => r <= month).pop() ?? null;
    const nextDue = last ? addMonths(last, p.cycleMonths) : null;
    const status: PolicyStatus = !nextDue || nextDue < month ? "overdue" : nextDue <= addMonths(month, POLICY_DUE_WINDOW_MONTHS) ? "due" : "current";
    return { name: p.name, owner: p.owner, lastReviewed: last, nextDue, status, key: p.key ?? false };
  });
}

/** Policies reviewed in the calendar year of `month`, up to and including `month` (S01 "reviewed this year"). */
export function policiesReviewedThisYear(data: CustomerData, month: ReportingMonth): { reviewed: number; total: number } {
  const jan = `${month.slice(0, 4)}-01` as ReportingMonth;
  const reviewed = data.compliance.policies.filter((p) => p.reviews.some((r) => r >= jan && r <= month)).length;
  return { reviewed, total: data.compliance.policies.length };
}

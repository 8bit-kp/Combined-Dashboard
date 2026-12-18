import { methodologyNotes, pillars, scoreBands, type PillarKey } from "@/data/config/score";
import { sourceLabel } from "@/data/config/sources";
import type { CustomerData } from "@/data/mock/schema";
import type { DashboardContext, ReportingMonth } from "@/types/customer";
import type { ImprovementActionVM, PillarBuildVM, SecurityScoreVM } from "@/types/security-score";
import type { QuarterKey } from "@/types/series";
import { formatDurationHours, formatNumber, formatPercent } from "../format";
import { addMonths, quarterOf } from "../period";
import { bandFor, scoreForQuarter } from "../score";
import { valueAtOrLast, windowAt } from "../series";
import { fixtureFor } from "./fixtures";
import { buildScore, openDecisions, policiesReviewedThisYear, topDepartment } from "./shared";

function plural(n: number, one: string, many = `${one}s`): string {
  return `${formatNumber(n)} ${n === 1 ? one : many}`;
}

/** "Biggest driver this quarter" for each pillar, read from the month's facts. */
function driverFor(key: PillarKey, data: CustomerData, month: ReportingMonth, endpoints: number): string {
  const v = (s: Parameters<typeof valueAtOrLast>[0]) => valueAtOrLast(s, month);
  switch (key) {
    case "identity":
      return `MFA at ${formatPercent(v(data.metrics.mfaAdoption), 1)}; ${plural(v(data.indicators.privilegedAccounts), "privileged account")}`;
    case "endpoint": {
      const edr = v(data.metrics.edrCoverage);
      const enrolled = Math.floor((edr / 100) * endpoints + 1e-9);
      const unmanaged = v(data.indicators.unmanagedDevices);
      return `${enrolled === endpoints ? "Full EDR coverage" : `EDR on ${formatNumber(enrolled)} of ${formatNumber(endpoints)} endpoints`}; ${plural(unmanaged, "unmanaged device")} found`;
    }
    case "vulnerability":
      return `${plural(v(data.detail.openCritical), "critical")} and ${plural(v(data.detail.openHigh), "high-severity finding")} open`;
    case "human": {
      const top = topDepartment(data, month);
      return top ? `${top.name} click rate ${formatPercent(top.clickRate, 1)}` : `Click rate ${formatPercent(v(data.metrics.phishClickRate), 1)}`;
    }
    case "detection": {
      const breaches = windowAt(data.metrics.incidents, month).reduce((a, p) => a + p.value, 0);
      return `MTTD ${formatDurationHours(v(data.metrics.mttd))}; ${breaches === 0 ? "no breaches in 12 months" : `${plural(breaches, "breach", "breaches")} in 12 months`}`;
    }
    case "governance":
      return `${policiesReviewedThisYear(data, month).reviewed} of ${data.compliance.policies.length} policies reviewed; backup success ${formatPercent(v(data.indicators.backupSuccess), 1)}`;
  }
}

/** S02 view model. The quarter is the one containing the selected month (Q-06). */
export async function getSecurityScore(ctx: DashboardContext): Promise<SecurityScoreVM> {
  const { customer, month } = ctx;
  const data = fixtureFor(customer);
  const score = buildScore(data, month);
  const endpoints = data.services.endpointsByOs.windows + data.services.endpointsByOs.macos + data.services.endpointsByOs.servers;

  const pillarsVm: PillarBuildVM[] = score.pillars.map((p) => {
    const def = pillars.find((d) => d.key === p.key);
    // Integer tenths (weight % × score / 10) so displayed points are exact: 15 × 69 = 1035 → 10.4.
    const weightPct = Math.round(p.weight * 100);
    const tenths = Math.round((weightPct * p.score) / 10);
    return {
      ...p,
      points: tenths / 10,
      maxPoints: weightPct,
      sources: (def?.sources ?? []).map((k) => sourceLabel[k]),
      driver: driverFor(p.key as PillarKey, data, month, endpoints),
    };
  });
  // Remainder from the displayed points (in tenths) so the parts add to exactly 100.
  const earnedTenths = pillarsVm.reduce((a, p) => a + Math.round(p.points * 10), 0);

  const startQuarter: QuarterKey = data.score.pillars.identity.start;
  const onboarding = { quarter: startQuarter, value: scoreForQuarter(data.score.pillars, startQuarter)?.value ?? score.value };

  // Bands, highest last for a left-to-right scale.
  const asc = [...scoreBands].sort((a, b) => a.min - b.min);
  const bands = asc.map((b, i) => ({
    band: b.band,
    label: b.label.replace(" posture", ""),
    min: b.min,
    max: (asc[i + 1]?.min ?? 101) - 1,
    current: b.band === score.band,
  }));
  const next = asc.find((b) => b.min > score.value);

  // Open improvement actions, linked to open leadership decisions by their S01 number.
  const decisions = openDecisions(data, month);
  const actions: ImprovementActionVM[] = data.score.improvementActions
    .filter((a) => a.raised <= month && (a.doneIn === undefined || a.doneIn > month))
    .sort((a, b) => b.impact - a.impact)
    .map((a) => {
      const d = a.decisionId ? decisions.find((x) => x.id === a.decisionId) : undefined;
      return {
        id: a.id,
        impact: a.impact,
        title: a.title,
        link: d ? { kind: "decision", number: d.number } : { kind: "owner", owner: a.owner ?? "Leadership" },
      };
    });
  const projectedValue = Math.min(100, Math.floor(score.value + actions.reduce((a, x) => a + x.impact, 0)));

  const b = data.score.benchmark;
  return {
    month,
    score,
    onboarding,
    ...(next ? { nextBand: { label: next.label.replace(" posture", ""), gap: next.min - score.value } } : {}),
    nextReview: addMonths(`${quarterOf(month).slice(0, 4)}-${String((Number(quarterOf(month).slice(-1)) - 1) * 3 + 1).padStart(2, "0")}` as ReportingMonth, 3),
    bands,
    pillars: pillarsVm,
    notEarned: Math.max(0, 1000 - earnedTenths) / 10,
    actions,
    ...(actions.length > 0 ? { projected: { value: projectedValue, bandLabel: bandFor(projectedValue).label.replace(" posture", "") } } : {}),
    benchmark: {
      cohort: b.cohort,
      rows: [
        { id: "customer", label: customer.shortName, value: score.value, isCustomer: true },
        { id: "top", label: "Top quartile", value: b.topQuartile, isCustomer: false },
        { id: "median", label: "Peer median", value: data.score.peerMedian, isCustomer: false },
        { id: "bottom", label: "Bottom quartile", value: b.bottomQuartile, isCustomer: false },
      ],
    },
    methodology: methodologyNotes,
  };
}


import { scorecardMetrics } from "@/data/config/metrics";
import { pillars } from "@/data/config/score";
import { sourceLabel } from "@/data/config/sources";
import type { CustomerData } from "@/data/mock/schema";
import type { DashboardContext, ReportingMonth } from "@/types/customer";
import type { DecisionVM, ExecutiveOverviewVM, IndicatorVM, MetricVM, PillarVM, SourceStatusVM } from "@/types/executive";
import type { ScorecardMetricKey } from "@/types/metrics";
import type { MonthlySeries } from "@/types/series";
import type { SourceKey } from "@/types/sources";
import { formatDateShort, formatDurationHours, formatNumber, formatPercent } from "../format";
import { evaluateMetric, meetsTarget } from "../metrics";
import { plainEnglishSummary, scoreNarrative } from "../narrative";
import { addMonths, addQuarters, daysBetween, monthEndIso, quarterOf } from "../period";
import { bandFor, scoreForQuarter } from "../score";
import { apportion, valueAt, valueAtOrLast, windowAt } from "../series";
import { fixtureFor } from "./fixtures";

/** Reports are presented a week after month end; "soon" and "next 90 days" count from then. */
const REPORT_LAG_DAYS = 7;
const SOON_DAYS = 14;
const UPCOMING_WINDOW_DAYS = 90;

function addDaysIso(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function plural(n: number, one: string, many = `${one}s`): string {
  return `${formatNumber(n)} ${n === 1 ? one : many}`;
}

function sourceStatuses(data: CustomerData, keys: readonly SourceKey[]): SourceStatusVM[] {
  return keys.map((key) => {
    const s = data.sources.find((x) => x.key === key);
    return { key, label: sourceLabel[key], status: s?.status ?? "healthy", lastSyncMinutes: s?.lastSyncMinutes ?? 0 };
  });
}

function incidentTotals(data: CustomerData): MonthlySeries {
  const { policyViolations: pv, nearMisses: nm } = data.detail;
  const breaches = data.metrics.incidents;
  return { start: pv.start, values: pv.values.map((v, i) => v + (nm.values[i] ?? 0) + (breaches.values[i] ?? 0)) };
}

/** Mean of the `n` months before `month`; undefined if none exist. */
function trailingAverage(s: MonthlySeries, month: ReportingMonth, n: number): number | undefined {
  const vals = windowAt(s, addMonths(month, -1), n).map((p) => p.value);
  return vals.length === 0 ? undefined : vals.reduce((a, b) => a + b, 0) / vals.length;
}

function metricContext(key: ScorecardMetricKey, data: CustomerData, month: ReportingMonth, value: number, previous: number | undefined, employees: number, endpoints: number): string {
  const d = data.detail;
  switch (key) {
    case "mfaAdoption": {
      const enrolled = Math.floor((value / 100) * d.mfaAccounts + 1e-9);
      return `${formatNumber(enrolled)} of ${formatNumber(d.mfaAccounts)} accounts`;
    }
    case "patchCritical":
      return `${plural(valueAtOrLast(d.openCritical, month), "open critical")}, ${plural(valueAtOrLast(d.criticalSlaMisses, month), "SLA miss", "SLA misses")}`;
    case "patchHigh": {
      const trend = previous === undefined ? "" : value > previous ? ", trending up" : value < previous ? ", trending down" : ", flat";
      return `${plural(valueAtOrLast(d.openHigh, month), "open high")}${trend}`;
    }
    case "edrCoverage": {
      const enrolled = Math.floor((value / 100) * endpoints + 1e-9);
      return enrolled === endpoints ? `${formatNumber(endpoints)} endpoints enrolled` : `${formatNumber(enrolled)} of ${formatNumber(endpoints)} endpoints enrolled`;
    }
    case "phishClickRate": {
      const yearAgo = valueAt(data.metrics.phishClickRate, addMonths(month, -12));
      if (yearAgo !== undefined) return `was ${formatPercent(yearAgo, 1)} a year ago`;
      const first = data.metrics.phishClickRate.values[0] ?? value;
      return `${formatPercent(first, 1)} at onboarding`;
    }
    case "trainingCompletion": {
      const overdue = Math.floor((1 - value / 100) * employees + 1e-9);
      return overdue === 0 ? "Everyone current" : `${plural(overdue, "employee")} overdue`;
    }
    case "suspiciousReports": {
      if (previous === undefined) return "First month reported";
      if (value > previous) return `up from ${formatNumber(previous)}`;
      const avg = trailingAverage(data.metrics.suspiciousReports, month, 3);
      return avg === undefined ? `down from ${formatNumber(previous)}` : `3-month average ${formatNumber(avg, 1)}`;
    }
    case "mttd":
      return `MTTR ${formatDurationHours(valueAtOrLast(d.mttrHours, month))}`;
    case "incidents":
      return `${plural(valueAtOrLast(d.policyViolations, month), "policy violation")} · ${plural(valueAtOrLast(d.nearMisses, month), "near-miss", "near-misses")}`;
  }
}

/** S01 view model for a customer and month. Async: the Phase 1 API seam. */
export async function getExecutiveOverview(ctx: DashboardContext): Promise<ExecutiveOverviewVM> {
  const { customer, month } = ctx;
  const data = fixtureFor(customer);
  const totals = incidentTotals(data);

  // Score (quarterly)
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
  const scoreValue = current?.value ?? 0;
  const band = bandFor(scoreValue);
  const history = [0, 1, 2, 3, 4, 5]
    .map((k) => addQuarters(quarter, k - 5))
    .flatMap((q) => {
      const s = scoreForQuarter(data.score.pillars, q);
      return s ? [{ quarter: q, value: s.value }] : [];
    });

  // Board metrics
  const metrics: MetricVM[] = scorecardMetrics.map((def) => {
    const s = data.metrics[def.key];
    const value = valueAtOrLast(s, month);
    const previous = valueAt(s, addMonths(month, -1));
    const before = valueAt(s, addMonths(month, -2));
    const trend = def.key === "incidents" ? { value: valueAtOrLast(totals, month), previous: valueAt(totals, addMonths(month, -1)) } : undefined;
    // Trend targets compare with the trailing 3-month average so one flat month doesn't flip status.
    const baseline = def.target.kind === "increase" ? trailingAverage(s, month, 3) : previous;
    const baselineBefore = def.target.kind === "increase" ? trailingAverage(s, addMonths(month, -1), 3) : before;
    const ev = evaluateMetric(def, value, baseline, trend);
    return {
      key: def.key,
      label: def.label,
      prose: def.prose,
      group: def.group,
      unit: def.unit,
      value,
      ...(previous !== undefined ? { previous, wasAtTarget: meetsTarget(def, previous, baselineBefore) } : {}),
      status: ev.status,
      improving: ev.improving,
      direction: ev.direction,
      targetLabel: def.targetLabel,
      context: metricContext(def.key, data, month, value, previous, customer.employees, customer.managedEndpoints),
      history: windowAt(def.key === "incidents" ? totals : s, month),
      historyForm: def.key === "incidents" ? "columns" : "line",
      sources: sourceStatuses(data, def.sources),
      href: def.href,
    };
  });
  const atTarget = metrics.filter((m) => m.status === "green").length;
  const needAttention = metrics.filter((m) => m.status !== "green");

  // Decisions & upcoming
  const reportDate = addDaysIso(monthEndIso(month), REPORT_LAG_DAYS);
  const decisions: DecisionVM[] = data.decisions
    .filter((d) => d.raised <= month && (d.closedIn === undefined || d.closedIn > month))
    .sort((a, b) => a.decideBy.localeCompare(b.decideBy))
    .map((d, i) => {
      const daysLeft = daysBetween(reportDate, d.decideBy);
      return {
        id: d.id,
        number: i + 1,
        item: d.item,
        recommendedAction: d.recommendedAction,
        owner: d.owner,
        decideBy: d.decideBy,
        daysLeft,
        urgency: daysLeft < 0 ? "overdue" : daysLeft <= SOON_DAYS ? "soon" : "normal",
      };
    });
  const horizon = addDaysIso(reportDate, UPCOMING_WINDOW_DAYS);
  const upcoming = data.upcoming
    .filter((u) => u.date > reportDate && u.date <= horizon)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(({ id, date, title, action }) => ({ id, date, title, action }));

  // Additional risk indicators
  const ind = data.indicators;
  const priv = valueAtOrLast(ind.privilegedAccounts, month);
  const privBefore = valueAt(ind.privilegedAccounts, addMonths(month, -3));
  const privChange = privBefore === undefined ? 0 : priv - privBefore;
  const unmanaged = valueAtOrLast(ind.unmanagedDevices, month);
  const underReview = Math.min(unmanaged, valueAtOrLast(ind.unmanagedUnderReview, month));
  const controlsMet = ind.insuranceControls.filter((c) => c.metFrom !== null && c.metFrom <= month);
  const missing = ind.insuranceControls.filter((c) => !controlsMet.includes(c)).map((c) => c.name.toLowerCase());
  const backup = valueAtOrLast(ind.backupSuccess, month);
  const darkWeb = valueAtOrLast(ind.darkWebExposures, month);
  const restoreMonth = addMonths(month, -1);
  const indicators: IndicatorVM[] = [
    {
      id: "backupSuccess",
      label: "Backup success",
      value: backup,
      format: "percent",
      context:
        backup >= 98
          ? `Last restore test passed ${formatDateShort(`${restoreMonth}-${String(ind.restoreTestDay).padStart(2, "0")}`)}`
          : `Below 98% · ${formatPercent(100 - backup, 1)} of jobs failed`,
      tone: backup >= 98 ? "neutral" : "warning",
      href: "/managed-services",
    },
    {
      id: "darkWebExposures",
      label: "Dark web exposures",
      value: darkWeb,
      format: "count",
      context: darkWeb === 0 ? "No exposed credentials found" : `Credentials reset in ${formatDurationHours(valueAtOrLast(ind.credentialResetHours, month))}`,
      tone: darkWeb === 0 ? "good" : "critical",
      href: "/detection-response",
    },
    {
      id: "privilegedAccounts",
      label: "Privileged accounts",
      value: priv,
      format: "count",
      context: privChange === 0 ? "No change since last review" : `${privChange < 0 ? "↓" : "↑"} ${Math.abs(privChange)} since last review`,
      tone: privChange < 0 ? "good" : privChange > 0 ? "critical" : "neutral",
      href: "/protection-controls",
    },
    {
      id: "unmanagedDevices",
      label: "Unmanaged devices found",
      value: unmanaged,
      format: "count",
      context: unmanaged === 0 ? "Everything on the network is managed" : `${formatNumber(unmanaged - underReview)} onboarded, ${formatNumber(underReview)} under review`,
      tone: "neutral",
      href: "/protection-controls",
    },
    {
      id: "cyberInsuranceReadiness",
      label: "Cyber insurance readiness",
      value: controlsMet.length,
      denominator: ind.insuranceControls.length,
      format: "ratio",
      context:
        missing.length === 0
          ? "All insurer controls in place"
          : missing.length === 1
            ? `Missing: ${missing[0]}`
            : `Missing ${missing.length}, incl. ${missing[missing.length - 1]}`,
      tone: missing.length === 0 ? "good" : missing.length > 2 ? "critical" : "warning",
      href: "/compliance",
    },
    {
      id: "emailThreatsBlocked",
      label: "Email threats blocked",
      value: valueAtOrLast(ind.emailThreatsBlocked, month),
      format: "count",
      context: `${plural(valueAtOrLast(ind.maliciousAttachments, month), "malicious attachment")}`,
      tone: "neutral",
      href: "/human-layer",
    },
  ];

  // Vulnerabilities
  const crit = valueAtOrLast(data.detail.openCritical, month);
  const high = valueAtOrLast(data.detail.openHigh, month);
  const ages = apportion(crit + high, data.vulnerabilityAgeWeights);
  const ageLabels = ["Under 7 days", "7–30 days", "30–90 days", "Over 90 days"] as const;

  // Phishing departments (scaled to the month's overall rate)
  const phishNow = valueAtOrLast(data.metrics.phishClickRate, month);
  const phishEnd = data.metrics.phishClickRate.values[data.metrics.phishClickRate.values.length - 1] ?? phishNow;
  const top = [...data.departments].sort((a, b) => b.clickRate - a.clickRate)[0];

  const sv = data.services;
  const endpoints = sv.endpointsByOs.windows + sv.endpointsByOs.macos + sv.endpointsByOs.servers;

  return {
    month,
    reportDate,
    preparedBy: customer.vciso,
    score: {
      quarter,
      value: scoreValue,
      band: band.band,
      bandLabel: band.label,
      target: data.score.target,
      peerMedian: data.score.peerMedian,
      ...(last ? { lastQuarter: last.value } : {}),
      narrative: scoreNarrative(scoreValue, last?.value, pillarVm),
      history,
      pillars: pillarVm,
    },
    summary: {
      total: metrics.length,
      atTarget,
      improving: metrics.filter((m) => m.improving).length,
      needAttention: needAttention.length,
      needAttentionImproving: needAttention.filter((m) => m.improving).length,
    },
    plainEnglish: plainEnglishSummary(metrics, decisions[0]),
    metrics,
    trends: {
      protection: windowAt(data.metrics.mfaAdoption, month).map((p) => ({
        month: p.month,
        mfa: p.value,
        patch: valueAtOrLast(data.metrics.patchCritical, p.month),
      })),
      phishing: windowAt(data.metrics.phishClickRate, month),
      phishingTarget: 5,
      ...(top ? { topDepartment: { name: top.name, clickRate: Math.round(((top.clickRate * phishNow) / phishEnd) * 10) / 10 } } : {}),
    },
    indicators,
    services: {
      slaMet: valueAtOrLast(sv.slaMet, month),
      firstResponseMinutes: valueAtOrLast(sv.firstResponseMinutes, month),
      satisfaction: valueAtOrLast(sv.satisfaction, month),
      ticketsOpened: valueAtOrLast(sv.ticketsOpened, month),
      ticketsResolved: valueAtOrLast(sv.ticketsResolved, month),
      avgResolutionHours: valueAtOrLast(sv.avgResolutionHours, month),
      uptime: valueAtOrLast(sv.uptime, month),
      endpoints,
      endpointsOnline: valueAtOrLast(sv.endpointsOnline, month),
      byOs: sv.endpointsByOs,
    },
    vulnerabilities: {
      critical: crit,
      high,
      medium: valueAtOrLast(data.detail.openMedium, month),
      low: valueAtOrLast(data.detail.openLow, month),
      age: ageLabels.map((label, i) => ({ id: `age-${i}`, label, count: ages[i] ?? 0 })),
    },
    compliance: {
      frameworks: [
        { id: "nist", label: "NIST CSF 2.0", value: valueAtOrLast(data.compliance.nist, month) },
        { id: "cis", label: "CIS Controls v8 · IG2", value: valueAtOrLast(data.compliance.cis, month) },
        { id: "soc2", label: "SOC 2 readiness", value: valueAtOrLast(data.compliance.soc2, month) },
      ],
      policiesReviewed: valueAtOrLast(data.compliance.policiesReviewed, month),
      policiesTotal: data.compliance.policiesTotal,
    },
    decisions,
    upcoming,
    sources: sourceStatuses(data, data.sources.map((s) => s.key)),
  };
}

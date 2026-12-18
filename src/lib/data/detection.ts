import { COVERAGE_BANDS, incidentTypeLabel, MTTR_TARGET_HOURS, tacticRecommendation } from "@/data/config/detection";
import { scorecardMetrics } from "@/data/config/metrics";
import { incidentsFor, type IncidentRecord } from "@/data/mock/incidents";
import type { IncidentType } from "@/data/mock/schema";
import type { DashboardContext, ReportingMonth } from "@/types/customer";
import type { DetectionKpiVM, DetectionVM, FunnelStageVM, IncidentVM, TacticVM } from "@/types/detection";
import type { SourceKey } from "@/types/sources";
import { formatDurationHours, formatMonthLong, formatMonthShort, formatNumber, formatPercent } from "../format";
import { addMonths } from "../period";
import type { RawSearchParams } from "../search-params";
import { meanAt, rangeAt, sumAt, valueAt, valueAtOrLast, windowAt } from "../series";
import { resolveRange } from "./filters";
import { fixtureFor } from "./fixtures";
import { sourceStatuses } from "./shared";

const MTTD_TARGET = (() => {
  const d = scorecardMetrics.find((m) => m.key === "mttd");
  return d && "value" in d.target ? d.target.value : 24;
})();

function plural(n: number, one: string, many = `${one}s`): string {
  return `${formatNumber(n)} ${n === 1 ? one : many}`;
}

/** "1.24 million", "446,000". */
function bigCount(n: number): string {
  return n >= 1_000_000 ? `${formatNumber(Math.round(n / 10_000) / 100, 2)} million` : formatNumber(n);
}

function band(v: number): TacticVM["band"] {
  return v >= COVERAGE_BANDS.strong
    ? { tone: "good", label: "Strong" }
    : v >= COVERAGE_BANDS.partial
      ? { tone: "warning", label: "Partial" }
      : { tone: "critical", label: "Gap" };
}

function joinAnd(items: readonly string[]): string {
  return items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function typeBreakdown(rows: readonly IncidentRecord[]): string {
  const count = (t: IncidentType) => rows.filter((r) => r.type === t).length;
  const parts = [
    count("breach") > 0 ? plural(count("breach"), "confirmed breach", "confirmed breaches") : "",
    count("policy-violation") > 0 ? plural(count("policy-violation"), "policy violation") : "",
    count("near-miss") > 0 ? plural(count("near-miss"), "near-miss", "near-misses") : "",
  ].filter(Boolean);
  return parts.length === 0 ? "Nothing reached incident level" : parts.join(", ");
}

const provenance: { key: SourceKey; provides: string }[] = [
  { key: "siem", provides: "Events, alerts, investigations, response times" },
  { key: "edr", provides: "Endpoint detections" },
  { key: "psa", provides: "Incident tickets" },
  { key: "darkweb", provides: "Exposed credentials" },
];

/** S06 view model for the selected month and ?range. */
export async function getDetectionResponse(ctx: DashboardContext, params: RawSearchParams): Promise<DetectionVM> {
  const { customer, month } = ctx;
  const data = fixtureFor(customer);
  const f = resolveRange(data.dataStart, month, params);
  const n = f.rangeMonths;
  const months: ReportingMonth[] = rangeAt(data.metrics.mttd, month, n).map((p) => p.month);
  const single = n === 1;
  const periodWord = single ? (formatMonthLong(month).split(" ")[0] ?? "") : f.periodLabel;

  // Incidents in range
  const records = months.flatMap((m) => incidentsFor(data, customer.id, m));
  const incidentCount = records.length;

  // KPIs
  const mttd = Math.round(meanAt(data.metrics.mttd, month, n) * 10) / 10;
  // One month compares with a year ago (S06-W01); a range compares with the previous window of the same length.
  const prevWindow = windowAt(data.metrics.mttd, addMonths(month, -n), n);
  const mttdBefore = single
    ? valueAt(data.metrics.mttd, addMonths(month, -12))
    : prevWindow.length === n
      ? Math.round((prevWindow.reduce((a, p) => a + p.value, 0) / n) * 10) / 10
      : undefined;
  const mttr = Math.round(meanAt(data.detail.mttrHours, month, n) * 10) / 10;
  const breaches12 = sumAt(data.metrics.incidents, month, 12);
  const lastBreach = [...windowAt(data.metrics.incidents, month)].reverse().find((p) => p.value > 0);
  const darkWeb = sumAt(data.indicators.darkWebExposures, month, n);
  const resetHrs = meanAt(data.indicators.credentialResetHours, month, n);
  const avg = single ? "" : `${n}-month average · `;
  const hist = (s: typeof data.metrics.mttd) => windowAt(s, month).map((p) => p.value);

  const kpis: DetectionKpiVM[] = [
    {
      id: "mttd",
      label: "Mean time to detect",
      value: formatDurationHours(mttd),
      status:
        mttd > MTTD_TARGET
          ? { tone: "critical", label: "Above target" }
          : mttdBefore !== undefined && mttd < mttdBefore
            ? {
                tone: "good",
                label: `Down from ${formatNumber(mttdBefore, 1)}`,
              }
            : { tone: "good", label: "On target" },
      target: `Target <${MTTD_TARGET} hrs`,
      context: `${avg}first activity to SOC alert`,
      history: hist(data.metrics.mttd),
      historyLabel: "Mean time to detect, hours, last 12 months",
    },
    {
      id: "mttr",
      label: "Mean time to respond",
      value: formatDurationHours(mttr),
      status: mttr <= MTTR_TARGET_HOURS ? { tone: "good", label: "On target" } : { tone: "critical", label: "Above target" },
      target: `Target <${MTTR_TARGET_HOURS} hrs`,
      context: `${avg}detection to containment`,
      history: hist(data.detail.mttrHours),
      historyLabel: "Mean time to respond, hours, last 12 months",
    },
    {
      id: "breaches",
      label: "Confirmed breaches",
      value: formatNumber(breaches12),
      status: breaches12 === 0 ? { tone: "good", label: "On target" } : { tone: "critical", label: "Target is zero" },
      context: lastBreach ? `Last 12 months · most recent ${formatMonthShort(lastBreach.month)}` : "Last 12 months",
    },
    {
      id: "incidents",
      label: single ? "Incidents this month" : `Incidents · ${n} months`,
      value: formatNumber(incidentCount),
      status: incidentCount === 0 ? { tone: "good", label: "None" } : { tone: "neutral", label: "All closed" },
      context: typeBreakdown(records),
    },
    {
      id: "darkweb",
      label: "Dark web exposures",
      value: formatNumber(darkWeb),
      status:
        darkWeb === 0
          ? { tone: "good", label: "None found" }
          : {
              tone: "warning",
              label: `Reset in ${formatDurationHours(resetHrs)}`,
            },
      context: darkWeb === 0 ? "No exposed credentials found" : single ? "Credentials found and reset" : `Found and reset over ${n} months`,
    },
  ];

  // Funnel (C27)
  const events = sumAt(data.detection.events, month, n);
  const alerts = sumAt(data.detection.alerts, month, n);
  const investigated = sumAt(data.detection.investigated, month, n);
  const stages: FunnelStageVM[] = [
    { id: "events", label: "Security events collected", value: events },
    { id: "alerts", label: "Alerts raised", value: alerts },
    {
      id: "investigated",
      label: "Investigated by Consltek SOC",
      value: investigated,
    },
    { id: "incidents", label: "Confirmed incidents", value: incidentCount },
  ];
  const autoResolved = alerts > 0 ? Math.round(((alerts - investigated) / alerts) * 100) : 0;

  // Coverage (C28)
  const tactics: TacticVM[] = data.detection.tactics.map((t) => {
    const v = valueAtOrLast(t.coverage, month);
    return { id: t.key, label: t.label, value: v, band: band(v) };
  });
  const gaps = tactics.filter((t) => t.band.label === "Gap").sort((a, b) => a.value - b.value);
  const partial = tactics.filter((t) => t.band.label === "Partial");
  const weakest = [...tactics].sort((a, b) => a.value - b.value)[0];
  const coverageTitle =
    gaps.length > 2
      ? `${gaps.length} of ${tactics.length} tactics below ${COVERAGE_BANDS.partial}%; ${gaps[0]?.label.toLowerCase()} weakest`
      : gaps.length > 0
        ? `${joinAnd(gaps.map((g, i) => (i === 0 ? g.label : g.label.toLowerCase())))} ${gaps.length === 1 ? "is the gap" : "are the gaps"}`
        : partial.length > 0
          ? `No gaps; ${plural(partial.length, "tactic")} partly covered`
          : "Strong coverage across every tactic";
  const coverageNote = !weakest
    ? ""
    : weakest.value >= COVERAGE_BANDS.strong
      ? `Every tactic is at ${COVERAGE_BANDS.strong}% or better; the lowest is ${weakest.label.toLowerCase()} at ${weakest.value}%.`
      : `${weakest.label} is the weakest area. ${tacticRecommendation[weakest.id] ?? ""}`.trim();

  // Incident log (T06)
  const rows: IncidentVM[] = records
    .map((r) => ({
      id: r.id,
      date: r.date,
      type: r.type,
      typeLabel: incidentTypeLabel[r.type],
      summary: r.summary,
      severity: r.severity,
      containMinutes: r.containMinutes,
      containLabel: formatDurationHours(r.containMinutes / 60),
      status: "Closed",
    }))
    .sort((a, b) => (single ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
  const breachRows = rows.filter((r) => r.type === "breach").length;
  const incidentsTitle =
    rows.length === 0
      ? "Nothing reached incident level"
      : breachRows > 0
        ? `${plural(rows.length, "incident")}, including ${plural(breachRows, "confirmed breach", "confirmed breaches")}`
        : `${plural(rows.length, "incident")}, ${rows.length === 1 ? "contained" : "all contained"}`;

  const statuses = sourceStatuses(
    data,
    provenance.map((p) => p.key),
  );
  return {
    month,
    filters: f,
    provenance: provenance.map((p, i) => ({
      ...(statuses[i] as (typeof statuses)[number]),
      provides: p.provides,
    })),
    kpis,
    funnel: {
      eyebrow: `Alert funnel · ${periodWord}`,
      title: `From ${bigCount(events)} events to ${plural(incidentCount, "incident")}`,
      stages,
      note: `${formatPercent(autoResolved, 0)} of alerts were resolved automatically or triaged as benign by the SOC.`,
    },
    coverage: {
      title: coverageTitle,
      tactics,
      target: COVERAGE_BANDS.strong,
      note: coverageNote,
    },
    incidents: {
      eyebrow: `Incident log · ${periodWord}`,
      title: incidentsTitle,
      rows,
      emptyNote: `No policy violations, near-misses or breaches in ${single ? formatMonthLong(month) : f.periodLabel}.`,
    },
  };
}

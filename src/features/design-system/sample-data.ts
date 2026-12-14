/**
 * Sample values for the design-system showcase only.
 * Drawn from the detailed mock customer profile (docs/data/DATA_DICTIONARY.md); screens use the repository layer instead.
 */
import type { BarListItem } from "@/components/charts/BarList";
import type { LineChartConfig } from "@/components/charts/LineChart";
import type { ColumnDatum } from "@/components/charts/ColumnChart";
import type { GroupedRow } from "@/components/charts/GroupedBarList";
import type { HeatTile } from "@/components/charts/HeatTiles";
import type { FunnelStage } from "@/components/charts/Funnel";
import type { StackedSegment } from "@/components/charts/StackedBar";

export const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"] as const;

export const securityScore = { value: 82, target: 85, previous: 76 } as const;

export const phishingSeries = [18.0, 16.6, 15.0, 14.1, 13.2, 11.0, 10.5, 9.2, 8.3, 7.6, 6.9, 6.2] as const; // est.
export const patchCriticalSeries = [82, 84, 83, 87, 88, 90, 91, 93, 92, 94, 95, 96] as const; // est.
export const mfaSeries = [78, 81, 84, 86, 88, 90, 92, 93, 95, 96, 97, 100] as const; // est.

export const patchTrend = MONTHS.map((m, i) => ({ month: m, critical: patchCriticalSeries[i] ?? 0 }));

export const patchTrendConfig: LineChartConfig = {
  xKey: "month",
  series: [{ key: "critical", label: "Critical within 72h", color: "focus" }],
  valueFormat: "percent",
  yDomain: [75, 100],
  yTicks: [75, 80, 85, 90, 95, 100],
  targets: [{ value: 95, label: "Target 95%" }],
};

/** Critical-severity compliance by device group; the one below target is the focus. */
export const complianceByGroup: BarListItem[] = [
  { id: "net", label: "Network devices", value: 100, meta: "38 devices" },
  { id: "win", label: "Windows workstations", value: 98, meta: "318 devices" },
  { id: "mac", label: "macOS workstations", value: 97, meta: "71 devices" },
  { id: "3p", label: "Third-party apps", value: 95, meta: "64 titles" },
  { id: "srv", label: "Production servers", value: 94, meta: "23 servers" },
  { id: "erp", label: "Legacy ERP", value: 71, meta: "4 servers", tone: "focus" },
];

/* ---------- Task 5 component library samples ---------- */


const QUARTERS = ["Q3 '25", "Q4 '25", "Q1 '26", "Q2 '26", "Q3 '26", "Q4 '26"] as const;
const SCORES = [64, 68, 71, 74, 76, 82] as const;

/** C01 — score history, current quarter highlighted. */
export const scoreColumns: ColumnDatum[] = QUARTERS.map((q, i) => ({
  id: q,
  label: q,
  value: SCORES[i] ?? 0,
  tone: i === QUARTERS.length - 1 ? "focus" : "context",
}));

/** C16 — score history line with target and peer median. */
export const scoreLine = QUARTERS.map((q, i) => ({ quarter: q, score: SCORES[i] ?? 0 }));
export const scoreLineConfig: LineChartConfig = {
  xKey: "quarter",
  series: [{ key: "score", label: "Security score", color: "focus", markers: "all", labels: true }],
  valueFormat: "number",
  yDomain: [55, 100],
  hideYAxis: true,
  targets: [
    { value: 85, label: "Target 85", style: "dashed" },
    { value: 71, label: "Peer median 71", style: "dotted" },
  ],
};

/** C23 — weekly critical patch SLA, met/missed vs 95%. Values est. (~88–97%). */
const WEEKLY = [89, 90, 91, 93, 92, 96, 94, 95, 96, 97, 96, 95, 97] as const; // est.
export const weeklySla: ColumnDatum[] = WEEKLY.map((v, i) => ({
  id: `w${i + 1}`,
  label: `W${i + 1}`,
  longLabel: `Week ${i + 1} of 13`,
  value: v,
  tone: v >= 95 ? "good" : "critical",
  note: v >= 95 ? "Met 95% target" : "Missed 95% target",
}));

/** C04 — managed endpoints by OS. */
export const endpointsByOs: StackedSegment[] = [
  { id: "win", label: "Windows", value: 318, tone: "focus" },
  { id: "mac", label: "macOS", value: 71, tone: "series-1" },
  { id: "srv", label: "Servers", value: 23, tone: "series-2" },
];

/** C19 — EDR agent health (status meaning → status tones). Split est.; total = 412 endpoints. */
export const agentHealth: StackedSegment[] = [
  { id: "ok", label: "Healthy", value: 401, tone: "good" },
  { id: "old", label: "Agent outdated", value: 8, tone: "warning" },
  { id: "silent", label: "Not reporting", value: 3, tone: "critical" },
];

/** C22 — critical vs high compliance by device group. */
export const groupedCompliance: GroupedRow[] = [
  { id: "win", label: "Windows workstations", values: { critical: 98, high: 93 } },
  { id: "mac", label: "macOS workstations", values: { critical: 97, high: 91 } },
  { id: "srv", label: "Production servers", values: { critical: 94, high: 84 } },
  { id: "erp", label: "Legacy ERP", values: { critical: 71, high: 42 } },
  { id: "net", label: "Network devices", values: { critical: 100, high: 88 } },
];

/** C27 — alert funnel. */
export const alertFunnel: FunnelStage[] = [
  { id: "events", label: "security events collected", value: 1_240_000 },
  { id: "alerts", label: "alerts raised", value: 312 },
  { id: "investigated", label: "investigated by Consltek SOC", value: 18 },
  { id: "incidents", label: "confirmed incidents", value: 3, tone: "focus" },
];

/** C28 — ATT&CK coverage. Bands: 85%+ / 75–84% / below 75%. */
const band = (v: number): HeatTile["band"] =>
  v >= 85 ? { tone: "good", label: "Strong" } : v >= 75 ? { tone: "warning", label: "Partial" } : { tone: "critical", label: "Gap" };
export const attackCoverage: HeatTile[] = [
  ["Initial access", 92],
  ["Execution", 88],
  ["Persistence", 81],
  ["Privilege escalation", 76],
  ["Defense evasion", 70],
  ["Credential access", 84],
  ["Lateral movement", 79],
  ["Exfiltration", 73],
].map(([label, value]) => ({ id: String(label), label: String(label), value: Number(value), band: band(Number(value)) }));

/** C31 — risks, counts[likelihood][impact] (0 = Low). 16 total. */
export const riskCounts = [
  [5, 4, 0],
  [2, 3, 1],
  [0, 0, 1],
] as const;

/** C21 — patch SLA bullet bars, per-severity targets. */
export const patchSla: BarListItem[] = [
  { id: "crit", label: "Critical · 72h", value: 96, target: 95, tone: "focus" },
  { id: "high", label: "High · 7 days", value: 87, target: 90, tone: "context" },
  { id: "med", label: "Medium · 30 days", value: 92, target: 85, tone: "context" },
];

/** T04 — open patch findings (prototype rows). */
export interface FindingRow {
  device: string;
  group: string;
  update: string;
  severity: "Critical" | "High";
  ageDays: number;
  sla: "Breached" | "Due soon" | "On track";
  slaDetail: string;
  status: string;
}
export const findings: FindingRow[] = [
  { device: "ERP-APP-01", group: "Legacy ERP", update: "OS cumulative update (Nov)", severity: "Critical", ageDays: 104, sla: "Breached", slaDetail: "Breached", status: "Blocked: vendor upgrade" },
  { device: "ERP-DB-02", group: "Legacy ERP", update: "Database engine security patch", severity: "Critical", ageDays: 4, sla: "Breached", slaDetail: "Breached", status: "Compensating control applied" },
  { device: "FS-03", group: "Production servers", update: "OS cumulative update (Nov)", severity: "Critical", ageDays: 2, sla: "Due soon", slaDetail: "Due in 1 day", status: "Scheduled Sat 2:00 AM" },
  { device: "WS-FIN-117", group: "Workstations · Windows", update: "Browser security update", severity: "Critical", ageDays: 1, sla: "On track", slaDetail: "On track", status: "Pending reboot" },
  { device: "ERP-APP-02", group: "Legacy ERP", update: "Runtime framework update", severity: "High", ageDays: 46, sla: "Breached", slaDetail: "Breached", status: "Blocked: vendor upgrade" },
  { device: "MAC-ENG-22", group: "Workstations · macOS", update: "macOS security response", severity: "High", ageDays: 9, sla: "Breached", slaDetail: "Breached", status: "Device offline 8 days" },
  { device: "FW-EDGE-01", group: "Network devices", update: "Firmware update", severity: "High", ageDays: 5, sla: "Due soon", slaDetail: "Due in 2 days", status: "Change window approved" },
  { device: "WS-OPS-044", group: "Third-party apps", update: "PDF reader update", severity: "High", ageDays: 3, sla: "On track", slaDetail: "On track", status: "Deploying via RMM" },
];

/**
 * Sample values for the design-system showcase only.
 * Drawn from the detailed mock customer profile (docs/data/DATA_DICTIONARY.md); screens use the repository layer instead.
 */
import type { BarListItem } from "@/components/charts/BarList";
import type { LineChartConfig } from "@/components/charts/LineChart";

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

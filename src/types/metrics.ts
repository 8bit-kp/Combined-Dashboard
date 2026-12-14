import type { SourceKey } from "./sources";

export type ScorecardMetricKey =
  | "mfaAdoption"
  | "patchCritical"
  | "patchHigh"
  | "edrCoverage"
  | "phishClickRate"
  | "trainingCompletion"
  | "suspiciousReports"
  | "mttd"
  | "incidents";

export type MetricGroup = "protection" | "human" | "detection";

export type MetricUnit = "percent" | "count" | "hours";

/** How a metric is judged against its target (DATA_DICTIONARY §1.2). */
export type MetricTarget =
  | { kind: "atLeast"; value: number }
  | { kind: "atMost"; value: number }
  /** Trend target: above the trailing 3-month average. */
  | { kind: "increase" }
  /** Must be zero (confirmed breaches). */
  | { kind: "zero" };

export interface MetricDefinition {
  key: ScorecardMetricKey;
  label: string;
  /** Lower-case form used inside generated sentences, e.g. "high-severity patching". */
  prose: string;
  group: MetricGroup;
  unit: MetricUnit;
  target: MetricTarget;
  /** Target as shown to people, e.g. "95%+", "<24 hrs", "Increasing". */
  targetLabel: string;
  sources: readonly SourceKey[];
  /** Drill-down route (Q-05). */
  href: string;
}

export const metricGroupLabel: Record<MetricGroup, string> = {
  protection: "Protection controls",
  human: "Human layer",
  detection: "Detection & response",
};

import type { MetricDefinition } from "@/types/metrics";
import type { RagStatus } from "@/types/status";
import { deriveRag, type MetricDirection } from "./status";

export interface MetricEvaluation {
  status: RagStatus;
  /** Better than the previous month (on the trend series where one is given). */
  improving: boolean;
  /** Which way is good, for deltas. */
  direction: MetricDirection;
}

/**
 * Judge a metric against its target (DATA_DICTIONARY §1.1–1.2).
 * `trend` lets a metric judge improvement on a different series than its headline value
 * (incidents: value = confirmed breaches, trend = all incidents).
 */
export function evaluateMetric(
  def: Pick<MetricDefinition, "target">,
  value: number,
  previous: number | undefined,
  trend?: { value: number; previous: number | undefined },
): MetricEvaluation {
  const t = def.target;
  switch (t.kind) {
    case "atLeast":
      return {
        status: deriveRag({ value, target: t.value, direction: "higher", previous }),
        improving: previous !== undefined && value > previous,
        direction: "higher",
      };
    case "atMost":
      return {
        status: deriveRag({ value, target: t.value, direction: "lower", previous }),
        improving: previous !== undefined && value < previous,
        direction: "lower",
      };
    case "increase": {
      const up = previous !== undefined && value > previous;
      return { status: up ? "green" : "red", improving: up, direction: "higher" };
    }
    case "zero": {
      const tv = trend ?? { value, previous };
      const improving = tv.previous !== undefined && tv.value < tv.previous;
      return { status: value === 0 ? "green" : "red", improving, direction: "lower" };
    }
  }
}

/** True when the metric met its target (used for "newly at target" wins). */
export function meetsTarget(def: Pick<MetricDefinition, "target">, value: number, previous?: number): boolean {
  const t = def.target;
  switch (t.kind) {
    case "atLeast":
      return value >= t.value;
    case "atMost":
      return value <= t.value;
    case "increase":
      return previous !== undefined && value > previous;
    case "zero":
      return value === 0;
  }
}

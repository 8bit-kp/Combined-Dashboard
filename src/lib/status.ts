import type { RagStatus, StatusTone } from "@/types/status";

/** "higher": bigger is better (coverage %). "lower": smaller is better (click rate, MTTD). */
export type MetricDirection = "higher" | "lower";

export interface RagInput {
  value: number;
  target: number;
  direction: MetricDirection;
  /** Previous period value; needed to tell "improving" (amber) from "not improving" (red). */
  previous?: number;
}

/**
 * RAG rule (docs/data/DATA_DICTIONARY.md §1.1):
 * green = meets target · amber = misses target but improving · red = misses target and not improving.
 */
export function deriveRag({ value, target, direction, previous }: RagInput): RagStatus {
  const meets = direction === "higher" ? value >= target : value <= target;
  if (meets) return "green";
  if (previous === undefined) return "red";
  const improving = direction === "higher" ? value > previous : value < previous;
  return improving ? "amber" : "red";
}

export const ragLabel: Record<RagStatus, string> = {
  green: "On target",
  amber: "Improving",
  red: "Needs attention",
};

/** Tone for a change value: favourable movement reads as good, unfavourable as critical. */
export function deltaTone(delta: number, direction: MetricDirection): StatusTone {
  if (delta === 0) return "neutral";
  const favourable = direction === "higher" ? delta > 0 : delta < 0;
  return favourable ? "good" : "critical";
}

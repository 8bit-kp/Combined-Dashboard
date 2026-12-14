/**
 * Mark tones shared by every chart (docs/design/COLOR_SYSTEM.md §5).
 * focus = the one thing the headline is about · context = everything else ·
 * series-1/2 = two-way comparisons · status tones = RAG/severity meaning only (always labelled) ·
 * muted = remainder / "not yet earned".
 */
import type { MarkTone } from "@/types/chart";

export type { MarkTone, ValueFormat } from "@/types/chart";

export const markBg: Record<MarkTone, string> = {
  focus: "bg-focus",
  context: "bg-context",
  "series-1": "bg-series-1",
  "series-2": "bg-series-2",
  good: "bg-good",
  warning: "bg-warning",
  critical: "bg-critical",
  muted: "bg-surface-3",
};

/** CSS colour values, for SVG/Recharts and inline swatches. */
export const markVar: Record<MarkTone, string> = {
  focus: "var(--c-focus)",
  context: "var(--c-context)",
  "series-1": "var(--c-series-1)",
  "series-2": "var(--c-series-2)",
  good: "var(--c-good)",
  warning: "var(--c-warning)",
  critical: "var(--c-critical)",
  muted: "var(--c-surface-3)",
};


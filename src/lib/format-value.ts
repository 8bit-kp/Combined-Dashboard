import type { ValueFormat } from "@/types/chart";
import { formatCompact, formatNumber, formatPercent } from "./format";

/** Format a chart value by its declared format (config-driven, never hardcoded in charts). */
export function formatValue(value: number, format: ValueFormat = "number", fractionDigits?: number): string {
  switch (format) {
    case "percent":
      return formatPercent(value, fractionDigits ?? 2);
    case "compact":
      return formatCompact(value);
    case "number":
      return formatNumber(value, fractionDigits ?? 1);
  }
}

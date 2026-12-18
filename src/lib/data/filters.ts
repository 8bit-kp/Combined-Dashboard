import { DEFAULT_RANGE, PARAM_RANGE, timeRanges, type TimeRangeKey } from "@/data/config/ranges";
import type { ReportingMonth } from "@/types/customer";
import { formatMonthShort } from "../format";
import { addMonths, monthsBetween } from "../period";
import { firstValue, type RawSearchParams } from "../search-params";

export interface ResolvedRange {
  range: TimeRangeKey;
  rangeLabel: string;
  /** Months actually covered (shorter before onboarding). */
  rangeMonths: number;
  /** "Nov 2026" or "Sep 2026 – Nov 2026". */
  periodLabel: string;
  truncated: boolean;
}

/** Resolve ?range against the customer's data window (page-scoped, D-14). Unknown values fall back to the default. */
export function resolveRange(dataStart: ReportingMonth, month: ReportingMonth, params: RawSearchParams): ResolvedRange {
  const raw = firstValue(params[PARAM_RANGE]);
  const range = timeRanges.find((r) => r.value === raw) ?? timeRanges.find((r) => r.value === DEFAULT_RANGE) ?? timeRanges[0];
  const available = monthsBetween(dataStart, month) + 1;
  const months = Math.max(1, Math.min(range.months, available));
  const first = addMonths(month, -(months - 1));
  return {
    range: range.value,
    rangeLabel: range.label,
    rangeMonths: months,
    periodLabel: months === 1 ? formatMonthShort(month) : `${formatMonthShort(first)} – ${formatMonthShort(month)}`,
    truncated: months < range.months,
  };
}

/** Resolve a keyed page filter (?device, ?department); unknown values mean "all". */
export function resolveKey<T extends { key: string }>(items: readonly T[], params: RawSearchParams, param: string): T | undefined {
  const raw = firstValue(params[param]);
  return items.find((i) => i.key === raw);
}

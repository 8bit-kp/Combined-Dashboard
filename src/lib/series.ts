import type { ReportingMonth } from "@/types/customer";
import type { MonthlySeries, MonthPoint, QuarterKey, QuarterlySeries } from "@/types/series";
import { addMonths, addQuarters, monthsBetween, quartersBetween } from "./period";

/** Value for a month, or undefined when the series has no data for it (before onboarding). */
export function valueAt(series: MonthlySeries, month: ReportingMonth): number | undefined {
  const i = monthsBetween(series.start, month);
  return i >= 0 && i < series.values.length ? series.values[i] : undefined;
}

/** Like valueAt, for values the screen cannot render without (falls back to the latest point). */
export function valueAtOrLast(series: MonthlySeries, month: ReportingMonth): number {
  return valueAt(series, month) ?? series.values[series.values.length - 1] ?? 0;
}

/** Up to `n` months ending at `month`, oldest first; shorter when the series starts later. */
export function windowAt(series: MonthlySeries, month: ReportingMonth, n = 12): MonthPoint[] {
  const out: MonthPoint[] = [];
  for (let k = n - 1; k >= 0; k -= 1) {
    const m = addMonths(month, -k);
    const v = valueAt(series, m);
    if (v !== undefined) out.push({ month: m, value: v });
  }
  return out;
}

export function quarterValueAt(series: QuarterlySeries, quarter: QuarterKey): number | undefined {
  const i = quartersBetween(series.start, quarter);
  return i >= 0 && i < series.values.length ? series.values[i] : undefined;
}

export function quarterWindowAt(series: QuarterlySeries, quarter: QuarterKey, n: number): { quarter: QuarterKey; value: number }[] {
  const out: { quarter: QuarterKey; value: number }[] = [];
  for (let k = n - 1; k >= 0; k -= 1) {
    const q = addQuarters(quarter, -k);
    const v = quarterValueAt(series, q);
    if (v !== undefined) out.push({ quarter: q, value: v });
  }
  return out;
}

/** Split `total` into integer parts proportional to `weights` (largest remainder; parts sum to total). */
export function apportion(total: number, weights: readonly number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0) || 1;
  const raw = weights.map((w) => (w / sum) * total);
  const out = raw.map(Math.floor);
  let left = total - out.reduce((a, b) => a + b, 0);
  const order = raw.map((r, i) => ({ i, frac: r - Math.floor(r) })).sort((a, b) => b.frac - a.frac);
  for (const { i } of order) {
    if (left <= 0) break;
    out[i] = (out[i] ?? 0) + 1;
    left -= 1;
  }
  return out;
}

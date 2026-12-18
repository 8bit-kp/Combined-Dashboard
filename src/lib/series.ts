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

/**
 * Like apportion, but no part exceeds its cap; overflow moves to parts with room.
 * Total is clipped to the sum of caps.
 */
export function apportionCapped(total: number, weights: readonly number[], caps: readonly number[]): number[] {
  const out = weights.map(() => 0);
  let left = Math.min(total, caps.reduce((a, b) => a + b, 0));
  // Each pass either places everything or fills at least one part, so n + 1 passes suffice.
  for (let pass = 0; left > 0 && pass <= weights.length; pass += 1) {
    const open = caps.flatMap((c, i) => ((out[i] ?? 0) < c ? [i] : []));
    const w = open.map((i) => weights[i] ?? 0);
    const parts = apportion(left, w.some((x) => x > 0) ? w : open.map(() => 1));
    open.forEach((i, k) => {
      const add = Math.min((caps[i] ?? 0) - (out[i] ?? 0), parts[k] ?? 0);
      out[i] = (out[i] ?? 0) + add;
      left -= add;
    });
  }
  return out;
}

/** Points in the `months`-long window ending at `month` (shorter before onboarding). */
export function rangeAt(series: MonthlySeries, month: ReportingMonth, months: number): MonthPoint[] {
  return windowAt(series, month, months);
}

export function sumAt(series: MonthlySeries, month: ReportingMonth, months: number): number {
  return rangeAt(series, month, months).reduce((a, p) => a + p.value, 0);
}

export function meanAt(series: MonthlySeries, month: ReportingMonth, months: number): number {
  const pts = rangeAt(series, month, months);
  return pts.length === 0 ? valueAtOrLast(series, month) : pts.reduce((a, p) => a + p.value, 0) / pts.length;
}

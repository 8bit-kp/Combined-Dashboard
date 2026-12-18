import { addMonths, monthsBetween } from "@/lib/period";
import type { ReportingMonth } from "@/types/customer";
import type { MonthlySeries } from "@/types/series";

/** Last month with mock data (all customers). */
export const DATA_END: ReportingMonth = "2026-11";

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Deterministic PRNG so server and client render identical mock data. */
function rng(seed: string) {
  let a = hash(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface TrackOptions {
  /** Max ± deviation between anchors (anchors themselves are exact). */
  jitter?: number;
  decimals?: number;
  min?: number;
  max?: number;
}

/**
 * Monthly mock series from `start` to DATA_END: exact values at the anchor months,
 * linear between them, plus small seeded noise. Anchors are the facts from the reference;
 * in-between months are generated (documented in docs/data/MOCK_DATA_GUIDELINES.md).
 */
export function track(seed: string, start: ReportingMonth, anchors: Partial<Record<ReportingMonth, number>>, opts: TrackOptions = {}): MonthlySeries {
  const { jitter = 0, decimals = 0, min = -Infinity, max = Infinity } = opts;
  const length = monthsBetween(start, DATA_END) + 1;
  const points = Object.entries(anchors)
    .map(([m, v]) => ({ i: monthsBetween(start, m as ReportingMonth), v: v as number }))
    .filter((p) => p.i >= 0 && p.i < length)
    .sort((a, b) => a.i - b.i);
  if (points.length === 0) throw new Error(`track(${seed}): no anchors inside the series range`);
  const rand = rng(seed);
  const f = 10 ** decimals;
  const values = Array.from({ length }, (_, i) => {
    const exact = points.find((p) => p.i === i);
    const noise = (rand() * 2 - 1) * jitter;
    if (exact) return exact.v;
    const before = [...points].reverse().find((p) => p.i < i);
    const after = points.find((p) => p.i > i);
    let base: number;
    if (before && after) base = before.v + ((after.v - before.v) * (i - before.i)) / (after.i - before.i);
    else base = (before ?? after)?.v ?? 0;
    return Math.round(Math.min(max, Math.max(min, base + noise)) * f) / f;
  });
  return { start, values };
}

/** A constant series (for values that do not change month to month). */
export function flat(start: ReportingMonth, value: number): MonthlySeries {
  return { start, values: Array.from({ length: monthsBetween(start, DATA_END) + 1 }, () => value) };
}

export { addMonths };

/** Explicit monthly values from `start` (for series read straight off the reference). */
export function series(start: ReportingMonth, values: readonly number[]): MonthlySeries {
  if (monthsBetween(start, DATA_END) + 1 !== values.length) {
    throw new Error(`series(${start}): expected ${monthsBetween(start, DATA_END) + 1} values, got ${values.length}`);
  }
  return { start, values };
}

/** Deterministic random source for generated mock rows (findings, weekly values). */
export function seededRandom(seed: string): () => number {
  return rng(seed);
}

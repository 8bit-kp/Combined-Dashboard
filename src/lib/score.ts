import { pillars, scoreBands, type PillarKey, type ScoreBand } from "@/data/config/score";
import type { QuarterKey, QuarterlySeries } from "@/types/series";
import { quarterValueAt } from "./series";

export interface PillarScore {
  key: PillarKey;
  score: number;
  points: number;
}

/** Pillar scores and the overall score for a quarter (overall = Σ weight × pillar, floored). */
export function scoreForQuarter(series: Record<PillarKey, QuarterlySeries>, quarter: QuarterKey): { value: number; pillars: PillarScore[] } | undefined {
  const out: PillarScore[] = [];
  for (const p of pillars) {
    const s = quarterValueAt(series[p.key], quarter);
    if (s === undefined) return undefined;
    out.push({ key: p.key, score: s, points: p.weight * s });
  }
  const total = out.reduce((a, p) => a + p.points, 0);
  return { value: Math.floor(total + 1e-9), pillars: out };
}

export function bandFor(score: number): { band: ScoreBand; label: string } {
  const b = scoreBands.find((x) => score >= x.min) ?? scoreBands[scoreBands.length - 1];
  return { band: b?.band ?? "critical", label: b?.label ?? "" };
}

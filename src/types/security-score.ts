import type { ScoreBand } from "@/data/config/score";
import type { ReportingMonth } from "./customer";
import type { PillarVM, ScoreVM } from "./executive";
import type { QuarterKey } from "./series";

export interface PillarBuildVM extends PillarVM {
  /** weight × 100: the most points the pillar can add. */
  maxPoints: number;
  sources: string[];
  /** Biggest driver this quarter, generated from the data. */
  driver: string;
}

export interface ImprovementActionVM {
  id: string;
  impact: number;
  title: string;
  link: { kind: "decision"; number: number } | { kind: "owner"; owner: string };
}

export interface SecurityScoreVM {
  month: ReportingMonth;
  score: ScoreVM;
  onboarding: { quarter: QuarterKey; value: number };
  nextBand?: { label: string; gap: number };
  /** First month of the next quarter. */
  nextReview: ReportingMonth;
  bands: { band: ScoreBand; label: string; min: number; max: number; current: boolean }[];
  pillars: PillarBuildVM[];
  notEarned: number;
  actions: ImprovementActionVM[];
  projected?: { value: number; bandLabel: string };
  benchmark: { cohort: string; rows: { id: string; label: string; value: number; isCustomer: boolean }[] };
  methodology: readonly string[];
}

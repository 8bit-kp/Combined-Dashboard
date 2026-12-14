import type { PillarKey } from "@/data/config/score";
import type { ReportingMonth } from "@/types/customer";
import type { ScorecardMetricKey } from "@/types/metrics";
import type { MonthlySeries, QuarterlySeries } from "@/types/series";
import type { SourceSync } from "@/types/sources";

/**
 * Raw per-customer fixture shape. Only facts live here; status, totals, shares,
 * "x of 9" counts, the overall score and narratives are derived in src/lib.
 * Every MonthlySeries starts at `dataStart` and ends at DATA_END (2026-11).
 */
export interface CustomerData {
  /** First month Consltek has data for (onboarding). */
  dataStart: ReportingMonth;
  score: {
    target: number;
    peerMedian: number;
    benchmark: { cohort: string; topQuartile: number; bottomQuartile: number };
    improvementActions: readonly ImprovementAction[];
    /** Per-pillar quarterly scores from the onboarding quarter. */
    pillars: Record<PillarKey, QuarterlySeries>;
  };
  metrics: Record<ScorecardMetricKey, MonthlySeries>;
  /** Supporting facts used for metric context lines. */
  detail: {
    /** In-scope accounts for MFA. */
    mfaAccounts: number;
    openCritical: MonthlySeries;
    openHigh: MonthlySeries;
    openMedium: MonthlySeries;
    openLow: MonthlySeries;
    criticalSlaMisses: MonthlySeries;
    mttrHours: MonthlySeries;
    policyViolations: MonthlySeries;
    nearMisses: MonthlySeries;
  };
  indicators: {
    backupSuccess: MonthlySeries;
    darkWebExposures: MonthlySeries;
    credentialResetHours: MonthlySeries;
    privilegedAccounts: MonthlySeries;
    unmanagedDevices: MonthlySeries;
    unmanagedUnderReview: MonthlySeries;
    emailThreatsBlocked: MonthlySeries;
    maliciousAttachments: MonthlySeries;
    /** Day of month the monthly restore test runs. */
    restoreTestDay: number;
    insuranceControls: readonly InsuranceControl[];
  };
  services: {
    slaMet: MonthlySeries;
    firstResponseMinutes: MonthlySeries;
    satisfaction: MonthlySeries;
    ticketsOpened: MonthlySeries;
    ticketsResolved: MonthlySeries;
    avgResolutionHours: MonthlySeries;
    uptime: MonthlySeries;
    endpointsOnline: MonthlySeries;
    endpointsByOs: { windows: number; macos: number; servers: number };
  };
  /** Relative share of open critical+high findings by age: <7d, 7–30d, 30–90d, >90d. */
  vulnerabilityAgeWeights: readonly [number, number, number, number];
  compliance: {
    nist: MonthlySeries;
    cis: MonthlySeries;
    soc2: MonthlySeries;
    policiesReviewed: MonthlySeries;
    policiesTotal: number;
  };
  /** Click rate per department at DATA_END; other months scale with the overall rate. */
  departments: readonly { name: string; clickRate: number }[];
  decisions: readonly DecisionFixture[];
  upcoming: readonly UpcomingFixture[];
  sources: readonly SourceSync[];
}

/** S02-W04 open action and its estimated score impact. */
export interface ImprovementAction {
  id: string;
  /** Estimated points added to the overall score. */
  impact: number;
  title: string;
  /** Linked leadership decision (S01 T01), if any. */
  decisionId?: string;
  /** Owner when not a leadership decision. */
  owner?: string;
  raised: ReportingMonth;
  doneIn?: ReportingMonth;
}

export interface InsuranceControl {
  name: string;
  /** First month the control was in place; null = still missing. */
  metFrom: ReportingMonth | null;
}

export interface DecisionFixture {
  id: string;
  item: string;
  recommendedAction: string;
  owner: string;
  /** Month the item was raised to leadership. */
  raised: ReportingMonth;
  /** ISO date. */
  decideBy: string;
  /** Month the decision was made; absent while open. */
  closedIn?: ReportingMonth;
}

export interface UpcomingFixture {
  id: string;
  /** ISO date. */
  date: string;
  title: string;
  action: string;
}

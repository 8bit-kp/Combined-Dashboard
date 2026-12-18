import type { ScoreBand } from "@/data/config/score";
import type { ReportingMonth } from "./customer";
import type { MetricGroup, MetricUnit, ScorecardMetricKey } from "./metrics";
import type { MonthPoint, QuarterKey } from "./series";
import type { SourceKey, SourceState } from "./sources";
import type { RagStatus } from "./status";
import type { MetricDirection } from "@/lib/status";

export interface SourceStatusVM {
  key: SourceKey;
  label: string;
  status: SourceState;
  lastSyncMinutes: number;
}

export interface PillarVM {
  key: string;
  name: string;
  weight: number;
  score: number;
  target: number;
  /** weight × score */
  points: number;
  /** Change vs last quarter, if scored then. */
  change?: number;
  href: string;
}

export interface ScoreVM {
  quarter: QuarterKey;
  value: number;
  band: ScoreBand;
  bandLabel: string;
  target: number;
  peerMedian: number;
  lastQuarter?: number;
  narrative: string;
  history: { quarter: QuarterKey; value: number }[];
  pillars: PillarVM[];
}

export interface MetricVM {
  key: ScorecardMetricKey;
  label: string;
  /** Lower-case name for sentences. */
  prose: string;
  group: MetricGroup;
  unit: MetricUnit;
  value: number;
  previous?: number;
  status: RagStatus;
  improving: boolean;
  /** Whether last month met the target (undefined before onboarding). */
  wasAtTarget?: boolean;
  direction: MetricDirection;
  targetLabel: string;
  /** Supporting context, e.g. "412 of 412 accounts". */
  context: string;
  /** 12 months ending at the reporting month (fewer before onboarding). */
  history: MonthPoint[];
  /** Columns for counts of events (incidents), line otherwise. */
  historyForm: "line" | "columns";
  sources: SourceStatusVM[];
  href: string;
}

export interface IndicatorVM {
  id: string;
  label: string;
  value: number;
  format: "percent" | "count" | "ratio";
  denominator?: number;
  context: string;
  /** Tone of the context line; its text always states the meaning. */
  tone: "good" | "critical" | "warning" | "neutral";
  href: string;
}

export interface DecisionVM {
  id: string;
  number: number;
  item: string;
  recommendedAction: string;
  owner: string;
  decideBy: string;
  daysLeft: number;
  urgency: "overdue" | "soon" | "normal";
}

export interface UpcomingVM {
  id: string;
  date: string;
  title: string;
  action: string;
}

export interface ExecutiveOverviewVM {
  month: ReportingMonth;
  /** When the report is presented (7 days after month end). */
  reportDate: string;
  preparedBy: string;
  score: ScoreVM;
  summary: { total: number; atTarget: number; improving: number; needAttention: number; needAttentionImproving: number };
  plainEnglish: string[];
  metrics: MetricVM[];
  trends: {
    protection: { month: ReportingMonth; mfa: number; patch: number }[];
    phishing: MonthPoint[];
    phishingTarget: number;
    topDepartment?: { name: string; clickRate: number };
  };
  indicators: IndicatorVM[];
  services: {
    slaMet: number;
    firstResponseMinutes: number;
    satisfaction: number;
    ticketsOpened: number;
    ticketsResolved: number;
    avgResolutionHours: number;
    uptime: number;
    endpoints: number;
    endpointsOnline: number;
    byOs: { windows: number; macos: number; servers: number };
  };
  vulnerabilities: {
    critical: number;
    high: number;
    medium: number;
    low: number;
    age: { id: string; label: string; count: number }[];
  };
  compliance: {
    frameworks: { id: string; label: string; value: number }[];
    policiesReviewed: number;
    policiesTotal: number;
  };
  decisions: DecisionVM[];
  upcoming: UpcomingVM[];
  sources: SourceStatusVM[];
}

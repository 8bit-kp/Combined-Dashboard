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
    /** Policy library; "reviewed this year" (S01) and policy status (S08) both derive from it. */
    policies: readonly PolicyFixture[];
  };
  /** S03 identity, endpoint and exception facts; S04 reuses the device groups. */
  protection: ProtectionFixture;
  /** Departments at DATA_END. Click and report rates in other months keep the same relation to the overall rate. */
  departments: readonly DepartmentFixture[];
  /** S05 human-layer facts beyond the board metrics. */
  human: HumanFixture;
  /** S06 detection & response facts beyond the board metrics. */
  detection: DetectionFixture;
  /** S07 managed-services facts beyond the S01 service summary. */
  managed: ManagedFixture;
  /** S08 governance facts beyond the S01 compliance card. */
  governance: GovernanceFixture;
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

/** Device groups used by the protection screens' "device group" filter (S03, S04). */
export type DeviceGroupKind = "workstation" | "server" | "network" | "software";

export interface DeviceGroupFixture {
  /** URL value for ?device=. */
  key: string;
  label: string;
  kind: DeviceGroupKind;
  /** Which endpointsByOs bucket the group's devices belong to (EDR-capable groups only). */
  os?: "windows" | "macos" | "servers";
  /** Device count (constant). Absent for "software" groups, which are patch categories, not devices. */
  devices?: number;
  /** Patch compliance at DATA_END; other months keep the same gap to the overall rate. */
  critical: number;
  high: number;
  /** Relative share of the organisation's open critical / high findings. */
  criticalWeight: number;
  highWeight: number;
  /** Relative share of endpoints without an EDR agent (EDR-capable groups). */
  noAgentWeight?: number;
  /** Share of patch deployments for groups without a device count (third-party apps). */
  deployWeight?: number;
  /** Open leadership decision that would fix this group's backlog (S04 alert link). */
  decisionId?: string;
  /** Naming for generated findings: device-name prefixes, number width, and typical missing updates. */
  naming: { prefixes: readonly string[]; digits: number; updates: readonly string[] };
  /** Status used for most breached findings in this group, e.g. "Blocked: vendor upgrade". */
  blockedStatus?: string;
}

/** A reference finding (S04 T04) pinned so the prototype rows appear exactly; the rest are generated. */
export interface PinnedFinding {
  id: string;
  device: string;
  group: string;
  update: string;
  severity: "critical" | "high";
  /** ISO date the finding was detected. */
  detected: string;
  status: string;
}

export interface SecurityExceptionFixture {
  id: string;
  /** Account or device name. */
  subject: string;
  kind: "account" | "device";
  /** Device group key, for device exceptions. */
  group?: string;
  /** Which control the exception waives (MFA exceptions feed the S03 sub-stat). */
  control: "mfa" | "edr" | "patch";
  exception: string;
  compensatingControl: string;
  /** ISO date the exception must be reviewed by. */
  reviewBy: string;
  raised: ReportingMonth;
  closedIn?: ReportingMonth;
}

export interface ProtectionFixture {
  signIn: {
    /** % of in-scope accounts signing in with a passkey / FIDO2 key. */
    passkey: MonthlySeries;
    /** % of in-scope accounts using a phishable method (SMS code or phone call). */
    phishable: MonthlySeries;
    /** Share of the phishable group using phone call rather than SMS. */
    phoneShare: number;
  };
  conditionalAccessPolicies: MonthlySeries;
  riskySignInsBlocked: MonthlySeries;
  /** Quarterly privileged-access review: day of month and the months it runs in (1–12). */
  accessReview: { day: number; months: readonly number[] };
  agentOutdated: MonthlySeries;
  agentNotReporting: MonthlySeries;
  threatsBlocked: MonthlySeries;
  devicesIsolated: MonthlySeries;
  tamperAttempts: MonthlySeries;
  deviceGroups: readonly DeviceGroupFixture[];
  exceptions: readonly SecurityExceptionFixture[];
  /** S04 deployment facts and reference rows. */
  patching: {
    deployed: MonthlySeries;
    failedInstalls: MonthlySeries;
    autoRetried: MonthlySeries;
    pendingReboot: MonthlySeries;
    /** Reference weekly critical SLA values for the 13 weeks ending at `end`; other windows are generated. */
    weeklyCritical?: { end: ReportingMonth; values: readonly number[] };
    pinnedFindings: readonly PinnedFinding[];
  };
}

export interface DepartmentFixture {
  /** URL value for ?department=. */
  key: string;
  name: string;
  /** Simulation click rate at DATA_END (scales with the overall rate in other months). */
  clickRate: number;
  /** Simulation report rate at DATA_END (keeps its gap to the overall rate in other months). */
  reportRate: number;
  /** Employees; departments sum to the customer's employee count. */
  headcount: number;
  /** Relative share of employees overdue on training. */
  overdueWeight: number;
}

export interface TrainingModuleFixture {
  name: string;
  completion: MonthlySeries;
  /** Department the module is assigned to; absent = everyone. */
  department?: string;
}

export interface HumanFixture {
  /** % of recipients who reported the monthly simulated phish. */
  reportRate: MonthlySeries;
  /** Users who clicked 2+ of the last 3 simulations. */
  repeatClickers: MonthlySeries;
  /** Mailboxes the monthly simulation was sent to. */
  simulationRecipients: MonthlySeries;
  /** Modules besides the annual course (which is the trainingCompletion metric). */
  modules: readonly TrainingModuleFixture[];
}

export type IncidentType = "policy-violation" | "near-miss" | "breach";
export type IncidentSeverity = "low" | "medium" | "high";

/** A reference incident pinned to a date; the rest of each month's incidents are generated (data/mock/incidents.ts). */
export interface PinnedIncident {
  date: string;
  type: IncidentType;
  summary: string;
  severity: IncidentSeverity;
  containMinutes: number;
}

export interface AttackTacticFixture {
  key: string;
  label: string;
  /** % of the tactic's techniques with a working detection. */
  coverage: MonthlySeries;
}

export interface DetectionFixture {
  /** Security events collected by the SIEM per month. */
  events: MonthlySeries;
  /** Alerts raised from those events. */
  alerts: MonthlySeries;
  /** Alerts escalated to a SOC investigation. */
  investigated: MonthlySeries;
  tactics: readonly AttackTacticFixture[];
  pinnedIncidents: readonly PinnedIncident[];
}

export type PriorityKey = "p1" | "p2" | "p3" | "p4";

export interface ManagedProjectFixture {
  id: string;
  name: string;
  /** First month the project appears on the roadmap. */
  from: ReportingMonth;
  /** % complete per month (absent for count-based projects). */
  progress?: MonthlySeries;
  /** Waiting on this leadership decision: shows "Awaiting approval" until it closes. */
  decisionId?: string;
  /** Months the project is flagged at risk. */
  atRisk?: readonly ReportingMonth[];
  /** Quarterly activity counted as "N of 4 done" in the calendar year. */
  quarterly?: boolean;
}

export interface ManagedFixture {
  /** Satisfaction survey responses per month. */
  surveyResponses: MonthlySeries;
  /** Open tickets at month end. */
  backlog: MonthlySeries;
  /** Ticket categories; each month's tickets opened are split by these weights. */
  ticketCategories: readonly { key: string; label: string; weight: number }[];
  /** Per-priority SLA met = overall SLA met + offset (capped at 100); average response per month, minutes. */
  priorities: Record<PriorityKey, { metOffset: number; avgResponseMinutes: MonthlySeries }>;
  /** Critical systems; each system's uptime = overall critical uptime + offset (capped at 100). */
  systems: readonly { key: string; name: string; offset: number }[];
  backup: {
    protectedSystems: MonthlySeries;
    /** Recovery time objective, hours. */
    rtoHours: number;
    /** Hours the last restore test took (restore tests run monthly, see indicators.restoreTestDay). */
    lastRestoreHours: MonthlySeries;
    /** Notable job issue per month, ISO date + text. */
    notes: readonly { month: ReportingMonth; text: string }[];
  };
  projects: readonly ManagedProjectFixture[];
  lifecycle: {
    pastWarranty: MonthlySeries;
    osNearEndOfSupport: MonthlySeries;
    /** Devices due for refresh in the next calendar year. */
    refreshNextYear: MonthlySeries;
    avgAgeYears: MonthlySeries;
  };
}

export interface PolicyFixture {
  name: string;
  owner: string;
  /** Review cycle in months (12 annual, 24 biennial). */
  cycleMonths: 12 | 24;
  /** Every review month on record, oldest first; empty = never reviewed. */
  reviews: readonly ReportingMonth[];
  /** Shown on the S08 summary list even when current. */
  key?: boolean;
}

export type FrameworkKey = "nist" | "cis" | "soc2";

export interface RiskFixture {
  title: string;
  /** 0 = low … 2 = high. */
  likelihood: 0 | 1 | 2;
  impact: 0 | 1 | 2;
  opened: ReportingMonth;
  closedIn?: ReportingMonth;
}

export interface GovernanceFixture {
  targets: {
    nist: { value: number; by: string };
    /** SOC 2 Type II audit window, e.g. "Q4 2027". */
    soc2AuditWindow: string;
  };
  /** Per-area offsets from the framework's overall score (each set averages ~0). */
  breakdown: Record<FrameworkKey, readonly { key: string; label: string; offset: number }[]>;
  risks: readonly RiskFixture[];
  vendors: {
    total: MonthlySeries;
    critical: MonthlySeries;
    criticalAssessed: MonthlySeries;
    high: MonthlySeries;
    highAssessed: MonthlySeries;
    contractsWithTerms: MonthlySeries;
    /** Critical vendors without a current SOC 2 report on file. */
    criticalWithoutSoc2: MonthlySeries;
  };
}

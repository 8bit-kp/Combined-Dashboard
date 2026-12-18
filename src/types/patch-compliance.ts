import type { ReportingMonth } from "./customer";
import type { SourceStatusVM } from "./executive";
import type { ProtectionFiltersVM } from "./protection";
import type { StatusTone } from "./status";

export interface PatchKpiVM {
  id: "critical" | "high" | "deployed" | "failed" | "reboot";
  label: string;
  value: string;
  unit?: string;
  status?: { tone: StatusTone; label: string };
  target?: string;
  context: string;
  history?: number[];
  historyLabel?: string;
}

export interface GroupComplianceVM {
  id: string;
  label: string;
  critical: number;
  high: number;
  openCritical: number;
  openHigh: number;
  selected: boolean;
}

export interface WeekVM {
  id: string;
  /** "Sep 1" */
  label: string;
  /** "Sep 1 – Sep 7" */
  longLabel: string;
  value: number;
  met: boolean;
}

export type SlaState = "breached" | "due" | "on-track";

export interface FindingVM {
  id: string;
  device: string;
  groupLabel: string;
  update: string;
  severity: "critical" | "high";
  ageDays: number;
  sla: SlaState;
  /** "Breached" / "Due in 2 days" / "On track". */
  slaLabel: string;
  status: string;
}

export interface PatchComplianceVM {
  month: ReportingMonth;
  filters: ProtectionFiltersVM;
  sources: { vuln: SourceStatusVM; rmm: SourceStatusVM };
  kpis: PatchKpiVM[];
  groups: {
    title: string;
    rows: GroupComplianceVM[];
    targets: { critical: number; high: number };
    alert?: { text: string; decisionNumber?: number };
  };
  weekly: { title: string; weeks: WeekVM[]; target: number; metCount: number; scopeLabel: string };
  findings: { rows: FindingVM[]; shown: number; breached: number };
}

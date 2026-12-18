import type { ReportingMonth } from "./customer";
import type { ProvenanceItemVM } from "./protection";
import type { StatusTone } from "./status";
import type { ResolvedRange } from "@/lib/data/filters";

export interface HumanFiltersVM extends ResolvedRange {
  department: string | null;
  departmentLabel: string;
  departmentOptions: { value: string; label: string }[];
}

export interface HumanKpiVM {
  id: "click" | "report" | "training" | "reports" | "repeat";
  label: string;
  value: string;
  unit?: string;
  status: { tone: StatusTone; label: string };
  target?: string;
  context: string;
  history?: number[];
  historyLabel?: string;
}

export interface DepartmentRateVM {
  id: string;
  label: string;
  value: number;
  band: "within" | "above" | "well-above";
  selected: boolean;
}

export interface CampaignVM {
  month: ReportingMonth;
  theme: string;
  sent: number;
  clicked: number;
  reported: number;
  withinTarget: boolean;
}

export interface HumanLayerVM {
  month: ReportingMonth;
  filters: HumanFiltersVM;
  provenance: ProvenanceItemVM[];
  kpis: HumanKpiVM[];
  departments: { title: string; target: number; rows: DepartmentRateVM[] };
  reportRate: { title: string; points: { month: ReportingMonth; value: number }[]; scopeLabel: string };
  campaigns: { title: string; rows: CampaignVM[]; target: number };
  training: {
    title: string;
    overdue: { id: string; label: string; count: number; headcount: number; selected: boolean }[];
    total: number;
    note: string;
    modules: { id: string; name: string; value: number; scope?: string }[];
  };
}

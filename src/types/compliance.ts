import type { KpiTileData } from "@/components/dashboard/KpiTile";
import type { FrameworkKey } from "@/data/mock/schema";
import type { PolicyStatus } from "@/lib/data/shared";
import type { ReportingMonth } from "./customer";
import type { ProvenanceItemVM } from "./protection";
import type { StatusTone } from "./status";

export interface ComplianceKpiVM extends KpiTileData {
  id: "nist" | "cis" | "soc2" | "policies" | "insurance";
}

export interface PolicyVM {
  id: string;
  name: string;
  owner: string;
  lastReviewed: ReportingMonth | null;
  lastReviewedLabel: string;
  status: PolicyStatus;
  statusLabel: string;
  statusTone: StatusTone;
  /** Sort key: overdue first, then by next due month. */
  rank: string;
}

export interface RiskVM {
  id: string;
  title: string;
  likelihood: 0 | 1 | 2;
  impact: 0 | 1 | 2;
  level: "low" | "medium" | "high";
  opened: ReportingMonth;
  openedLabel: string;
}

export interface ComplianceVM {
  month: ReportingMonth;
  framework: FrameworkKey | null;
  frameworkOptions: { value: string; label: string }[];
  provenance: ProvenanceItemVM[];
  kpis: ComplianceKpiVM[];
  breakdown: { eyebrow: string; title: string; target: number; rows: { id: string; label: string; value: number; gap: boolean }[] };
  risks: { title: string; counts: number[][]; total: number; note: string; rows: RiskVM[] };
  policies: { title: string; rows: PolicyVM[]; shown: number };
  vendors: { title: string; bars: { id: string; label: string; done: number; total: number }[]; note: string; noteTone: StatusTone };
}

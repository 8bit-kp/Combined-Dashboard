import type { IncidentSeverity, IncidentType } from "@/data/mock/schema";
import type { ResolvedRange } from "@/lib/data/filters";
import type { ReportingMonth } from "./customer";
import type { KpiTileData } from "@/components/dashboard/KpiTile";
import type { ProvenanceItemVM } from "./protection";
import type { StatusTone } from "./status";

export interface DetectionKpiVM extends KpiTileData {
  id: "mttd" | "mttr" | "breaches" | "incidents" | "darkweb";
}

export interface FunnelStageVM {
  id: "events" | "alerts" | "investigated" | "incidents";
  label: string;
  value: number;
}

export interface TacticVM {
  id: string;
  label: string;
  value: number;
  band: { tone: StatusTone; label: string };
}

export interface IncidentVM {
  id: string;
  date: string;
  type: IncidentType;
  typeLabel: string;
  summary: string;
  severity: IncidentSeverity;
  containMinutes: number;
  containLabel: string;
  status: string;
}

export interface DetectionVM {
  month: ReportingMonth;
  filters: ResolvedRange;
  provenance: ProvenanceItemVM[];
  kpis: DetectionKpiVM[];
  funnel: { title: string; eyebrow: string; stages: FunnelStageVM[]; note: string };
  coverage: { title: string; tactics: TacticVM[]; target: number; note: string };
  incidents: { title: string; eyebrow: string; rows: IncidentVM[]; emptyNote: string };
}

import type { KpiTileData } from "@/components/dashboard/KpiTile";
import type { ResolvedRange } from "@/lib/data/filters";
import type { ReportingMonth } from "./customer";
import type { ProvenanceItemVM } from "./protection";
import type { StatusTone } from "./status";

export interface ServiceKpiVM extends KpiTileData {
  id: "sla" | "response" | "resolution" | "satisfaction" | "tickets" | "uptime";
}

export interface PrioritySlaVM {
  id: string;
  label: string;
  responseTarget: string;
  avgResponse: string;
  withinResponse: boolean;
  resolutionTarget: string;
  met: number;
  metTone: StatusTone;
}

export interface SystemUptimeVM {
  id: string;
  name: string;
  value: number;
  met: boolean;
}

export interface ProjectVM {
  id: string;
  name: string;
  /** 0–100 for the bar. */
  progress: number;
  progressLabel: string;
  status: { tone: StatusTone; label: string };
}

export interface ManagedServicesVM {
  month: ReportingMonth;
  filters: ResolvedRange;
  provenance: ProvenanceItemVM[];
  kpis: ServiceKpiVM[];
  categories: { title: string; rows: { id: string; label: string; value: number }[] };
  priorities: { title: string; rows: PrioritySlaVM[] };
  uptime: { title: string; target: number; rows: SystemUptimeVM[] };
  backup: { title: string; stats: { id: string; label: string; value: string; tone?: StatusTone }[]; note: string };
  projects: { title: string; rows: ProjectVM[] };
  lifecycle: { title: string; stats: { id: string; label: string; value: string }[] };
}

import type { KpiTileData } from "@/components/dashboard/KpiTile";
import type { SourceState, SyncStatus } from "./sources";
import type { StatusTone } from "./status";

export interface IntegrationKpiVM extends KpiTileData {
  id: "connected" | "healthy" | "attention" | "records";
}

export interface IntegrationRowVM {
  id: string;
  category: string;
  tool: string;
  feeds: string;
  method: string;
  lastSync: string;
  lastSyncMinutes: number;
  status: SyncStatus;
  statusLabel: string;
  statusTone: StatusTone;
  issue?: string;
  ticket?: string;
  records24h: number;
}

export interface FlowTileVM {
  id: string;
  label: string;
  sends: string;
  state: SourceState;
  /** e.g. "2 tools" or "Consltek GRC as a Service". */
  detail?: string;
}

export interface IntegrationsVM {
  status: string | null;
  statusOptions: { value: string; label: string }[];
  kpis: IntegrationKpiVM[];
  flow: FlowTileVM[];
  rows: IntegrationRowVM[];
  totalRows: number;
  tableTitle: string;
  refreshMinutes: number;
}

/** Generic data-source categories (DATA_ARCHITECTURE §3). Vendor names appear only on the Integrations screen. */
export type SourceKey =
  | "vuln"
  | "rmm"
  | "edr"
  | "idp"
  | "email"
  | "awareness"
  | "siem"
  | "psa"
  | "backup"
  | "darkweb"
  | "grc"
  | "pam";

export type SyncStatus = "healthy" | "delayed" | "error";

export interface SourceSync {
  key: SourceKey;
  status: SyncStatus;
  /** Minutes since the last successful sync, at "now" (live status, not month-scoped). */
  lastSyncMinutes: number;
  /** Tool behind the category. Shown only on the Integrations screen (Q-09). */
  tool: string;
  /** Records collected in the last 24 hours. */
  records24h: number;
  /** What is wrong, for a delayed or failing source. */
  issue?: string;
  /** Consltek service ticket tracking the issue. */
  ticket?: string;
}

/** Consltek-run inputs (e.g. GRC as a Service) have no sync to monitor. */
export type SourceState = SyncStatus | "internal";

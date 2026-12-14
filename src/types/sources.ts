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
}

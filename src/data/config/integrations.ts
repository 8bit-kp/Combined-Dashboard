import type { SourceKey } from "@/types/sources";

export type IntegrationKey = Exclude<SourceKey, "grc" | "pam">;

export interface IntegrationCategory {
  /** Category as listed in the connected-tools table (T09). */
  category: string;
  /** Tile in the data-flow diagram; email and awareness share one. */
  group: string;
  /** Short "what it sends" line for the flow tile. */
  sends: string;
  /** Metrics this source feeds (T09). */
  feeds: string;
  method: "API" | "API + log stream";
}

/** S09: what each connected source category feeds (SCREEN_INVENTORY S09-W01, T09). */
export const integrationCategories: Record<IntegrationKey, IntegrationCategory> = {
  vuln: {
    category: "Vulnerability management",
    group: "Vulnerability mgmt",
    sends: "Findings, severity",
    feeds: "Patch compliance, vulnerability exposure, score: Vuln & Patch",
    method: "API",
  },
  rmm: { category: "RMM", group: "RMM", sends: "Devices, patches, uptime", feeds: "Patch deployment, endpoints, uptime, device lifecycle", method: "API" },
  edr: { category: "EDR / XDR", group: "EDR / XDR", sends: "Coverage, threats", feeds: "EDR coverage, threats blocked, agent health", method: "API" },
  idp: {
    category: "Identity provider",
    group: "Identity provider",
    sends: "MFA, sign-ins",
    feeds: "MFA adoption, sign-in methods, risky sign-ins, privileged accounts",
    method: "API",
  },
  email: {
    category: "Email security",
    group: "Email & awareness",
    sends: "Phishing, training",
    feeds: "Threats blocked, suspicious emails reported",
    method: "API",
  },
  awareness: {
    category: "Security awareness",
    group: "Email & awareness",
    sends: "Phishing, training",
    feeds: "Phishing click and report rates, training completion",
    method: "API",
  },
  siem: {
    category: "SIEM / MDR",
    group: "SIEM / MDR",
    sends: "Alerts, incidents",
    feeds: "MTTD, MTTR, alerts, incidents, ATT&CK coverage",
    method: "API + log stream",
  },
  psa: { category: "PSA / ticketing", group: "PSA", sends: "Tickets, SLAs", feeds: "Tickets, SLAs, satisfaction, projects", method: "API" },
  backup: { category: "Backup", group: "Backup", sends: "Jobs, restores", feeds: "Backup success, restore tests", method: "API" },
  darkweb: { category: "Dark web monitoring", group: "Dark web monitoring", sends: "Exposed credentials", feeds: "Exposed credentials", method: "API" },
};

/** Consltek-run input shown in the flow diagram; not a customer connection. */
export const consltekInput = { group: "GRC", sends: "Controls, policies", note: "Consltek GRC as a Service" } as const;

/** Platform stages of the data-flow diagram. */
export const platformStages = [
  {
    id: "platform",
    title: "Consltek data platform",
    body: "Collects via API every 15 min, normalizes, keeps 24 months",
    extra: { title: "Correlation", body: "e.g. vuln findings matched to RMM device records" },
  },
  { id: "engine", title: "Consltek Security Score engine", body: "Weights 6 pillars, scores daily" },
  { id: "dashboard", title: "This dashboard", body: "Executive view + drill-downs, monthly board report" },
] as const;

/** Categories a customer can ask Consltek to connect next ("+ Add integration"). */
export const availableIntegrations = [
  { key: "pam", label: "Privileged access management", feeds: "Privileged accounts, session recording, vaulting" },
  { key: "cloud", label: "Cloud posture (Microsoft 365, Azure, AWS)", feeds: "Misconfigurations, secure score" },
  { key: "firewall", label: "Firewall / network", feeds: "Blocked connections, VPN sign-ins" },
  { key: "asset", label: "Asset discovery", feeds: "Unmanaged devices, software inventory" },
] as const;

export const PARAM_SOURCE_STATUS = "status";
export const STATUS_ATTENTION = "attention";
export const STATUS_HEALTHY = "healthy";

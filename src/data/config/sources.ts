import type { SourceKey } from "@/types/sources";

/** Display labels for source categories (generic, vendor-neutral). */
export const sourceLabel: Record<SourceKey, string> = {
  vuln: "Vulnerability mgmt",
  rmm: "RMM",
  edr: "EDR / XDR",
  idp: "Identity provider",
  email: "Email security",
  awareness: "Security awareness",
  siem: "SIEM / MDR",
  psa: "PSA / ticketing",
  backup: "Backup",
  darkweb: "Dark web monitoring",
  grc: "GRC",
  pam: "PAM",
};

/** How often connected sources refresh (S01-W14, S09). */
export const refreshIntervalMinutes = 15;

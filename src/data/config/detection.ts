/** S06 thresholds and wording (config, not data). */

/** Mean time to respond (detection → containment) target, hours. */
export const MTTR_TARGET_HOURS = 4;

/** ATT&CK coverage bands (C28): strong ≥ 85, partial 75–84, gap < 75. */
export const COVERAGE_BANDS = { strong: 85, partial: 75 } as const;

/** Standard next step per ATT&CK tactic, shown when the tactic is the weakest. */
export const tacticRecommendation: Record<string, string> = {
  "initial-access": "Recommend sandboxing attachments from external senders.",
  execution: "Recommend application control on servers.",
  persistence: "Recommend alerting on new scheduled tasks and services.",
  "privilege-escalation": "Recommend alerting on changes to admin groups.",
  "defense-evasion": "Recommend enabling script-block logging on servers.",
  "credential-access": "Recommend credential-theft protection on workstations.",
  "lateral-movement": "Recommend restricting remote admin between workstations.",
  exfiltration: "Recommend alerting on large uploads to unapproved cloud storage.",
};

export const incidentTypeLabel = { "policy-violation": "Policy violation", "near-miss": "Near-miss", breach: "Confirmed breach" } as const;

import type { SourceKey } from "@/types/sources";

/** Consltek Security Score methodology (DATA_DICTIONARY §4). */
export type PillarKey = "identity" | "endpoint" | "vulnerability" | "human" | "detection" | "governance";

export interface PillarDefinition {
  key: PillarKey;
  name: string;
  /** Share of the overall score; weights sum to 1. */
  weight: number;
  /** Pillar target (Q-12: 85 for every pillar). */
  target: number;
  /** Source categories feeding the pillar (T02). */
  sources: readonly SourceKey[];
  href: string;
}

export const pillars = [
  { key: "identity", name: "Identity & Access", weight: 0.2, target: 85, sources: ["idp", "pam"], href: "/protection-controls" },
  { key: "endpoint", name: "Endpoint Protection", weight: 0.15, target: 85, sources: ["edr", "rmm"], href: "/protection-controls" },
  { key: "vulnerability", name: "Vulnerability & Patch", weight: 0.2, target: 85, sources: ["vuln", "rmm"], href: "/protection-controls/patch-compliance" },
  { key: "human", name: "Human Risk", weight: 0.15, target: 85, sources: ["awareness", "email"], href: "/human-layer" },
  { key: "detection", name: "Detection & Response", weight: 0.15, target: 85, sources: ["siem", "psa"], href: "/detection-response" },
  { key: "governance", name: "Governance & Resilience", weight: 0.15, target: 85, sources: ["grc", "backup"], href: "/compliance" },
] as const satisfies readonly PillarDefinition[];

export type ScoreBand = "critical" | "developing" | "strong" | "advanced";

/** Lower bound of each band, highest first. */
export const scoreBands: readonly { band: ScoreBand; min: number; label: string }[] = [
  { band: "advanced", min: 85, label: "Advanced posture" },
  { band: "strong", min: 70, label: "Strong posture" },
  { band: "developing", min: 50, label: "Developing posture" },
  { band: "critical", min: 0, label: "Critical posture" },
];

/** S02-W06 methodology notes (shown as written). */
export const methodologyNotes: readonly string[] = [
  "Scores refresh daily from connected tools; the quarterly score is the figure reported to the board.",
  "Each pillar combines coverage (is the control everywhere?), effectiveness (does it work?) and timeliness (how fast are gaps closed?).",
  "Pillar weights follow the Consltek methodology and are reviewed with each client once a year.",
  "Overall score = sum of each pillar score × its weight, rounded down.",
];

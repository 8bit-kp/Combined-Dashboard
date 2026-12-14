/** Consltek Security Score methodology (DATA_DICTIONARY §4). */
export type PillarKey = "identity" | "endpoint" | "vulnerability" | "human" | "detection" | "governance";

export interface PillarDefinition {
  key: PillarKey;
  name: string;
  /** Share of the overall score; weights sum to 1. */
  weight: number;
  /** Pillar target (Q-12: 85 for every pillar). */
  target: number;
  href: string;
}

export const pillars = [
  { key: "identity", name: "Identity & Access", weight: 0.2, target: 85, href: "/protection-controls" },
  { key: "endpoint", name: "Endpoint Protection", weight: 0.15, target: 85, href: "/protection-controls" },
  { key: "vulnerability", name: "Vulnerability & Patch", weight: 0.2, target: 85, href: "/protection-controls/patch-compliance" },
  { key: "human", name: "Human Risk", weight: 0.15, target: 85, href: "/human-layer" },
  { key: "detection", name: "Detection & Response", weight: 0.15, target: 85, href: "/detection-response" },
  { key: "governance", name: "Governance & Resilience", weight: 0.15, target: 85, href: "/compliance" },
] as const satisfies readonly PillarDefinition[];

export type ScoreBand = "critical" | "developing" | "strong" | "advanced";

/** Lower bound of each band, highest first. */
export const scoreBands: readonly { band: ScoreBand; min: number; label: string }[] = [
  { band: "advanced", min: 85, label: "Advanced posture" },
  { band: "strong", min: 70, label: "Strong posture" },
  { band: "developing", min: 50, label: "Developing posture" },
  { band: "critical", min: 0, label: "Critical posture" },
];

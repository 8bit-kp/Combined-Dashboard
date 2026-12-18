export type RiskLevel = "low" | "medium" | "high";

/** Risk level from likelihood and impact (0 = low … 2 = high): sum ≥ 3 high, 2 medium, else low. */
export function riskLevel(likelihood: number, impact: number): RiskLevel {
  const s = likelihood + impact;
  return s >= 3 ? "high" : s === 2 ? "medium" : "low";
}

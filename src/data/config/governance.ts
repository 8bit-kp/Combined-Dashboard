import type { FrameworkKey } from "@/data/mock/schema";

/** Framework facts (config, not data). */
export const frameworks: Record<FrameworkKey, { label: string; short: string; breakdownLabel: string; unitsTotal: number; unitsLabel: string; chartTarget?: number }> = {
  nist: { label: "NIST CSF 2.0", short: "NIST CSF 2.0", breakdownLabel: "function", unitsTotal: 106, unitsLabel: "subcategories" },
  cis: { label: "CIS Controls v8 · IG2", short: "CIS v8 IG2", breakdownLabel: "control area", unitsTotal: 130, unitsLabel: "safeguards", chartTarget: 85 },
  soc2: { label: "SOC 2 readiness", short: "SOC 2", breakdownLabel: "trust services criterion", unitsTotal: 345, unitsLabel: "evidence items", chartTarget: 90 },
};

export const PARAM_FRAMEWORK = "framework";

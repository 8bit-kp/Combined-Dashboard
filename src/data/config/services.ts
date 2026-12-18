import type { PriorityKey } from "@/data/mock/schema";

/** Contracted service levels (config, not data). Same for every customer in Phase 0. */
export const SLA_TARGET = 95;
export const UPTIME_TARGET = 99.9;
export const SATISFACTION_TARGET = 4.5;
/** Backup job success below this is flagged (matches the S01 indicator). */
export const BACKUP_TARGET = 98;

/** Response and resolution targets per priority; minutes. "1 business day" = 8 working hours. */
export const priorityTargets: Record<PriorityKey, { label: string; responseMinutes: number; responseLabel: string; resolutionLabel: string }> = {
  p1: { label: "P1 · Critical", responseMinutes: 15, responseLabel: "15 min", resolutionLabel: "4 hrs" },
  p2: { label: "P2 · High", responseMinutes: 60, responseLabel: "1 hr", resolutionLabel: "8 hrs" },
  p3: { label: "P3 · Medium", responseMinutes: 240, responseLabel: "4 hrs", resolutionLabel: "2 days" },
  p4: { label: "P4 · Low", responseMinutes: 480, responseLabel: "1 business day", resolutionLabel: "5 days" },
};

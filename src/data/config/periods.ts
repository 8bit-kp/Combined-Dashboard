import type { ReportingMonth } from "@/types/customer";

/** Months with mock data, newest first. Latest closed month is the default (today: Dec 2026). */
export const reportingMonths = [
  "2026-11",
  "2026-10",
  "2026-09",
  "2026-08",
  "2026-07",
  "2026-06",
  "2026-05",
  "2026-04",
  "2026-03",
  "2026-02",
  "2026-01",
  "2025-12",
] as const satisfies readonly ReportingMonth[];

export type AvailableMonth = (typeof reportingMonths)[number];

export const defaultMonth: AvailableMonth = reportingMonths[0];

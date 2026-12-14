import type { ReportingMonth } from "./customer";

/** Monthly values starting at `start`, one per month with no gaps. */
export interface MonthlySeries {
  start: ReportingMonth;
  values: readonly number[];
}

/** Quarter key, "YYYY-Qn". */
export type QuarterKey = `${number}-Q${1 | 2 | 3 | 4}`;

/** Quarterly values starting at `start`. */
export interface QuarterlySeries {
  start: QuarterKey;
  values: readonly number[];
}

export interface MonthPoint {
  month: ReportingMonth;
  value: number;
}

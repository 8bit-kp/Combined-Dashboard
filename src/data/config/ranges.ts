/**
 * Page-level time ranges (Q-06). A range re-slices the page's monthly series ending at the
 * selected month: event counts are summed over it, rates are averaged. Point-in-time figures
 * (coverage, inventory) stay "as of month end".
 */
export const timeRanges = [
  { value: "30d", label: "Last 30 days", months: 1 },
  { value: "90d", label: "Last 90 days", months: 3 },
  { value: "12m", label: "Last 12 months", months: 12 },
] as const;

export type TimeRangeKey = (typeof timeRanges)[number]["value"];

/** Every drill-down opens on the selected month (D-16), so S01 and its drill-downs agree. */
export const DEFAULT_RANGE: TimeRangeKey = "30d";

/** URL parameter names for page-scoped filters (not carried between pages). */
export const PARAM_RANGE = "range";
export const PARAM_DEVICE = "device";
export const PARAM_DEPARTMENT = "department";
export const ALL = "all";

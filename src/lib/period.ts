import type { ReportingMonth } from "@/types/customer";
import type { QuarterKey } from "@/types/series";

/** Pure month/quarter arithmetic on "YYYY-MM" keys (UTC, no Date drift). */
function parts(month: string): [number, number] {
  const [y = "0", m = "1"] = month.split("-");
  return [Number(y), Number(m)];
}

export function addMonths(month: ReportingMonth, n: number): ReportingMonth {
  const [y, m] = parts(month);
  const total = y * 12 + (m - 1) + n;
  const ny = Math.floor(total / 12);
  const nm = (total % 12) + 1;
  return `${ny}-${String(nm).padStart(2, "0")}` as ReportingMonth;
}

/** Whole months from a to b (b − a). */
export function monthsBetween(a: ReportingMonth, b: ReportingMonth): number {
  const [ay, am] = parts(a);
  const [by, bm] = parts(b);
  return (by - ay) * 12 + (bm - am);
}

export function quarterOf(month: ReportingMonth): QuarterKey {
  const [y, m] = parts(month);
  return `${y}-Q${Math.ceil(m / 3)}` as QuarterKey;
}

export function addQuarters(q: QuarterKey, n: number): QuarterKey {
  const [y = "0", qq = "Q1"] = q.split("-");
  const total = Number(y) * 4 + (Number(qq.slice(1)) - 1) + n;
  return `${Math.floor(total / 4)}-Q${(total % 4) + 1}` as QuarterKey;
}

export function quartersBetween(a: QuarterKey, b: QuarterKey): number {
  const idx = (q: QuarterKey) => {
    const [y = "0", qq = "Q1"] = q.split("-");
    return Number(y) * 4 + Number(qq.slice(1)) - 1;
  };
  return idx(b) - idx(a);
}

/** "2026-Q4" → "Q4 '26" */
export function formatQuarterShort(q: QuarterKey): string {
  const [y = "", qq = ""] = q.split("-");
  return `${qq} '${y.slice(2)}`;
}

/** "2026-Q4" → "Q4 2026" */
export function formatQuarterLong(q: QuarterKey): string {
  const [y = "", qq = ""] = q.split("-");
  return `${qq} ${y}`;
}

/** Last calendar day of the month as an ISO date, e.g. "2026-11-30". */
export function monthEndIso(month: ReportingMonth): string {
  const [y, m] = parts(month);
  const d = new Date(Date.UTC(y, m, 0));
  return d.toISOString().slice(0, 10);
}

/** Whole days from ISO date a to b. */
export function daysBetween(aIso: string, bIso: string): number {
  return Math.round((Date.parse(`${bIso}T00:00:00Z`) - Date.parse(`${aIso}T00:00:00Z`)) / 86_400_000);
}

export function addDaysIso(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

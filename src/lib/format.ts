/**
 * All user-facing number, date and duration formatting (docs/data/DATA_DICTIONARY.md §1.3).
 * Locale is fixed to en-US for Phase 0 so output is deterministic on server and client.
 */
const LOCALE = "en-US";

const intFmt = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0 });
const compactFmt = new Intl.NumberFormat(LOCALE, { notation: "compact", maximumFractionDigits: 2 });

/** 3184 → "3,184" */
export function formatNumber(value: number, fractionDigits = 0): string {
  if (fractionDigits === 0) return intFmt.format(value);
  return new Intl.NumberFormat(LOCALE, {
    minimumFractionDigits: 0,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

/** 1240000 → "1.24M"; values under 10,000 are left uncompacted. */
export function formatCompact(value: number): string {
  return Math.abs(value) < 10_000 ? formatNumber(value) : compactFmt.format(value);
}

/** 96 → "96%", 6.2 → "6.2%", 99.97 → "99.97%" (trailing zeros dropped). */
export function formatPercent(value: number, maxFractionDigits = 2): string {
  return `${formatNumber(value, maxFractionDigits)}%`;
}

/** Hours → "11 min" | "3.2 hrs" | "1 hr" | "2 days". */
export function formatDurationHours(hours: number): string {
  if (hours < 1) return `${Math.round(hours * 60)} min`;
  if (hours < 48) {
    const v = formatNumber(hours, 1);
    return `${v} ${v === "1" ? "hr" : "hrs"}`;
  }
  const days = Math.round(hours / 24);
  return `${days} ${days === 1 ? "day" : "days"}`;
}

const shortDate = new Intl.DateTimeFormat(LOCALE, { month: "short", day: "numeric", timeZone: "UTC" });
const monthYear = new Intl.DateTimeFormat(LOCALE, { month: "short", year: "numeric", timeZone: "UTC" });
const longMonth = new Intl.DateTimeFormat(LOCALE, { month: "long", year: "numeric", timeZone: "UTC" });

/** ISO date → "Dec 18" */
export function formatDateShort(iso: string): string {
  return shortDate.format(new Date(iso));
}

/** ISO date → "Mar 2027" */
export function formatMonthYear(iso: string): string {
  return monthYear.format(new Date(iso));
}

/** "2026-11" → "November 2026" */
export function formatMonthLong(month: string): string {
  return longMonth.format(new Date(`${month}-01T00:00:00Z`));
}

/** "2026-11" → "Nov 2026" */
export function formatMonthShort(month: string): string {
  return monthYear.format(new Date(`${month}-01T00:00:00Z`));
}

/** "2026-11" → "Nov '26" (axis labels) */
export function formatMonthAxis(month: string): string {
  const d = new Date(`${month}-01T00:00:00Z`);
  const m = d.toLocaleString(LOCALE, { month: "short", timeZone: "UTC" });
  return `${m} '${String(d.getUTCFullYear()).slice(2)}`;
}

/** Minutes ago → "2 min ago" | "1 hr ago" | "6 hrs ago" | "3 days ago". */
export function formatRelativeMinutes(minutesAgo: number): string {
  if (minutesAgo < 1) return "just now";
  if (minutesAgo < 60) return `${Math.round(minutesAgo)} min ago`;
  const hrs = Math.round(minutesAgo / 60);
  if (hrs < 48) return `${hrs} ${hrs === 1 ? "hr" : "hrs"} ago`;
  const days = Math.round(hrs / 24);
  return `${days} days ago`;
}

/** Signed delta for change badges: 6 → "+6", -3 → "−3" (true minus sign). */
export function formatSigned(value: number, fractionDigits = 0): string {
  const abs = formatNumber(Math.abs(value), fractionDigits);
  if (value > 0) return `+${abs}`;
  if (value < 0) return `−${abs}`;
  return abs;
}

/** Lower-case a sentence's first letter for use mid-sentence, leaving acronyms ("EDR on all endpoints") intact. */
export function lowerFirst(text: string): string {
  return /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;
}

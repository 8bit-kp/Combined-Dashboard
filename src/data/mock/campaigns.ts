import type { ReportingMonth } from "@/types/customer";

/**
 * Monthly phishing-simulation theme. Consltek runs the same seasonal campaign across customers,
 * so the theme depends only on the calendar month (Aug–Nov match the S05 reference table).
 */
const themes = [
  "New-year bonus notice",
  "Gift card request",
  "Tax document",
  "IT satisfaction survey",
  "Voicemail notification",
  "Password expiry",
  "Benefits enrolment",
  "Package delivery",
  "Payroll update",
  "Shared document",
  "Overdue invoice",
  "Holiday party RSVP",
] as const;

export function campaignTheme(month: ReportingMonth): string {
  return themes[Number(month.slice(5)) - 1] ?? "Simulated phish";
}

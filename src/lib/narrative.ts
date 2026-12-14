import { formatDurationHours, formatNumber, formatPercent } from "./format";
import type { MetricVM, PillarVM } from "@/types/executive";

/**
 * Plain-English sentences generated from the data, so the narrative always matches the numbers
 * for any customer and month. Wording stays short and factual (vCISO voice).
 */

export function formatMetricValue(m: Pick<MetricVM, "unit" | "value">): string {
  if (m.unit === "percent") return formatPercent(m.value, 1);
  if (m.unit === "hours") return formatDurationHours(m.value);
  return formatNumber(m.value);
}

function list(items: readonly string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Sentence-case the first letter, leaving acronyms like "MFA" and "EDR" alone. */
function capitalise(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function winPhrase(m: MetricVM, newly: boolean): string {
  const v = formatMetricValue(m);
  switch (m.key) {
    case "incidents":
      return "there were no confirmed breaches";
    case "suspiciousReports":
      return m.previous !== undefined && m.value > m.previous
        ? `staff reported ${v} suspicious emails, up from ${formatNumber(m.previous)}`
        : `staff reported ${v} suspicious emails, above their 3-month average`;
    case "mttd":
      return `threats were detected in ${v} on average`;
    case "patchCritical":
      return `critical patches were closed within 72 hours ${v} of the time`;
    default: {
      const verb = newly ? (m.direction === "higher" ? "reached" : "fell to") : m.improving ? (m.direction === "higher" ? "rose to" : "fell to") : "held at";
      return `${m.prose} ${verb} ${v}`;
    }
  }
}

function concernPhrase(m: MetricVM): string {
  if (m.key === "incidents") return `${m.value} confirmed breach${m.value === 1 ? "" : "es"}`;
  return `${m.prose} (${formatMetricValue(m)})`;
}

/** "This month in plain English": wins, then gaps, then the decision leadership must make. */
export function plainEnglishSummary(metrics: readonly MetricVM[], firstDecision?: { number: number; recommendedAction: string }): string[] {
  const greens = metrics.filter((m) => m.status === "green");
  // Lead with controls that newly reached target, then improving ones; trend-only metrics last.
  const isTrend = (m: MetricVM) => m.key === "suspiciousReports" || m.key === "incidents";
  const newly = greens.filter((m) => m.wasAtTarget === false && !isTrend(m));
  const improvedGreens = greens.filter((m) => m.improving && !newly.includes(m) && !isTrend(m));
  const trendWins = greens.filter((m) => m.key === "suspiciousReports" && m.improving);
  const wins = [...newly, ...improvedGreens, ...trendWins].slice(0, 2);
  const gaps = metrics.filter((m) => m.status !== "green");
  const notImproving = gaps.filter((m) => !m.improving);
  const out: string[] = [];

  if (wins.length > 0) {
    out.push(`${capitalise(list(wins.map((m) => winPhrase(m, newly.includes(m)))))}.`);
  } else if (greens.length > 0) {
    out.push(`${greens.length} of ${metrics.length} metrics held at target; none newly reached it this month.`);
  } else {
    out.push("No metrics are at target this month.");
  }

  if (gaps.length === 0) {
    out.push("Every board metric is at target.");
  } else {
    const shown = gaps.slice(0, 3).map(concernPhrase);
    const names = gaps.length > 3 ? shown.join(", ") : list(shown);
    const more = gaps.length > 3 ? ` and ${gaps.length - 3} more` : "";
    const verb = gaps.length === 1 ? "is" : "are";
    if (notImproving.length === 0) out.push(`${capitalise(names)}${more} ${verb} still below target, but improving.`);
    else if (notImproving.length === gaps.length) out.push(`${capitalise(names)}${more} ${verb} below target and not improving.`);
    else out.push(`${capitalise(names)}${more} ${verb} below target; ${list(notImproving.map((m) => m.prose))} ${notImproving.length === 1 ? "is" : "are"} not improving.`);
  }

  if (firstDecision) {
    const action = firstDecision.recommendedAction.replace(/^\w/, (c) => c.toLowerCase());
    out.push(`Leadership is asked to ${action} (item ${firstDecision.number}).`);
  } else {
    out.push("No leadership decisions are open this month.");
  }
  return out;
}

/** "Up 6 pts this quarter, driven by gains in Identity & Access and Vulnerability & Patch." */
export function scoreNarrative(value: number, lastQuarter: number | undefined, pillarsVm: readonly PillarVM[]): string {
  if (lastQuarter === undefined) return "First quarter scored since onboarding; trends start next quarter.";
  const delta = value - lastQuarter;
  const byImpact = pillarsVm
    .filter((p) => p.change !== undefined)
    .map((p) => ({ name: p.name, impact: (p.change ?? 0) * p.weight }))
    .sort((a, b) => b.impact - a.impact);
  if (delta > 0) {
    const drivers = byImpact.filter((p) => p.impact > 0).slice(0, 2).map((p) => p.name);
    return `Up ${delta} ${delta === 1 ? "pt" : "pts"} this quarter, driven by gains in ${list(drivers)}.`;
  }
  if (delta < 0) {
    const drags = [...byImpact].reverse().filter((p) => p.impact < 0).slice(0, 2).map((p) => p.name);
    return `Down ${Math.abs(delta)} ${delta === -1 ? "pt" : "pts"} this quarter, mainly from ${list(drags)}.`;
  }
  return "Unchanged this quarter.";
}

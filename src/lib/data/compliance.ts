import { frameworks, PARAM_FRAMEWORK } from "@/data/config/governance";
import { ALL } from "@/data/config/ranges";
import type { FrameworkKey } from "@/data/mock/schema";
import type { ComplianceKpiVM, ComplianceVM, PolicyVM, RiskVM } from "@/types/compliance";
import type { DashboardContext } from "@/types/customer";
import type { SourceKey } from "@/types/sources";
import type { StatusTone } from "@/types/status";
import { formatDateShort, formatMonthShort, formatNumber, lowerFirst } from "../format";
import { firstValue, type RawSearchParams } from "../search-params";
import { riskLevel } from "../risk";
import { valueAtOrLast, windowAt } from "../series";
import { fixtureFor } from "./fixtures";
import { POLICY_DUE_WINDOW_MONTHS, policyStates, sourceStatuses } from "./shared";

/** Policies on the summary list (T08); the rest are in "View all". */
export const POLICIES_SHOWN = 6;

const frameworkKeys = Object.keys(frameworks) as FrameworkKey[];

function plural(n: number, one: string, many = `${one}s`): string {
  return `${formatNumber(n)} ${n === 1 ? one : many}`;
}

function joinAnd(items: readonly string[]): string {
  return items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export function frameworkOptions(): { value: string; label: string }[] {
  return [{ value: ALL, label: "All frameworks" }, ...frameworkKeys.map((k) => ({ value: k, label: frameworks[k].label }))];
}

const provenance: { key: SourceKey; provides: string }[] = [
  { key: "grc", provides: "Control assessments, evidence, policies, risk register, vendor reviews" },
  { key: "vuln", provides: "Automated control checks" },
  { key: "idp", provides: "Automated control checks" },
];

/** S08 view model. Compliance is a point-in-time view at the end of the selected month. */
export async function getCompliance(ctx: DashboardContext, params: RawSearchParams): Promise<ComplianceVM> {
  const { customer, month } = ctx;
  const data = fixtureFor(customer);
  const gv = data.governance;
  const raw = firstValue(params[PARAM_FRAMEWORK]);
  const selected = frameworkKeys.find((k) => k === raw) ?? null;

  const score = (k: FrameworkKey) => valueAtOrLast(data.compliance[k], month);
  const hist = (k: FrameworkKey) => windowAt(data.compliance[k], month).map((p) => p.value);
  const nist = score("nist");
  const cis = score("cis");
  const soc2 = score("soc2");
  const units = (k: FrameworkKey, v: number) => Math.round((v / 100) * frameworks[k].unitsTotal);

  // Policies
  const states = policyStates(data, month);
  const overdue = states.filter((p) => p.status === "overdue").length;
  const due = states.filter((p) => p.status === "due").length;
  const current = states.length - overdue - due;

  // Insurance (shared with S01's indicator)
  const ins = data.indicators.insuranceControls;
  const met = ins.filter((c) => c.metFrom !== null && c.metFrom <= month);
  const missing = ins.filter((c) => !met.includes(c)).map((c) => lowerFirst(c.name));
  const monthEnd = `${month}-31`;
  const renewal = data.upcoming.filter((u) => /insurance renewal/i.test(u.title) && u.date > monthEnd).sort((a, b) => a.date.localeCompare(b.date))[0];

  const nistTarget = gv.targets.nist;
  const kpis: ComplianceKpiVM[] = [
    {
      id: "nist",
      label: frameworks.nist.label,
      value: `${nist}%`,
      status: nist >= nistTarget.value ? { tone: "good", label: "Target met" } : { tone: "neutral", label: `Target ${nistTarget.value}% by ${nistTarget.by}` },
      context: "Controls in place",
      history: hist("nist"),
      historyLabel: "NIST CSF 2.0 alignment, last 12 months",
    },
    {
      id: "cis",
      label: frameworks.cis.label,
      value: `${cis}%`,
      context: `${formatNumber(units("cis", cis))} of ${frameworks.cis.unitsTotal} ${frameworks.cis.unitsLabel}`,
      history: hist("cis"),
      historyLabel: "CIS Controls implementation, last 12 months",
    },
    {
      id: "soc2",
      label: frameworks.soc2.label,
      value: `${soc2}%`,
      status: /^Q\d/.test(gv.targets.soc2AuditWindow)
        ? { tone: "warning", label: `Audit window ${gv.targets.soc2AuditWindow}` }
        : { tone: "neutral", label: "No audit scheduled" },
      context: `Evidence ${formatNumber(units("soc2", soc2))} of ${frameworks.soc2.unitsTotal} items`,
      history: hist("soc2"),
      historyLabel: "SOC 2 readiness, last 12 months",
    },
    {
      id: "policies",
      label: "Policies current",
      value: `${current} / ${states.length}`,
      status:
        overdue > 0
          ? { tone: "warning", label: `${overdue} overdue` }
          : due > 0
            ? { tone: "neutral", label: `${due} due soon` }
            : { tone: "good", label: "All current" },
      context: overdue + due === 0 ? "Every policy reviewed on schedule" : `${overdue + due} due or overdue`,
    },
    {
      id: "insurance",
      label: "Cyber insurance controls",
      value: `${met.length} / ${ins.length}`,
      status:
        missing.length === 0
          ? { tone: "good", label: "All in place" }
          : renewal
            ? { tone: "warning", label: `Renewal ${formatDateShort(renewal.date)}` }
            : { tone: "warning", label: `${missing.length} missing` },
      context:
        missing.length === 0
          ? "Every insurer control in place"
          : missing.length === 1
            ? `Missing: ${missing[0]}`
            : `Missing ${missing.length}, incl. ${missing[0]}`,
    },
  ];

  // Breakdown (C30)
  const fk = selected ?? "nist";
  const fw = frameworks[fk];
  const overall = score(fk);
  const target = fk === "nist" ? nistTarget.value : (fw.chartTarget ?? 85);
  const rows = gv.breakdown[fk].map((b) => ({ id: b.key, label: b.label, value: Math.max(0, Math.min(100, Math.round(overall + b.offset))) }));
  const below = [...rows].filter((r) => r.value < target).sort((a, b) => a.value - b.value);
  const gaps = below.slice(0, 2);
  const breakdownTitle =
    gaps.length === 0
      ? `Every ${fw.breakdownLabel} at or above ${target}%`
      : gaps.length === 1
        ? `${gaps[0]?.label} is the gap`
        : `${joinAnd(gaps.map((g) => g.label))} are the gaps`;

  // Risk register (C31)
  const open = gv.risks.filter((r) => r.opened <= month && (r.closedIn === undefined || r.closedIn > month));
  const counts = [0, 1, 2].map((l) => [0, 1, 2].map((i) => open.filter((r) => r.likelihood === l && r.impact === i).length));
  const riskRows: RiskVM[] = open
    .map((r, i) => ({
      id: `r${i}`,
      title: r.title,
      likelihood: r.likelihood,
      impact: r.impact,
      level: riskLevel(r.likelihood, r.impact),
      opened: r.opened,
      openedLabel: formatMonthShort(r.opened),
    }))
    .sort((a, b) => b.likelihood + b.impact - (a.likelihood + a.impact) || b.likelihood - a.likelihood || b.opened.localeCompare(a.opened));
  const highRisks = riskRows.filter((r) => r.level === "high").length;
  const top = riskRows[0];
  const riskTitle =
    open.length === 0
      ? "No open risks"
      : highRisks === 0
        ? `${plural(open.length, "open risk")}, none high`
        : `${plural(open.length, "open risk")}, ${highRisks} high`;
  const riskNote = `Rows: likelihood · Columns: impact · ${plural(open.length, "open risk")}.${top ? ` Top risk: ${lowerFirst(top.title)}.` : ""}`;

  // Policy library (T08)
  const toneFor: Record<string, StatusTone> = { overdue: "critical", due: "warning", current: "good" };
  const policyRows: PolicyVM[] = states.map((p, i) => ({
    id: `p${i}`,
    name: p.name,
    owner: p.owner,
    lastReviewed: p.lastReviewed,
    lastReviewedLabel: p.lastReviewed ? formatMonthShort(p.lastReviewed) : "Never",
    status: p.status,
    statusLabel:
      p.status === "overdue" ? (p.lastReviewed ? "Overdue" : "Not reviewed") : p.status === "due" ? `Due ${formatMonthShort(p.nextDue ?? month)}` : "Current",
    statusTone: toneFor[p.status] ?? "neutral",
    // Overdue and due by next-due month; then key policies, then the rest, oldest review first.
    rank: `${p.status === "current" ? (p.key ? "2" : "3") : p.status === "overdue" ? "0" : "1"}-${p.status === "current" ? (p.lastReviewed ?? "0000") : (p.nextDue ?? "0000")}`,
  }));
  policyRows.sort((a, b) => a.rank.localeCompare(b.rank));
  const policiesTitle =
    overdue + due === 0
      ? `All ${states.length} policies current`
      : `${plural(overdue, "policy", "policies")} overdue, ${due} due in the next ${POLICY_DUE_WINDOW_MONTHS} months`.replace(
          /^0 policies overdue, /,
          "No policies overdue, ",
        );

  // Vendors
  const v = gv.vendors;
  const vv = (s: typeof v.total) => valueAtOrLast(s, month);
  const total = vv(v.total);
  const crit = vv(v.critical);
  const high = vv(v.high);
  const noSoc2 = Math.min(crit, vv(v.criticalWithoutSoc2));
  const bars = [
    { id: "critical", label: "Critical vendors assessed", done: Math.min(crit, vv(v.criticalAssessed)), total: crit },
    { id: "high", label: "High vendors assessed", done: Math.min(high, vv(v.highAssessed)), total: high },
    { id: "contracts", label: "Contracts with security terms", done: Math.min(total, vv(v.contractsWithTerms)), total },
  ];

  const statuses = sourceStatuses(
    data,
    provenance.map((p) => p.key),
  );
  return {
    month,
    framework: selected,
    frameworkOptions: frameworkOptions(),
    provenance: provenance.map((p, i) => ({ ...(statuses[i] as (typeof statuses)[number]), provides: p.provides })),
    kpis,
    breakdown: {
      eyebrow: `${fw.label} by ${fw.breakdownLabel}`,
      title: breakdownTitle,
      target,
      rows: rows.map((r) => ({ ...r, gap: gaps.some((g) => g.id === r.id) })),
    },
    risks: { title: riskTitle, counts, total: open.length, note: riskNote, rows: riskRows },
    policies: { title: policiesTitle, rows: policyRows, shown: Math.min(POLICIES_SHOWN, policyRows.length) },
    vendors: {
      title: `${plural(total, "vendor")} on record`,
      bars,
      note:
        noSoc2 === 0
          ? "Every critical vendor has a current SOC 2 report on file."
          : `${plural(noSoc2, "critical vendor")} ${noSoc2 === 1 ? "has" : "have"} no current SOC 2 report on file.`,
      noteTone: noSoc2 === 0 ? "good" : "warning",
    },
  };
}

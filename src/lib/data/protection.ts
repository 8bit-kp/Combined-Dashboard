import { scorecardMetrics } from "@/data/config/metrics";
import { PARAM_DEVICE, PARAM_RANGE, timeRanges, type TimeRangeKey } from "@/data/config/ranges";
import type { CustomerData, DeviceGroupFixture } from "@/data/mock/schema";
import type { DashboardContext, ReportingMonth } from "@/types/customer";
import type {
  EndpointVM,
  ExceptionVM,
  IdentityVM,
  PatchingVM,
  ProtectionControlsVM,
  ProtectionFiltersVM,
  ProtectionKpiVM,
  SignInMethodVM,
} from "@/types/protection";
import type { MonthlySeries } from "@/types/series";
import type { SourceKey } from "@/types/sources";
import { ragToTone } from "@/types/status";
import { formatDateShort, formatMonthShort, formatNumber, formatPercent } from "../format";
import { evaluateMetric } from "../metrics";
import { addMonths, monthsBetween } from "../period";
import { firstValue, type RawSearchParams } from "../search-params";
import { ragLabel } from "../status";
import { apportion, apportionCapped, meanAt, valueAt, valueAtOrLast, windowAt } from "../series";
import { fixtureFor } from "./fixtures";
import { dueState, sourceStatuses } from "./shared";

export const ALL_DEVICES = "all";
export const DEFAULT_RANGE: TimeRangeKey = "30d";

const osLabel = { windows: "Windows workstations", macos: "macOS workstations", servers: "Servers" } as const;

export function plural(n: number, one: string, many = `${one}s`): string {
  return `${formatNumber(n)} ${n === 1 ? one : many}`;
}

function def(key: "mfaAdoption" | "edrCoverage" | "patchCritical" | "patchHigh") {
  const d = scorecardMetrics.find((m) => m.key === key);
  if (!d) throw new Error(`metric ${key} missing`);
  return d;
}

export function targetValue(key: Parameters<typeof def>[0]): number {
  const t = def(key).target;
  return "value" in t ? t.value : 0;
}

/** Device groups the S03 filter offers: real devices only ("software" groups are patch categories). */
function filterableGroups(data: CustomerData): DeviceGroupFixture[] {
  return data.protection.deviceGroups.filter((g) => g.kind !== "software");
}

// ── Per-month derivations ───────────────────────────────────────────────

function totalEndpoints(data: CustomerData): number {
  const o = data.services.endpointsByOs;
  return o.windows + o.macos + o.servers;
}

/** Agent health per EDR-capable group for one month. Parts always add up to the group's devices. */
function agentHealth(data: CustomerData, month: ReportingMonth) {
  const p = data.protection;
  const groups = p.deviceGroups.filter((g) => g.os && g.devices);
  const devices = groups.map((g) => g.devices ?? 0);
  const endpoints = totalEndpoints(data);
  const enrolled = Math.floor((valueAtOrLast(data.metrics.edrCoverage, month) / 100) * endpoints + 1e-9);
  const noAgent = apportionCapped(endpoints - enrolled, groups.map((g) => g.noAgentWeight ?? 0), devices);
  const withAgent = devices.map((d, i) => d - (noAgent[i] ?? 0));
  const outdatedTotal = Math.min(valueAtOrLast(p.agentOutdated, month), enrolled);
  const notReportingTotal = Math.min(valueAtOrLast(p.agentNotReporting, month), enrolled - outdatedTotal);
  const outdated = apportionCapped(outdatedTotal, withAgent, withAgent);
  const notReporting = apportionCapped(notReportingTotal, withAgent, withAgent.map((w, i) => w - (outdated[i] ?? 0)));
  return groups.map((g, i) => ({
    group: g,
    devices: devices[i] ?? 0,
    withAgent: withAgent[i] ?? 0,
    noAgent: noAgent[i] ?? 0,
    outdated: outdated[i] ?? 0,
    notReporting: notReporting[i] ?? 0,
  }));
}

/** A group's patch rate keeps its DATA_END gap to the organisation's rate. */
export function groupPatchSeries(org: MonthlySeries, end: number): MonthlySeries {
  const orgEnd = org.values[org.values.length - 1] ?? end;
  return { start: org.start, values: org.values.map((v) => Math.max(0, Math.min(100, Math.round(v + end - orgEnd)))) };
}

/** EDR coverage % for one group, as a monthly series. */
function groupEdrSeries(data: CustomerData, key: string): MonthlySeries {
  const s = data.metrics.edrCoverage;
  const values = s.values.map((_, i) => {
    const m = addMonths(s.start, i);
    const h = agentHealth(data, m).find((x) => x.group.key === key);
    return h && h.devices > 0 ? Math.round((h.withAgent / h.devices) * 1000) / 10 : 100;
  });
  return { start: s.start, values };
}

/** Sum over the range, split across groups in proportion to devices with an agent. */
function splitByAgents(total: number, health: ReturnType<typeof agentHealth>, key: string | null): number {
  if (key === null) return total;
  const parts = apportion(total, health.map((h) => h.withAgent));
  const i = health.findIndex((h) => h.group.key === key);
  return i < 0 ? 0 : (parts[i] ?? 0);
}

function sumRange(s: MonthlySeries, month: ReportingMonth, months: number): number {
  return windowAt(s, month, months).reduce((a, p) => a + p.value, 0);
}

// ── Filters ─────────────────────────────────────────────────────────────

/** Resolve ?device and ?range. S04 also offers "software" groups (third-party apps). */
export function resolveFilters(data: CustomerData, month: ReportingMonth, params: RawSearchParams, opts: { includeSoftware?: boolean } = {}): ProtectionFiltersVM {
  const groups = opts.includeSoftware ? [...data.protection.deviceGroups] : filterableGroups(data);
  const rawDevice = firstValue(params[PARAM_DEVICE]);
  const group = groups.find((g) => g.key === rawDevice);
  const rawRange = firstValue(params[PARAM_RANGE]);
  const range = timeRanges.find((r) => r.value === rawRange) ?? timeRanges.find((r) => r.value === DEFAULT_RANGE) ?? timeRanges[0];
  const available = monthsBetween(data.dataStart, month) + 1;
  const months = Math.max(1, Math.min(range.months, available));
  const first = addMonths(month, -(months - 1));
  return {
    device: group?.key ?? null,
    deviceLabel: group?.label ?? "All device groups",
    deviceOptions: [{ value: ALL_DEVICES, label: "All device groups" }, ...groups.map((g) => ({ value: g.key, label: g.label }))],
    range: range.value,
    rangeLabel: range.label,
    rangeMonths: months,
    periodLabel: months === 1 ? formatMonthShort(month) : `${formatMonthShort(first)} – ${formatMonthShort(month)}`,
    truncated: months < range.months,
  };
}

// ── Sections ────────────────────────────────────────────────────────────

function identitySection(data: CustomerData, month: ReportingMonth, f: ProtectionFiltersVM): IdentityVM {
  const p = data.protection;
  const mfa = valueAtOrLast(data.metrics.mfaAdoption, month);
  const passkey = Math.min(valueAtOrLast(p.signIn.passkey, month), mfa);
  const phishable = Math.min(valueAtOrLast(p.signIn.phishable, month), mfa - passkey);
  const phone = Math.round(phishable * p.signIn.phoneShare);
  const none = Math.round((100 - mfa) * 10) / 10;
  const methods: SignInMethodVM[] = [
    { id: "app", label: "Authenticator app", pct: Math.round((mfa - passkey - phishable) * 10) / 10, risk: "standard" },
    { id: "passkey", label: "Passkey / FIDO2 key", pct: passkey, risk: "resistant" },
    { id: "sms", label: "SMS code", pct: phishable - phone, risk: "phishable" },
    { id: "phone", label: "Phone call", pct: phone, risk: "phishable" },
    ...(none > 0 ? [{ id: "none" as const, label: "Password only", pct: none, risk: "no-mfa" as const }] : []),
  ];

  let title: string;
  let alert: IdentityVM["alert"];
  if (none > 0) {
    title = `${formatPercent(none, 1)} of accounts still sign in with a password only`;
    alert = {
      tone: "critical",
      title: "Enrol the remaining accounts first",
      text: `${formatPercent(none, 1)} of accounts have no second factor${phishable > 0 ? ` and ${formatPercent(phishable, 1)} rely on SMS or phone call, which can be phished` : ""}. Move them to the authenticator app or passkeys.`,
    };
  } else if (phishable > 0) {
    title = `${formatPercent(phishable, 1)} of users can still be phished at sign-in`;
    alert = {
      tone: "warning",
      title: `${formatPercent(phishable, 1)} of users still rely on SMS or phone call`,
      text: "These methods can be phished. Recommend moving them to the app or passkeys.",
    };
  } else {
    title = "No one signs in with a phishable method";
    alert = {
      tone: "good",
      title: "SMS and phone call are retired",
      text: `Every account uses the authenticator app or a passkey; ${formatPercent(passkey, 1)} already use passkeys.`,
    };
  }

  const mfaExceptions = p.exceptions.filter((x) => x.control === "mfa" && x.raised <= month && (x.closedIn === undefined || x.closedIn > month)).length;
  return {
    title,
    methods,
    alert,
    stats: [
      { id: "ca", label: "Conditional access policies", value: valueAtOrLast(p.conditionalAccessPolicies, month), caption: "In force" },
      { id: "risky", label: "Risky sign-ins blocked", value: sumRange(p.riskySignInsBlocked, month, f.rangeMonths), caption: f.rangeLabel },
      { id: "mfaExceptions", label: "MFA exceptions", value: mfaExceptions, caption: "On record" },
    ],
  };
}

function endpointSection(data: CustomerData, month: ReportingMonth, f: ProtectionFiltersVM): EndpointVM {
  const p = data.protection;
  const group = f.device ? data.protection.deviceGroups.find((g) => g.key === f.device) : undefined;
  const health = agentHealth(data, month);
  const scoped = group ? health.filter((h) => h.group.key === group.key) : health;
  const sum = (k: "devices" | "withAgent" | "noAgent" | "outdated" | "notReporting") => scoped.reduce((a, h) => a + h[k], 0);
  const total = sum("devices");
  const outdated = sum("outdated");
  const notReporting = sum("notReporting");
  const noAgent = sum("noAgent");
  const byOs = data.services.endpointsByOs;
  const groupMeta = group?.os && group.devices !== undefined && group.devices < byOs[group.os] ? `${formatNumber(group.devices)} in ${group.label}` : undefined;
  return {
    applicable: !group || group.os !== undefined,
    scopeLabel: group ? group.label : "endpoints",
    total,
    healthy: sum("withAgent") - outdated - notReporting,
    outdated,
    notReporting,
    noAgent,
    byType: (["windows", "macos", "servers"] as const).map((id) => ({
      id,
      label: osLabel[id],
      count: byOs[id],
      selected: group?.os === id,
      ...(group?.os === id && groupMeta ? { meta: groupMeta } : {}),
    })),
    stats: [
      { id: "threats", label: "Threats blocked", value: splitByAgents(sumRange(p.threatsBlocked, month, f.rangeMonths), health, group?.key ?? null), caption: f.rangeLabel },
      { id: "isolated", label: "Devices isolated", value: splitByAgents(sumRange(p.devicesIsolated, month, f.rangeMonths), health, group?.key ?? null), caption: f.rangeLabel },
      { id: "tamper", label: "Tamper attempts", value: splitByAgents(sumRange(p.tamperAttempts, month, f.rangeMonths), health, group?.key ?? null), caption: f.rangeLabel },
    ],
  };
}

export interface PatchFacts {
  critical: { series: MonthlySeries; value: number; previous: number | undefined; open: number };
  high: { series: MonthlySeries; value: number; previous: number | undefined; open: number };
}

export function patchFacts(data: CustomerData, month: ReportingMonth, f: ProtectionFiltersVM): PatchFacts {
  const groups = data.protection.deviceGroups;
  const group = f.device ? groups.find((g) => g.key === f.device) : undefined;
  const openOf = (s: MonthlySeries, weights: number[]) => {
    const total = valueAtOrLast(s, month);
    if (!group) return total;
    const parts = apportion(total, weights);
    return parts[groups.indexOf(group)] ?? 0;
  };
  const one = (org: MonthlySeries, end: number | undefined, openSeries: MonthlySeries, weights: number[]) => {
    const series = group && end !== undefined ? groupPatchSeries(org, end) : org;
    const n = f.rangeMonths;
    const prevWindowEnd = addMonths(month, -n);
    const hasPrev = valueAt(series, prevWindowEnd) !== undefined;
    return {
      series,
      value: Math.round(meanAt(series, month, n)),
      previous: hasPrev ? Math.round(meanAt(series, prevWindowEnd, n)) : undefined,
      open: openOf(openSeries, weights),
    };
  };
  return {
    critical: one(data.metrics.patchCritical, group?.critical, data.detail.openCritical, groups.map((g) => g.criticalWeight)),
    high: one(data.metrics.patchHigh, group?.high, data.detail.openHigh, groups.map((g) => g.highWeight)),
  };
}

function patchingSection(data: CustomerData, month: ReportingMonth, f: ProtectionFiltersVM, facts: PatchFacts): PatchingVM {
  const groups = data.protection.deviceGroups;
  const critTarget = targetValue("patchCritical");
  const highTarget = targetValue("patchHigh");
  const rows: PatchingVM["rows"] = [
    { id: "critical", label: "Critical · within 72h", value: facts.critical.value, target: critTarget, open: facts.critical.open, met: facts.critical.value >= critTarget },
    { id: "high", label: "High · within 7 days", value: facts.high.value, target: highTarget, open: facts.high.open, met: facts.high.value >= highTarget },
  ];
  const [c, h] = rows as [PatchingVM["rows"][number], PatchingVM["rows"][number]];
  let title: string;
  if (c.met && h.met) title = "Critical and high patching both within SLA";
  else if (c.met) title = `Critical on target; high-severity ${h.target - h.value} ${h.target - h.value === 1 ? "point" : "points"} short`;
  else if (h.met) title = `High on target; critical ${c.target - c.value} ${c.target - c.value === 1 ? "point" : "points"} short`;
  else title = "Critical and high patching both below SLA target";

  let note: string | undefined;
  if (f.device) {
    const label = groups.find((g) => g.key === f.device)?.label ?? f.deviceLabel;
    note =
      c.open + h.open === 0
        ? `${label}: no critical or high-severity findings open.`
        : `${label}: ${c.open === 0 ? "no criticals" : plural(c.open, "critical")} and ${h.open === 0 ? "no high-severity findings" : plural(h.open, "high-severity finding")} open.`;
  } else {
    const totalHigh = valueAtOrLast(data.detail.openHigh, month);
    const parts = apportion(totalHigh, groups.map((g) => g.highWeight));
    const top = groups.map((g, i) => ({ g, n: parts[i] ?? 0 })).sort((a, b) => b.n - a.n)[0];
    const holders = parts.filter((n) => n > 0).length;
    if (totalHigh === 0 || !top) note = "No high-severity findings open.";
    else if (top.n / totalHigh >= 0.4) note = `${top.g.label} hold ${formatNumber(top.n)} of the ${formatNumber(totalHigh)} open high-severity findings.`;
    else note = `${formatNumber(totalHigh)} high-severity findings are open across ${holders} groups; the most are in ${top.g.label} (${formatNumber(top.n)}).`;
  }
  return { title, rows, ...(note ? { note } : {}) };
}

function exceptionsSection(data: CustomerData, month: ReportingMonth, f: ProtectionFiltersVM): { rows: ExceptionVM[]; hidden: number } {
  const active = data.protection.exceptions.filter((x) => x.raised <= month && (x.closedIn === undefined || x.closedIn > month));
  const shown = f.device ? active.filter((x) => x.kind === "device" && x.group === f.device) : active;
  const rows = shown
    .map((x) => {
      const due = dueState(month, x.reviewBy);
      const groupLabel = x.group ? data.protection.deviceGroups.find((g) => g.key === x.group)?.label : undefined;
      return {
        id: x.id,
        subject: x.subject,
        kind: x.kind,
        ...(groupLabel ? { groupLabel } : {}),
        exception: x.exception,
        compensatingControl: x.compensatingControl,
        reviewBy: x.reviewBy,
        urgency: due.urgency,
        daysLeft: due.daysLeft,
      };
    })
    .sort((a, b) => a.reviewBy.localeCompare(b.reviewBy));
  return { rows, hidden: f.device ? active.filter((x) => x.kind === "account").length : 0 };
}

/** Most recent privileged-access review on or before the selected month. */
function lastAccessReview(data: CustomerData, month: ReportingMonth): string | undefined {
  const { day, months } = data.protection.accessReview;
  for (let k = 0; k < 12; k += 1) {
    const m = addMonths(month, -k);
    if (m < data.dataStart) return undefined;
    if (months.includes(Number(m.slice(5)))) return `${m}-${String(day).padStart(2, "0")}`;
  }
  return undefined;
}

function kpis(data: CustomerData, ctx: DashboardContext, f: ProtectionFiltersVM, endpoint: EndpointVM, facts: PatchFacts): ProtectionKpiVM[] {
  const { month } = ctx;
  const ind = data.indicators;
  const status = (key: Parameters<typeof def>[0], value: number, previous: number | undefined) => {
    const ev = evaluateMetric(def(key), value, previous);
    return { tone: ragToTone[ev.status], label: ragLabel[ev.status] };
  };
  const hist = (s: MonthlySeries) => windowAt(s, month).map((p) => p.value);

  // MFA (organisation-wide)
  const mfaS = data.metrics.mfaAdoption;
  const mfa = valueAtOrLast(mfaS, month);
  const accounts = data.detail.mfaAccounts;
  const enrolledAccounts = Math.floor((mfa / 100) * accounts + 1e-9);

  // EDR (scoped to the device group)
  const group = f.device ? data.protection.deviceGroups.find((g) => g.key === f.device) : undefined;
  const edrS = group ? groupEdrSeries(data, group.key) : data.metrics.edrCoverage;
  const edr = valueAtOrLast(edrS, month);
  const protectedCount = endpoint.total - endpoint.noAgent;
  const edrKpi: ProtectionKpiVM = endpoint.applicable
    ? {
        id: "edr",
        label: "EDR coverage",
        value: formatPercent(edr, 1),
        status: status("edrCoverage", edr, valueAt(edrS, addMonths(month, -1))),
        target: `Target ${def("edrCoverage").targetLabel}`,
        context: protectedCount === endpoint.total ? `${formatNumber(endpoint.total)} ${endpoint.scopeLabel === "endpoints" ? "endpoints" : "devices"} protected` : `${formatNumber(protectedCount)} of ${formatNumber(endpoint.total)} protected`,
        history: hist(edrS),
        historyLabel: `EDR coverage over the last ${hist(edrS).length} months`,
        orgWide: false,
      }
    : {
        id: "edr",
        label: "EDR coverage",
        value: "n/a",
        status: { tone: "neutral", label: "Not applicable" },
        context: `${f.deviceLabel} don't run an EDR agent`,
        orgWide: false,
      };

  const priv = valueAtOrLast(ind.privilegedAccounts, month);
  const privBefore = valueAt(ind.privilegedAccounts, addMonths(month, -3));
  const privChange = privBefore === undefined ? 0 : priv - privBefore;
  const reviewed = lastAccessReview(data, month);
  const unmanaged = valueAtOrLast(ind.unmanagedDevices, month);
  const underReview = Math.min(unmanaged, valueAtOrLast(ind.unmanagedUnderReview, month));
  const rangePrefix = f.rangeMonths > 1 ? `${f.rangeMonths}-month average · ` : "";

  return [
    {
      id: "mfa",
      label: "MFA adoption",
      value: formatPercent(mfa, 1),
      status: status("mfaAdoption", mfa, valueAt(mfaS, addMonths(month, -1))),
      target: `Target ${def("mfaAdoption").targetLabel}`,
      context: `${formatNumber(enrolledAccounts)} of ${formatNumber(accounts)} user accounts`,
      history: hist(mfaS),
      historyLabel: `MFA adoption over the last ${hist(mfaS).length} months`,
      orgWide: true,
    },
    edrKpi,
    {
      id: "patchCritical",
      label: "Critical patches · 72h",
      value: formatPercent(facts.critical.value, 0),
      status: status("patchCritical", facts.critical.value, facts.critical.previous),
      target: `Target ${def("patchCritical").targetLabel}`,
      context: `${rangePrefix}${plural(facts.critical.open, "open critical")}`,
      history: hist(facts.critical.series),
      historyLabel: `Critical patch compliance over the last ${hist(facts.critical.series).length} months`,
      orgWide: false,
    },
    {
      id: "patchHigh",
      label: "High patches · 7d",
      value: formatPercent(facts.high.value, 0),
      status: status("patchHigh", facts.high.value, facts.high.previous),
      target: `Target ${def("patchHigh").targetLabel}`,
      context: `${rangePrefix}${plural(facts.high.open, "open high")}`,
      history: hist(facts.high.series),
      historyLabel: `High-severity patch compliance over the last ${hist(facts.high.series).length} months`,
      orgWide: false,
    },
    {
      id: "privileged",
      label: "Privileged accounts",
      value: formatNumber(priv),
      status: { tone: "neutral", label: reviewed ? `Reviewed ${formatDateShort(reviewed)}` : "Not yet reviewed" },
      context: privChange === 0 ? "No change since last review" : `${privChange < 0 ? "Down" : "Up"} ${Math.abs(privChange)} since last review`,
      history: hist(ind.privilegedAccounts),
      historyLabel: `Privileged accounts over the last ${hist(ind.privilegedAccounts).length} months`,
      orgWide: true,
    },
    {
      id: "unmanaged",
      label: "Unmanaged devices",
      value: formatNumber(unmanaged),
      status:
        unmanaged === 0
          ? { tone: "good", label: "None found" }
          : underReview > 0
            ? { tone: "warning", label: `${formatNumber(underReview)} under review` }
            : { tone: "neutral", label: "All being onboarded" },
      context: "Found by network discovery",
      history: hist(ind.unmanagedDevices),
      historyLabel: `Unmanaged devices found over the last ${hist(ind.unmanagedDevices).length} months`,
      orgWide: true,
    },
  ];
}

const provenance: { key: SourceKey; provides: string }[] = [
  { key: "idp", provides: "MFA, sign-in methods, conditional access" },
  { key: "edr", provides: "Endpoint coverage, agent health, threats" },
  { key: "rmm", provides: "Device inventory, patch deployment" },
  { key: "vuln", provides: "Missing patches and their severity" },
];

/** Options for the S03 header filters (device groups vary by customer). */
export async function getProtectionFilterOptions(ctx: DashboardContext, opts: { includeSoftware?: boolean } = {}) {
  const data = fixtureFor(ctx.customer);
  const groups = opts.includeSoftware ? [...data.protection.deviceGroups] : filterableGroups(data);
  return {
    device: [{ value: ALL_DEVICES, label: "All device groups" }, ...groups.map((g) => ({ value: g.key, label: g.label }))],
    range: timeRanges.map((r) => ({ value: r.value, label: r.label })),
  };
}

/** S03 view model. Page filters (?device, ?range) re-slice the same data (DATA_ARCHITECTURE §1). */
export async function getProtectionControls(ctx: DashboardContext, params: RawSearchParams): Promise<ProtectionControlsVM> {
  const { month } = ctx;
  const data = fixtureFor(ctx.customer);
  const filters = resolveFilters(data, month, params);
  const endpoint = endpointSection(data, month, filters);
  const facts = patchFacts(data, month, filters);
  const exceptions = exceptionsSection(data, month, filters);
  const statuses = sourceStatuses(data, provenance.map((p) => p.key));
  return {
    month,
    filters,
    provenance: provenance.map((p, i) => ({ ...(statuses[i] as (typeof statuses)[number]), provides: p.provides })),
    kpis: kpis(data, ctx, filters, endpoint, facts),
    identity: identitySection(data, month, filters),
    endpoint,
    patching: patchingSection(data, month, filters, facts),
    exceptions: exceptions.rows,
    hiddenAccountExceptions: exceptions.hidden,
  };
}

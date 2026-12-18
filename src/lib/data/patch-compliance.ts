import { findingsFor, weeklyCriticalFor } from "@/data/mock/findings";
import type { CustomerData, DeviceGroupFixture } from "@/data/mock/schema";
import type { DashboardContext, ReportingMonth } from "@/types/customer";
import type { FindingVM, GroupComplianceVM, PatchComplianceVM, PatchKpiVM, SlaState, WeekVM } from "@/types/patch-compliance";
import type { ProtectionFiltersVM } from "@/types/protection";
import { ragToTone } from "@/types/status";
import { scorecardMetrics } from "@/data/config/metrics";
import { formatDateShort, formatNumber, formatPercent } from "../format";
import { evaluateMetric } from "../metrics";
import type { RawSearchParams } from "../search-params";
import { ragLabel } from "../status";
import { apportion, meanAt, valueAtOrLast, windowAt } from "../series";
import { fixtureFor } from "./fixtures";
import { groupPatchSeries, patchFacts, plural, resolveFilters, targetValue, type PatchFacts } from "./protection";
import { openDecisions, sourceStatuses } from "./shared";

/** Rows shown in the card before "View all" (Q-10). */
export const TOP_FINDINGS = 8;

const SLA_DAYS = { critical: 3, high: 7 } as const;
const stateOrder: Record<SlaState, number> = { breached: 0, due: 1, "on-track": 2 };

function sumRange(s: CustomerData["protection"]["patching"]["deployed"], month: ReportingMonth, months: number): number {
  return windowAt(s, month, months).reduce((a, p) => a + p.value, 0);
}

/** "Due soon" = a third or less of the SLA window left (critical: ≤ 1 day, high: ≤ 2 days). */
export function slaFor(severity: "critical" | "high", ageDays: number): { sla: SlaState; slaLabel: string } {
  const window = SLA_DAYS[severity];
  const left = window - ageDays;
  if (left < 0) return { sla: "breached", slaLabel: "Breached" };
  if (left <= Math.floor(window / 3)) return { sla: "due", slaLabel: left === 0 ? "Due today" : `Due in ${left} ${left === 1 ? "day" : "days"}` };
  return { sla: "on-track", slaLabel: "On track" };
}

/** Split an organisation count to one group: by devices, or by deploy weight for app groups. */
function shareOf(total: number, groups: readonly DeviceGroupFixture[], key: string | null, weight: (g: DeviceGroupFixture) => number): number {
  if (key === null) return total;
  const parts = apportion(total, groups.map(weight));
  const i = groups.findIndex((g) => g.key === key);
  return i < 0 ? 0 : (parts[i] ?? 0);
}

function kpis(data: CustomerData, month: ReportingMonth, f: ProtectionFiltersVM, facts: PatchFacts, endpoints: number): PatchKpiVM[] {
  const p = data.protection.patching;
  const groups = data.protection.deviceGroups;
  const group = f.device ? groups.find((g) => g.key === f.device) : undefined;
  const status = (key: "patchCritical" | "patchHigh", v: number, prev: number | undefined) => {
    const def = scorecardMetrics.find((m) => m.key === key);
    if (!def) return undefined;
    const ev = evaluateMetric(def, v, prev);
    return { tone: ragToTone[ev.status], label: ragLabel[ev.status] };
  };
  const deployWeight = (g: DeviceGroupFixture) => g.devices ?? g.deployWeight ?? 0;
  const deployed = shareOf(sumRange(p.deployed, month, f.rangeMonths), groups, f.device, deployWeight);
  const failedOrg = sumRange(p.failedInstalls, month, f.rangeMonths);
  const failed = shareOf(failedOrg, groups, f.device, deployWeight);
  const retried = Math.min(failed, shareOf(sumRange(p.autoRetried, month, f.rangeMonths), groups, f.device, deployWeight));
  const rebootable = (g: DeviceGroupFixture) => (g.os ? (g.devices ?? 0) : 0);
  const reboot = shareOf(valueAtOrLast(p.pendingReboot, month), groups, f.device, rebootable);
  const avg = f.rangeMonths > 1 ? `${f.rangeMonths}-month average · ` : "";
  const hist = (s: PatchFacts["critical"]["series"]) => windowAt(s, month).map((x) => x.value);
  const scope = group ? (group.devices !== undefined ? `${formatNumber(group.devices)} devices` : "third-party app updates") : `${formatNumber(endpoints)} endpoints`;
  const critStatus = status("patchCritical", facts.critical.value, facts.critical.previous);
  const highStatus = status("patchHigh", facts.high.value, facts.high.previous);

  return [
    {
      id: "critical",
      label: "Critical within 72h",
      value: formatPercent(facts.critical.value, 0),
      ...(critStatus ? { status: critStatus } : {}),
      target: "Target 95%+",
      context: `${avg}${plural(facts.critical.open, "open critical")}`,
      history: hist(facts.critical.series),
      historyLabel: `Critical patch compliance over the last ${hist(facts.critical.series).length} months`,
    },
    {
      id: "high",
      label: "High within 7 days",
      value: formatPercent(facts.high.value, 0),
      ...(highStatus ? { status: highStatus } : {}),
      target: "Target 90%+",
      context: `${avg}${plural(facts.high.open, "open high")}`,
      history: hist(facts.high.series),
      historyLabel: `High-severity patch compliance over the last ${hist(facts.high.series).length} months`,
    },
    {
      id: "deployed",
      label: "Patches deployed",
      value: formatNumber(deployed),
      context: `${f.periodLabel} · across ${scope}`,
    },
    {
      id: "failed",
      label: "Failed installs",
      value: formatNumber(failed),
      ...(failed > 0 ? { status: { tone: retried === failed ? "good" : "warning", label: `${formatPercent(failed ? (retried / failed) * 100 : 100, 0)} recovered` } as const } : {}),
      context: failed === 0 ? `${f.periodLabel} · none failed` : `${f.periodLabel} · ${formatNumber(retried)} auto-retried successfully`,
    },
    {
      id: "reboot",
      label: "Pending reboot",
      value: group && !group.os ? "n/a" : formatNumber(reboot),
      context: group && !group.os ? "Reboots are tracked on workstations and servers" : reboot === 0 ? "Nothing waiting on a restart" : "Users notified",
    },
  ];
}

function groupSection(data: CustomerData, month: ReportingMonth, f: ProtectionFiltersVM): PatchComplianceVM["groups"] {
  const groups = data.protection.deviceGroups;
  const crit = apportion(valueAtOrLast(data.detail.openCritical, month), groups.map((g) => g.criticalWeight));
  const high = apportion(valueAtOrLast(data.detail.openHigh, month), groups.map((g) => g.highWeight));
  const rows: GroupComplianceVM[] = groups.map((g, i) => ({
    id: g.key,
    label: g.label,
    critical: Math.round(meanAt(groupPatchSeries(data.metrics.patchCritical, g.critical), month, f.rangeMonths)),
    high: Math.round(meanAt(groupPatchSeries(data.metrics.patchHigh, g.high), month, f.rangeMonths)),
    openCritical: crit[i] ?? 0,
    openHigh: high[i] ?? 0,
    selected: g.key === f.device,
  }));
  const targets = { critical: targetValue("patchCritical"), high: targetValue("patchHigh") };
  const below = rows.filter((r) => r.critical < targets.critical || r.high < targets.high);
  const worst = [...rows].sort((a, b) => a.high - b.high)[0];
  const title =
    below.length === 0
      ? "Every device group meets both targets"
      : below.length === 1 && worst
        ? `${worst.label} is the only group below target`
        : `${below.length} of ${rows.length} groups below target; ${worst?.label ?? ""} furthest behind`;

  const totalHigh = high.reduce((a, b) => a + b, 0);
  const top = rows.map((r, i) => ({ r, g: groups[i] })).sort((a, b) => b.r.openHigh - a.r.openHigh)[0];
  let alert: PatchComplianceVM["groups"]["alert"];
  if (top && totalHigh > 0 && top.r.openHigh / totalHigh >= 0.4) {
    const decision = top.g?.decisionId ? openDecisions(data, month).find((d) => d.id === top.g?.decisionId) : undefined;
    alert = {
      text: `${top.r.label} account for ${formatNumber(top.r.openHigh)} of the ${formatNumber(totalHigh)} open high-severity findings.`,
      ...(decision ? { decisionNumber: decision.number } : {}),
    };
  }
  return { title, rows, targets, ...(alert ? { alert } : {}) };
}

function weeklySection(data: CustomerData, month: ReportingMonth, f: ProtectionFiltersVM): PatchComplianceVM["weekly"] {
  const target = targetValue("patchCritical");
  const group = f.device ? data.protection.deviceGroups.find((g) => g.key === f.device) : undefined;
  const orgEnd = data.metrics.patchCritical.values[data.metrics.patchCritical.values.length - 1] ?? 0;
  const offset = group ? group.critical - orgEnd : 0;
  const weeks: WeekVM[] = weeklyCriticalFor(data, month).map((w) => {
    const value = Math.max(0, Math.min(100, w.value + offset));
    return {
      id: w.start,
      label: formatDateShort(w.start),
      longLabel: `${formatDateShort(w.start)} – ${formatDateShort(w.end)}`,
      value,
      met: value >= target,
    };
  });
  const metCount = weeks.filter((w) => w.met).length;
  const last = weeks.slice(-4);
  const title =
    metCount === weeks.length
      ? `Met the ${target}% target every week`
      : metCount === 0
        ? `Missed the ${target}% target every week`
        : last.every((w) => w.met)
          ? `Met the ${target}% target ${metCount} of 13 weeks, every week this month`
          : `Met the ${target}% target ${metCount} of 13 weeks`;
  return { title, weeks, target, metCount, scopeLabel: group?.label ?? "All device groups" };
}

function findingsSection(data: CustomerData, month: ReportingMonth, f: ProtectionFiltersVM): PatchComplianceVM["findings"] {
  const labelOf = new Map(data.protection.deviceGroups.map((g) => [g.key, g.label]));
  const rows: FindingVM[] = findingsFor(data, month)
    .filter((x) => !f.device || x.group === f.device)
    .map((x) => ({
      id: x.id,
      device: x.device,
      groupLabel: labelOf.get(x.group) ?? x.group,
      update: x.update,
      severity: x.severity,
      ageDays: x.ageDays,
      ...slaFor(x.severity, x.ageDays),
      status: x.status,
    }))
    .sort((a, b) => (a.severity === b.severity ? 0 : a.severity === "critical" ? -1 : 1) || stateOrder[a.sla] - stateOrder[b.sla] || b.ageDays - a.ageDays);
  return { rows, shown: Math.min(TOP_FINDINGS, rows.length), breached: rows.filter((r) => r.sla === "breached").length };
}

/** S04 view model: patch SLA detail behind the two patch metrics, filtered by ?device and ?range. */
export async function getPatchCompliance(ctx: DashboardContext, params: RawSearchParams): Promise<PatchComplianceVM> {
  const { month } = ctx;
  const data = fixtureFor(ctx.customer);
  const filters = resolveFilters(data, month, params, { includeSoftware: true });
  const facts = patchFacts(data, month, filters);
  const o = data.services.endpointsByOs;
  const [vuln, rmm] = sourceStatuses(data, ["vuln", "rmm"]);
  if (!vuln || !rmm) throw new Error("source status missing");
  return {
    month,
    filters,
    sources: { vuln, rmm },
    kpis: kpis(data, month, filters, facts, o.windows + o.macos + o.servers),
    groups: groupSection(data, month, filters),
    weekly: weeklySection(data, month, filters),
    findings: findingsSection(data, month, filters),
  };
}

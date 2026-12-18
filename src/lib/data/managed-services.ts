import { BACKUP_TARGET, priorityTargets, SATISFACTION_TARGET, SLA_TARGET, UPTIME_TARGET } from "@/data/config/services";
import type { ManagedProjectFixture, PriorityKey } from "@/data/mock/schema";
import type { DashboardContext, ReportingMonth } from "@/types/customer";
import type { ManagedServicesVM, PrioritySlaVM, ProjectVM, ServiceKpiVM, SystemUptimeVM } from "@/types/managed-services";
import type { MonthlySeries } from "@/types/series";
import type { SourceKey } from "@/types/sources";
import type { StatusTone } from "@/types/status";
import { formatDateShort, formatDurationHours, formatMonthLong, formatNumber, formatPercent } from "../format";
import { addMonths } from "../period";
import type { RawSearchParams } from "../search-params";
import { apportion, meanAt, rangeAt, sumAt, valueAt, valueAtOrLast, windowAt } from "../series";
import { resolveRange } from "./filters";
import { fixtureFor } from "./fixtures";
import { sourceStatuses } from "./shared";

const round = (v: number, d: number) => Math.round(v * 10 ** d) / 10 ** d;

function plural(n: number, one: string, many = `${one}s`): string {
  return `${formatNumber(n)} ${n === 1 ? one : many}`;
}

function joinAnd(items: readonly string[]): string {
  return items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Minutes as "9 min", "1.6 hrs". */
function minutes(m: number): string {
  return formatDurationHours(m / 60);
}

/** Mean of the previous window of the same length, if it is complete. */
function previousMean(s: MonthlySeries, month: ReportingMonth, n: number): number | undefined {
  const w = windowAt(s, addMonths(month, -n), n);
  return w.length === n ? w.reduce((a, p) => a + p.value, 0) / n : undefined;
}

const provenance: { key: SourceKey; provides: string }[] = [
  { key: "psa", provides: "Tickets, SLAs, satisfaction" },
  { key: "rmm", provides: "Devices, uptime, lifecycle" },
  { key: "backup", provides: "Job success, restore tests" },
];

function projectRow(p: ManagedProjectFixture, month: ReportingMonth, decisionOpen: (id: string) => boolean): ProjectVM | undefined {
  if (p.from > month) return undefined;
  if (p.decisionId && decisionOpen(p.decisionId)) {
    return { id: p.id, name: p.name, progress: 0, progressLabel: "Not started", status: { tone: "neutral", label: "Awaiting approval" } };
  }
  if (p.quarterly) {
    const year = month.slice(0, 4);
    const done = ["03", "06", "09", "12"].filter((q) => {
      const m = `${year}-${q}` as ReportingMonth;
      return m <= month && m >= p.from;
    }).length;
    return { id: p.id, name: p.name, progress: (done / 4) * 100, progressLabel: `${done} of 4 done`, status: { tone: "good", label: "On track" } };
  }
  const v = p.progress ? Math.min(100, valueAtOrLast(p.progress, month)) : 0;
  if (v >= 100) {
    // Completed projects stay listed for two months, then drop off the roadmap.
    const doneIn = p.progress ? rangeAt(p.progress, month, 60).find((x) => x.value >= 100)?.month : undefined;
    if (doneIn && doneIn < addMonths(month, -2)) return undefined;
    return { id: p.id, name: p.name, progress: 100, progressLabel: "Complete", status: { tone: "good", label: "Complete" } };
  }
  const risk = p.atRisk?.includes(month) ?? false;
  return {
    id: p.id,
    name: p.name,
    progress: v,
    progressLabel: `${v}%`,
    status: risk ? { tone: "warning", label: "At risk" } : { tone: "good", label: "On track" },
  };
}

/** S07 view model for the selected month and ?range. */
export async function getManagedServices(ctx: DashboardContext, params: RawSearchParams): Promise<ManagedServicesVM> {
  const { customer, month } = ctx;
  const data = fixtureFor(customer);
  const sv = data.services;
  const ms = data.managed;
  const f = resolveRange(data.dataStart, month, params);
  const n = f.rangeMonths;
  const single = n === 1;
  const avg = single ? "" : `${n}-month average · `;
  const periodText = single ? `in ${formatMonthLong(month).split(" ")[0]}` : `${f.periodLabel}`;
  const hist = (s: MonthlySeries) => windowAt(s, month).map((p) => p.value);

  // KPIs
  const sla = round(meanAt(sv.slaMet, month, n), 1);
  const response = Math.round(meanAt(sv.firstResponseMinutes, month, n));
  const resolution = round(meanAt(sv.avgResolutionHours, month, n), 1);
  const resolutionPrev = single ? valueAt(sv.avgResolutionHours, addMonths(month, -1)) : previousMean(sv.avgResolutionHours, month, n);
  const satisfaction = round(meanAt(sv.satisfaction, month, n), 1);
  const surveys = sumAt(ms.surveyResponses, month, n);
  const opened = sumAt(sv.ticketsOpened, month, n);
  const resolved = sumAt(sv.ticketsResolved, month, n);
  const backlog = valueAtOrLast(ms.backlog, month);
  const uptime = round(meanAt(sv.uptime, month, n), 2);

  const kpis: ServiceKpiVM[] = [
    {
      id: "sla",
      label: "SLA met",
      value: formatPercent(sla, 1),
      status: sla >= SLA_TARGET ? { tone: "good", label: "On target" } : { tone: "critical", label: "Below target" },
      target: `Target ${SLA_TARGET}%`,
      context: `${avg}tickets resolved within SLA`,
      history: hist(sv.slaMet),
      historyLabel: "SLA met, last 12 months",
    },
    {
      id: "response",
      label: "First response",
      value: minutes(response),
      context: single ? "Average, all priorities" : `${n}-month average, all priorities`,
      history: hist(sv.firstResponseMinutes),
      historyLabel: "First response time in minutes, last 12 months",
    },
    {
      id: "resolution",
      label: "Avg resolution",
      value: formatDurationHours(resolution),
      ...(resolutionPrev === undefined
        ? {}
        : {
            status:
              resolution < resolutionPrev
                ? ({ tone: "good", label: "Improving" } as const)
                : resolution > resolutionPrev
                  ? ({ tone: "warning", label: "Slower" } as const)
                  : ({ tone: "neutral", label: "Unchanged" } as const),
          }),
      context:
        resolutionPrev === undefined
          ? `${avg}first months of data`
          : `${avg}${resolution <= resolutionPrev ? "down" : "up"} from ${formatDurationHours(round(resolutionPrev, 1))}${single ? "" : ` in the previous ${n} months`}`,
      history: hist(sv.avgResolutionHours),
      historyLabel: "Average resolution time in hours, last 12 months",
    },
    {
      id: "satisfaction",
      label: "Satisfaction",
      value: formatNumber(satisfaction, 1),
      unit: "/ 5",
      status: satisfaction >= SATISFACTION_TARGET ? { tone: "good", label: "On target" } : { tone: "warning", label: `Below ${SATISFACTION_TARGET}` },
      context: `${avg}${plural(surveys, "survey response")}`,
      history: hist(sv.satisfaction),
      historyLabel: "Satisfaction score, last 12 months",
    },
    {
      id: "tickets",
      label: "Tickets opened / resolved",
      value: `${formatNumber(opened)} / ${formatNumber(resolved)}`,
      context: `Open backlog: ${formatNumber(backlog)}`,
    },
    {
      id: "uptime",
      label: "Critical system uptime",
      value: formatPercent(uptime, 2),
      status: uptime >= UPTIME_TARGET ? { tone: "good", label: "On target" } : { tone: "critical", label: "Below target" },
      target: `Target ${UPTIME_TARGET}%`,
      context: `${avg}${plural(ms.systems.length, "system")} monitored`,
      history: hist(sv.uptime),
      historyLabel: "Critical system uptime, last 12 months",
    },
  ];

  // Tickets by category (C29)
  const parts = apportion(
    opened,
    ms.ticketCategories.map((c) => c.weight),
  );
  const categories = ms.ticketCategories.map((c, i) => ({ id: c.key, label: c.label, value: parts[i] ?? 0 })).sort((a, b) => b.value - a.value);

  // SLA by priority (T07)
  const months = rangeAt(sv.slaMet, month, n);
  const priorityRows: PrioritySlaVM[] = (Object.keys(priorityTargets) as PriorityKey[]).map((key) => {
    const t = priorityTargets[key];
    const p = ms.priorities[key];
    const met = round(months.reduce((a, m) => a + Math.min(100, m.value + p.metOffset), 0) / Math.max(1, months.length), 0);
    const resp = Math.round(meanAt(p.avgResponseMinutes, month, n));
    return {
      id: key,
      label: t.label,
      responseTarget: t.responseLabel,
      avgResponse: minutes(resp),
      withinResponse: resp <= t.responseMinutes,
      resolutionTarget: t.resolutionLabel,
      met,
      metTone: met >= SLA_TARGET ? "good" : met >= SLA_TARGET - 5 ? "warning" : "critical",
    };
  });
  const below = priorityRows.filter((r) => r.met < SLA_TARGET);
  const prioritiesTitle =
    below.length === 0
      ? `Every priority at or above ${SLA_TARGET}%`
      : `${joinAnd(below.map((r) => r.label.split(" · ")[0] ?? r.label))} below the ${SLA_TARGET}% target`;

  // Critical system uptime
  const systems: SystemUptimeVM[] = ms.systems.map((s) => {
    const v = Math.min(100, round(uptime + s.offset, 2));
    return { id: s.key, name: s.name, value: v, met: v >= UPTIME_TARGET };
  });
  const missed = systems.filter((s) => !s.met);
  const uptimeTitle =
    missed.length === 0
      ? `All ${systems.length} systems met ${UPTIME_TARGET}%`
      : missed.length === 1
        ? `${missed[0]?.name} below ${UPTIME_TARGET}%`
        : `${missed.length} of ${systems.length} systems below ${UPTIME_TARGET}%`;

  // Backup & recovery
  const ind = data.indicators;
  const backupRate = round(meanAt(ind.backupSuccess, month, n), 1);
  const restoreMonth = addMonths(month, -1);
  const restoreDate = `${restoreMonth}-${String(ind.restoreTestDay).padStart(2, "0")}`;
  const restoreHrs = valueAtOrLast(ms.backup.lastRestoreHours, restoreMonth);
  const notes = ms.backup.notes.filter((x) => months.some((m) => m.month === x.month)).map((x) => x.text);
  const backupNote = [
    notes.length > 0
      ? notes.join(" ")
      : backupRate >= BACKUP_TARGET
        ? "Failed jobs re-ran successfully the same day."
        : `${formatPercent(round(100 - backupRate, 1), 1)} of jobs failed; reruns are tracked in the service desk.`,
    `Recovery time objective: ${formatDurationHours(ms.backup.rtoHours)}. Last test restored in ${formatDurationHours(restoreHrs)}.`,
  ].join(" ");
  const backupTitle =
    restoreHrs > ms.backup.rtoHours
      ? `Last restore took longer than the ${formatDurationHours(ms.backup.rtoHours)} objective`
      : backupRate < BACKUP_TARGET
        ? `Job success below ${BACKUP_TARGET}%`
        : `Last restore test passed ${formatDateShort(restoreDate)}`;

  // Projects
  const decisionOpen = (id: string) => {
    const d = data.decisions.find((x) => x.id === id);
    return !!d && d.raised <= month && (d.closedIn === undefined || d.closedIn > month);
  };
  const projects = ms.projects.map((p) => projectRow(p, month, decisionOpen)).filter((p): p is ProjectVM => p !== undefined);
  const count = (label: string) => projects.filter((p) => p.status.label === label).length;
  const projectParts = [
    count("On track") > 0 ? `${count("On track")} on track` : "",
    count("At risk") > 0 ? `${count("At risk")} at risk` : "",
    count("Awaiting approval") > 0 ? `${count("Awaiting approval")} awaiting approval` : "",
    count("Complete") > 0 ? `${count("Complete")} complete` : "",
  ].filter(Boolean);
  const projectsTitle = projects.length === 0 ? "No active projects" : projectParts.join(", ").replace(/^./, (c) => c.toUpperCase());

  // Device lifecycle
  const lc = ms.lifecycle;
  const pastWarranty = valueAtOrLast(lc.pastWarranty, month);
  const nextYear = Number(month.slice(0, 4)) + 1;
  const lifecycleStats = [
    { id: "warranty", label: "Past warranty", value: formatNumber(pastWarranty) },
    { id: "eos", label: "OS near end of support", value: formatNumber(valueAtOrLast(lc.osNearEndOfSupport, month)) },
    { id: "refresh", label: `Due for refresh in ${nextYear}`, value: formatNumber(valueAtOrLast(lc.refreshNextYear, month)) },
    { id: "age", label: "Avg device age", value: `${formatNumber(valueAtOrLast(lc.avgAgeYears, month), 1)} yrs` },
  ];

  const statuses = sourceStatuses(
    data,
    provenance.map((p) => p.key),
  );
  const toneFor = (ok: boolean): StatusTone => (ok ? "good" : "warning");
  return {
    month,
    filters: f,
    provenance: provenance.map((p, i) => ({ ...(statuses[i] as (typeof statuses)[number]), provides: p.provides })),
    kpis,
    categories: { title: `${plural(opened, "ticket")} opened ${periodText}`, rows: categories },
    priorities: { title: prioritiesTitle, rows: priorityRows },
    uptime: { title: uptimeTitle, target: UPTIME_TARGET, rows: systems },
    backup: {
      title: backupTitle,
      stats: [
        { id: "jobs", label: "Job success", value: formatPercent(backupRate, 1), tone: toneFor(backupRate >= BACKUP_TARGET) },
        { id: "systems", label: "Protected systems", value: formatNumber(valueAtOrLast(ms.backup.protectedSystems, month)) },
        { id: "restore", label: "Last restore test", value: formatDateShort(restoreDate), tone: toneFor(restoreHrs <= ms.backup.rtoHours) },
      ],
      note: backupNote,
    },
    projects: { title: projectsTitle, rows: projects },
    lifecycle: { title: pastWarranty === 0 ? "Every device under warranty" : `${plural(pastWarranty, "device")} past warranty`, stats: lifecycleStats },
  };
}

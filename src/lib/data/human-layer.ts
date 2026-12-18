import { scorecardMetrics } from "@/data/config/metrics";
import { ALL, PARAM_DEPARTMENT } from "@/data/config/ranges";
import { campaignTheme } from "@/data/mock/campaigns";
import type { CustomerData, DepartmentFixture } from "@/data/mock/schema";
import type { DashboardContext, ReportingMonth } from "@/types/customer";
import type { CampaignVM, DepartmentRateVM, HumanFiltersVM, HumanKpiVM, HumanLayerVM } from "@/types/human-layer";
import type { MonthlySeries } from "@/types/series";
import type { SourceKey } from "@/types/sources";
import { ragToTone } from "@/types/status";
import { formatDateShort, formatNumber, formatPercent } from "../format";
import { evaluateMetric } from "../metrics";
import { addMonths } from "../period";
import type { RawSearchParams } from "../search-params";
import { apportion, apportionCapped, valueAt, valueAtOrLast, windowAt } from "../series";
import { ragLabel } from "../status";
import { resolveKey, resolveRange } from "./filters";
import { fixtureFor } from "./fixtures";
import { sourceStatuses } from "./shared";

const round1 = (v: number) => Math.round(v * 10) / 10;
const clamp = (v: number) => Math.max(0, Math.min(100, v));

function def(key: "phishClickRate" | "trainingCompletion" | "suspiciousReports") {
  const d = scorecardMetrics.find((m) => m.key === key);
  if (!d) throw new Error(`metric ${key} missing`);
  return d;
}

const CLICK_TARGET = (() => {
  const t = def("phishClickRate").target;
  return "value" in t ? t.value : 5;
})();

function plural(n: number, one: string, many = `${one}s`): string {
  return `${formatNumber(n)} ${n === 1 ? one : many}`;
}

/** Mean of a series over the `n` months ending at `month` (only months with data). */
function meanOver(s: MonthlySeries, month: ReportingMonth, n: number): number | undefined {
  const pts = windowAt(s, month, n);
  return pts.length === 0 ? undefined : pts.reduce((a, p) => a + p.value, 0) / pts.length;
}

function sumOver(s: MonthlySeries, month: ReportingMonth, n: number): number {
  return windowAt(s, month, n).reduce((a, p) => a + p.value, 0);
}

// ── Department-level series (derived from the organisation's) ──────────

function lastOf(s: MonthlySeries): number {
  return s.values[s.values.length - 1] ?? 0;
}

/** Click rate scales with the organisation's rate; report rate keeps its gap to it. */
function deptClickSeries(data: CustomerData, d: DepartmentFixture): MonthlySeries {
  const org = data.metrics.phishClickRate;
  const end = lastOf(org) || 1;
  return { start: org.start, values: org.values.map((v) => round1((d.clickRate * v) / end)) };
}

function deptReportSeries(data: CustomerData, d: DepartmentFixture): MonthlySeries {
  const org = data.human.reportRate;
  const end = lastOf(org);
  return { start: org.start, values: org.values.map((v) => clamp(Math.round(v + d.reportRate - end))) };
}

/** Employees overdue on training, per department, for one month. Parts sum to the S01 total. */
function overdueByDept(data: CustomerData, employees: number, month: ReportingMonth): number[] {
  const t = valueAtOrLast(data.metrics.trainingCompletion, month);
  const total = Math.floor((1 - t / 100) * employees + 1e-9);
  return apportionCapped(total, data.departments.map((d) => d.overdueWeight), data.departments.map((d) => d.headcount));
}

function deptTrainingSeries(data: CustomerData, employees: number, index: number): MonthlySeries {
  const org = data.metrics.trainingCompletion;
  const d = data.departments[index];
  const values = org.values.map((_, i) => {
    const od = overdueByDept(data, employees, addMonths(org.start, i))[index] ?? 0;
    return d && d.headcount > 0 ? round1(((d.headcount - od) / d.headcount) * 100) : 100;
  });
  return { start: org.start, values };
}

function shareFor(total: number, data: CustomerData, index: number | undefined, weight: (d: DepartmentFixture) => number): number {
  if (index === undefined) return total;
  return apportion(total, data.departments.map(weight))[index] ?? 0;
}

// ── Filters ─────────────────────────────────────────────────────────────

function resolveFilters(data: CustomerData, month: ReportingMonth, params: RawSearchParams): HumanFiltersVM {
  const dept = resolveKey(data.departments, params, PARAM_DEPARTMENT);
  return {
    department: dept?.key ?? null,
    departmentLabel: dept?.name ?? "All departments",
    departmentOptions: [{ value: ALL, label: "All departments" }, ...data.departments.map((d) => ({ value: d.key, label: d.name }))],
    ...resolveRange(data.dataStart, month, params),
  };
}

export async function getHumanFilterOptions(ctx: DashboardContext) {
  const data = fixtureFor(ctx.customer);
  return [{ value: ALL, label: "All departments" }, ...data.departments.map((d) => ({ value: d.key, label: d.name }))];
}

// ── View model ──────────────────────────────────────────────────────────

const provenance: { key: SourceKey; provides: string }[] = [
  { key: "awareness", provides: "Phishing simulations, training completion" },
  { key: "email", provides: "User-reported messages, threats blocked" },
];

/** S05 view model, filtered by ?department and ?range. */
export async function getHumanLayer(ctx: DashboardContext, params: RawSearchParams): Promise<HumanLayerVM> {
  const { customer, month } = ctx;
  const data = fixtureFor(customer);
  const f = resolveFilters(data, month, params);
  const n = f.rangeMonths;
  const di = f.department ? data.departments.findIndex((d) => d.key === f.department) : undefined;
  const dept = di !== undefined ? data.departments[di] : undefined;
  const employees = customer.employees;

  // Series in scope (organisation or department).
  const clickS = dept ? deptClickSeries(data, dept) : data.metrics.phishClickRate;
  const reportS = dept ? deptReportSeries(data, dept) : data.human.reportRate;
  const trainingS = di !== undefined ? deptTrainingSeries(data, employees, di) : data.metrics.trainingCompletion;

  // KPIs
  const click = round1(meanOver(clickS, month, n) ?? valueAtOrLast(clickS, month));
  const clickPrev = meanOver(clickS, addMonths(month, -n), n);
  const clickEv = evaluateMetric(def("phishClickRate"), click, clickPrev === undefined ? undefined : round1(clickPrev));
  const yearAgo = valueAt(clickS, addMonths(month, -12));

  const report = Math.round(meanOver(reportS, month, n) ?? valueAtOrLast(reportS, month));
  const reportWindow = windowAt(reportS, month, 12);
  const reportStart = reportWindow[0];
  const reportStatus: HumanKpiVM["status"] =
    !reportStart || reportWindow.length < 2
      ? { tone: "neutral", label: "First months of data" }
      : report > reportStart.value
        ? { tone: "good", label: `Up from ${formatPercent(reportStart.value, 0)}` }
        : report < reportStart.value
          ? { tone: "warning", label: `Down from ${formatPercent(reportStart.value, 0)}` }
          : { tone: "neutral", label: "Unchanged over the year" };

  const training = valueAtOrLast(trainingS, month);
  const trainingEv = evaluateMetric(def("trainingCompletion"), training, valueAt(trainingS, addMonths(month, -1)));
  const overdue = overdueByDept(data, employees, month);
  const overdueTotal = overdue.reduce((a, b) => a + b, 0);
  const overdueInScope = di !== undefined ? (overdue[di] ?? 0) : overdueTotal;

  const reportWeight = (d: DepartmentFixture) => d.headcount * d.reportRate;
  const reportsS = data.metrics.suspiciousReports;
  const reports = shareFor(sumOver(reportsS, month, n), data, di, reportWeight);
  const reportsPrevOrg = n === 1 ? valueAt(reportsS, addMonths(month, -1)) : windowAt(reportsS, addMonths(month, -n), n).length === n ? sumOver(reportsS, addMonths(month, -n), n) : undefined;
  const reportsPrev = reportsPrevOrg === undefined ? undefined : shareFor(reportsPrevOrg, data, di, reportWeight);
  // Month view follows S01 (trailing 3-month average); longer ranges compare with the previous window.
  const trailing = n === 1 ? meanOver(reportsS, addMonths(month, -1), 3) : undefined;
  const reportsBaseline = n === 1 ? (trailing === undefined ? undefined : shareFor(trailing, data, di, reportWeight)) : reportsPrev;
  const reportsEv = evaluateMetric(def("suspiciousReports"), reports, reportsBaseline);

  const repeat = shareFor(valueAtOrLast(data.human.repeatClickers, month), data, di, (d) => d.headcount * d.clickRate);

  const hist = (s: MonthlySeries) => windowAt(s, month).map((p) => p.value);
  const avg = n > 1 ? `${n}-month average · ` : "";
  const kpis: HumanKpiVM[] = [
    {
      id: "click",
      label: "Phishing click rate",
      value: formatPercent(click, 1),
      status: { tone: ragToTone[clickEv.status], label: ragLabel[clickEv.status] },
      target: `Target ${def("phishClickRate").targetLabel}`,
      context: `${avg}${yearAgo !== undefined ? `was ${formatPercent(yearAgo, 1)} a year ago` : `${formatPercent(clickS.values[0] ?? click, 1)} at onboarding`}`,
      history: hist(clickS),
      historyLabel: `Phishing click rate over the last ${hist(clickS).length} months`,
    },
    {
      id: "report",
      label: "Report rate",
      value: formatPercent(report, 0),
      status: reportStatus,
      context: `${avg}users who reported the test email`,
      history: hist(reportS),
      historyLabel: `Report rate over the last ${hist(reportS).length} months`,
    },
    {
      id: "training",
      label: "Training completion",
      value: formatPercent(training, 1),
      status: { tone: ragToTone[trainingEv.status], label: ragLabel[trainingEv.status] },
      target: `Target ${def("trainingCompletion").targetLabel}`,
      context: overdueInScope === 0 ? "Everyone current" : `${plural(overdueInScope, "employee")} overdue`,
      history: hist(trainingS),
      historyLabel: `Training completion over the last ${hist(trainingS).length} months`,
    },
    {
      id: "reports",
      label: "Suspicious emails reported",
      value: formatNumber(reports),
      status: reportsBaseline === undefined ? { tone: "neutral", label: "Not enough history" } : { tone: ragToTone[reportsEv.status], label: ragLabel[reportsEv.status] },
      target: "Higher is better",
      context:
        reportsPrev === undefined
          ? f.periodLabel
          : n === 1
            ? `${reports >= reportsPrev ? "up" : "down"} from ${formatNumber(reportsPrev)} last month`
            : `${formatNumber(reportsPrev)} in the previous ${n} months`,
      ...(dept ? {} : { history: hist(reportsS), historyLabel: `Suspicious emails reported per month over the last ${hist(reportsS).length} months` }),
    },
    {
      id: "repeat",
      label: "Repeat clickers",
      value: formatNumber(repeat),
      status: repeat === 0 ? { tone: "good", label: "None right now" } : { tone: "warning", label: "Coaching scheduled" },
      context: "Clicked 2+ of the last 3 tests",
    },
  ];

  // Click rate by department (C24)
  const deptRows: DepartmentRateVM[] = data.departments
    .map((d) => {
      const v = round1(meanOver(deptClickSeries(data, d), month, n) ?? d.clickRate);
      const band: DepartmentRateVM["band"] = v > CLICK_TARGET * 2 ? "well-above" : v > CLICK_TARGET ? "above" : "within";
      return { id: d.key, label: d.name, value: v, band, selected: d.key === f.department };
    })
    .sort((a, b) => b.value - a.value);
  const top = deptRows[0];
  const above = deptRows.filter((r) => r.band !== "within").length;
  const deptTitle =
    !top || top.value <= CLICK_TARGET
      ? `Every department under the ${CLICK_TARGET}% target`
      : above === deptRows.length
        ? `Every department above target; ${top.label} highest`
        : `${top.label} needs targeted training`;

  // Report rate, 12 months (C25)
  const points = windowAt(reportS, month, 12);
  const first = points[0];
  const last = points[points.length - 1];
  const reportTitle =
    !first || !last || points.length < 2
      ? "Reporting history starts after onboarding"
      : last.value > first.value
        ? "More people are reporting, not just avoiding clicks"
        : last.value < first.value
          ? "Fewer people are reporting than a year ago"
          : "Reporting is flat over the year";

  // Campaigns (T05): last four monthly simulations
  const recipients = data.human.simulationRecipients;
  const campaigns: CampaignVM[] = [0, 1, 2, 3]
    .map((k) => addMonths(month, -k))
    .filter((m) => valueAt(recipients, m) !== undefined)
    .map((m) => {
      const sentOrg = valueAt(recipients, m) ?? 0;
      const clicked = valueAt(clickS, m) ?? 0;
      return {
        month: m,
        theme: campaignTheme(m),
        sent: di !== undefined ? (apportion(sentOrg, data.departments.map((d) => d.headcount))[di] ?? 0) : sentOrg,
        clicked,
        reported: valueAt(reportS, m) ?? 0,
        withinTarget: clicked <= CLICK_TARGET,
      };
    });
  const allAbove = campaigns.every((c) => !c.withinTarget);
  const falling = campaigns.every((c, i) => i === 0 || c.clicked >= (campaigns[i - 1]?.clicked ?? 0));
  const campaignTitle =
    campaigns.length === 0
      ? "No campaigns yet"
      : campaigns.every((c) => c.withinTarget)
        ? `Every recent campaign within the ${CLICK_TARGET}% target`
        : allAbove && falling
          ? `Clicks falling each month, still above ${CLICK_TARGET}%`
          : allAbove
            ? `Every recent campaign above the ${CLICK_TARGET}% target`
            : `${campaigns.filter((c) => c.withinTarget).length} of the last ${campaigns.length} campaigns within target`;

  // Training (C26 + modules)
  const nextMonth = addMonths(month, 1);
  const modules: HumanLayerVM["training"]["modules"] = [
    { id: "annual", name: "Annual security awareness", value: training },
    ...data.human.modules
      .filter((m) => !m.department || !f.department || m.department === f.department)
      .flatMap((m, i) => {
        const v = valueAt(m.completion, month);
        const scope = m.department ? data.departments.find((d) => d.key === m.department)?.name : undefined;
        return v === undefined ? [] : [{ id: `m${i}`, name: m.name, value: v, ...(scope ? { scope } : {}) }];
      }),
  ];

  const statuses = sourceStatuses(data, provenance.map((p) => p.key));
  return {
    month,
    filters: f,
    provenance: provenance.map((p, i) => ({ ...(statuses[i] as (typeof statuses)[number]), provides: p.provides })),
    kpis,
    departments: { title: deptTitle, target: CLICK_TARGET, rows: deptRows },
    reportRate: { title: reportTitle, points, scopeLabel: f.departmentLabel },
    campaigns: { title: campaignTitle, rows: campaigns, target: CLICK_TARGET },
    training: {
      title:
        overdueInScope === 0
          ? dept
            ? `Everyone in ${dept.name} is current`
            : "Everyone is current on training"
          : dept
            ? `${formatNumber(overdueInScope)} of ${formatNumber(dept.headcount)} in ${dept.name} overdue`
            : `${plural(overdueTotal, "employee")} overdue`,
      overdue: data.departments
        .map((d, i) => ({ id: d.key, label: d.name, count: overdue[i] ?? 0, headcount: d.headcount, selected: d.key === f.department }))
        .filter((r) => r.count > 0)
        .sort((a, b) => b.count - a.count),
      total: overdueTotal,
      note:
        overdueTotal === 0
          ? "No reminders needed this month."
          : `Reminders sent ${formatDateShort(`${nextMonth}-01`)}. Managers copied on ${formatDateShort(`${nextMonth}-08`)} if still incomplete.`,
      modules,
    },
  };
}

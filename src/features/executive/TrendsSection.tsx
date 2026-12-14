import { ChartCard } from "@/components/charts/ChartCard";
import { ColumnChart } from "@/components/charts/ColumnChart";
import { LineChart, type LineChartConfig } from "@/components/charts/LineChart";
import { SimpleTable } from "@/components/tables/SimpleTable";
import { formatMonthAxis, formatMonthLong, formatMonthShort, formatPercent } from "@/lib/format";
import type { ExecutiveOverviewVM } from "@/types/executive";

const protectionConfig = (min: number): LineChartConfig => ({
  xKey: "label",
  series: [
    { key: "mfa", label: "MFA adoption", color: "series-1", markers: "end" },
    { key: "patch", label: "Patch compliance · critical", color: "series-2", markers: "end" },
  ],
  valueFormat: "percent",
  yDomain: [min, 100],
  targets: [{ value: 95, label: "Target 95%", style: "dashed" }],
});

/** Headline for the protection trend: slips since a peak beat a 12-month rise. */
function trendTitle(p: ExecutiveOverviewVM["trends"]["protection"]): string {
  const last = p[p.length - 1];
  const first = p[0];
  if (!last || !first) return "Protection controls";
  const series = [
    { name: "MFA adoption", get: (x: (typeof p)[number]) => x.mfa },
    { name: "Critical patching", get: (x: (typeof p)[number]) => x.patch },
  ];
  for (const s of series) {
    const peak = p.reduce((best, x) => (s.get(x) > s.get(best) ? x : best), first);
    if (s.get(last) <= s.get(peak) - 2) return `${s.name} has slipped since ${formatMonthLong(peak.month).split(" ")[0]}`;
  }
  if (last.mfa >= 95 && last.patch >= 95) return "Both protection controls are above the 95% line";
  if (last.mfa > first.mfa && last.patch > first.patch) return "Protection controls are trending to target";
  return "Protection controls are holding below target";
}

export function TrendsSection({ vm }: { vm: ExecutiveOverviewVM }) {
  const p = vm.trends.protection;
  const first = p[0];
  const last = p[p.length - 1];
  const protectionTitle = trendTitle(p);
  const floor = Math.max(0, Math.floor((Math.min(...p.map((x) => Math.min(x.mfa, x.patch))) - 5) / 10) * 10);

  const ph = vm.trends.phishing;
  const phFirst = ph[0];
  const phLast = ph[ph.length - 1];
  const top = vm.trends.topDepartment;

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <ChartCard
        eyebrow={`${p.length}-month trend`}
        title={protectionTitle}
        chart={
          <LineChart
            data={p.map((x) => ({ label: formatMonthAxis(x.month), mfa: x.mfa, patch: x.patch }))}
            config={protectionConfig(Math.min(60, floor))}
            height={240}
            label={`MFA adoption and critical patch compliance by month, ${first ? formatMonthLong(first.month) : ""} to ${last ? formatMonthLong(last.month) : ""}, against a 95% target`}
          />
        }
        table={
          <SimpleTable
            caption="Protection controls by month"
            columns={[
              { key: "m", header: "Month" },
              { key: "mfa", header: "MFA adoption", align: "right", mono: true },
              { key: "patch", header: "Patch · critical", align: "right", mono: true },
            ]}
            rows={p.map((x) => ({ m: formatMonthLong(x.month), mfa: formatPercent(x.mfa, 1), patch: formatPercent(x.patch, 1) }))}
          />
        }
      />
      <ChartCard
        eyebrow={`Phishing click rate · ${ph.length} months`}
        title={phFirst && phLast ? `${formatPercent(phFirst.value, 1)} → ${formatPercent(phLast.value, 1)}` : "Phishing click rate"}
        chart={
          <ColumnChart
            height={196}
            valueFormat="percent"
            showValues="focus"
            labelEvery={2}
            target={{ value: vm.trends.phishingTarget, label: `${vm.trends.phishingTarget}%` }}
            data={ph.map((x, i) => ({
              id: x.month,
              label: formatMonthShort(x.month).split(" ")[0] ?? "",
              longLabel: formatMonthLong(x.month),
              value: x.value,
              tone: i === ph.length - 1 ? "focus" : "context",
            }))}
            label={`Phishing click rate by month, ${phFirst ? formatPercent(phFirst.value, 1) : ""} down to ${phLast ? formatPercent(phLast.value, 1) : ""}; target under 5%`}
          />
        }
        table={
          <SimpleTable
            caption="Phishing click rate by month"
            columns={[
              { key: "m", header: "Month" },
              { key: "v", header: "Click rate", align: "right", mono: true },
            ]}
            rows={ph.map((x) => ({ m: formatMonthLong(x.month), v: formatPercent(x.value, 1) }))}
          />
        }
        footer={
          top ? (
            <p className="text-xs text-ink-2">
              Highest department: <span className="text-ink">{top.name}</span>, <span className="font-mono">{formatPercent(top.clickRate, 1)}</span>
            </p>
          ) : undefined
        }
      />
    </div>
  );
}

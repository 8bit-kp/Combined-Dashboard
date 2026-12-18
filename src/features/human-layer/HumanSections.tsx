import { BarList } from "@/components/charts/BarList";
import { ChartCard } from "@/components/charts/ChartCard";
import { ColumnChart } from "@/components/charts/ColumnChart";
import { Meter } from "@/components/charts/Meter";
import { KpiTile } from "@/components/dashboard/KpiTile";
import { SimpleTable } from "@/components/tables/SimpleTable";
import { Card, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatMonthShort, formatNumber, formatPercent } from "@/lib/format";
import type { MarkTone } from "@/types/chart";
import type { DepartmentRateVM, HumanLayerVM } from "@/types/human-layer";

export function HumanKpis({ vm }: { vm: HumanLayerVM }) {
  return (
    <section aria-label="Human layer summary" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {vm.kpis.map((k) => (
        <KpiTile key={k.id} k={k} />
      ))}
    </section>
  );
}

const bandTone: Record<DepartmentRateVM["band"], MarkTone> = { "well-above": "critical", above: "warning", within: "context" };
const bandLabel: Record<DepartmentRateVM["band"], string> = { "well-above": "More than twice the target", above: "Above target", within: "Within target" };

/** S05-W02 · C24 */
export function DepartmentsCard({ vm }: { vm: HumanLayerVM }) {
  const d = vm.departments;
  const period = vm.filters.rangeMonths > 1 ? `${vm.filters.rangeMonths}-month average, ${vm.filters.periodLabel}` : vm.filters.periodLabel;
  const bands = (["well-above", "above", "within"] as const).filter((b) => d.rows.some((r) => r.band === b));
  return (
    <ChartCard
      eyebrow="Click rate by department"
      title={d.title}
      chart={
        <BarList
          label={`Phishing click rate by department: ${d.rows.map((r) => `${r.label} ${r.value}%`).join(", ")}`}
          valueFormat="percent"
          max={Math.max(20, Math.ceil(Math.max(...d.rows.map((r) => r.value)) / 5) * 5)}
          target={d.target}
          targetLabel={`${d.target}% target`}
          items={d.rows.map((r) => ({
            id: r.id,
            label: r.label,
            value: r.value,
            tone: bandTone[r.band],
            ...(r.selected ? { meta: "Selected department" } : {}),
          }))}
        />
      }
      table={
        <SimpleTable
          caption="Phishing click rate by department"
          columns={[
            { key: "d", header: "Department" },
            { key: "v", header: "Click rate", align: "right" },
            { key: "b", header: `Against ${d.target}% target`, mono: false },
          ]}
          rows={d.rows.map((r) => ({ d: r.label, v: `${r.value}%`, b: bandLabel[r.band] }))}
        />
      }
      footer={
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {bands.map((b) => (
            <span key={b} className="inline-flex items-center gap-1.5">
              <span aria-hidden className={b === "well-above" ? "size-2 rounded-xs bg-critical" : b === "above" ? "size-2 rounded-xs bg-warning" : "size-2 rounded-xs bg-context"} />
              {bandLabel[b]}
            </span>
          ))}
          <span>{period}</span>
        </span>
      }
    />
  );
}

/** S05-W03 · C25 */
export function ReportRateCard({ vm }: { vm: HumanLayerVM }) {
  const r = vm.reportRate;
  const last = r.points[r.points.length - 1];
  return (
    <ChartCard
      eyebrow={`Report rate · ${r.points.length === 12 ? "12 months" : `${r.points.length} months since onboarding`}`}
      title={r.title}
      chart={
        <ColumnChart
          height={200}
          valueFormat="percent"
          domain={[0, Math.max(20, Math.ceil((Math.max(...r.points.map((p) => p.value)) * 1.15) / 10) * 10)]}
          showValues="all"
          label={`Share of users who reported the simulated phish, by month (${r.scopeLabel}): ${r.points.map((p) => `${formatMonthShort(p.month)} ${p.value}%`).join(", ")}`}
          data={r.points.map((p) => ({
            id: p.month,
            label: formatMonthShort(p.month).slice(0, 3),
            shortLabel: formatMonthShort(p.month).slice(0, 1),
            longLabel: formatMonthShort(p.month),
            value: p.value,
            tone: p.month === last?.month ? "focus" : "context",
          }))}
        />
      }
      table={
        <SimpleTable
          caption="Report rate by month"
          columns={[
            { key: "m", header: "Month" },
            { key: "v", header: "Reported", align: "right" },
          ]}
          rows={r.points.map((p) => ({ m: formatMonthShort(p.month), v: `${p.value}%` }))}
        />
      }
      footer={`% of users who reported the simulated phish · ${r.scopeLabel}`}
    />
  );
}

/** S05-W04 · T05 */
export function CampaignsCard({ vm }: { vm: HumanLayerVM }) {
  const c = vm.campaigns;
  return (
    <Card>
      <CardHeader level={2} eyebrow={`Phishing simulations · last ${c.rows.length === 1 ? "campaign" : `${c.rows.length} campaigns`}`} title={c.title} />
      {c.rows.length === 0 ? (
        <EmptyState title="No simulations yet" description="The first campaign runs in the month after onboarding." />
      ) : (
        <div className="-mx-1 overflow-x-auto px-1">
          <table className="w-full min-w-[34rem] text-sm">
            <caption className="sr-only">Last {c.rows.length} phishing simulations</caption>
            <thead>
              <tr className="border-b border-line text-left font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink-3">
                <th scope="col" className="py-2 pr-3 font-normal">Month</th>
                <th scope="col" className="py-2 pr-3 font-normal">Theme</th>
                <th scope="col" className="py-2 pr-3 text-right font-normal">Sent</th>
                <th scope="col" className="py-2 pr-3 text-right font-normal">Clicked</th>
                <th scope="col" className="py-2 pr-3 text-right font-normal">Reported</th>
                <th scope="col" className="py-2 font-normal">Result</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r) => (
                <tr key={r.month} className="border-b border-line last:border-0">
                  <th scope="row" className="py-3 pr-3 text-left font-mono font-normal text-ink">{formatMonthShort(r.month).slice(0, 3)}</th>
                  <td className="py-3 pr-3 text-ink-2">{r.theme}</td>
                  <td className="py-3 pr-3 text-right font-mono tabular-nums text-ink-2">{formatNumber(r.sent)}</td>
                  <td className="py-3 pr-3 text-right font-mono tabular-nums text-ink">{formatPercent(r.clicked, 1)}</td>
                  <td className="py-3 pr-3 text-right font-mono tabular-nums text-ink-2">{formatPercent(r.reported, 0)}</td>
                  <td className="py-3">
                    <StatusBadge size="sm" tone={r.withinTarget ? "good" : "warning"} label={r.withinTarget ? "Within target" : "Above target"} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">
        One simulated phish a month. &ldquo;Above target&rdquo; means more than {c.target}% of recipients clicked.
      </p>
    </Card>
  );
}

/** S05-W05 · C26 + module completion */
export function TrainingCard({ vm }: { vm: HumanLayerVM }) {
  const t = vm.training;
  const worst = t.overdue[0]?.count ?? 0;
  return (
    <Card className="h-full">
      <CardHeader level={2} eyebrow="Training status" title={t.title} />
      {t.overdue.length > 0 ? (
        <>
          <h3 className="mb-3 text-xs text-ink-3">Overdue by department</h3>
          <BarList
            label={`Employees overdue on training by department: ${t.overdue.map((o) => `${o.label} ${o.count}`).join(", ")}`}
            unit="people"
            items={t.overdue.map((o) => ({
              id: o.id,
              label: o.label,
              value: o.count,
              meta: `${o.selected ? "Selected · " : ""}of ${formatNumber(o.headcount)}`,
              tone: o.count === worst ? "warning" : "context",
            }))}
          />
        </>
      ) : null}
      <p className="mt-3 text-xs text-ink-2">{t.note}</p>
      <h3 className="mb-3 mt-6 text-xs text-ink-3">Module completion</h3>
      <ul className="space-y-4">
        {t.modules.map((m) => (
          <li key={m.id}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="min-w-0 text-sm text-ink">
                {m.name}
                {m.scope ? <span className="text-ink-3"> · {m.scope}</span> : null}
              </span>
              <span className="font-mono text-sm tabular-nums text-ink">{formatPercent(m.value, m.value % 1 === 0 ? 0 : 1)}</span>
            </div>
            <Meter value={m.value} target={100} tone={m.value >= 100 ? "good" : m.value < 80 ? "warning" : "focus"} label={`${m.name}: ${m.value}% complete`} />
          </li>
        ))}
      </ul>
    </Card>
  );
}

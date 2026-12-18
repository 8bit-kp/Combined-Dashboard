import { BarList } from "@/components/charts/BarList";
import { ChartCard } from "@/components/charts/ChartCard";
import { Meter } from "@/components/charts/Meter";
import { AnalystNote } from "@/components/dashboard/AnalystNote";
import { KpiTile } from "@/components/dashboard/KpiTile";
import { MiniStats } from "@/components/dashboard/MiniStats";
import { SimpleTable } from "@/components/tables/SimpleTable";
import { Card, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/cn";
import { formatNumber, formatPercent } from "@/lib/format";
import type { ManagedServicesVM } from "@/types/managed-services";

const th = "py-2 pr-3 font-normal";

export function ServiceKpis({ vm }: { vm: ManagedServicesVM }) {
  return (
    <section aria-label="Managed services summary" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
      {vm.kpis.map((k) => (
        <KpiTile key={k.id} k={k} />
      ))}
    </section>
  );
}

/** S07-W02 · C29 */
export function CategoriesCard({ vm }: { vm: ManagedServicesVM }) {
  const c = vm.categories;
  const top = c.rows[0]?.value;
  return (
    <ChartCard
      eyebrow="Tickets by category"
      title={c.title}
      chart={
        <BarList
          label={`Tickets by category: ${c.rows.map((r) => `${r.label} ${r.value}`).join(", ")}`}
          items={c.rows.map((r) => ({ id: r.id, label: r.label, value: r.value, tone: r.value === top ? "focus" : "context" }))}
        />
      }
      table={
        <SimpleTable
          caption="Tickets by category"
          columns={[
            { key: "c", header: "Category" },
            { key: "v", header: "Tickets", align: "right" },
          ]}
          rows={c.rows.map((r) => ({ c: r.label, v: formatNumber(r.value) }))}
        />
      }
      footer={`${vm.filters.periodLabel} · largest category highlighted`}
    />
  );
}

/** S07-W03 · T07 */
export function PriorityCard({ vm }: { vm: ManagedServicesVM }) {
  const p = vm.priorities;
  return (
    <Card className="h-full">
      <CardHeader level={2} eyebrow="SLA by priority" title={p.title} />
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full sm:min-w-[32rem] text-sm">
          <caption className="sr-only">SLA performance by ticket priority</caption>
          <thead>
            <tr className="border-b border-line text-left font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink-3">
              <th scope="col" className={th}>
                Priority
              </th>
              <th scope="col" className={cn(th, "hidden text-right sm:table-cell")}>Response target</th>
              <th scope="col" className={cn(th, "text-right")}>
                Avg response
              </th>
              <th scope="col" className={cn(th, "hidden text-right sm:table-cell")}>Resolution target</th>
              <th scope="col" className="py-2 text-right font-normal">
                Met
              </th>
            </tr>
          </thead>
          <tbody>
            {p.rows.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0">
                <th scope="row" className="py-3 pr-3 text-left font-normal text-ink">
                  {r.label}
                </th>
                <td className="hidden py-3 pr-3 text-right font-mono tabular text-ink-2 sm:table-cell">{r.responseTarget}</td>
                <td className={cn("py-3 pr-3 text-right font-mono tabular", r.withinResponse ? "text-ink" : "text-critical")}>
                  {r.avgResponse}
                  {r.withinResponse ? null : <span className="sr-only"> (slower than target)</span>}
                  {/* Phones: targets fold under the average response. */}
                  <span className="block font-sans text-xs text-ink-3 sm:hidden">
                    target {r.responseTarget} · resolve in {r.resolutionTarget}
                  </span>
                </td>
                <td className="hidden py-3 pr-3 text-right font-mono tabular text-ink-2 sm:table-cell">{r.resolutionTarget}</td>
                <td className="py-3 text-right">
                  <StatusBadge size="sm" tone={r.metTone} label={formatPercent(r.met, 0)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">
        Met = share of tickets resolved within the resolution target · {vm.filters.periodLabel}. Response times in red are slower than target.
      </p>
    </Card>
  );
}

/** S07-W04 */
export function UptimeCard({ vm }: { vm: ManagedServicesVM }) {
  const u = vm.uptime;
  return (
    <Card className="h-full">
      <CardHeader level={2} eyebrow="Critical system uptime" title={u.title} />
      <ul className="divide-y divide-line">
        {u.rows.map((s) => (
          <li key={s.id} className="flex items-center justify-between gap-3 py-3">
            <span className="min-w-0 text-sm text-ink">{s.name}</span>
            <span className="flex shrink-0 items-center gap-3">
              <span className="font-mono text-sm tabular text-ink">{formatPercent(s.value, 2)}</span>
              <StatusBadge size="sm" tone={s.met ? "good" : "critical"} label={s.met ? "Met" : "Missed"} />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 border-t border-line pt-3 text-xs text-ink-3">
        Target {u.target}% for each system · {vm.filters.periodLabel}
      </p>
    </Card>
  );
}

/** S07-W05 */
export function BackupCard({ vm }: { vm: ManagedServicesVM }) {
  const b = vm.backup;
  return (
    <Card className="h-full">
      <CardHeader level={2} eyebrow="Backup & recovery" title={b.title} />
      <MiniStats items={b.stats.map((s) => ({ id: s.id, label: s.label, value: s.value }))} />
      <AnalystNote className="mt-4" tone={b.stats.some((s) => s.tone === "warning") ? "warning" : "neutral"} title="This period">
        {b.note}
      </AnalystNote>
    </Card>
  );
}

/** S07-W06 */
export function ProjectsCard({ vm }: { vm: ManagedServicesVM }) {
  const p = vm.projects;
  return (
    <Card className="h-full">
      <CardHeader level={2} eyebrow="Projects & roadmap" title={p.title} />
      {p.rows.length === 0 ? (
        <EmptyState title="No active projects" description="New projects appear here once they are on the roadmap." />
      ) : (
        <ul className="grid gap-x-10 gap-y-4 lg:grid-cols-2">
          {p.rows.map((r) => (
            <li key={r.id}>
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="min-w-0 text-sm text-ink">{r.name}</span>
                <span className="flex items-center gap-2">
                  <span className="font-mono text-xs tabular text-ink-2">{r.progressLabel}</span>
                  <StatusBadge size="sm" tone={r.status.tone} label={r.status.label} />
                </span>
              </div>
              <Meter
                value={r.progress}
                tone={r.status.tone === "warning" ? "warning" : r.status.tone === "neutral" ? "context" : "focus"}
                label={`${r.name}: ${r.progressLabel}, ${r.status.label}`}
              />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

/** S07-W07 */
export function LifecycleCard({ vm }: { vm: ManagedServicesVM }) {
  const l = vm.lifecycle;
  return (
    <Card className="h-full">
      <CardHeader level={2} eyebrow="Device lifecycle" title={l.title} />
      <dl className="grid grid-cols-2 gap-2">
        {l.stats.map((s) => (
          <div key={s.id} className="rounded-md border border-line px-3 py-2.5">
            <dt className="text-xs text-ink-2">{s.label}</dt>
            <dd className="mt-1 font-mono text-xl font-medium tabular tracking-tighter text-ink">{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">Managed devices as of the end of the month, from RMM inventory.</p>
    </Card>
  );
}

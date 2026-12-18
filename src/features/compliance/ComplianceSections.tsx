import { BarList } from "@/components/charts/BarList";
import { ChartCard } from "@/components/charts/ChartCard";
import { Meter } from "@/components/charts/Meter";
import { AnalystNote } from "@/components/dashboard/AnalystNote";
import { KpiTile } from "@/components/dashboard/KpiTile";
import { SimpleTable } from "@/components/tables/SimpleTable";
import { Card, CardHeader } from "@/components/ui/Card";
import type { ComplianceVM } from "@/types/compliance";

export function ComplianceKpis({ vm }: { vm: ComplianceVM }) {
  return (
    <section aria-label="Compliance summary" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {vm.kpis.map((k) => (
        <KpiTile key={k.id} k={k} />
      ))}
    </section>
  );
}

/** S08-W02 · C30 — breakdown of the selected framework (NIST by default). */
export function BreakdownCard({ vm }: { vm: ComplianceVM }) {
  const b = vm.breakdown;
  return (
    <ChartCard
      id="frameworks"
      eyebrow={b.eyebrow}
      title={b.title}
      chart={
        <BarList
          label={`${b.eyebrow}: ${b.rows.map((r) => `${r.label} ${r.value}%`).join(", ")}`}
          valueFormat="percent"
          target={b.target}
          targetLabel={`${b.target}% target`}
          items={b.rows.map((r) => ({ id: r.id, label: r.label, value: r.value, tone: r.gap ? "focus" : "context" }))}
        />
      }
      table={
        <SimpleTable
          caption={b.eyebrow}
          columns={[
            { key: "a", header: "Area" },
            { key: "v", header: "In place", align: "right" },
          ]}
          rows={b.rows.map((r) => ({ a: r.label, v: `${r.value}%` }))}
        />
      }
      footer="Share of controls in place at month end, from Consltek GRC assessments. The two weakest areas below target are highlighted."
    />
  );
}

/** S08-W05 — third-party risk. */
export function VendorsCard({ vm }: { vm: ComplianceVM }) {
  const v = vm.vendors;
  return (
    <Card className="h-full">
      <CardHeader level={2} eyebrow="Third-party risk" title={v.title} />
      <ul className="space-y-4">
        {v.bars.map((b) => (
          <li key={b.id}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="text-sm text-ink">{b.label}</span>
              <span className="font-mono text-sm tabular text-ink">
                {b.done} / {b.total}
              </span>
            </div>
            <Meter value={b.done} max={Math.max(1, b.total)} tone={b.done >= b.total ? "good" : "focus"} label={`${b.label}: ${b.done} of ${b.total}`} />
          </li>
        ))}
      </ul>
      <AnalystNote className="mt-5" tone={v.noteTone === "warning" ? "warning" : "neutral"} title="Evidence on file">
        {v.note}
      </AnalystNote>
    </Card>
  );
}

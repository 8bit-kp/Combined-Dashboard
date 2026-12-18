import { ChartCard } from "@/components/charts/ChartCard";
import { Funnel } from "@/components/charts/Funnel";
import { HeatTiles } from "@/components/charts/HeatTiles";
import { AnalystNote } from "@/components/dashboard/AnalystNote";
import { KpiTile } from "@/components/dashboard/KpiTile";
import { SimpleTable } from "@/components/tables/SimpleTable";
import { formatNumber } from "@/lib/format";
import type { DetectionVM } from "@/types/detection";

export function DetectionKpis({ vm }: { vm: DetectionVM }) {
  return (
    <section aria-label="Detection and response summary" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {vm.kpis.map((k) => (
        <KpiTile key={k.id} k={k} />
      ))}
    </section>
  );
}

/** S06-W02 · C27 */
export function FunnelCard({ vm }: { vm: DetectionVM }) {
  const fn = vm.funnel;
  return (
    <ChartCard
      eyebrow={fn.eyebrow}
      title={fn.title}
      chart={
        <Funnel
          label={`Alert funnel: ${fn.stages.map((s) => `${s.label} ${formatNumber(s.value)}`).join(", ")}`}
          stages={fn.stages.map((s, i) => ({
            id: s.id,
            label: s.label,
            value: s.value,
            tone: i === fn.stages.length - 1 ? "focus" : "context",
          }))}
        />
      }
      table={
        <SimpleTable
          caption="Alert funnel"
          columns={[
            { key: "s", header: "Stage" },
            { key: "v", header: "Count", align: "right" },
          ]}
          rows={fn.stages.map((s) => ({
            s: s.label,
            v: formatNumber(s.value),
          }))}
        />
      }
      footer={fn.note}
    />
  );
}

/** S06-W03 · C28 */
export function CoverageCard({ vm }: { vm: DetectionVM }) {
  const c = vm.coverage;
  return (
    <ChartCard
      id="coverage"
      eyebrow="Detection coverage · MITRE ATT&CK tactics"
      title={c.title}
      chart={<HeatTiles tiles={c.tactics} target={c.target} columns={4} label="Detection coverage by ATT&CK tactic" />}
      table={
        <SimpleTable
          caption="Detection coverage by ATT&CK tactic"
          columns={[
            { key: "t", header: "Tactic" },
            { key: "v", header: "Coverage", align: "right" },
            { key: "b", header: "Band", mono: false },
          ]}
          rows={c.tactics.map((t) => ({
            t: t.label,
            v: `${t.value}%`,
            b: t.band.label,
          }))}
        />
      }
      after={c.note ? <AnalystNote title="Where to improve next">{c.note}</AnalystNote> : undefined}
      footer={`Share of each tactic's techniques with a working detection, end of month. Strong ${c.target}%+ · Partial 75–84% · Gap below 75%.`}
    />
  );
}

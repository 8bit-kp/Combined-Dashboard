import { ChartCard } from "@/components/charts/ChartCard";
import { ColumnChart } from "@/components/charts/ColumnChart";
import { GroupedBarList } from "@/components/charts/GroupedBarList";
import { AnalystNote } from "@/components/dashboard/AnalystNote";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { Sparkline } from "@/components/charts/Sparkline";
import { SimpleTable } from "@/components/tables/SimpleTable";
import { ContextLink } from "@/components/ui/ContextLink";
import type { PatchComplianceVM, PatchKpiVM } from "@/types/patch-compliance";

function splitUnit(value: string): { value: string; unit?: string } {
  return value.endsWith("%") ? { value: value.slice(0, -1), unit: "%" } : { value };
}

function Kpi({ k }: { k: PatchKpiVM }) {
  const v = splitUnit(k.value);
  return (
    <MetricCard
      label={k.label}
      value={v.value}
      {...(v.unit ? { unit: v.unit } : {})}
      {...(k.status ? { status: k.status } : {})}
      chart={
        k.history && k.history.length > 1 ? (
          <Sparkline values={k.history} label={k.historyLabel ?? k.label} tone={k.status?.tone === "good" ? "context" : "focus"} />
        ) : undefined
      }
      footer={
        <p className="text-xs text-ink-2">
          {k.target ? (
            <>
              <span className="font-mono text-ink">{k.target}</span>
              <span className="text-ink-3"> · </span>
            </>
          ) : null}
          {k.context}
        </p>
      }
    />
  );
}

export function PatchKpis({ vm }: { vm: PatchComplianceVM }) {
  return (
    <section aria-label="Patch compliance summary" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {vm.kpis.map((k) => (
        <Kpi key={k.id} k={k} />
      ))}
    </section>
  );
}

export function GroupsCard({ vm }: { vm: PatchComplianceVM }) {
  const g = vm.groups;
  const selected = vm.filters.device !== null;
  const period = vm.filters.rangeMonths > 1 ? `${vm.filters.rangeMonths}-month average, ${vm.filters.periodLabel}` : vm.filters.periodLabel;
  return (
    <ChartCard
      eyebrow="Compliance by device group"
      title={g.title}
      chart={
        <GroupedBarList
          label={`Critical and high patch compliance by device group: ${g.rows.map((r) => `${r.label} ${r.critical}% critical, ${r.high}% high`).join("; ")}`}
          series={[
            { key: "critical", label: `Critical (target ${g.targets.critical}%)`, tone: "focus" },
            { key: "high", label: `High (target ${g.targets.high}%)`, tone: "context" },
          ]}
          targets={g.targets}
          rows={g.rows.map((r) => ({
            id: r.id,
            label: r.label,
            meta: r.openCritical + r.openHigh === 0 ? "Nothing open" : `${r.openCritical + r.openHigh} open`,
            values: { critical: r.critical, high: r.high },
            dimmed: selected && !r.selected,
          }))}
        />
      }
      table={
        <SimpleTable
          caption="Patch compliance by device group"
          columns={[
            { key: "g", header: "Device group" },
            { key: "c", header: "Critical", align: "right" },
            { key: "h", header: "High", align: "right" },
            { key: "o", header: "Open (crit + high)", align: "right" },
          ]}
          rows={g.rows.map((r) => ({ g: r.label, c: `${r.critical}%`, h: `${r.high}%`, o: `${r.openCritical} + ${r.openHigh}` }))}
        />
      }
      after={
        g.alert ? (
          <AnalystNote tone="warning" title="Where the backlog sits">
            {g.alert.text}
            {g.alert.decisionNumber !== undefined ? (
              <>
                {" "}
                <ContextLink href="/#decisions" className="text-ink underline underline-offset-4 hover:text-ink-2">
                  See leadership item {g.alert.decisionNumber}.
                </ContextLink>
              </>
            ) : null}
          </AnalystNote>
        ) : undefined
      }
      footer={`Share of findings closed within SLA · ${period}. Markers show each severity's target.`}
    />
  );
}

export function WeeklyCard({ vm }: { vm: PatchComplianceVM }) {
  const w = vm.weekly;
  const first = w.weeks[0];
  const last = w.weeks[w.weeks.length - 1];
  return (
    <ChartCard
      eyebrow="Weekly critical patch SLA · last 13 weeks"
      title={w.title}
      chart={
        <ColumnChart
          height={190}
          valueFormat="percent"
          domain={[0, 100]}
          showValues="none"
          labelEvery={3}
          target={{ value: w.target, label: `${w.target}%` }}
          label={`Critical findings closed within 72 hours, by week (${w.scopeLabel}): ${w.metCount} of 13 weeks met the ${w.target}% target`}
          data={w.weeks.map((x) => ({
            id: x.id,
            label: x.label,
            longLabel: `Week of ${x.longLabel}`,
            value: x.value,
            tone: x.met ? "focus" : "context",
            note: x.met ? `Met ${w.target}% target` : `Missed ${w.target}% target`,
          }))}
        />
      }
      table={
        <SimpleTable
          caption="Weekly critical patch SLA"
          columns={[
            { key: "w", header: "Week" },
            { key: "v", header: "Within 72h", align: "right" },
            { key: "m", header: "Target", align: "right", mono: false },
          ]}
          rows={w.weeks.map((x) => ({ w: x.longLabel, v: `${x.value}%`, m: x.met ? "Met" : "Missed" }))}
        />
      }
      footer={
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2 rounded-xs bg-focus" /> Met target
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2 rounded-xs bg-context" /> Missed
          </span>
          <span>
            {first?.label} – {last?.longLabel.split(" – ")[1]} · {w.scopeLabel}
          </span>
        </span>
      }
    />
  );
}

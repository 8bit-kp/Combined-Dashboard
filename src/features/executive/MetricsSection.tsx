import { SparkColumns } from "@/components/charts/SparkColumns";
import { Sparkline } from "@/components/charts/Sparkline";
import { Delta } from "@/components/dashboard/Delta";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { SourceChip } from "@/components/dashboard/SourceChip";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import { formatMetricValue } from "@/lib/narrative";
import { ragLabel } from "@/lib/status";
import type { ExecutiveOverviewVM, MetricVM } from "@/types/executive";
import { metricGroupLabel, type MetricGroup } from "@/types/metrics";
import { ragToTone } from "@/types/status";
import { deltaSpec, metricParts } from "./format";

function trendLabel(m: MetricVM): string {
  const first = m.history[0];
  const last = m.history[m.history.length - 1];
  if (!first || !last) return m.label;
  const fmt = (v: number) => formatMetricValue({ unit: m.unit, value: v });
  if (m.historyForm === "columns") {
    return `Security incidents per month over ${m.history.length} months: ${m.history.map((p) => p.value).join(", ")}`;
  }
  return `${m.label}: ${fmt(first.value)} to ${fmt(last.value)} over ${m.history.length} months`;
}

function ScorecardMetric({ m }: { m: MetricVM }) {
  const parts = metricParts(m);
  const spec = deltaSpec(m);
  const delta = m.previous !== undefined && m.key !== "incidents" ? Math.round((m.value - m.previous) * 10) / 10 : undefined;
  return (
    <MetricCard
      href={m.href}
      labelLines={2}
      label={m.label}
      value={parts.value}
      {...(parts.unit ? { unit: parts.unit } : {})}
      status={{ tone: ragToTone[m.status], label: ragLabel[m.status] }}
      {...(delta !== undefined
        ? { delta: <Delta value={delta} direction={m.direction} unit={spec.unit} fractionDigits={spec.digits} context="vs last month" /> }
        : {})}
      chart={
        m.history.length > 1 ? (
          m.historyForm === "columns" ? (
            <SparkColumns values={m.history.map((p) => p.value)} label={trendLabel(m)} />
          ) : (
            <Sparkline values={m.history.map((p) => p.value)} label={trendLabel(m)} tone={m.status === "green" ? "context" : "focus"} />
          )
        ) : undefined
      }
      footer={
        <div className="space-y-2">
          <p className="text-xs text-ink-2">
            <span className="text-ink-3">Target </span>
            <span className="font-mono text-ink">{m.targetLabel}</span>
            <span className="text-ink-3"> · </span>
            {m.context}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {m.sources.map((s) => (
              <SourceChip key={s.key} label={s.label} state={s.status} />
            ))}
          </div>
        </div>
      }
    />
  );
}

const groupGrid: Record<MetricGroup, string> = {
  protection: "sm:grid-cols-2 xl:grid-cols-4",
  human: "sm:grid-cols-2 xl:grid-cols-3",
  detection: "sm:grid-cols-2",
};

export function MetricsSection({ vm }: { vm: ExecutiveOverviewVM }) {
  const groups = (["protection", "human", "detection"] as const).map((g) => ({ g, items: vm.metrics.filter((m) => m.group === g) }));
  const [protection, ...rest] = groups;
  const renderGroup = ({ g, items }: { g: MetricGroup; items: MetricVM[] }, className?: string) => (
    <div key={g} className={cn("space-y-3", className)}>
      <Eyebrow>{metricGroupLabel[g]}</Eyebrow>
      <div className={cn("grid gap-4", groupGrid[g])}>
        {items.map((m) => (
          <ScorecardMetric key={m.key} m={m} />
        ))}
      </div>
    </div>
  );
  return (
    <section aria-labelledby="metrics-title" className="space-y-5">
      <SectionHeader id="metrics-title" title="Monthly security metrics" description="Nine board metrics against target. Select any metric to drill down." />
      {protection ? renderGroup(protection) : null}
      <div className="grid gap-5 xl:grid-cols-5">
        {rest.map((grp) => renderGroup(grp, grp.g === "human" ? "xl:col-span-3" : "xl:col-span-2"))}
      </div>
    </section>
  );
}

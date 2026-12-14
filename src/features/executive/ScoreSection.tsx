import { BarList } from "@/components/charts/BarList";
import { ColumnChart } from "@/components/charts/ColumnChart";
import { Legend } from "@/components/charts/Legend";
import { TickGauge } from "@/components/charts/TickGauge";
import { AnalystNote } from "@/components/dashboard/AnalystNote";
import { Delta } from "@/components/dashboard/Delta";
import { StatTile } from "@/components/dashboard/StatTile";
import { TargetLedger } from "@/components/dashboard/TargetLedger";
import { Card, CardHeader } from "@/components/ui/Card";
import { TextLink } from "@/components/ui/TextLink";
import { formatMonthLong } from "@/lib/format";
import { addMonths, formatQuarterLong, formatQuarterShort } from "@/lib/period";
import type { ExecutiveOverviewVM } from "@/types/executive";

export function ScoreHero({ vm }: { vm: ExecutiveOverviewVM }) {
  const s = vm.score;
  const toTarget = s.target - s.value;
  return (
    <Card emphasis className="flex flex-col">
      <CardHeader
        level={2}
        eyebrow={`Consltek security score · ${formatQuarterLong(s.quarter)}`}
        title={s.bandLabel}
      />
      <TickGauge className="mt-5" value={s.value} target={s.target} label={`Security score ${s.value} out of 100, target ${s.target}`}>
        <span className="font-mono text-display font-medium tracking-tightest tabular text-ink">{s.value}</span>
        <span className="text-xs text-ink-3">out of 100</span>
      </TickGauge>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        {s.lastQuarter !== undefined ? <Delta value={s.value - s.lastQuarter} direction="higher" unit=" pts" context="this quarter" /> : null}
        <span className="text-xs text-ink-3">{toTarget > 0 ? `${toTarget} pts to target` : "At or above target"}</span>
      </div>
      <p className="mt-4 text-pretty text-sm text-ink-2">{s.narrative}</p>
      <TargetLedger
        className="mt-4"
        rows={[
          { label: "Peer median", value: String(s.peerMedian) },
          { label: "Target", value: String(s.target) },
          { label: "Last quarter", value: s.lastQuarter !== undefined ? String(s.lastQuarter) : "Not scored" },
        ]}
      />
      {s.history.length > 1 ? (
        <ColumnChart
          className="mt-9"
          height={72}
          showValues="all"
          data={s.history.map((h, i) => ({
            id: h.quarter,
            label: formatQuarterShort(h.quarter),
            longLabel: formatQuarterLong(h.quarter),
            value: h.value,
            tone: i === s.history.length - 1 ? "focus" : "context",
          }))}
          label={`Score by quarter: ${s.history.map((h) => `${formatQuarterShort(h.quarter)} ${h.value}`).join(", ")}`}
        />
      ) : null}
      <TextLink href="/security-score" className="mt-auto pt-5">
        How this score is calculated
      </TextLink>
    </Card>
  );
}

export function PillarCard({ vm }: { vm: ExecutiveOverviewVM }) {
  const ps = vm.score.pillars;
  const at = ps.filter((p) => p.score >= p.target).length;
  const lowest = [...ps].sort((a, b) => a.score - b.score)[0];
  return (
    <Card className="flex flex-col">
      <CardHeader
        level={2}
        eyebrow="Score by pillar"
        title={`${at} of ${ps.length} pillars at target${lowest && lowest.score < lowest.target ? `; ${lowest.name} trails` : ""}`}
        action={<TextLink href="/security-score">Breakdown</TextLink>}
      />
      <BarList
        className="mt-5"
        valueFormat="number"
        max={100}
        target={85}
        targetLabel="Pillar target 85"
        label="Pillar scores against the pillar target"
        items={ps.map((p) => ({
          id: p.key,
          label: p.name,
          meta: `${Math.round(p.weight * 100)}% weight${p.change !== undefined && p.change !== 0 ? ` · ${p.change > 0 ? "+" : "−"}${Math.abs(p.change)} this quarter` : ""}`,
          value: p.score,
          tone: p.score >= p.target ? "focus" : "context",
        }))}
      />
      <Legend
        className="mt-4"
        items={[
          { label: "At or above target", tone: "focus" },
          { label: "Below target", tone: "context" },
        ]}
      />
      <p className="mt-auto pt-4 text-xs text-ink-3">Scored with the Consltek methodology from integrated tool data.</p>
    </Card>
  );
}

export function SummaryStrip({ vm }: { vm: ExecutiveOverviewVM }) {
  const s = vm.summary;
  const notImproving = s.needAttention - s.needAttentionImproving;
  const prevMonth = formatMonthLong(addMonths(vm.month, -1)).split(" ")[0];
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="grid grid-cols-3 gap-3 lg:col-span-6">
        <StatTile label="At target" value={String(s.atTarget)} unit={`of ${s.total}`} tone="good" caption="Meeting their target" />
        <StatTile label="Improving" value={String(s.improving)} unit={`of ${s.total}`} tone="info" caption={`Better than ${prevMonth}`} />
        <StatTile
          label="Need attention"
          value={String(s.needAttention)}
          unit={`of ${s.total}`}
          tone={s.needAttention === 0 ? "good" : notImproving > 0 ? "critical" : "warning"}
          caption={s.needAttention === 0 ? "None this month" : notImproving === 0 ? "All improving" : `${notImproving} not improving`}
          captionTone={s.needAttention === 0 ? "good" : notImproving > 0 ? "critical" : "warning"}
        />
      </div>
      <AnalystNote className="lg:col-span-6" title="This month in plain English" byline={`${vm.preparedBy} · Consltek vCISO`}>
        {vm.plainEnglish.join(" ")}
      </AnalystNote>
    </div>
  );
}

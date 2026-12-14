import { BarList } from "@/components/charts/BarList";
import { ChartCard } from "@/components/charts/ChartCard";
import { LineChart } from "@/components/charts/LineChart";
import { Delta } from "@/components/dashboard/Delta";
import { Card, CardHeader } from "@/components/ui/Card";
import { ContextLink } from "@/components/ui/ContextLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { SimpleTable } from "@/components/tables/SimpleTable";
import { cn } from "@/lib/cn";
import { formatMonthLong } from "@/lib/format";
import { formatQuarterLong, formatQuarterShort } from "@/lib/period";
import type { SecurityScoreVM } from "@/types/security-score";
import { CheckCircle2 } from "lucide-react";
import { BandScale } from "./BandScale";
import { PointsBar } from "./PointsBar";

function heroSentence(vm: SecurityScoreVM): string {
  const s = vm.score;
  const parts: string[] = [];
  if (s.lastQuarter !== undefined) {
    const d = s.value - s.lastQuarter;
    parts.push(d === 0 ? "Unchanged this quarter" : `${d > 0 ? "Up" : "Down"} ${Math.abs(d)} ${Math.abs(d) === 1 ? "point" : "points"} this quarter`);
  }
  const since = s.value - vm.onboarding.value;
  if (vm.onboarding.quarter !== s.quarter) {
    parts.push(`${since >= 0 ? `${since} ${since === 1 ? "point" : "points"} up` : `${Math.abs(since)} points down`} since Consltek onboarding (${formatQuarterLong(vm.onboarding.quarter)})`);
  } else {
    parts.push(`first quarter scored after Consltek onboarding (${formatQuarterLong(vm.onboarding.quarter)})`);
  }
  const first = parts.join(" and ");
  const next = vm.nextBand ? ` ${vm.nextBand.gap} ${vm.nextBand.gap === 1 ? "point" : "points"} from the ${vm.nextBand.label} band.` : " In the top band.";
  return `${first.charAt(0).toUpperCase()}${first.slice(1)}.${next}`;
}

export function ScoreHeroCard({ vm }: { vm: SecurityScoreVM }) {
  const s = vm.score;
  return (
    <Card emphasis className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-micro uppercase tracking-label text-ink-3">
            Consltek security score · {formatQuarterLong(s.quarter)}
          </p>
          <h2 className="mt-3 flex items-baseline gap-2">
            <span className="font-mono text-display font-medium tracking-tightest tabular text-ink">{s.value}</span>
            <span className="font-mono text-lg text-ink-3">/ 100</span>
            <span className="ml-2 text-lg font-medium text-ink">{s.bandLabel.replace(" posture", "")}</span>
          </h2>
        </div>
        <div className="flex flex-col items-start gap-1 sm:items-end">
          {s.lastQuarter !== undefined ? <Delta value={s.value - s.lastQuarter} direction="higher" unit=" pts" context="vs last quarter" /> : null}
          <p className="text-xs text-ink-3">
            Target <span className="font-mono text-ink-2">{s.target}</span> · Next review {formatMonthLong(vm.nextReview)}
          </p>
        </div>
      </div>
      <p className="max-w-3xl text-pretty text-sm text-ink-2">{heroSentence(vm)}</p>
      <BandScale bands={vm.bands} value={s.value} />
      <div className="space-y-3 border-t border-line pt-5">
        <p className="text-sm text-ink-2">Points earned by pillar</p>
        <PointsBar pillars={vm.pillars} notEarned={vm.notEarned} />
      </div>
    </Card>
  );
}

function historyTitle(vm: SecurityScoreVM): string {
  const h = vm.score.history;
  const last = h[h.length - 1];
  const prev = h[h.length - 2];
  if (!last) return "Score history";
  if (h.length < 2) return "History starts next quarter";
  if (last.value >= vm.score.target) return `Above the ${vm.score.target} target`;
  if (prev && last.value < prev.value) return "Score dipped this quarter";
  const rising = h.every((p, i) => i === 0 || p.value >= (h[i - 1]?.value ?? 0));
  return rising ? `Steady climb toward the ${vm.score.target} target` : `Below the ${vm.score.target} target`;
}

export function HistoryCard({ vm }: { vm: SecurityScoreVM }) {
  const h = vm.score.history;
  const min = Math.min(...h.map((p) => p.value), vm.score.peerMedian);
  return (
    <ChartCard
      eyebrow="Score history"
      title={historyTitle(vm)}
      chart={
        <LineChart
          height={240}
          data={h.map((p) => ({ q: formatQuarterShort(p.quarter), score: p.value }))}
          config={{
            xKey: "q",
            series: [{ key: "score", label: "Security score", color: "focus", markers: "all", labels: true }],
            valueFormat: "number",
            yDomain: [Math.max(0, Math.floor((min - 8) / 5) * 5), 100],
            hideYAxis: true,
            targets: [
              { value: vm.score.target, label: `Target ${vm.score.target}`, style: "dashed" },
              { value: vm.score.peerMedian, label: `Peer median ${vm.score.peerMedian}`, style: "dotted" },
            ],
          }}
          label={`Security score by quarter: ${h.map((p) => `${formatQuarterShort(p.quarter)} ${p.value}`).join(", ")}; target ${vm.score.target}, peer median ${vm.score.peerMedian}`}
        />
      }
      table={
        <SimpleTable
          caption="Security score by quarter"
          columns={[
            { key: "q", header: "Quarter" },
            { key: "s", header: "Score", align: "right", mono: true },
          ]}
          rows={h.map((p) => ({ q: formatQuarterLong(p.quarter), s: p.value }))}
        />
      }
    />
  );
}

export function BuildTable({ vm }: { vm: SecurityScoreVM }) {
  const ps = vm.pillars;
  return (
    <Card flush>
      <div className="p-5 pb-0">
        <CardHeader level={2} eyebrow="How the score is built" title="Six weighted pillars, scored from live tool data" />
      </div>
      <div className="mt-4 hidden overflow-x-auto lg:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Pillar build-up: weight, score, points, data sources and biggest driver</caption>
          <thead>
            <tr className="border-y border-line font-mono text-micro uppercase tracking-label text-ink-3">
              <th scope="col" className="py-2.5 pl-5 pr-4 font-normal">Pillar</th>
              <th scope="col" className="py-2.5 pr-4 text-right font-normal">Weight</th>
              <th scope="col" className="w-40 py-2.5 pr-4 font-normal">Score</th>
              <th scope="col" className="py-2.5 pr-4 text-right font-normal">Points</th>
              <th scope="col" className="py-2.5 pr-4 font-normal">Data sources</th>
              <th scope="col" className="py-2.5 pr-5 font-normal">Biggest driver this quarter</th>
            </tr>
          </thead>
          <tbody>
            {ps.map((p) => {
              const below = p.score < p.target;
              return (
                <tr key={p.key} className="border-b border-line align-top last:border-0">
                  <th scope="row" className="py-3 pl-5 pr-4 font-normal">
                    <ContextLink href={p.href} className="text-ink underline-offset-4 hover:underline">
                      {p.name}
                    </ContextLink>
                  </th>
                  <td className="py-3 pr-4 text-right font-mono tabular text-ink-2">{Math.round(p.weight * 100)}%</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="w-7 font-mono tabular text-ink">{p.score}</span>
                      <span className="relative h-1.5 flex-1 rounded-xs bg-surface-3">
                        <span className={cn("absolute inset-y-0 left-0 rounded-r-xs", below ? "bg-context" : "bg-focus")} style={{ width: `${p.score}%` }} />
                        <span aria-hidden className="absolute -top-1 h-3.5 w-0.5 rounded-full bg-ink" style={{ left: `${p.target}%` }} />
                      </span>
                    </div>
                    {below ? <span className="mt-1 block text-xs text-ink-3">{p.target - p.score} below target</span> : null}
                  </td>
                  <td className="whitespace-nowrap py-3 pr-4 text-right font-mono tabular text-ink">
                    {p.points.toFixed(1)}
                    <span className="text-ink-3"> / {p.maxPoints}</span>
                  </td>
                  <td className="py-3 pr-4 text-ink-2">{p.sources.join(", ")}</td>
                  <td className="py-3 pr-5 text-ink-2">{p.driver}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-line-strong">
              <th scope="row" className="py-3 pl-5 pr-4 text-left font-medium text-ink">Total</th>
              <td className="py-3 pr-4 text-right font-mono tabular text-ink-2">100%</td>
              <td className="py-3 pr-4 font-mono tabular text-ink">{vm.score.value}</td>
              <td className="whitespace-nowrap py-3 pr-4 text-right font-mono tabular text-ink">
                {(100 - vm.notEarned).toFixed(1)}
                <span className="text-ink-3"> / 100</span>
              </td>
              <td colSpan={2} className="py-3 pr-5 text-xs text-ink-3">Overall score = points earned, rounded down</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <ul className="mt-4 divide-y divide-line border-t border-line lg:hidden">
        {ps.map((p) => (
          <li key={p.key} className="space-y-1 px-5 py-3">
            <div className="flex items-baseline justify-between gap-3">
              <ContextLink href={p.href} className="text-sm text-ink underline-offset-4 hover:underline">
                {p.name}
              </ContextLink>
              <span className="font-mono text-sm tabular text-ink">
                {p.score} <span className="text-ink-3">· {p.points.toFixed(1)} / {p.maxPoints} pts</span>
              </span>
            </div>
            <p className="text-xs text-ink-3">
              {Math.round(p.weight * 100)}% weight · {p.sources.join(", ")}
            </p>
            <p className="text-sm text-ink-2">{p.driver}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function ActionsCard({ vm }: { vm: SecurityScoreVM }) {
  const total = vm.actions.reduce((a, x) => a + x.impact, 0);
  return (
    <Card className="flex flex-col">
      <CardHeader
        level={2}
        eyebrow="What would raise the score"
        title={vm.actions.length === 0 ? "No open actions" : `Estimated impact of ${vm.actions.length} open ${vm.actions.length === 1 ? "action" : "actions"}`}
      />
      {vm.actions.length === 0 ? (
        <EmptyState icon={<CheckCircle2 />} title="Nothing open this quarter" description="New actions appear when the vCISO identifies them." className="mt-5" />
      ) : (
        <>
          <ol className="mt-5 divide-y divide-line">
            {vm.actions.map((a) => (
              <li key={a.id} className="flex items-start gap-4 py-3 first:pt-0">
                <span className="w-12 shrink-0 font-mono text-lg font-medium tabular text-ink">+{a.impact.toFixed(1)}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-ink">{a.title}</p>
                  {a.link.kind === "decision" ? (
                    <ContextLink href="/#decisions" className="text-xs text-ink-2 underline-offset-4 hover:text-ink hover:underline">
                      Leadership item {a.link.number}
                    </ContextLink>
                  ) : (
                    <p className="text-xs text-ink-3">{a.link.owner}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
          {vm.projected ? (
            <p className="mt-auto border-t border-line pt-4 text-sm text-ink-2">
              Completing {vm.actions.length === 1 ? "it" : vm.actions.length === 2 ? "both" : `all ${vm.actions.length}`} adds about{" "}
              <span className="font-mono text-ink">{total.toFixed(1)}</span> points, to about{" "}
              <span className="font-mono text-ink">{vm.projected.value}</span> ({vm.projected.bandLabel}).
            </p>
          ) : null}
        </>
      )}
    </Card>
  );
}

export function BenchmarkCard({ vm }: { vm: SecurityScoreVM }) {
  const median = vm.benchmark.rows.find((r) => r.id === "median")?.value ?? 0;
  const top = vm.benchmark.rows.find((r) => r.id === "top")?.value ?? 0;
  const v = vm.score.value;
  const title = v >= top ? "In the top quartile of peers" : v >= median ? `${v - median} points above the peer median` : `${median - v} points below the peer median`;
  return (
    <Card className="flex flex-col">
      <CardHeader level={2} eyebrow="Peer benchmark" title={title} />
      <p className="mt-1 text-xs text-ink-3">{vm.benchmark.cohort}</p>
      <BarList
        className="mt-5"
        max={100}
        label={`Security score compared with peers: ${vm.benchmark.rows.map((r) => `${r.label} ${r.value}`).join(", ")}`}
        items={vm.benchmark.rows.map((r) => ({ id: r.id, label: r.label, value: r.value, tone: r.isCustomer ? "focus" : "context" }))}
      />
      <p className="mt-auto pt-5 text-xs text-ink-3">Sample benchmark: drawn from Consltek-managed customers of similar size and industry.</p>
    </Card>
  );
}

export function MethodologyCard({ vm }: { vm: SecurityScoreVM }) {
  return (
    <Card>
      <CardHeader level={2} eyebrow="Methodology notes" title="How to read the score" />
      <ul className="mt-4 grid gap-3 text-sm text-ink-2 md:grid-cols-2">
        {vm.methodology.map((n) => (
          <li key={n} className="flex gap-2.5">
            <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-ink-3" />
            {n}
          </li>
        ))}
      </ul>
    </Card>
  );
}

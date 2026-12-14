import type { Metadata } from "next";
import Link from "next/link";
import { BarList } from "@/components/charts/BarList";
import { ChartCard } from "@/components/charts/ChartCard";
import { ColumnChart } from "@/components/charts/ColumnChart";
import { Funnel } from "@/components/charts/Funnel";
import { GroupedBarList } from "@/components/charts/GroupedBarList";
import { HeatTiles } from "@/components/charts/HeatTiles";
import { Legend } from "@/components/charts/Legend";
import { RiskMatrix } from "@/components/charts/RiskMatrix";
import { StackedBar } from "@/components/charts/StackedBar";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { SourceChip } from "@/components/dashboard/SourceChip";
import { StatTile } from "@/components/dashboard/StatTile";
import { SimpleTable } from "@/components/tables/SimpleTable";
import { LineChart } from "@/components/charts/LineChart";
import { Meter } from "@/components/charts/Meter";
import { Sparkline } from "@/components/charts/Sparkline";
import { TickGauge } from "@/components/charts/TickGauge";
import { AnalystNote } from "@/components/dashboard/AnalystNote";
import { Delta } from "@/components/dashboard/Delta";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { TargetLedger } from "@/components/dashboard/TargetLedger";
import { BrandMark } from "@/components/layout/BrandMark";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ButtonsDemo, ControlsDemo, OverlaysDemo } from "@/features/design-system/components/InteractiveDemo";
import { TableDemo } from "@/features/design-system/components/TableDemo";
import {
  agentHealth,
  alertFunnel,
  attackCoverage,
  endpointsByOs,
  findings,
  groupedCompliance,
  patchSla,
  riskCounts,
  scoreColumns,
  scoreLine,
  scoreLineConfig,
  weeklySla,
  complianceByGroup,
  mfaSeries,
  patchCriticalSeries,
  patchTrend,
  patchTrendConfig,
  phishingSeries,
  securityScore,
} from "@/features/design-system/sample-data";
import { deriveRag, ragLabel } from "@/lib/status";
import { ragToTone } from "@/types/status";
import { Inbox } from "lucide-react";

export const metadata: Metadata = { title: "Design system" };

const swatchGroups: { title: string; items: { token: string; cls: string; role: string; ring?: boolean }[] }[] = [
  {
    title: "Planes",
    items: [
      { token: "page", cls: "bg-page", role: "App background", ring: true },
      { token: "surface", cls: "bg-surface", role: "Cards", ring: true },
      { token: "surface-2", cls: "bg-surface-2", role: "Raised / hover", ring: true },
      { token: "surface-3", cls: "bg-surface-3", role: "Tracks, wells", ring: true },
    ],
  },
  {
    title: "Ink",
    items: [
      { token: "ink", cls: "bg-ink", role: "Primary text, values" },
      { token: "ink-2", cls: "bg-ink-2", role: "Secondary text" },
      { token: "ink-3", cls: "bg-ink-3", role: "Labels, metadata" },
      { token: "context", cls: "bg-context", role: "Receding chart marks" },
    ],
  },
  {
    title: "Accent — electric lime",
    items: [
      { token: "accent", cls: "bg-accent", role: "Primary action, active nav" },
      { token: "focus", cls: "bg-focus", role: "Focus series, gauge" },
      { token: "accent-soft", cls: "bg-accent-soft", role: "Selected wash", ring: true },
      { token: "series-1 / 2", cls: "bg-[linear-gradient(90deg,var(--c-series-1)_50%,var(--c-series-2)_50%)]", role: "Comparison series" },
    ],
  },
  {
    title: "Status — reserved, always labelled",
    items: [
      { token: "good", cls: "bg-good", role: "On target" },
      { token: "warning", cls: "bg-warning", role: "Improving / high" },
      { token: "critical", cls: "bg-critical", role: "Needs attention" },
      { token: "info", cls: "bg-info", role: "Informational" },
    ],
  },
];

const typeScale = [
  { name: "display · mono 64", cls: "font-mono text-display font-medium tracking-tightest", sample: "82" },
  { name: "kpi · mono 32", cls: "font-mono text-kpi font-medium tracking-tighter", sample: "6.2%" },
  { name: "2xl · page title 28", cls: "text-2xl font-semibold tracking-tighter", sample: "Executive overview" },
  { name: "lg · section 20", cls: "text-lg font-medium tracking-tight", sample: "Finance needs targeted training" },
  { name: "md · card title 16", cls: "text-md font-medium tracking-tight", sample: "Patch compliance by device group" },
  { name: "base · body 14", cls: "text-base text-ink-2", sample: "Critical patching is above target for the third month running." },
  { name: "xs · caption 12", cls: "text-xs text-ink-3", sample: "Updated 2 hrs ago from 10 sources" },
  { name: "micro · label 11", cls: "font-mono text-micro uppercase tracking-label text-ink-3", sample: "Source · EDR / XDR" },
];

const phishRag = deriveRag({ value: 6.2, target: 5, direction: "lower", previous: 6.9 });
const patchHighRag = deriveRag({ value: 87, target: 90, direction: "higher", previous: 85 });

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 space-y-5">
      <div className="space-y-1">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={`${id}-title`} className="text-xl font-semibold tracking-tighter">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-[var(--z-header)] border-b border-line bg-page/85 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[var(--layout-content-max)] items-center justify-between gap-4 px-5 lg:px-8">
          <Link href="/" className="rounded-sm">
            <BrandMark />
          </Link>
          <nav aria-label="Showcase sections" className="hidden items-center gap-1 text-sm md:flex">
            {["color", "type", "controls", "data", "patterns", "charts", "tables", "states"].map((s) => (
              <a key={s} href={`#${s}`} className="rounded-md px-2.5 py-1.5 capitalize text-ink-2 hover:bg-surface-2 hover:text-ink">
                {s}
              </a>
            ))}
          </nav>
          <ThemeToggle showLabel />
        </div>
      </header>

      <main className="mx-auto max-w-[var(--layout-content-max)] space-y-16 px-5 py-10 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <Badge tone="accent" mono>
            Gate 3 · approved
          </Badge>
          <h1 className="text-2xl font-semibold tracking-tighter sm:text-[2.25rem] sm:leading-[2.5rem]">
            Dark command center
          </h1>
          <p className="text-md text-ink-2">
            A security-operations console for executives: graphite planes, one electric-lime accent that marks
            what matters, monospaced figures you can scan in a second, and status colours reserved strictly for status.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge mono>Space Grotesk</Badge>
            <Badge mono>JetBrains Mono</Badge>
            <Badge mono>Dark-first · light secondary</Badge>
            <Badge mono>WCAG AA text</Badge>
          </div>
        </div>

        {/* COLOUR */}
        <Section id="color" eyebrow="01 · Colour" title="Graphite planes, one accent, reserved status">
          <div className="grid gap-5 md:grid-cols-2">
            {swatchGroups.map((g) => (
              <Card key={g.title}>
                <CardHeader eyebrow={g.title} />
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {g.items.map((s) => (
                    <li key={s.token} className="space-y-2">
                      <span className={`block h-14 rounded-md ${s.cls} ${s.ring ? "border border-line-strong" : ""}`} />
                      <p className="font-mono text-micro text-ink">{s.token}</p>
                      <p className="text-xs text-ink-3">{s.role}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
          <AnalystNote title="Why lime" byline="Validated with the dataviz palette checker">
            Orange collided with the amber warning colour (ΔE 9.5) and cyan sat too close to the good-green at chart
            lightness. Lime stays clearly separate from good (ΔE 27.7) and warning (ΔE 22.4), including under
            colour-vision deficiency simulation. On white, darkened lime drifts into green and amber, so light mode
            highlights data in ink and keeps lime for fills (buttons, active navigation, selection).
          </AnalystNote>
        </Section>

        {/* TYPE */}
        <Section id="type" eyebrow="02 · Typography" title="Grotesk for words, mono for numbers">
          <Card flush>
            <ul className="divide-y divide-line">
              {typeScale.map((t) => (
                <li key={t.name} className="grid items-baseline gap-2 px-5 py-4 sm:grid-cols-[12rem_1fr]">
                  <span className="font-mono text-micro uppercase tracking-label text-ink-3">{t.name}</span>
                  <span className={`truncate ${t.cls}`}>{t.sample}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Section>

        {/* CONTROLS */}
        <Section id="controls" eyebrow="03 · Controls" title="Actions, inputs and overlays">
          <div className="grid gap-5 lg:grid-cols-2">
            <Card className="space-y-4">
              <CardHeader eyebrow="Buttons" title="One primary action per view" />
              <ButtonsDemo />
            </Card>
            <Card className="space-y-4">
              <CardHeader eyebrow="Badges" title="Status is a dot and a word" />
              <div className="flex flex-wrap gap-2">
                <StatusBadge tone="good" label="On target" />
                <StatusBadge tone="warning" label="Improving" />
                <StatusBadge tone="critical" label="Needs attention" />
                <StatusBadge tone="info" label="Syncing" />
                <StatusBadge tone="neutral" label="Not connected" />
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>Neutral</Badge>
                <Badge tone="outline">Outline</Badge>
                <Badge tone="accent">New</Badge>
                <Badge mono>EDR / XDR</Badge>
                <Badge mono>CVE-2026-31337</Badge>
              </div>
            </Card>
            <Card className="space-y-4">
              <CardHeader eyebrow="Inputs" title="Filters live in one row above the data" />
              <ControlsDemo />
            </Card>
            <Card className="space-y-4">
              <CardHeader eyebrow="Overlays" title="Dialog, drawer, tooltip, toast" />
              <OverlaysDemo />
            </Card>
          </div>
        </Section>

        {/* DATA */}
        <Section id="data" eyebrow="04 · Data display" title="Highlight one thing; let the rest recede">
          <div className="grid gap-5 lg:grid-cols-3">
            <Card emphasis className="flex flex-col">
              <CardHeader eyebrow="Security score" title="Up 6 points; 3 short of target" />
              <TickGauge
                className="mt-6"
                value={securityScore.value}
                target={securityScore.target}
                label={`Security score ${securityScore.value} of 100, target ${securityScore.target}`}
              >
                <span className="font-mono text-display font-medium tracking-tightest tabular">{securityScore.value}</span>
              </TickGauge>
              <div className="mt-5 flex items-center justify-center gap-3">
                <Delta value={securityScore.value - securityScore.previous} direction="higher" unit=" pts" context="vs Q3" />
              </div>
              <TargetLedger
                className="mt-auto pt-6"
                rows={[
                  { label: "Current", value: `${securityScore.value} / 100`, strong: true },
                  { label: "Target", value: `${securityScore.target}` },
                  { label: "Last quarter", value: `${securityScore.previous}` },
                ]}
              />
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader
                eyebrow="Patch compliance · critical"
                title="Above the 95% target for two months"
                action={<StatusBadge tone="good" label="On target" />}
              />
              <LineChart
                className="mt-5"
                data={patchTrend}
                config={patchTrendConfig}
                label="Critical patches remediated within 72 hours rose from 82% to 96% over 12 months; target 95%."
                height={240}
              />
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader eyebrow="Compliance by device group" title="Legacy ERP is the only group far below target" />
              <BarList
                className="mt-5"
                items={complianceByGroup}
                valueFormat="percent"
                target={95}
                targetLabel="Target 95% (critical, 72h)"
                label="Critical patch compliance by device group"
              />
            </Card>

            <Card className="space-y-5">
              <CardHeader eyebrow="Small multiples" title="Sparklines and meters" />
              <div className="space-y-2">
                <p className="flex justify-between text-sm">
                  <span className="text-ink-2">MFA adoption</span>
                  <span className="font-mono tabular">100%</span>
                </p>
                <Meter value={100} target={100} tone="focus" label="MFA adoption 100% of 100% target" />
              </div>
              <div className="space-y-2">
                <p className="flex justify-between text-sm">
                  <span className="text-ink-2">Training completion</span>
                  <span className="font-mono tabular">97%</span>
                </p>
                <Meter value={97} target={100} tone="context" label="Training completion 97% of 100% target" />
              </div>
              <div className="space-y-2">
                <p className="flex justify-between text-sm">
                  <span className="text-ink-2">MFA · 12 months</span>
                  <span className="font-mono text-xs text-ink-3">78 → 100</span>
                </p>
                <Sparkline values={mfaSeries} label="MFA adoption rose from 78% to 100% over 12 months" />
              </div>
            </Card>
          </div>
        </Section>

        {/* PATTERNS */}
        <Section id="patterns" eyebrow="05 · Dashboard patterns" title="Metric cards drill into detail">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label="Patch compliance · critical"
              value="96"
              unit="%"
              status={{ tone: "good", label: "On target" }}
              delta={<Delta value={1} direction="higher" unit="pp" context="vs Oct" />}
              chart={<Sparkline values={patchCriticalSeries} label="Rose from 82% to 96% over 12 months" />}
              footer={<TargetLedger rows={[{ label: "Target", value: "95%+" }, { label: "Open criticals", value: "4" }]} />}
              href="/design-system#patterns"
            />
            <MetricCard
              label="Phishing click rate"
              value="6.2"
              unit="%"
              status={{ tone: ragToTone[phishRag], label: ragLabel[phishRag] }}
              delta={<Delta value={-0.7} fractionDigits={1} direction="lower" unit="pp" context="vs Oct" />}
              chart={<Sparkline values={phishingSeries} label="Fell from 18% to 6.2% over 12 months" />}
              footer={<TargetLedger rows={[{ label: "Target", value: "< 5%" }, { label: "A year ago", value: "18%" }]} />}
              href="/design-system#patterns"
            />
            <MetricCard
              label="Patch compliance · high"
              value="87"
              unit="%"
              status={{ tone: ragToTone[patchHighRag], label: ragLabel[patchHighRag] }}
              delta={<Delta value={2} direction="higher" unit="pp" context="vs Oct" />}
              chart={<Meter value={87} target={90} tone="context" label="87% of 90% target" />}
              footer={<TargetLedger rows={[{ label: "Target", value: "90%+" }, { label: "Open highs", value: "23" }]} />}
            />
            <MetricCard
              label="Mean time to detect"
              value="3.2"
              unit="hrs"
              status={{ tone: "good", label: "On target" }}
              delta={<Delta value={-6.4} fractionDigits={1} direction="lower" unit=" hrs" context="vs prior" />}
              footer={<TargetLedger rows={[{ label: "Target", value: "< 24 hrs" }, { label: "Previously", value: "9.6 hrs" }]} />}
            />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <AnalystNote title="Legacy ERP is the main drag on patching" tone="critical" byline="Consltek SOC · Nov 30">
              Two critical findings on erp-app-02 are waiting on a vendor patch. Compensating controls are in place;
              we expect closure by Dec 18.
            </AnalystNote>
            <AnalystNote title="Phishing clicks keep falling" tone="warning" byline="Awareness program · Nov 28">
              Down from 18% a year ago to 6.2%. Finance remains the highest-risk department.
            </AnalystNote>
            <AnalystNote title="Detection is well inside target" tone="good" byline="MDR · Nov 30">
              Mean time to detect fell to 3.2 hours after the new SIEM correlation rules went live.
            </AnalystNote>
          </div>
        </Section>

        {/* MORE CHARTS (Task 5) */}
        <Section id="charts" eyebrow="06 · Chart library" title="Every chart form the nine screens need">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatTile label="At target" value="6" caption="of 9 scorecard metrics" tone="good" />
            <StatTile label="Improving" value="8" caption="vs last month" tone="info" />
            <StatTile label="Need attention" value="3" caption="below target, not improving" tone="critical" />
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <ChartCard
              eyebrow="Score history · C01"
              title="Six straight quarters of gains"
              chart={<ColumnChart data={scoreColumns} showValues="all" height={140} label="Security score by quarter, 64 rising to 82" />}
              table={
                <SimpleTable
                  caption="Security score by quarter"
                  columns={[{ key: "q", header: "Quarter" }, { key: "s", header: "Score", align: "right" }]}
                  rows={scoreColumns.map((d) => ({ q: d.label, s: d.value }))}
                />
              }
            />
            <ChartCard
              eyebrow="Score vs target · C16"
              title="Above the peer median; target is 3 points away"
              chart={<LineChart data={scoreLine} config={scoreLineConfig} height={200} label="Score by quarter against target 85 and peer median 71" />}
              table={
                <SimpleTable
                  caption="Score by quarter"
                  columns={[{ key: "q", header: "Quarter" }, { key: "s", header: "Score", align: "right" }]}
                  rows={scoreLine.map((d) => ({ q: d.quarter, s: d.score }))}
                />
              }
            />
            <ChartCard
              eyebrow="Weekly critical patch SLA · C23"
              title="Met target in 7 of the last 8 weeks"
              chart={
                <div className="space-y-3">
                  <Legend items={[{ label: "Met 95%", tone: "good" }, { label: "Missed", tone: "critical" }, { label: "Target", tone: "context", shape: "dashed" }]} />
                  <ColumnChart data={weeklySla} valueFormat="percent" domain={[80, 100]} target={{ value: 95, label: "95%" }} showValues="none" labelEvery={2} height={150} label="Weekly share of critical patches within 72 hours; weeks 1 to 5 and 7 missed 95%" />
                </div>
              }
              table={
                <SimpleTable
                  caption="Weekly critical patch SLA"
                  columns={[{ key: "w", header: "Week" }, { key: "v", header: "Within 72h", align: "right" }, { key: "r", header: "Result" }]}
                  rows={weeklySla.map((d) => ({ w: d.longLabel ?? d.label, v: `${d.value}%`, r: d.note ?? "" }))}
                />
              }
            />
            <ChartCard
              eyebrow="Compliance by device group · C22"
              title="Legacy ERP trails on both severities"
              chart={<GroupedBarList rows={groupedCompliance} series={[{ key: "critical", label: "Critical", tone: "focus" }, { key: "high", label: "High", tone: "context" }]} targets={{ critical: 95, high: 90 }} label="Critical and high patch compliance by device group" />}
            />
            <Card className="space-y-6">
              <CardHeader eyebrow="Part of whole · C04 / C19" title="Endpoints by OS, and agent health" />
              <StackedBar segments={endpointsByOs} unit="devices" label="412 managed endpoints: 318 Windows, 71 macOS, 23 servers" />
              <StackedBar segments={agentHealth} label="EDR agent health: 401 healthy, 8 outdated, 3 not reporting" />
            </Card>
            <Card className="space-y-5">
              <CardHeader eyebrow="Bullet bars · C21" title="High-severity patching is the one SLA below target" />
              <BarList items={patchSla} valueFormat="percent" label="Patch SLA by severity against each target" />
            </Card>
            <Card className="space-y-5">
              <CardHeader eyebrow="Alert funnel · C27" title="1.24M events narrowed to 3 confirmed incidents" />
              <Funnel stages={alertFunnel} label="Alert funnel from events to confirmed incidents" />
            </Card>
            <Card className="space-y-5">
              <CardHeader eyebrow="Risk register · C31" title="Two high-severity risks open" />
              <RiskMatrix counts={riskCounts} label="Open risks by likelihood and impact, 16 total" />
            </Card>
          </div>
          <Card className="space-y-5">
            <CardHeader eyebrow="ATT&CK coverage · C28" title="Defense evasion and exfiltration are the gaps" />
            <HeatTiles tiles={attackCoverage} target={85} label="Detection coverage by ATT&CK tactic" />
          </Card>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-ink-3">Source chips:</span>
            <SourceChip label="EDR / XDR" detail="12 min ago" />
            <SourceChip label="Vuln management" state="delayed" detail="6 hrs ago" />
            <SourceChip label="Backup" state="error" />
            <SourceChip label="GRC" state="internal" />
          </div>
        </Section>

        {/* TABLES (Task 5) */}
        <Section id="tables" eyebrow="07 · Tables & filters" title="Filters in the URL, sortable tables, CSV of what you see">
          <Card>
            <SectionHeader title="Open patch findings" description="Try the filters (they update the address bar), click a column to sort, page through, or export." className="mb-5" />
            <TableDemo rows={findings} />
          </Card>
        </Section>

        {/* STATES */}
        <Section id="states" eyebrow="08 · States" title="Loading and empty are designed, not defaults">
          <div className="grid gap-5 md:grid-cols-2">
            <Card aria-busy="true" aria-label="Loading example">
              <CardHeader eyebrow="Loading" />
              <div className="mt-4 space-y-3">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-9 w-1/2" />
                <Skeleton className="h-2 w-full" />
                <Skeleton className="h-2 w-5/6" />
                <Skeleton className="h-2 w-2/3" />
              </div>
            </Card>
            <EmptyState
              icon={<Inbox />}
              title="No open incidents this month"
              description="Policy violations and near-misses will appear here when the MDR team logs them."
            />
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[var(--layout-content-max)] flex-wrap items-center justify-between gap-2 px-5 py-6 text-xs text-ink-3 lg:px-8">
          <span>Phase 0 prototype · sample data only</span>
          <span className="font-mono">tokens: src/app/globals.css · docs: docs/design/</span>
        </div>
      </footer>
    </div>
  );
}

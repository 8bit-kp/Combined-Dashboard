import { BarList } from "@/components/charts/BarList";
import { Meter } from "@/components/charts/Meter";
import { StackedBar } from "@/components/charts/StackedBar";
import { TargetLedger } from "@/components/dashboard/TargetLedger";
import { Card, CardHeader } from "@/components/ui/Card";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";
import { formatDurationHours, formatNumber, formatPercent } from "@/lib/format";
import type { ExecutiveOverviewVM } from "@/types/executive";

export function ServicesCard({ vm }: { vm: ExecutiveOverviewVM }) {
  const s = vm.services;
  return (
    <Card className="flex flex-col">
      <CardHeader
        level={2}
        eyebrow="Managed services"
        title={`SLA met on ${formatPercent(s.slaMet, 1)} of tickets`}
        action={<TextLink href="/managed-services">Details</TextLink>}
      />
      <TargetLedger
        className="mt-5"
        rows={[
          { label: "First response", value: formatDurationHours(s.firstResponseMinutes / 60) },
          { label: "Average resolution", value: formatDurationHours(s.avgResolutionHours) },
          { label: "Tickets opened / resolved", value: `${formatNumber(s.ticketsOpened)} / ${formatNumber(s.ticketsResolved)}` },
          { label: "Satisfaction", value: `${formatNumber(s.satisfaction, 1)} / 5` },
          { label: "Critical system uptime", value: formatPercent(s.uptime, 2) },
        ]}
      />
      <div className="mt-auto space-y-3 pt-6">
        <p className="text-sm text-ink-2">
          <span className="font-mono text-ink">{formatNumber(s.endpoints)}</span> managed endpoints ·{" "}
          <span className="font-mono text-ink">{formatPercent(s.endpointsOnline, 1)}</span> online
        </p>
        <StackedBar
          unit=""
          showShare={false}
          label={`Managed endpoints by OS: ${s.byOs.windows} Windows, ${s.byOs.macos} macOS, ${s.byOs.servers} servers`}
          segments={[
            { id: "windows", label: "Windows", value: s.byOs.windows, tone: "focus" },
            { id: "macos", label: "macOS", value: s.byOs.macos, tone: "series-1" },
            { id: "servers", label: "Servers", value: s.byOs.servers, tone: "series-2" },
          ]}
        />
      </div>
    </Card>
  );
}

const severity = [
  { key: "critical", label: "Critical", dot: "bg-critical" },
  { key: "high", label: "High", dot: "bg-warning" },
  { key: "medium", label: "Medium", dot: "bg-info" },
  { key: "low", label: "Low", dot: "bg-ink-3" },
] as const;

export function VulnerabilityCard({ vm }: { vm: ExecutiveOverviewVM }) {
  const v = vm.vulnerabilities;
  const urgent = v.critical + v.high;
  const oldest = v.age[v.age.length - 1];
  return (
    <Card className="flex flex-col">
      <CardHeader
        level={2}
        eyebrow="Vulnerability exposure"
        title={`${formatNumber(urgent)} critical and high open`}
        action={<TextLink href="/protection-controls/patch-compliance">Patching</TextLink>}
      />
      <dl className="mt-5 grid grid-cols-4 gap-2">
        {severity.map((s) => (
          <div key={s.key} className="rounded-md bg-surface-2 px-2.5 py-2">
            <dt className="flex items-center gap-1.5 text-xs text-ink-2">
              <span aria-hidden className={cn("size-1.5 rounded-full", s.dot)} />
              {s.label}
            </dt>
            <dd className="mt-1 font-mono text-lg font-medium tabular text-ink">{formatNumber(v[s.key])}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-sm text-ink-2">Age of open critical and high findings</p>
      <BarList
        className="mt-3"
        label="Open critical and high findings by age"
        items={v.age.map((a, i) => ({
          id: a.id,
          label: a.label,
          value: a.count,
          tone: i === v.age.length - 1 && a.count > 0 ? "critical" : "context",
        }))}
      />
      {oldest && oldest.count > 0 ? (
        <p className="mt-auto pt-4 text-xs text-critical-text">
          {formatNumber(oldest.count)} {oldest.count === 1 ? "finding is" : "findings are"} over 90 days old
        </p>
      ) : (
        <p className="mt-auto pt-4 text-xs text-ink-3">Nothing open longer than 90 days</p>
      )}
    </Card>
  );
}

export function ComplianceCard({ vm }: { vm: ExecutiveOverviewVM }) {
  const c = vm.compliance;
  const best = [...c.frameworks].sort((a, b) => b.value - a.value)[0];
  return (
    <Card className="flex flex-col">
      <CardHeader
        level={2}
        eyebrow="Compliance"
        title={best ? `${best.label.replace(" readiness", "")} leads at ${formatPercent(best.value, 0)}` : "Framework alignment"}
        action={<TextLink href="/compliance">Details</TextLink>}
      />
      <BarList
        className="mt-5"
        valueFormat="percent"
        label="Alignment by framework"
        items={c.frameworks.map((f) => ({ id: f.id, label: f.label, value: f.value, tone: f.id === best?.id ? "focus" : "context" }))}
      />
      <div className="mt-6 space-y-2">
        <p className="flex items-baseline justify-between text-sm">
          <span className="text-ink-2">Policies reviewed this year</span>
          <span className="font-mono tabular text-ink">
            {c.policiesReviewed} / {c.policiesTotal}
          </span>
        </p>
        <Meter value={c.policiesReviewed} max={c.policiesTotal} tone="context" label={`${c.policiesReviewed} of ${c.policiesTotal} policies reviewed this year`} />
      </div>
      <p className="mt-auto pt-4 text-xs text-ink-3">Delivered through Consltek GRC as a Service.</p>
    </Card>
  );
}

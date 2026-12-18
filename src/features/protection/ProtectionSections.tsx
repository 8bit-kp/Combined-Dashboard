import { CheckCircle2, Router } from "lucide-react";
import { BarList } from "@/components/charts/BarList";
import { ChartCard } from "@/components/charts/ChartCard";
import { StackedBar, type StackedSegment } from "@/components/charts/StackedBar";
import { AnalystNote } from "@/components/dashboard/AnalystNote";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { MiniStats } from "@/components/dashboard/MiniStats";
import { Sparkline } from "@/components/charts/Sparkline";
import { SimpleTable } from "@/components/tables/SimpleTable";
import { Card, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TextLink } from "@/components/ui/TextLink";
import { formatDateShort, formatMonthYear, formatNumber, formatPercent } from "@/lib/format";
import type { ExceptionVM, ProtectionControlsVM, ProtectionKpiVM, SignInMethodVM } from "@/types/protection";
import type { MarkTone } from "@/types/chart";
import type { StatusTone } from "@/types/status";

// ── KPI tiles (S03-W01) ─────────────────────────────────────────────────

function splitUnit(value: string): { value: string; unit?: string } {
  return value.endsWith("%") ? { value: value.slice(0, -1), unit: "%" } : { value };
}

function Kpi({ k }: { k: ProtectionKpiVM }) {
  const v = splitUnit(k.value);
  return (
    <MetricCard
      label={k.label}
      value={v.value}
      {...(v.unit ? { unit: v.unit } : {})}
      status={k.status}
      chart={
        k.history && k.history.length > 1 ? (
          <Sparkline values={k.history} label={k.historyLabel ?? k.label} tone={k.status.tone === "good" || k.status.tone === "neutral" ? "context" : "focus"} />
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

export function KpiRow({ vm }: { vm: ProtectionControlsVM }) {
  return (
    <section aria-label="Key protection controls" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
      {vm.kpis.map((k) => (
        <Kpi key={k.id} k={k} />
      ))}
    </section>
  );
}

// ── Identity & access (S03-W02, C18) ───────────────────────────────────

const methodTone: Record<SignInMethodVM["risk"], MarkTone> = {
  standard: "context",
  resistant: "context",
  phishable: "warning",
  "no-mfa": "critical",
};

const methodMeta: Record<SignInMethodVM["risk"], string | undefined> = {
  standard: "Push approval",
  resistant: "Phishing-resistant",
  phishable: "Can be phished",
  "no-mfa": "No MFA",
};

const riskWord: Record<SignInMethodVM["risk"], string> = {
  standard: "Standard",
  resistant: "Phishing-resistant",
  phishable: "Can be phished",
  "no-mfa": "No MFA",
};

export function IdentityCard({ vm }: { vm: ProtectionControlsVM }) {
  const id = vm.identity;
  return (
    <ChartCard
      id="identity"
      className="scroll-mt-20"
      eyebrow="Identity & access · how users sign in"
      title={id.title}
      chart={
        <BarList
          valueFormat="percent"
          label={`Sign-in methods, share of users: ${id.methods.map((m) => `${m.label} ${formatPercent(m.pct, 1)}`).join(", ")}`}
          items={id.methods.map((m) => {
            const meta = methodMeta[m.risk];
            return { id: m.id, label: m.label, value: m.pct, tone: methodTone[m.risk], ...(meta ? { meta } : {}) };
          })}
        />
      }
      table={
        <SimpleTable
          caption="Sign-in methods by share of users"
          columns={[
            { key: "m", header: "Method" },
            { key: "r", header: "Risk" },
            { key: "p", header: "Users", align: "right" },
          ]}
          rows={id.methods.map((m) => ({ m: m.label, r: riskWord[m.risk], p: formatPercent(m.pct, 1) }))}
        />
      }
      after={
        <>
          {id.alert ? (
            <AnalystNote tone={id.alert.tone} title={id.alert.title}>
              {id.alert.text}
            </AnalystNote>
          ) : null}
          <MiniStats items={id.stats} />
        </>
      }
      footer="Organisation-wide: sign-in methods are counted per user account, not per device."
    />
  );
}

// ── Endpoint protection (S03-W03, C19, C20) ─────────────────────────────

export function EndpointCard({ vm }: { vm: ProtectionControlsVM }) {
  const e = vm.endpoint;
  const noun = e.scopeLabel === "endpoints" ? "endpoints" : e.scopeLabel;
  if (!e.applicable) {
    return (
      <ChartCard
        id="endpoint"
        className="scroll-mt-20"
        eyebrow="Endpoint protection"
        title={`${e.scopeLabel}: EDR doesn't apply`}
        chart={
          <EmptyState
            icon={<Router />}
            title="No EDR agent runs on this device group"
            description="Network devices are covered by firmware patching and network monitoring instead. Choose another device group to see agent health."
          />
        }
      />
    );
  }
  const segments: StackedSegment[] = [
    { id: "healthy", label: "Healthy", value: e.healthy, tone: "good" },
    { id: "outdated", label: "Agent outdated", value: e.outdated, tone: "warning" },
    { id: "notReporting", label: "Not reporting", value: e.notReporting, tone: "critical" },
    ...(e.noAgent > 0 ? [{ id: "noAgent", label: "No EDR agent", value: e.noAgent, tone: "muted" as const }] : []),
  ];
  const title = e.healthy === e.total ? `All ${formatNumber(e.total)} ${noun} healthy` : `${formatNumber(e.healthy)} of ${formatNumber(e.total)} ${noun} healthy`;
  const share = (n: number) => formatPercent(e.total ? (n / e.total) * 100 : 0, 1);
  return (
    <ChartCard
      id="endpoint"
      className="scroll-mt-20"
      eyebrow="Endpoint protection · agent health"
      title={title}
      chart={
        <div className="space-y-6">
          <StackedBar
            segments={segments}
            unit={e.scopeLabel === "endpoints" ? undefined : "devices"}
            label={`Agent health across ${e.total} ${noun}: ${segments.map((s) => `${s.label} ${s.value}`).join(", ")}`}
          />
          <div className="space-y-3">
            <p className="text-sm text-ink-2">Managed endpoints by type</p>
            <BarList
              unit="endpoints"
              label={`Managed endpoints by type: ${e.byType.map((t) => `${t.label} ${t.count}`).join(", ")}`}
              items={e.byType.map((t) => ({ id: t.id, label: t.label, value: t.count, tone: t.selected ? "focus" : "context", ...(t.meta ? { meta: t.meta } : {}) }))}
            />
          </div>
        </div>
      }
      table={
        <div className="space-y-5">
          <SimpleTable
            caption={`Agent health across ${e.total} ${noun}`}
            columns={[
              { key: "s", header: "Agent state" },
              { key: "n", header: "Devices", align: "right" },
              { key: "p", header: "Share", align: "right" },
            ]}
            rows={segments.map((s) => ({ s: s.label, n: formatNumber(s.value), p: share(s.value) }))}
          />
          <SimpleTable
            caption="Managed endpoints by type"
            columns={[
              { key: "t", header: "Type" },
              { key: "n", header: "Endpoints", align: "right" },
            ]}
            rows={e.byType.map((t) => ({ t: t.label, n: formatNumber(t.count) }))}
          />
        </div>
      }
      after={<MiniStats items={e.stats} />}
      footer="EDR / XDR reports agent state and threats; RMM supplies the device inventory."
    />
  );
}

// ── Patching (S03-W04, C21) ─────────────────────────────────────────────

export function PatchingCard({ vm }: { vm: ProtectionControlsVM }) {
  const p = vm.patching;
  const period = vm.filters.rangeMonths > 1 ? `${vm.filters.rangeMonths}-month average, ${vm.filters.periodLabel}` : vm.filters.periodLabel;
  return (
    <ChartCard
      id="patching"
      className="scroll-mt-20"
      eyebrow="Patching · SLA"
      title={p.title}
      chart={
        <BarList
          valueFormat="percent"
          label={`Findings closed within SLA: ${p.rows.map((r) => `${r.label} ${r.value}%, target ${r.target}%`).join("; ")}`}
          items={p.rows.map((r) => ({
            id: r.id,
            label: r.label,
            value: r.value,
            target: r.target,
            tone: r.met ? "focus" : "context",
            meta: `${formatNumber(r.open)} open · ${r.met ? "meets" : "below"} target`,
          }))}
        />
      }
      table={
        <SimpleTable
          caption="Findings closed within SLA"
          columns={[
            { key: "s", header: "Severity · SLA" },
            { key: "v", header: "Within SLA", align: "right" },
            { key: "t", header: "Target", align: "right" },
            { key: "o", header: "Open", align: "right" },
          ]}
          rows={p.rows.map((r) => ({ s: r.label, v: `${r.value}%`, t: `${r.target}%`, o: formatNumber(r.open) }))}
        />
      }
      after={
        <>
          {p.note ? <AnalystNote title="Where the open findings are">{p.note}</AnalystNote> : null}
          <TextLink href="/protection-controls/patch-compliance">Open the patch compliance drill-down</TextLink>
        </>
      }
      footer={`Share of findings closed within SLA · ${period}. Vulnerability management finds them; RMM confirms the fix.`}
    />
  );
}

// ── Exceptions on record (S03-W05, T03) ────────────────────────────────

function reviewBadge(x: ExceptionVM): { tone: StatusTone; label: string } {
  if (x.urgency === "overdue") return { tone: "critical", label: `Overdue · ${formatDateShort(x.reviewBy)}` };
  if (x.urgency === "soon") return { tone: "warning", label: `Due ${formatDateShort(x.reviewBy)}` };
  return { tone: "neutral", label: formatMonthYear(x.reviewBy) };
}

function exceptionsTitle(rows: ExceptionVM[]): string {
  if (rows.length === 0) return "No exceptions on record";
  const due = rows.filter((r) => r.urgency !== "normal").length;
  const base = `${rows.length} ${rows.length === 1 ? "exception" : "exceptions"} on record`;
  return due === 0 ? `${base}, none due for review` : `${base}, ${due} due for review`;
}

export function ExceptionsCard({ vm }: { vm: ProtectionControlsVM }) {
  const rows = vm.exceptions;
  const hidden = vm.hiddenAccountExceptions;
  return (
    <Card flush className="flex flex-col">
      <div className="p-5 pb-0">
        <CardHeader level={2} eyebrow="Exceptions on record" title={exceptionsTitle(rows)} />
        <p className="mt-1 text-xs text-ink-3">Accounts and devices allowed to skip a control, and what protects them instead.</p>
      </div>
      {rows.length === 0 ? (
        <EmptyState
          icon={<CheckCircle2 />}
          title={vm.filters.device ? `No exceptions for ${vm.filters.deviceLabel}` : "Every account and device meets its controls"}
          description="Exceptions appear here when a control is waived with a compensating control."
          className="m-5"
        />
      ) : (
        <>
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Exceptions on record: account or device, exception, compensating control and review date</caption>
              <thead>
                <tr className="border-y border-line font-mono text-micro uppercase tracking-label text-ink-3">
                  <th scope="col" className="py-2.5 pl-5 pr-4 font-normal">Account / device</th>
                  <th scope="col" className="py-2.5 pr-4 font-normal">Exception</th>
                  <th scope="col" className="py-2.5 pr-4 font-normal">Compensating control</th>
                  <th scope="col" className="py-2.5 pr-5 text-right font-normal">Review by</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((x) => {
                  const b = reviewBadge(x);
                  return (
                    <tr key={x.id} className="border-b border-line align-top last:border-0">
                      <th scope="row" className="py-3 pl-5 pr-4 font-normal">
                        <span className="font-mono text-ink">{x.subject}</span>
                        <span className="block text-xs text-ink-3">{x.kind === "account" ? "Account" : (x.groupLabel ?? "Device")}</span>
                      </th>
                      <td className="py-3 pr-4 text-ink-2">{x.exception}</td>
                      <td className="py-3 pr-4 text-ink-2">{x.compensatingControl}</td>
                      <td className="py-3 pr-5 text-right">
                        <StatusBadge size="sm" tone={b.tone} label={b.label} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 divide-y divide-line border-t border-line md:hidden">
            {rows.map((x) => {
              const b = reviewBadge(x);
              return (
                <li key={x.id} className="space-y-1 px-5 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="min-w-0 font-mono text-sm text-ink">{x.subject}</p>
                    <StatusBadge size="sm" tone={b.tone} label={b.label} />
                  </div>
                  <p className="text-sm text-ink-2">{x.exception}</p>
                  <p className="text-xs text-ink-3">Compensating control: {x.compensatingControl}</p>
                </li>
              );
            })}
          </ul>
        </>
      )}
      {hidden > 0 ? (
        <p className="mt-auto border-t border-line px-5 py-3 text-xs text-ink-3">
          {hidden} account {hidden === 1 ? "exception is" : "exceptions are"} hidden by the device-group filter.
        </p>
      ) : null}
    </Card>
  );
}

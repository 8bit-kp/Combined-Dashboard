import { ALL } from "@/data/config/ranges";
import { consltekInput, integrationCategories, PARAM_SOURCE_STATUS, STATUS_ATTENTION, STATUS_HEALTHY, type IntegrationKey } from "@/data/config/integrations";
import { refreshIntervalMinutes, sourceLabel } from "@/data/config/sources";
import type { DashboardContext } from "@/types/customer";
import type { FlowTileVM, IntegrationKpiVM, IntegrationRowVM, IntegrationsVM } from "@/types/integrations";
import type { SourceState, SyncStatus } from "@/types/sources";
import type { StatusTone } from "@/types/status";
import { formatCompact, formatNumber, formatRelativeMinutes, lowerFirst } from "../format";
import { firstValue, type RawSearchParams } from "../search-params";
import { fixtureFor } from "./fixtures";

const statusLabel: Record<SyncStatus, string> = { healthy: "Healthy", delayed: "Delayed", error: "Failing" };
const statusTone: Record<SyncStatus, StatusTone> = { healthy: "good", delayed: "warning", error: "critical" };
const statusRank: Record<SyncStatus, number> = { error: 0, delayed: 1, healthy: 2 };

export function integrationStatusOptions() {
  return [
    { value: ALL, label: "All sources" },
    { value: STATUS_ATTENTION, label: "Needs attention" },
    { value: STATUS_HEALTHY, label: "Healthy" },
  ];
}

function joinAnd(items: readonly string[]): string {
  return items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** S09 view model. Live status ("now"), so the reporting month does not change it; ?status filters the table. */
export async function getIntegrations(ctx: DashboardContext, params: RawSearchParams): Promise<IntegrationsVM> {
  const data = fixtureFor(ctx.customer);
  const raw = firstValue(params[PARAM_SOURCE_STATUS]);
  const status = raw === STATUS_ATTENTION || raw === STATUS_HEALTHY ? raw : null;

  const all: IntegrationRowVM[] = data.sources
    .filter((s): s is typeof s & { key: IntegrationKey } => s.key in integrationCategories)
    .map((s) => {
      const c = integrationCategories[s.key];
      return {
        id: s.key,
        category: c.category,
        tool: s.tool,
        feeds: c.feeds,
        method: c.method,
        lastSync: formatRelativeMinutes(s.lastSyncMinutes),
        lastSyncMinutes: s.lastSyncMinutes,
        status: s.status,
        statusLabel: statusLabel[s.status],
        statusTone: statusTone[s.status],
        ...(s.issue ? { issue: s.issue } : {}),
        ...(s.ticket ? { ticket: s.ticket } : {}),
        records24h: s.records24h,
      };
    });

  const healthy = all.filter((r) => r.status === "healthy");
  const attention = all.filter((r) => r.status !== "healthy").sort((a, b) => statusRank[a.status] - statusRank[b.status]);
  const categories = new Set(all.map((r) => integrationCategories[r.id as IntegrationKey].group)).size;
  const records = all.reduce((sum, r) => sum + r.records24h, 0);
  const oldestHealthy = Math.max(0, ...healthy.map((r) => r.lastSyncMinutes));
  const withTicket = attention.filter((r) => r.ticket).length;

  const describe = (r: IntegrationRowVM) => `${lowerFirst(sourceLabel[r.id as IntegrationKey])} ${r.status === "error" ? "failing" : "delayed"}`;
  const kpis: IntegrationKpiVM[] = [
    {
      id: "connected",
      label: "Connected sources",
      value: formatNumber(all.length),
      status: { tone: "good", label: "All authorized" },
      context: `Across ${categories} tool categories`,
    },
    {
      id: "healthy",
      label: "Healthy",
      value: formatNumber(healthy.length),
      context: oldestHealthy <= 60 ? "Synced in the last hour" : `Synced in the last ${Math.ceil(oldestHealthy / 60)} hours`,
    },
    {
      id: "attention",
      label: "Needs attention",
      value: formatNumber(attention.length),
      status:
        attention.length === 0
          ? { tone: "good", label: "All clear" }
          : withTicket === attention.length
            ? { tone: "warning", label: attention.length === 1 ? "Ticket open" : "Tickets open" }
            : { tone: "critical", label: `${attention.length - withTicket} without a ticket` },
      context:
        attention.length === 0
          ? "Every source synced on schedule"
          : attention.length === 1
            ? `${(attention[0] as IntegrationRowVM).category} sync ${(attention[0] as IntegrationRowVM).status === "error" ? "failing" : "delayed"}`
            : `${joinAnd(attention.map(describe)).replace(/^./, (ch) => ch.toUpperCase())}`,
    },
    { id: "records", label: "Records processed", value: formatCompact(records), context: "Last 24 hours" },
  ];

  // Flow tiles: one per group (email + awareness share one), worst state wins; then the Consltek-run GRC input.
  const groups = new Map<string, FlowTileVM & { tools: number }>();
  for (const r of all) {
    const c = integrationCategories[r.id as IntegrationKey];
    const g = groups.get(c.group);
    if (!g) groups.set(c.group, { id: r.id, label: c.group, sends: c.sends, state: r.status, tools: 1 });
    else {
      g.tools += 1;
      if (statusRank[r.status] < statusRank[g.state as SyncStatus]) g.state = r.status;
    }
  }
  const flow: FlowTileVM[] = [...groups.values()].map(({ tools, ...t }) => (tools > 1 ? { ...t, detail: `${tools} tools` } : t));
  flow.push({ id: "grc", label: consltekInput.group, sends: consltekInput.sends, state: "internal" satisfies SourceState, detail: consltekInput.note });

  const rows = status === STATUS_ATTENTION ? attention : status === STATUS_HEALTHY ? healthy : all;
  const tableTitle =
    status === STATUS_ATTENTION
      ? attention.length === 0
        ? "No sources need attention"
        : `${attention.length} ${attention.length === 1 ? "source needs" : "sources need"} attention`
      : status === STATUS_HEALTHY
        ? `${healthy.length} healthy sources`
        : "What each source feeds";

  return {
    status,
    statusOptions: integrationStatusOptions(),
    kpis,
    flow,
    rows,
    totalRows: all.length,
    tableTitle,
    refreshMinutes: refreshIntervalMinutes,
  };
}

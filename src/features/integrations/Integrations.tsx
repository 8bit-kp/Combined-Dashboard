import { KpiTile } from "@/components/dashboard/KpiTile";
import { getDashboardContext } from "@/lib/data/context";
import { getIntegrations } from "@/lib/data/integrations";
import type { RawSearchParams } from "@/lib/search-params";
import { ConnectedTools } from "./ConnectedTools";
import { DataFlow } from "./DataFlow";

/** S09 Integrations & data sources: where every number comes from and how healthy each connection is. */
export async function Integrations({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const ctx = await getDashboardContext(params);
  const vm = await getIntegrations(ctx, params);
  return (
    <div className="space-y-5">
      <DataFlow tiles={vm.flow} refreshMinutes={vm.refreshMinutes} />
      <section aria-label="Integration health" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {vm.kpis.map((k) => (
          <KpiTile key={k.id} k={k} />
        ))}
      </section>
      <ConnectedTools title={vm.tableTitle} rows={vm.rows} totalRows={vm.totalRows} />
      <p className="text-xs text-ink-3">Live status, refreshed every {vm.refreshMinutes} minutes. The reporting month does not change this page.</p>
    </div>
  );
}

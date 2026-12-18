import { ProvenanceStrip } from "@/components/dashboard/ProvenanceStrip";
import { ScrollToHash } from "@/components/layout/ScrollToHash";
import { getDashboardContext } from "@/lib/data/context";
import { getManagedServices } from "@/lib/data/managed-services";
import { formatMonthLong } from "@/lib/format";
import type { RawSearchParams } from "@/lib/search-params";
import { BackupCard, CategoriesCard, LifecycleCard, PriorityCard, ProjectsCard, ServiceKpis, UptimeCard } from "./ServiceSections";

/** S07 Managed services: service desk, uptime, backup, projects and device lifecycle. */
export async function ManagedServices({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const ctx = await getDashboardContext(params);
  const vm = await getManagedServices(ctx, params);
  const f = vm.filters;
  const note = `Ticket, SLA, uptime and backup figures cover ${f.periodLabel}${f.truncated ? " (since onboarding)" : ""}. Backlog, projects and device lifecycle are as of the end of ${formatMonthLong(vm.month)}.`;
  return (
    <div className="space-y-5">
      <ScrollToHash />
      <ProvenanceStrip
        items={vm.provenance.map((p) => ({ key: p.key, label: p.label, provides: p.provides, state: p.status, lastSyncMinutes: p.lastSyncMinutes }))}
        note={note}
      />
      <ServiceKpis vm={vm} />
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-5">
          <CategoriesCard vm={vm} />
        </div>
        <div className="min-w-0 xl:col-span-7">
          <PriorityCard vm={vm} />
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-4">
          <UptimeCard vm={vm} />
        </div>
        <div id="backup" className="min-w-0 scroll-mt-20 xl:col-span-4">
          <BackupCard vm={vm} />
        </div>
        <div className="min-w-0 lg:col-span-2 xl:col-span-4">
          <LifecycleCard vm={vm} />
        </div>
      </div>
      <ProjectsCard vm={vm} />
    </div>
  );
}

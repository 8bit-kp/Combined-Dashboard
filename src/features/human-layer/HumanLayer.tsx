import { ProvenanceStrip } from "@/components/dashboard/ProvenanceStrip";
import { ScrollToHash } from "@/components/layout/ScrollToHash";
import { getDashboardContext } from "@/lib/data/context";
import { getHumanLayer } from "@/lib/data/human-layer";
import { formatMonthLong } from "@/lib/format";
import type { RawSearchParams } from "@/lib/search-params";
import type { HumanLayerVM } from "@/types/human-layer";
import { CampaignsCard, DepartmentsCard, HumanKpis, ReportRateCard, TrainingCard } from "./HumanSections";

function scopeNote(vm: HumanLayerVM): string {
  const f = vm.filters;
  const dept = f.department ? ` Filtered to ${f.departmentLabel}; the department chart still shows every department for comparison.` : "";
  return `Click and report rates and emails reported cover ${f.periodLabel}${f.truncated ? " (since onboarding)" : ""}. Training and repeat clickers are as of the end of ${formatMonthLong(vm.month)}.${dept}`;
}

/** S05 Human layer: phishing resilience, reporting culture and training. */
export async function HumanLayer({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const ctx = await getDashboardContext(params);
  const vm = await getHumanLayer(ctx, params);
  return (
    <div className="space-y-5">
      <ScrollToHash />
      <ProvenanceStrip
        items={vm.provenance.map((p) => ({ key: p.key, label: p.label, provides: p.provides, state: p.status, lastSyncMinutes: p.lastSyncMinutes }))}
        note={scopeNote(vm)}
      />
      <HumanKpis vm={vm} />
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-7">
          <DepartmentsCard vm={vm} />
        </div>
        <div className="min-w-0 xl:col-span-5">
          <ReportRateCard vm={vm} />
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-12">
        <div id="campaigns" className="min-w-0 scroll-mt-20 xl:col-span-7">
          <CampaignsCard vm={vm} />
        </div>
        <div id="training" className="min-w-0 scroll-mt-20 xl:col-span-5">
          <TrainingCard vm={vm} />
        </div>
      </div>
    </div>
  );
}

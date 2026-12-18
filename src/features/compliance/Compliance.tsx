import { ProvenanceStrip } from "@/components/dashboard/ProvenanceStrip";
import { ScrollToHash } from "@/components/layout/ScrollToHash";
import { getCompliance } from "@/lib/data/compliance";
import { getDashboardContext } from "@/lib/data/context";
import { formatMonthLong } from "@/lib/format";
import type { RawSearchParams } from "@/lib/search-params";
import { BreakdownCard, ComplianceKpis, VendorsCard } from "./ComplianceSections";
import { PolicyLibrary } from "./PolicyLibrary";
import { RiskRegister } from "./RiskRegister";

/** S08 Compliance & governance: framework alignment, risk register, policies and vendor risk. */
export async function Compliance({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const ctx = await getDashboardContext(params);
  const vm = await getCompliance(ctx, params);
  const note = `Point-in-time view at the end of ${formatMonthLong(vm.month)}, from Consltek GRC as a Service plus automated checks from connected tools.${
    vm.framework ? ` The breakdown chart shows ${vm.frameworkOptions.find((o) => o.value === vm.framework)?.label}.` : ""
  }`;
  return (
    <div className="space-y-5">
      <ScrollToHash />
      <ProvenanceStrip
        items={vm.provenance.map((p) => ({ key: p.key, label: p.label, provides: p.provides, state: p.status, lastSyncMinutes: p.lastSyncMinutes }))}
        note={note}
      />
      <ComplianceKpis vm={vm} />
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-7">
          <BreakdownCard vm={vm} />
        </div>
        <div className="min-w-0 xl:col-span-5">
          <RiskRegister title={vm.risks.title} counts={vm.risks.counts} total={vm.risks.total} note={vm.risks.note} rows={vm.risks.rows} />
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-7">
          <PolicyLibrary title={vm.policies.title} rows={vm.policies.rows} shown={vm.policies.shown} fileKey={`${ctx.customer.id}-${vm.month}`} />
        </div>
        <div className="min-w-0 xl:col-span-5">
          <VendorsCard vm={vm} />
        </div>
      </div>
    </div>
  );
}

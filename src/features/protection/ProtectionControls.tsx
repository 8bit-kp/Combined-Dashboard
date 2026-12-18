import { ScrollToHash } from "@/components/layout/ScrollToHash";
import { ProvenanceStrip } from "@/components/dashboard/ProvenanceStrip";
import { getDashboardContext } from "@/lib/data/context";
import { getProtectionControls } from "@/lib/data/protection";
import { formatMonthLong } from "@/lib/format";
import type { RawSearchParams } from "@/lib/search-params";
import type { ProtectionControlsVM } from "@/types/protection";
import { EndpointCard, ExceptionsCard, IdentityCard, KpiRow, PatchingCard } from "./ProtectionSections";

function scopeNote(vm: ProtectionControlsVM): string {
  const f = vm.filters;
  const asOf = `Coverage, inventory and open findings are as of the end of ${formatMonthLong(vm.month)}.`;
  const group = f.device ? ` Filtered to ${f.deviceLabel}: MFA, sign-in, privileged-account and unmanaged-device figures still cover the whole organisation.` : "";
  return `Event counts and patch rates cover ${f.periodLabel}${f.truncated ? " (since onboarding)" : ""}. ${asOf}${group}`;
}

/** S03 Protection controls: identity, endpoint and patching controls in detail. */
export async function ProtectionControls({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const ctx = await getDashboardContext(params);
  const vm = await getProtectionControls(ctx, params);
  return (
    <div className="space-y-5">
      <ScrollToHash />
      <ProvenanceStrip
        items={vm.provenance.map((p) => ({ key: p.key, label: p.label, provides: p.provides, state: p.status, lastSyncMinutes: p.lastSyncMinutes }))}
        note={scopeNote(vm)}
      />
      <KpiRow vm={vm} />
      <div className="grid gap-5 xl:grid-cols-2">
        <IdentityCard vm={vm} />
        <EndpointCard vm={vm} />
      </div>
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <PatchingCard vm={vm} />
        </div>
        <div className="xl:col-span-7">
          <ExceptionsCard vm={vm} />
        </div>
      </div>
    </div>
  );
}

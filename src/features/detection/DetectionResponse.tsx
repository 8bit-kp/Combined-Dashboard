import { ProvenanceStrip } from "@/components/dashboard/ProvenanceStrip";
import { ScrollToHash } from "@/components/layout/ScrollToHash";
import { getDashboardContext } from "@/lib/data/context";
import { getDetectionResponse } from "@/lib/data/detection";
import { formatMonthLong } from "@/lib/format";
import type { RawSearchParams } from "@/lib/search-params";
import { CoverageCard, DetectionKpis, FunnelCard } from "./DetectionSections";
import { IncidentLog } from "./IncidentLog";

/** S06 Detection & response: how fast threats are found and contained, and what reached incident level. */
export async function DetectionResponse({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const ctx = await getDashboardContext(params);
  const vm = await getDetectionResponse(ctx, params);
  const f = vm.filters;
  const note = `Response times, events, incidents and exposures cover ${f.periodLabel}${f.truncated ? " (since onboarding)" : ""}. Confirmed breaches always cover the last 12 months; ATT&CK coverage is as of the end of ${formatMonthLong(vm.month)}.`;
  return (
    <div className="space-y-5">
      <ScrollToHash />
      <ProvenanceStrip
        items={vm.provenance.map((p) => ({
          key: p.key,
          label: p.label,
          provides: p.provides,
          state: p.status,
          lastSyncMinutes: p.lastSyncMinutes,
        }))}
        note={note}
      />
      <DetectionKpis vm={vm} />
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-4">
          <FunnelCard vm={vm} />
        </div>
        <div className="min-w-0 xl:col-span-8">
          <CoverageCard vm={vm} />
        </div>
      </div>
      <IncidentLog
        eyebrow={vm.incidents.eyebrow}
        title={vm.incidents.title}
        rows={vm.incidents.rows}
        emptyNote={vm.incidents.emptyNote}
        fileKey={`${ctx.customer.id}-${vm.month}-${f.range}`}
      />
    </div>
  );
}

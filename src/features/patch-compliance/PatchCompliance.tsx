import { FormulaStrip } from "@/components/dashboard/FormulaStrip";
import { ScrollToHash } from "@/components/layout/ScrollToHash";
import { getDashboardContext } from "@/lib/data/context";
import { getPatchCompliance } from "@/lib/data/patch-compliance";
import { formatMonthLong } from "@/lib/format";
import type { RawSearchParams } from "@/lib/search-params";
import { FindingsCard } from "./FindingsCard";
import { GroupsCard, PatchKpis, WeeklyCard } from "./PatchSections";

/** S04 Patch compliance: operational detail behind the two patch metrics. */
export async function PatchCompliance({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const ctx = await getDashboardContext(params);
  const vm = await getPatchCompliance(ctx, params);
  const f = vm.filters;
  const note = `Patch rates and deployment counts cover ${f.periodLabel}${f.truncated ? " (since onboarding)" : ""}. Open findings and pending reboots are as of the end of ${formatMonthLong(vm.month)}.${f.device ? ` Filtered to ${f.deviceLabel}.` : ""}`;
  return (
    <div className="space-y-5">
      <ScrollToHash />
      <FormulaStrip
        inputs={[
          { key: "vuln", label: vm.sources.vuln.label, state: vm.sources.vuln.status, contributes: "Finds missing patches and their severity" },
          { key: "rmm", label: vm.sources.rmm.label, state: vm.sources.rmm.status, contributes: "Confirms deployment and device status" },
        ]}
        result={{ label: "% of findings closed within SLA", detail: "critical 72h · high 7 days" }}
        note={note}
      />
      <PatchKpis vm={vm} />
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <GroupsCard vm={vm} />
        </div>
        <div className="xl:col-span-5">
          <WeeklyCard vm={vm} />
        </div>
      </div>
      <FindingsCard
        rows={vm.findings.rows}
        shown={vm.findings.shown}
        breached={vm.findings.breached}
        fileKey={`${ctx.customer.id}-${vm.month}${f.device ? `-${f.device}` : ""}`}
        scopeLabel={`${ctx.customer.shortName} · ${formatMonthLong(vm.month)} · ${f.deviceLabel}`}
      />
    </div>
  );
}

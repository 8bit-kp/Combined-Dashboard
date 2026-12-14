import { SourceChip } from "@/components/dashboard/SourceChip";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TextLink } from "@/components/ui/TextLink";
import { refreshIntervalMinutes } from "@/data/config/sources";
import { formatRelativeMinutes } from "@/lib/format";
import type { ExecutiveOverviewVM } from "@/types/executive";

export function SourcesStrip({ vm }: { vm: ExecutiveOverviewVM }) {
  const issues = vm.sources.filter((s) => s.status !== "healthy").length;
  return (
    <section aria-labelledby="sources-title" className="rounded-lg border border-line bg-surface p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="sources-title" className="text-sm font-medium text-ink">
            Connected data sources
          </h2>
          <p className="text-xs text-ink-3">
            Live status · metrics refresh every {refreshIntervalMinutes} minutes
            {issues > 0 ? ` · ${issues} ${issues === 1 ? "source needs" : "sources need"} attention` : " · all healthy"}
          </p>
        </div>
        <TextLink href="/integrations">Manage integrations</TextLink>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        {vm.sources.map((s) => (
          <li key={s.key}>
            <SourceChip label={s.label} state={s.status} detail={formatRelativeMinutes(s.lastSyncMinutes)} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ReportFooter({ vm }: { vm: ExecutiveOverviewVM }) {
  return (
    <div className="flex flex-col gap-3 border-t border-line pt-5 text-xs text-ink-3 md:flex-row md:items-center md:justify-between">
      <p>
        Prepared by <span className="text-ink-2">{vm.preparedBy}</span>, Consltek vCISO · Presented to the executive team and board
      </p>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="Status legend">
        <li className="flex items-center gap-2">
          <StatusBadge size="sm" tone="good" label="On target" />
          at or above target
        </li>
        <li className="flex items-center gap-2">
          <StatusBadge size="sm" tone="warning" label="Improving" />
          below target, improving
        </li>
        <li className="flex items-center gap-2">
          <StatusBadge size="sm" tone="critical" label="Needs attention" />
          below target, not improving
        </li>
      </ul>
    </div>
  );
}

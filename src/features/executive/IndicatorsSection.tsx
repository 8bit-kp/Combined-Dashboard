import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { StatTile } from "@/components/dashboard/StatTile";
import { formatNumber, formatPercent } from "@/lib/format";
import type { ExecutiveOverviewVM, IndicatorVM } from "@/types/executive";

function display(i: IndicatorVM): { value: string; unit?: string } {
  if (i.format === "percent") return { value: formatPercent(i.value, 1) };
  if (i.format === "ratio") return { value: formatNumber(i.value), unit: `/ ${formatNumber(i.denominator ?? 0)}` };
  return { value: formatNumber(i.value) };
}

export function IndicatorsSection({ vm }: { vm: ExecutiveOverviewVM }) {
  return (
    <section aria-labelledby="indicators-title" className="space-y-4">
      <SectionHeader id="indicators-title" title="Additional risk indicators" description="Signals beyond the nine board metrics." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {vm.indicators.map((i) => {
          const d = display(i);
          return (
            <StatTile
              key={i.id}
              href={i.href}
              label={i.label}
              value={d.value}
              {...(d.unit ? { unit: d.unit } : {})}
              caption={i.context}
              captionTone={i.tone}
            />
          );
        })}
      </div>
    </section>
  );
}

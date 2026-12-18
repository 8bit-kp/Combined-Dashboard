import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

export interface MiniStat {
  id: string;
  label: string;
  value: number | string;
  /** Small caption, e.g. the period a count covers. */
  caption?: string;
}

/** A row of small supporting numbers under a chart (sub-stats). */
export function MiniStats({ items, className }: { items: readonly MiniStat[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-3 divide-x divide-line rounded-md border border-line", className)}>
      {items.map((s) => (
        <div key={s.id} className="min-w-0 px-3 py-2.5">
          <dt className="min-h-8 text-xs leading-4 text-ink-2">
            {s.label}
          </dt>
          <dd className="mt-0.5 font-mono text-lg font-medium tabular text-ink">{typeof s.value === "number" ? formatNumber(s.value) : s.value}</dd>
          {s.caption ? <dd className="truncate text-micro text-ink-3">{s.caption}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

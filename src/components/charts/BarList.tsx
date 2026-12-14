import { cn } from "@/lib/cn";
import { formatNumber, formatPercent } from "@/lib/format";
import type { StatusTone } from "@/types/status";

export type BarTone = "focus" | "context" | Exclude<StatusTone, "neutral" | "info">;

export interface BarListItem {
  id: string;
  label: string;
  value: number;
  /** Visual emphasis. Default "context"; use "focus" for the one bar the takeaway is about. */
  tone?: BarTone;
  /** Secondary text under the label. */
  meta?: string;
}

export interface BarListProps {
  items: readonly BarListItem[];
  /** Scale maximum. Default 100. */
  max?: number;
  valueFormat?: "percent" | "number";
  /** Target value; drawn as a vertical marker on every track. */
  target?: number;
  targetLabel?: string;
  /** Accessible name for the list. */
  label: string;
  className?: string;
}

const fills: Record<BarTone, string> = {
  focus: "bg-focus",
  context: "bg-context",
  good: "bg-good",
  warning: "bg-warning",
  critical: "bg-critical",
};

/** Horizontal labelled bars — ranked comparisons and coverage by group. */
export function BarList({ items, max = 100, valueFormat = "number", target, targetLabel, label, className }: BarListProps) {
  const fmt = (v: number) => (valueFormat === "percent" ? formatPercent(v) : formatNumber(v));
  const targetPct = target !== undefined ? Math.min(100, (target / max) * 100) : undefined;

  return (
    <div className={cn("space-y-3", className)}>
      <ul aria-label={label} className="space-y-3">
        {items.map((item, i) => {
          const pct = Math.max(0, Math.min(100, (item.value / max) * 100));
          return (
            <li key={item.id} className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-3 sm:grid-cols-[minmax(0,11rem)_1fr_auto]">
              <div className="min-w-0">
                <p className="truncate text-sm text-ink">{item.label}</p>
                {item.meta ? <p className="truncate text-xs text-ink-3">{item.meta}</p> : null}
              </div>
              <div className="relative h-2 rounded-xs bg-surface-3">
                <div
                  className={cn("h-full origin-left rounded-r-xs animate-grow-x", fills[item.tone ?? "context"])}
                  style={{ width: `${pct}%`, animationDelay: `${i * 40}ms` }}
                />
                {targetPct !== undefined ? (
                  <span aria-hidden className="absolute -top-1 h-4 w-0.5 rounded-full bg-ink ring-2 ring-surface" style={{ left: `${targetPct}%` }} />
                ) : null}
              </div>
              <span className="w-14 text-right font-mono text-sm tabular text-ink">{fmt(item.value)}</span>
            </li>
          );
        })}
      </ul>
      {targetPct !== undefined ? (
        <p className="flex items-center gap-2 text-xs text-ink-3">
          <span aria-hidden className="h-3 w-0.5 rounded-full bg-ink" />
          {targetLabel ?? `Target ${fmt(target ?? 0)}`}
        </p>
      ) : null}
    </div>
  );
}

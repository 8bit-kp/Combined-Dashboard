import { cn } from "@/lib/cn";
import { formatValue } from "@/lib/format-value";
import type { MarkTone, ValueFormat } from "@/types/chart";
import { markBg } from "./tones";

/** @deprecated alias kept for Task 3 callers — use MarkTone. */
export type BarTone = MarkTone;

export interface BarListItem {
  id: string;
  label: string;
  value: number;
  /** Visual emphasis. Default "context"; use "focus" for the bar the takeaway is about. */
  tone?: MarkTone;
  /** Secondary text under the label. */
  meta?: string;
  /** Per-row target (bullet bar), overrides the list target. */
  target?: number;
}

export interface BarListProps {
  items: readonly BarListItem[];
  /** Scale maximum. Default 100 for percent, otherwise the largest value. */
  max?: number;
  valueFormat?: ValueFormat;
  /** Unit after each value, e.g. "tickets". */
  unit?: string;
  /** Shared target; drawn as a vertical marker on every track. */
  target?: number;
  targetLabel?: string;
  /** Accessible name for the list. */
  label: string;
  className?: string;
}

/** Horizontal labelled bars — ranked comparisons, coverage by group, bullet bars with targets. */
export function BarList({ items, max, valueFormat = "number", unit, target, targetLabel, label, className }: BarListProps) {
  const scaleMax = max ?? (valueFormat === "percent" ? 100 : Math.max(...items.map((i) => i.value), target ?? 0, 1));
  const toPct = (v: number) => Math.max(0, Math.min(100, (v / scaleMax) * 100));
  const fmt = (v: number) => formatValue(v, valueFormat);
  const anyTarget = target !== undefined || items.some((i) => i.target !== undefined);

  return (
    <div className={cn("space-y-3", className)}>
      <ul aria-label={label} className="space-y-3">
        {items.map((item, i) => {
          const t = item.target ?? target;
          return (
            <li key={item.id} className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-3 sm:grid-cols-[minmax(0,11rem)_1fr_auto]">
              <div className="min-w-0">
                <p className="truncate text-sm text-ink">{item.label}</p>
                {item.meta ? <p className="truncate text-xs text-ink-3">{item.meta}</p> : null}
              </div>
              <div className="relative h-2 rounded-xs bg-surface-3">
                <div
                  className={cn("h-full origin-left rounded-r-xs animate-grow-x", markBg[item.tone ?? "context"])}
                  style={{ width: `${toPct(item.value)}%`, animationDelay: `${i * 40}ms` }}
                />
                {t !== undefined ? (
                  <span aria-hidden className="absolute -top-1 h-4 w-0.5 rounded-full bg-ink ring-2 ring-surface" style={{ left: `${toPct(t)}%` }} />
                ) : null}
              </div>
              <span className="min-w-14 text-right font-mono text-sm tabular text-ink">
                {fmt(item.value)}
                {unit ? <span className="text-xs text-ink-3"> {unit}</span> : null}
                {item.target !== undefined ? <span className="block text-micro text-ink-3">of {fmt(item.target)}</span> : null}
              </span>
            </li>
          );
        })}
      </ul>
      {anyTarget && target !== undefined ? (
        <p className="flex items-center gap-2 text-xs text-ink-3">
          <span aria-hidden className="h-3 w-0.5 rounded-full bg-ink" />
          {targetLabel ?? `Target ${fmt(target)}`}
        </p>
      ) : null}
    </div>
  );
}

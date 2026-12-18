import { cn } from "@/lib/cn";
import { formatPercent } from "@/lib/format";
import { formatValue } from "@/lib/format-value";
import type { MarkTone, ValueFormat } from "@/types/chart";
import { Swatch } from "./Legend";
import { markBg } from "./tones";

export interface StackedSegment {
  id: string;
  label: string;
  value: number;
  tone: MarkTone;
}

export interface StackedBarProps {
  segments: readonly StackedSegment[];
  /** Denominator; default = sum of segments. Use to show an unfilled remainder. */
  total?: number;
  valueFormat?: ValueFormat;
  /** Unit after values in the key, e.g. "devices". */
  unit?: string;
  /** Show share of total beside each value. */
  showShare?: boolean;
  label: string;
  className?: string;
}

/** Part-of-whole bar (one row) with a value key. 2px surface gaps between segments. */
export function StackedBar({ segments, total, valueFormat = "number", unit, showShare = true, label, className }: StackedBarProps) {
  const sum = segments.reduce((a, s) => a + s.value, 0);
  const denom = total ?? sum;
  const share = (v: number) => (denom ? (v / denom) * 100 : 0);

  return (
    <div className={cn("space-y-3", className)}>
      <div role="img" aria-label={label} className="flex h-3 w-full gap-0.5 overflow-hidden rounded-xs">
        {segments.map((s) =>
          s.value > 0 ? (
            <span
              key={s.id}
              className={cn("h-full origin-left animate-grow-x first:rounded-l-xs last:rounded-r-xs", markBg[s.tone])}
              style={{ width: `${share(s.value)}%` }}
            />
          ) : null,
        )}
        {total !== undefined && total > sum ? <span className="h-full flex-1 rounded-r-xs bg-surface-3" /> : null}
      </div>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {segments.map((s) => (
          <li key={s.id} className="inline-flex items-center gap-2 whitespace-nowrap">
            <Swatch tone={s.tone} />
            <span className="text-ink-2">{s.label}</span>
            <span className="font-mono tabular text-ink">
              {formatValue(s.value, valueFormat)}
              {unit ? <span className="text-ink-3"> {unit}</span> : null}
            </span>
            {showShare ? (
              <span className="font-mono text-xs tabular text-ink-3">{s.value > 0 && share(s.value) < 1 ? "<1%" : formatPercent(share(s.value), 0)}</span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

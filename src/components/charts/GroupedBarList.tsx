import { cn } from "@/lib/cn";
import { formatValue } from "@/lib/format-value";
import type { MarkTone, ValueFormat } from "@/types/chart";
import { Legend } from "./Legend";
import { markBg } from "./tones";

export interface GroupedSeries {
  key: string;
  label: string;
  tone: MarkTone;
}

export interface GroupedRow {
  id: string;
  label: string;
  meta?: string;
  values: Readonly<Record<string, number>>;
  /** De-emphasise (e.g. rows outside the selected filter). */
  dimmed?: boolean;
}

export interface GroupedBarListProps {
  rows: readonly GroupedRow[];
  series: readonly GroupedSeries[];
  max?: number;
  valueFormat?: ValueFormat;
  /** One target per series key, or a single shared target. */
  targets?: Readonly<Record<string, number>>;
  label: string;
  className?: string;
}

/** Two (max) series per row, as thin paired bars — e.g. critical vs high compliance by device group. */
export function GroupedBarList({ rows, series, max = 100, valueFormat = "percent", targets, label, className }: GroupedBarListProps) {
  const pct = (v: number) => Math.max(0, Math.min(100, (v / max) * 100));
  return (
    <div className={cn("space-y-4", className)}>
      <Legend
        items={[
          ...series.map((s) => ({ label: s.label, tone: s.tone })),
          ...(targets ? [{ label: "Target", tone: "context" as const, shape: "dashed" as const }] : []),
        ]}
      />
      <ul aria-label={label} className="space-y-4">
        {rows.map((row, i) => (
          <li
            key={row.id}
            className={cn("grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-3 transition-opacity sm:grid-cols-[minmax(0,11rem)_1fr]", row.dimmed && "opacity-40")}
          >
            <div className="min-w-0">
              <p className="truncate text-sm text-ink">{row.label}</p>
              {row.meta ? <p className="truncate text-xs text-ink-3">{row.meta}</p> : null}
            </div>
            <div className="space-y-1.5">
              {series.map((s) => {
                const v = row.values[s.key] ?? 0;
                const t = targets?.[s.key];
                return (
                  <div key={s.key} className="grid grid-cols-[1fr_3.5rem] items-center gap-3">
                    <div className="relative h-1.5 rounded-xs bg-surface-3" aria-label={`${row.label} · ${s.label}: ${formatValue(v, valueFormat)}`} role="img">
                      <div
                        className={cn("h-full origin-left rounded-r-xs animate-grow-x", markBg[s.tone])}
                        style={{ width: `${pct(v)}%`, animationDelay: `${i * 40}ms` }}
                      />
                      {t !== undefined ? (
                        <span aria-hidden className="absolute -top-1 h-3.5 border-l border-dashed border-ink-2" style={{ left: `${pct(t)}%` }} />
                      ) : null}
                    </div>
                    <span className="text-right font-mono text-xs tabular text-ink">{formatValue(v, valueFormat)}</span>
                  </div>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

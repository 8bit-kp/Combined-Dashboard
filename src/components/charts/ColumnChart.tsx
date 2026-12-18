"use client";

import { Tooltip as T } from "radix-ui";
import { cn } from "@/lib/cn";
import { formatValue } from "@/lib/format-value";
import type { MarkTone, ValueFormat } from "@/types/chart";
import { markBg } from "./tones";

export interface ColumnDatum {
  id: string;
  /** Axis label, e.g. "Nov" or "Q4 '26". */
  label: string;
  value: number;
  /** Default "context"; use "focus" for the current period, status tones for met/missed. */
  tone?: MarkTone;
  /** Extra line in the tooltip, e.g. "Missed 95% target". */
  note?: string;
  /** Full label for tooltip/table, e.g. "Week of Nov 24". */
  longLabel?: string;
  /** Narrow-screen axis label, e.g. "N" for "Nov" (shown below the sm breakpoint). */
  shortLabel?: string;
}

export interface ColumnChartProps {
  data: readonly ColumnDatum[];
  valueFormat?: ValueFormat;
  /** Y domain; default [0, max(values, target) × 1.1]. */
  domain?: readonly [number, number];
  target?: { value: number; label: string };
  /** Value labels above bars: all, only focus-toned bars, or none. */
  showValues?: "all" | "focus" | "none";
  /** Show every nth x label (dense series). */
  labelEvery?: number;
  height?: number;
  /** Accessible summary of what the chart shows. */
  label: string;
  className?: string;
}

/** Vertical columns with optional target line. Hand-built (no chart library); each bar has a hover/focus tooltip. */
export function ColumnChart({
  data,
  valueFormat = "number",
  domain,
  target,
  showValues = "focus",
  labelEvery = 1,
  height = 160,
  label,
  className,
}: ColumnChartProps) {
  const max = domain?.[1] ?? Math.max(...data.map((d) => d.value), target?.value ?? 0) * 1.1;
  const min = domain?.[0] ?? 0;
  const span = max - min || 1;
  const pct = (v: number) => Math.max(0, Math.min(100, ((v - min) / span) * 100));
  const fmt = (v: number) => formatValue(v, valueFormat);

  return (
    <figure className={cn("w-full", className)} aria-label={label}>
      <T.Provider delayDuration={80} skipDelayDuration={200}>
        <div className={cn("relative", target && "mr-10")} style={{ height }}>
          {/* baseline */}
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-axis" />
          {target ? (
            <div aria-hidden className="pointer-events-none absolute inset-x-0 z-10" style={{ bottom: `${pct(target.value)}%` }}>
              <span className="block border-t border-dashed border-ink-2" />
              <span className="absolute -right-10 top-0 w-9 -translate-y-1/2 pl-1 font-mono text-micro text-ink-2">{target.label}</span>
            </div>
          ) : null}
          <ul className="absolute inset-0 flex items-end gap-[max(2px,1.2%)]" aria-label={label}>
            {data.map((d, i) => {
              const tone = d.tone ?? "context";
              const show = showValues === "all" || (showValues === "focus" && tone === "focus");
              return (
                <li key={d.id} className="relative flex h-full min-w-0 flex-1 items-end justify-center">
                  <T.Root>
                    <T.Trigger asChild>
                      <span
                        tabIndex={0}
                        role="img"
                        aria-label={`${d.longLabel ?? d.label}: ${fmt(d.value)}${d.note ? `, ${d.note}` : ""}`}
                        className="group relative flex h-full w-full max-w-10 items-end justify-center rounded-t-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span
                          className={cn(
                            "block w-full origin-bottom rounded-t-xs transition-[filter] animate-grow-y group-hover:brightness-125",
                            markBg[tone],
                          )}
                          style={{ height: `${Math.max(pct(d.value), 1.5)}%`, animationDelay: `${i * 30}ms` }}
                        />
                        {show ? (
                          <span
                            className="absolute left-1/2 -translate-x-1/2 -translate-y-full pb-1 font-mono text-micro tabular text-ink"
                            style={{ bottom: `${pct(d.value)}%` }}
                          >
                            {fmt(d.value)}
                          </span>
                        ) : null}
                      </span>
                    </T.Trigger>
                    <T.Portal>
                      <T.Content
                        side="top"
                        sideOffset={6}
                        className="z-[var(--z-tooltip)] rounded-md bg-surface-2 px-2.5 py-1.5 text-xs shadow-pop data-[state=delayed-open]:animate-fade-in"
                      >
                        <p className="font-mono text-micro uppercase tracking-label text-ink-3">{d.longLabel ?? d.label}</p>
                        <p className="font-mono tabular text-ink">{fmt(d.value)}</p>
                        {d.note ? <p className="text-ink-2">{d.note}</p> : null}
                      </T.Content>
                    </T.Portal>
                  </T.Root>
                </li>
              );
            })}
          </ul>
        </div>
      </T.Provider>
      <div aria-hidden className={cn("mt-2 flex gap-[max(2px,1.2%)]", target && "mr-10")}>
        {data.map((d, i) => (
          <span
            key={d.id}
            className={cn(
              "min-w-0 flex-1 text-center font-mono text-micro text-ink-3",
              // Sparse labels may spill over neighbouring (empty) slots instead of truncating.
              labelEvery > 1 ? "overflow-visible whitespace-nowrap" : "truncate",
            )}
          >
            {i % labelEvery === 0 || i === data.length - 1 ? (
              d.shortLabel ? (
                <>
                  <span className="sm:hidden">{d.shortLabel}</span>
                  <span className="hidden sm:inline">{d.label}</span>
                </>
              ) : (
                d.label
              )
            ) : (
              ""
            )}
          </span>
        ))}
      </div>
    </figure>
  );
}

"use client";

import {
  CartesianGrid,
  Line,
  LineChart as RLineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { formatNumber, formatPercent } from "@/lib/format";

export interface LineSeriesConfig {
  key: string;
  label: string;
  /** "focus" = accent mark; "series-1"/"series-2" = categorical; "context" = receding gray. */
  color: "focus" | "series-1" | "series-2" | "context";
}

export interface LineChartConfig {
  xKey: string;
  series: readonly LineSeriesConfig[];
  valueFormat: "percent" | "number";
  yDomain?: readonly [number, number];
  /** Explicit y ticks (round numbers). */
  yTicks?: readonly number[];
  targets?: readonly { value: number; label: string }[];
}

export interface LineChartProps {
  data: readonly Record<string, string | number>[];
  config: LineChartConfig;
  /** Accessible summary of the trend. */
  label: string;
  height?: number;
  className?: string;
}

const colorVar: Record<LineSeriesConfig["color"], string> = {
  focus: "var(--c-focus)",
  "series-1": "var(--c-series-1)",
  "series-2": "var(--c-series-2)",
  context: "var(--c-context)",
};

const axisTick = { fill: "var(--c-ink-3)", fontSize: 11, fontFamily: "var(--font-mono)" };

interface TooltipEntry {
  dataKey?: string | number;
  value?: number | string;
}

function ChartTooltip({
  active,
  payload,
  label,
  config,
}: {
  active?: boolean;
  payload?: readonly TooltipEntry[];
  label?: string | number;
  config: LineChartConfig;
}) {
  if (!active || !payload?.length) return null;
  const fmt = (v: number) => (config.valueFormat === "percent" ? formatPercent(v) : formatNumber(v, 1));
  return (
    <div className="min-w-36 rounded-md bg-surface-2 px-3 py-2 text-xs shadow-pop">
      <p className="mb-1.5 font-mono text-micro uppercase tracking-label text-ink-3">{label}</p>
      <ul className="space-y-1">
        {config.series.map((s) => {
          const entry = payload.find((p) => p.dataKey === s.key);
          if (!entry || typeof entry.value !== "number") return null;
          return (
            <li key={s.key} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2 text-ink-2">
                <span aria-hidden className="h-0.5 w-3 rounded-full" style={{ background: colorVar[s.color] }} />
                {s.label}
              </span>
              <span className="font-mono tabular text-ink">{fmt(entry.value)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Axis line chart with crosshair tooltip. Config (series, targets, format) is passed in, never hardcoded. */
export function LineChart({ data, config, label, height = 220, className }: LineChartProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const fmtAxis = (v: number) => (config.valueFormat === "percent" ? `${v}%` : formatNumber(v));
  return (
    <figure className={cn("w-full", className)} aria-label={label}>
      {config.series.length > 1 ? (
        <figcaption className="mb-3 flex flex-wrap gap-4 text-xs text-ink-2">
          {config.series.map((s) => (
            <span key={s.key} className="flex items-center gap-2">
              <span aria-hidden className="h-0.5 w-4 rounded-full" style={{ background: colorVar[s.color] }} />
              {s.label}
            </span>
          ))}
        </figcaption>
      ) : null}
      <div style={{ height }} role="img" aria-label={label}>
        <ResponsiveContainer width="100%" height="100%">
          <RLineChart data={[...data]} margin={{ top: 8, right: 12, bottom: 0, left: -8 }}>
            <CartesianGrid vertical={false} stroke="var(--c-grid)" />
            <XAxis
              dataKey={config.xKey}
              tick={axisTick}
              tickLine={false}
              axisLine={{ stroke: "var(--c-axis)" }}
              tickMargin={8}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={axisTick}
              tickLine={false}
              axisLine={false}
              width={44}
              tickFormatter={fmtAxis}
              {...(config.yDomain ? { domain: [...config.yDomain] } : {})}
              {...(config.yTicks ? { ticks: [...config.yTicks] } : {})}
            />
            {config.targets?.map((t) => (
              <ReferenceLine
                key={t.label}
                y={t.value}
                stroke="var(--c-ink-2)"
                strokeDasharray="3 4"
                label={{ value: t.label, position: "insideTopLeft", fill: "var(--c-ink-2)", fontSize: 11, fontFamily: "var(--font-mono)" }}
              />
            ))}
            <Tooltip
              cursor={{ stroke: "var(--c-axis)", strokeWidth: 1 }}
              content={<ChartTooltip config={config} />}
              isAnimationActive={false}
            />
            {config.series.map((s) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stroke={colorVar[s.color]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 2, stroke: "var(--c-surface)", fill: colorVar[s.color] }}
                isAnimationActive={!reduceMotion}
                animationDuration={600}
              />
            ))}
          </RLineChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}

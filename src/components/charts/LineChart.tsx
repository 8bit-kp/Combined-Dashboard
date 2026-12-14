"use client";

import { useReducedMotion } from "motion/react";
import {
  CartesianGrid,
  LabelList,
  Line,
  LineChart as RLineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/cn";
import { formatValue } from "@/lib/format-value";
import type { ValueFormat } from "@/types/chart";
import { Legend } from "./Legend";
import { markVar } from "./tones";

export interface LineSeriesConfig {
  key: string;
  label: string;
  /** "focus" = accent mark; "series-1"/"series-2" = comparison; "context" = receding gray. */
  color: "focus" | "series-1" | "series-2" | "context";
  /** Markers: none, the last point only (default), or every point. */
  markers?: "none" | "end" | "all";
  /** Value label above every point (use for short series, ≤ 8 points). */
  labels?: boolean;
}

export interface LineTarget {
  value: number;
  label: string;
  /** dashed = target (default) · dotted = benchmark/median. */
  style?: "dashed" | "dotted";
}

export interface LineChartConfig {
  xKey: string;
  series: readonly LineSeriesConfig[];
  valueFormat: ValueFormat;
  yDomain?: readonly [number, number];
  /** Explicit y ticks (round numbers). */
  yTicks?: readonly number[];
  targets?: readonly LineTarget[];
  /** Hide the y axis (when every point is labelled). */
  hideYAxis?: boolean;
}

export interface LineChartProps {
  data: readonly Record<string, string | number>[];
  config: LineChartConfig;
  /** Accessible summary of the trend. */
  label: string;
  height?: number;
  className?: string;
}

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
                <span aria-hidden className="h-0.5 w-3 rounded-full" style={{ background: markVar[s.color] }} />
                {s.label}
              </span>
              <span className="font-mono tabular text-ink">{formatValue(entry.value, config.valueFormat)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface DotProps {
  cx?: number;
  cy?: number;
  index?: number;
}

/** Axis line chart with crosshair tooltip. Config (series, targets, format) is passed in, never hardcoded. */
export function LineChart({ data, config, label, height = 220, className }: LineChartProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const last = data.length - 1;
  const fmtAxis = (v: number) => (config.valueFormat === "percent" ? `${v}%` : formatValue(v, config.valueFormat));
  const showLegend = config.series.length > 1 || (config.targets?.length ?? 0) > 1;

  const dotFor = (s: LineSeriesConfig) => {
    const mode = s.markers ?? "end";
    if (mode === "none") return false;
    const color = markVar[s.color];
    function Dot(p: DotProps) {
      const show = mode === "all" || p.index === last;
      return show && p.cx !== undefined && p.cy !== undefined ? (
        <circle
          key={`${s.key}-${p.index}`}
          cx={p.cx}
          cy={p.cy}
          r={p.index === last ? 4 : 3}
          fill={color}
          stroke="var(--c-surface)"
          strokeWidth={2}
        />
      ) : (
        <g key={`${s.key}-${p.index}`} />
      );
    }
    return Dot;
  };

  return (
    <figure className={cn("w-full", className)} aria-label={label}>
      {showLegend ? (
        <figcaption className="mb-3">
          <Legend
            items={[
              ...config.series.map((s) => ({ label: s.label, tone: s.color, shape: "line" as const })),
              ...(config.targets ?? []).map((t) => ({ label: t.label, tone: "context" as const, shape: t.style ?? ("dashed" as const) })),
            ]}
          />
        </figcaption>
      ) : null}
      <div style={{ height }} role="img" aria-label={label}>
        <ResponsiveContainer width="100%" height="100%">
          <RLineChart data={[...data]} margin={{ top: 20, right: 16, bottom: 0, left: config.hideYAxis ? 16 : -8 }}>
            <CartesianGrid vertical={false} stroke="var(--c-grid)" />
            <XAxis
              dataKey={config.xKey}
              tick={axisTick}
              tickLine={false}
              axisLine={{ stroke: "var(--c-axis)" }}
              tickMargin={8}
              interval="preserveStartEnd"
              padding={{ left: 8, right: 8 }}
            />
            <YAxis
              hide={config.hideYAxis ?? false}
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
                strokeDasharray={t.style === "dotted" ? "1 4" : "4 4"}
                strokeLinecap="round"
                {...(showLegend
                  ? {}
                  : {
                      label: {
                        value: t.label,
                        position: "insideTopLeft" as const,
                        fill: "var(--c-ink-2)",
                        fontSize: 11,
                        fontFamily: "var(--font-mono)",
                      },
                    })}
              />
            ))}
            <Tooltip cursor={{ stroke: "var(--c-axis)", strokeWidth: 1 }} content={<ChartTooltip config={config} />} isAnimationActive={false} />
            {config.series.map((s) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stroke={markVar[s.color]}
                strokeWidth={2}
                dot={dotFor(s)}
                activeDot={{ r: 4, strokeWidth: 2, stroke: "var(--c-surface)", fill: markVar[s.color] }}
                isAnimationActive={!reduceMotion}
                animationDuration={600}
              >
                {s.labels ? (
                  <LabelList
                    dataKey={s.key}
                    position="top"
                    offset={10}
                    fill="var(--c-ink)"
                    fontSize={11}
                    fontFamily="var(--font-mono)"
                    formatter={(v: unknown) => (typeof v === "number" ? formatValue(v, config.valueFormat) : "")}
                  />
                ) : null}
              </Line>
            ))}
          </RLineChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}

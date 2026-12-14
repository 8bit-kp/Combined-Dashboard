import { cn } from "@/lib/cn";

export interface SparklineProps {
  values: readonly number[];
  /** Accessible summary, e.g. "Down from 18% to 6.2% over 12 months". */
  label: string;
  tone?: "focus" | "context";
  className?: string;
}

/** Trend-only line (no axes). Fills its container; the end point is marked. */
export function Sparkline({ values, label, tone = "focus", className }: SparklineProps) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => ({
    x: (i / (values.length - 1)) * 100,
    y: 4 + (1 - (v - min) / span) * 22,
  }));
  const last = pts[pts.length - 1] ?? { x: 100, y: 15 };

  return (
    <div className={cn("relative h-8 w-full", className)} role="img" aria-label={label}>
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <polyline
          points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          strokeWidth={1.75}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className={tone === "focus" ? "stroke-focus" : "stroke-ink-3"}
        />
      </svg>
      <span
        aria-hidden
        className={cn(
          "absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-surface",
          tone === "focus" ? "bg-focus" : "bg-ink-3",
        )}
        style={{ left: `${last.x}%`, top: `${(last.y / 30) * 100}%` }}
      />
    </div>
  );
}

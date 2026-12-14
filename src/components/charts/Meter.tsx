import { cn } from "@/lib/cn";

export interface MeterProps {
  /** 0–max */
  value: number;
  max?: number;
  target?: number;
  tone?: "focus" | "context" | "good" | "warning" | "critical";
  label: string;
  className?: string;
}

const fills = {
  focus: "bg-focus",
  context: "bg-context",
  good: "bg-good",
  warning: "bg-warning",
  critical: "bg-critical",
} as const;

/** Thin progress meter with an optional target tick. */
export function Meter({ value, max = 100, target, tone = "focus", label, className }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const tPct = target !== undefined ? Math.max(0, Math.min(100, (target / max) * 100)) : undefined;
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("relative h-1.5 rounded-xs bg-surface-3", className)}
    >
      <div className={cn("h-full origin-left rounded-r-xs animate-grow-x", fills[tone])} style={{ width: `${pct}%` }} />
      {tPct !== undefined ? (
        <span aria-hidden className="absolute -top-1 h-3.5 w-0.5 rounded-full bg-ink ring-2 ring-surface" style={{ left: `${tPct}%` }} />
      ) : null}
    </div>
  );
}

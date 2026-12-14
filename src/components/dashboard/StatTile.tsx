import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { StatusTone } from "@/types/status";

export interface StatTileProps {
  label: string;
  value: string;
  unit?: string;
  /** Small line under the value, e.g. "of 9 metrics". */
  caption?: ReactNode;
  /** Status dot before the label (paired with the label text). */
  tone?: StatusTone;
  className?: string;
}

const dots: Record<StatusTone, string> = {
  good: "bg-good",
  warning: "bg-warning",
  critical: "bg-critical",
  info: "bg-info",
  neutral: "bg-ink-3",
};

/** Compact summary number (no chart). For headline counts like "6 at target". */
export function StatTile({ label, value, unit, caption, tone, className }: StatTileProps) {
  return (
    <div className={cn("rounded-lg border border-line bg-surface px-4 py-3", className)}>
      <p className="flex items-center gap-2 text-sm text-ink-2">
        {tone ? <span aria-hidden className={cn("size-1.5 rounded-full", dots[tone])} /> : null}
        {label}
      </p>
      <p className="mt-1 flex items-baseline gap-1">
        <span className="font-mono text-xl font-medium tabular tracking-tighter text-ink">{value}</span>
        {unit ? <span className="font-mono text-sm text-ink-3">{unit}</span> : null}
      </p>
      {caption ? <p className="mt-0.5 text-xs text-ink-3">{caption}</p> : null}
    </div>
  );
}

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { StatusTone } from "@/types/status";
import { ContextLink } from "../ui/ContextLink";

export interface StatTileProps {
  label: string;
  value: string;
  unit?: string;
  /** Small line under the value, e.g. "of 9 metrics". */
  caption?: ReactNode;
  /** Colours the caption; the caption text must state the meaning on its own. */
  captionTone?: StatusTone;
  /** Status dot before the label (paired with the label text). */
  tone?: StatusTone;
  /** Drill-down path; keeps ?customer & ?month. */
  href?: string;
  className?: string;
}

const dots: Record<StatusTone, string> = {
  good: "bg-good",
  warning: "bg-warning",
  critical: "bg-critical",
  info: "bg-info",
  neutral: "bg-ink-3",
};

const captionTones: Record<StatusTone, string> = {
  good: "text-good-text",
  warning: "text-warning-text",
  critical: "text-critical-text",
  info: "text-info-text",
  neutral: "text-ink-3",
};

/** Compact summary number (no chart). For headline counts like "6 at target". */
export function StatTile({ label, value, unit, caption, captionTone = "neutral", tone, href, className }: StatTileProps) {
  const body = (
    <>
      <p className="flex items-center gap-2 text-sm text-ink-2">
        {tone ? <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", dots[tone])} /> : null}
        <span className="min-w-0 flex-1">{label}</span>
        {href ? <ArrowUpRight aria-hidden className="size-3.5 shrink-0 text-ink-3 transition-colors group-hover:text-ink" /> : null}
      </p>
      <p className="mt-1 flex items-baseline gap-1">
        <span className="font-mono text-xl font-medium tabular tracking-tighter text-ink">{value}</span>
        {unit ? <span className="font-mono text-sm text-ink-3">{unit}</span> : null}
      </p>
      {caption ? <p className={cn("mt-0.5 text-xs", captionTones[captionTone])}>{caption}</p> : null}
    </>
  );
  const cls = cn("block rounded-lg border border-line bg-surface px-4 py-3", className);
  return href ? (
    <ContextLink href={href} className={cn(cls, "group transition-colors hover:border-line-strong hover:bg-surface-2")}>
      {body}
    </ContextLink>
  ) : (
    <div className={cls}>{body}</div>
  );
}

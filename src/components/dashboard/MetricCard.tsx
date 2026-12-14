import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { StatusTone } from "@/types/status";
import { ContextLink } from "../ui/ContextLink";
import { StatusBadge } from "../ui/StatusBadge";

export interface MetricCardProps {
  label: string;
  /** Pre-formatted value, e.g. "96" (unit separate). */
  value: string;
  unit?: string;
  status?: { tone: StatusTone; label: string };
  /** Delta element (see <Delta>). */
  delta?: ReactNode;
  /** Chart slot: Sparkline / Meter. */
  chart?: ReactNode;
  /** Footer slot: TargetLedger, source chips. */
  footer?: ReactNode;
  /** Reserve two label lines so values align across a row of cards with long labels. */
  labelLines?: 1 | 2;
  /** Drill-down target (path only). Makes the whole card a link that keeps ?customer & ?month. */
  href?: string;
  className?: string;
}

/** KPI tile: label → value → change → trend → target. */
export function MetricCard({ label, value, unit, status, delta, chart, footer, href, labelLines = 1, className }: MetricCardProps) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className={cn("text-sm text-ink-2", labelLines === 2 && "min-h-10")}>{label}</p>
        {href ? (
          <span
            aria-hidden
            className="grid size-6 place-items-center rounded-sm border border-line text-ink-3 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg"
          >
            <ArrowUpRight className="size-3.5" />
          </span>
        ) : null}
      </div>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="font-mono text-kpi font-medium tracking-tighter tabular text-ink">{value}</span>
        {unit ? <span className="font-mono text-md text-ink-3">{unit}</span> : null}
      </div>
      {status || delta ? (
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          {status ? <StatusBadge size="sm" tone={status.tone} label={status.label} /> : null}
          {delta}
        </div>
      ) : null}
      {chart ? <div className="mt-4">{chart}</div> : null}
      {footer ? <div className="mt-auto pt-4"><div className="border-t border-line pt-3">{footer}</div></div> : null}
    </>
  );

  const cls = cn(
    "group relative flex flex-col rounded-lg border border-line bg-surface p-4 shadow-card",
    href && "transition-colors duration-[var(--duration-fast)] hover:border-line-strong hover:bg-surface-2",
    className,
  );

  return href ? (
    <ContextLink href={href} className={cls}>
      {body}
    </ContextLink>
  ) : (
    <article className={cls}>{body}</article>
  );
}

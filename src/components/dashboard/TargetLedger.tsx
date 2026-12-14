import { cn } from "@/lib/cn";

export interface LedgerRow {
  label: string;
  value: string;
  /** Emphasise the value (e.g. the current figure). */
  strong?: boolean;
}

/** "Target ········ 95%" dotted-leader rows — a signature pattern for target vs actual. */
export function TargetLedger({ rows, className }: { rows: readonly LedgerRow[]; className?: string }) {
  return (
    <dl className={cn("space-y-1.5", className)}>
      {rows.map((r) => (
        <div key={r.label} className="flex items-baseline gap-2 text-xs">
          <dt className="shrink-0 text-ink-3">{r.label}</dt>
          <span aria-hidden className="min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-line-strong" />
          <dd className={cn("shrink-0 font-mono tabular", r.strong ? "text-ink" : "text-ink-2")}>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

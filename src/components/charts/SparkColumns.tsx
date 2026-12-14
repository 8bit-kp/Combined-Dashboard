import { cn } from "@/lib/cn";

export interface SparkColumnsProps {
  values: readonly number[];
  /** Accessible summary, e.g. "Incidents per month, 5 down to 3". */
  label: string;
  className?: string;
}

/** Trend-only columns for monthly event counts (no axes). The latest column is highlighted. */
export function SparkColumns({ values, label, className }: SparkColumnsProps) {
  const max = Math.max(...values, 1);
  return (
    <div role="img" aria-label={label} className={cn("flex h-8 w-full items-end gap-[2px]", className)}>
      {values.map((v, i) => (
        <span
          key={i}
          aria-hidden
          className={cn(
            "min-h-[2px] flex-1 origin-bottom animate-grow-y rounded-t-xs",
            i === values.length - 1 ? "bg-focus" : "bg-context",
          )}
          style={{ height: `${Math.max(6, (v / max) * 100)}%`, animationDelay: `${i * 20}ms` }}
        />
      ))}
    </div>
  );
}

import { cn } from "@/lib/cn";
import { formatPercent } from "@/lib/format";
import { formatValue } from "@/lib/format-value";
import type { MarkTone } from "@/types/chart";
import { markBg } from "./tones";

export interface FunnelStage {
  id: string;
  label: string;
  value: number;
  tone?: MarkTone;
}

export interface FunnelProps {
  stages: readonly FunnelStage[];
  /** "log" keeps tiny final stages visible when values span orders of magnitude. */
  scale?: "log" | "linear";
  label: string;
  className?: string;
}

/** Stepped funnel — how volume narrows stage by stage, with the share kept at each step. */
export function Funnel({ stages, scale = "log", label, className }: FunnelProps) {
  const max = Math.max(...stages.map((s) => s.value), 1);
  const width = (v: number) => {
    if (v <= 0) return 2;
    const w = scale === "log" ? Math.log10(v + 1) / Math.log10(max + 1) : v / max;
    return Math.max(6, w * 100);
  };

  return (
    <div className={cn("space-y-2", className)}>
      <ol aria-label={label} className="space-y-2">
        {stages.map((s, i) => {
          const prev = stages[i - 1];
          const kept = prev && prev.value > 0 ? (s.value / prev.value) * 100 : undefined;
          return (
            <li key={s.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1">
              <div className="min-w-0">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="font-mono text-md font-medium tabular text-ink">{formatValue(s.value, "compact")}</span>
                  <span className="truncate text-sm text-ink-2">{s.label}</span>
                </div>
                <div
                  className={cn("h-2 origin-left rounded-r-xs animate-grow-x", markBg[s.tone ?? "context"])}
                  style={{ width: `${width(s.value)}%`, animationDelay: `${i * 60}ms` }}
                />
              </div>
              <span className="w-16 text-right font-mono text-xs tabular text-ink-3">
                {kept !== undefined ? formatPercent(kept, kept < 1 ? 2 : 0) : ""}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="text-xs text-ink-3">
        {scale === "log" ? "Bar lengths use a log scale so small stages stay visible. " : ""}Right column: share kept from the previous stage.
      </p>
    </div>
  );
}

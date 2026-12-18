import type { StatusTone } from "@/types/status";
import { Sparkline } from "../charts/Sparkline";
import { MetricCard } from "./MetricCard";

export interface KpiTileData {
  label: string;
  /** Pre-formatted; a trailing "%" is split off as the unit. */
  value: string;
  /** Explicit unit, e.g. "/ 5" (overrides the "%" split). */
  unit?: string;
  status?: { tone: StatusTone; label: string };
  /** "Target 95%+", "Higher is better". */
  target?: string;
  context: string;
  history?: readonly number[];
  historyLabel?: string;
}

/** Drill-down KPI: value, status, 12-month trend, then target · context. Shared by S03–S08. */
export function KpiTile({ k }: { k: KpiTileData }) {
  const pct = !k.unit && k.value.endsWith("%");
  const unit = k.unit ?? (pct ? "%" : undefined);
  return (
    <MetricCard
      label={k.label}
      value={pct ? k.value.slice(0, -1) : k.value}
      {...(unit ? { unit } : {})}
      {...(k.status ? { status: k.status } : {})}
      chart={
        k.history && k.history.length > 1 ? (
          <Sparkline values={k.history} label={k.historyLabel ?? k.label} tone={k.status?.tone === "good" || k.status?.tone === "neutral" ? "context" : "focus"} />
        ) : undefined
      }
      footer={
        <p className="text-xs text-ink-2">
          {k.target ? (
            <>
              <span className="font-mono text-ink">{k.target}</span>
              <span className="text-ink-3"> · </span>
            </>
          ) : null}
          {k.context}
        </p>
      }
    />
  );
}

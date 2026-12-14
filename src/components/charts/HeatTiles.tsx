import { cn } from "@/lib/cn";
import { formatValue } from "@/lib/format-value";
import type { StatusTone } from "@/types/status";
import type { ValueFormat } from "@/types/chart";
import { StatusBadge } from "../ui/StatusBadge";
import { Meter } from "./Meter";

export interface HeatTile {
  id: string;
  label: string;
  value: number;
  /** Optional band with its word, e.g. { tone: "warning", label: "Partial" }. */
  band?: { tone: StatusTone; label: string };
}

export interface HeatTilesProps {
  tiles: readonly HeatTile[];
  valueFormat?: ValueFormat;
  max?: number;
  target?: number;
  /** Columns at ≥ sm. */
  columns?: 2 | 3 | 4;
  label: string;
  className?: string;
}

const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" } as const;

/**
 * Tile grid for coverage by category (e.g. ATT&CK tactics). Each tile: name, value, meter vs target, band word.
 * Value and band are text — colour is never the only signal.
 */
export function HeatTiles({ tiles, valueFormat = "percent", max = 100, target, columns = 4, label, className }: HeatTilesProps) {
  return (
    <ul aria-label={label} className={cn("grid grid-cols-1 gap-2", cols[columns], className)}>
      {tiles.map((t) => (
        <li key={t.id} className="space-y-3 rounded-md border border-line bg-surface-2 p-3">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm text-ink-2">{t.label}</p>
            {t.band ? <StatusBadge size="sm" tone={t.band.tone} label={t.band.label} /> : null}
          </div>
          <p className="font-mono text-xl font-medium tabular tracking-tighter text-ink">{formatValue(t.value, valueFormat)}</p>
          <Meter
            value={t.value}
            max={max}
            {...(target !== undefined ? { target } : {})}
            tone={t.band?.tone === "critical" ? "critical" : t.band?.tone === "warning" ? "warning" : "focus"}
            label={`${t.label} ${formatValue(t.value, valueFormat)}`}
          />
        </li>
      ))}
    </ul>
  );
}

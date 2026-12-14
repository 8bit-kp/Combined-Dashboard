import { cn } from "@/lib/cn";
import type { SecurityScoreVM } from "@/types/security-score";

/** Band scale 0–100 with the current band emphasised and a marker at the score. */
export function BandScale({ bands, value }: { bands: SecurityScoreVM["bands"]; value: number }) {
  const current = bands.find((b) => b.current);
  return (
    <div className="space-y-2">
      <div className="relative">
        <ol className="flex gap-[2px]" aria-label="Score bands">
          {bands.map((b) => (
            <li
              key={b.band}
              aria-current={b.current ? "true" : undefined}
              className={cn("h-2 first:rounded-l-xs last:rounded-r-xs", b.current ? "bg-focus" : "bg-surface-3")}
              style={{ width: `${b.max - b.min + 1}%` }}
            >
              <span className="sr-only">
                {b.label} {b.min}–{b.max}
                {b.current ? " (current)" : ""}
              </span>
            </li>
          ))}
        </ol>
        <span aria-hidden className="absolute -top-1.5 h-5 w-0.5 -translate-x-1/2 rounded-full bg-ink ring-2 ring-surface" style={{ left: `${value}%` }} />
      </div>
      <div className="hidden text-xs sm:flex" aria-hidden>
        {bands.map((b) => (
          <div key={b.band} style={{ width: `${b.max - b.min + 1}%` }} className="min-w-0 pr-1">
            <p className={cn("truncate", b.current ? "font-medium text-ink" : "text-ink-3")}>{b.label}</p>
            <p className="font-mono text-micro tabular text-ink-3">
              {b.min}–{b.max}
            </p>
          </div>
        ))}
      </div>
      {current ? (
        <p className="text-xs text-ink-2 sm:hidden" aria-hidden>
          <span className="font-medium text-ink">{current.label}</span> band · {current.min}–{current.max}
        </p>
      ) : null}
    </div>
  );
}

import { Tooltip } from "@/components/ui/Tooltip";
import type { PillarBuildVM } from "@/types/security-score";

/**
 * C15 — points earned by pillar on a 0–100 track. Earned segments share one mark colour
 * (pillar identity comes from the labels, not hue); the unearned remainder recedes.
 */
export function PointsBar({ pillars, notEarned }: { pillars: readonly PillarBuildVM[]; notEarned: number }) {
  return (
    <div className="space-y-3">
      <div className="flex h-3 w-full gap-[2px]" role="img" aria-label={`Points earned by pillar: ${pillars.map((p) => `${p.name} ${p.points.toFixed(1)}`).join(", ")}; ${notEarned.toFixed(1)} not yet earned`}>
        {pillars.map((p, i) => (
          <Tooltip key={p.key} content={`${p.name}: ${p.points.toFixed(1)} of ${p.maxPoints} points`}>
            <span
              tabIndex={0}
              aria-label={`${p.name}: ${p.points.toFixed(1)} of ${p.maxPoints} points`}
              className="h-full origin-left animate-grow-x bg-focus first:rounded-l-xs outline-offset-2 hover:brightness-110"
              style={{ width: `${p.points}%`, animationDelay: `${i * 40}ms` }}
            />
          </Tooltip>
        ))}
        {notEarned > 0 ? (
          <Tooltip content={`Not yet earned: ${notEarned.toFixed(1)} points`}>
            <span tabIndex={0} aria-label={`Not yet earned: ${notEarned.toFixed(1)} points`} className="h-full rounded-r-xs bg-surface-3 outline-offset-2" style={{ width: `${notEarned}%` }} />
          </Tooltip>
        ) : null}
      </div>
      <dl className="grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
        {pillars.map((p) => (
          <div key={p.key} className="flex items-baseline justify-between gap-2 text-xs">
            <dt className="truncate text-ink-2">{p.name}</dt>
            <dd className="shrink-0 font-mono tabular text-ink">
              {p.points.toFixed(1)}
              <span className="text-ink-3"> / {p.maxPoints}</span>
            </dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <dt className="text-ink-3">Not yet earned</dt>
          <dd className="font-mono tabular text-ink-3">{notEarned.toFixed(1)}</dd>
        </div>
      </dl>
    </div>
  );
}

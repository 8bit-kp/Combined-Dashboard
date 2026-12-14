import { cn } from "@/lib/cn";

export type RiskLevel = "low" | "medium" | "high";

export interface RiskMatrixProps {
  /** counts[likelihood][impact], each index 0 = Low … 2 = High. */
  counts: readonly (readonly number[])[];
  label: string;
  className?: string;
}

const LEVELS = ["Low", "Medium", "High"] as const;

/** Severity of a cell from likelihood + impact (0–4): 0–1 low · 2 medium · 3–4 high. */
export function riskLevel(likelihood: number, impact: number): RiskLevel {
  const s = likelihood + impact;
  return s >= 3 ? "high" : s === 2 ? "medium" : "low";
}

const cellTone: Record<RiskLevel, string> = {
  low: "bg-surface-2 text-ink-2",
  medium: "bg-warning-soft text-warning-text",
  high: "bg-critical-soft text-critical-text",
};

/** 3×3 likelihood × impact matrix, rendered as a real table so it reads correctly with assistive tech. */
export function RiskMatrix({ counts, label, className }: RiskMatrixProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <table className="w-full table-fixed border-separate border-spacing-1">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            <td className="w-24" />
            <th scope="colgroup" colSpan={3} className="pb-1 text-center font-mono text-micro font-normal uppercase tracking-label text-ink-2">
              Impact →
            </th>
          </tr>
          <tr>
            <th scope="col" className="w-24 text-left align-bottom font-mono text-micro font-normal uppercase tracking-label text-ink-2">
              Likelihood ↓
            </th>
            {LEVELS.map((l) => (
              <th key={l} scope="col" className="pb-1 text-center font-mono text-micro font-normal uppercase tracking-label text-ink-3">
                {l}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[2, 1, 0].map((li) => (
            <tr key={li}>
              <th scope="row" className="pr-2 text-left font-mono text-micro font-normal uppercase tracking-label text-ink-3">
                {LEVELS[li]}
              </th>
              {[0, 1, 2].map((ii) => {
                const n = counts[li]?.[ii] ?? 0;
                const level = riskLevel(li, ii);
                return (
                  <td
                    key={ii}
                    className={cn("h-16 rounded-md text-center font-mono text-xl font-medium tabular", n === 0 ? "border border-dashed border-line bg-transparent text-ink-3" : cellTone[level])}
                    aria-label={`${n} ${level} risk${n === 1 ? "" : "s"}: likelihood ${LEVELS[li]}, impact ${LEVELS[ii]}`}
                  >
                    {n === 0 ? "–" : n}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-2">
        {(["high", "medium", "low"] as const).map((l) => (
          <li key={l} className="flex items-center gap-2">
            <span aria-hidden className={cn("size-2.5 rounded-[3px]", cellTone[l])} />
            {l[0]?.toUpperCase()}
            {l.slice(1)} severity
          </li>
        ))}
      </ul>
    </div>
  );
}

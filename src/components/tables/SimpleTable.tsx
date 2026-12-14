import { cn } from "@/lib/cn";

export interface SimpleColumn {
  key: string;
  header: string;
  align?: "left" | "right";
  /** Render values in mono (numbers, IDs). Default: right-aligned columns are mono. */
  mono?: boolean;
}

export type SimpleRow = Record<string, string | number>;

export interface SimpleTableProps {
  columns: readonly SimpleColumn[];
  rows: readonly SimpleRow[];
  caption: string;
  className?: string;
}

/** Static, serialisable table — used for chart "table view" and small reference lists. Server-renderable. */
export function SimpleTable({ columns, rows, caption, className }: SimpleTableProps) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line">
            {columns.map((c) => (
              <th
                key={c.key}
                scope="col"
                className={cn(
                  "whitespace-nowrap px-2 py-2 font-mono text-micro font-normal uppercase tracking-label text-ink-3 first:pl-0 last:pr-0",
                  c.align === "right" ? "text-right" : "text-left",
                )}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r, i) => (
            <tr key={i}>
              {columns.map((c, ci) => {
                const mono = c.mono ?? c.align === "right";
                const Cell = ci === 0 ? "th" : "td";
                return (
                  <Cell
                    key={c.key}
                    {...(ci === 0 ? { scope: "row" as const } : {})}
                    className={cn(
                      "px-2 py-2 font-normal first:pl-0 last:pr-0",
                      c.align === "right" ? "text-right" : "text-left",
                      mono ? "font-mono tabular text-ink" : ci === 0 ? "text-ink" : "text-ink-2",
                    )}
                  >
                    {r[c.key] ?? "—"}
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

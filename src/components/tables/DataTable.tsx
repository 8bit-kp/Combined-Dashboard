"use client";

import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Pagination } from "./Pagination";

export type SortDirection = "asc" | "desc";

export interface Column<T> {
  id: string;
  header: string;
  /** Cell content. */
  cell: (row: T) => ReactNode;
  /** Provide to make the column sortable. */
  sortValue?: (row: T) => string | number;
  align?: "left" | "right";
  /** Hide on narrow screens (still in the DOM for wider ones). */
  hideBelow?: "sm" | "md" | "lg";
  /** Fixed column width, e.g. "8rem". */
  width?: string;
}

export interface DataTableProps<T> {
  rows: readonly T[];
  columns: readonly Column<T>[];
  getRowId: (row: T) => string;
  /** Visually hidden table caption (required for screen readers). */
  caption: string;
  initialSort?: { id: string; direction: SortDirection };
  /** Paginate when rows exceed this. */
  pageSize?: number;
  /** Noun used in the pagination count. */
  noun?: string;
  /** Shown when there are no rows. */
  empty?: ReactNode;
  /** Mark rows needing attention (left rail). */
  rowTone?: (row: T) => "critical" | "warning" | undefined;
  className?: string;
}

const hide = { sm: "hidden sm:table-cell", md: "hidden md:table-cell", lg: "hidden lg:table-cell" } as const;

/**
 * Sortable, optionally paginated table. Client component: define columns inside a feature client component
 * (cell renderers are functions) and pass serialisable rows from the server.
 */
export function DataTable<T>({
  rows,
  columns,
  getRowId,
  caption,
  initialSort,
  pageSize,
  noun,
  empty,
  rowTone,
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = useState(initialSort);
  const [page, setPage] = useState(0);

  const sorted = useMemo(() => {
    const col = sort ? columns.find((c) => c.id === sort.id) : undefined;
    if (!col?.sortValue || !sort) return rows;
    const get = col.sortValue;
    const dir = sort.direction === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = get(a);
      const y = get(b);
      return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))) * dir;
    });
  }, [rows, columns, sort]);

  // Keep the page in range when filters shrink the rows (e.g. on page 2, a filter leaves 2 rows).
  const pageCount = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const current = Math.min(page, pageCount - 1);
  const paged = pageSize ? sorted.slice(current * pageSize, (current + 1) * pageSize) : sorted;

  function toggleSort(id: string) {
    setPage(0);
    setSort((s) => (s?.id === id ? { id, direction: s.direction === "asc" ? "desc" : "asc" } : { id, direction: "desc" }));
  }

  if (rows.length === 0 && empty) return <>{empty}</>;

  return (
    <div className={cn("space-y-3", className)}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-line">
              {columns.map((c) => {
                const active = sort?.id === c.id;
                const ariaSort = active ? (sort.direction === "asc" ? "ascending" : "descending") : undefined;
                return (
                  <th
                    key={c.id}
                    scope="col"
                    aria-sort={c.sortValue ? (ariaSort ?? "none") : undefined}
                    style={c.width ? { width: c.width } : undefined}
                    className={cn(
                      "whitespace-nowrap px-3 py-2.5 font-mono text-micro font-normal uppercase tracking-label text-ink-3 first:pl-0 last:pr-0",
                      c.align === "right" ? "text-right" : "text-left",
                      c.hideBelow && hide[c.hideBelow],
                    )}
                  >
                    {c.sortValue ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(c.id)}
                        className={cn(
                          "-mx-1 inline-flex items-center gap-1 rounded-sm px-1 uppercase hover:text-ink",
                          active && "text-ink",
                          c.align === "right" && "flex-row-reverse",
                        )}
                      >
                        {c.header}
                        {active ? (
                          sort.direction === "asc" ? (
                            <ArrowUp aria-hidden className="size-3" />
                          ) : (
                            <ArrowDown aria-hidden className="size-3" />
                          )
                        ) : (
                          <ChevronsUpDown aria-hidden className="size-3 opacity-50" />
                        )}
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {paged.map((row) => {
              const tone = rowTone?.(row);
              return (
                <tr key={getRowId(row)} className="transition-colors hover:bg-surface-2/60">
                  {columns.map((c, ci) => (
                    <td
                      key={c.id}
                      className={cn(
                        "relative px-3 py-3 align-middle text-ink-2 first:pl-0 last:pr-0",
                        c.align === "right" ? "text-right" : "text-left",
                        c.hideBelow && hide[c.hideBelow],
                        ci === 0 && tone && "pl-3 first:pl-3",
                      )}
                    >
                      {ci === 0 && tone ? (
                        <span
                          aria-hidden
                          className={cn("absolute inset-y-2.5 left-0 w-0.5 rounded-full", tone === "critical" ? "bg-critical" : "bg-warning")}
                        />
                      ) : null}
                      {c.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {pageSize && rows.length > pageSize ? (
        <Pagination page={current} pageSize={pageSize} total={rows.length} onPageChange={setPage} {...(noun ? { noun } : {})} />
      ) : null}
    </div>
  );
}

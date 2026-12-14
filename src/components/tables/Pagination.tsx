"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";

export interface PaginationProps {
  /** 0-based page index. */
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  /** Noun for the count, e.g. "findings". */
  noun?: string;
  className?: string;
}

export function Pagination({ page, pageSize, total, onPageChange, noun = "rows", className }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : page * pageSize + 1;
  const to = Math.min(total, (page + 1) * pageSize);

  return (
    <nav aria-label="Pagination" className={cn("flex items-center justify-between gap-3 text-xs text-ink-3", className)}>
      <p aria-live="polite">
        <span className="font-mono tabular text-ink-2">
          {formatNumber(from)}–{formatNumber(to)}
        </span>{" "}
        of <span className="font-mono tabular text-ink-2">{formatNumber(total)}</span> {noun}
      </p>
      <div className="flex items-center gap-1">
        <PageButton label="Previous page" disabled={page === 0} onClick={() => onPageChange(page - 1)}>
          <ChevronLeft />
        </PageButton>
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Page ${i + 1}`}
            aria-current={i === page ? "page" : undefined}
            onClick={() => onPageChange(i)}
            className={cn(
              "hidden h-7 min-w-7 rounded-sm px-1.5 font-mono tabular transition-colors sm:inline-block",
              i === page ? "bg-surface-3 text-ink" : "text-ink-3 hover:bg-surface-2 hover:text-ink",
            )}
          >
            {i + 1}
          </button>
        ))}
        <PageButton label="Next page" disabled={page >= pages - 1} onClick={() => onPageChange(page + 1)}>
          <ChevronRight />
        </PageButton>
      </div>
    </nav>
  );
}

function PageButton({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-7 place-items-center rounded-sm text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4"
    >
      {children}
    </button>
  );
}

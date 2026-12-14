import { cn } from "@/lib/cn";

/**
 * Placeholder product mark (no official Consltek assets provided — D-06 / T1 open item).
 * Glyph: a solid accent block with a notched corner, read as a "console cursor".
 */
export function BrandMark({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 24 24" aria-hidden className="size-6 shrink-0">
        <path d="M4 3h16a1 1 0 0 1 1 1v10l-7 7H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" className="fill-accent" />
        <rect x="7" y="13" width="7" height="2.5" rx="0.5" className="fill-accent-fg" />
      </svg>
      {compact ? null : (
        <span className="flex flex-col leading-none">
          <span className="text-sm font-semibold tracking-tight text-ink">Consltek</span>
          <span className="mt-1 font-mono text-[10px] uppercase tracking-label text-ink-3">Security Scorecard</span>
        </span>
      )}
    </span>
  );
}

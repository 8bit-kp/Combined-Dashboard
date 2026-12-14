import { cn } from "@/lib/cn";

/** Logo glyph geometry (32×32 grid). Shared with src/app/icon.svg — keep in sync. */
export const LOGO_ARC = "M21.2 10.8a7.4 7.4 0 1 0 0 10.4";

/**
 * Consltek mark: an open "C" with a signal dot in its opening — the same target dot used on the score gauge.
 * Lime tile + graphite glyph in both themes.
 */
export function LogoGlyph({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 32 32" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} className={cn("shrink-0", className)}>
      {title ? <title>{title}</title> : null}
      <rect width="32" height="32" rx="8" className="fill-accent" />
      <path d={LOGO_ARC} fill="none" strokeWidth="3.4" strokeLinecap="round" className="stroke-accent-fg" />
      <circle cx="22.6" cy="16" r="2" className="fill-accent-fg" />
    </svg>
  );
}

export function BrandMark({ compact = false, className }: { compact?: boolean; className?: string }) {
  if (compact) return <LogoGlyph title="Consltek" className={cn("size-7", className)} />;
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoGlyph className="size-7" />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-ink">Consltek</span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-label text-ink-3">Security Scorecard</span>
      </span>
    </span>
  );
}

import { cn } from "@/lib/cn";
import type { MarkTone } from "@/types/chart";
import { markVar } from "./tones";

export interface LegendItem {
  label: string;
  tone: MarkTone;
  /** square = bars/areas · line = series line · dashed / dotted = reference lines. */
  shape?: "square" | "line" | "dashed" | "dotted";
}

/** Chart key. Required for ≥ 2 series; text stays in ink, the swatch carries identity. */
export function Legend({ items, className }: { items: readonly LegendItem[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-2", className)}>
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-2">
          <Swatch tone={it.tone} shape={it.shape ?? "square"} />
          {it.label}
        </li>
      ))}
    </ul>
  );
}

export function Swatch({ tone, shape = "square" }: { tone: MarkTone; shape?: LegendItem["shape"] }) {
  const color = markVar[tone];
  if (shape === "square") return <span aria-hidden className="size-2.5 shrink-0 rounded-[3px]" style={{ background: color }} />;
  if (shape === "line") return <span aria-hidden className="h-0.5 w-4 shrink-0 rounded-full" style={{ background: color }} />;
  return (
    <span
      aria-hidden
      className="w-4 shrink-0 border-t-2"
      style={{ borderColor: tone === "context" ? "var(--c-ink-2)" : color, borderStyle: shape === "dashed" ? "dashed" : "dotted" }}
    />
  );
}

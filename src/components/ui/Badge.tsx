import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "accent" | "outline";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  /** Monospace metadata style (sources, IDs, timestamps). */
  mono?: boolean;
}

const tones: Record<BadgeTone, string> = {
  neutral: "bg-surface-3 text-ink-2",
  accent: "bg-accent-soft text-accent-text",
  outline: "border border-line-strong text-ink-2",
};

/** Non-status label. For RAG meaning use StatusBadge. */
export function Badge({ tone = "neutral", mono = false, className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center gap-1 whitespace-nowrap rounded-sm px-1.5 text-xs",
        mono && "font-mono text-micro tracking-tight",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

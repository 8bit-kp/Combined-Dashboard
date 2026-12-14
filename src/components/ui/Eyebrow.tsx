import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Monospace uppercase micro-label used above headings and values. */
export function Eyebrow({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("font-mono text-micro uppercase tracking-label text-ink-3", className)}
      {...props}
    />
  );
}

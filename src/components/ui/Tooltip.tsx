"use client";

import { Tooltip as T } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  /** Wrap non-focusable children (e.g. SVG marks) so the tooltip is reachable. */
  className?: string;
}

/** Hover + focus tooltip. Children must be a single focusable element (or use asChild-compatible element). */
export function Tooltip({ content, children, side = "top", className }: TooltipProps) {
  return (
    <T.Provider delayDuration={150} skipDelayDuration={300}>
      <T.Root>
        <T.Trigger asChild>{children}</T.Trigger>
        <T.Portal>
          <T.Content
            side={side}
            sideOffset={6}
            collisionPadding={8}
            className={cn(
              "z-[var(--z-tooltip)] max-w-xs rounded-md bg-ink px-2.5 py-1.5 text-xs text-ink-inverse shadow-pop",
              "data-[state=delayed-open]:animate-fade-in",
              className,
            )}
          >
            {content}
            <T.Arrow className="fill-ink" width={10} height={5} />
          </T.Content>
        </T.Portal>
      </T.Root>
    </T.Provider>
  );
}

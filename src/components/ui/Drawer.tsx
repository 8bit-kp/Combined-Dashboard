"use client";

import { X } from "lucide-react";
import { Dialog as D } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface DrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: ReactNode;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: "md" | "lg" | "xl";
}

const widths = { md: "sm:max-w-md", lg: "sm:max-w-2xl", xl: "sm:max-w-4xl" } as const;

/** Right-hand sheet for "View all" lists and detail. Full-width on mobile. */
export function Drawer({ open, onOpenChange, trigger, title, description, children, footer, width = "lg" }: DrawerProps) {
  return (
    <D.Root {...(open !== undefined ? { open } : {})} {...(onOpenChange ? { onOpenChange } : {})}>
      {trigger ? <D.Trigger asChild>{trigger}</D.Trigger> : null}
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-[var(--z-overlay)] bg-[var(--scrim)] data-[state=open]:animate-fade-in" />
        <D.Content
          className={cn(
            "fixed inset-y-0 right-0 z-[var(--z-modal)] flex w-full flex-col border-l border-line bg-surface shadow-overlay",
            "data-[state=open]:animate-slide-in-right",
            widths[width],
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div className="space-y-1">
              <D.Title className="text-md font-semibold tracking-tight text-ink">{title}</D.Title>
              {description ? (
                <D.Description className="text-sm text-ink-2">{description}</D.Description>
              ) : (
                <D.Description className="sr-only">{title}</D.Description>
              )}
            </div>
            <D.Close
              aria-label="Close"
              className="grid size-8 place-items-center rounded-md text-ink-3 hover:bg-surface-2 hover:text-ink"
            >
              <X className="size-4" />
            </D.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
          {footer ? <div className="flex justify-end gap-2 border-t border-line px-5 py-3">{footer}</div> : null}
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

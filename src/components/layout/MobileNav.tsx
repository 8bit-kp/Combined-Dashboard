"use client";

import { Menu, X } from "lucide-react";
import { Dialog as D } from "radix-ui";
import { useState } from "react";
import type { NavGroup } from "@/types/navigation";
import { BrandMark } from "./BrandMark";
import { SidebarNav } from "./SidebarNav";

/** Navigation sheet for < lg. Closes on link choice, Esc or overlay click; focus is trapped while open. */
export function MobileNav({ groups }: { groups: readonly NavGroup[] }) {
  const [open, setOpen] = useState(false);
  return (
    <D.Root open={open} onOpenChange={setOpen}>
      <D.Trigger
        aria-label="Open navigation"
        className="grid size-9 place-items-center rounded-md text-ink-2 hover:bg-surface-2 hover:text-ink lg:hidden"
      >
        <Menu aria-hidden className="size-5" />
      </D.Trigger>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-[var(--z-overlay)] bg-[var(--scrim)] data-[state=open]:animate-fade-in lg:hidden" />
        <D.Content className="fixed inset-y-0 left-0 z-[var(--z-modal)] flex w-[min(18rem,85vw)] flex-col border-r border-line bg-page shadow-overlay data-[state=open]:animate-slide-in-left lg:hidden">
          <D.Title className="sr-only">Navigation</D.Title>
          <D.Description className="sr-only">Dashboard sections</D.Description>
          <div className="flex h-[var(--layout-topbar)] items-center justify-between px-4">
            <BrandMark />
            <D.Close aria-label="Close navigation" className="grid size-9 place-items-center rounded-md text-ink-3 hover:bg-surface-2 hover:text-ink">
              <X aria-hidden className="size-4" />
            </D.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
            <SidebarNav groups={groups} onNavigate={() => setOpen(false)} />
          </div>
          <p className="border-t border-line px-4 py-3 font-mono text-micro uppercase tracking-label text-ink-3">Sample data</p>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

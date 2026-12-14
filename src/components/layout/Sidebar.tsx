"use client";

import { PanelLeftClose, PanelLeftOpen, SwatchBook } from "lucide-react";
import Link from "next/link";
import { useHtmlAttribute } from "@/hooks/useHtmlAttribute";
import { cn } from "@/lib/cn";
import { SIDEBAR_STORAGE_KEY } from "@/lib/theme";
import type { NavGroup } from "@/types/navigation";
import { Tooltip } from "../ui/Tooltip";
import { BrandMark } from "./BrandMark";
import { SidebarNav } from "./SidebarNav";

export interface SidebarProps {
  groups: readonly NavGroup[];
}

function setCollapsed(next: boolean) {
  const root = document.documentElement;
  if (next) root.setAttribute("data-sidebar", "collapsed");
  else root.removeAttribute("data-sidebar");
  try {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? "collapsed" : "expanded");
  } catch {
    /* storage unavailable — preference lasts for this page view */
  }
}

/**
 * Desktop sidebar (≥ lg). Width is driven by <html data-sidebar> so the stored state applies before hydration.
 */
export function Sidebar({ groups }: SidebarProps) {
  const collapsed = useHtmlAttribute("data-sidebar") === "collapsed";
  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <aside
      aria-label="Sidebar"
      className={cn(
        "sticky top-0 z-[var(--z-sidebar)] hidden h-dvh shrink-0 flex-col border-r border-line bg-page lg:flex print:hidden",
        "w-[var(--layout-sidebar)] transition-[width] duration-[var(--duration-slow)] ease-out",
        "[[data-sidebar=collapsed]_&]:w-[var(--layout-sidebar-collapsed)]",
      )}
    >
      <div className={cn("flex h-[var(--layout-topbar)] shrink-0 items-center px-4", collapsed && "justify-center px-0")}>
        <Link href="/" aria-label="Consltek Security Scorecard — Executive overview" className="rounded-md">
          <BrandMark compact={collapsed} />
        </Link>
      </div>

      <div className={cn("min-h-0 flex-1 overflow-y-auto px-3 py-4", collapsed && "px-2")}>
        <SidebarNav groups={groups} collapsed={collapsed} />
      </div>

      <div className={cn("flex shrink-0 items-center gap-1 border-t border-line p-3", collapsed && "flex-col p-2")}>
        <Tooltip content="Design system" side={collapsed ? "right" : "top"}>
          <Link
            href="/design-system"
            aria-label="Design system"
            className="grid size-9 place-items-center rounded-md text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <SwatchBook aria-hidden className="size-4" />
          </Link>
        </Tooltip>
        {collapsed ? null : (
          <span className="mr-auto font-mono text-micro uppercase tracking-label text-ink-3">Sample data</span>
        )}
        <Tooltip content={collapsed ? "Expand sidebar" : "Collapse sidebar"} side={collapsed ? "right" : "top"}>
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-pressed={collapsed}
            className="grid size-9 place-items-center rounded-md text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <ToggleIcon aria-hidden className="size-4" />
          </button>
        </Tooltip>
      </div>
    </aside>
  );
}

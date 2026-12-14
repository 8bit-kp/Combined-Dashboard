"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useGlobalQuery } from "@/hooks/useGlobalQuery";
import { cn } from "@/lib/cn";
import { withQuery } from "@/lib/search-params";
import type { NavGroup, NavItem } from "@/types/navigation";
import { Tooltip } from "../ui/Tooltip";
import { navIcons } from "./navIcons";

export interface SidebarNavProps {
  groups: readonly NavGroup[];
  /** Icon-only rail (desktop collapsed). Labels stay in the DOM for screen readers. */
  collapsed?: boolean;
  /** Called after a link is chosen (closes the mobile sheet). */
  onNavigate?: () => void;
}

/** Sidebar navigation. Links carry ?customer & ?month; the fallback renders the same links without them. */
export function SidebarNav(props: SidebarNavProps) {
  return (
    <Suspense fallback={<NavList {...props} query="" />}>
      <NavListWithQuery {...props} />
    </Suspense>
  );
}

function NavListWithQuery(props: SidebarNavProps) {
  return <NavList {...props} query={useGlobalQuery()} />;
}

function NavList({ groups, collapsed = false, onNavigate, query }: SidebarNavProps & { query: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.id} className="flex flex-col gap-1">
          <p
            className={cn(
              "px-3 pb-1 font-mono text-micro uppercase tracking-label text-ink-3",
              collapsed && "sr-only",
            )}
          >
            {group.label}
          </p>
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => (
              <li key={item.id}>
                <NavRow item={item} pathname={pathname} query={query} collapsed={collapsed} onNavigate={onNavigate} />
                {item.children?.length && !collapsed ? (
                  <ul className="relative ml-[1.375rem] mt-0.5 flex flex-col gap-0.5 border-l border-line pl-2.5">
                    {item.children.map((child) => (
                      <li key={child.id}>
                        <NavRow item={child} pathname={pathname} query={query} child onNavigate={onNavigate} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function NavRow({
  item,
  pathname,
  query,
  child = false,
  collapsed = false,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  query: string;
  child?: boolean;
  collapsed?: boolean;
  onNavigate?: (() => void) | undefined;
}) {
  const active = pathname === item.href;
  // Parent shows a softer state while one of its children is open.
  const trail = !active && (item.children?.some((c) => c.href === pathname) ?? false);
  const Icon = item.icon ? navIcons[item.icon] : null;

  const link = (
    <Link
      href={withQuery(item.href, query)}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "group relative flex h-9 items-center gap-3 rounded-md px-3 text-sm transition-colors duration-[var(--duration-fast)]",
        child && "h-8 px-2.5",
        collapsed && "justify-center px-0",
        active
          ? "bg-surface-2 text-ink"
          : trail
            ? "text-ink hover:bg-surface-2"
            : "text-ink-2 hover:bg-surface-2 hover:text-ink",
      )}
    >
      {/* Active indicator: lime rail */}
      {active ? (
        <span aria-hidden className="absolute -left-3 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-accent" />
      ) : null}
      {Icon ? (
        <Icon aria-hidden className={cn("size-4 shrink-0", active ? "text-ink" : "text-ink-3 group-hover:text-ink-2")} />
      ) : null}
      <span className={cn("truncate", collapsed && "sr-only")}>{item.label}</span>
    </Link>
  );

  return collapsed ? (
    <Tooltip content={item.label} side="right">
      {link}
    </Tooltip>
  ) : (
    link
  );
}

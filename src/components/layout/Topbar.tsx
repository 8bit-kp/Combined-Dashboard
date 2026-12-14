import type { NavGroup } from "@/types/navigation";
import { Breadcrumbs } from "./Breadcrumbs";
import { ContextSwitchers, type CustomerOption } from "./ContextSwitchers";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";

export interface TopbarProps {
  groups: readonly NavGroup[];
  customers: readonly CustomerOption[];
  months: readonly string[];
}

/** Sticky top bar: menu (mobile) · breadcrumbs · customer + month · theme. Pickers move to a second row on small screens. */
export function Topbar({ groups, customers, months }: TopbarProps) {
  return (
    <header className="print:hidden sticky top-0 z-[var(--z-header)] border-b border-line bg-page/90 backdrop-blur-sm">
      <div className="flex h-[var(--layout-topbar)] items-center gap-3 px-4 lg:px-8">
        <MobileNav groups={groups} />
        <div className="min-w-0 flex-1">
          <Breadcrumbs groups={groups} />
        </div>
        <ContextSwitchers customers={customers} months={months} className="hidden md:flex" />
        <ThemeToggle />
      </div>
      <div className="border-t border-line px-4 py-2 md:hidden">
        <ContextSwitchers customers={customers} months={months} layout="stacked" />
      </div>
    </header>
  );
}

import type { ReactNode } from "react";
import type { NavGroup } from "@/types/navigation";
import type { CustomerOption } from "./ContextSwitchers";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export interface AppShellProps {
  groups: readonly NavGroup[];
  customers: readonly CustomerOption[];
  months: readonly string[];
  children: ReactNode;
}

/** Sidebar + top bar + scrolling content. Everything here is prerendered; pages stream their data. */
export function AppShell({ groups, customers, months, children }: AppShellProps) {
  return (
    <div className="flex min-h-dvh w-full overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[var(--z-toast)] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
      >
        Skip to content
      </a>
      <Sidebar groups={groups} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar groups={groups} customers={customers} months={months} />
        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[var(--layout-content-max)] flex-1 px-4 py-6 outline-none lg:px-8 lg:py-8 print:max-w-none print:p-0">
          {children}
        </main>
        <footer className="border-t border-line print:hidden">
          <div className="mx-auto flex max-w-[var(--layout-content-max)] flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-ink-3 lg:px-8">
            <span>Prepared by Consltek vCISO · Sample data for demonstration</span>
            <span className="font-mono">Phase 0 prototype</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

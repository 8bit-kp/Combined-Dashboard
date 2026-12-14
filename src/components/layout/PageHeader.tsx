import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface PageHeaderProps {
  title: string;
  description?: string;
  /** Reporting context line (customer · month), usually streamed inside <Suspense>. */
  context?: ReactNode;
  /** Page-level actions (one primary at most). */
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({ title, description, context, actions, className }: PageHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="min-w-0 space-y-2">
        {context ? <div className="min-h-4">{context}</div> : null}
        <h1 className="text-2xl font-semibold tracking-tighter text-ink">{title}</h1>
        {description ? <p className="max-w-2xl text-ink-2">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}

"use client";

import { BarChart3, Table2 } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "../ui/Eyebrow";

export interface ChartCardProps {
  /** Metric name (mono eyebrow). */
  eyebrow: string;
  /** Takeaway headline. */
  title: ReactNode;
  /** Right-aligned slot (status badge, link, filter). */
  action?: ReactNode;
  /** The visual. Server-rendered charts can be passed straight in. */
  chart: ReactNode;
  /** Same data as a table (accessibility + exact values). Enables the chart/table toggle. */
  table?: ReactNode;
  /** Always shown after the chart/table (alerts, sub-stats); not swapped by the view toggle. */
  after?: ReactNode;
  /** Below the body: notes, sources. */
  footer?: ReactNode;
  /** Element id (anchor for drill-down links). */
  id?: string;
  emphasis?: boolean;
  className?: string;
}

/** Card for a single chart, with a chart ↔ table view switch (dataviz rule: every chart has a table view). */
export function ChartCard({ eyebrow, title, action, chart, table, after, footer, emphasis = false, id, className }: ChartCardProps) {
  const [view, setView] = useState<"chart" | "table">("chart");
  const headingId = useId();
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "flex flex-col rounded-lg border border-line bg-surface p-5 shadow-card",
        emphasis && "border-line-strong bg-surface-2",
        className,
      )}
    >
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h3 id={headingId} className="text-md font-medium tracking-tight text-ink">
            {title}
          </h3>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {action}
          {table ? (
            <div role="group" aria-label="View" className="flex rounded-md border border-line p-0.5">
              <ViewButton active={view === "chart"} onClick={() => setView("chart")} label="Chart view" icon={<BarChart3 />} />
              <ViewButton active={view === "table"} onClick={() => setView("table")} label="Table view" icon={<Table2 />} />
            </div>
          ) : null}
        </div>
      </header>
      <div className="mt-5 min-w-0 flex-1">{view === "chart" || !table ? chart : <div className="animate-fade-in">{table}</div>}</div>
      {after ? <div className="mt-5 space-y-4">{after}</div> : null}
      {footer ? <div className="mt-4 border-t border-line pt-3 text-xs text-ink-3">{footer}</div> : null}
    </section>
  );
}

function ViewButton({ active, onClick, label, icon }: { active: boolean; onClick: () => void; label: string; icon: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "grid size-7 place-items-center rounded-sm transition-colors [&_svg]:size-3.5",
        active ? "bg-surface-3 text-ink" : "text-ink-3 hover:text-ink",
      )}
    >
      {icon}
    </button>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "../ui/Eyebrow";

export interface SectionHeaderProps {
  title: string;
  eyebrow?: string;
  description?: string;
  /** Filters or actions for the section (one row, right-aligned). */
  actions?: ReactNode;
  id?: string;
  className?: string;
}

/** Heading for a group of cards within a screen (h2). */
export function SectionHeader({ title, eyebrow, description, actions, id, className }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="min-w-0 space-y-1">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 id={id} className="text-lg font-medium tracking-tight text-ink">
          {title}
        </h2>
        {description ? <p className="max-w-2xl text-sm text-ink-2">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

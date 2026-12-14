import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: "section" | "article" | "div";
  /** Remove inner padding (e.g. edge-to-edge tables). */
  flush?: boolean;
  /** Emphasised surface for hero content. */
  emphasis?: boolean;
}

export function Card({ as: Tag = "section", flush = false, emphasis = false, className, ...props }: CardProps) {
  return (
    <Tag
      className={cn(
        "relative rounded-lg border border-line bg-surface shadow-card",
        emphasis && "border-line-strong bg-surface-2",
        !flush && "p-5",
        className,
      )}
      {...props}
    />
  );
}

export interface CardHeaderProps {
  eyebrow?: string;
  /** Editorial takeaway headline, e.g. "Finance needs targeted training". */
  title?: ReactNode;
  /** Right-aligned slot: link, button, filter. */
  action?: ReactNode;
  className?: string;
  /** Heading level for document outline. */
  level?: 2 | 3;
}

export function CardHeader({ eyebrow, title, action, className, level = 3 }: CardHeaderProps) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <header className={cn("flex items-start justify-between gap-4", className)}>
      <div className="min-w-0 space-y-1">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        {title ? <Heading className="text-md font-medium tracking-tight text-ink">{title}</Heading> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}

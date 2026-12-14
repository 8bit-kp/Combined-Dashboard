import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ContextLink } from "./ContextLink";

/** "Service details →" style link to another screen; keeps ?customer & ?month. */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <ContextLink
      href={href}
      className={cn(
        "group inline-flex items-center gap-1 rounded-xs text-sm text-ink-2 underline-offset-4 transition-colors hover:text-ink hover:underline",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
    </ContextLink>
  );
}

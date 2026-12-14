import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/cn";
import { ContextLink } from "./ContextLink";

/** "← Back to overview" header action on drill-down screens; keeps ?customer & ?month. */
export function BackLink({ href = "/", label = "Back to overview", className }: { href?: string; label?: string; className?: string }) {
  return (
    <ContextLink
      href={href}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-md border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-2 print:hidden",
        className,
      )}
    >
      <ArrowLeft aria-hidden className="size-4" />
      {label}
    </ContextLink>
  );
}

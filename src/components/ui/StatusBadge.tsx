import { cn } from "@/lib/cn";
import type { StatusTone } from "@/types/status";

export interface StatusBadgeProps {
  tone: StatusTone;
  /** Always required — status is never conveyed by colour alone. */
  label: string;
  size?: "sm" | "md";
  className?: string;
}

const tones: Record<StatusTone, { wrap: string; dot: string }> = {
  good: { wrap: "bg-good-soft text-good-text", dot: "bg-good" },
  warning: { wrap: "bg-warning-soft text-warning-text", dot: "bg-warning" },
  critical: { wrap: "bg-critical-soft text-critical-text", dot: "bg-critical" },
  info: { wrap: "bg-info-soft text-info-text", dot: "bg-info" },
  neutral: { wrap: "bg-surface-3 text-ink-2", dot: "bg-ink-3" },
};

export function StatusBadge({ tone, label, size = "md", className }: StatusBadgeProps) {
  const t = tones[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-medium",
        size === "sm" ? "h-5 px-2 text-micro" : "h-6 px-2.5 text-xs",
        t.wrap,
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", t.dot)} />
      {label}
    </span>
  );
}

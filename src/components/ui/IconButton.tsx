import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required: icon-only controls must have an accessible name. */
  "aria-label": string;
  icon: ReactNode;
  variant?: "outline" | "ghost";
  size?: "sm" | "md";
}

export function IconButton({ icon, variant = "ghost", size = "md", className, type, ...props }: IconButtonProps) {
  return (
    <button
      type={type ?? "button"}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md text-ink-2 transition-colors duration-[var(--duration-fast)]",
        "hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-50",
        variant === "outline" && "border border-line-strong",
        size === "sm" ? "size-7 [&_svg]:size-3.5" : "size-9 [&_svg]:size-4",
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}

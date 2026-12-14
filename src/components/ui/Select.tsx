"use client";

import { Check, ChevronDown } from "lucide-react";
import { Select as S } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

export interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options: readonly SelectOption[];
  /** Accessible name (visually hidden unless `showLabel`). */
  label: string;
  showLabel?: boolean;
  icon?: ReactNode;
  size?: "sm" | "md";
  align?: "start" | "end";
  /** Stretch to the container width and truncate long values. */
  fullWidth?: boolean;
  className?: string;
}

/** Single-value dropdown (filters, period, customer). Built on Radix Select for keyboard + ARIA. */
export function Select({
  value,
  onValueChange,
  options,
  label,
  showLabel = false,
  icon,
  size = "md",
  align = "start",
  fullWidth = false,
  className,
}: SelectProps) {
  return (
    <div className={cn("inline-flex min-w-0 items-center gap-2", fullWidth && "flex w-full", className)}>
      {showLabel ? <span className="text-sm text-ink-2">{label}</span> : null}
      <S.Root value={value} onValueChange={onValueChange}>
        <S.Trigger
          aria-label={label}
          className={cn(
            "inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface text-ink",
            "transition-colors duration-[var(--duration-fast)] hover:bg-surface-2 data-[state=open]:bg-surface-2",
            "min-w-0 [&_svg]:size-4 [&_svg]:shrink-0",
            fullWidth && "w-full justify-between",
            size === "sm" ? "h-8 px-2.5 text-sm" : "h-9 px-3 text-sm",
          )}
        >
          {icon ? <span className="text-ink-3">{icon}</span> : null}
          <span className="min-w-0 flex-1 truncate text-left">
            <S.Value />
          </span>
          <S.Icon className="text-ink-3">
            <ChevronDown />
          </S.Icon>
        </S.Trigger>
        <S.Portal>
          <S.Content
            position="popper"
            align={align}
            sideOffset={6}
            className={cn(
              "z-[var(--z-dropdown)] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg bg-surface p-1 shadow-pop",
              "data-[state=open]:animate-pop-in",
            )}
          >
            <S.Viewport>
              {options.map((o) => (
                <S.Item
                  key={o.value}
                  value={o.value}
                  className={cn(
                    "relative flex cursor-pointer select-none items-start gap-2 rounded-md py-2 pl-8 pr-3 text-sm text-ink outline-none",
                    "data-[highlighted]:bg-surface-3 data-[disabled]:opacity-50",
                  )}
                >
                  <S.ItemIndicator className="absolute left-2.5 top-2.5 text-accent-text">
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </S.ItemIndicator>
                  <div className="flex flex-col">
                    <S.ItemText>{o.label}</S.ItemText>
                    {o.description ? <span className="text-xs text-ink-3">{o.description}</span> : null}
                  </div>
                </S.Item>
              ))}
            </S.Viewport>
          </S.Content>
        </S.Portal>
      </S.Root>
    </div>
  );
}

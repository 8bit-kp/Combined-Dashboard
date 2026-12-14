"use client";

import { useSearchParams } from "next/navigation";
import { ToggleGroup } from "radix-ui";
import { Suspense, type ReactNode } from "react";
import { useSetSearchParam } from "@/hooks/useSetSearchParam";
import { cn } from "@/lib/cn";
import { Select, type SelectOption } from "./Select";
import { Skeleton } from "./Skeleton";

interface UrlFilterBase {
  /** Query parameter name, e.g. "device". Page-scoped: not carried to other pages. */
  param: string;
  options: readonly SelectOption[];
  /** Value used when the param is absent; choosing it removes the param (clean URLs). */
  defaultValue: string;
  label: string;
  className?: string;
}

function useUrlValue(param: string, options: readonly SelectOption[], defaultValue: string) {
  const raw = useSearchParams().get(param);
  const value = options.some((o) => o.value === raw) ? (raw as string) : defaultValue;
  const [set, pending] = useSetSearchParam(param);
  const onChange = (v: string) => set(v === defaultValue ? null : v);
  return { value, onChange, pending };
}

/** Dropdown filter stored in the URL. The server page reads the same param to filter data. */
export function UrlSelect(props: UrlFilterBase & { showLabel?: boolean; icon?: ReactNode }) {
  return (
    <Suspense fallback={<Skeleton className={cn("h-8 w-44 rounded-md", props.className)} />}>
      <UrlSelectInner {...props} />
    </Suspense>
  );
}

function UrlSelectInner({ param, options, defaultValue, label, showLabel = true, icon, className }: UrlFilterBase & { showLabel?: boolean; icon?: ReactNode }) {
  const { value, onChange, pending } = useUrlValue(param, options, defaultValue);
  return (
    <Select
      label={label}
      showLabel={showLabel}
      size="sm"
      value={value}
      onValueChange={onChange}
      options={options}
      {...(icon ? { icon } : {})}
      className={cn(pending && "opacity-70", className)}
    />
  );
}

/** Segmented single-choice filter (ranges, views) stored in the URL. Arrow keys move between options. */
export function UrlSegmented(props: UrlFilterBase) {
  return (
    <Suspense fallback={<Skeleton className={cn("h-8 w-56 rounded-md", props.className)} />}>
      <UrlSegmentedInner {...props} />
    </Suspense>
  );
}

function UrlSegmentedInner({ param, options, defaultValue, label, className }: UrlFilterBase) {
  const { value, onChange, pending } = useUrlValue(param, options, defaultValue);
  return (
    <ToggleGroup.Root
      type="single"
      value={value}
      onValueChange={(v) => {
        if (v) onChange(v);
      }}
      aria-label={label}
      className={cn("inline-flex items-center gap-0.5 rounded-md border border-line bg-surface-2 p-0.5", pending && "opacity-70", className)}
    >
      {options.map((o) => (
        <ToggleGroup.Item
          key={o.value}
          value={o.value}
          className={cn(
            "h-7 rounded-sm px-2.5 text-sm text-ink-2 transition-colors hover:text-ink",
            "data-[state=on]:bg-surface-3 data-[state=on]:text-ink",
          )}
        >
          {o.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}

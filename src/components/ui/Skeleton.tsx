import { cn } from "@/lib/cn";

export interface SkeletonProps {
  className?: string;
}

/** Shimmering placeholder. Decorative — the loading region should carry aria-busy. */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "block rounded-sm bg-[linear-gradient(90deg,var(--c-surface-2)_0%,var(--c-surface-3)_50%,var(--c-surface-2)_100%)] bg-[length:200%_100%] animate-shimmer",
        className,
      )}
    />
  );
}

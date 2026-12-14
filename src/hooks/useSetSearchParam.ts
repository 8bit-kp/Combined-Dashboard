"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

/**
 * Update one query param in place (replace, no scroll). Returns [set, isPending] so callers can
 * show that new data is streaming. Must be used inside <Suspense> (reads useSearchParams).
 */
export function useSetSearchParam(key: string): [(value: string | null) => void, boolean] {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const set = useCallback(
    (value: string | null) => {
      const next = new URLSearchParams(searchParams.toString());
      if (value === null) next.delete(key);
      else next.set(key, value);
      const qs = next.toString();
      startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
    },
    [key, pathname, router, searchParams],
  );

  return [set, isPending];
}

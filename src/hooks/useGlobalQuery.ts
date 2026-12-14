"use client";

import { useSearchParams } from "next/navigation";
import { globalQuery } from "@/lib/search-params";

/** "?customer=…&month=…" from the current URL. Callers must sit inside <Suspense> (cacheComponents). */
export function useGlobalQuery(): string {
  return globalQuery(useSearchParams());
}

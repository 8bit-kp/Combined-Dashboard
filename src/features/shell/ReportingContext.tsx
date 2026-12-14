import { Skeleton } from "@/components/ui/Skeleton";
import { getDashboardContext } from "@/lib/data/context";
import { formatMonthLong } from "@/lib/format";
import type { RawSearchParams } from "@/lib/search-params";

/** "Corvane Health Partners · November 2026 · Sample data" — resolved from the URL on the server. */
export async function ReportingContext({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const { customer, month } = await getDashboardContext(await searchParams);
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-micro uppercase tracking-label text-ink-3">
      <span className="text-ink-2">{customer.name}</span>
      <span aria-hidden>·</span>
      <span>{formatMonthLong(month)}</span>
      <span aria-hidden>·</span>
      <span>Sample data</span>
    </p>
  );
}

export function ReportingContextSkeleton() {
  return <Skeleton className="h-4 w-72" />;
}

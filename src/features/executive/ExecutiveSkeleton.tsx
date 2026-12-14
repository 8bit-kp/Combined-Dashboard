import { Skeleton } from "@/components/ui/Skeleton";

/** Loading layout that mirrors S01, so the page doesn't jump when data arrives. */
export function ExecutiveSkeleton() {
  return (
    <div className="space-y-10" aria-busy="true" aria-label="Loading executive overview">
      <div className="grid gap-5 lg:grid-cols-12">
        <Skeleton className="h-[34rem] rounded-lg lg:col-span-5" />
        <Skeleton className="h-[34rem] rounded-lg lg:col-span-7" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-24 rounded-lg" />
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-64 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

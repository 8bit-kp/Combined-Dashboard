import { Skeleton } from "@/components/ui/Skeleton";

/** Loading layout that mirrors S06. */
export function DetectionSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading detection and response">
      <Skeleton className="h-32 rounded-lg" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-48 rounded-lg" />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-12">
        <Skeleton className="h-[26rem] rounded-lg xl:col-span-4" />
        <Skeleton className="h-[26rem] rounded-lg xl:col-span-8" />
      </div>
    </div>
  );
}

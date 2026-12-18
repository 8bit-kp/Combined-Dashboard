import { Skeleton } from "@/components/ui/Skeleton";

/** Loading layout that mirrors S04. */
export function PatchSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading patch compliance">
      <Skeleton className="h-28 rounded-lg" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-44 rounded-lg" />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-12">
        <Skeleton className="h-[28rem] rounded-lg xl:col-span-7" />
        <Skeleton className="h-[28rem] rounded-lg xl:col-span-5" />
      </div>
    </div>
  );
}

import { Skeleton } from "@/components/ui/Skeleton";

/** Loading layout that mirrors S07. */
export function ServicesSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading managed services">
      <Skeleton className="h-28 rounded-lg" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-48 rounded-lg" />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-12">
        <Skeleton className="h-[24rem] rounded-lg xl:col-span-5" />
        <Skeleton className="h-[24rem] rounded-lg xl:col-span-7" />
      </div>
    </div>
  );
}

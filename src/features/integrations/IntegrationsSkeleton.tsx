import { Skeleton } from "@/components/ui/Skeleton";

/** Loading layout that mirrors S09. */
export function IntegrationsSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading integrations">
      <Skeleton className="h-80 rounded-lg" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-36 rounded-lg" />
        ))}
      </div>
      <Skeleton className="h-[28rem] rounded-lg" />
    </div>
  );
}

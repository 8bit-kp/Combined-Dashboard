import { Skeleton } from "@/components/ui/Skeleton";

/** Loading layout that mirrors S03. */
export function ProtectionSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading protection controls">
      <Skeleton className="h-32 rounded-lg" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-48 rounded-lg" />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <Skeleton className="h-[30rem] rounded-lg" />
        <Skeleton className="h-[30rem] rounded-lg" />
      </div>
    </div>
  );
}

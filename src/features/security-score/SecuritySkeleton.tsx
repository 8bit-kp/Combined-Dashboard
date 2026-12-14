import { Skeleton } from "@/components/ui/Skeleton";

export function SecuritySkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading security score">
      <div className="grid gap-5 xl:grid-cols-12">
        <Skeleton className="h-96 rounded-lg xl:col-span-7" />
        <Skeleton className="h-96 rounded-lg xl:col-span-5" />
      </div>
      <Skeleton className="h-80 rounded-lg" />
    </div>
  );
}

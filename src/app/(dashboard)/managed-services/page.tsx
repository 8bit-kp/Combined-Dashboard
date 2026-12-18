import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink } from "@/components/ui/BackLink";
import { Skeleton } from "@/components/ui/Skeleton";
import { ManagedServices } from "@/features/managed-services/ManagedServices";
import { ServicesSkeleton } from "@/features/managed-services/ServicesSkeleton";
import { RangeFilter } from "@/features/shell/RangeFilter";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Managed services" };

export default function ManagedServicesPage({ searchParams }: PageProps<"/managed-services">) {
  return (
    <ScreenScaffold
      path="/managed-services"
      searchParams={searchParams}
      actions={
        <>
          <Suspense fallback={<Skeleton className="h-8 w-40 rounded-md" />}>
            <RangeFilter />
          </Suspense>
          <BackLink />
        </>
      }
    >
      <Suspense fallback={<ServicesSkeleton />}>
        <ManagedServices searchParams={searchParams} />
      </Suspense>
    </ScreenScaffold>
  );
}

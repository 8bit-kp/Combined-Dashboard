import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink } from "@/components/ui/BackLink";
import { Skeleton } from "@/components/ui/Skeleton";
import { HumanFilters } from "@/features/human-layer/HumanFilters";
import { HumanLayer } from "@/features/human-layer/HumanLayer";
import { HumanSkeleton } from "@/features/human-layer/HumanSkeleton";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Human layer" };

export default function HumanLayerPage({ searchParams }: PageProps<"/human-layer">) {
  return (
    <ScreenScaffold
      path="/human-layer"
      searchParams={searchParams}
      actions={
        <>
          <Suspense fallback={<Skeleton className="h-8 w-80 rounded-md" />}>
            <HumanFilters searchParams={searchParams} />
          </Suspense>
          <BackLink />
        </>
      }
    >
      <Suspense fallback={<HumanSkeleton />}>
        <HumanLayer searchParams={searchParams} />
      </Suspense>
    </ScreenScaffold>
  );
}

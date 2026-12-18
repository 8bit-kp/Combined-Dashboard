import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink } from "@/components/ui/BackLink";
import { Skeleton } from "@/components/ui/Skeleton";
import { DetectionResponse } from "@/features/detection/DetectionResponse";
import { DetectionSkeleton } from "@/features/detection/DetectionSkeleton";
import { RangeFilter } from "@/features/shell/RangeFilter";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Detection & response" };

export default function DetectionResponsePage({ searchParams }: PageProps<"/detection-response">) {
  return (
    <ScreenScaffold
      path="/detection-response"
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
      <Suspense fallback={<DetectionSkeleton />}>
        <DetectionResponse searchParams={searchParams} />
      </Suspense>
    </ScreenScaffold>
  );
}

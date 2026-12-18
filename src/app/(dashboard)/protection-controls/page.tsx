import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink } from "@/components/ui/BackLink";
import { Skeleton } from "@/components/ui/Skeleton";
import { ProtectionControls } from "@/features/protection/ProtectionControls";
import { ProtectionFilters } from "@/features/protection/ProtectionFilters";
import { ProtectionSkeleton } from "@/features/protection/ProtectionSkeleton";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Protection controls" };

export default function ProtectionControlsPage({ searchParams }: PageProps<"/protection-controls">) {
  return (
    <ScreenScaffold
      path="/protection-controls"
      searchParams={searchParams}
      actions={
        <>
          <Suspense fallback={<Skeleton className="h-8 w-80 rounded-md" />}>
            <ProtectionFilters searchParams={searchParams} />
          </Suspense>
          <BackLink />
        </>
      }
    >
      <Suspense fallback={<ProtectionSkeleton />}>
        <ProtectionControls searchParams={searchParams} />
      </Suspense>
    </ScreenScaffold>
  );
}

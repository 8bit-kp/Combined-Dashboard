import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink } from "@/components/ui/BackLink";
import { Skeleton } from "@/components/ui/Skeleton";
import { PatchCompliance } from "@/features/patch-compliance/PatchCompliance";
import { PatchSkeleton } from "@/features/patch-compliance/PatchSkeleton";
import { ProtectionFilters } from "@/features/protection/ProtectionFilters";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Patch compliance" };

export default function PatchCompliancePage({ searchParams }: PageProps<"/protection-controls/patch-compliance">) {
  return (
    <ScreenScaffold
      path="/protection-controls/patch-compliance"
      searchParams={searchParams}
      actions={
        <>
          <Suspense fallback={<Skeleton className="h-8 w-80 rounded-md" />}>
            <ProtectionFilters searchParams={searchParams} includeSoftware />
          </Suspense>
          <BackLink />
        </>
      }
    >
      <Suspense fallback={<PatchSkeleton />}>
        <PatchCompliance searchParams={searchParams} />
      </Suspense>
    </ScreenScaffold>
  );
}

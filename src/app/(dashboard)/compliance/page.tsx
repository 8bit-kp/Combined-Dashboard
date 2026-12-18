import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink } from "@/components/ui/BackLink";
import { Skeleton } from "@/components/ui/Skeleton";
import { Compliance } from "@/features/compliance/Compliance";
import { ComplianceSkeleton } from "@/features/compliance/ComplianceSkeleton";
import { FrameworkFilter } from "@/features/compliance/FrameworkFilter";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Compliance" };

export default function CompliancePage({ searchParams }: PageProps<"/compliance">) {
  return (
    <ScreenScaffold
      path="/compliance"
      searchParams={searchParams}
      actions={
        <>
          <Suspense fallback={<Skeleton className="h-8 w-44 rounded-md" />}>
            <FrameworkFilter />
          </Suspense>
          <BackLink />
        </>
      }
    >
      <Suspense fallback={<ComplianceSkeleton />}>
        <Compliance searchParams={searchParams} />
      </Suspense>
    </ScreenScaffold>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { ExecutiveOverview } from "@/features/executive/ExecutiveOverview";
import { ExecutiveSkeleton } from "@/features/executive/ExecutiveSkeleton";
import { ExportReportButton } from "@/features/executive/ExportReportButton";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Executive overview" };

export default function ExecutiveOverviewPage({ searchParams }: PageProps<"/">) {
  return (
    <ScreenScaffold path="/" searchParams={searchParams} actions={<ExportReportButton />}>
      <Suspense fallback={<ExecutiveSkeleton />}>
        <ExecutiveOverview searchParams={searchParams} />
      </Suspense>
    </ScreenScaffold>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink } from "@/components/ui/BackLink";
import { Skeleton } from "@/components/ui/Skeleton";
import { Integrations } from "@/features/integrations/Integrations";
import { IntegrationsSkeleton } from "@/features/integrations/IntegrationsSkeleton";
import { SourceStatusFilter } from "@/features/integrations/SourceStatusFilter";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Integrations" };

export default function IntegrationsPage({ searchParams }: PageProps<"/integrations">) {
  return (
    <ScreenScaffold
      path="/integrations"
      searchParams={searchParams}
      actions={
        <>
          <Suspense fallback={<Skeleton className="h-8 w-44 rounded-md" />}>
            <SourceStatusFilter />
          </Suspense>
          <BackLink />
        </>
      }
    >
      <Suspense fallback={<IntegrationsSkeleton />}>
        <Integrations searchParams={searchParams} />
      </Suspense>
    </ScreenScaffold>
  );
}

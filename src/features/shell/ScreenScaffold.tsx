import { Hammer } from "lucide-react";
import { Suspense, type ReactNode } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { getNavItem } from "@/lib/data/navigation";
import type { RawSearchParams } from "@/lib/search-params";
import { ReportingContext, ReportingContextSkeleton } from "./ReportingContext";

export interface ScreenScaffoldProps {
  /** Route path; title and description come from the navigation config. */
  path: string;
  searchParams: Promise<RawSearchParams>;
  actions?: ReactNode;
  /** Screen body. Omit to show the "built in Task 6" placeholder. */
  children?: ReactNode;
}

/** Common frame for every dashboard screen: header with streamed reporting context, then the body. */
export function ScreenScaffold({ path, searchParams, actions, children }: ScreenScaffoldProps) {
  const { item } = getNavItem(path);
  return (
    <div className="space-y-8">
      <PageHeader
        title={item.label}
        description={item.description}
        actions={actions}
        context={
          <Suspense fallback={<ReportingContextSkeleton />}>
            <ReportingContext searchParams={searchParams} />
          </Suspense>
        }
      />
      {children ?? (
        <EmptyState
          icon={<Hammer />}
          title={`${item.screen} · ${item.label} is built in Task 6`}
          description="The shell, navigation and customer/month context are live. This screen's widgets follow the reference inventory."
          className="py-16"
        />
      )}
    </div>
  );
}

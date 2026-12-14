import type { Metadata } from "next";
import { Suspense } from "react";
import { BackLink } from "@/components/ui/BackLink";
import { SecurityScore } from "@/features/security-score/SecurityScore";
import { SecuritySkeleton } from "@/features/security-score/SecuritySkeleton";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Security score" };

export default function SecurityScorePage({ searchParams }: PageProps<"/security-score">) {
  return (
    <ScreenScaffold path="/security-score" searchParams={searchParams} actions={<BackLink />}>
      <Suspense fallback={<SecuritySkeleton />}>
        <SecurityScore searchParams={searchParams} />
      </Suspense>
    </ScreenScaffold>
  );
}

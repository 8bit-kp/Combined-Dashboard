import type { Metadata } from "next";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Patch compliance" };

export default function PatchCompliancePage({ searchParams }: PageProps<"/protection-controls/patch-compliance">) {
  return <ScreenScaffold path="/protection-controls/patch-compliance" searchParams={searchParams} />;
}

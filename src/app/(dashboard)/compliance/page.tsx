import type { Metadata } from "next";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Compliance" };

export default function CompliancePage({ searchParams }: PageProps<"/compliance">) {
  return <ScreenScaffold path="/compliance" searchParams={searchParams} />;
}

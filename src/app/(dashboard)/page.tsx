import type { Metadata } from "next";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Executive overview" };

export default function ExecutiveOverviewPage({ searchParams }: PageProps<"/">) {
  return <ScreenScaffold path="/" searchParams={searchParams} />;
}

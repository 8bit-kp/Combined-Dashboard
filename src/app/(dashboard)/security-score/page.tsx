import type { Metadata } from "next";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Security score" };

export default function SecurityScorePage({ searchParams }: PageProps<"/security-score">) {
  return <ScreenScaffold path="/security-score" searchParams={searchParams} />;
}

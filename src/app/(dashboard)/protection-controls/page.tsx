import type { Metadata } from "next";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Protection controls" };

export default function ProtectionControlsPage({ searchParams }: PageProps<"/protection-controls">) {
  return <ScreenScaffold path="/protection-controls" searchParams={searchParams} />;
}

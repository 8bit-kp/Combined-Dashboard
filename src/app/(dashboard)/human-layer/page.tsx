import type { Metadata } from "next";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Human layer" };

export default function HumanLayerPage({ searchParams }: PageProps<"/human-layer">) {
  return <ScreenScaffold path="/human-layer" searchParams={searchParams} />;
}

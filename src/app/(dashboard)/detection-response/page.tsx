import type { Metadata } from "next";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Detection & response" };

export default function DetectionResponsePage({ searchParams }: PageProps<"/detection-response">) {
  return <ScreenScaffold path="/detection-response" searchParams={searchParams} />;
}

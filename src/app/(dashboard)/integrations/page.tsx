import type { Metadata } from "next";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Integrations" };

export default function IntegrationsPage({ searchParams }: PageProps<"/integrations">) {
  return <ScreenScaffold path="/integrations" searchParams={searchParams} />;
}

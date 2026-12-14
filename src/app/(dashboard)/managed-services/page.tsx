import type { Metadata } from "next";
import { ScreenScaffold } from "@/features/shell/ScreenScaffold";

export const metadata: Metadata = { title: "Managed services" };

export default function ManagedServicesPage({ searchParams }: PageProps<"/managed-services">) {
  return <ScreenScaffold path="/managed-services" searchParams={searchParams} />;
}

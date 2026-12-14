import { AppShell } from "@/components/layout/AppShell";
import { getCustomers, getReportingMonths } from "@/lib/data/context";
import { getNavigation } from "@/lib/data/navigation";

export default async function DashboardLayout({ children }: LayoutProps<"/">) {
  const [customers, months] = await Promise.all([getCustomers(), getReportingMonths()]);
  return (
    <AppShell
      groups={getNavigation()}
      customers={customers.map(({ id, name, shortName, industry, managedEndpoints }) => ({ id, name, shortName, industry, managedEndpoints }))}
      months={months}
    >
      {children}
    </AppShell>
  );
}

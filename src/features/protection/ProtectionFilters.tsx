import { CalendarRange, Monitor } from "lucide-react";
import { UrlSelect } from "@/components/ui/UrlFilters";
import { PARAM_DEVICE, PARAM_RANGE } from "@/data/config/ranges";
import { getDashboardContext } from "@/lib/data/context";
import { ALL_DEVICES, DEFAULT_RANGE, getProtectionFilterOptions } from "@/lib/data/protection";
import type { RawSearchParams } from "@/lib/search-params";

/** S03/S04 header filters: device group (per customer) and time range. Both live in the URL. */
export async function ProtectionFilters({ searchParams, includeSoftware = false }: { searchParams: Promise<RawSearchParams>; includeSoftware?: boolean }) {
  const ctx = await getDashboardContext(await searchParams);
  const options = await getProtectionFilterOptions(ctx, { includeSoftware });
  return (
    <>
      <UrlSelect param={PARAM_DEVICE} options={options.device} defaultValue={ALL_DEVICES} label="Device group" showLabel={false} icon={<Monitor />} />
      <UrlSelect param={PARAM_RANGE} options={options.range} defaultValue={DEFAULT_RANGE} label="Time range" showLabel={false} icon={<CalendarRange />} />
    </>
  );
}

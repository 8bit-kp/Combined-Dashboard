import { CalendarRange, Users } from "lucide-react";
import { UrlSelect } from "@/components/ui/UrlFilters";
import { ALL, DEFAULT_RANGE, PARAM_DEPARTMENT, PARAM_RANGE, timeRanges } from "@/data/config/ranges";
import { getDashboardContext } from "@/lib/data/context";
import { getHumanFilterOptions } from "@/lib/data/human-layer";
import type { RawSearchParams } from "@/lib/search-params";

/** S05 header filters: department (per customer) and time range. Both live in the URL. */
export async function HumanFilters({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const ctx = await getDashboardContext(await searchParams);
  const departments = await getHumanFilterOptions(ctx);
  return (
    <>
      <UrlSelect param={PARAM_DEPARTMENT} options={departments} defaultValue={ALL} label="Department" showLabel={false} icon={<Users />} />
      <UrlSelect param={PARAM_RANGE} options={timeRanges.map((r) => ({ value: r.value, label: r.label }))} defaultValue={DEFAULT_RANGE} label="Time range" showLabel={false} icon={<CalendarRange />} />
    </>
  );
}

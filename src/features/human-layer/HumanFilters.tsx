import { Users } from "lucide-react";
import { UrlSelect } from "@/components/ui/UrlFilters";
import { ALL, PARAM_DEPARTMENT } from "@/data/config/ranges";
import { RangeFilter } from "@/features/shell/RangeFilter";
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
      <RangeFilter />
    </>
  );
}

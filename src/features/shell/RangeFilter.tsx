import { CalendarRange } from "lucide-react";
import { UrlSelect } from "@/components/ui/UrlFilters";
import { DEFAULT_RANGE, PARAM_RANGE, timeRanges } from "@/data/config/ranges";

/** Page-scoped time-range select (D-14). */
export function RangeFilter() {
  return (
    <UrlSelect
      param={PARAM_RANGE}
      options={timeRanges.map((r) => ({ value: r.value, label: r.label }))}
      defaultValue={DEFAULT_RANGE}
      label="Time range"
      showLabel={false}
      icon={<CalendarRange />}
    />
  );
}

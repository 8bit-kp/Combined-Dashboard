import { Plug } from "lucide-react";
import { UrlSelect } from "@/components/ui/UrlFilters";
import { PARAM_SOURCE_STATUS } from "@/data/config/integrations";
import { ALL } from "@/data/config/ranges";
import { integrationStatusOptions } from "@/lib/data/integrations";

/** S09 header filter: all sources, or only those needing attention / healthy (page-scoped, D-14). */
export function SourceStatusFilter() {
  return <UrlSelect param={PARAM_SOURCE_STATUS} options={integrationStatusOptions()} defaultValue={ALL} label="Sources" showLabel={false} icon={<Plug />} />;
}

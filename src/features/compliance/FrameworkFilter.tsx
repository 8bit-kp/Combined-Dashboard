import { ShieldCheck } from "lucide-react";
import { UrlSelect } from "@/components/ui/UrlFilters";
import { PARAM_FRAMEWORK } from "@/data/config/governance";
import { ALL } from "@/data/config/ranges";
import { frameworkOptions } from "@/lib/data/compliance";

/** S08 header filter: which framework the breakdown chart shows (page-scoped, D-14). */
export function FrameworkFilter() {
  return <UrlSelect param={PARAM_FRAMEWORK} options={frameworkOptions()} defaultValue={ALL} label="Framework" showLabel={false} icon={<ShieldCheck />} />;
}

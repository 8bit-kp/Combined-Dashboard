import { formatNumber } from "@/lib/format";
import type { MetricVM } from "@/types/executive";

/** Split a metric into the big number and its unit, as MetricCard shows them. */
export function metricParts(m: Pick<MetricVM, "unit" | "value" | "key">): { value: string; unit?: string } {
  if (m.unit === "percent") return { value: formatNumber(m.value, 1), unit: "%" };
  if (m.unit === "hours") return { value: formatNumber(m.value, 1), unit: m.value === 1 ? "hr" : "hrs" };
  if (m.key === "incidents") return { value: formatNumber(m.value), unit: m.value === 1 ? "breach" : "breaches" };
  return { value: formatNumber(m.value) };
}

/** Delta unit and precision per metric unit. */
export function deltaSpec(m: Pick<MetricVM, "unit">): { unit: string; digits: number } {
  if (m.unit === "percent") return { unit: " pts", digits: 1 };
  if (m.unit === "hours") return { unit: " hrs", digits: 1 };
  return { unit: "", digits: 0 };
}

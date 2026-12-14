"use client";

import { Building2, CalendarDays } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useSetSearchParam } from "@/hooks/useSetSearchParam";
import { cn } from "@/lib/cn";
import { formatMonthLong, formatMonthShort, formatNumber } from "@/lib/format";
import { PARAM_CUSTOMER, PARAM_MONTH } from "@/lib/search-params";
import { Select } from "../ui/Select";
import { Skeleton } from "../ui/Skeleton";

export interface CustomerOption {
  id: string;
  name: string;
  shortName: string;
  industry: string;
  managedEndpoints: number;
}

export interface ContextSwitchersProps {
  customers: readonly CustomerOption[];
  months: readonly string[];
  /** "stacked": two equal columns that fill the row (small screens). */
  layout?: "inline" | "stacked";
  className?: string;
}

/** Global customer + reporting month pickers. They write to the URL; pages re-render from it. */
export function ContextSwitchers(props: ContextSwitchersProps) {
  return (
    <Suspense
      fallback={
        <div className={cn(props.layout === "stacked" ? "grid grid-cols-2 gap-2" : "flex items-center gap-2", props.className)} aria-hidden>
          <Skeleton className={cn("h-9 rounded-md", props.layout === "stacked" ? "w-full" : "w-52")} />
          <Skeleton className={cn("h-9 rounded-md", props.layout === "stacked" ? "w-full" : "w-44")} />
        </div>
      }
    >
      <Switchers {...props} />
    </Suspense>
  );
}

function Switchers({ customers, months, layout = "inline", className }: ContextSwitchersProps) {
  const stacked = layout === "stacked";
  const params = useSearchParams();
  const [setCustomer, customerPending] = useSetSearchParam(PARAM_CUSTOMER);
  const [setMonth, monthPending] = useSetSearchParam(PARAM_MONTH);

  // Mirror the server's fallback rules: unknown values show the default.
  const customerId = customers.some((c) => c.id === params.get(PARAM_CUSTOMER))
    ? (params.get(PARAM_CUSTOMER) as string)
    : (customers[0]?.id ?? "");
  const month = months.includes(params.get(PARAM_MONTH) ?? "") ? (params.get(PARAM_MONTH) as string) : (months[0] ?? "");
  const pending = customerPending || monthPending;

  return (
    <div
      className={cn(stacked ? "grid grid-cols-2 gap-2" : "flex min-w-0 items-center gap-2", className)}
      aria-busy={pending || undefined}
    >
      <Select
        label="Customer"
        value={customerId}
        onValueChange={setCustomer}
        {...(stacked ? {} : { icon: <Building2 /> })}
        align={stacked ? "start" : "end"}
        fullWidth={stacked}
        className="min-w-0"
        options={customers.map((c) => ({
          value: c.id,
          label: stacked ? c.shortName : c.name,
          description: `${c.industry} · ${formatNumber(c.managedEndpoints)} endpoints`,
        }))}
      />
      <Select
        label="Reporting month"
        value={month}
        onValueChange={setMonth}
        icon={<CalendarDays />}
        align="end"
        fullWidth={stacked}
        options={months.map((m, i) => ({ value: m, label: stacked ? formatMonthShort(m) : formatMonthLong(m), ...(i === 0 ? { description: "Latest" } : {}) }))}
      />
      <span
        aria-hidden
        className={cn(
          "size-1.5 shrink-0 rounded-full bg-focus transition-opacity",
          stacked && "hidden",
          pending ? "animate-pulse-dot opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}

import { defaultMonth, reportingMonths } from "@/data/config/periods";
import { customers } from "@/data/mock/customers";
import type { Customer, DashboardContext, ReportingMonth } from "@/types/customer";
import { firstValue, PARAM_CUSTOMER, PARAM_MONTH, type RawSearchParams } from "../search-params";

/**
 * Repository: customers and reporting context. Async to mirror the future API (DATA_ARCHITECTURE §2).
 */
export async function getCustomers(): Promise<readonly Customer[]> {
  return customers;
}

export async function getReportingMonths(): Promise<readonly ReportingMonth[]> {
  return reportingMonths;
}

/** Resolve ?customer & ?month, falling back to defaults for missing or unknown values. */
export async function getDashboardContext(params: RawSearchParams): Promise<DashboardContext> {
  const customerId = firstValue(params[PARAM_CUSTOMER]);
  const month = firstValue(params[PARAM_MONTH]);
  const customer = customers.find((c) => c.id === customerId) ?? customers[0];
  const validMonth = (reportingMonths as readonly string[]).includes(month ?? "") ? (month as ReportingMonth) : defaultMonth;
  return { customer, month: validMonth };
}

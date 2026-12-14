import { customerData } from "@/data/mock/customers/data";
import type { CustomerData } from "@/data/mock/schema";
import type { Customer } from "@/types/customer";

/** Internal: fixture for a resolved customer. Screen getters call this; components never do. */
export function fixtureFor(customer: Customer): CustomerData {
  return customerData[customer.id as keyof typeof customerData];
}

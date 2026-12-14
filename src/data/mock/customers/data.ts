import type { CustomerData } from "../schema";
import { alderline } from "./alderline";
import { brightmoor } from "./brightmoor";
import { corvane } from "./corvane";
import type { CustomerId } from "./index";

/** Fixture lookup by customer id. Read only through src/lib/data (the API seam). */
export const customerData: Record<CustomerId, CustomerData> = { corvane, brightmoor, alderline };

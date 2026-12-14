import type { Customer } from "@/types/customer";

/**
 * Fictional customers (D-02). "corvane" carries the prototype's sample values exactly;
 * the other two reuse the same shapes with weaker / stronger posture.
 */
export const customers = [
  {
    id: "corvane",
    name: "Corvane Health Partners",
    shortName: "Corvane Health",
    industry: "Healthcare",
    profile: "baseline",
    employees: 386,
    managedEndpoints: 412,
    plan: "Managed Security + vCISO",
    vciso: "Dana Whitfield",
  },
  {
    id: "brightmoor",
    name: "Brightmoor Manufacturing",
    shortName: "Brightmoor Mfg.",
    industry: "Manufacturing",
    profile: "weaker",
    employees: 640,
    managedEndpoints: 708,
    plan: "Managed Security",
    vciso: "Sam Okafor",
  },
  {
    id: "alderline",
    name: "Alderline Legal LLP",
    shortName: "Alderline Legal",
    industry: "Professional services",
    profile: "stronger",
    employees: 148,
    managedEndpoints: 171,
    plan: "Managed Security + vCISO",
    vciso: "Dana Whitfield",
  },
] as const satisfies readonly Customer[];

export type CustomerId = (typeof customers)[number]["id"];

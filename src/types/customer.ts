/** Posture profile used to vary mock data between customers (D-02). */
export type PostureProfile = "baseline" | "weaker" | "stronger";

export interface Customer {
  /** URL slug used in ?customer= */
  id: string;
  name: string;
  /** Short form for tight spaces. */
  shortName: string;
  industry: string;
  profile: PostureProfile;
  employees: number;
  managedEndpoints: number;
  /** Consltek service tier. */
  plan: string;
  /** Named Consltek vCISO (fictional). */
  vciso: string;
}

/** Reporting month, "YYYY-MM". */
export type ReportingMonth = `${number}-${number}`;

export interface DashboardContext {
  customer: Customer;
  month: ReportingMonth;
}

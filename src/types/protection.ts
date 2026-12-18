import type { TimeRangeKey } from "@/data/config/ranges";
import type { ReportingMonth } from "./customer";
import type { SourceStatusVM } from "./executive";
import type { StatusTone } from "./status";

export interface FilterOptionVM {
  value: string;
  label: string;
}

/** Resolved page filters (S03). */
export interface ProtectionFiltersVM {
  /** Selected device group key, or null for all groups. */
  device: string | null;
  deviceLabel: string;
  deviceOptions: FilterOptionVM[];
  range: TimeRangeKey;
  rangeLabel: string;
  /** Months actually covered (shorter before onboarding). */
  rangeMonths: number;
  /** "Nov 2026" or "Sep 2026 – Nov 2026". */
  periodLabel: string;
  /** The window starts at onboarding because data doesn't go back far enough. */
  truncated: boolean;
}

export interface ProvenanceItemVM extends SourceStatusVM {
  /** What this source provides on the screen. */
  provides: string;
}

export interface ProtectionKpiVM {
  id: "mfa" | "edr" | "patchCritical" | "patchHigh" | "privileged" | "unmanaged";
  label: string;
  value: string;
  unit?: string;
  status: { tone: StatusTone; label: string };
  /** "Target 100%" etc.; absent for counts without a target. */
  target?: string;
  context: string;
  /** Up to 12 monthly values ending at the selected month. */
  history?: number[];
  historyLabel?: string;
  /** Figure covers the whole organisation even when a device group is selected. */
  orgWide: boolean;
}

export interface SignInMethodVM {
  id: "app" | "passkey" | "sms" | "phone" | "none";
  label: string;
  pct: number;
  risk: "phishable" | "no-mfa" | "resistant" | "standard";
}

export interface MiniStatVM {
  id: string;
  label: string;
  value: number;
  /** Small caption, e.g. the period a count covers. */
  caption?: string;
}

export interface IdentityVM {
  title: string;
  methods: SignInMethodVM[];
  alert?: { tone: StatusTone; title: string; text: string };
  stats: MiniStatVM[];
}

export interface EndpointVM {
  /** False for groups that don't run an EDR agent (network devices). */
  applicable: boolean;
  scopeLabel: string;
  total: number;
  healthy: number;
  outdated: number;
  notReporting: number;
  noAgent: number;
  byType: { id: "windows" | "macos" | "servers"; label: string; count: number; selected: boolean; meta?: string }[];
  stats: MiniStatVM[];
}

export interface PatchRowVM {
  id: "critical" | "high";
  label: string;
  value: number;
  target: number;
  open: number;
  met: boolean;
}

export interface PatchingVM {
  title: string;
  rows: PatchRowVM[];
  note?: string;
}

export interface ExceptionVM {
  id: string;
  subject: string;
  kind: "account" | "device";
  groupLabel?: string;
  exception: string;
  compensatingControl: string;
  reviewBy: string;
  urgency: "overdue" | "soon" | "normal";
  daysLeft: number;
}

export interface ProtectionControlsVM {
  month: ReportingMonth;
  filters: ProtectionFiltersVM;
  provenance: ProvenanceItemVM[];
  kpis: ProtectionKpiVM[];
  identity: IdentityVM;
  endpoint: EndpointVM;
  patching: PatchingVM;
  exceptions: ExceptionVM[];
  /** Account exceptions hidden by a device-group filter. */
  hiddenAccountExceptions: number;
}

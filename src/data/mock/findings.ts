import { addDaysIso, daysBetween, monthEndIso } from "@/lib/period";
import { apportion, valueAt, valueAtOrLast } from "@/lib/series";
import type { ReportingMonth } from "@/types/customer";
import { seededRandom } from "./generate";
import type { CustomerData, DeviceGroupFixture } from "./schema";

/**
 * Open critical and high findings for a month (S04 T04). Totals, the split by device group and the
 * age buckets match what S01 and S03 show for the same month; reference rows (pinned) are kept
 * exactly and the rest are generated deterministically.
 */
export interface FindingRecord {
  id: string;
  device: string;
  group: string;
  update: string;
  severity: "critical" | "high";
  ageDays: number;
  /** ISO date detected. */
  detected: string;
  status: string;
  pinned: boolean;
}

/** Age buckets used by S01 (<7d, 7–30d, 30–90d, >90d), as [min, max] days. */
const BUCKETS: readonly (readonly [number, number])[] = [
  [0, 6],
  [7, 30],
  [31, 90],
  [91, 160],
];

function bucketOf(age: number): number {
  const i = BUCKETS.findIndex(([lo, hi]) => age >= lo && age <= hi);
  return i < 0 ? BUCKETS.length - 1 : i;
}

const monthName = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

const OPEN_STATUS = {
  breached: ["Retry scheduled", "Awaiting maintenance window", "Compensating control applied", "Escalated to device owner"],
  offline: "Device offline",
  due: ["Scheduled Sat 2:00 AM", "Change window approved", "Deploying via RMM"],
  onTrack: ["Deploying via RMM", "Pending reboot", "Queued for next window"],
} as const;

function pick<T>(r: () => number, items: readonly T[]): T {
  return items[Math.floor(r() * items.length) % items.length] as T;
}

function statusFor(r: () => number, group: DeviceGroupFixture, severity: "critical" | "high", age: number): string {
  const remaining = (severity === "critical" ? 3 : 7) - age;
  if (remaining < 0) {
    if (group.blockedStatus && r() < 0.7) return group.blockedStatus;
    if (group.kind === "workstation" && r() < 0.25) return `${OPEN_STATUS.offline} ${Math.max(2, Math.min(age, 3 + Math.floor(r() * 12)))} days`;
    return pick(r, OPEN_STATUS.breached);
  }
  if (remaining <= Math.floor((severity === "critical" ? 3 : 7) / 3)) return pick(r, OPEN_STATUS.due);
  return pick(r, OPEN_STATUS.onTrack);
}

export function findingsFor(data: CustomerData, month: ReportingMonth): FindingRecord[] {
  const asOf = monthEndIso(month);
  const groups = data.protection.deviceGroups;
  const crit = valueAtOrLast(data.detail.openCritical, month);
  const high = valueAtOrLast(data.detail.openHigh, month);
  const slots = {
    critical: apportion(crit, groups.map((g) => g.criticalWeight)),
    high: apportion(high, groups.map((g) => g.highWeight)),
  };
  const buckets = apportion(crit + high, data.vulnerabilityAgeWeights);
  const out: FindingRecord[] = [];
  const used = new Set<string>();

  // 1. Reference rows open at month end, while their group still has a slot.
  for (const p of data.protection.patching.pinnedFindings) {
    const age = daysBetween(p.detected, asOf);
    const gi = groups.findIndex((g) => g.key === p.group);
    const slot = slots[p.severity];
    if (age < 0 || gi < 0 || (slot[gi] ?? 0) <= 0) continue;
    slot[gi] = (slot[gi] ?? 0) - 1;
    const b = bucketOf(age);
    buckets[b] = (buckets[b] ?? 0) - 1;
    used.add(p.device);
    out.push({ id: p.id, device: p.device, group: p.group, update: p.update, severity: p.severity, ageDays: age, detected: p.detected, status: p.status, pinned: true });
  }

  // 2. Ages for the generated rows: youngest buckets first, criticals before highs (they're fixed fastest).
  // Re-balance if pinned rows overdrew a bucket, so the row count still matches the totals.
  const fillers = slots.critical.reduce((a, b) => a + b, 0) + slots.high.reduce((a, b) => a + b, 0);
  for (let i = 0; i < buckets.length; i += 1) {
    if ((buckets[i] ?? 0) < 0) {
      const debt = -(buckets[i] ?? 0);
      buckets[i] = 0;
      const j = buckets.findIndex((n) => n >= debt);
      if (j >= 0) buckets[j] = (buckets[j] ?? 0) - debt;
    }
  }
  const ageQueue: number[] = buckets.flatMap((n, i) => Array.from({ length: Math.max(0, n) }, () => i));
  while (ageQueue.length < fillers) ageQueue.push(0);

  const r = seededRandom(`findings-${data.dataStart}-${month}`);
  const dataDays = daysBetween(`${data.dataStart}-01`, asOf);
  // Slots in age order: criticals youngest (fixed fastest), then highs; blocked groups hold the oldest.
  const order = (gi: number) => (groups[gi]?.blockedStatus ? 1 : 0);
  const fillerSlots = (["critical", "high"] as const).flatMap((severity) =>
    slots[severity]
      .flatMap((n, gi) => Array.from({ length: n }, (_, i) => ({ severity, gi, i })))
      .sort((a, b) => (severity === "high" ? order(a.gi) - order(b.gi) : 0)),
  );
  fillerSlots.forEach(({ severity, gi, i }, k) => {
    const g = groups[gi];
    if (!g) return;
    const [lo, hi] = BUCKETS[ageQueue[k] ?? 0] ?? [0, 6];
    const age = Math.min(dataDays, lo + Math.floor(r() * (hi - lo + 1)));
    let device = "";
    for (let tries = 0; tries < 50 && (device === "" || used.has(device)); tries += 1) {
      const num = String(1 + Math.floor(r() * (g.naming.digits === 3 ? 240 : 40))).padStart(g.naming.digits, "0");
      device = `${pick(r, g.naming.prefixes)}${num}`;
    }
    used.add(device);
    const detected = addDaysIso(asOf, -age);
    out.push({
      id: `${month}-${severity}-${g.key}-${i}`,
      device,
      group: g.key,
      // Monthly cumulative updates are named for the month they were released.
      update: pick(r, g.naming.updates).replace("(Nov)", `(${monthName.format(new Date(`${detected}T00:00:00Z`))})`),
      severity,
      ageDays: age,
      detected,
      status: statusFor(r, g, severity, age),
      pinned: false,
    });
  });
  return out;
}

/** 13 weekly critical-SLA values for the weeks ending at month end (S04 C23). */
export function weeklyCriticalFor(data: CustomerData, month: ReportingMonth): { start: string; end: string; value: number }[] {
  const asOf = monthEndIso(month);
  const pinned = data.protection.patching.weeklyCritical;
  const r = seededRandom(`weekly-${data.dataStart}-${month}`);
  return Array.from({ length: 13 }, (_, i) => {
    const end = addDaysIso(asOf, -7 * (12 - i));
    const start = addDaysIso(end, -6);
    const m = end.slice(0, 7) as ReportingMonth;
    const base = valueAt(data.metrics.patchCritical, m) ?? valueAtOrLast(data.metrics.patchCritical, month);
    const value = pinned && pinned.end === month ? (pinned.values[i] ?? base) : Math.max(0, Math.min(100, Math.round(base + (r() * 2 - 1) * 2.5)));
    return { start, end, value };
  });
}

import type { ReportingMonth } from "@/types/customer";
import { valueAt } from "@/lib/series";
import { seededRandom } from "./generate";
import type { CustomerData, IncidentSeverity, IncidentType, PinnedIncident } from "./schema";

export interface IncidentRecord extends PinnedIncident {
  id: string;
}

/** Generic, vendor-neutral incident write-ups. `{dept}` takes a department name. */
const templates: Record<IncidentType, readonly string[]> = {
  "policy-violation": [
    "USB storage device used on a workstation in {dept}; blocked by device control",
    "Company files uploaded to an unapproved file-sharing site; access revoked",
    "Unapproved remote-access tool installed in {dept}; removed by endpoint policy",
    "Mailbox rule forwarding mail to a personal address; rule removed",
    "Personal cloud sync client on a laptop in {dept}; uninstalled and user coached",
    "Admin account used for everyday browsing; session ended and user coached",
  ],
  "near-miss": [
    "Credential-phishing email clicked; sign-in stopped by MFA, password reset",
    "Malicious attachment opened in {dept}; execution blocked by EDR, device scanned",
    "Sign-in attempt from an unusual country; blocked by conditional access, password reset",
    "Fake supplier bank-detail change; caught by {dept} call-back check",
    "Leaked password found on the dark web; reset before it was used",
  ],
  breach: ["Compromised account used to read shared files; access cut, files reviewed, insurer notified"],
};

/** Time to contain as a multiple of the month's mean time to respond. */
const containFactor: Record<IncidentType, readonly [number, number]> = {
  "policy-violation": [0.25, 1.1],
  "near-miss": [0.4, 1.4],
  breach: [3, 5],
};

const severityFor = (type: IncidentType, r: number): IncidentSeverity =>
  type === "breach" ? "high" : type === "near-miss" ? "medium" : r < 0.2 ? "medium" : "low";

function daysIn(month: ReportingMonth): number {
  const [y, m] = month.split("-").map(Number) as [number, number];
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

/**
 * Every incident in a month: one per policy violation, near-miss and breach counted on S01.
 * Pinned reference incidents fill their type's slots first; the rest are generated deterministically.
 */
export function incidentsFor(data: CustomerData, customerId: string, month: ReportingMonth): IncidentRecord[] {
  const counts: Record<IncidentType, number> = {
    "policy-violation": valueAt(data.detail.policyViolations, month) ?? 0,
    "near-miss": valueAt(data.detail.nearMisses, month) ?? 0,
    breach: valueAt(data.metrics.incidents, month) ?? 0,
  };
  const pinned = data.detection.pinnedIncidents.filter((p) => p.date.startsWith(month));
  const rand = seededRandom(`${customerId}-inc-${month}`);
  const depts = data.departments.map((d) => d.name);
  const out: IncidentRecord[] = [];
  const usedDays = new Set(pinned.map((p) => Number(p.date.slice(8))));
  for (const type of Object.keys(counts) as IncidentType[]) {
    const mine = pinned.filter((p) => p.type === type).slice(0, counts[type]);
    mine.forEach((p, i) => out.push({ ...p, id: `${month}-${type}-p${i}` }));
    const pool = templates[type].filter((t) => !mine.some((p) => p.summary === t));
    for (let i = mine.length; i < counts[type]; i++) {
      const tpl = pool.splice(Math.floor(rand() * pool.length), 1)[0] ?? templates[type][i % templates[type].length] ?? "";
      let day = 1 + Math.floor(rand() * daysIn(month));
      while (usedDays.has(day) && usedDays.size < daysIn(month)) day = (day % daysIn(month)) + 1;
      usedDays.add(day);
      const [lo, hi] = containFactor[type];
      const mttrMin = (valueAt(data.detail.mttrHours, month) ?? 1) * 60;
      out.push({
        id: `${month}-${type}-${i}`,
        date: `${month}-${String(day).padStart(2, "0")}`,
        type,
        summary: tpl.replace("{dept}", depts[Math.floor(rand() * depts.length)] ?? "an office"),
        severity: severityFor(type, rand()),
        containMinutes: Math.max(5, Math.round(mttrMin * (lo + rand() * (hi - lo)))),
      });
    }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

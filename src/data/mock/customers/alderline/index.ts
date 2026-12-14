import { flat, track } from "../../generate";
import type { CustomerData } from "../../schema";

/**
 * Alderline Legal LLP — stronger posture (D-11). Long-standing customer (data from Dec 2024).
 * Story: near-everything at target; training is the one amber; SOC 2 audit window approaching.
 */
const S = "2024-12" as const;

export const alderline: CustomerData = {
  dataStart: S,
  score: {
    target: 90,
    peerMedian: 74,
    pillars: {
      identity: { start: "2024-Q4", values: [88, 89, 90, 92, 93, 93, 94, 95, 96] },
      endpoint: { start: "2024-Q4", values: [89, 90, 91, 92, 93, 94, 94, 95, 95] },
      vulnerability: { start: "2024-Q4", values: [77, 79, 80, 83, 84, 85, 86, 87, 88] },
      human: { start: "2024-Q4", values: [70, 73, 74, 77, 78, 80, 82, 83, 84] },
      detection: { start: "2024-Q4", values: [82, 84, 85, 86, 87, 88, 89, 90, 90] },
      governance: { start: "2024-Q4", values: [70, 72, 73, 75, 76, 77, 78, 79, 80] },
    },
  },
  metrics: {
    mfaAdoption: track("al-mfa", S, { "2024-12": 98, "2025-03": 100, "2026-11": 100 }, { max: 100 }),
    patchCritical: track("al-pc", S, { "2024-12": 94, "2025-09": 97, "2026-10": 98, "2026-11": 99 }, { jitter: 0.8, max: 100 }),
    patchHigh: track("al-ph", S, { "2024-12": 86, "2025-06": 90, "2026-10": 94, "2026-11": 95 }, { jitter: 0.8, max: 100 }),
    edrCoverage: flat(S, 100),
    phishClickRate: track("al-pr", S, { "2024-12": 6.4, "2025-12": 4.1, "2026-10": 3.0, "2026-11": 2.8 }, { jitter: 0.3, decimals: 1 }),
    trainingCompletion: track("al-tr", S, { "2024-12": 93, "2026-10": 96, "2026-11": 98 }, { jitter: 0.8, max: 100 }),
    suspiciousReports: track("al-sr", S, { "2024-12": 11, "2026-10": 24, "2026-11": 27 }, { jitter: 2, min: 0 }),
    mttd: track("al-mttd", S, { "2024-12": 4.8, "2026-11": 1.6 }, { jitter: 0.2, decimals: 1 }),
    incidents: flat(S, 0),
  },
  detail: {
    mfaAccounts: 160,
    openCritical: track("al-oc", S, { "2024-12": 4, "2026-11": 1 }, { jitter: 1, min: 0 }),
    openHigh: track("al-oh", S, { "2024-12": 18, "2026-11": 6 }, { jitter: 2, min: 0 }),
    openMedium: track("al-om", S, { "2024-12": 77, "2026-11": 41 }, { jitter: 4, min: 0 }),
    openLow: track("al-ol", S, { "2024-12": 140, "2026-11": 96 }, { jitter: 6, min: 0 }),
    criticalSlaMisses: track("al-sla", S, { "2024-12": 1, "2026-11": 0 }, { jitter: 0.6, min: 0 }),
    mttrHours: track("al-mttr", S, { "2024-12": 2.2, "2026-11": 0.9 }, { jitter: 0.15, decimals: 1, min: 0.5 }),
    policyViolations: track("al-pv", S, { "2024-12": 3, "2026-11": 1 }, { jitter: 1, min: 0 }),
    nearMisses: track("al-nm", S, { "2024-12": 1, "2026-11": 0 }, { jitter: 0.6, min: 0 }),
  },
  indicators: {
    backupSuccess: track("al-bk", S, { "2024-12": 99.4, "2026-11": 99.8 }, { jitter: 0.15, decimals: 1, max: 100 }),
    darkWebExposures: track("al-dw", S, { "2024-12": 3, "2026-11": 1 }, { jitter: 1, min: 0 }),
    credentialResetHours: track("al-rh", S, { "2024-12": 6, "2026-11": 2 }, { jitter: 1, min: 1 }),
    privilegedAccounts: track("al-pa", S, { "2024-12": 11, "2026-08": 7, "2026-11": 6 }, { jitter: 0.4 }),
    unmanagedDevices: track("al-ud", S, { "2024-12": 6, "2026-11": 1 }, { jitter: 1, min: 0 }),
    unmanagedUnderReview: track("al-ur", S, { "2024-12": 2, "2026-11": 0 }, { jitter: 0.6, min: 0 }),
    emailThreatsBlocked: track("al-et", S, { "2024-12": 1190, "2026-11": 1406 }, { jitter: 90 }),
    maliciousAttachments: track("al-ma", S, { "2024-12": 14, "2026-11": 9 }, { jitter: 3, min: 0 }),
    restoreTestDay: 7,
    insuranceControls: [
      { name: "MFA for email and remote access", metFrom: "2024-12" },
      { name: "EDR on all endpoints", metFrom: "2024-12" },
      { name: "Immutable offline backups", metFrom: "2024-12" },
      { name: "Tested restores", metFrom: "2024-12" },
      { name: "Patch management SLA", metFrom: "2025-04" },
      { name: "Email filtering", metFrom: "2024-12" },
      { name: "Security awareness training", metFrom: "2024-12" },
      { name: "Incident response plan", metFrom: "2024-12" },
      { name: "24/7 monitoring (MDR)", metFrom: "2024-12" },
      { name: "Network segmentation", metFrom: "2025-08" },
      { name: "End-of-life software removed", metFrom: "2025-11" },
      { name: "Privileged access management", metFrom: "2026-03" },
    ],
  },
  services: {
    slaMet: track("al-sl", S, { "2024-12": 97.2, "2026-11": 98.9 }, { jitter: 0.4, decimals: 1, max: 100 }),
    firstResponseMinutes: track("al-fr", S, { "2024-12": 12, "2026-11": 7 }, { jitter: 1, min: 4 }),
    satisfaction: track("al-cs", S, { "2024-12": 4.7, "2026-11": 4.9 }, { jitter: 0.1, decimals: 1, max: 5 }),
    ticketsOpened: track("al-to", S, { "2024-12": 81, "2026-11": 64 }, { jitter: 7 }),
    ticketsResolved: track("al-tz", S, { "2024-12": 80, "2026-11": 66 }, { jitter: 7 }),
    avgResolutionHours: track("al-ar", S, { "2024-12": 3.4, "2026-11": 2.4 }, { jitter: 0.2, decimals: 1 }),
    uptime: track("al-up", S, { "2024-12": 99.95, "2026-11": 99.99 }, { jitter: 0.02, decimals: 2, max: 100 }),
    endpointsOnline: track("al-on", S, { "2024-12": 98.7, "2026-11": 99.4 }, { jitter: 0.3, decimals: 1, max: 100 }),
    endpointsByOs: { windows: 128, macos: 37, servers: 6 },
  },
  vulnerabilityAgeWeights: [5, 2, 0, 0],
  compliance: {
    nist: track("al-nist", S, { "2024-12": 76, "2026-11": 88 }, { jitter: 0.8 }),
    cis: track("al-cis", S, { "2024-12": 82, "2026-11": 91 }, { jitter: 0.8 }),
    soc2: track("al-soc", S, { "2024-12": 58, "2026-11": 84 }, { jitter: 1 }),
    policiesReviewed: track("al-pol", S, { "2024-12": 22, "2025-01": 2, "2025-12": 22, "2026-01": 2, "2026-11": 21 }, { jitter: 0.5 }), // resets each January
    policiesTotal: 22,
  },
  departments: [
    { name: "Partners", clickRate: 3.9 },
    { name: "Litigation", clickRate: 3.4 },
    { name: "Corporate", clickRate: 2.9 },
    { name: "Finance", clickRate: 2.6 },
    { name: "HR", clickRate: 1.8 },
    { name: "IT", clickRate: 1.2 },
  ],
  decisions: [
    { id: "al-d1", item: "Privileged access is managed by hand across 11 admin accounts", recommendedAction: "Approve a PAM tool for admin accounts", owner: "Managing Partner", raised: "2026-01", decideBy: "2026-02-13", closedIn: "2026-02" },
    { id: "al-d2", item: "Clients now ask for SOC 2 evidence in RFPs", recommendedAction: "Approve a SOC 2 Type I audit in Q1 2027", owner: "COO", raised: "2026-06", decideBy: "2026-07-31", closedIn: "2026-07" },
    { id: "al-d3", item: "Document management system reaches end of support in June 2027", recommendedAction: "Approve migration planning budget of $38,000", owner: "COO", raised: "2026-11", decideBy: "2027-01-29" },
  ],
  upcoming: [
    { id: "al-u1", date: "2026-02-10", title: "Quarterly business review", action: "Confirm partner attendance" },
    { id: "al-u2", date: "2026-04-14", title: "Annual penetration test", action: "Approve scope and budget" },
    { id: "al-u3", date: "2026-06-23", title: "Incident response tabletop", action: "Confirm partner attendance" },
    { id: "al-u4", date: "2026-08-18", title: "Client security questionnaire season", action: "Nominate a reviewing partner" },
    { id: "al-u5", date: "2026-10-27", title: "Quarterly business review", action: "Review the score trend" },
    { id: "al-u6", date: "2027-01-12", title: "SOC 2 readiness assessment", action: "Approve auditor shortlist" },
    { id: "al-u7", date: "2027-02-23", title: "Annual policy review", action: "Assign policy owners" },
  ],
  sources: [
    { key: "vuln", status: "healthy", lastSyncMinutes: 7 },
    { key: "rmm", status: "healthy", lastSyncMinutes: 3 },
    { key: "edr", status: "healthy", lastSyncMinutes: 1 },
    { key: "idp", status: "healthy", lastSyncMinutes: 6 },
    { key: "email", status: "healthy", lastSyncMinutes: 4 },
    { key: "awareness", status: "healthy", lastSyncMinutes: 40 },
    { key: "siem", status: "healthy", lastSyncMinutes: 1 },
    { key: "psa", status: "healthy", lastSyncMinutes: 2 },
    { key: "backup", status: "healthy", lastSyncMinutes: 18 },
    { key: "darkweb", status: "healthy", lastSyncMinutes: 50 },
  ],
};

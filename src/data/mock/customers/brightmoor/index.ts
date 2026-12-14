import { series, track } from "../../generate";
import type { CustomerData } from "../../schema";

/**
 * Brightmoor Manufacturing — weaker posture (D-11). Onboarded Q4 2025, large legacy/OT estate.
 * Story: identity and EDR improving; patching slipped since summer; training stalled; one contained breach in July 2026.
 */
const S = "2025-10" as const;

export const brightmoor: CustomerData = {
  dataStart: S,
  score: {
    target: 75,
    peerMedian: 64,
    pillars: {
      identity: { start: "2025-Q4", values: [50, 56, 60, 62, 66] },
      endpoint: { start: "2025-Q4", values: [62, 66, 70, 71, 74] },
      vulnerability: { start: "2025-Q4", values: [32, 40, 46, 49, 48] },
      human: { start: "2025-Q4", values: [36, 41, 45, 47, 51] },
      detection: { start: "2025-Q4", values: [50, 55, 58, 60, 63] },
      governance: { start: "2025-Q4", values: [38, 40, 42, 43, 47] },
    },
  },
  metrics: {
    mfaAdoption: track("bm-mfa", S, { "2025-10": 58, "2026-06": 72, "2026-10": 79, "2026-11": 81 }, { jitter: 1 }),
    patchCritical: track("bm-pc", S, { "2025-10": 61, "2026-07": 82, "2026-10": 80, "2026-11": 78 }, { jitter: 1.5 }),
    patchHigh: track("bm-ph", S, { "2025-10": 44, "2026-08": 69, "2026-10": 66, "2026-11": 64 }, { jitter: 1.5 }),
    edrCoverage: track("bm-edr", S, { "2025-10": 78, "2026-10": 92, "2026-11": 94 }, { jitter: 1, max: 100 }),
    phishClickRate: track("bm-pr", S, { "2025-10": 24, "2026-10": 15.2, "2026-11": 14.5 }, { jitter: 0.6, decimals: 1 }),
    trainingCompletion: track("bm-tr", S, { "2025-10": 61, "2026-09": 82, "2026-10": 82, "2026-11": 82 }, { jitter: 1.5, max: 100 }),
    suspiciousReports: track("bm-sr", S, { "2025-10": 4, "2026-10": 15, "2026-11": 18 }, { jitter: 1.5, min: 0 }),
    mttd: track("bm-mttd", S, { "2025-10": 38, "2026-06": 16, "2026-10": 12.1, "2026-11": 11.4 }, { jitter: 1, decimals: 1 }),
    //                  Oct Nov Dec Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov
    incidents: series(S, [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0]),
  },
  detail: {
    mfaAccounts: 655,
    openCritical: track("bm-oc", S, { "2025-10": 58, "2026-07": 24, "2026-11": 31 }, { jitter: 3, min: 0 }),
    openHigh: track("bm-oh", S, { "2025-10": 260, "2026-07": 121, "2026-11": 142 }, { jitter: 8, min: 0 }),
    openMedium: track("bm-om", S, { "2025-10": 720, "2026-11": 486 }, { jitter: 20, min: 0 }),
    openLow: track("bm-ol", S, { "2025-10": 1180, "2026-11": 911 }, { jitter: 30, min: 0 }),
    criticalSlaMisses: track("bm-sla", S, { "2025-10": 17, "2026-07": 5, "2026-11": 9 }, { jitter: 1.5, min: 0 }),
    mttrHours: track("bm-mttr", S, { "2025-10": 19, "2026-11": 6.8 }, { jitter: 0.8, decimals: 1 }),
    policyViolations: track("bm-pv", S, { "2025-10": 14, "2026-11": 7 }, { jitter: 2, min: 0 }),
    nearMisses: track("bm-nm", S, { "2025-10": 5, "2026-07": 6, "2026-11": 3 }, { jitter: 1, min: 0 }),
  },
  indicators: {
    backupSuccess: track("bm-bk", S, { "2025-10": 88.2, "2026-11": 94.6 }, { jitter: 1, decimals: 1, max: 100 }),
    darkWebExposures: track("bm-dw", S, { "2025-10": 22, "2026-11": 9 }, { jitter: 3, min: 0 }),
    credentialResetHours: track("bm-rh", S, { "2025-10": 96, "2026-11": 26 }, { jitter: 4, min: 4 }),
    privilegedAccounts: track("bm-pa", S, { "2025-10": 63, "2026-05": 44, "2026-08": 38, "2026-11": 41 }, { jitter: 1 }),
    unmanagedDevices: track("bm-ud", S, { "2025-10": 96, "2026-11": 38 }, { jitter: 4, min: 0 }),
    unmanagedUnderReview: track("bm-ur", S, { "2025-10": 40, "2026-11": 21 }, { jitter: 3, min: 0 }),
    emailThreatsBlocked: track("bm-et", S, { "2025-10": 4870, "2026-11": 5912 }, { jitter: 260 }),
    maliciousAttachments: track("bm-ma", S, { "2025-10": 132, "2026-11": 84 }, { jitter: 10, min: 0 }),
    restoreTestDay: 14,
    insuranceControls: [
      { name: "MFA for email and remote access", metFrom: "2026-08" },
      { name: "EDR on all endpoints", metFrom: null },
      { name: "Immutable offline backups", metFrom: "2026-03" },
      { name: "Tested restores", metFrom: "2026-05" },
      { name: "Patch management SLA", metFrom: null },
      { name: "Email filtering", metFrom: "2025-10" },
      { name: "Security awareness training", metFrom: "2026-01" },
      { name: "Incident response plan", metFrom: "2026-08" },
      { name: "24/7 monitoring (MDR)", metFrom: "2025-10" },
      { name: "Network segmentation", metFrom: null },
      { name: "End-of-life software removed", metFrom: null },
      { name: "Privileged access management", metFrom: null },
    ],
  },
  services: {
    slaMet: track("bm-sl", S, { "2025-10": 84.5, "2026-11": 91.4 }, { jitter: 1, decimals: 1, max: 100 }),
    firstResponseMinutes: track("bm-fr", S, { "2025-10": 41, "2026-11": 22 }, { jitter: 3, min: 5 }),
    satisfaction: track("bm-cs", S, { "2025-10": 3.9, "2026-11": 4.3 }, { jitter: 0.1, decimals: 1, max: 5 }),
    ticketsOpened: track("bm-to", S, { "2025-10": 520, "2026-11": 412 }, { jitter: 25 }),
    ticketsResolved: track("bm-tz", S, { "2025-10": 448, "2026-11": 371 }, { jitter: 25 }),
    avgResolutionHours: track("bm-ar", S, { "2025-10": 12.4, "2026-10": 7.4, "2026-11": 7.9 }, { jitter: 0.5, decimals: 1 }),
    uptime: track("bm-up", S, { "2025-10": 99.41, "2026-11": 99.71 }, { jitter: 0.08, decimals: 2, max: 100 }),
    endpointsOnline: track("bm-on", S, { "2025-10": 89.5, "2026-11": 93.8 }, { jitter: 0.8, decimals: 1, max: 100 }),
    endpointsByOs: { windows: 588, macos: 18, servers: 102 },
  },
  vulnerabilityAgeWeights: [30, 48, 52, 43],
  compliance: {
    nist: track("bm-nist", S, { "2025-10": 31, "2026-11": 48 }, { jitter: 1 }),
    cis: track("bm-cis", S, { "2025-10": 38, "2026-11": 55 }, { jitter: 1 }),
    soc2: track("bm-soc", S, { "2025-10": 12, "2026-11": 21 }, { jitter: 1 }),
    //                         Oct Nov Dec | Jan …                     Nov
    policiesReviewed: series(S, [3, 4, 5, 0, 1, 1, 2, 3, 4, 5, 6, 7, 8, 9]), // resets each January
    policiesTotal: 22,
  },
  departments: [
    { name: "Production floor", clickRate: 21.4 },
    { name: "Sales", clickRate: 18.2 },
    { name: "Finance", clickRate: 16.0 },
    { name: "Engineering", clickRate: 12.3 },
    { name: "Executive team", clickRate: 10.1 },
    { name: "HR", clickRate: 8.0 },
  ],
  decisions: [
    { id: "bm-d1", item: "No MFA on the remote access VPN used by suppliers", recommendedAction: "Approve MFA for all external VPN accounts", owner: "COO", raised: "2025-11", decideBy: "2025-12-19", closedIn: "2026-01" },
    { id: "bm-d2", item: "Backups are not isolated from the production network", recommendedAction: "Approve immutable backup storage", owner: "CFO", raised: "2026-01", decideBy: "2026-02-27", closedIn: "2026-02" },
    { id: "bm-d3", item: "Containment after the July breach exposed gaps in the response plan", recommendedAction: "Approve a 24/7 incident response retainer", owner: "CEO", raised: "2026-07", decideBy: "2026-08-21", closedIn: "2026-08" },
    { id: "bm-d4", item: "Line controllers run Windows Server 2012, which no longer gets patches", recommendedAction: "Approve phase 1 of the OT controller replacement, $212,000", owner: "COO", raised: "2026-09", decideBy: "2026-11-20" },
    { id: "bm-d5", item: "106 endpoints still lack EDR, mostly shop-floor PCs", recommendedAction: "Approve EDR rollout to shop-floor devices", owner: "IT Director", raised: "2026-10", decideBy: "2026-12-12" },
    { id: "bm-d6", item: "Training completion has stalled at 82% for three months", recommendedAction: "Make training completion part of shift-lead reviews", owner: "HR Director", raised: "2026-11", decideBy: "2027-01-16" },
  ],
  upcoming: [
    { id: "bm-u1", date: "2026-01-14", title: "Onboarding security baseline review", action: "Review baseline findings" },
    { id: "bm-u2", date: "2026-03-10", title: "Backup restore drill", action: "Approve the test window" },
    { id: "bm-u3", date: "2026-04-28", title: "Quarterly business review", action: "Confirm executive attendance" },
    { id: "bm-u4", date: "2026-06-09", title: "OT network assessment", action: "Approve plant access" },
    { id: "bm-u5", date: "2026-08-25", title: "Post-incident review", action: "Approve remediation plan" },
    { id: "bm-u6", date: "2026-10-13", title: "Quarterly business review", action: "Review the score trend" },
    { id: "bm-u7", date: "2026-12-16", title: "Plant shutdown patch window", action: "Approve the maintenance window" },
    { id: "bm-u8", date: "2027-01-27", title: "Incident response tabletop", action: "Confirm executive attendance" },
    { id: "bm-u9", date: "2027-02-24", title: "Cyber insurance renewal", action: "Review missing insurer controls" },
  ],
  sources: [
    { key: "vuln", status: "delayed", lastSyncMinutes: 240 },
    { key: "rmm", status: "healthy", lastSyncMinutes: 5 },
    { key: "edr", status: "healthy", lastSyncMinutes: 3 },
    { key: "idp", status: "healthy", lastSyncMinutes: 11 },
    { key: "email", status: "healthy", lastSyncMinutes: 8 },
    { key: "awareness", status: "error", lastSyncMinutes: 1500 },
    { key: "siem", status: "healthy", lastSyncMinutes: 1 },
    { key: "psa", status: "healthy", lastSyncMinutes: 2 },
    { key: "backup", status: "healthy", lastSyncMinutes: 25 },
    { key: "darkweb", status: "healthy", lastSyncMinutes: 55 },
  ],
};

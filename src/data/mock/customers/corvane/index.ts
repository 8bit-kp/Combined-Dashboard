import { flat, series, track } from "../../generate";
import type { CustomerData } from "../../schema";

/**
 * Corvane Health Partners — carries the prototype values (Nov 2026) exactly.
 * Onboarded Q3 2025. Values marked est. were read from chart pixels (REFERENCE_ANALYSIS §8).
 */
const S = "2025-07" as const;

export const corvane: CustomerData = {
  dataStart: S,
  score: {
    target: 85,
    peerMedian: 71,
    benchmark: { cohort: "Mid-market healthcare, 250–500 employees", topQuartile: 86, bottomQuartile: 58 },
    improvementActions: [
      { id: "cv-a1", impact: 4.0, title: "Enforce MFA on every account, including shared clinical logins", owner: "Consltek SOC", raised: "2025-07", doneIn: "2026-11" },
      { id: "cv-a2", impact: 2.0, title: "Deploy EDR to the Eastside clinic devices", decisionId: "cv-d4", raised: "2026-05", doneIn: "2026-06" },
      { id: "cv-a3", impact: 3.0, title: "Upgrade legacy ERP so high-severity patches can be applied", decisionId: "cv-d7", raised: "2026-10" },
      { id: "cv-a4", impact: 2.0, title: "Roll out privileged access management (PAM)", decisionId: "cv-d9", raised: "2026-11" },
      { id: "cv-a5", impact: 1.5, title: "Targeted phishing training for Finance", decisionId: "cv-d8", raised: "2026-11" },
      { id: "cv-a6", impact: 1.5, title: "Complete BCP/DR plan review and restore test", owner: "Consltek vCISO", raised: "2026-09" },
      { id: "cv-a7", impact: 0.5, title: "Retire SMS as an MFA method", owner: "Consltek SOC", raised: "2026-08" },
    ],
    pillars: {
      identity: { start: "2025-Q3", values: [74, 76, 78, 79, 80, 94] },
      endpoint: { start: "2025-Q3", values: [78, 82, 85, 87, 89, 92] },
      vulnerability: { start: "2025-Q3", values: [59, 62, 64, 67, 68, 78] },
      human: { start: "2025-Q3", values: [50, 58, 62, 67, 70, 72] },
      detection: { start: "2025-Q3", values: [68, 74, 78, 82, 85, 88] },
      governance: { start: "2025-Q3", values: [54, 59, 62, 66, 68, 69] },
    },
  },
  metrics: {
    //                         Jul Aug Sep Oct Nov | Dec  Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov
    mfaAdoption: series(S, [70, 72, 73, 75, 76, 78, 81, 84, 86, 88, 90, 92, 93, 95, 96, 97, 100]), // est. Dec–Oct
    patchCritical: series(S, [74, 76, 78, 79, 80, 82, 84, 83, 87, 88, 90, 91, 93, 92, 94, 95, 96]), // est. Dec–Oct
    patchHigh: track("cv-ph", S, { "2025-07": 68, "2025-11": 76, "2026-06": 81, "2026-10": 85, "2026-11": 87 }, { jitter: 1 }),
    edrCoverage: track("cv-edr", S, { "2025-07": 93, "2026-03": 99, "2026-06": 100, "2026-11": 100 }, { max: 100, jitter: 0.6 }),
    phishClickRate: series(S, [24.5, 22.8, 21.0, 19.6, 18.0, 17.6, 16.6, 15.0, 14.1, 13.2, 11.0, 10.5, 9.2, 8.3, 7.6, 6.9, 6.2]), // est. Dec–Oct
    trainingCompletion: track("cv-tr", S, { "2025-07": 84, "2026-04": 92, "2026-10": 95, "2026-11": 97 }, { jitter: 0.8, max: 100 }),
    suspiciousReports: track("cv-sr", S, { "2025-07": 9, "2026-05": 20, "2026-10": 29, "2026-11": 41 }, { jitter: 2 }),
    mttd: track("cv-mttd", S, { "2025-07": 14, "2025-11": 9.6, "2026-06": 5.2, "2026-10": 3.6, "2026-11": 3.2 }, { jitter: 0.4, decimals: 1 }),
    incidents: flat(S, 0),
  },
  detail: {
    mfaAccounts: 412,
    openCritical: track("cv-oc", S, { "2025-07": 19, "2026-03": 9, "2026-10": 6, "2026-11": 4 }, { jitter: 1.5, min: 0 }),
    openHigh: track("cv-oh", S, { "2025-07": 61, "2026-05": 38, "2026-10": 27, "2026-11": 23 }, { jitter: 3, min: 0 }),
    openMedium: track("cv-om", S, { "2025-07": 204, "2026-11": 118 }, { jitter: 8, min: 0 }),
    openLow: track("cv-ol", S, { "2025-07": 388, "2026-11": 301 }, { jitter: 12, min: 0 }),
    criticalSlaMisses: track("cv-sla", S, { "2025-07": 6, "2026-04": 3, "2026-10": 2, "2026-11": 1 }, { jitter: 1, min: 0 }),
    mttrHours: track("cv-mttr", S, { "2025-07": 6.8, "2026-05": 2.6, "2026-11": 1.4 }, { jitter: 0.3, decimals: 1, min: 0.8 }),
    policyViolations: track("cv-pv", S, { "2025-07": 6, "2026-06": 4, "2026-10": 3, "2026-11": 2 }, { jitter: 1.2, min: 0 }),
    nearMisses: track("cv-nm", S, { "2025-07": 2, "2026-10": 1, "2026-11": 1 }, { jitter: 1, min: 0 }),
  },
  indicators: {
    backupSuccess: track("cv-bk", S, { "2025-07": 97.4, "2026-04": 98.8, "2026-11": 99.2 }, { jitter: 0.3, decimals: 1, max: 100 }),
    darkWebExposures: track("cv-dw", S, { "2025-07": 7, "2026-11": 2 }, { jitter: 2, min: 0 }),
    credentialResetHours: track("cv-rh", S, { "2025-07": 30, "2026-02": 12, "2026-11": 4 }, { jitter: 1.5, min: 2 }),
    privilegedAccounts: track("cv-pa", S, { "2025-07": 26, "2026-02": 21, "2026-08": 17, "2026-10": 17, "2026-11": 14 }, { jitter: 0.6 }),
    unmanagedDevices: track("cv-ud", S, { "2025-07": 31, "2026-06": 12, "2026-11": 7 }, { jitter: 2, min: 0 }),
    unmanagedUnderReview: track("cv-ur", S, { "2025-07": 9, "2026-06": 4, "2026-11": 2 }, { jitter: 1, min: 0 }),
    emailThreatsBlocked: track("cv-et", S, { "2025-07": 2410, "2026-06": 2980, "2026-11": 3184 }, { jitter: 180 }),
    maliciousAttachments: track("cv-ma", S, { "2025-07": 41, "2026-11": 27 }, { jitter: 6, min: 0 }),
    restoreTestDay: 28,
    insuranceControls: [
      { name: "MFA for email and remote access", metFrom: "2026-02" },
      { name: "EDR on all endpoints", metFrom: "2026-06" },
      { name: "Immutable offline backups", metFrom: "2025-07" },
      { name: "Tested restores", metFrom: "2025-10" },
      { name: "Patch management SLA", metFrom: "2026-01" },
      { name: "Email filtering", metFrom: "2025-07" },
      { name: "Security awareness training", metFrom: "2025-07" },
      { name: "Incident response plan", metFrom: "2025-09" },
      { name: "24/7 monitoring (MDR)", metFrom: "2025-07" },
      { name: "Network segmentation", metFrom: "2026-05" },
      { name: "End-of-life software removed", metFrom: "2026-09" },
      { name: "Privileged access management", metFrom: null },
    ],
  },
  services: {
    slaMet: track("cv-sl", S, { "2025-07": 93.1, "2026-03": 96.2, "2026-11": 97.8 }, { jitter: 0.6, decimals: 1, max: 100 }),
    firstResponseMinutes: track("cv-fr", S, { "2025-07": 24, "2026-05": 14, "2026-11": 11 }, { jitter: 1.5, min: 5 }),
    satisfaction: track("cv-cs", S, { "2025-07": 4.4, "2026-11": 4.8 }, { jitter: 0.1, decimals: 1, max: 5 }),
    ticketsOpened: track("cv-to", S, { "2025-07": 238, "2026-11": 186 }, { jitter: 14 }),
    ticketsResolved: track("cv-tz", S, { "2025-07": 226, "2026-11": 179 }, { jitter: 14 }),
    avgResolutionHours: track("cv-ar", S, { "2025-07": 6.2, "2026-10": 4.1, "2026-11": 3.6 }, { jitter: 0.3, decimals: 1 }),
    uptime: track("cv-up", S, { "2025-07": 99.82, "2026-11": 99.97 }, { jitter: 0.04, decimals: 2, max: 100 }),
    endpointsOnline: track("cv-on", S, { "2025-07": 96.1, "2026-11": 98.6 }, { jitter: 0.4, decimals: 1, max: 100 }),
    endpointsByOs: { windows: 318, macos: 71, servers: 23 },
  },
  vulnerabilityAgeWeights: [16, 8, 2, 1],
  compliance: {
    nist: track("cv-nist", S, { "2025-07": 51, "2026-11": 74 }, { jitter: 1 }),
    cis: track("cv-cis", S, { "2025-07": 60, "2026-11": 81 }, { jitter: 1 }),
    soc2: track("cv-soc", S, { "2025-07": 34, "2026-11": 62 }, { jitter: 1.5 }),
    policiesReviewed: series(S, [11, 12, 12, 13, 14, 15, 1, 3, 5, 6, 8, 9, 11, 12, 14, 16, 18]), // resets each January
    policiesTotal: 22,
  },
  departments: [
    { name: "Finance", clickRate: 11.0 },
    { name: "Sales", clickRate: 8.4 },
    { name: "Operations", clickRate: 6.1 },
    { name: "Executive team", clickRate: 4.0 },
    { name: "Engineering", clickRate: 3.2 },
    { name: "HR", clickRate: 2.5 },
  ],
  decisions: [
    { id: "cv-d1", item: "Third-party vendors have no security review before contract", recommendedAction: "Approve a vendor risk review step in procurement", owner: "COO", raised: "2025-12", decideBy: "2026-01-22", closedIn: "2026-01" },
    { id: "cv-d2", item: "Backup retention is 3 years; HIPAA records need 6", recommendedAction: "Approve extended retention storage", owner: "CFO", raised: "2026-01", decideBy: "2026-02-20", closedIn: "2026-02" },
    { id: "cv-d3", item: "Shared clinical workstations can't use phone-based MFA", recommendedAction: "Approve hardware security keys for clinical stations", owner: "CFO", raised: "2026-03", decideBy: "2026-04-15", closedIn: "2026-04" },
    { id: "cv-d4", item: "EDR licences are 30 short after the Eastside clinic acquisition", recommendedAction: "Approve the licence true-up", owner: "CFO", raised: "2026-05", decideBy: "2026-06-10", closedIn: "2026-06" },
    { id: "cv-d5", item: "Awareness training is the same for clinical and office staff", recommendedAction: "Approve role-based modules for clinical teams", owner: "HR Director", raised: "2026-07", decideBy: "2026-08-14", closedIn: "2026-08" },
    { id: "cv-d6", item: "Incident response retainer expires in October", recommendedAction: "Renew the retainer for 12 months", owner: "CEO", raised: "2026-08", decideBy: "2026-09-25", closedIn: "2026-09" },
    { id: "cv-d7", item: "Legacy ERP servers can't take high-severity patches without a vendor upgrade", recommendedAction: "Approve ERP upgrade budget of $84,000", owner: "CFO", raised: "2026-10", decideBy: "2026-12-18" },
    { id: "cv-d8", item: "Finance team phishing click rate is 11%, well above the 5% target", recommendedAction: "Approve targeted training for Finance", owner: "HR Director", raised: "2026-11", decideBy: "2027-01-08" },
    { id: "cv-d9", item: "Insurance renewal requires privileged access management", recommendedAction: "Approve PAM rollout before renewal", owner: "CEO", raised: "2026-11", decideBy: "2027-01-15" },
  ],
  upcoming: [
    { id: "cv-u1", date: "2026-01-28", title: "HIPAA risk assessment kickoff", action: "Nominate department leads" },
    { id: "cv-u2", date: "2026-02-18", title: "Disaster recovery test", action: "Approve the test window" },
    { id: "cv-u3", date: "2026-03-24", title: "Quarterly business review", action: "Confirm executive attendance" },
    { id: "cv-u4", date: "2026-04-21", title: "Tax-season phishing simulation", action: "Approve the campaign theme" },
    { id: "cv-u5", date: "2026-05-19", title: "Incident response tabletop", action: "Confirm executive attendance" },
    { id: "cv-u6", date: "2026-06-16", title: "Annual policy review", action: "Assign policy owners" },
    { id: "cv-u7", date: "2026-07-22", title: "Backup restore drill", action: "Approve the test window" },
    { id: "cv-u8", date: "2026-09-15", title: "Critical vendor review", action: "Approve the critical vendor list" },
    { id: "cv-u9", date: "2026-10-20", title: "Quarterly business review", action: "Review the score trend" },
    { id: "cv-u10", date: "2027-01-20", title: "Annual penetration test", action: "Approve scope and budget" },
    { id: "cv-u11", date: "2027-02-12", title: "Cyber insurance renewal", action: "Review coverage adequacy" },
    { id: "cv-u12", date: "2027-03-05", title: "Incident response tabletop", action: "Confirm executive attendance" },
  ],
  sources: [
    { key: "vuln", status: "healthy", lastSyncMinutes: 12 },
    { key: "rmm", status: "healthy", lastSyncMinutes: 4 },
    { key: "edr", status: "healthy", lastSyncMinutes: 2 },
    { key: "idp", status: "healthy", lastSyncMinutes: 9 },
    { key: "email", status: "healthy", lastSyncMinutes: 6 },
    { key: "awareness", status: "healthy", lastSyncMinutes: 60 },
    { key: "siem", status: "healthy", lastSyncMinutes: 1 },
    { key: "psa", status: "healthy", lastSyncMinutes: 3 },
    { key: "backup", status: "delayed", lastSyncMinutes: 360 },
    { key: "darkweb", status: "healthy", lastSyncMinutes: 60 },
  ],
};

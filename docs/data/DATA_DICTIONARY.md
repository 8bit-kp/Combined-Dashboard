# Data Dictionary

Definitions for every metric and entity shown in the prototype. This will drive the TypeScript types in `src/types/` and the mock data in `src/data/` (Task 2+).

Sources: prototype screens (S01–S09), `Integration Chart.xlsx` (xlsx), `appendix_d_security_scorecard.docx` (docx). Values marked **≈** were estimated from chart pixels.

---

## 1. Conventions

### 1.1 Status (RAG)
| Status | Rule (docx + S01 footer) | Display |
|---|---|---|
| `green` | At or above target | "Green" / "On target" |
| `amber` | Below target **and** improving vs previous period | "Amber" |
| `red` | Below target **and** not improving, or declining | "Red" |

Status is **derived** from `value`, `target`, `direction` and `previousValue` — never stored by hand in mock data (one helper in `src/lib/`).

### 1.2 Target direction
| Direction | Meaning | Examples |
|---|---|---|
| `higher-is-better` (≥ target) | MFA %, patch %, EDR %, training %, SLA % |
| `lower-is-better` (≤ target) | Phishing click rate, MTTD, MTTR |
| `increasing` (trend target, no fixed number) | Suspicious emails reported |
| `zero` (target = 0) | Confirmed breaches |

### 1.3 Units & formatting
| Unit | Format | Example |
|---|---|---|
| percent | up to 1 decimal, drop trailing `.0` except where precision matters (99.97%) | `96%`, `6.2%`, `99.97%` |
| count | thousands separator; compact ≥ 1M | `3,184`, `1.24M`, `1.31M` |
| duration | minutes < 60 → `11 min`; hours 1 decimal → `3.2 hrs`; days → `2 days`; business-day special case | `1.4 hrs`, `1 business day` |
| score | integer 0–100; points 1 decimal | `82`, `18.8` |
| ratio | `n / d` | `11 / 12`, `186 / 179` |
| rating | `x.x / 5` | `4.8 / 5` |
| date (short) | `MMM d` within the year, `MMM yyyy` otherwise | `Dec 18`, `Mar 2027` |
| period | month `November 2026`, quarter `Q4 2026`, axis `Dec '25` | |
| relative time | `2 min ago`, `1 hr ago`, `6 hrs ago` | |

All formatting goes through `src/lib/format.ts` (Intl-based, `en-US` locale).

---

## 2. Scorecard metrics (the 9 board metrics)

| Key | Metric | Group | Definition | Unit | Target | Direction | Current | Prev / context | Source category (prototype) | xlsx source / calculation | Screens |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `mfaAdoption` | MFA adoption | Protection | % of in-scope user accounts enrolled in MFA (service accounts with exceptions excluded — Q-15) | % | 100% | ≥ | 100% | 412 of 412 accounts | Identity provider | IT Blueprint — simple percentage | S01, S03 |
| `patchCritical` | Patch compliance · critical (72h) | Protection | % of critical findings remediated within 72h SLA | % | 95%+ | ≥ | 96% | 4 open criticals, 1 SLA miss | Vuln management + RMM | Nodeware — % of LANSweeper devices present in Nodeware (**conflict, Q-08**) | S01, S03, S04 |
| `patchHigh` | Patch compliance · high (7d) | Protection | % of high findings remediated within 7-day SLA | % | 90%+ | ≥ | 87% | 23 open highs, trending up | Vuln management + RMM | (as above) | S01, S03, S04 |
| `edrCoverage` | EDR coverage | Protection | % of managed endpoints (laptops, desktops, servers) with EDR agent | % | 100% | ≥ | 100% | 412 endpoints enrolled | EDR / XDR + RMM | LANSweeper inventory compared against CrowdStrike | S01, S03 |
| `phishClickRate` | Phishing click rate | Human | % of recipients who clicked the monthly simulated phish | % | <5% | ≤ | 6.2% | 18% a year ago | Security awareness | InfoSec | S01, S05 |
| `trainingCompletion` | Training completion | Human | % of employees current on required security training | % | 100% | ≥ | 97% | 11 employees overdue | Security awareness | InfoSec | S01, S05 |
| `suspiciousReports` | Suspicious emails reported | Human | Count of user-reported suspicious emails in the month | count | increasing | ↑ | 41 | 29 last month | Email security | — (not in xlsx) | S01, S05 |
| `mttd` | Mean time to detect | D&R | Mean hours from malicious activity to detection | hours | <24 hrs | ≤ | 3.2 | 9.6 previously | SIEM / MDR | — (xlsx lists MTTR from SOC-SIEM) | S01, S06 |
| `incidents` | Security incidents | D&R | Confirmed breaches in period (+ count of policy violations, near-misses) | count | 0 confirmed breaches | zero | 0 breaches | 2 policy violations · 1 near-miss | SIEM / MDR + PSA | SOC-SIEM | S01, S06 |

Each scorecard metric also carries a **12-month history** (sparkline) and **source chips**.

Summary tiles (S01-W03) are **derived**: `atTarget` (6), `improving` (8), `needAttention` (3) out of 9.

## 3. Additional risk indicators

| Key | Metric | Definition | Unit | Current | Context | Source | xlsx | Screens |
|---|---|---|---|---|---|---|---|---|
| `backupSuccess` | Backup success | % of backup jobs succeeded in period | % | 99.2% | Last restore test passed Oct 28 | Backup | Axcient | S01, S07 |
| `darkWebExposures` | Dark web exposures | Credentials found exposed in period | count | 2 | Credentials reset in 4 hrs | Dark web monitoring | BreachOwl | S01, S06 |
| `privilegedAccounts` | Privileged accounts | Count of accounts with admin/privileged rights | count | 14 | ↓ 3 since last review; reviewed Nov 12 | Identity provider (+ PAM) | No source — needs methodology across critical apps | S01, S03, S02 |
| `unmanagedDevices` | Unmanaged devices found | Devices discovered on network but not under management | count | 7 | 5 onboarded, 2 under review | RMM / network discovery | LANSweeper devices not in ConnectWise | S01, S03 |
| `cyberInsuranceReadiness` | Cyber insurance readiness | Required insurer controls in place | ratio | 11 / 12 | Missing: privileged access mgmt; renewal Feb 12 | GRC | Consltek-calculated readiness | S01, S08 |
| `emailThreatsBlocked` | Email threats blocked | Malicious emails blocked by email security | count | 3,184 | 27 malicious attachments | Email security | IronScales or Check Point | S01 |

## 4. Security score

| Field | Type | Example | Notes |
|---|---|---|---|
| `score` | int 0–100 | 82 | Sum of pillar points (82.6 → displayed 82) |
| `band` | enum `critical` 0–49 · `developing` 50–69 · `strong` 70–84 · `advanced` 85–100 | `strong` | Derived |
| `target` | int | 85 | |
| `peerMedian` | int | 71 | |
| `lastQuarter` | int | 76 | |
| `onboardingScore` / `onboardingQuarter` | int / quarter | 64 / Q3 2025 | "+18 since onboarding" |
| `history[]` | `{ quarter, score }` | Q3'25 64 · Q4'25 68 · Q1'26 71 · Q2'26 74 · Q3'26 76 · Q4'26 82 | |
| `nextReview` | month | January 2027 | |
| `narrative` | string | "Up +6 pts this quarter, driven by…" | |
| `pillars[]` | Pillar | see below | |
| `improvementActions[]` | `{ impact, title, owner, decisionRef? }` | +3.0 Upgrade legacy ERP… (Leadership item 1) | Sum ≈ +8.5 → "about 90" |
| `benchmark` | `{ cohortLabel, customer, topQuartile, median, bottomQuartile, note }` | Mid-market manufacturing, 120–500 employees · 82/86/71/58 | |

**Pillar**
| Field | Example |
|---|---|
| `key` | `identity` · `endpoint` · `vulnerability` · `human` · `detection` · `governance` |
| `name` | Identity & Access |
| `weight` | 0.20 (weights: 20/15/20/15/15/15) |
| `score` | 94 |
| `points` | derived `weight × score` = 18.8 |
| `target` | assumed 85 (Q-12) |
| `dataSources[]` | Identity provider, PAM |
| `driver` | "MFA at 100%; 14 privileged accounts" |

## 5. Entities by domain

### Core
| Entity | Fields |
|---|---|
| `Customer` | id, name, industry, employeeBand, onboardedQuarter |
| `ReportingPeriod` | month (YYYY-MM), label, quarter |
| `SourceCategory` | key (`vuln`, `rmm`, `edr`, `idp`, `email`, `awareness`, `siem`, `psa`, `backup`, `darkweb`, `grc`, `pam`), label |

### Executive (S01)
| Entity | Fields |
|---|---|
| `Decision` | id, number, item, recommendedAction, owner (role), decideBy (date), urgency (derived), linkedScoreImpact? |
| `UpcomingActivity` | id, date, title, leadershipAction, owner? (docx has it, prototype doesn't) |
| `PlainEnglishSummary` | month, text |
| `ScorecardTrend` | month, mfaPct, patchCriticalPct, phishClickPct, openCriticalVulns, incidents (docx 12-month tracker) |

### Protection (S03, S04)
| Entity | Fields |
|---|---|
| `SignInMethod` | method (app / passkey / SMS / phone / password only), pct of in-scope accounts, risk. Fixture holds passkey % and phishable %; app = MFA − passkey − phishable; password only = 100 − MFA |
| `IdentityStats` | conditionalAccessPolicies 12 (as of month end), riskySignInsBlocked 37 (summed over range), mfaExceptions 2 (active MFA exceptions) |
| `AgentHealth` | healthy 405, outdated 5, notReporting 2, noAgent 0 (= endpoints − EDR-enrolled). Split across device groups; parts always sum to devices |
| `EndpointByType` | type (Windows workstations / macOS workstations / Servers), count (= `endpointsByOs`) |
| `EndpointThreatStats` | threatsBlocked 14, devicesIsolated 1, tamperAttempts 0 (summed over range; split by enrolled devices when filtered) |
| `DeviceGroup` | key, label, kind (workstation / server / network / software), os bucket, devices, critical %, high % (at Nov 2026; other months keep the gap to the overall rate), open-finding weights, no-agent weight |
| `Exception` | subject, kind (account / device), group, control (mfa / edr / patch), exception, compensatingControl, reviewBy (date), raised, closedIn. Review state derived: overdue / due within 14 days of the report date / normal |
| `AccessReview` | quarterly review day + months → "Reviewed Nov 12" |
| `PatchKpis` | criticalPct, highPct, patchesDeployed 2,946, failedInstalls 38, autoRetried 31 (summed over range), pendingReboot 19 (as of month end). Split to a group by devices (apps: deploy weight) |
| `DeviceGroupCompliance` | group, criticalPct ≈, highPct ≈ |
| `WeeklyPatchSla` | 13 seven-day weeks ending at month end; criticalPct (Corvane Nov pinned, est.; others generated around the monthly rate), metTarget (derived vs 95) |
| `Finding` | device, group, missingUpdate, severity (`critical`/`high`), detected (date), ageDays (to month end), slaState (`breached` / `due` = ≤ ⅓ of the window left / `on-track`), status. Reference rows pinned, others generated (D-17) |
| `VulnSummary` | critical 4, high 23, medium 118, low 301; ageBuckets [<7d 16, 7–30d 8, 30–90d 2, >90d 1] |

Device groups (from S04): Workstations · Windows, Workstations · macOS, Servers · production, Servers · legacy ERP, Network devices, Third-party apps.

### Human layer (S05)
| Entity | Fields |
|---|---|
| `HumanKpis` | clickRate 6.2, clickRateYearAgo 18, reportRate 38, reportRatePrev 21, training 97, overdue 11, suspiciousReports 41, prev 29, repeatClickers 4 |
| `Department` | key (URL value), name, clickRate and reportRate at the latest month, headcount (sums to employees), overdueWeight. Other months follow the organisation's trend (D-18) |
| `DepartmentClickRate` | department, clickRatePct (range average) |
| `MonthlyRate` | month, value (click-rate history ≈, report-rate history) |
| `PhishingCampaign` | month, theme (by calendar month), sent (simulation recipients), clickedPct (= click-rate metric), reportedPct (= report rate), result (derived vs 5%) |
| `TrainingOverdue` | department, count. Total = floor((1 − completion) × employees), split by overdue weight, capped by headcount |
| `TrainingModule` | name, completionPct, department? (assigned module). Annual course = the training-completion metric |

Departments (from S05): Finance, Sales, Operations, Executive team, Engineering, HR.

### Detection & response (S06)
| Entity | Fields |
|---|---|
| `DetectionKpis` | mttdHrs 3.2, mttdPrev 9.6, mttrHrs 1.4, mttrTarget 4, breaches12m 0, incidentsMonth 3, darkWeb 2, resetHrs 4 |
| `AlertFunnelStage` | stage, count (1,240,000 → 312 → 18 → 3; events, alerts, investigated stored per month, incidents = incident log), autoResolvedPct 94 (derived) |
| `AttackCoverage` | tactic key, label, pct (monthly series), band (derived: ≥85 / 75–84 / <75) |
| `Incident` | date, type (`policy-violation`/`near-miss`/`breach`), summary, severity (`low`/`medium`/`high`), containMinutes, status. Pinned reference rows; the rest generated per month (D-20) |

### Managed services (S07)
| Entity | Fields |
|---|---|
| `ServiceKpis` | slaMetPct 97.8 (target 95), firstResponseMin 11, avgResolutionHrs 3.6 (prev 4.1), satisfaction 4.8, surveyResponses 142, opened 186, resolved 179, backlog 22, uptimePct 99.97 (target 99.9) |
| `TicketCategory` | category, count (tickets opened × fixed weight, summed over range) |
| `PrioritySla` | priority (P1–P4), label, responseTarget, avgResponse (monthly series), resolutionTarget (targets in config), metPct (overall SLA met + priority offset, ≤ 100) |
| `SystemUptime` | system, uptimePct (overall critical uptime + system offset, ≤ 100), target 99.9, met (derived) |
| `BackupSummary` | jobSuccessPct 99.2, protectedSystems 41, lastRestoreTest Oct 28, note, rtoHrs 4, lastRestoreHrs 2.1 |
| `Project` | name, from, progress series or quarterly flag or decisionId, atRisk months; status derived (`On track` / `At risk` / `Awaiting approval` / `Complete`), progressLabel ("3 of 4 done") |
| `DeviceLifecycle` | pastWarranty 23, osNearEos 6, refresh2027 58, avgAgeYrs 3.4 |
| `ManagedEndpoints` | total 412, onlinePct 98.6, byOs {windows 318, macos 71, servers 23} |

### Compliance (S08)
| Entity | Fields |
|---|---|
| `FrameworkScore` | framework (NIST CSF 2.0 / CIS v8 IG2 / SOC 2), pct (monthly series), detail (derived: pct × 130 safeguards / 345 evidence items), NIST target + date, SOC 2 audit window |
| `FrameworkArea` | framework, area (NIST functions / CIS control areas / SOC 2 criteria), pct = framework pct + area offset; target |
| `Risk` | title, likelihood, impact (0–2), opened, closedIn?; heatmap cells and top risk derived |
| `Policy` | name, owner, cycleMonths (12/24), reviews (months), key?; lastReviewed, nextDue and status (`overdue`/`due`/`current`) derived (D-24) |
| `VendorRisk` | monthly series: total 38, critical 9 / assessed 7, high 12 / assessed 7, contractsWithTerms 32, criticalWithoutSoc2 2 |
| `InsuranceControls` | shared with S01 (`indicators.insuranceControls`); renewal date from upcoming activities |

### Integrations (S09)
| Entity | Fields |
|---|---|
| `SourceSync` (fixture) | key, tool, status (`healthy`/`delayed`/`error`), lastSyncMinutes, records24h, issue?, ticket?; category, feeds text and method come from `config/integrations.ts` |
| `IntegrationSummary` | derived: connected 10, categories 9 (email + awareness share one), healthy 9, needsAttention 1, records 24h 1,306,000 (shown 1.31M); refresh 15 min, retention 24 months (config) |

---

## 6. Owners / roles referenced

CFO, CEO, COO, HR Director, IT Director, Legal, Consltek vCISO, Consltek SOC. Used as plain strings in Phase 0.

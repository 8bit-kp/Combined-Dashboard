# Future Integrations (Phase 1 planning — documentation only)

> Nothing here is implemented. No endpoints are invented. "Known API" lists only what the references establish (category + vendor name from `Integration Chart.xlsx`). Everything else is marked **Research**.

Reference architecture (from S09): customer tools → **Consltek data platform** (API pull every 15 min, normalize, 24-month retention, correlation e.g. vuln findings ↔ RMM devices) → **Consltek Security Score engine** (6 weighted pillars, daily) → dashboard.

Phase 0 implication: the frontend should consume **Consltek-platform-shaped, normalized data** (per `DATA_DICTIONARY.md`), not per-vendor payloads. Vendor adapters are a backend concern.

---

## 1. Source categories → known vendors

| Category | Known vendor (xlsx) | Metrics it feeds | Research needed |
|---|---|---|---|
| Identity provider | **IT Blueprint** (for MFA adoption) — note: IT Blueprint may be a Consltek assessment tool rather than an IdP | MFA adoption, sign-in methods, risky sign-ins, conditional access, privileged accounts | Actual IdP (Entra ID / Okta / Google?) for sign-in method and risky sign-in data; what IT Blueprint provides |
| Vulnerability management | **Nodeware** | Patch compliance, vuln exposure, findings, age buckets | Nodeware API capabilities (findings, severity, timestamps for SLA calc) |
| Asset discovery | **LANSweeper** | EDR coverage denominator, unmanaged devices, patch coverage denominator | Not listed as a category in the prototype — add "Asset discovery" category? |
| RMM / PSA | **ConnectWise** (managed-device list) | Unmanaged devices, patch deployment, uptime, lifecycle; tickets/SLAs if ConnectWise Manage | Which ConnectWise products (Automate / RMM / Manage / PSA) |
| EDR / XDR | **CrowdStrike** | EDR coverage, agent health, threats blocked, isolation, tamper | Endpoint & detection data access scope |
| Security awareness | **InfoSec** (InfoSec IQ) | Phishing click/report rate, campaigns, training completion, modules, repeat clickers | Department attribution source |
| SIEM / MDR | **SOC-SIEM** (Consltek SOC) | MTTD, MTTR, alert funnel, incidents, ATT&CK coverage | Which SIEM; how ATT&CK coverage % is computed |
| Backup | **Axcient** | Backup success, protected systems, restore tests, delays | Restore-test record availability via API |
| Dark web monitoring | **BreachOwl** | Dark web exposures, reset time | Reset-time source (IdP vs BreachOwl) |
| Email security | **IronScales** or **Check Point** (undecided) | Email threats blocked, malicious attachments, user-reported emails | Decide vendor |
| GRC | Consltek GRC-as-a-Service (internal) | Framework %, NIST functions, policies, risks, vendors, insurance controls | Internal system/data model |
| PAM | none yet (PAM rollout "awaiting approval") | Privileged accounts | xlsx: "need methodology to connect to all critical applications" |
| Peer benchmark | Consltek customer base (internal) | Peer median / quartiles | "[VERIFY SOURCE BEFORE CLIENT USE]" |

---

## 2. Widget-level requirements

Format: **Required data → fields → expected format → integration category → known API → research**.

### S01 Executive Overview
| Widget | Required data | Fields | Format | Category | Known API | Research |
|---|---|---|---|---|---|---|
| W01 Score hero | Current score, band, target, peer median, last quarter, 6-quarter history, narrative | score, band, target, peerMedian, lastQuarter, history[{quarter,score}], narrative | object + array | Score engine (internal) | — | Narrative authored by vCISO or generated? |
| W02 Score by pillar | 6 pillars | key, name, weight, score, target | array[6] | Score engine | — | Pillar targets (Q-12) |
| W03 Summary tiles | Derived from 9 metrics | atTarget, improving, needAttention | derived | — | — | — |
| W04 Plain English | Monthly narrative | month, text | string | vCISO authored (GRC?) | — | Authoring workflow |
| W05 9 metric cards | Value, target, direction, prev value, 12-month history, context, sources | per DATA_DICTIONARY §2 | array[9] | IdP, Vuln, RMM, EDR, Awareness, Email, SIEM, PSA | Per §1 | Monthly snapshot storage |
| W06 12-month trend | MFA %, patch crit % per month | month, mfaPct, patchCriticalPct | time series (12) | IdP, Vuln+RMM | IT Blueprint, Nodeware | Historic backfill |
| W07 Phishing 12 months | Click rate per month, top department | month, clickRatePct; dept, pct | time series (12) | Awareness | InfoSec | — |
| W08 Risk indicators | 6 KPIs + context | per DATA_DICTIONARY §3 | array[6] | Backup, Dark web, IdP/PAM, Discovery+RMM, GRC, Email | Axcient, BreachOwl, LANSweeper+ConnectWise, IronScales/Check Point | PAM source; insurance calc |
| W09 Managed services | Service KPIs, endpoints by OS, online % | per ServiceKpis + ManagedEndpoints | object | PSA, RMM | ConnectWise | — |
| W10 Vulnerability exposure | Counts by severity, age buckets of crit+high | critical, high, medium, low; buckets[] | object | Vuln mgmt | Nodeware | Age = first-seen timestamp? |
| W11 Compliance | Framework %, policies reviewed | framework, pct; reviewed, total | array + ratio | GRC | internal | — |
| W12 Decisions | Open leadership items | number, item, action, owner, decideBy | array | GRC / vCISO | internal | Where decisions are tracked |
| W13 Upcoming | Activities next 90 days | date, title, action, owner | array | GRC / vCISO calendar | internal | — |
| W14 Data sources | Per-source sync status | category, lastSyncAt, status | array | Platform health | internal | — |
| Header: customer / month | Customers list, available months | id, name; months[] | arrays | Platform | internal | Tenancy & permissions model |
| Export board report | Full monthly snapshot | all of above | document | Platform | — | Output format (PDF/DOCX), branding |

### S02 Security Score
| Widget | Required data | Fields | Format | Category | Known API | Research |
|---|---|---|---|---|---|---|
| W01 Hero + bands + points | Score, band thresholds, pillar points, next review | score, bands[], pillars[].points, notEarned | object | Score engine | — | Band thresholds configurable? |
| W02 Score history | Quarterly scores, target, peer median | quarter, score | series | Score engine | — | — |
| W03 Pillar table | Pillars + sources + driver text | name, weight, score, points, sources[], driver | array[6] | Score engine | — | Driver text authored or computed |
| W04 Raise the score | Actions with estimated impact | impact, title, owner, decisionRef | array | Score engine / vCISO | — | Impact estimation method |
| W05 Peer benchmark | Cohort stats | cohortLabel, customer, topQ, median, bottomQ | object | Internal benchmark | — | Data source validity |
| W06 Methodology | Static copy | text | string | Content | — | — |

### S03 Protection Controls
| Widget | Required data | Fields | Format | Category | Known API | Research |
|---|---|---|---|---|---|---|
| W01 KPIs | MFA, EDR, patch crit/high, privileged, unmanaged | see DATA_DICTIONARY | object | IdP, EDR, Vuln+RMM, PAM, Discovery | IT Blueprint, CrowdStrike, Nodeware, LANSweeper+ConnectWise | PAM |
| W02 Sign-in methods | % users per method; CA policies; risky sign-ins; exceptions | method, pct; counts | array + object | IdP | — | Actual IdP |
| W03 Agent health | Healthy/outdated/not reporting; by device type; threats/isolated/tamper | counts | object | EDR + RMM | CrowdStrike | — |
| W04 Patch SLA | Crit/high % vs target, ERP share | pct, target | object | Vuln + RMM | Nodeware | — |
| W05 Exceptions | Exception register | accountOrDevice, exception, control, reviewBy | array | GRC | internal | — |
| Filters | Device groups, time range | group list; range | enums | RMM | ConnectWise | Group taxonomy |

### S04 Patch Compliance
| Widget | Required data | Fields | Format | Category | Known API | Research |
|---|---|---|---|---|---|---|
| W01 KPIs | SLA %s, deployed, failed, auto-retried, pending reboot | counts, pct | object | Vuln + RMM | Nodeware, ConnectWise | Deployment counts source |
| W02 By device group | Crit/high % per group | group, criticalPct, highPct | array | Vuln + RMM (correlated) | — | Correlation keys (hostname?) |
| W03 Weekly SLA | % critical within 72h per week (13) | weekStart, pct | series | Vuln | Nodeware | — |
| W04 Findings table + CSV | Open crit/high findings near/past SLA | device, group, update, severity, ageDays, slaState, status | array (paginate) | Vuln + RMM + PSA (status notes) | — | Status/notes source |

### S05 Human Layer
| Widget | Required data | Fields | Format | Category | Known API | Research |
|---|---|---|---|---|---|---|
| W01 KPIs | Click, report, training, reports, repeat clickers | pct, counts | object | Awareness + Email | InfoSec, IronScales/Check Point | Repeat-clicker rule (2+ of last 3) |
| W02 Click by department | pct per department | department, pct | array | Awareness (+ HRIS for dept?) | InfoSec | Department attribute source |
| W03 Report rate 12m | Monthly report % | month, pct | series | Awareness | InfoSec | — |
| W04 Campaigns | Last 4 campaigns | month, theme, sent, clickedPct, reportedPct | array | Awareness | InfoSec | — |
| W05 Training status | Overdue by dept, module completion, reminder notes | department, count; module, pct | arrays | Awareness | InfoSec | — |

### S06 Detection & Response
| Widget | Required data | Fields | Format | Category | Known API | Research |
|---|---|---|---|---|---|---|
| W01 KPIs | MTTD, MTTR, breaches, incidents, dark web | hrs, counts | object | SIEM/MDR, PSA, Dark web | SOC-SIEM, BreachOwl | MTTD calculation basis |
| W02 Alert funnel | Events, alerts, investigated, incidents, auto-resolved % | counts | array | SIEM/MDR | SOC-SIEM | — |
| W03 ATT&CK coverage | Coverage % per tactic | tactic, pct | array[8] | SIEM/MDR | SOC-SIEM | Coverage methodology; full 14 tactics or 8? |
| W04 Incident log | Incidents in period | date, type, description, severity, timeToContain, status | array | PSA + SIEM | ConnectWise? | — |

### S07 Managed Services
| Widget | Required data | Fields | Format | Category | Known API | Research |
|---|---|---|---|---|---|---|
| W01 KPIs | SLA, response, resolution, CSAT, tickets, uptime | per ServiceKpis | object | PSA, RMM | ConnectWise | CSAT survey source |
| W02 Tickets by category | Count per category | category, count | array | PSA | ConnectWise | Category taxonomy |
| W03 SLA by priority | P1–P4 targets/actuals/met | per PrioritySla | array[4] | PSA | ConnectWise | — |
| W04 System uptime | Uptime per critical system | system, pct | array | RMM / monitoring | ConnectWise? | Monitoring tool |
| W05 Backup | Success, protected systems, last restore test, notes | per BackupSummary | object | Backup | Axcient | — |
| W06 Projects | Project progress/status | name, pct, status | array | PSA (projects) | ConnectWise | — |
| W07 Device lifecycle | Warranty, OS EOS, refresh, age | counts, years | object | RMM / Discovery | LANSweeper, ConnectWise | Warranty data source |

### S08 Compliance & Governance
| Widget | Required data | Fields | Format | Category | Known API | Research |
|---|---|---|---|---|---|---|
| W01 KPIs | Framework %, policies, insurance | per FrameworkScore etc. | object | GRC | internal | — |
| W02 NIST functions | % per function | function, pct | array[6] | GRC | internal | — |
| W03 Risk heatmap | Risk counts by likelihood × impact; top risk | likelihood, impact, count | matrix | GRC | internal | — |
| W04 Policy library | Policies | name, owner, lastReviewed, status | array (22) | GRC | internal | — |
| W05 Third-party risk | Vendor assessment counts | counts | object | GRC | internal | — |

### S09 Integrations
| Widget | Required data | Fields | Format | Category | Known API | Research |
|---|---|---|---|---|---|---|
| W01 Data flow | Static diagram + live category list | categories[] | array | Platform | — | — |
| W02 KPIs | Connected, healthy, attention, records 24h | counts | object | Platform health | internal | — |
| W03 Connected tools | Integration registry | category, tool, feeds[], method, lastSyncAt, status | array | Platform | internal | Auth model per vendor (OAuth / API keys) |
| + Add integration | Available connectors, auth flow | connector list | array | Platform | — | Onboarding workflow |

---

## 3. Cross-cutting backend requirements (for Phase 1)

- **Monthly snapshots** — the board view is month-based; trends need immutable month-end snapshots, not just live values.
- **Tenancy** — customer selector implies Consltek staff see many customers; customers see only their own.
- **Freshness metadata** — every widget should know its source's `lastSyncAt` and status to show stale-data warnings (Backup "Delayed · 6 hrs").
- **Correlation** — device identity resolution across LANSweeper, ConnectWise, CrowdStrike and Nodeware underpins coverage and patch metrics.
- **Authored content** — narrative, decisions, upcoming activities, driver text, recommendations appear to be vCISO-authored; needs a content store.

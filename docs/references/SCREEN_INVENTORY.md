# Screen Inventory

Every screen, widget, chart, table, filter and control extracted from the Stage A prototype.
IDs (`S01-W03`) are stable and referenced by `DATA_DICTIONARY.md`, `FUTURE_INTEGRATIONS.md` and `SCREEN_STATUS.md`.

Conventions: **RAG** = Green/Amber/Red status pill. "Pill" = small status badge. All values are prototype sample data for *[CUSTOMER NAME] · November 2026*.

| ID | Screen | Level | Nav item | Proposed route |
|---|---|---|---|---|
| S01 | Executive Overview | 1 | Executive Overview | `/` |
| S02 | Consltek Security Score | 2 | — (from S01) | `/security-score` |
| S03 | Protection Controls | 1 | Protection Controls | `/protection-controls` |
| S04 | Patch Compliance | 3 | — (child of S03) | `/protection-controls/patch-compliance` |
| S05 | Human Layer | 1 | Human Layer | `/human-layer` |
| S06 | Detection & Response | 1 | Detection & Response | `/detection-response` |
| S07 | Managed Services | 1 | Managed Services | `/managed-services` |
| S08 | Compliance & Governance | 1 | Compliance | `/compliance` |
| S09 | Integrations & Data Sources | 1 | Integrations | `/integrations` |

---

## Global elements (all screens)

### G-HEADER — Application header
- Brand mark + "CONSLTEK" wordmark; product descriptor "Customer Security & Managed Services Dashboard" (S01 only).
- Drill-down screens: breadcrumb (e.g. `Executive Overview / Protection Controls / Patch Compliance`) + large page title in place of descriptor.
- Right-side controls vary by screen (listed per screen).
- Primary CTA: **Export board report** (S01) or **← Back to overview** (all others).

### G-NAV — Primary navigation (7 items)
Executive Overview · Protection Controls · Human Layer · Detection & Response · Managed Services · Compliance · Integrations. Active item highlighted. Absent on S04 (see OPEN_QUESTIONS Q-07). No item active on S02.

### G-FOOTER
- S01: "Prepared by Consltek vCISO · Presented to [Executive / Board]" + RAG legend "Green = at target · Amber = below target, improving · Red = below target, not improving".
- Others: "[CUSTOMER NAME] · November 2026 · Sample data" + "Prepared by Consltek vCISO". (S04 shows no footer.)

### G-PROVENANCE — "How these metrics are built" strip
Appears at the top of S03, S05, S06, S07, S08 (text list of source categories and what each provides). S04 shows a formula variant; S09 a full diagram.

---

## S01 — Executive Overview

**Purpose:** One-page monthly board scorecard: overall posture, 9 key metrics vs targets, risks, services, compliance, and decisions leadership must make.
**Primary user:** Customer executive / board, presented by vCISO.
**Hierarchy:** Score → Pillars → 3-box summary + plain-English narrative → 9 metrics → trends → additional indicators → services / vulns / compliance → decisions + upcoming → data sources.

### Header controls
| Control | Type | Value | Intended behaviour |
|---|---|---|---|
| Sample data | Badge (non-interactive) | "Sample data" | Indicates mock dataset |
| Customer selector | Dropdown | "[CUSTOMER NAME] ▾" | Switch customer; all data reloads |
| Period selector | Dropdown | "November 2026 ▾" | Switch reporting month; all data reloads |
| Export board report | Primary button | — | Produce board-ready report (docx Appendix D structure). Phase 0: simulate (see Q-04) |

### Widgets

**S01-W01 · Consltek Security Score (hero)**
- Donut/ring gauge: **82** "out of 100".
- Eyebrow "CONSLTEK SECURITY SCORE"; headline band label "Strong posture".
- Narrative: "Up **+6 pts** this quarter, driven by full MFA coverage and faster critical patching."
- Inline stats: Peer median **71** · Target **85** · Last quarter **76**.
- Mini column chart — see chart spec C01.
- Link "How this score is calculated →" → S02.

**S01-W02 · Score by pillar** — header "Weight · Score".
| Pillar | Weight | Score | Bar colour |
|---|---|---|---|
| Identity & Access | 20% | 94 | at/above target |
| Endpoint Protection | 15% | 92 | at/above |
| Vulnerability & Patch | 20% | 78 | below |
| Human Risk | 15% | 72 | below |
| Detection & Response | 15% | 88 | at/above |
| Governance & Resilience | 15% | 69 | below |
Note: "Gold = at or above pillar target · Teal = below target. Scored using the Consltek methodology from integrated tool data." (Pillar targets not given — Q-12.)

**S01-W03 · Summary tiles (3)**
- **6 of 9** Metrics at target — pill "On target".
- **8 of 9** Metrics improving — "↑ vs October".
- **3 of 9** Need attention — pill "All improving" (amber).

**S01-W04 · This month in plain English** — narrative paragraph: MFA reached 100% and critical patches closed within 72h; high-severity patching and phishing clicks still below target; leadership asked to decide on legacy ERP upgrade (item 1).

**S01-W05 · Monthly security metrics (9 metric cards)** — header "Monthly security metrics", hint "Select any metric to drill down".
Each card: title · RAG pill · value · "Target … · context" · 12-month sparkline · source chips.

| Group | Metric | Value | Status | Target · context | Sparkline | Source chips | Drill target |
|---|---|---|---|---|---|---|---|
| Protection controls | MFA adoption | 100% | Green | Target 100% · 412 of 412 accounts | rising | Identity provider | S03 |
| | Patch compliance · critical (72h) | 96% | Green | Target 95%+ · 4 open criticals, 1 SLA miss | rising | Vuln management, RMM | S04 |
| | Patch compliance · high (7d) | 87% | Amber | Target 90%+ · 23 open highs, trending up | rising | Vuln management, RMM | S04 |
| | EDR coverage | 100% | Green | Target 100% · 412 endpoints enrolled | flat-high | EDR / XDR, RMM | S03 |
| Human layer | Phishing click rate | 6.2% | Amber | Target <5% · was 18% a year ago | falling (good) | Security awareness | S05 |
| | Training completion | 97% | Amber | Target 100% · 11 employees overdue | rising | Security awareness | S05 |
| | Suspicious emails reported | 41 | Green | Target: increasing · up from 29 | rising | Email security | S05 |
| Detection & response | Mean time to detect | 3.2 hrs | Green | Target <24 hrs · MTTR 1.4 hrs | falling (good) | SIEM / MDR | S06 |
| | Security incidents | 0 breaches | Green | 2 policy violations · 1 near-miss | 12-month mini columns, current highlighted | SIEM / MDR, PSA | S06 |

Drill targets are inferred (Q-05).

**S01-W06 · 12-month trend** — eyebrow "12-MONTH TREND", headline "Protection controls are trending to target". Chart C02.

**S01-W07 · Phishing click rate · 12 months** — headline "18% → 6.2%". Chart C03. Footnote "Highest department: **Finance, 11%**".

**S01-W08 · Additional risk indicators (6 tiles)** — the extra metrics from the xlsx.
| Tile | Value | Context |
|---|---|---|
| Backup success | 99.2% | Last restore test passed Oct 28 |
| Dark web exposures | 2 | Credentials reset in 4 hrs (alert colour) |
| Privileged accounts | 14 | ↓ 3 since last review (positive colour) |
| Unmanaged devices found | 7 | 5 onboarded, 2 under review |
| Cyber insurance readiness | 11 / 12 | Missing: privileged access mgmt |
| Email threats blocked | 3,184 | 27 malicious attachments |
Clickability not indicated (Q-05).

**S01-W09 · Managed services · November** — link "Service details →" → S07.
- SLA met **97.8%** · First response **11 min** · Satisfaction **4.8/5** · Tickets opened/resolved **186 / 179** · Avg resolution **3.6 hrs** · Critical system uptime **99.97%**.
- "412 managed endpoints · 98.6% online" + stacked bar C04 (Windows 318 / macOS 71 / Servers 23).

**S01-W10 · Vulnerability exposure** — link "Open patch drill-down →" → S04.
- Severity tiles: **4** Critical · **23** High · **118** Medium · **301** Low.
- "Age of open critical + high findings" bar list C05.

**S01-W11 · Compliance & framework alignment** — link "Delivered through Consltek GRC as a Service · Details →" → S08.
- Progress bars: NIST CSF 2.0 **74%** · CIS Controls v8 · IG2 **81%** · SOC 2 readiness **62%** · Policies reviewed this year **18 / 22**.

**S01-W12 · Decisions needed from leadership** — headline "3 open items". Table T01.

**S01-W13 · Upcoming · next 90 days** — date-tile list:
| Date | Activity | Action |
|---|---|---|
| JAN 20 | Annual penetration test | Action: approve scope and budget |
| FEB 12 | Cyber insurance renewal | Action: review coverage adequacy |
| MAR 05 | Incident response tabletop | Action: confirm executive attendance |

**S01-W14 · Connected data sources** — "Metrics refresh every 15 minutes · Manage integrations →" (→ S09). Chips with status dot + last sync:
Vulnerability mgmt 12 min ago · RMM 4 min · EDR / XDR 2 min · Identity provider 9 min · Email security 6 min · Security awareness 1 hr · SIEM / MDR 1 min · PSA / ticketing 3 min · **Backup — Delayed · 6 hrs** (amber) · Dark web monitoring 1 hr.

### Charts
| ID | Chart | Type | X | Y | Fields | Units | Range | Notes |
|---|---|---|---|---|---|---|---|---|
| C01 | Score history (mini) | Column | Quarter (Q3'25→Q4'26, 6 bars) | Score (no axis) | quarter, score | points | 6 quarters | Current quarter highlighted; values 64,68,71,74,76,82 |
| C02 | Protection controls trend | Multi-line | Month (Dec→Nov) | % (60–100) | month, mfaPct, patchCriticalPct | % | 12 months | Series: MFA %, Patch % (critical); dashed 95% target; end-point markers |
| C03 | Phishing click rate | Column | Month (Dec'25→Nov'26) | % (no axis) | month, clickRatePct | % | 12 months | Dashed 5% target; current bar highlighted |
| C04 | Managed endpoints by OS | Stacked bar (100%) | — | count | os, count | devices | current | Windows 318, macOS 71, Servers 23 |
| C05 | Age of open crit+high findings | Horizontal bar list | count | age bucket | bucket, count | findings | current | <7d 16 · 7–30d 8 · 30–90d 2 · >90d 1 (alert colour) |
| C06–C14 | Metric sparklines | Sparkline (C14 = mini columns) | Month | value | month, value | per metric | 12 months | No axes; trend direction only |

### Tables
**T01 · Decisions needed from leadership** — columns: `#` · Item · Recommended action · Owner · Decide by (date pill; red when imminent/overdue).
| # | Item | Recommended action | Owner | Decide by |
|---|---|---|---|---|
| 1 | Legacy ERP servers can't take high-severity patches without a vendor upgrade | Approve ERP upgrade budget of [AMOUNT] | CFO | Dec 18 (red) |
| 2 | Finance team phishing click rate is 11%, well above the 5% target | Approve targeted training for Finance | HR Director | Jan 8 |
| 3 | Insurance renewal requires privileged access management | Approve PAM rollout before renewal | CEO | Jan 15 |

### Workflows
1. Board reviews score → pillar breakdown → reads plain-English summary → scans 9 metrics → drills into an amber metric.
2. Leadership reviews decisions table, cross-references score impact (S02-W04).
3. vCISO exports board report before meeting.
4. Consltek staff switches customer / month to prepare reports.

---

## S02 — Consltek Security Score

**Purpose:** Explain the score: band, history, how it's built, what would raise it, how it compares to peers.
**Entry:** S01-W01 "How this score is calculated →". Breadcrumb `Executive Overview / Consltek Security Score`.
**Header controls:** Period dropdown "Q4 2026 ▾" (quarterly) · "← Back to overview".

**S02-W01 · Score hero** — "CONSLTEK SECURITY SCORE · Q4 2026"; **82** / 100 · Strong; "Up 6 points this quarter and 18 points since Consltek onboarding (Q3 2025). 3 points from the Advanced band."
- Band scale: **Critical 0–49 · Developing 50–69 · Strong 70–84 · Advanced 85–100** (current band emphasised).
- "Points earned by pillar" segmented bar C15: Identity 18.8 · Endpoint 13.8 · Vuln & Patch 15.6 · Human 10.8 · Detection 13.2 · Governance 10.4 · Not yet earned 17.4.
- "Next quarterly score review: January 2027".

**S02-W02 · Score history** — headline "Steady climb toward the 85 target". Chart C16.

**S02-W03 · How the score is built** — headline "Six weighted pillars, scored from live tool data". Table T02.

**S02-W04 · What would raise the score** — headline "Estimated impact of open actions".
| Impact | Action | Linked to |
|---|---|---|
| +3.0 | Upgrade legacy ERP so high-severity patches can be applied | Leadership item 1 |
| +2.0 | Roll out privileged access management (PAM) | Leadership item 3 |
| +1.5 | Targeted phishing training for Finance | Leadership item 2 |
| +1.5 | Complete BCP/DR plan review and restore test | Consltek vCISO |
| +0.5 | Retire SMS as an MFA method | Consltek SOC |
Footer: "Completing all five moves the score to about 90 (Advanced)."

**S02-W05 · Peer benchmark** — "Mid-market manufacturing, 120–500 employees". Bar list C17: This customer 82 · Top quartile 86 · Peer median 71 · Bottom quartile 58. Note "Benchmark drawn from Consltek-managed customers of similar size and industry. [VERIFY SOURCE BEFORE CLIENT USE]".

**S02-W06 · Methodology notes** — text: scores refresh daily from connected tools; each pillar combines coverage, effectiveness and timeliness; weights follow Consltek's proprietary methodology, reviewed with the client annually.

| ID | Chart | Type | X | Y | Fields | Units | Range | Notes |
|---|---|---|---|---|---|---|---|---|
| C15 | Points by pillar | Segmented horizontal bar (sum 100) | points | — | pillar, points | points | current quarter | Includes "not yet earned" remainder |
| C16 | Score history | Line with markers + data labels | Quarter Q3'25→Q4'26 | Score 55–100 | quarter, score | points | 6 quarters | Reference lines: 85 target (dashed), peer median 71 (dotted) |
| C17 | Peer benchmark | Horizontal bar list | score | cohort | cohort, score | points | current | Customer bar emphasised |

**T02 · Pillar build-up** — Pillar · Weight · Score · Points · Data sources · Biggest driver this quarter
| Pillar | Weight | Score | Points | Data sources | Biggest driver |
|---|---|---|---|---|---|
| Identity & Access | 20% | 94 | 18.8 | Identity provider, PAM | MFA at 100%; 14 privileged accounts |
| Endpoint Protection | 15% | 92 | 13.8 | EDR / XDR, RMM | Full EDR coverage; 5 agents outdated |
| Vulnerability & Patch | 20% | 78 | 15.6 | Vuln management, RMM | Legacy ERP high-severity backlog |
| Human Risk | 15% | 72 | 10.8 | Security awareness, email security | Finance click rate 11% |
| Detection & Response | 15% | 88 | 13.2 | SIEM / MDR, PSA | MTTD 3.2 hrs, no breaches |
| Governance & Resilience | 15% | 69 | 10.4 | GRC, backup, policies | BCP/DR plan overdue for review |

---

## S03 — Protection Controls

**Purpose:** Identity, endpoint and patching controls in detail.
**Entry:** Nav tab; S01 metric cards (MFA, EDR). Breadcrumb `Executive Overview / Protection Controls`.
**Header controls:** "All device groups ▾" · "Last 30 days ▾" · "← Back to overview".
**Provenance:** Identity provider (MFA, conditional access) · EDR / XDR (endpoint coverage, threats) · RMM (device inventory) · Vulnerability management + RMM (patching).

**S03-W01 · KPI tiles (6)**
| Label | Value | Context | Pill |
|---|---|---|---|
| MFA adoption | 100% | 412 of 412 user accounts | Target 100% (green) |
| EDR coverage | 100% | 412 endpoints protected | Target 100% (green) |
| Critical patches · 72h | 96% | 4 open criticals | Target 95%+ (green) |
| High patches · 7d | 87% | 23 open highs | Target 90%+ (amber) |
| Privileged accounts | 14 | Down 3 since last review | Reviewed Nov 12 (neutral) |
| Unmanaged devices | 7 | Found by network discovery | 2 under review (amber) |

**S03-W02 · Identity & access — "How users sign in"** — bar list C18; alert "11% of users still rely on SMS or phone call. These methods can be phished. Recommend moving them to the app or passkeys." Sub-stats: Conditional access policies **12** · Risky sign-ins blocked **37** · MFA exceptions **2**.

**S03-W03 · Endpoint protection — "Agent health across 412 endpoints"** — stacked bar C19 (Healthy 405 · Agent outdated 5 · Not reporting 2); bar list C20 by device type (Windows workstations 318 · macOS workstations 71 · Servers 23). Sub-stats: Threats blocked **14** · Devices isolated **1** · Tamper attempts **0**.

**S03-W04 · Patching — "Critical and high patches against SLA"** — link "Open patch drill-down →" → S04. Bullet bars C21: Critical · within 72h 96% (target 95) · High · within 7 days 87% (target 90). Note "Legacy ERP servers hold 14 of the 23 open high-severity findings."

**S03-W05 · Exceptions on record** — table T03.

| ID | Chart | Type | X | Y | Fields | Units | Notes |
|---|---|---|---|---|---|---|---|
| C18 | Sign-in methods | Horizontal bar list | % of users | method | method, pct, riskLevel | % | Authenticator app (push) 71 · Passkey/FIDO2 18 · SMS code 9 (risk) · Phone call 2 (risk) |
| C19 | Agent health | Stacked bar | count | — | state, count | endpoints | Healthy / Agent outdated / Not reporting |
| C20 | Endpoints by type | Horizontal bar list | count | device type | type, count | endpoints | — |
| C21 | Patch SLA | Bullet bars with target marker | % | severity | severity, pct, target | % | — |

**T03 · Exceptions on record** — Account / Device · Exception · Compensating control · Review by (pill)
| Account / Device | Exception | Compensating control | Review by |
|---|---|---|---|
| svc-erp-sync | No MFA (service account) | IP-restricted, vaulted password | Mar 2027 (ok) |
| svc-scanner | No MFA (service account) | Network-segmented, read-only | Mar 2027 (ok) |
| ERP-APP-01 | Patch deferred | Isolated VLAN, extra monitoring | Dec 18 (urgent) |

---

## S04 — Patch Compliance (3rd level)

**Purpose:** Operational detail behind the two patch metrics; identifies which devices breach SLA.
**Entry:** S01-W10 link, S03-W04 link, S01 patch metric cards. Breadcrumb `Executive Overview / Protection Controls / Patch Compliance`. Title "Patch compliance drill-down".
**Header controls:** "All device groups ▾" · "Last 90 days ▾" · "← Back to overview". **No nav bar in prototype.**
**Provenance formula:** *Vulnerability management* finds missing patches and severity **+** *RMM* confirms deployment and device status **=** *% of findings closed within SLA* (critical 72h, high 7d).

**S04-W01 · KPI tiles (5)**: Critical within 72h **96%** (Target 95%+, green) · High within 7 days **87%** (Target 90%+, amber) · Patches deployed (Nov) **2,946** across 412 endpoints · Failed installs **38** — 31 auto-retried successfully · Pending reboot **19** — Users notified.

**S04-W02 · Compliance by device group** — chart C22; alert "Legacy ERP servers account for 14 of the 23 open high-severity findings. See leadership item 1."

**S04-W03 · Weekly critical patch SLA · last 13 weeks** — chart C23; caption "Sep 1 … Gold = met 95% target … Nov 30".

**S04-W04 · Open critical & high findings past or near SLA** — "Top 8 of 27"; button **Export CSV**. Table T04.

| ID | Chart | Type | X | Y | Fields | Units | Range | Notes |
|---|---|---|---|---|---|---|---|---|
| C22 | Compliance by device group | Grouped horizontal bars | % | device group | group, criticalPct, highPct | % | selected range | Series Critical / High; vertical dashed 90% target (see I-2) |
| C23 | Weekly critical patch SLA | Column | Week (13) | % (no axis) | weekStart, pct, metTarget | % | 13 weeks | Bars coloured met / missed vs 95% target line |

**T04 · Open critical & high findings** — Device · Group · Missing update · Severity (pill) · Age · SLA (pill: Breached / Due in N days / On track) · Status
| Device | Group | Missing update | Severity | Age | SLA | Status |
|---|---|---|---|---|---|---|
| ERP-APP-01 | Legacy ERP | OS cumulative update (Nov) | Critical | 104 days | Breached | Blocked: vendor upgrade |
| ERP-DB-02 | Legacy ERP | Database engine security patch | Critical | 4 days | Breached | Compensating control applied |
| FS-03 | Production servers | OS cumulative update (Nov) | Critical | 2 days | Due in 1 day | Scheduled Sat 2:00 AM |
| WS-FIN-117 | Workstations · Windows | Browser security update | Critical | 1 day | On track | Pending reboot |
| ERP-APP-02 | Legacy ERP | Runtime framework update | High | 46 days | Breached | Blocked: vendor upgrade |
| MAC-ENG-22 | Workstations · macOS | macOS security response | High | 9 days | Breached | Device offline 8 days |
| FW-EDGE-01 | Network devices | Firmware update | High | 5 days | Due in 2 days | Change window approved |
| WS-OPS-044 | Third-party apps | PDF reader update | High | 3 days | On track | Deploying via RMM |
"Top 8 of 27" implies a full list of 27 exists (Q-10). Sorting/pagination not shown.

---

## S05 — Human Layer

**Purpose:** Phishing resilience, reporting culture and training compliance.
**Entry:** Nav tab; S01 human-layer metric cards. Breadcrumb `Executive Overview / Human Layer`.
**Header controls:** "All departments ▾" · "Last 12 months ▾" · "← Back to overview".
**Provenance:** Security awareness platform (phishing simulations, training) · Email security (user-reported messages, threats blocked).

**S05-W01 · KPI tiles (5)**
| Label | Value | Context | Pill |
|---|---|---|---|
| Phishing click rate | 6.2% | Was 18% a year ago | Target <5% (amber) |
| Report rate | 38% | Users who reported the test email | Up from 21% (green) |
| Training completion | 97% | 11 employees overdue | Target 100% (amber) |
| Suspicious emails reported | 41 | Up from 29 last month | Higher is better (green) |
| Repeat clickers | 4 | Clicked 2+ of last 3 tests | Coaching scheduled (amber) |

**S05-W02 · Click rate by department — "Finance needs targeted training"** — chart C24; "Dashed line marks the 5% target."

**S05-W03 · Report rate · 12 months — "More people are reporting, not just avoiding clicks"** — chart C25; caption "% of users who reported the simulated phish".

**S05-W04 · Phishing simulations — "Last 4 campaigns"** — table T05.

**S05-W05 · Training status — "11 employees overdue"** — overdue by department bar list C26 (Finance 4 · Sales 4 · Operations 3); note "Reminders sent Dec 1. Managers copied on Dec 8 if still incomplete."; module completion list: Annual security awareness **97%** · New-hire onboarding module **100%** · Finance: payment fraud module **62%**.

| ID | Chart | Type | X | Y | Fields | Units | Range | Notes |
|---|---|---|---|---|---|---|---|---|
| C24 | Click rate by department | Horizontal bar list + target line | % | department | department, clickRatePct | % | selected range | Finance 11.0 (red) · Sales 8.4 · Operations 6.1 (amber) · Executive team 4.0 · Engineering 3.2 · HR 2.5 (ok); 5% target line |
| C25 | Report rate | Column with data labels | Month Dec'25→Nov'26 | % | month, reportRatePct | % | 12 months | 21,22,24,25,27,28,30,31,33,35,36,38; current highlighted |
| C26 | Training overdue by dept | Horizontal bar list | count | department | department, overdueCount | employees | current | coloured by severity |

**T05 · Phishing simulations** — Month · Theme · Sent · Clicked · Reported · Result (pill)
| Month | Theme | Sent | Clicked | Reported | Result |
|---|---|---|---|---|---|
| Nov | Overdue invoice | 412 | 6.2% | 38% | Above target |
| Oct | Shared document | 410 | 6.8% | 36% | Above target |
| Sep | Payroll update | 408 | 7.5% | 35% | Above target |
| Aug | Package delivery | 405 | 8.3% | 33% | Above target |
("Above target" = click rate above 5% — negative; see I-7 / Q-14.)

---

## S06 — Detection & Response

**Purpose:** How fast threats are found and contained; what reached incident level.
**Entry:** Nav tab; S01 MTTD / Incidents cards. Breadcrumb `Executive Overview / Detection & Response`.
**Header controls:** "Last 30 days ▾" · "← Back to overview".
**Provenance:** SIEM / MDR (events, alerts, investigations, response times) · EDR / XDR (endpoint detections) · PSA (incident tickets) · Dark web monitoring (exposed credentials).

**S06-W01 · KPI tiles (5)**
| Label | Value | Context | Pill |
|---|---|---|---|
| Mean time to detect | 3.2 hrs | Target <24 hrs | Down from 9.6 (green) |
| Mean time to respond | 1.4 hrs | Detection to containment | Target <4 hrs (green) |
| Confirmed breaches | 0 | Last 12 months | On target (green) |
| Incidents this month | 3 | 2 policy violations, 1 near-miss | All closed (neutral) |
| Dark web exposures | 2 | Credentials found and reset | Reset in 4 hrs (amber) |

**S06-W02 · Alert funnel · November — "From 1.24 million events to 3 incidents"** — chart C27; note "94% of alerts were resolved automatically or triaged as benign by the SOC."

**S06-W03 · Detection coverage — "Mapped to MITRE ATT&CK tactics"** — heat tiles C28; note "Defense evasion is the weakest area. Recommend enabling script-block logging on servers."

**S06-W04 · Incident log · November — "3 incidents, all contained"** — table T06.

| ID | Chart | Type | Fields | Units | Notes |
|---|---|---|---|---|---|
| C27 | Alert funnel | Funnel (stepped horizontal bars, log-ish not to scale) | stage, count | events | 1.24M security events collected → 312 alerts raised → 18 investigated by Consltek SOC → 3 confirmed incidents |
| C28 | ATT&CK coverage | Heat-tile grid (4×2) | tactic, coveragePct, band | % | Initial access 92 · Execution 88 · Persistence 81 · Privilege escalation 76 · Defense evasion 70 · Credential access 84 · Lateral movement 79 · Exfiltration 73. Bands: 85%+ / 75–84% / below 75% |

**T06 · Incident log** — Date · Type · What happened · Severity (pill) · Time to contain · Status (pill)
| Date | Type | What happened | Severity | Time to contain | Status |
|---|---|---|---|---|---|
| Nov 6 | Policy violation | USB storage device used on a Finance workstation; blocked by device control | Low | 22 min | Closed |
| Nov 14 | Near-miss | Credential-phishing email clicked; sign-in stopped by MFA, password reset | Medium | 48 min | Closed |
| Nov 21 | Policy violation | Company files uploaded to an unapproved file-sharing site; access revoked | Low | 1.9 hrs | Closed |

---

## S07 — Managed Services

**Purpose:** Service-desk performance, uptime, backup, projects and device lifecycle — the MSP "value delivered" view.
**Entry:** Nav tab; S01-W09 "Service details →". Breadcrumb `Executive Overview / Managed Services`.
**Header controls:** "Last 30 days ▾" · "← Back to overview".
**Provenance:** PSA / ticketing (tickets, SLAs, satisfaction) · RMM (devices, uptime, lifecycle) · Backup platform (job success, restore tests).

**S07-W01 · KPI tiles (6)**
| Label | Value | Context | Pill |
|---|---|---|---|
| SLA met | 97.8% | Target 95% | On target |
| First response | 11 min | Average, all priorities | — |
| Avg resolution | 3.6 hrs | Down from 4.1 hrs | Improving |
| Satisfaction | 4.8 / 5 | 142 survey responses | On target |
| Tickets opened / resolved | 186 / 179 | Open backlog: 22 | — |
| Critical system uptime | 99.97% | Target 99.9% | On target |

**S07-W02 · Tickets by category — "186 tickets opened in November"** — bar list C29.

**S07-W03 · SLA by priority** — table T07.

**S07-W04 · Critical system uptime** — list with "Met" pills: ERP **99.95%** · Email & collaboration **100%** · File server **99.98%** · Remote access / SASE **99.99%** · Website **99.97%**. "Target 99.9% for each system."

**S07-W05 · Backup & recovery** — Job success **99.2%** · Protected systems **41** · Last restore test **Oct 28**. Note "1 job delayed 6 hrs on Nov 29 (file server); re-ran successfully. Recovery time objective: 4 hrs. Last test restored in 2.1 hrs."

**S07-W06 · Projects & roadmap** — progress bars + status pills: Windows 11 migration 72% · on track · SASE rollout 40% · on track · PAM rollout — Awaiting approval (0%) · Backup restore testing (quarterly) — 3 of 4 done.

**S07-W07 · Device lifecycle** — Past warranty **23** · OS near end of support **6** · Due for refresh in 2027 **58** · Avg device age **3.4 yrs**.

| ID | Chart | Type | Fields | Units | Notes |
|---|---|---|---|---|---|
| C29 | Tickets by category | Horizontal bar list | category, count | tickets | User access & accounts 48 · Software & apps 42 · Hardware 31 · Onboarding/offboarding 24 · Security requests 22 · Network & connectivity 19 (colour semantics unclear — I-10) |

**T07 · SLA by priority** — Priority · Response target · Avg response · Resolution target · Met (pill)
| Priority | Response target | Avg response | Resolution target | Met |
|---|---|---|---|---|
| P1 · Critical | 15 min | 9 min | 4 hrs | 100% |
| P2 · High | 1 hr | 24 min | 8 hrs | 98% |
| P3 · Medium | 4 hrs | 1.6 hrs | 2 days | 97% |
| P4 · Low | 1 business day | 5 hrs | 5 days | 97% |

---

## S08 — Compliance & Governance

**Purpose:** Framework alignment, risk register, policy currency and vendor risk (Consltek GRC-as-a-Service).
**Entry:** Nav tab "Compliance"; S01-W11 "Details →". Breadcrumb `Executive Overview / Compliance`.
**Header controls:** "All frameworks ▾" · "← Back to overview".
**Provenance:** Consltek GRC as a Service (control assessments, evidence, policies, risk register, vendor reviews) plus automated control checks from connected tools.

**S08-W01 · KPI tiles (5)**
| Label | Value | Context | Pill |
|---|---|---|---|
| NIST CSF 2.0 | 74% | Controls in place | Target 85% by Q3 2027 (neutral) |
| CIS Controls v8 · IG2 | 81% | 107 of 130 safeguards | — |
| SOC 2 readiness | 62% | Evidence 214 of 345 items | Audit window Q4 2027 (amber) |
| Policies current | 18 / 22 | 4 due or overdue | 1 overdue (amber) |
| Cyber insurance controls | 11 / 12 | Missing: PAM | Renewal Feb 12 (amber) |

**S08-W02 · NIST CSF 2.0 by function — "Recover and Govern are the gaps"** — chart C30; "Dashed line marks the 85% target."

**S08-W03 · Risk register — "Open risks by likelihood and impact"** — heatmap C31; note "Rows: likelihood · Columns: impact · 16 open risks. Top risk: legacy ERP cannot be patched."

**S08-W04 · Policy library** — table T08.

**S08-W05 · Third-party risk — "38 vendors on record"** — progress bars: Critical vendors assessed **7 / 9** · High vendors assessed **7 / 12** · Contracts with security terms **32 / 38**. Note "2 critical vendors have no current SOC 2 report on file."

| ID | Chart | Type | X | Y | Fields | Units | Notes |
|---|---|---|---|---|---|---|---|
| C30 | NIST CSF by function | Horizontal bar list + target line | % | function | function, pct | % | Govern 68 · Identify 76 · Protect 82 · Detect 79 · Respond 74 · Recover 65; 85% target |
| C31 | Risk heatmap | 3×3 matrix | Impact (Low/Med/High) | Likelihood (Low/Med/High) | likelihood, impact, count | risks | High-L: –,–,1 · Med-L: 2,3,1 · Low-L: 5,4,– (16 total); cell colour by risk severity |

**T08 · Policy library** — Policy · Owner · Last reviewed · Status (pill)
| Policy | Owner | Last reviewed | Status |
|---|---|---|---|
| Business continuity & DR plan | COO | Sep 2025 | Overdue |
| Incident response plan | Consltek vCISO | Jan 2026 | Due Jan 2027 |
| Vendor management | CFO | Feb 2026 | Due Feb 2027 |
| Data retention | Legal | Feb 2026 | Due Feb 2027 |
| Access control | IT Director | Aug 2026 | Current |
| Acceptable use | HR Director | Oct 2026 | Current |
(6 of 22 policies shown — Q-10.)

---

## S09 — Integrations & Data Sources

**Purpose:** Show where every number comes from, and the health of each data connection. Builds trust in the score.
**Entry:** Nav tab; S01-W14 "Manage integrations →". Breadcrumb `Executive Overview / Integrations`.
**Header controls:** "All sources ▾" · "← Back to overview".

**S09-W01 · How data flows — "Customer tools → Consltek platform → score and dashboard"** — flow diagram:
1. 9 source tiles: Vulnerability mgmt (Findings, severity) · RMM (Devices, patches, uptime) · EDR / XDR (Coverage, threats) · Identity provider (MFA, sign-ins) · Email & awareness (Phishing, training) · SIEM / MDR (Alerts, incidents) · PSA (Tickets, SLAs) · Backup (Jobs, restores) · GRC (Controls, policies)
2. → **Consltek data platform** — "Collects via API every 15 min, normalizes, keeps 24 months" + **Correlation** — "e.g. vuln findings matched to RMM device records"
3. → **Consltek Security Score engine** — "Weights 6 pillars, scores daily"
4. → **This dashboard** — "Executive view + drill-downs, monthly board report"

**S09-W02 · KPI tiles (4)**: Connected sources **10** — Across 9 tool categories (All authorized) · Healthy **9** — Synced in the last hour · Needs attention **1** — Backup sync delayed (Ticket open) · Records processed **1.31M** — Last 24 hours.

**S09-W03 · Connected tools — "What each source feeds"** — button **+ Add integration**. Table T09.

**T09 · Connected tools** — Category · Tool · Feeds these metrics · Method · Last sync · Status (pill)
| Category | Tool | Feeds these metrics | Method | Last sync | Status |
|---|---|---|---|---|---|
| Vulnerability management | [TOOL NAME] | Patch compliance, vulnerability exposure, score: Vuln & Patch | API | 12 min ago | Healthy |
| RMM | [TOOL NAME] | Patch deployment, endpoints, uptime, device lifecycle | API | 4 min ago | Healthy |
| EDR / XDR | [TOOL NAME] | EDR coverage, threats blocked, agent health | API | 2 min ago | Healthy |
| Identity provider | [TOOL NAME] | MFA adoption, sign-in methods, risky sign-ins, privileged accounts | API | 9 min ago | Healthy |
| Email security | [TOOL NAME] | Threats blocked, suspicious emails reported | API | 6 min ago | Healthy |
| Security awareness | [TOOL NAME] | Phishing click and report rates, training completion | API | 1 hr ago | Healthy |
| SIEM / MDR | [TOOL NAME] | MTTD, MTTR, alerts, incidents, ATT&CK coverage | API + log stream | 1 min ago | Healthy |
| PSA / ticketing | [TOOL NAME] | Tickets, SLAs, satisfaction, projects | API | 3 min ago | Healthy |
| Backup | [TOOL NAME] | Backup success, restore tests | API | 6 hrs ago | Delayed |
| Dark web monitoring | [TOOL NAME] | Exposed credentials | API | 1 hr ago | Healthy |

---

## Totals

- **9 screens**, **7 primary nav items**, **1 three-level drill-down**.
- **31 charts/visualizations** (C01–C31, incl. 9 sparklines), **9 data tables** (T01–T09), **54 KPI/stat tiles** (36 on drill-downs + 3 summary, 9 metric cards and 6 risk indicators on S01).
- **Dropdown filters:** customer, month, quarter, device groups, time range (30d / 90d / 12m), departments, frameworks, sources.
- **Action buttons:** Export board report, Export CSV, + Add integration, Back to overview, 6 "→" deep links, clickable metric cards.

# Reference Analysis — Stage A (Dashboard Prototype)

Analysed: 2026-12-14 · Source folder: `Combined Dashboard/PROTOTYPE/`

Screen-by-screen detail lives in [`SCREEN_INVENTORY.md`](SCREEN_INVENTORY.md). Routing in [`NAVIGATION_MAP.md`](NAVIGATION_MAP.md). Metric definitions in [`../data/DATA_DICTIONARY.md`](../data/DATA_DICTIONARY.md). Unresolved items in [`OPEN_QUESTIONS.md`](OPEN_QUESTIONS.md).

---

## 1. Source file inventory (12 files)

| # | File | Type | Contents | Used for |
|---|---|---|---|---|
| 1 | `Consltek Dashboard - Executive Overview.png` | Screenshot 2880×5148 (2× retina) | Hub screen: score, pillars, 9 scorecard metrics, trends, risk indicators, services, vulns, compliance, decisions, calendar, data sources | S01 |
| 2 | `… - Security Score Drill-down.png` | 2880×2826 | Score bands, history, pillar build-up table, improvement actions, peer benchmark, methodology | S02 |
| 3 | `… - Protection Controls Drill-down.png` | 2880×1990 | MFA / EDR / patch / privileged / unmanaged KPIs, sign-in methods, agent health, patch SLA, exceptions | S03 |
| 4 | `… - Patch Compliance Drill-down.png` | 2880×2260 | 3rd-level drill: SLA KPIs, compliance by device group, 13-week SLA, findings table + CSV export | S04 |
| 5 | `… - Human Layer Drill-down.png` | 2880×2074 | Phishing, report rate, training, department breakdown, campaigns | S05 |
| 6 | `… - Detection and Response Drill-down.png` | 2880×2060 | MTTD/MTTR, alert funnel, MITRE ATT&CK coverage, incident log | S06 |
| 7 | `… - Managed Services Drill-down.png` | 2880×2028 | Service desk SLAs, tickets, uptime, backup, projects, device lifecycle | S07 |
| 8 | `… - Compliance Drill-down.png` | 2880×2238 | Framework scores, NIST CSF by function, risk heatmap, policy library, third-party risk | S08 |
| 9 | `… - Integrations Drill-down.png` | 2880×2452 | Data-flow diagram, source health KPIs, connected tools table | S09 |
| 10 | `Integration Chart.xlsx` | Spreadsheet (1 sheet, 13 rows) | Metric → real vendor source → calculation | Data dictionary, future integrations |
| 11 | `Integration Chart (1).xlsx` | **Byte-identical duplicate of #10** (same MD5) | — | — |
| 12 | `appendix_d_security_scorecard.docx` | Word template | "Appendix D — Security Scorecard": the monthly board report structure the Executive Overview implements | Content model, status rules, board report export |

**Result:** 9 distinct screens + 2 supporting documents (one duplicated).

## 2. What the product is

A **monthly customer security scorecard delivered by an MSP (Consltek) to a customer's leadership**, presented by a Consltek vCISO. The core story (from the docx): *"what are we actually getting for all this money?"* — it turns invisible security work into a trend line leadership can act on.

Key concepts that appear across every screen:

- **Consltek Security Score** — 0–100 composite of 6 weighted pillars, banded Critical / Developing / Strong / Advanced.
- **9 scorecard metrics** in 3 groups (Protection controls, Human layer, Detection & response), each with a **target** and a **RAG status**.
- **RAG rule** (from docx + prototype footer): Green = at/above target · Amber = below target but improving · Red = below target and not improving (or declining).
- **Leadership decisions** — open items needing an executive decision, linked to score impact.
- **Data provenance** — every metric names the tool category it came from ("How these metrics are built" strips, source chips, connected-sources panel). Trust and traceability are first-class features.
- **Multi-customer** — header has a customer selector (Consltek staff view across customers) and a "Sample data" badge.
- **Reporting period** — month (November 2026) on the overview; quarter on the score page; rolling ranges on drill-downs.

## 3. Information architecture

```
Executive Overview (hub, tab 1)
├── Consltek Security Score (drill-down, NOT a tab; from hero link)
├── Protection Controls (tab 2)
│   └── Patch Compliance (3rd level; from Exec vuln card + Protection patching card)
├── Human Layer (tab 3)
├── Detection & Response (tab 4)
├── Managed Services (tab 5)
├── Compliance & Governance (tab 6)
└── Integrations & Data Sources (tab 7)
```

7 top-level navigation items, 9 screens. See `NAVIGATION_MAP.md`.

## 4. Repeated structural patterns (reusable components implied)

| Pattern | Where | Implied component |
|---|---|---|
| App header: logo, product name, breadcrumb + page title, contextual filters, primary CTA | All | `AppHeader`, `Breadcrumbs`, `PageHeader` |
| 7-item primary nav with active state | All except Patch Compliance | `AppNav` / `AppSidebar` |
| "How these metrics are built" provenance strip | S03–S08; formula variant on S04; diagram on S09 | `ProvenanceStrip` (+ formula variant) |
| KPI tile: eyebrow label, big value (+unit), context line, status/target pill | S03–S09 (5–6 per screen) | `StatCard` |
| Scorecard metric card: title, RAG pill, value, target · context, sparkline, source chips | S01 (×9) | `MetricCard` |
| Section card with eyebrow + editorial serif headline ("Finance needs targeted training") | All | `ChartCard` / `SectionCard` |
| Horizontal bar list with value, optional target marker, colour by status | S01, S03, S05, S07, S08 | `BarList` |
| Bullet / progress bar vs target | S03, S04, S07, S08 | `ProgressBar` / `BulletBar` |
| Column chart with highlighted current period + dashed target | S01, S04, S05 | `ColumnChart` |
| Line chart with target + benchmark reference lines | S01, S02 | `LineChart` |
| Stacked / segmented bar with legend | S01, S02, S03 | `StackedBar` |
| Data table with status pills | S01–S09 | `DataTable` + `StatusBadge` |
| Inline alert sentence (red text) calling out the key risk | S03, S04 | `InsightCallout` |
| Footer: customer · period · sample data / prepared by | All | `PageFooter` |

## 5. Narrative & content style (preserve)

The prototype's strongest quality is **editorial, plain-English framing**. Every chart has a takeaway headline ("Protection controls are trending to target", "Recover and Govern are the gaps", "3 incidents, all contained"). Numbers are always paired with targets and context ("was 18% a year ago", "23 open highs, trending up"). We keep this pattern — it serves the non-technical executive audience — while redesigning visuals completely.

## 6. Prototype visual language (documented so we can deliberately *depart* from it)

Navy header band + gold accent CTA, warm off-white page background, white rounded cards with thin borders, condensed uppercase eyebrows, slab/serif headlines, condensed bold numerals, gold/teal/navy data colours, pastel status pills. **None of this is to be reused as-is.** The new identity is defined after Stage B.

## 7. Cross-screen data consistency check

The mock data is largely internally consistent — a good sign that it was designed as one dataset. Verified matches:

- Score 82, last quarter 76 (+6), onboarding Q3'25 = 64 (+18) — S01, S02.
- Pillar weights × scores = points (94×20%=18.8, … sum 82.6 ≈ 82; "not yet earned 17.4" = 100−82.6).
- 27 open critical+high findings = 4 critical + 23 high = age buckets 16+8+2+1 — S01, S04.
- Legacy ERP holds 14 of 23 high findings — S03, S04, decision item 1, top risk in S08.
- 412 accounts / endpoints, Windows 318 + macOS 71 + Servers 23 = 412 — S01, S03, S04.
- Agent health 405 + 5 + 2 = 412 — S03.
- Tickets by category sum to 186 — S07.
- Risk heatmap cells sum to 16 open risks — S08.
- 3 incidents = 2 policy violations + 1 near-miss; 0 breaches — S01, S06.
- Phishing campaign click rates (Aug 8.3, Sep 7.5, Oct 6.8, Nov 6.2) match the 12-month chart — S01, S05.
- Training overdue 4+4+3 = 11 — S05.
- Policies 18/22 with "4 due or overdue" = 1 overdue + 3 due in table — S08.
- Backup delayed 6 hrs (Nov 29 file server job) — S01, S07, S09.

### Inconsistencies found (logged in OPEN_QUESTIONS.md)

| # | Inconsistency | Screens |
|---|---|---|
| I-1 | **Patch compliance definition conflict.** Prototype: "% of findings closed within SLA (critical 72h, high 7d)". Spreadsheet: "% of devices reported in LANSweeper and showing up in Nodeware" (a coverage metric). | S03, S04 vs xlsx |
| I-2 | Compliance-by-device-group legend shows a single **90% target** line but the critical target is 95%. | S04 |
| I-3 | Integrations diagram shows 9 categories incl. **GRC** and a merged "Email & awareness"; the tools table lists 10 tools with **no GRC** row and an extra **Dark web monitoring** row. KPI says "10 across 9 tool categories". | S09 |
| I-4 | MFA shows 100% (412 of 412) while the same area lists **2 MFA exceptions** (service accounts) and 11% of users on SMS/phone. Implies service accounts are excluded from the denominator — needs confirming. | S01, S03 |
| I-5 | Period controls differ: month picker (S01), quarter picker (S02), "Last 30/90 days / 12 months" (others) — yet footers all say "November 2026". | All |
| I-6 | Patch Compliance (S04) has **no primary nav bar**, unlike every other page. | S04 |
| I-7 | "Result: Above target" pills on phishing campaigns mean *click rate above 5% target* (bad) — wording reads as positive. | S05 |
| I-8 | Spreadsheet source names differ from prototype labels (e.g. MFA from "IT Blueprint" vs "Identity provider"; EDR via LANSweeper vs "RMM"). | xlsx vs S01/S03 |
| I-9 | Docx trend tracker includes "Open crit vulns" and "Incidents" series not charted anywhere; docx upcoming activities include an Owner column not shown. | docx vs S01 |
| I-10 | Tickets-by-category bar colours (navy/gold/teal) and NIST function bar colours have no legend — semantics unclear. | S07, S08 |

## 8. Values estimated from pixels

Some chart series have no data labels. Values below were measured from the screenshots and are **estimates** for mock data (marked as such in the data dictionary):

- Phishing click rate, Dec '25 → Nov '26: 18.0, 16.6, 15.0, 14.1, 13.2, 11.0, 10.5, 9.2, 8.3, 7.6, 6.9, 6.2 %
- MFA %, Dec → Nov: 78, 81, 84, 86, 88, 90, 92, 93, 95, 96, 97, 100
- Patch % (critical), Dec → Nov: 82, 84, 83, 87, 88, 90, 91, 93, 92, 94, 95, 96
- Compliance by device group (critical / high): Win 98/93 · macOS 97/91 · Prod servers 94/84 · Legacy ERP 71/42 · Network 100/88 · Third-party apps 95/86
- Weekly critical patch SLA (13 weeks Sep 1–Nov 30): weeks 1–5 and 7 missed 95%, weeks 6 and 8–13 met. Exact values not legible (~88–97%).
- Metric-card sparklines (12 points each): direction only (see inventory).

## 9. Gaps — information not present in references

- Option lists for every filter dropdown (device groups, departments, frameworks, sources, customers, periods).
- Behaviour of "Export board report", "Export CSV", "+ Add integration", clickable metric cards, decision rows.
- Pillar scoring formula (described as proprietary), the 12 cyber-insurance controls, the 130 CIS safeguards, the 345 SOC 2 evidence items.
- Full lists behind "Top 8 of 27" findings, 22 policies, 38 vendors, 16 risks, 14 privileged accounts, 7 unmanaged devices.
- Mobile/tablet layouts (screenshots are desktop only).
- Empty, loading and error states.
- Real tool names (prototype uses `[TOOL NAME]`; the xlsx names some: IT Blueprint, Nodeware, LANSweeper, CrowdStrike, InfoSec, SOC-SIEM, Axcient, BreachOwl, ConnectWise, IronScales / Check Point).

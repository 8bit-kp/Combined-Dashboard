# Navigation Map

Derived from the Stage A prototype. Routes are **proposed** (final naming confirmed in Task 2/4).

## 1. Site map

```
/                                         S01 Executive Overview          [nav 1]
├── /security-score                       S02 Consltek Security Score     [no nav item; child of S01]
├── /protection-controls                  S03 Protection Controls         [nav 2]
│   └── /protection-controls/patch-compliance   S04 Patch Compliance      [3rd level]
├── /human-layer                          S05 Human Layer                 [nav 3]
├── /detection-response                   S06 Detection & Response        [nav 4]
├── /managed-services                     S07 Managed Services            [nav 5]
├── /compliance                           S08 Compliance & Governance     [nav 6]
└── /integrations                         S09 Integrations & Data Sources [nav 7]
```

## 2. Primary navigation (order as in prototype)

| # | Label | Route | Active also on |
|---|---|---|---|
| 1 | Executive Overview | `/` | `/security-score` (proposed — prototype shows none active) |
| 2 | Protection Controls | `/protection-controls` | `/protection-controls/patch-compliance` |
| 3 | Human Layer | `/human-layer` | — |
| 4 | Detection & Response | `/detection-response` | — |
| 5 | Managed Services | `/managed-services` | — |
| 6 | Compliance | `/compliance` | — |
| 7 | Integrations | `/integrations` | — |

## 3. Breadcrumbs

| Screen | Breadcrumb |
|---|---|
| S01 | (none — product descriptor shown) |
| S02 | Executive Overview / Consltek Security Score |
| S03 | Executive Overview / Protection Controls |
| S04 | Executive Overview / Protection Controls / Patch Compliance |
| S05 | Executive Overview / Human Layer |
| S06 | Executive Overview / Detection & Response |
| S07 | Executive Overview / Managed Services |
| S08 | Executive Overview / Compliance |
| S09 | Executive Overview / Integrations |

## 4. In-page deep links (explicit in prototype)

| From | Element | To |
|---|---|---|
| S01-W01 Score hero | "How this score is calculated →" | S02 |
| S01-W09 Managed services | "Service details →" | S07 |
| S01-W10 Vulnerability exposure | "Open patch drill-down →" | S04 |
| S01-W11 Compliance | "Delivered through Consltek GRC as a Service · Details →" | S08 |
| S01-W14 Data sources | "Manage integrations →" | S09 |
| S03-W04 Patching | "Open patch drill-down →" | S04 |
| S04-W02 Device-group alert | "See leadership item 1" (text) | S01-W12 decision #1 (proposed anchor link) |
| All drill-downs | "← Back to overview" | S01 |

## 5. Implied links (inferred — need confirmation, see Q-05)

"Select any metric to drill down" on S01-W05:

| Metric card | Proposed target |
|---|---|
| MFA adoption | S03 (identity section) |
| Patch compliance · critical | S04 |
| Patch compliance · high | S04 |
| EDR coverage | S03 (endpoint section) |
| Phishing click rate | S05 |
| Training completion | S05 (training section) |
| Suspicious emails reported | S05 |
| Mean time to detect | S06 |
| Security incidents | S06 (incident log) |

Other candidates (not marked clickable in prototype): S01-W02 pillar rows → S02; S01-W08 risk indicator tiles → relevant drill-down (Backup → S07, Dark web → S06, Privileged/Unmanaged → S03, Insurance → S08, Email threats → S05); S02-W04 "Leadership item N" → S01 decisions; S09 connected-sources chips → S09 table rows.

## 6. Global state carried across navigation

| State | Scope | Source control |
|---|---|---|
| Selected customer | Global | S01 header "[CUSTOMER NAME] ▾" |
| Reporting period (month) | Global | S01 header "November 2026 ▾" |
| Quarter | S02 | "Q4 2026 ▾" |
| Time range | Per drill-down | "Last 30 days / 90 days / 12 months ▾" |
| Device group / department / framework / source filters | Per drill-down | header dropdowns |

Proposed: customer + period in URL search params (shareable, back-button safe), page filters as local search params. Decision pending Q-06.

## 7. Dead-end / gap check

- No screen exists for: individual device, individual incident, policy detail, vendor list, full findings list (27), full policy list (22), risk register list (16), board report preview, add-integration flow. These are **not** to be invented without approval (Q-10, Q-04).

# Task Tracker

Statuses: Not Started · In Progress · Blocked · Under Review · Completed · Approved
Last updated: 2026-12-19

| Task | Title | Status | Gate |
|---|---|---|---|
| T0 | Reference analysis | **Approved** | Gate 1 passed 2026-12-14 |
| T1 | Design inspiration analysis | **Approved** (direction revised) | Gate 2 passed 2026-12-14 → Dark command center (D-06) |
| T2 | Project foundation | **Completed** | — |
| T3 | Brand identity & design system | **Approved** | Gate 3 passed 2026-12-14 |
| T4 | Application shell | **Completed** | Gate 4 (report & proceed) — shell live on all 9 routes |
| T5 | Reusable component library | **Completed** | — |
| T6 | Dashboard implementation (9 screens) | **Completed** — S01–S09 done | Gate 5 per screen |
| T7 | Interaction & responsive polish | Not Started | — |
| T8 | Final QA | Not Started | Gate 6 |

---

## T0 — Reference analysis

**Objective:** Extract screens, metrics, charts, tables, navigation and data requirements from the 12 Stage A files, without implementing anything.

| # | Subtask | Status | Notes |
|---|---|---|---|
| 0.1 | Inspect workspace | Completed | `COMBINED DASHBOARD CODE/` empty; `PROTOTYPE/` 12 files; `INSPO/` 4 screenshots (not yet reviewed, by design); git not initialized; Node 24.11, npm 11.7, pnpm 10.26 available |
| 0.2 | Inventory 12 files | Completed | 9 screens + xlsx (duplicated, identical MD5) + docx template |
| 0.3 | Extract all 9 screens at full resolution | Completed | Screenshots tiled to ~1× CSS resolution for legibility; every widget read |
| 0.4 | Extract xlsx + docx | Completed | Metric→vendor mapping; Appendix D scorecard structure |
| 0.5 | Cross-screen consistency check | Completed | 12 consistency matches verified; 10 inconsistencies logged |
| 0.6 | Write reference docs | Completed | See files below |
| 0.7 | Present summary, request Stage B | Completed | User answered P1 questions; remaining recommendations accepted (D-04) |
| 0.8 | Initialise git + first checkpoint | Completed | D-03 |

**Files created:** `CLAUDE.md`, `docs/README.md`, `docs/project/PROJECT_CONTEXT.md`, `docs/references/{REFERENCE_ANALYSIS, SCREEN_INVENTORY, NAVIGATION_MAP, OPEN_QUESTIONS}.md`, `docs/data/{DATA_DICTIONARY, FUTURE_INTEGRATIONS}.md`, `docs/development/{TASK_TRACKER, SCREEN_STATUS}.md`.

**Verification:**
- [x] All 9 screenshots covered end-to-end (every tile read; overlapping crops, no gaps)
- [x] Every chart has type / axes / fields / units / range recorded (C01–C31)
- [x] Every table has columns + rows recorded (T01–T09)
- [x] Every filter, dropdown, button and link recorded with intended behaviour
- [x] Future API requirements recorded per widget; no endpoints invented
- [x] Ambiguities recorded with recommendations (Q-01…Q-20)

**Open issues:** see `docs/references/OPEN_QUESTIONS.md` (P1: Q-01 – Q-04).
**Next step:** user confirms Stage B set (Q-02) → start T1.

---

## T1 — Design inspiration analysis

**Objective:** Analyse Stage B references, propose an original brand direction, evaluate design resources, get approval.

| # | Subtask | Status | Notes |
|---|---|---|---|
| 1.1 | Analyse 4 INSPO screenshots | Completed | Per-reference take/leave tables |
| 1.2 | Extract cross-reference patterns + anti-patterns | Completed | |
| 1.3 | Propose brand direction "Quiet Instrument" | Completed | Colour, type, signature elements, layout, motion, wordmark |
| 1.4 | Validate chart palette (dataviz validator) | Completed | 4-slot categorical passes all checks, light + dark |
| 1.5 | Evaluate design resources (§10) | Completed | ha11mark 404; Astryx, Hairline, 21st MCP not adopted; Unslop recommended for T7 |
| 1.6 | Visual direction preview (throwaway, not committed) | Completed | Rendered + checked light/dark in headless browser |
| 1.7 | Present direction, request approval | Completed | Quiet Instrument rejected; Dark command center chosen; libraries + Unslop approved |

**Files:** `docs/references/DESIGN_INSPIRATION.md` (new), `docs/references/OPEN_QUESTIONS.md`, `docs/project/PROJECT_DECISIONS.md`.
**Open:** none — logo created in T3 (D-10).

## T2 — Project foundation

**Objective:** A clean, verified Next.js + TypeScript + Tailwind foundation with tooling, structure and architecture docs.

| # | Subtask | Status | Notes |
|---|---|---|---|
| 2.1 | Inspect environment | Completed | Node 24.11, npm 11.7; app folder had only docs/git/.claude |
| 2.2 | Scaffold Next.js 16.5.1 (in scratchpad, merged in — nothing overwritten) | Completed | TS, Tailwind v4, ESLint, App Router, `src/`, `@/*` |
| 2.3 | Install approved deps | Completed | radix-ui, recharts, motion, lucide-react, geist (removed in T3), clsx, tailwind-merge |
| 2.4 | Resolve dependency compatibility | Completed | ESLint pinned ^9 (TD-06); `npm ls` clean |
| 2.5 | Strict TypeScript | Completed | + noUncheckedIndexedAccess etc. (TD-04) |
| 2.6 | Scripts | Completed | dev, build, start, lint, typecheck (with typegen, TD-05), check |
| 2.7 | Minimal root layout, fonts (self-hosted), foundation page, `cn()` | Completed | Template SVGs/README not copied |
| 2.8 | Prevent root AGENTS.md generation | Completed | TD-07 |
| 2.9 | Architecture + development docs | Completed | ARCHITECTURE, FOLDER_STRUCTURE, COMPONENT_ARCHITECTURE, DATA_ARCHITECTURE, TECHNICAL_DECISIONS, SETUP_GUIDE, CODING_CONVENTIONS, DEVELOPMENT_WORKFLOW |
| 2.10 | Verify | Completed | see below |

**Verification (2026-12-14):**
- [x] `npm run typecheck` — pass (from clean `.next`)
- [x] `npm run lint` — pass, 0 warnings
- [x] `npm run build` — pass, `/` prerendered static
- [x] `npm run dev` — `GET /` 200; rendered HTML contains no external hosts (fonts self-hosted)
- [x] `npm ls` — no invalid/unmet peers
- [x] No AGENTS.md generated after config change

**Files:** `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.gitignore`, `.claude/settings.json`, `src/app/{layout.tsx,page.tsx,globals.css,favicon.ico}`, `src/lib/cn.ts`, `CLAUDE.md`, docs above.
**Next:** T3 — brand identity & design system for the Dark command center direction → showcase page → Gate 3.

## T3 — Brand identity & design system

**Objective:** An original "Dark command center" identity with tokens, typography, core components and a showcase page, approved before the shell is built.

| # | Subtask | Status | Notes |
|---|---|---|---|
| 3.1 | Choose accent (delegated by user: "you pick") | Completed | Electric lime `#D4FF3F` — validated vs status colours; orange and cyan rejected (D-09, COLOR_SYSTEM §2) |
| 3.2 | Colour tokens, both themes | Completed | `globals.css`; AA text contrast verified; light focus mark = ink (TD-16) |
| 3.3 | Typography | Completed | Space Grotesk + JetBrains Mono, self-hosted (TD-08); scale incl. `kpi`, `display`, `micro` |
| 3.4 | Spacing, radius, elevation, motion, z-index, layout tokens | Completed | DESIGN_SYSTEM, ANIMATION_GUIDELINES |
| 3.5 | Theme switching | Completed | No-flash init script + ThemeToggle (TD-15) |
| 3.6 | Core components | Completed | ui: Button, IconButton, Badge, StatusBadge, Card, Eyebrow, Input/SearchInput, Select, Tabs, Tooltip, Dialog, Drawer, Toast, Skeleton, EmptyState · charts: TickGauge, BarList, Meter, Sparkline, LineChart · dashboard: MetricCard, Delta, TargetLedger, AnalystNote · layout: BrandMark, ThemeToggle |
| 3.7 | Helpers | Completed | `lib/format.ts`, `lib/status.ts` (deriveRag), `lib/theme.ts`, `types/status.ts` |
| 3.8 | Showcase page `/design-system` | Completed | Colour, type, controls, data display, patterns, states |
| 3.9 | Design docs | Completed | BRAND_IDENTITY, DESIGN_SYSTEM, COLOR_SYSTEM, TYPOGRAPHY, COMPONENT_GUIDELINES, ANIMATION_GUIDELINES |
| 3.10 | Verify | Completed | see below |
| 3.11 | Gate 3 approval | **Approved** | User: "cool design system" (2026-12-14) |
| 3.12 | Logo (user request: minimal, none exists) | Completed | Open-C + signal dot; component, favicon, iOS icon (D-10) |

**Verification (2026-12-14):**
- [x] `npm run check` pass · `npm run build` pass (`/`, `/design-system` static)
- [x] Rendered in headless browser, dark + light, desktop 1440px; inspected every section
- [x] Reduced motion forced: all charts render final state without animation
- [x] No external hosts in rendered HTML (fonts bundled)
- [x] Palette validator + WCAG contrast results recorded in COLOR_SYSTEM.md
- [ ] Mobile layout of showcase — partially (responsive grid classes); full responsive pass is Task 7

**Next after approval:** T4 application shell.

## T4 — Application shell

**Objective:** Navigation, global customer/month context and responsive layout shared by all screens.

| # | Subtask | Status | Notes |
|---|---|---|---|
| 4.1 | Navigation config + types | Completed | `data/config/navigation.ts` (4 groups, 9 screens, 2 nested), icons via key map |
| 4.2 | Mock customers + reporting months | Completed | 3 fictional customers (D-11); 12 months, default Nov 2026 |
| 4.3 | Context repository + URL helpers | Completed | `lib/data/context.ts` (`getDashboardContext` with safe fallbacks), `lib/search-params.ts`, `lib/nav.ts` |
| 4.4 | Desktop sidebar | Completed | Grouped nav, nested children, lime active rail, collapse to 64px icon rail with tooltips, persisted with no layout shift |
| 4.5 | Mobile navigation | Completed | Left sheet (Radix Dialog), closes on navigate/Esc/overlay |
| 4.6 | Top bar | Completed | Breadcrumbs, customer + month pickers (URL-driven, pending indicator), theme toggle; pickers in a 2-column row < md |
| 4.7 | Page frame | Completed | `PageHeader`, `ScreenScaffold`, streamed `ReportingContext` (Suspense + skeleton), shell footer, skip link |
| 4.8 | Routes | Completed | 9 screen routes in `(dashboard)` group (Partial Prerender), `loading.tsx`, branded `not-found.tsx` |
| 4.9 | Verify | Completed | see below |
| 4.10 | Gate 4 report | Completed | Report-and-proceed gate; no decision needed |

**Verification (2026-12-14):**
- [x] `npm run check` · `npm run build` pass — 9 screen routes ◐ Partial Prerender, `/design-system` static
- [x] All routes 200; unknown route 404 (branded); invalid `?customer`/`?month` fall back to defaults
- [x] Nav links carry only `customer` + `month` (page filters such as `device` are dropped)
- [x] Browser interaction test (CDP, 18/18 pass): customer + month pickers update URL and streamed context; nav keeps context; active state; document title; sidebar collapse/expand persists across reload; theme persists; mobile sheet opens, navigates, closes; no horizontal overflow at 390px
- [x] Visual check: desktop dark expanded, desktop light collapsed, 820px tablet, 390px + 360px phone
- [x] Fixed during verification: page overflowed at 390px (pickers too wide) → 2-column stacked pickers with short names; stray breadcrumb chevron on phones
- Note: headless Brave enforces a 500px minimum window; phone widths were tested inside 390/360px frames and with CDP device emulation.

## T5 — Reusable component library

**Objective:** Every chart, table and control the nine screens need, built once from the inventory (C01–C31, T01–T09).

| # | Subtask | Status | Notes |
|---|---|---|---|
| 5.1 | Gap analysis vs SCREEN_INVENTORY | Completed | 12 gaps mapped to components |
| 5.2 | Shared mark tones + value formatting | Completed | `charts/tones.ts`, `types/chart.ts`, `lib/format-value.ts` |
| 5.3 | New charts | Completed | ColumnChart, StackedBar, GroupedBarList, Funnel, HeatTiles, RiskMatrix, Legend |
| 5.4 | Extended charts | Completed | LineChart (markers, labels, dashed/dotted refs, legend), BarList (per-row target, unit) |
| 5.5 | ChartCard with table view | Completed | Every chart can show its data as a table |
| 5.6 | Tables | Completed | DataTable (sort, paginate, row tone, empty), Pagination, SimpleTable, ExportCsvButton + `lib/csv.ts` |
| 5.7 | URL filters + context links | Completed | UrlSelect, UrlSegmented, ContextLink; MetricCard drill keeps context |
| 5.8 | Dashboard bits | Completed | StatTile, SourceChip, SectionHeader |
| 5.9 | Showcase sections | Completed | `/design-system` §06 Chart library, §07 Tables & filters |
| 5.10 | Verify | Completed | see below |

**Verification (2026-12-14):**
- [x] `npm run check` · `npm run build` pass
- [x] Visual check of all new charts, dark + light, reduced motion
- [x] Browser test (CDP) 19/19: sort asc/desc + `aria-sort`, pagination, URL filters (combine; default removes param), filtered count, CSV download contents = header + filtered rows, toast, chart ↔ table toggle, keyboard-focus tooltip on columns, no horizontal overflow
- [x] Shell regression test 18/18 still passing
- [x] Fixed during verification: table stayed on an empty page when a filter shrank rows (page now clamps); C23 target label collided with bars (moved to gutter); stacked-bar key truncated; empty risk-matrix cells looked filled

## T6 — Dashboard implementation

**Objective:** Build the nine screens on the T5 library with per-customer, month-aware mock data. Report after each screen (Gate 5).

### 6.0 Shared data layer (built with S01, reused by every screen)
| # | Subtask | Status | Notes |
|---|---|---|---|
| 6.0.1 | Metric, source and score config | Completed | `data/config/metrics.ts`, `sources.ts`, `score.ts` (pillars, weights, bands) |
| 6.0.2 | Period and series helpers | Completed | `lib/period.ts`, `lib/series.ts` (window, quarter, apportion) |
| 6.0.3 | Seeded series generator | Completed | `data/mock/generate.ts` — exact anchors + deterministic noise |
| 6.0.4 | Fixtures for 3 customers | Completed | `data/mock/customers/<id>/index.ts`, shape in `data/mock/schema.ts` |
| 6.0.5 | Derivation rules | Completed | `lib/metrics.ts` (RAG + improving), `lib/score.ts`, `lib/narrative.ts` |

### S01 — Executive overview ✅
| # | Subtask | Status | Notes |
|---|---|---|---|
| S01.1 | Repository getter `getExecutiveOverview(ctx)` | Completed | `lib/data/executive.ts`, VM in `types/executive.ts` |
| S01.2 | Score hero + pillars + summary + plain-English note | Completed | Score derived from pillars (Σ weight × score) |
| S01.3 | Nine metric cards with sparklines, sources, drill links | Completed | Grouped: protection / human / detection |
| S01.4 | 12-month trend + phishing chart, each with table view | Completed | C02, C03 |
| S01.5 | Risk indicators, services, vulnerabilities, compliance | Completed | Tiles link to drill-downs (Q-05) |
| S01.6 | Decisions table, upcoming 90 days, data sources, legend | Completed | Empty states for months with none |
| S01.7 | Export board report | Completed | Print in light theme → Save as PDF (Q-04); toast |
| S01.8 | Loading skeleton, print styles, mobile layout | Completed | Decisions become a list on phones |
| S01.9 | Verification | Completed | see below |

**S01 verification (2026-12-14):**
- [x] `npm run check` · `npm run build` pass
- [x] Corvane · Nov 2026 reproduces every prototype value (score 82, history 64→82, 6/8/3, nine metric contexts, indicators, ages 16/8/2/1, decisions, upcoming)
- [x] All 3 customers × 12 months evaluated: scores, summaries, decisions, upcoming and generated sentences checked
- [x] Visual: dark (Corvane), light (Brightmoor), 390px phone (Brightmoor), reduced motion
- [x] Browser test (CDP) 22/22: customer picker, month, empty decisions, overdue/soon flags, drill links keep context (metric, score, indicator), export → light theme + print + toast + theme restore, chart ↔ table, no overflow at 390px, phone decision list
- [x] Shell regression 18/18
- [ ] Follow-up for T7: Recharts can draw a small chart for a moment before measuring its container on slow loads

### S02 — Security score ✅
| # | Subtask | Status | Notes |
|---|---|---|---|
| S02.1 | Shared builders | Completed | `lib/data/shared.ts`: `buildScore`, `openDecisions`, `topDepartment`, `reportDateFor` (S01 refactored onto them) |
| S02.2 | Fixtures: improvement actions, benchmarks | Completed | Actions carry `raised` / `doneIn` and optional `decisionId` |
| S02.3 | Getter `getSecurityScore(ctx)` | Completed | Pillar drivers generated from the month's facts; points in integer tenths |
| S02.4 | Hero: score, band scale, points by pillar (C15) | Completed | One mark colour; pillar identity from labels |
| S02.5 | Score history (C16) with target and peer median | Completed | Table view |
| S02.6 | Build-up table (T02) | Completed | Stacked list below lg; pillar names link to drill-downs |
| S02.7 | Actions (W04), benchmark (C17), methodology (W06) | Completed | "Leadership item N" → S01 `#decisions`; "Sample benchmark" footnote (Q-20) |
| S02.8 | Back to overview, skeleton, mobile | Completed | `BackLink` reused by all drill-downs |

**S02 verification (2026-12-14):**
- [x] `npm run check` · `npm run build` pass
- [x] Corvane · Q4 2026 matches the reference (82 Strong, +6, +18 since Q3 2025, 3 from Advanced, points 18.8/13.8/15.6/10.8/13.2/10.4 + 17.4, five actions → about 90, benchmark 86/71/58)
- [x] Points add to exactly 100 in all 36 customer × month views
- [x] Visual: dark (Corvane), light (Brightmoor Mar 2026), 390px phone
- [x] Browser test (CDP) 22/22: hero text, band, drivers, actions and links, tooltip by keyboard, table view, leadership link scrolls to S01 decisions with context, back link, empty actions, first-quarter text, pillar drill, no overflow at 390px
- [x] S01 22/22 and shell 18/18 still passing
- [x] Fixed during verification: hash links into streamed content didn't scroll (added `ScrollToHash`); float rounding showed 10.3 instead of 10.4

### S03 — Protection controls ✅
| # | Subtask | Status | Notes |
|---|---|---|---|
| S03.1 | Fixtures: sign-in methods, identity, agent health, endpoint events, device groups, exceptions | Completed | `protection` in `CustomerData`, all 3 customers |
| S03.2 | Shared helpers | Completed | `apportionCapped`, `meanAt`, `sumAt` (series); `dueState`, `sourceStatuses` moved to `lib/data/shared.ts` |
| S03.3 | Page filters (D-14) | Completed | `?device` (per-customer groups) and `?range` (30d/90d/12m); unknown values fall back to defaults |
| S03.4 | Getter `getProtectionControls(ctx, params)` | Completed | Agent-health parts and sign-in shares always add up; group patch rates keep their gap to the overall rate |
| S03.5 | Provenance strip (G-PROVENANCE) | Completed | Reusable `ProvenanceStrip`; scope note states period, as-of date and filter scope |
| S03.6 | KPI tiles (W01) | Completed | Six tiles with status, sparkline, target and context |
| S03.7 | Identity (W02, C18), endpoint (W03, C19, C20), patching (W04, C21) | Completed | Table views; generated alerts and notes; `MiniStats`; network devices show an EDR "not applicable" state |
| S03.8 | Exceptions (T03) | Completed | Review-by badge: overdue / due within 14 days / month; phone list; empty state; hidden-by-filter note |
| S03.9 | S01 drill links | Completed | MFA → `#identity`, EDR → `#endpoint` (context kept, scrolls into view) |
| S03.10 | Skeleton, mobile layout | Completed | |

**S03 verification (2026-12-19):**
- [x] `npm run check` · `npm run build` pass
- [x] Corvane · Nov 2026 reproduces the reference: KPIs 100% / 100% / 96% / 87% / 14 (reviewed Nov 12, down 3) / 7 (2 under review); sign-in 71 / 18 / 9 / 2; 12 · 37 · 2; agent health 405 / 5 / 2 of 412; 318 / 71 / 23; 14 · 1 · 0; patch 96 vs 95, 87 vs 90; "Legacy ERP servers hold 14 of the 23 open high-severity findings"; exceptions svc-erp-sync, svc-scanner (Mar 2027), ERP-APP-01 (due Dec 18)
- [x] Script over 3 customers × 12 months × every device group × 3 ranges: sign-in shares sum to 100, agent-health parts sum to the device total, no negative or NaN values
- [x] Visual: dark (Corvane), light (Brightmoor, OT filter, 90 days), network-device filter, 390px phone (no horizontal overflow)
- [x] Browser test (CDP): device and range filters update URL and content; returning to "All" removes the param; table view; drill-down link keeps context; nav links drop page filters; customer switch with a stale device param falls back to all groups; invalid params fall back; S01 MFA/EDR cards open S03 at the right section; S01 and S02 still render
- [x] Fixed during verification: provenance chip overflowed its column when a source was delayed; shares under 0.5% showed "0%" (now "<1%"); patching header squeezed on phones (link moved below the chart); "Shop-floor PCs" lowercased in a generated sentence

### S04 — Patch compliance ✅
| # | Subtask | Status | Notes |
|---|---|---|---|
| S04.1 | Fixtures: deployments, failed installs, auto-retries, pending reboots, reference weekly SLA, 8 pinned findings; group naming | Completed | `protection.patching`; groups carry `naming`, `blockedStatus`, `decisionId` |
| S04.2 | Findings generator `data/mock/findings.ts` (D-17) | Completed | Per-group counts and age buckets match S01/S03; deterministic; cumulative updates named for their month |
| S04.3 | Getter `getPatchCompliance(ctx, params)` | Completed | Reuses S03 filters and patch facts; SLA labels derived |
| S04.4 | Formula strip (G-PROVENANCE variant) | Completed | Reusable `FormulaStrip` |
| S04.5 | KPI tiles (W01) | Completed | Critical / high % with status and trend; deployed, failed (share recovered), pending reboot |
| S04.6 | Compliance by device group (C22) + backlog alert | Completed | Two target markers (Q-17); selected group highlighted; "See leadership item N" → S01 decisions |
| S04.7 | Weekly critical SLA, 13 weeks (C23) | Completed | Met = focus, missed = context, 95% line; table view |
| S04.8 | Findings table (T04), View all drawer, CSV export | Completed | Top 8; drawer sorts + paginates (Q-10); CSV = every row in scope; phones fold severity/group into the device cell |
| S04.9 | Skeleton, mobile layout | Completed | |

**S04 verification (2026-12-19):**
- [x] `npm run check` · `npm run build` pass
- [x] Corvane · Nov 2026: 96% / 87% / 2,946 / 38 (31 auto-retried) / 19; groups 98/93 · 97/91 · 94/84 · 71/42 · 100/88 · 95/86; "Legacy ERP servers account for 14 of the 23 … See leadership item 1"; weeks 1–5 and 7 missed, 6 and 8–13 met; 27 findings, all 8 reference rows with exact ages, SLA labels and statuses
- [x] Script over 3 customers × 12 months × every group × 3 ranges: findings = open critical + high; per-group counts match S03; age buckets match S01 in all 36 customer-months; unique device names; no NaN
- [x] Visual: dark (Corvane), light (Brightmoor, OT filter), Legacy ERP filter, 390px phone (no overflow)
- [x] Browser test (CDP): CSV export has header + 27 rows and shows a toast; drawer lists 12 per page, sorts by age, pages to 13–24 of 27, closes with Esc; device/range filters update URL and content; leadership link opens S01 decisions with context; S03 drill-down link opens S04
- [x] Fixed during verification: weekly axis labels truncated ("Se…"); findings header and table cramped on phones; generated cumulative updates all said "(Nov)"

### S05 — Human layer ✅
| # | Subtask | Status | Notes |
|---|---|---|---|
| S05.1 | Fixtures: departments (key, report rate, headcount, overdue weight), report-rate series, repeat clickers, simulation recipients, training modules | Completed | Corvane report rate = C25 labels; Brightmoor weak, Alderline strong |
| S05.2 | Shared filter parsing `lib/data/filters.ts`; `DEFAULT_RANGE`, `PARAM_DEPARTMENT` in config | Completed | S03/S04 now use it too (D-18) |
| S05.3 | Getter `getHumanLayer(ctx, params)` | Completed | Overdue counts sum to S01's "N employees overdue" in every month |
| S05.4 | Provenance strip, KPI tiles (W01) | Completed | Shared `KpiTile` replaces the S03/S04 copies |
| S05.5 | Click rate by department (C24) | Completed | Red > 2× target, amber > target, grey within; 5% marker |
| S05.6 | Report rate, 12 months (C25) | Completed | Current month highlighted; single-letter months on phones |
| S05.7 | Phishing simulations table (T05) | Completed | Last 4 campaigns; result derived vs 5% (D-19) |
| S05.8 | Training status (C26 + modules) | Completed | Overdue by department, reminder note, module meters; S01 training card links to `#training` |
| S05.9 | Skeleton, mobile layout | Completed | |

**S05 verification (2026-12-19):**
- [x] `npm run check` · `npm run build` pass
- [x] Corvane · Nov 2026: 6.2% (was 18% a year ago) / 38% (up from 21%) / 97% (11 overdue) / 41 (up from 29) / 4; Finance 11 · Sales 8.4 · Operations 6.1 · Executive 4 · Engineering 3.2 · HR 2.5; report rate 21 → 38; campaigns Overdue invoice / Shared document / Payroll update / Package delivery, sent 412/410/408/405; overdue Finance 4 · Sales 4 · Operations 3; modules 97 / 100 / 62
- [x] Script over 3 customers × 12 months × every department × 3 ranges: no NaN; overdue total matches S01 in every month; department headcounts sum to employees
- [x] Visual: dark (Corvane), light (Brightmoor, Production floor), Alderline 12 months, 390px phone (no overflow)
- [x] Browser test (CDP): department select updates URL (`?department=sales`); S01 training link opens `#training` and scrolls; invalid department falls back to All; S01–S04 still render
- [x] Fixed during verification: lower cards overflowed on phones (grid cells need `min-w-0`); month labels truncated to "D…" on phones; dimmed bars invisible in light theme (now labelled instead)

### S06 — Detection & response ✅
| # | Subtask | Status | Notes |
|---|---|---|---|
| S06.1 | Fixtures: events, alerts, investigated; 8 ATT&CK tactic coverage series; pinned incidents | Completed | Corvane Nov = reference; Brightmoor weak with a July 2026 breach; Alderline strong |
| S06.2 | Incident generator `data/mock/incidents.ts` (D-20) | Completed | Row count = S01 incidents every month; deterministic |
| S06.3 | Getter `getDetectionResponse(ctx, params)`; thresholds in `config/detection.ts` (D-21) | Completed | |
| S06.4 | Provenance strip (4 sources), KPI tiles (W01) | Completed | |
| S06.5 | Alert funnel (C27) | Completed | Log scale, share kept per step, auto-resolved note |
| S06.6 | ATT&CK coverage (C28) + weakest-area note | Completed | HeatTiles layout fixed for narrow tiles |
| S06.7 | Incident log (T06) with sort, pagination, CSV export | Completed | S01 incidents card links to `#incidents` |
| S06.8 | Skeleton, mobile layout | Completed | `RangeFilter` shared with S05 |

**S06 verification (2026-12-19):**
- [x] `npm run check` · `npm run build` pass
- [x] Corvane · Nov 2026: 3.2 hrs (down from 9.6) / 1.4 hrs / 0 breaches / 3 incidents (2 policy violations, 1 near-miss) / 2 exposures (reset in 4 hrs); funnel 1.24M → 312 → 18 → 3, 94% auto-resolved; ATT&CK 92 · 88 · 81 · 76 · 70 · 84 · 79 · 73, "Defense evasion is the weakest area. Recommend enabling script-block logging on servers."; incident log matches T06 exactly
- [x] Script over 3 customers × 12 months × 3 ranges: funnel narrows at every step; incident rows = S01 incidents; no NaN, duplicate or unfilled write-ups
- [x] Visual: dark (Corvane), light (Brightmoor July, breach month), Alderline 12 months, 390px phone (no overflow), design-system HeatTiles
- [x] Browser test (CDP): pagination 1–10 → 11–20 of 185 (Brightmoor 12 months); CSV export; S01 incidents link opens `#incidents` and scrolls; invalid range falls back; S01–S05 still render
- [x] Fixed during verification: ATT&CK badges clipped in narrow tiles; tiles stacked 8 high on phones; incident table clipped on phones; duplicate log-scale note

### S07 — Managed services ✅
| # | Subtask | Status | Notes |
|---|---|---|---|
| S07.1 | Fixtures `managed`: surveys, backlog, ticket categories, priority offsets and response times, systems, backup, projects, lifecycle | Completed | Corvane Nov = reference; Brightmoor weak; Alderline strong |
| S07.2 | Getter `getManagedServices(ctx, params)`; targets in `config/services.ts` | Completed | D-22, D-23 |
| S07.3 | Provenance strip, 6 KPI tiles (W01) | Completed | `KpiTile` gained `unit` |
| S07.4 | Tickets by category (C29) | Completed | Sums to S01 tickets opened |
| S07.5 | SLA by priority (T07) | Completed | Slow responses in red; phones fold targets under the response |
| S07.6 | Critical system uptime (W04), backup & recovery (W05), device lifecycle (W07) | Completed | S01 backup indicator links to `#backup` |
| S07.7 | Projects & roadmap (W06) | Completed | Derived status |
| S07.8 | Skeleton, mobile layout | Completed | |

**S07 verification (2026-12-19):**
- [x] `npm run check` · `npm run build` pass
- [x] Corvane · Nov 2026: 97.8% / 11 min / 3.6 hrs (down from 4.1) / 4.8 of 5 (142 responses) / 186 / 179 (backlog 22) / 99.97%; categories 48 · 42 · 31 · 24 · 22 · 19; T07 matches the reference; systems 99.95 · 100 · 99.98 · 99.99 · 99.97; backup 99.2% · 41 · Oct 28 with the reference note; projects 72% · 40% · Awaiting approval · 3 of 4 done; lifecycle 23 · 6 · 58 · 3.4 yrs
- [x] Script over 3 customers × 12 months × 3 ranges: no NaN; categories sum to tickets opened; tickets opened and restore date match S01 every month; progress within 0–100
- [x] Visual: dark (Corvane), light (Brightmoor), Alderline 12 months, 390px phone (no overflow)
- [x] Browser test (CDP): S01 Details and backup links keep context and open S07 / `#backup`; S01–S06 still render
- [x] Fixed during verification: priority table clipped on phones; category labels truncated on phones; project list too wide on desktop

### S08 — Compliance & governance ✅
| # | Subtask | Status | Notes |
|---|---|---|---|
| S08.1 | Policy library fixtures (review months, cycle) replacing the S01 "reviewed" series; helpers `policyStates`, `policiesReviewedThisYear` | Completed | D-24; S01/S02 now derive from it |
| S08.2 | Governance fixtures: framework targets, breakdown offsets, risk register, vendor series | Completed | Corvane = reference; Brightmoor weak; Alderline strong |
| S08.3 | Getter `getCompliance(ctx, params)`; framework config `config/governance.ts`; `lib/risk.ts` | Completed | D-25 |
| S08.4 | Provenance strip, KPI tiles (W01) | Completed | Insurance matches S01's indicator |
| S08.5 | Framework breakdown (C30) with framework filter | Completed | |
| S08.6 | Risk heatmap (C31) + register drawer | Completed | |
| S08.7 | Policy library (T08), View all, CSV | Completed | Phones fold owner and review date under the name |
| S08.8 | Third-party risk (W05) | Completed | |
| S08.9 | Skeleton, mobile layout | Completed | |

**S08 verification (2026-12-19):**
- [x] `npm run check` · `npm run build` pass
- [x] Corvane · Nov 2026: 74% (target 85% by Q3 2027) / 81% / 62% (214 of 345, audit window Q4 2027) / 18 of 22 (4 due or overdue, 1 overdue) / 11 of 12 (missing PAM, renewal Feb 12); NIST 68 · 76 · 82 · 79 · 74 · 65 "Recover and Govern are the gaps"; risks [5,4,–] [2,3,1] [–,–,1], top risk legacy ERP; T08 rows match the reference; vendors 38 · 7/9 · 7/12 · 32/38, 2 without SOC 2
- [x] Script over 3 customers × 12 months × 4 framework options: no NaN; risk cells sum to the total; insurance equals S01's indicator; S01 reviewed-this-year Nov values unchanged (18 / 9 / 21)
- [x] Visual: dark (Corvane), light (Brightmoor, CIS), 390px phone (no overflow)
- [x] Browser test (CDP): framework select updates URL and chart; policy View all lists 22; invalid framework falls back; S01–S07 still render
- [x] Fixed during verification: CIS area labels truncated; insurance control names lower-cased acronyms ("edr") on S01 and S08

### S09 — Integrations & data sources ✅
| # | Subtask | Status | Notes |
|---|---|---|---|
| S09.1 | Source fixtures: tool, records 24h, issue, ticket | Completed | D-26 |
| S09.2 | Config `config/integrations.ts` (categories, feeds, method, flow stages, available integrations); getter `getIntegrations` | Completed | |
| S09.3 | Data-flow diagram (W01) | Completed | Two tiers; stacks on phones |
| S09.4 | KPI tiles (W02) | Completed | |
| S09.5 | Connected tools table (T09) with issue notes, status filter, Add integration dialog | Completed | D-27 |
| S09.6 | GRC shown as a Consltek-run input (S08 provenance chip grey "internal") | Completed | Resolves S08's missing GRC source |
| S09.7 | Skeleton, mobile layout | Completed | |

**S09 verification (2026-12-19):**
- [x] `npm run check` · `npm run build` pass
- [x] Corvane: 10 connected (All authorized, 9 categories) / 9 healthy (synced in the last hour) / 1 needs attention (backup sync delayed, ticket open) / 1.31M records; T09 rows, methods and sync times match the reference
- [x] Script over 3 customers × 4 filter values: no NaN; Brightmoor 2 need attention (awareness failing, vuln delayed); Alderline all clear with empty state; invalid filter falls back
- [x] Visual: dark (Corvane), light (Brightmoor), 390px phone (no overflow); Add integration dialog and toast
- [x] S01 "Manage integrations" link opens S09; S01–S08 still render
- [x] Fixed during verification: flow tiles overflowed with source chips; tall empty stage cards (now a two-tier diagram); phone tile labels truncated

## T7–T8
Subtasks will be expanded when each task starts, per the master plan in `PROJECT_CONTEXT.md`.

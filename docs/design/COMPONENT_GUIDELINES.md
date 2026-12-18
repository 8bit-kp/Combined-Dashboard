# Component Guidelines

The full library (Tasks 3–5), all shown on `/design-system`. Every chart takes data + config as props; colours come from `components/charts/tones.ts` (`MarkTone`).

## Primitives — `src/components/ui`
| Component | Props (key) | Variants / states | Notes |
|---|---|---|---|
| `Button` | `variant`, `size`, `icon`, `loading`, `asChild` | primary · secondary · ghost · danger; sm · md; hover, active, focus, disabled, loading | **One primary per view.** `asChild` renders a `next/link` with button styling. Danger actions confirm in a Dialog. |
| `IconButton` | `icon`, `aria-label` (required), `variant` | outline · ghost; sm · md | Accessible name is enforced by the type. |
| `Badge` | `tone`, `mono` | neutral · outline · accent | Non-status labels (sources, IDs). |
| `StatusBadge` | `tone`, `label` (required), `size` | good · warning · critical · info · neutral | Dot + word. The only way to show status in a chip. |
| `Card` / `CardHeader` | `flush`, `emphasis`, `eyebrow`, `title`, `action`, `level` | default · emphasis | Headline = takeaway; eyebrow = metric name. |
| `Eyebrow` | — | — | Mono uppercase micro label. |
| `Input` / `SearchInput` | native input props | hover, focus, disabled | Search requires `aria-label`. |
| `Select` | `value`, `onValueChange`, `options`, `label`, `showLabel`, `icon`, `size`, `align` | sm · md; open | Radix Select; options may carry a description line. |
| `Tabs` (+List/Trigger/Content) | Radix props | active, hover | Segmented style for ranges/views. |
| `Tooltip` | `content`, `side` | — | Hover + focus; child must be focusable. |
| `Dialog` | `title`, `description`, `trigger`, `footer`, `size`, controlled `open` | sm · md · lg | Focus trap, Esc, overlay click; `DialogClose` for cancel. |
| `Drawer` | as Dialog + `width` | md · lg · xl | Right sheet; full width on mobile. "View all" lists. |
| `Toast` (`ToastProvider`, `useToast`) | `title`, `description`, `tone` | good · warning · critical · info | Feedback for simulated actions; `aria-live="polite"`, auto-dismiss 4.5s, max 3. |
| `Skeleton` | `className` | — | Shimmer; parent region carries `aria-busy`. |
| `EmptyState` | `icon`, `title`, `description`, `action` | — | Explains why it's empty and what will appear. |

## Charts — `src/components/charts`
| Component | Server/Client | Purpose | Key props |
|---|---|---|---|
| `TickGauge` | server | Score out of 100 vs target | `value`, `target`, `label`, `ticks`, children (centre) |
| `BarList` | server | Ranked/grouped horizontal bars with target marker | `items` (`tone`: focus/context/status), `max`, `valueFormat`, `target` |
| `Meter` | server | Thin progress vs target | `value`, `max`, `target`, `tone` |
| `Sparkline` | server | Trend shape, end point marked | `values`, `label`, `tone` |
| `LineChart` | client (Recharts) | Axis trend with crosshair tooltip; markers (`end`/`all`), value labels, dashed target + dotted benchmark lines, legend for ≥ 2 series | `data`, `config` (`xKey`, `series[{key,label,color,markers,labels}]`, `valueFormat`, `yDomain`, `yTicks`, `targets[{value,label,style}]`, `hideYAxis`) |
| `ColumnChart` | client (no library) | Period columns; focus/current highlight, met/missed status tones, target line in a right gutter, per-bar hover + keyboard tooltip | `data[{id,label,value,tone,note,longLabel}]`, `valueFormat`, `domain`, `target`, `showValues`, `labelEvery` |
| `StackedBar` | server | Part-of-whole row with value + share key; optional unfilled remainder (`total`) | `segments[{id,label,value,tone}]`, `total`, `unit` |
| `GroupedBarList` | server | Two series per row with per-series dashed targets | `rows[{id,label,values}]`, `series`, `targets` |
| `Funnel` | server | Stage narrowing, log scale by default, share kept per step | `stages`, `scale` |
| `HeatTiles` | server | Coverage tiles: label, then value with band word on one row, meter vs target. `columns={4}` = 2 across on phones, 4 from `lg` | `tiles[{id,label,value,band}]`, `target`, `columns` |
| `RiskMatrix` | server | 3×3 likelihood × impact as a real `<table>`; empty cells neutral | `counts[likelihood][impact]` |
| `SparkColumns` | server | Trend-only monthly event counts (incidents); latest column highlighted | `values`, `label` |
| `Legend` / `Swatch` | server | Series key: square, line, dashed, dotted | `items[{label,tone,shape}]` |
| `ChartCard` | client | Eyebrow + takeaway + action, chart ↔ table toggle (`aria-pressed`) | `chart`, `table`, `after` (always shown: alerts, sub-stats), `footer`, `id` (drill anchor) |

**Mark tones (`MarkTone`):** `focus` (the one thing) · `context` (everything else) · `series-1`/`series-2` (two-way comparison) · `good`/`warning`/`critical` (status only, always labelled) · `muted` (remainder).
`BarList` also supports per-row `target` (bullet bars) and `unit`.

## Tables — `src/components/tables`
| Component | Notes |
|---|---|
| `DataTable<T>` | Client. Columns `{id, header, cell, sortValue?, align?, hideBelow?, width?}`; `aria-sort`; pagination (page clamps when filters shrink rows); `rowTone` rail for breached rows; `empty` slot. Define columns inside a feature **client** component (cell renderers are functions) and pass serialisable rows. |
| `Pagination` | "1–5 of 8 findings" (live region) + prev/next + page numbers (≥ sm). |
| `SimpleTable` | Server, serialisable — chart table views and small lists. First column is a row header. |
| `ExportCsvButton` | Exports exactly the rows passed (i.e. the filtered view); UTF-8 BOM; formula-injection safe (`lib/csv.ts`); toast confirmation. |

## Filters & links
| Component | Notes |
|---|---|
| `UrlSelect` / `UrlSegmented` | Page-scoped filters stored in the URL (`param`); choosing `defaultValue` removes the param. Server pages read the same param. Segmented uses Radix ToggleGroup (arrow keys). |
| `BackLink` | "← Back to overview" header action on drill-down screens (keeps context, hidden in print). |
| `ScrollToHash` | Place inside streamed content so `#fragment` links scroll after it mounts. |
| `TextLink` | "Details →" link to another screen (uses ContextLink). |
| `ContextLink` | `next/link` that appends `?customer&month` (keeps `#hash`). `MetricCard` uses it for drill-downs. |

## Dashboard patterns — `src/components/dashboard`
| Component | Purpose |
|---|---|
| `MetricCard` | Label → value + unit → status + delta → chart slot → footer slot. `href` makes the whole card a link with the ↗ drill corner. |
| `Delta` | Signed change with arrow; colour = favourable/unfavourable given `direction`. |
| `TargetLedger` | Dotted-leader label/value rows. |
| `AnalystNote` | Interpretation block with status rail and mono byline. |
| `StatTile` | Compact headline count with optional status dot; `href` makes it a drill link, `captionTone` colours a caption that states its own meaning. |
| `SourceChip` | Provenance: generic source category + sync state word + freshness. |
| `ProvenanceStrip` | "How these metrics are built" (G-PROVENANCE): source categories, what each provides, live sync state, plus a scope note (period, as-of). Used by S03, S05–S08. |
| `RangeFilter` (features/shell) | Page-scoped time-range select (D-14); wrap in `Suspense`. Used by S05, S06. |
| `KpiTile` | Drill-down KPI (value, optional `unit` such as "/ 5", status, 12-month sparkline, target · context). Shared by S03–S07; use it for every drill-down KPI row. |
| `FormulaStrip` | Provenance as a formula (source + source = metric), S04 variant of G-PROVENANCE. |
| `MiniStats` | Row of three small supporting counts under a chart (sub-stats), each with an optional period caption. |
| `SectionHeader` | h2 for a group of cards, with an actions slot for filters. |
| `MetricCard` `labelLines={2}` | Reserves two label lines so values align across a row with long labels. |

## Layout — `src/components/layout`
`BrandMark` / `LogoGlyph` (logo, D-10) · `ThemeToggle` (persists choice; `useSyncExternalStore` over `data-theme`).

| Shell component (Task 4) | Notes |
|---|---|
| `AppShell` | Sidebar + sticky top bar + `main#main` (skip link) + footer. Server component; receives nav, customers, months as props. |
| `Sidebar` | ≥ lg. Collapse state lives on `<html data-sidebar>` (pre-paint script) so there is no layout shift. |
| `SidebarNav` | Shared by sidebar and mobile sheet. Links keep `?customer&month`; Suspense fallback renders the same links without them. |
| `MobileNav` | < lg left sheet (Radix Dialog). |
| `Topbar` / `Breadcrumbs` | Breadcrumbs derived from nav config + pathname. |
| `ContextSwitchers` | Customer + month `Select`s writing to the URL via `useSetSearchParam` (transition + pending dot). `layout="stacked"` for phones. |
| `PageHeader` | Context line slot · title · description · actions. |

## Rules
1. Components take typed props only — no imports from `src/data/`.
2. Formatting via `@/lib/format`; RAG via `@/lib/status` (`deriveRag`, `ragLabel`, `deltaTone`).
3. Every interactive element has hover, focus-visible and disabled styles.
4. Every chart has an accessible summary (`label`).
5. New variants are added as typed unions — no free-form colour props.

**ColumnChart `shortLabel`** (S05): optional narrow-screen axis label (e.g. "N" for "Nov"), shown below `sm` so 12 month labels fit on phones without truncating.

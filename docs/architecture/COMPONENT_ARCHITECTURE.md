# Component Architecture

## 1. Layers

| Layer | Folder | Knows about | Example |
|---|---|---|---|
| Primitives | `components/ui` | tokens only | `Button`, `StatusBadge`, `Dialog` |
| Charts | `components/charts` | tokens, chart config types | `BarList`, `TickGauge`, `LineChart` |
| Tables | `components/tables` | generic column definitions | `DataTable<T>` |
| Dashboard patterns | `components/dashboard` | domain-agnostic metric shapes | `MetricCard`, `TargetLedger`, `AnalystNote` |
| Layout | `components/layout` | navigation config type | `Sidebar`, `Topbar` |
| Screen sections | `features/<domain>/components` | that domain's view models | `PillarTable`, `IncidentLog` |
| Pages | `app/**/page.tsx` | composition only | — |

Lower layers never import higher layers. Feature folders never import each other (shared needs move down into `components/`).

## 2. Rules

1. **Typed props, no business data inside components.** A component renders what it is given.
2. **Variants via typed unions**, e.g. `variant: "primary" | "secondary" | "ghost"`, `tone: StatusTone`. No arbitrary class props for styling beyond `className` for layout.
3. **Server by default.** Mark `"use client"` only on the smallest interactive leaf.
4. **Chart config ≠ chart rendering.** Chart components take `data` + a `config` object (series keys, labels, units, target lines, formatter) defined in `data/config/charts.ts` or the feature selector — never hardcoded inside the chart.
5. **Accessibility built in**: Radix for focus/ARIA behaviour; every chart gets an `aria-label` summary and a table view; status always has text.
6. **Tokens only.** No raw hex or arbitrary Tailwind values in components; use the semantic tokens from `globals.css` (Task 3).
7. **One component, one job.** Screens are composed of sections; no screen-sized monolith components.

## 3. Client islands planned

| Island | Reason |
|---|---|
| `CustomerSwitcher`, `PeriodPicker`, filter dropdowns | Update URL search params |
| `ThemeToggle` | Writes `data-theme` + localStorage |
| `DataTable` (sortable/paginated variants), "View all" drawers | Local state |
| `LineChart`, `ColumnChart` (Recharts) | Crosshair tooltips, responsive container |
| `Sidebar` collapse / mobile drawer | Local state, focus trap |
| `AddIntegrationDialog`, `Toast` | Simulated actions |
| `ExportCsvButton`, board report print button | Browser APIs |

Static SVG charts (BarList, ProgressBar, StackedBar, TickGauge, Heatmap, Sparkline, Funnel) render on the server; hover tooltips for them use CSS/Radix Tooltip without bundling a chart library.

Component specifications (props, variants, states) are written in `docs/design/COMPONENT_GUIDELINES.md` in Task 3/5.

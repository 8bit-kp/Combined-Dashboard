# Folder Structure

Target structure. Folders are created when their first real file is written (no empty placeholder folders). ✅ = exists now.

```
COMBINED DASHBOARD CODE/
├── CLAUDE.md                     ✅ agent instructions (points to docs/)
├── docs/                         ✅ all project documentation
├── public/                       ✅ static assets (brand mark, OG image later)
├── src/
│   ├── app/                      ✅
│   │   ├── layout.tsx            ✅ root html, fonts, metadata
│   │   ├── globals.css           ✅ Tailwind + design tokens (Task 3)
│   │   ├── (dashboard)/          route group sharing the app shell (Task 4)
│   │   │   ├── layout.tsx        AppShell: sidebar + top bar
│   │   │   ├── page.tsx                          /                 S01 Executive Overview
│   │   │   ├── security-score/page.tsx           /security-score   S02
│   │   │   ├── protection-controls/page.tsx      /protection-controls S03
│   │   │   ├── protection-controls/patch-compliance/page.tsx       S04
│   │   │   ├── human-layer/page.tsx                                S05
│   │   │   ├── detection-response/page.tsx                         S06
│   │   │   ├── managed-services/page.tsx                           S07
│   │   │   ├── compliance/page.tsx                                 S08
│   │   │   └── integrations/page.tsx                               S09
│   │   ├── board-report/page.tsx  print-optimised board report (Q-04), no shell
│   │   ├── design-system/page.tsx design-system showcase (Task 3)
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── ui/          primitives: Button, IconButton, Badge, StatusBadge, Card, Select/Dropdown, Tabs, Tooltip, Dialog, Drawer, Skeleton, EmptyState, SearchInput, Toast
│   │   ├── layout/      AppShell, Sidebar, Topbar, PageHeader, Breadcrumbs, PageFooter, CustomerSwitcher, PeriodPicker, ThemeToggle
│   │   ├── charts/      BarList, ProgressBar, BulletBar, StackedBar, Sparkline, TickGauge, Heatmap, Funnel, ColumnChart, LineChart, ChartCard, Legend
│   │   ├── tables/      DataTable, Pagination, ExportCsvButton
│   │   └── dashboard/   StatCard, MetricCard, TargetLedger, AnalystNote, ProvenanceStrip, SourceChip, DrillLink, SectionHeader
│   ├── features/        one folder per screen/domain
│   │   ├── executive/            components/ (sections) + selectors.ts
│   │   ├── security-score/
│   │   ├── protection/
│   │   ├── patch-compliance/
│   │   ├── human-layer/
│   │   ├── detection-response/
│   │   ├── managed-services/
│   │   ├── compliance/
│   │   ├── integrations/
│   │   └── board-report/
│   ├── data/
│   │   ├── mock/customers/<customerId>/<domain>.ts   typed fixtures per customer
│   │   └── config/      navigation.ts, metrics.ts (definitions, targets, direction), charts.ts, filters.ts
│   ├── lib/                      ✅
│   │   ├── cn.ts                 ✅ class merging
│   │   ├── format.ts             numbers, %, durations, dates, relative time
│   │   ├── status.ts             RAG derivation from value/target/direction/previous
│   │   ├── csv.ts                client-side CSV export
│   │   ├── period.ts             month/quarter helpers
│   │   ├── search-params.ts      parse/serialise customer, month, filters
│   │   └── data/                 repository: async getters returning view models
│   ├── hooks/           client hooks (useDashboardParams, useMediaQuery, useReducedMotion)
│   └── types/           domain types per area (score.ts, metrics.ts, protection.ts, …)
├── eslint.config.mjs  next.config.ts  tsconfig.json  package.json
```

Naming: folders `kebab-case`; components `PascalCase.tsx`; utilities/hooks `camelCase.ts` (hooks prefixed `use`).

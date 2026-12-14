# Architecture

Phase 0: a frontend-only Next.js application. All data is local, typed mock data served through a repository layer that mimics a future API.

## 1. Stack

| Layer | Choice | Version (2026-12-14) |
|---|---|---|
| Framework | Next.js App Router (Turbopack, Cache Components) | 16.5.1 |
| UI runtime | React | 19.3.1 |
| Language | TypeScript, strict + `noUncheckedIndexedAccess` | 5.x |
| Styling | Tailwind CSS v4 (CSS-first `@theme` tokens) | 4.3.3 |
| Accessible primitives | Radix UI (`radix-ui`) | 1.8.x |
| Charts | Hand-built SVG primitives + Recharts for axis charts with crosshair tooltips | Recharts 3.11 |
| Motion | Motion (`motion/react`) | 15.x |
| Icons | lucide-react | 1.x |
| Fonts | Space Grotesk + JetBrains Mono, bundled woff2 via `next/font/local` (SIL OFL) | 5.3.1 (fontsource builds) |
| Lint | ESLint 9 + eslint-config-next | 9.39 |

## 2. Rendering model

```
Request ─► (dashboard)/layout.tsx  — static shell: sidebar, top bar (prerendered)
             └─ page.tsx          — reads searchParams (customer, period, filters)
                  └─ <Suspense fallback={<PageSkeleton/>}>
                       └─ async section (Server Component)
                            └─ repository.getX(ctx) ─► typed view model
                                 └─ presentational components (server)
                                      └─ small client islands (sort, filter, tooltips, drawers)
```

- **Cache Components** is on (Next 16 default). Anything reading `searchParams` or other runtime APIs sits inside `<Suspense>`, so the shell is instant and the data area streams in behind a skeleton. This is also how loading states are delivered.
- **Server Components by default.** `"use client"` only for genuinely interactive leaves (dropdowns, sortable tables, Recharts charts, drawers, theme toggle).
- Heavy client charts (Recharts) are loaded with `next/dynamic` inside their client island.

## 3. State

| State | Where | Why |
|---|---|---|
| Customer, reporting month | URL search params (`?customer=acme&month=2026-11`) | Shareable, survives refresh, back button works (D-04 / Q-06) |
| Page filters (device group, range, department, framework, source) | URL search params, page-scoped | Same |
| Table sort / pagination / drawer open | Local component state | Ephemeral |
| Theme | `data-theme` on `<html>` + localStorage, defaulting to dark | Dark-first design (D-06) |
| Session-only simulations (added integration, exported flag) | Client context, not persisted | Phase 0 has no backend |

## 4. Boundaries

| Concern | Lives in | May import |
|---|---|---|
| Routes & page composition | `src/app/` | features, components, lib |
| Screen sections & view-model selectors | `src/features/<domain>/` | components, lib, types |
| Reusable UI / charts / tables / layout | `src/components/` | lib, types (never data, never features) |
| Mock data | `src/data/mock/` | types only |
| Configuration (nav, metric definitions, chart config, filter options) | `src/data/config/` | types only |
| Repository (data access seam) | `src/lib/data/` | data, types |
| Pure utilities (format, status, csv, period) | `src/lib/` | types |
| Types | `src/types/` | nothing |

Rule: **components never import from `src/data/`** — they receive props. Only the repository reads mock data.

## 5. Future API seam

`src/lib/data/*` exposes async functions (`getExecutiveOverview(ctx)`, `getPatchCompliance(ctx, filters)`, …) returning typed view models. In Phase 1 their bodies switch from reading mock modules to calling the Consltek platform API; signatures and every visual component stay unchanged. See `DATA_ARCHITECTURE.md` and `docs/data/FUTURE_INTEGRATIONS.md`.

## 6. No-network guarantee

No runtime fetches, no external fonts/scripts/images, no analytics. Fonts are bundled. Verified per task by checking rendered HTML for external hosts.

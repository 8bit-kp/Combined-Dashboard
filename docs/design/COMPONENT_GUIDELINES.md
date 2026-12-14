# Component Guidelines

Components built in Task 3 (shown on `/design-system`). The rest of the library is specified and built in Task 5.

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
| `LineChart` | client (Recharts) | Axis trend with crosshair tooltip and target lines | `data`, `config` (`xKey`, `series`, `valueFormat`, `yDomain`, `yTicks`, `targets`) |

## Dashboard patterns — `src/components/dashboard`
| Component | Purpose |
|---|---|
| `MetricCard` | Label → value + unit → status + delta → chart slot → footer slot. `href` makes the whole card a link with the ↗ drill corner. |
| `Delta` | Signed change with arrow; colour = favourable/unfavourable given `direction`. |
| `TargetLedger` | Dotted-leader label/value rows. |
| `AnalystNote` | Interpretation block with status rail and mono byline. |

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

# Design System

Live showcase: **`/design-system`** (run `npm run dev`). Tokens: `src/app/globals.css`. Related: `BRAND_IDENTITY.md`, `COLOR_SYSTEM.md`, `TYPOGRAPHY.md`, `COMPONENT_GUIDELINES.md`, `ANIMATION_GUIDELINES.md`.

## 1. Token architecture
```
theme values   :root / [data-theme="dark|light"]  → --c-*  (raw per-theme values)
semantic map   @theme inline                      → --color-*, --text-*, --radius-*, --shadow-*, --animate-*
utilities      Tailwind generates                  → bg-surface, text-ink-2, rounded-lg, shadow-pop, animate-pop-in …
non-colour     :root                               → --duration-*, --z-*, --layout-*  (used via var())
```
Theme switch: `data-theme` on `<html>`; an inline script applies the stored choice before first paint (no flash); `ThemeToggle` persists to `localStorage` (`csd-theme`). Default: dark.

## 2. Spacing
Tailwind's 4px base scale. Conventions:
| Context | Value |
|---|---|
| Card padding | 20px (`p-5`); metric cards 16px (`p-4`) |
| Gap between cards | 16–20px (`gap-4`/`gap-5`) |
| Section spacing on a page | 64px (`space-y-16`) on showcase; 32–40px on dashboards |
| Inside a card: header → content | 16–20px |
| Page gutters | 20px mobile, 32px ≥ lg |
| Content max width | 1440px (`--layout-content-max`) |

## 3. Radius
| Token | px | Use |
|---|---|---|
| `xs` | 4 | Bar data-ends, kbd, tiny chips |
| `sm` | 6 | Badges, tab pills |
| `md` | 8 | Buttons, inputs, menus |
| `lg` | 10 | Cards |
| `xl` | 14 | Dialogs, drawers |
| `full` | — | Status badges, dots |

## 4. Elevation
Dark mode separates planes by **tone + hairline**, not shadow. Shadows exist only for floating layers:
| Token | Use |
|---|---|
| `shadow-card` | none (dark) / 1px soft (light) |
| `shadow-pop` | Menus, tooltips, chart tooltips |
| `shadow-overlay` | Dialogs, drawers, toasts |

## 5. Layout tokens
`--layout-sidebar` 248px · `--layout-sidebar-collapsed` 64px · `--layout-topbar` 56px · breakpoints = Tailwind defaults (sm 640, md 768, lg 1024, xl 1280, 2xl 1536).

## 6. Z-index
`base 0 · sticky 20 · sidebar 30 · header 40 · dropdown 50 · overlay 60 · modal 70 · toast 80 · tooltip 90`.

## 7. Iconography
lucide-react, 16px in controls (`size-4`), 14px in dense chips, stroke 2 (default). Icons are decorative (`aria-hidden`) unless they are the only content, in which case the control has an `aria-label`.

## 8. Accessibility baseline
- WCAG 2.2 AA text contrast in both themes (see `COLOR_SYSTEM.md` §3).
- Visible focus outline (`2px ring`, offset 2px) on every interactive element.
- Status never by colour alone; charts have `aria-label` summaries (table views added in Task 5).
- Radix primitives for menus, dialogs, tabs, tooltips (keyboard + ARIA).
- `prefers-reduced-motion` disables all animation (CSS global rule + Recharts `isAnimationActive`).

## 9. Chart conventions (dataviz)
Form follows the data's job; one y-axis only; 2px lines; bars with 4px rounded data-ends; target lines dashed in `ink-2` with a mono label; recessive grid (horizontal only); crosshair tooltip on axis charts; legend only for ≥ 2 series; highlight-one by default. Config (series, targets, format, ticks) is passed in from data/config, never hardcoded in chart components.

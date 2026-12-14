# Animation Guidelines

Motion explains change; it never decorates. Everything is off under `prefers-reduced-motion: reduce`.

## Tokens
| Token | Value | Use |
|---|---|---|
| `--duration-fast` | 120ms | Hover/press colour changes |
| `--duration-base` | 180ms | Fades, menus |
| `--duration-slow` | 240ms | Drawers, larger surfaces |
| `--duration-chart` | 600ms | Chart entry |
| `ease-out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Entrances (default) |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Looping indicators |

## Catalogue (`animate-*` utilities)
| Utility | Motion | Where |
|---|---|---|
| `fade-in` | opacity 0→1, 180ms | Overlays' scrim, tab content |
| `pop-in` | 4px rise + 0.98→1 scale, 160ms | Menus, dialogs |
| `slide-in-right` | translateX 100%→0, 240ms | Drawer |
| `toast-in` | 8px rise + fade, 220ms | Toasts |
| `grow-x` | scaleX 0→1 from left, 600ms, staggered 40ms | Bars, meters |
| `tick-in` | opacity 0.12→1, staggered 14ms per tick | Tick gauge |
| `shimmer` | background sweep, 1.6s loop | Skeletons |
| `pulse-dot` | opacity pulse, 2.4s loop | Live/syncing indicators only |
| Recharts line draw | 600ms | Line charts (disabled under reduced motion via `useReducedMotion`) |

## Rules
1. Entrances only; no exit choreography beyond Radix defaults.
2. Animate `opacity` and `transform` only (no layout properties).
3. Stagger ≤ 40ms per item and ≤ ~600ms total.
4. No looping motion except loading (shimmer) and live status (pulse-dot).
5. Hover: colour/border change only — no movement, no scale.
6. Reduced motion: global CSS rule collapses all CSS animation/transition durations; JS-driven animation checks `useReducedMotion()` from `motion/react`.
7. `motion` (Framer Motion) is reserved for transitions CSS cannot do cleanly (e.g. shared layout, presence) — none needed yet.

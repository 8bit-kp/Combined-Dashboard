# Brand Identity — "Dark command center"

Status: **Approved (Gate 3, 2026-12-14)** · Decision trail: D-06 (direction), D-09 (accent + fonts), D-10 (logo).

## 1. Positioning
A security-operations console built for executives. It should feel like a tool professionals trust at 2 a.m. — calm, exact, fast to read — not a marketing site and not a toy.

**Personality:** precise · composed · candid · quietly confident.
**Not:** neon "hacker" aesthetics, glow, gradients, glassmorphism, 3-D, emoji, alarmism.

## 2. Core ideas
| Idea | How it shows up |
|---|---|
| **Graphite planes** | Four near-neutral dark surfaces separated by tone and hairlines, not shadows. |
| **One accent marks what matters** | Electric lime (`#D4FF3F`) is used sparingly: the primary action, active navigation, and the single data series a chart is about. Everything else recedes to gray. |
| **Numbers are instruments** | All figures in JetBrains Mono with tabular numerals — values align and read like a readout. |
| **Status is sacred** | Green/amber/red are reserved for RAG status and always carry a word. The accent is never used to mean "good". |
| **Editorial headlines** | Cards lead with the takeaway ("Legacy ERP is the only group far below target"), with the metric name as a mono eyebrow. |
| **Humans in the loop** | Analyst notes explain what the numbers mean and what happens next. |

## 3. Signature elements
1. **Tick gauge** — 180° sweep of ticks, filled in the focus colour; target shown as a longer tick with an end dot.
2. **Target ledger** — `Target ········ 95%` dotted-leader rows under metrics.
3. **Dot + word status** badges.
4. **Mono eyebrows** — uppercase, tracked micro labels above titles and values.
5. **Drill corner** — a small ↗ square on cards that link deeper; fills with lime on hover.
6. **Highlight-one charts** — one focus series, the rest in context gray.
7. **Analyst note** — surface block with a 2px status rail and a mono byline.

## 4. Logo
Created 2026-12-14 at the user's request (no existing Consltek logo) — D-10.

**Mark:** a lime rounded tile (32-unit grid, radius 8) holding an open graphite **"C"** (stroke 3.4, round caps) with a **signal dot** in its opening. The dot is the same target marker used on the score gauge — the brand and the product share one idea: *where you are against where you should be*.

**Lockup:** mark + "Consltek" (Space Grotesk 600, tight tracking) + mono descriptor "SECURITY SCORECARD" (`components/layout/BrandMark.tsx`). `compact` renders the mark alone (collapsed sidebar, mobile).

| Asset | File |
|---|---|
| React component | `src/components/layout/BrandMark.tsx` (`LogoGlyph`, `BrandMark`) — themed via tokens |
| Favicon | `src/app/icon.svg` |
| iOS home-screen icon | `src/app/apple-icon.png` (180×180, full-bleed; iOS applies the corner mask) |

**Rules:** keep the tile lime and the glyph graphite in both themes; minimum size 16px; clear space = ¼ of the tile on every side; never recolour, outline, rotate, add effects or place the glyph without its tile.

Options considered: a tick-gauge glyph (illegible at 16px), "C" with a horizontal bar (read as "E"), shield + check (generic security cliché).

## 5. Voice
- Plain, specific, numeric: "3 short of target", not "slightly below expectations".
- Lead with the conclusion, then the evidence.
- Name the next action and owner when something needs attention.
- Never dramatise: "Needs attention", not "CRITICAL RISK!!".

## 6. Themes
Dark is the default and the reference. Light is a first-class alternative with the same structure; only values change (see `COLOR_SYSTEM.md` §4 for the one deliberate difference — the focus mark).

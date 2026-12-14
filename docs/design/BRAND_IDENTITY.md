# Brand Identity — "Dark command center"

Status: **Under Review (Gate 3)** · Decision trail: D-06 (direction), D-09 (accent + fonts).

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

## 4. Logo / wordmark
No official Consltek assets were provided. A neutral placeholder mark is used (`components/layout/BrandMark.tsx`): a lime block with a notched corner and a "cursor" bar, beside the wordmark "Consltek" and the mono descriptor "SECURITY SCORECARD". Replace with official assets when supplied.

## 5. Voice
- Plain, specific, numeric: "3 short of target", not "slightly below expectations".
- Lead with the conclusion, then the evidence.
- Name the next action and owner when something needs attention.
- Never dramatise: "Needs attention", not "CRITICAL RISK!!".

## 6. Themes
Dark is the default and the reference. Light is a first-class alternative with the same structure; only values change (see `COLOR_SYSTEM.md` §4 for the one deliberate difference — the focus mark).

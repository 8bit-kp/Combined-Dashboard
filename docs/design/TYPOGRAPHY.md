# Typography

## Typefaces
| Role | Family | Why | Source |
|---|---|---|---|
| UI, headings, body | **Space Grotesk** (variable 300–700) | Technical grotesk with character; distinct from generic SaaS sans | `src/app/fonts/SpaceGrotesk-Variable.woff2` (Latin subset, 22 KB) · SIL OFL 1.1 |
| Numbers, labels, IDs, timestamps | **JetBrains Mono** (variable 100–800) | Clear, unambiguous figures (0/O, 1/l); tabular by nature | `src/app/fonts/JetBrainsMono-Variable.woff2` (Latin subset, 40 KB) · SIL OFL 1.1 |

Loaded with `next/font/local` (`src/app/fonts.ts`) — self-hosted, `display: swap`, zero network calls. Licences ship beside the files. The earlier `geist` package was removed (TD-08).

## Scale (Tailwind `text-*`)
| Token | Size / line | Font | Use |
|---|---|---|---|
| `display` | 64 / 64 | mono, 500, −0.04em | Security score |
| `kpi-lg` | 40 / 44 | mono, 500 | Hero KPI |
| `kpi` | 32 / 36 | mono, 500, −0.025em | Metric card value |
| `2xl` | 28 / 34 | sans, 600, −0.025em | Page title |
| `xl` | 24 / 32 | sans, 600 | Section title |
| `lg` | 20 / 28 | sans, 500 | Sub-section, drawer title |
| `md` | 16 / 24 | sans, 500 | Card headline |
| `base` | 14 / 22 | sans, 400 | Body (default) |
| `sm` | 13 / 20 | sans | Controls, table cells |
| `xs` | 12 / 18 | sans | Captions, helper text |
| `micro` | 11 / 16 | mono, uppercase, +0.08em | Eyebrows, metadata, axis labels |

## Rules
1. **Every number in mono** — KPI values, table figures, deltas, ledgers, axis ticks. Add `tabular` where columns must align.
2. **Units are smaller and lighter** than the value (`96` `%` in `ink-3`).
3. **Eyebrow → headline** pattern: mono micro label for the metric name, sans headline for the takeaway.
4. Body text ≤ 75 characters per line on reading surfaces.
5. Weights: 400 body, 500 headings/values, 600 page titles only. No bold body text for emphasis — use `ink` vs `ink-2`.
6. Sentence case everywhere except mono micro labels (uppercase).

# Design Inspiration — Stage B Analysis & Proposed Direction

Analysed 2026-12-14 · Source: `Combined Dashboard/INSPO/` (4 screenshots).

> **Gate 2 outcome (2026-12-14):** the §4 "Quiet Instrument" direction was **rejected** by the user. Chosen direction: **Dark command center** (dark-first graphite, one vivid accent, technical grotesk + mono numerals; light mode secondary) — D-06. Sections 1–3 (reference analysis, patterns, anti-patterns), 4.5 signature *patterns* (target ledger, analyst notes, drill affordance, highlight-one charts, status = dot + word) and §5–6 (resources, libraries — approved) still apply. Colour, typography and identity are redefined in `docs/design/` during Task 3.

None of these screens is reproduced. Each is mined for specific, purposeful patterns; the combination below is original and tuned to an executive security-reporting product.

---

## 1. Reference-by-reference analysis

### R1 — "Skymetrics" Markets (dark + light pair, 2014×1330)
| Aspect | Observation | Take / Leave |
|---|---|---|
| Layout | Left sidebar (logo + collapse toggle, icon + label items, Help/Settings pinned bottom); page title + one-line description; filters as pill dropdowns top-right | **Take** sidebar anatomy, title + description header |
| Themes | Same layout rendered in true dark and light — themes are *selected*, not inverted | **Take** paired themes from one token set |
| Colour | Almost fully neutral; one accent (green) used only to highlight the focused bar/line | **Take** monochrome-first charts, one highlight |
| Numbers | Wide monospaced/tabular numerals for KPI values (€28,735.69) — instrument-like precision | **Take** mono for data metadata; tabular figures for values |
| KPI cards | Label top-left, delta badge top-right (+14% / −41%), big value, "Compared to previous 7 days" caption | **Take** delta-vs-previous pattern (maps to our "vs October") |
| Charts | Bar chart: grey bars + one highlighted bar + floating tooltip with timestamp; line chart with faint comparison line; segmented share bar above a table | **Take** highlight-one-bar, ghost comparison line, segmented share bar |
| Tables | Dense, borderless rows, inline ↑/↓ per cell, coloured dot per row | **Take** dense calm tables; **Leave** per-cell arrows (noise for executives) |
| Filters | Chip row with active chip filled black | **Take** for department/device-group quick filters |

### R2 — "Listing Readiness" (light, 1970×1318)
| Aspect | Observation | Take / Leave |
|---|---|---|
| Layout | Icon-only rail; text tabs with underline active state; lots of whitespace | **Take** collapsed-rail state for the sidebar |
| Score | "Readiness 78 / 100" with small donut + "Dimension breakdown" list (LEGITIMACY 100%…) | **Take** score + dimension list — maps directly to Security Score + 6 pillars |
| Roadmap cards | Fraction (3/3, 11/13, 15/15) + status pill (COMPLETED / IN PROGRESS) + explanatory copy | **Take** for Projects & roadmap, policy/vendor fractions |
| Status tiles | Uppercase mono label, dot-pill verdict (STRONG / FAIR / NOT ENOUGH DATA), one-line explanation, "How to fix ↗" link | **Take** — strongest match for RAG metric explanations and "what to do" links |
| Stepper | Check-circle checklist with active step | **Take** for Add-integration modal steps |
| Type | Uppercase monospace micro-labels; neutral grotesk body | **Take** mono eyebrow labels |
| Tables | Soft zebra rows, numbered pagination (01 02 03 … 185), "loaded page 1 of N" | **Take** pagination style for "View all" drawers |

### R3 — "Insighta" (dark purple, 1738×1318)
| Aspect | Observation | Take / Leave |
|---|---|---|
| Nav | Segmented pill group top-centre; search, notifications, avatar top-right | **Leave** top nav (sidebar chosen); **Take** compact icon-button cluster |
| KPI cards | Circular ↗ button top-right signals "open detail" | **Take** — explicit drill-down affordance for metric cards |
| Heatmap | Cells with **hatched pattern** for the lowest band — encodes without colour alone | **Take** hatching for "not yet earned", low-band, and print/CVD mode |
| Notes | "Warning:", "AI forecast:", "AI note:" blocks pinned to card bottom | **Take** as *Analyst note* blocks for our editorial takeaways & recommendations |
| Gauge | Quality score as a ring of discrete ticks | **Take (adapted)** tick gauge for the Security Score, monochrome with band markers |
| Distribution | 3-part segmented bar with % labels below | **Take** for agent health, time-of-day style splits |
| Visual effects | Neon glow lines, purple gradients, glowing promo card | **Leave** entirely — conflicts with "trustworthy, no glow, no gradients" |

### R4 — Delivery dashboard (dark, 1926×1340)
| Aspect | Observation | Take / Leave |
|---|---|---|
| Layout | Icon rail with active item bar; avatar + bell at bottom | **Take** rail active-indicator |
| KPI cards | Sparkline on top, value, then **"Goal ······ 8,000 / Average ······ 9,450" dotted leader rows** | **Take** — the *target ledger*: perfect for value vs target vs last period |
| Score | Ring gauge "7.4" with "Target: 8.0 reliability" | **Take** score + explicit target line |
| Progress | Thin progress bars with start/end labels (Code Freeze → Production) | **Take** for project progress, SOC 2 evidence |
| Tables | Tinted header band, trend ↗ 32% coloured | **Take** tinted header band |
| Promo hero | 3-D chrome blob, "Try it now" | **Leave** — decorative, no purpose |

## 2. Cross-reference patterns (what all four agree on)

1. **Neutral canvas, colour is scarce** → colour must earn its place (status or focus).
2. **Hairline-bordered surfaces, little/no shadow** in light mode; tonal layering in dark mode.
3. **Big numerals with small captions**; numbers are the hero, chrome recedes.
4. **Delta + comparison context on every KPI.**
5. **Persistent left navigation** (3 of 4) with a collapsible rail state.
6. **Pill dropdowns** for period/entity filters, top-right.

## 3. Anti-patterns observed (and banned for this project)

Glow/neon strokes, purple gradients, glassmorphism, 3-D blobs, per-cell trend arrows on every column, emoji/flag decoration, promo cards inside a reporting tool, colour-only status.

---

## 4. ~~Proposed brand direction — "Quiet Instrument"~~ (rejected, kept for the record)

> A calm, precise reporting instrument. The canvas is quiet and neutral so that the few things in colour — a status that needs attention, the current period, the customer's own score — are impossible to miss. It should read like a well-made annual report that happens to be live.

### 4.1 Personality
Assured · precise · plain-spoken · discreet. It never sells; it informs. Board members should feel the product is *accurate*, and the vCISO should feel it makes them look prepared.

### 4.2 Deliberate departures from the Stage A prototype
| Prototype | New direction |
|---|---|
| Navy header band + 7 top tabs | Neutral left sidebar (collapsible to rail) + slim top bar |
| Navy/gold/teal data colours | Neutral greys + single cobalt accent; RAG colours reserved for status |
| Warm cream page, white cards | Cool neutral page, hairline-bordered surfaces; true dark theme |
| Slab-serif headlines, condensed bold numerals | One grotesk family (Geist) + its mono for data metadata |
| Donut score gauge | Tick gauge with band markers |
| Red alert sentences inside cards | Structured *Analyst note* blocks (icon + label + text) |
| Gold "Back to overview" CTA on every page | Breadcrumbs + sidebar; primary CTA reserved for *Export board report* |

### 4.3 Colour (validated with the dataviz validator, both themes)
| Role | Light | Dark | Notes |
|---|---|---|---|
| Page | `#F5F6F8` | `#0C0D0F` | cool neutral, not cream |
| Surface | `#FFFFFF` | `#141518` | cards, chart surface |
| Surface raised | `#FFFFFF` + shadow-sm | `#1B1D21` | menus, dialogs |
| Hairline border | `rgba(15,18,25,0.09)` | `rgba(255,255,255,0.08)` | |
| Ink primary / secondary / tertiary | `#14161A` / `#5B616E` / `#8A909C` | `#EDEEF0` / `#A0A6B1` / `#6E7480` | |
| **Brand accent — Cobalt** | `#3563E9` | `#5B84FF` | focus series, links, primary button, active nav |
| Chart context (neutral marks) | `#CDD2DA` | `#3A3E46` | non-focused bars/lines |
| Status good / warning / critical | green / amber / red tuned for AA text on tinted pills (finalised in Task 3) | | always dot/icon + label |

Categorical series (fixed order, never cycled) — **PASS all checks** light (`#3563E9, #00A29B, #8B5CF6, #D9488F`) and dark (`#5B84FF, #0FA89F, #A283FA, #EC6AA8`). Max 4 categorical series per chart; the 6-pillar stacked bar uses a single-hue cobalt ordinal ramp with direct labels, plus hatched "not yet earned".

Why cobalt: it is distinct from all three RAG hues (so the accent can never be mistaken for a status), reads as trustworthy without being the generic SaaS indigo, and holds contrast in both themes.

### 4.4 Typography
- **Geist** (UI + headings + KPI values) and **Geist Mono** (eyebrow labels, source chips, timestamps, device IDs, table numerics). Self-hosted via the `geist` npm package — no runtime network calls.
- Numerals: tabular figures in tables/axes; proportional for hero values.
- Headlines in sentence case, medium weight, tight tracking. Chart takeaway headlines ("Finance needs targeted training") stay — the editorial voice is kept, rendered in the sans.
- Scale draft (finalised Task 3): 12 / 13 / 14 / 16 / 20 / 24 / 32 / 48 / 64 px.

### 4.5 Signature elements (what makes it recognisably ours)
1. **Tick gauge** for the Security Score: 50 ticks, filled to the score in cobalt, band boundaries (50/70/85) marked beneath, target tick emphasised.
2. **Target ledger** on every metric: value, then dotted-leader rows — `Target ······ 95%` · `Last month ······ 94%` · `Source ······ Vuln mgmt`.
3. **Status = dot + word**, never colour alone; hatch fill as the secondary channel.
4. **Analyst note** blocks at card foot: small icon + "Analyst note" / "Recommendation" label + one sentence; links to the related decision.
5. **Mono metadata layer**: every number can show where it came from and when (source + "synced 4 min ago").
6. **Highlight-one charts**: context in neutral grey, focus (current period / this customer / worst department) in accent or status.
7. **↗ drill affordance** on every card that opens a deeper screen.

### 4.6 Layout & navigation (answers Q-11)
- **Sidebar** (240px, collapsible to 64px rail; drawer on < 1024px). Groups: *Overview* (Executive Overview › Security Score) · *Security* (Protection Controls › Patch Compliance, Human Layer, Detection & Response) · *Operations* (Managed Services, Compliance) · *Platform* (Integrations). Child screens appear nested under their parent — no new top-level items.
- Sidebar foot: customer switcher (company + industry), theme toggle, "Sample data" indicator.
- **Top bar**: breadcrumbs · period picker · primary **Export board report**.
- Content: 12-column grid, max width ~1440px, 24px gutters; cards 12px radius, 1px hairline, no shadow in light; tonal step in dark.

### 4.7 Motion
Purposeful only: 150–200ms ease-out for menus/tooltips, 240ms drawer/dialog, charts draw in once on first view (≤ 600ms), number tick-up on the score only. All disabled under `prefers-reduced-motion`.

### 4.8 Iconography
Lucide icons (1.5px stroke, 16/20px), outline only. No emoji, no flags.

### 4.9 Wordmark direction
The client company is real, so we do **not** invent a new Consltek logo. Proposal: use a neutral wordmark "Consltek" set in Geist Semibold with a product descriptor "Security Scorecard", plus a minimal abstract mark (four ascending ticks echoing the gauge) — easily swapped for official Consltek assets if provided.

---

## 5. Design resource evaluation (master prompt §10)

| Resource | What it is | License | Requirements | Verdict |
|---|---|---|---|---|
| **ha11mark** (Nutlope/ha11mark) | Repository returns **404** — not available | — | — | **Not usable** |
| **Astryx** (meta/astryx) | Full React 19 design system (150+ components, StyleX, CLI that writes `CLAUDE.md`), beta | MIT | Node ≥ 22.13, React 19, StyleX | **Not adopted** — would impose its own visual identity and a second styling system alongside Tailwind; conflicts with "original identity" and "avoid unnecessary dependencies" |
| **Hairline** (lucasmarkes/hairline) | 33 animated isometric line illustrations (React/vanilla, zero deps) | MIT | React ≥ 18 (optional) | **Not adopted for now** — decorative; may revisit for empty states only if they look generic in Task 7 |
| **21st MCP** (21st-dev/magic-mcp, now "21st MCP") | Hosted MCP server for component search/generation | ISC | 21st.dev account (OAuth) or API key; AI generation requires a paid AI-access tier | **Not adopted** — external hosted service + account; our component set is small and bespoke. Can be added later by you if wanted |
| **Unslop** (heydamir/unslop) | Claude Code skill that audits AI-looking UI and fixes it pass by pass | CC-BY-4.0 | `claude plugin install unslop --marketplace heydamir/unslop`; optional Playwright for snapshots; optional paid image gen (not needed) | **Recommended for Task 7** visual-quality audit — needs your OK to install the plugin (project scope) |

Already available locally: the **dataviz** skill (used here to validate the palette; will govern all charts).

## 6. Libraries proposed for Task 2 (need approval — affect architecture)

| Need | Proposal | Why | Alternative |
|---|---|---|---|
| Accessible primitives (dropdown, dialog, drawer, tooltip, tabs, popover) | **Radix UI** primitives, styled with Tailwind | Keyboard/ARIA correctness without imposing visuals | Headless UI; hand-rolled |
| Charts | **Hand-built SVG** for bar lists, progress, gauge, heatmap, stacked bars, sparklines (server-renderable) + **Recharts** only for axis charts needing crosshair tooltips (line, column) | Full brand control and small bundle for most charts; Recharts handles responsive axes/tooltips well | visx for everything (more code); Recharts for everything (harder to make on-brand) |
| Motion | **Motion** (`motion/react`) for drawer/dialog/page transitions only; CSS for hovers | Small, reduced-motion aware | CSS-only |
| Icons | **lucide-react** | Consistent outline set, tree-shakable | — |
| Fonts | **geist** npm package | Self-hosted, no network | `next/font/google` (fetches at build) |

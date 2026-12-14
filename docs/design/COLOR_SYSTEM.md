# Colour System

Source of truth: `src/app/globals.css` (`:root` / `[data-theme]` values → `@theme inline` utilities). Components use utilities such as `bg-surface`, `text-ink-2`, `stroke-focus` — never raw hex.

All checks below were run with the dataviz validator (`validate_palette.js`, OKLab ΔE×100) and WCAG contrast on 2026-12-14.

## 1. Tokens

| Token | Dark | Light | Use |
|---|---|---|---|
| `page` | `#0E0F11` | `#F3F4F6` | App background |
| `surface` | `#16181B` | `#FFFFFF` | Cards |
| `surface-2` | `#1D2024` | `#F7F8FA` | Hover, raised, emphasis card, notes |
| `surface-3` | `#24282D` | `#EEF0F3` | Tracks, wells, active tab |
| `line` / `line-strong` | white 8% / 14% | ink 10% / 16% | Hairlines, control borders |
| `ink` | `#ECEDEF` | `#111317` | Primary text, values |
| `ink-2` | `#9BA1AB` | `#4B515C` | Secondary text |
| `ink-3` | `#868C96` | `#646A75` | Labels, metadata, axes |
| `accent` | `#D4FF3F` | `#C8F02E` | Fills: primary button, active nav, selection |
| `accent-fg` | `#0E0F11` | `#0E0F11` | Text/icons on accent fills |
| `accent-text` | `#D4FF3F` | `#111317` | Accent-coloured text (light falls back to ink) |
| `accent-soft` | lime 12% | `#EEF9C4` | Selected wash, accent badge |
| `focus` | `#D4FF3F` | `#111317` | The highlighted data mark (series, gauge, bar, end dot) |
| `context` | `#3A3F46` | `#C9CED6` | Non-focused data marks |
| `grid` / `axis` | `#24272C` / `#3F444B` | `#E8EAEE` / `#C2C7CF` | Chart scaffolding |
| `series-1` / `series-2` | `#5B84FF` / `#EC6AA8` | `#3563E9` / `#D9488F` | Two-series comparisons |
| `ring` | `#D4FF3F` | `#111317` | Keyboard focus outline |
| `good` (+`-text`, `-soft`) | `#2BB673` / `#4CD08F` | `#1E9E5F` / `#157A47` | Status: on target |
| `warning` | `#F5A524` / `#F7B84B` | `#E59A0B` / `#8A5300` | Status: improving / high severity |
| `critical` | `#F05252` / `#FF7A7A` | `#DC2626` / `#B42318` | Status: needs attention / critical |
| `info` | `#5B84FF` / `#8AA8FF` | `#3563E9` / `#2448B8` | Informational, syncing |

## 2. Accent selection (D-09)

Candidates were tested against the status colours they could be mistaken for (dark surface `#16181B`):

| Accent | vs good | vs warning | Verdict |
|---|---|---|---|
| **Electric lime `#D4FF3F`** | ΔE 27.7 normal · 24.2 protan ✅ | ΔE 22.4 normal · 14.4 deutan ✅ | **Chosen** |
| Signal orange `#FF7A1A` | — | ΔE 9.5 normal · 5.5 deutan ❌ | Rejected — reads as amber |
| Ice cyan `#3DDCFF` | ΔE 21.4 ✅ | ΔE 28.3 ✅ | Passes as a fill, but at chart lightness (`#22B8CF`) only ΔE 13.2 from good ❌ |

## 3. Contrast (WCAG 2.2)

| Pair | Ratio | Requirement |
|---|---|---|
| ink on surface (dark) | 15.2 | AA text ✅ |
| ink-2 on surface (dark) | 6.8 | AA text ✅ |
| ink-3 on surface (dark) | 5.3 | AA text ✅ |
| lime on surface (dark) | 15.4 | — |
| accent-fg on lime button | 16.6 | AA text ✅ |
| ink-3 on white / page (light) | 5.4 / 5.0 | AA text ✅ |
| accent-fg on light lime button | 14.6 | AA text ✅ |
| good / warning / critical marks on dark surface | 6.8 / 8.7 / 5.1 | 3:1 graphics ✅ |
| status text on status tint — dark | 7.7 / 8.6 / 6.5 | AA text ✅ |
| status text on status tint — light | 4.7 / 5.7 / 5.7 | AA text ✅ |
| warning mark on white (light) | 2.3 | ⚠ below 3:1 → always paired with a text label (rule §5.2) |

## 4. The light-mode focus mark
A darkened lime that is legible on white (`#7A9E00`) sits only ΔE 8.9 from the light good-green and ΔE 3.8 (protan) from amber — it would be confused with status. No lime/olive variant passed (tested `#6E8F00`, `#8C9A00`, `#A3B300` against three green variants). **So in light mode the focus mark is ink (`#111317`)**, and lime appears only as fills with dark text. Structure and meaning are identical across themes; only the value differs.

## 5. Rules
1. **One accent.** Lime appears at most a few times per view: the primary button, the active nav item, and the focus mark of each chart.
2. **Status is reserved.** `good / warning / critical` mean RAG status or severity only, always with a text label (and dot or icon). Never use them for categories or decoration.
3. **Highlight one, recede the rest.** Charts show the series the headline is about in `focus`; others in `context`.
4. **Two categorical series max** (`series-1`, `series-2`; validated ΔE 25.1 normal / 13.2 protan dark, 29.0 / 15.0 light). A third hue (violet) failed against blue (ΔE 2.4 protan) and was dropped. More series → highlight-one, small multiples, or a table.
5. **Text never wears a series colour.** Values and labels use ink tokens; a coloured swatch beside them carries identity.
6. **Dark status pair note:** warning vs good in dark mode is ΔE 7.6 under protanopia (legal 6–8 band) — permitted only because status always has a label.
7. **No gradients, glows or translucency effects** beyond the sticky header's subtle backdrop blur and overlay scrims.

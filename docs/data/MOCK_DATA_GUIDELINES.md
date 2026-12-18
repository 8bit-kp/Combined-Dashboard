# Mock Data Guidelines

How Phase 0 mock data is built so every screen stays realistic and internally consistent for any customer and month. Decision: D-12.

## 1. Where data lives

| Layer | Path | Holds |
|---|---|---|
| Config | `src/data/config/` | Metric definitions and targets (`metrics.ts`), pillars, weights and bands (`score.ts`), source labels (`sources.ts`), months (`periods.ts`) |
| Fixtures | `src/data/mock/customers/<id>/index.ts` | Raw facts per customer, typed by `CustomerData` in `src/data/mock/schema.ts` |
| Generator | `src/data/mock/generate.ts` | `track()`, `series()`, `flat()` |
| Derivation | `src/lib/` | Status (`metrics.ts`), score (`score.ts`), sentences (`narrative.ts`), windows and splits (`series.ts`) |
| Repository | `src/lib/data/*.ts` | One async getter per screen; the only code that reads fixtures |

Components never import fixtures or config with business values; they receive view models as props.

## 2. Rules

1. **Facts in fixtures, everything else derived.** RAG status, "improving", "x of 9" counts, the overall score, bands, totals, shares, age buckets, urgency and all generated sentences are computed. Never type a status or a total by hand.
2. **Month-aware.** Every monthly series runs from the customer's onboarding month (`dataStart`) to 2026-11. Charts show up to 12 months ending at the selected month and get shorter before a year of data exists.
3. **Reference values are exact anchors.** Corvane (baseline) reproduces every prototype value for November 2026. Values read from chart pixels are marked `// est.`
4. **Generated months are deterministic.** `track(seed, start, anchors, opts)` interpolates between anchors and adds seeded noise (`jitter`), so server and client render identical numbers. Anchor months are never altered.
5. **Scores come from pillars.** Each pillar has quarterly scores; overall = Σ weight × pillar score, floored (82.55 → 82).
6. **Dates are real.** Decisions have `raised`, `decideBy` and `closedIn`; a decision shows while open. Upcoming items show within 90 days of the report date (month end + 7 days). Months with none show an empty state.
7. **Trend targets use a baseline.** "Increasing" compares with the trailing 3-month average, so one flat month doesn't flip status.
8. **Page filters re-slice, never re-source (D-14).** A time range sums event counts and averages rates over the window; coverage and inventory stay as of month end. Device-group figures are split from organisation totals with `apportion` / `apportionCapped`, so groups always add back up to the whole.
9. **Generated rows add up.** S06 incidents come from `data/mock/incidents.ts`, one per incident counted on S01. S04 findings come from `data/mock/findings.ts`: one row per open critical/high finding, split by group with the same weights as S03 and aged with S01's buckets. Reference rows are pinned by detection date.
10. **Sub-group series follow the parent.** Department rates are stored once (latest month) and scaled along the organisation's series, so a department view never contradicts the organisation's trend; department counts are apportioned shares that sum to the organisation's total.
11. **Fictional only.** Company and person names are invented (D-11). Generic source categories on most screens; vendor names only on Integrations.

## 3. Customer profiles

| Customer | Profile | Onboarded | Story |
|---|---|---|---|
| Corvane Health Partners | Baseline (prototype values) | Jul 2025 | Steady gains; high-severity patching, phishing and training still amber; ERP upgrade decision |
| Brightmoor Manufacturing | Weaker | Oct 2025 | Identity and EDR improving; patching slipped since summer; training stalled; one contained breach (Jul 2026); overdue OT decision |
| Alderline Legal LLP | Stronger | Dec 2024 (data start) | Nearly everything at target; training the one amber; SOC 2 next |

## 4. Adding data for a new screen

1. Add the raw fields to `CustomerData` (schema) and fill them for all three customers.
2. Put targets and labels in `src/data/config/`.
3. Derive status and text in `src/lib/`; shape the view model in a getter in `src/lib/data/`.
4. Check every customer × month with a quick script before building UI.

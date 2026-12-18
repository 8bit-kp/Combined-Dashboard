# Project Decisions

Chronological log of decisions that affect architecture, functionality, branding, scope or process. Newest last.

| # | Date | Decision | Decided by | Context / reference |
|---|---|---|---|---|
| D-01 | 2026-12-14 | `COMBINED DASHBOARD CODE/` is the app root; `docs/` and git live there. `PROTOTYPE/` and `INSPO/` stay outside the repo and are never committed. | User | Q-01 |
| D-02 | 2026-12-14 | Phase 0 ships 3 mock customers (1 detailed + 2 profiles); customer switch changes all data. | User | Q-03 |
| D-03 | 2026-12-14 | Git initialised in the app root, branch `main`, remote `origin` = `https://github.com/8bit-kp/Combined-Dashboard.git`. Commits authored by the user's own git identity, with **no AI co-author trailer**. | User | Gate/Git section of master prompt |
| D-04 | 2026-12-14 | All remaining open-question recommendations (Q-02, Q-04–Q-10, Q-12–Q-20) accepted as defaults ("do whatever is best for now"). | User (delegated) | `docs/references/OPEN_QUESTIONS.md` |
| D-05 | 2026-12-14 | The 4 screenshots in `INSPO/` are the Stage B set; Task 1 starts. | Claude (delegated) | Q-02 |
| D-06 | 2026-12-14 | "Quiet Instrument" direction (neutral + cobalt) **rejected**. New theme direction: **Dark command center** — dark-first graphite, one vivid accent, technical grotesk + mono numerals, light mode secondary. Detailed in Task 3. | User | Gate 2 |
| D-07 | 2026-12-14 | Libraries approved: Radix UI primitives, hand-built SVG charts + Recharts for axis charts, Motion, lucide-react, self-hosted fonts. | User | Gate 2 Q3 |
| D-08 | 2026-12-14 | Unslop Claude Code plugin installed at project scope (`.claude/settings.json`) for the Task 7 visual audit. | User | Gate 2 Q4 |
| D-09 | 2026-12-14 | Accent = **electric lime `#D4FF3F`** (user delegated: "you pick"); chosen by palette validation over signal orange and ice cyan. Fonts: Space Grotesk (UI) + JetBrains Mono (numbers). Light mode uses ink for chart focus marks. | Claude (delegated) | `docs/design/COLOR_SYSTEM.md` §2, §4 |
| D-10 | 2026-12-14 | Gate 3 approved. Logo created (user has none; asked for a minimal one): lime tile with an open graphite "C" and a signal dot echoing the gauge's target marker. Used in-app, as favicon and iOS icon. | User (approval) · Claude (design) | `docs/design/BRAND_IDENTITY.md` §4 |
| D-11 | 2026-12-14 | Mock customers: **Corvane Health Partners** (baseline — carries the prototype values), **Brightmoor Manufacturing** (weaker posture), **Alderline Legal LLP** (stronger posture). All fictional; default customer Corvane, default month Nov 2026. | Claude (delegated, D-04) | `src/data/mock/customers.ts` |
| D-12 | 2026-12-14 | Mock data is month-aware: per-customer monthly series from onboarding to Nov 2026 (exact reference values as anchors, seeded noise between). Status, the overall score (Σ pillar weight × score, floored), summary counts and narrative sentences are derived, never hand-written. Decisions and upcoming items carry real dates; reports are presented 7 days after month end. "Increasing" targets compare with the trailing 3-month average. | Claude (delegated, D-04) | DATA_ARCHITECTURE §2 |
| D-13 | 2026-12-14 | "Export board report" prints the Executive overview in the light theme (browser Save as PDF), per Q-04. | Claude (delegated, D-04) | Q-04 |
| D-14 | 2026-12-19 | S03 page filters. **Device group** options come from each customer's own groups (Corvane: Windows, macOS, production servers, legacy ERP servers, network devices); "Third-party apps" is a patch category, so it appears on S04 only. The filter scopes EDR, agent health, patching and device exceptions; identity, privileged-account and unmanaged-device figures stay organisation-wide and the page says so. **Time range** (30 days / 90 days / 12 months, default 30 days): event counts are summed and patch rates averaged over the range; coverage, inventory and open findings stay "as of month end". | Claude (delegated, D-04) | Q-06, DATA_ARCHITECTURE §1 |
| D-15 | 2026-12-19 | Brightmoor's EDR decision text corrected from "106 endpoints" to "57 endpoints" so it matches its own October EDR coverage (92% of 708). | Claude (data consistency) | S01 decisions, S03 |

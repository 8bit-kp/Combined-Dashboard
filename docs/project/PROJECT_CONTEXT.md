# Project Context — Combined Sequence Dashboard

> Permanent source of truth for objectives, rules, stack and constraints.
> Read this first. Update it only when a rule or constraint genuinely changes, and log why in `PROJECT_DECISIONS.md` (once created).

## 1. What we are building

A unified **Customer Security & Managed Services Dashboard** for Consltek (an MSP / MSSP offering vCISO, SOC, managed IT and GRC-as-a-Service). It gives a customer's executives and board a monthly, plain-English view of security posture, backed by drill-downs for each control area.

The information architecture, metrics, charts and workflows come from 9 prototype screenshots plus a metric→source spreadsheet and a scorecard template (see `docs/references/`). **The prototype's visual design must NOT be copied.** We create a new, original, premium visual identity.

Primary audience: customer executives / board members (non-technical), presented by a Consltek vCISO. Secondary: Consltek account / service staff preparing the report.

## 2. Phase

**Phase 0 — Frontend UI prototype.** Frontend only, all data local and mocked.

## 3. Stack (required)

- Next.js (App Router) · React · TypeScript (strict) · Tailwind CSS
- Reusable component architecture, feature-based organization where it helps
- Local typed mock data in `src/data/`
- Responsive: desktop, laptop, tablet, mobile

## 4. Hard constraints

- No database, backend, real auth, real API integrations, external data dependencies, or production infrastructure.
- No accidental external network calls at runtime (fonts must be self-hosted via `next/font` or local files).
- No business data hardcoded inside components — components receive typed data.
- Chart *configuration* is separate from chart *rendering*.
- Mock data, types, components, UI and transformation logic are kept separate so a real API can replace the data source without rewriting visual components.
- Avoid unnecessary dependencies and abstractions.
- Every visible control must do something meaningful; backend-only actions are simulated clearly.
- Respect `prefers-reduced-motion`. Meet WCAG AA contrast.

## 5. Process rules

- Execute tasks in order (see `docs/development/TASK_TRACKER.md`). A task is complete only when its acceptance criteria are verified.
- Approval gates:
  1. After reference analysis → wait for design inspiration.
  2. After inspiration analysis → present brand direction, wait for approval.
  3. After design-system showcase → approval before building full shell.
  4. After shell → report, proceed unless a decision is needed.
  5. After each screen → report, update tracker.
  6. After final QA → full project report.
- Ask before decisions that substantially change architecture, functionality, branding or scope. Do not invent screens not in the inventory without asking.
- All project Markdown lives in `docs/`. Only exception: root `CLAUDE.md` (points here).
- Git: repo at the app root, branch `main`, remote `origin` → github.com/8bit-kp/Combined-Dashboard. Commit under the user's git identity with NO AI co-author trailer. Never commit `PROTOTYPE/` or `INSPO/`. No destructive git operations or history rewrites without approval.

## 6. Folder layout (workspace)

```
Combined Dashboard/
├── PROTOTYPE/                 # Stage A references (read-only)
├── INSPO/                     # Stage B design inspiration (read-only)
└── COMBINED DASHBOARD CODE/   # ← the Next.js app root (this repo)
    ├── CLAUDE.md
    ├── docs/
    └── src/ … (created in Task 2)
```

## 7. Key documents

| Doc | Purpose |
|---|---|
| `docs/development/TASK_TRACKER.md` | Task/subtask status, blockers |
| `docs/development/SCREEN_STATUS.md` | Per-screen implementation + test status |
| `docs/references/SCREEN_INVENTORY.md` | Every screen, widget, chart, table, control |
| `docs/references/NAVIGATION_MAP.md` | Routes and navigation relationships |
| `docs/data/DATA_DICTIONARY.md` | Metric definitions, units, targets, status rules |
| `docs/data/FUTURE_INTEGRATIONS.md` | Data requirements per widget for Phase 1 |
| `docs/references/OPEN_QUESTIONS.md` | Unresolved decisions |

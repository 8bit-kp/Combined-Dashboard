# CLAUDE.md

Combined Sequence Dashboard — Phase 0 frontend prototype (Next.js App Router · React · TypeScript strict · Tailwind · local mock data only).

**Read `docs/project/PROJECT_CONTEXT.md` first** — it holds the rules, constraints and approval gates.

- All project docs live in `docs/` (never elsewhere). Keep `docs/development/TASK_TRACKER.md` and `docs/development/SCREEN_STATUS.md` current after every task/screen.
- References (read-only): `../PROTOTYPE/` (Stage A screens), `../INSPO/` (Stage B design inspiration). Do not copy the prototype's visual design.
- Next.js 16.5 has breaking changes vs older versions: read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code.
- Commands: `npm run dev` · `npm run check` (typecheck + lint) · `npm run build`.
- No backend, DB, real auth, external APIs, or runtime network calls. No business data inside components.
- Ask before decisions that change architecture, functionality, branding or scope.
- Git: commit as the user (their git identity), never add a Claude/AI co-author trailer. No history rewrites or force pushes without approval.

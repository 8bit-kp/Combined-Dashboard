# Development Workflow

## Per task
1. Read `docs/project/PROJECT_CONTEXT.md` and the task's section in `TASK_TRACKER.md`.
2. Expand the task into subtasks in the tracker; set status **In Progress**.
3. Implement in small steps; keep docs in step with code.
4. Verify against the task's acceptance criteria: `npm run check`, `npm run build`, manual/route checks as relevant.
5. Record verification results and files changed in the tracker; set **Completed** (or **Under Review** at an approval gate).
6. Commit + push a checkpoint.

## Per screen (Task 6)
Review inventory → identify components → build mock data → layout → charts/tables → filters/interactions → responsive check → visual consistency check → update `SCREEN_STATUS.md` → commit. Do not start the next screen until the current one passes basic verification.

## Approval gates
See `PROJECT_CONTEXT.md` §5. Gate 3 (design-system showcase) must be approved before the full shell is built.

## Quality tools
- `npm run check` — typecheck + lint.
- **Unslop** Claude Code plugin (installed at project scope, `.claude/settings.json`) — run `/unslop` during Task 7 for a visual-quality audit.
- **dataviz** skill — governs chart forms, palette validation and mark specs.

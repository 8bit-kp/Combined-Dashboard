# Coding Conventions

## TypeScript
- Strict mode with `noUncheckedIndexedAccess`; never use `any` (use `unknown` + narrowing).
- Domain types live in `src/types/`; export `type`/`interface` only (no runtime code).
- Fixtures typed with `satisfies` so literal types are kept and shape errors surface.
- Prefer discriminated unions for states (`status: "healthy" | "delayed" | "error"`).

## React / Next.js
- Server Components by default; `"use client"` only on interactive leaves.
- Anything reading `searchParams`/runtime APIs is wrapped in `<Suspense>` with a skeleton fallback (Cache Components).
- Pages compose; features render sections; components render props. No data imports in `components/`.
- Props interfaces named `<Component>Props`, exported alongside the component.
- Use `next/link` for navigation, never `<a href>` to internal routes.
- Read the bundled Next docs (`node_modules/next/dist/docs/`) before using an unfamiliar API — v16 differs from older versions.

## Styling
- Tailwind utilities with semantic tokens only (defined in `globals.css` in Task 3). No raw hex, no arbitrary values (`w-[317px]`) except in chart geometry.
- Compose classes with `cn()` from `@/lib/cn`.
- Respect `prefers-reduced-motion`; visible focus ring on every interactive element.

## Data & formatting
- All number/date/duration formatting through `@/lib/format`.
- RAG status always derived via `@/lib/status`, never hardcoded in fixtures.
- Status UI always carries text (and icon/dot), never colour alone.

## Files & naming
- Components `PascalCase.tsx`, one exported component per file (small private helpers allowed).
- Utilities/hooks `camelCase.ts`; hooks start with `use`.
- Folders `kebab-case`.
- Imports via `@/…` alias; no deep relative chains (`../../..`).

## Comments
- Explain *why*, not *what*. Mark pixel-estimated mock values with `// est.`.

## Git
- Small, logical commits at task/screen checkpoints; message style `type: summary` (`feat`, `fix`, `docs`, `chore`, `refactor`).
- Commit as the user's git identity; **no AI co-author trailers**.
- Never commit `PROTOTYPE/`, `INSPO/`, `.env*`, build output.
- Run `npm run check` before committing.

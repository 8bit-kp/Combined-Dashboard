# Setup Guide

## Requirements
- Node.js ≥ 20.9 (developed on 24.11)
- npm ≥ 10 (developed on 11.7)

## Install & run
```bash
git clone https://github.com/8bit-kp/Combined-Dashboard.git
cd Combined-Dashboard
npm ci
npm run dev          # http://localhost:3000
```

## Scripts
| Script | Does |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build |
| `npm run typecheck` | Generate Next route types, then `tsc --noEmit` |
| `npm run lint` | ESLint (next core-web-vitals + typescript rules) |
| `npm run check` | typecheck + lint — run before every commit |

## Notes
- No environment variables, backend or network access needed; all data is local mock data.
- Fonts are bundled from npm — the app works offline.
- Reference material (`PROTOTYPE/`, `INSPO/`) lives outside the repo and is not required to run the app.

## Deployment (Vercel)
- Project `combined-dashboard` in the 8bit-krip Vercel account, connected to the GitHub repo.
- A push to `main` builds a production deployment; other branches build previews. `vercel deploy --prod` deploys from a local checkout.
- `vercel.json` pins the framework to Next.js (the project was created without one, so builds looked for a static `public/` folder).
- `.vercelignore` keeps `docs/`, `CLAUDE.md`, `.claude/` and env files out of uploads.
- No environment variables are needed. `.vercel/` and `.env.local` (Vercel's local link and token) are git-ignored.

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

# Data Architecture

## 1. Flow

```
src/data/mock/customers/<id>/index.ts (raw typed fixtures per customer; shape in data/mock/schema.ts)
src/data/config/*.ts                (metric definitions, targets, nav, chart & filter config)
            │
            ▼
src/lib/data/*.ts  — repository (async, the API seam)
   getDashboardContext(searchParams) → { customer, month, quarter }
   getExecutiveOverview(ctx)         → ExecutiveOverviewVM
   getSecurityScore(ctx)             → SecurityScoreVM
   getProtectionControls(ctx, f)     → ProtectionVM
   getPatchCompliance(ctx, f)        → PatchComplianceVM
   … one getter per screen + getCustomers(), getBoardReport(ctx)
            │  (uses src/lib/status.ts, format.ts, period.ts)
            ▼
src/features/<domain>/selectors.ts  — screen-specific shaping (sorting, top-N, chart series)
            ▼
components (props only)
```

## 2. Principles

- **Raw facts in fixtures, derived values computed.** Fixtures store values, targets come from `config/metrics.ts`, and status (RAG), deltas, "x of 9 at target", pillar points, totals and bands are derived in `lib/` — so data stays internally consistent and switching customer can never show a stale status.
- **Per-customer fixtures, shared shape.** `customers/acme/` mirrors the prototype exactly (`DATA_DICTIONARY.md`); two further customers (D-02) reuse the same types with different profiles (weaker / stronger posture).
- **Month-aware.** Time series cover 12+ months so the period picker can move the "current" month; snapshot values for non-current months are derived from series where possible.
- **Filters re-slice, never re-fetch differently-shaped data.** Page filters (device group, department, range…) are applied in the repository/selectors over the same dataset.
- **Async signatures now**, even though the data is local, so Phase 1 can swap in `fetch` without touching callers.
- **No `any`, no unchecked index access.** Types in `src/types/` are the contract; fixtures are typed with `satisfies`.

## 3. Identity & keys

| Entity | Key |
|---|---|
| Customer | `customerId` slug (`acme`, …) |
| Month | `YYYY-MM` |
| Quarter | `YYYY-Qn` (derived) |
| Metric | camelCase key from `DATA_DICTIONARY.md` §2–3 (`mfaAdoption`, `patchCritical`, …) |
| Pillar | `identity` · `endpoint` · `vulnerability` · `human` · `detection` · `governance` |
| Source category | `vuln` · `rmm` · `edr` · `idp` · `email` · `awareness` · `siem` · `psa` · `backup` · `darkweb` · `grc` |

## 4. Mock-data rules

Written in full in `docs/data/MOCK_DATA_GUIDELINES.md`. Summary: realistic and internally consistent (totals add up, as verified in `REFERENCE_ANALYSIS.md` §7); `[CUSTOMER NAME]` placeholders replaced with clearly fictional companies; values estimated from pixels are marked `// est.`; no real personal data.

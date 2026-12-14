# Open Questions

Status: **Open** / **Answered** / **Deferred**. Priority: **P1** blocks design/architecture · **P2** needed before the affected screen · **P3** nice to know.

On 2026-12-14 the user confirmed Q-01, Q-03 and git setup explicitly, and instructed "do whatever is best for now" for the rest → all recommendations below are **accepted as decisions** (logged in `docs/project/PROJECT_DECISIONS.md`). Any of them can be revisited.

| ID | Pri | Question | Decision | Status |
|---|---|---|---|---|
| Q-01 | P1 | Is `COMBINED DASHBOARD CODE/` the app root? | **Yes** (user confirmed). `docs/`, git and Next.js live there; `PROTOTYPE/` and `INSPO/` stay outside the repo. Folder not renamed. | Answered |
| Q-02 | P1 | Are the 4 `INSPO/` screenshots the complete Stage B set? | Treated as complete; Task 1 proceeds with them. More can be added later and folded in. | Answered |
| Q-03 | P1 | How many mock customers? | **3** (user confirmed): 1 fully detailed (prototype data) + 2 distinct profiles (weaker, stronger posture). Switching customer changes every number. | Answered |
| Q-04 | P1 | "Export board report" behaviour? | Print-optimised board report view following docx Appendix D structure, with "Print / Save as PDF" via the browser. No PDF library. | Answered |
| Q-05 | P2 | Which elements are clickable drill-downs? | Metric cards, pillar rows and risk-indicator tiles link to their drill-down per `NAVIGATION_MAP.md` §5. | Answered |
| Q-06 | P2 | Period model? | Global month + customer in URL search params; page-level range filters re-slice that page's time series only; S02 quarter derived from the month. | Answered |
| Q-07 | P2 | Patch Compliance has no nav bar — keep? | No: consistent shell on every screen, 3-level breadcrumb. | Answered |
| Q-08 | P2 | Patch compliance definition conflict? | Prototype definition (% findings closed within SLA) in Phase 0 UI; xlsx definition recorded as "scanner coverage" candidate for Phase 1. | Answered |
| Q-09 | P2 | Real vendor names in UI? | Generic categories in UI. Vendor names appear only in the mock "Tool" column on Integrations. | Answered |
| Q-10 | P2 | Full lists behind "Top 8 of 27" etc.? | "View all" drawer with sort + pagination for findings (27) and policies (22) only. No new routes. | Answered |
| Q-11 | P2 | Top tabs vs sidebar? | Decided in Task 1 brand direction (see `DESIGN_INSPIRATION.md`). | Deferred → Task 1 |
| Q-12 | P3 | Pillar targets? | 85 for every pillar. | Answered |
| Q-13 | P3 | Which metric is "not improving"? | EDR coverage (flat at 100%). | Answered |
| Q-14 | P3 | "Above target" campaign label? | Relabel "Above 5% target", amber tone. | Answered |
| Q-15 | P3 | MFA denominator vs service accounts? | Service accounts excluded; tooltip "Excludes 2 service accounts with documented exceptions". | Answered |
| Q-16 | P3 | Integrations diagram vs table mismatch? | 10 connected tools as in the table (Email security and Security awareness separate, Dark web included). GRC shown in the diagram as a Consltek-managed internal source, not a "connected tool". KPI reads "10 across 10 tool categories". | Answered |
| Q-17 | P3 | Single 90% target line on device-group chart? | Two markers: 95% critical, 90% high. | Answered |
| Q-18 | P3 | Dark theme in Phase 0? | Both themes via tokens; light is the presentation default. | Answered |
| Q-19 | P3 | "+ Add integration" behaviour? | Modal: category → tool → simulated authorize step → toast "Request sent to Consltek"; added row lives for the session only. | Answered |
| Q-20 | P3 | Peer benchmark disclaimer? | Subtle footnote "Sample benchmark". | Answered |

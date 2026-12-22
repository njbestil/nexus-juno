# B2B-SCENARIO-HISTORY — Company order history, timeline and reorder

- **Approved requirements / acceptance criteria:** [#58](https://github.com/njbestil/b2b-portal/issues/58), [#59](https://github.com/njbestil/b2b-portal/issues/59), [#60](https://github.com/njbestil/b2b-portal/issues/60); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Customer Admin / User; Customer User. Validate company order history, timeline and reorder using real supported operations.
- **Preconditions, provider and environment boundaries:** JSON + PostgreSQL. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Search, filters and retained order detail; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** Honest timeline and legacy evidence; Reorder uses current commercial rules; Reorder legacy, foreign and uncertain result.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-HISTORY](../test-data.md).
- **Runbooks:** [order-history-api.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/order-history-api.md), [order-history-ui.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/order-history-ui.md), [reorder-api.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/reorder-api.md)
- **Cases:** [B2B-UAT-HISTORY-001](../test-cases/b2b-uat-history-001.md), [B2B-UAT-HISTORY-002](../test-cases/b2b-uat-history-002.md), [B2B-UAT-HISTORY-003](../test-cases/b2b-uat-history-003.md), [B2B-UAT-HISTORY-004](../test-cases/b2b-uat-history-004.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

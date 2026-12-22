# B2B-SCENARIO-AUDIT — Business audit and protected inspection

- **Approved requirements / acceptance criteria:** [#89](https://github.com/njbestil/b2b-portal/issues/89), [#90](https://github.com/njbestil/b2b-portal/issues/90), [#94](https://github.com/njbestil/b2b-portal/issues/94); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Internal Admin; Internal Admin + Customer/Sales. Validate business audit and protected inspection using real supported operations.
- **Preconditions, provider and environment boundaries:** JSON + PostgreSQL. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Actions have retained attributable evidence; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** Filter audit and deny other roles.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-AUDIT](../test-data.md).
- **Runbooks:** [audit.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/audit.md), [audit-event-integration.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/audit-event-integration.md), [audit-viewer.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/audit-viewer.md)
- **Cases:** [B2B-UAT-AUDIT-001](../test-cases/b2b-uat-audit-001.md), [B2B-UAT-AUDIT-002](../test-cases/b2b-uat-audit-002.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

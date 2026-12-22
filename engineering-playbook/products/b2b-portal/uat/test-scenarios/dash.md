# B2B-SCENARIO-DASH — Role-scoped operational dashboard

- **Approved requirements / acceptance criteria:** [#224](https://github.com/njbestil/b2b-portal/issues/224); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Customer Admin / User; Sales Staff + Internal Admin; Internal Admin. Validate role-scoped operational dashboard using real supported operations.
- **Preconditions, provider and environment boundaries:** JSON + PostgreSQL. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Customer dashboard counts and attention links; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** Sales dashboard current assignment scope; Admin totals and honest unavailable information.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-DASHBOARD](../test-data.md).
- **Runbooks:** [dashboard.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/dashboard.md)
- **Cases:** [B2B-UAT-DASH-001](../test-cases/b2b-uat-dash-001.md), [B2B-UAT-DASH-002](../test-cases/b2b-uat-dash-002.md), [B2B-UAT-DASH-003](../test-cases/b2b-uat-dash-003.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

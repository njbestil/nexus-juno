# B2B-SCENARIO-E2E — Complete critical business journeys

- **Approved requirements / acceptance criteria:** [#101](https://github.com/njbestil/b2b-portal/issues/101); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Customer Admin / User + operator; Sales creator + Customer approver; Customer + Sales + Internal Admin. Validate complete critical business journeys using real supported operations.
- **Preconditions, provider and environment boundaries:** PostgreSQL; JSON. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Customer catalogue to delivered order and invoice; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** Sales assistance to customer decision and cancellation; JSON supported journey with Admin access control.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-E2E](../test-data.md).
- **Runbooks:** [critical-end-to-end.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/critical-end-to-end.md)
- **Cases:** [B2B-UAT-E2E-001](../test-cases/b2b-uat-e2e-001.md), [B2B-UAT-E2E-002](../test-cases/b2b-uat-e2e-002.md), [B2B-UAT-E2E-003](../test-cases/b2b-uat-e2e-003.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

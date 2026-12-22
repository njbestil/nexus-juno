# B2B-SCENARIO-ONBOARD — Public application and Admin decisions

- **Approved requirements / acceptance criteria:** [#36](https://github.com/njbestil/b2b-portal/issues/36), [#37](https://github.com/njbestil/b2b-portal/issues/37), [#38](https://github.com/njbestil/b2b-portal/issues/38), [#92](https://github.com/njbestil/b2b-portal/issues/92); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Anonymous; Internal Admin; Two Internal Admin sessions. Validate public application and admin decisions using real supported operations.
- **Preconditions, provider and environment boundaries:** JSON + PostgreSQL. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Submit a new business application; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** Application validation and receipt integrity; Approve a pending application; Reject with a reason; Concurrent application decision.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-APPLICATIONS](../test-data.md).
- **Runbooks:** [customer-applications.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/customer-applications.md), [application-review-api.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/application-review-api.md)
- **Cases:** [B2B-UAT-ONBOARD-001](../test-cases/b2b-uat-onboard-001.md), [B2B-UAT-ONBOARD-002](../test-cases/b2b-uat-onboard-002.md), [B2B-UAT-ONBOARD-003](../test-cases/b2b-uat-onboard-003.md), [B2B-UAT-ONBOARD-004](../test-cases/b2b-uat-onboard-004.md), [B2B-UAT-ONBOARD-005](../test-cases/b2b-uat-onboard-005.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

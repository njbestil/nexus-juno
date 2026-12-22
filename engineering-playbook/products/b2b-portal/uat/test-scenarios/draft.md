# B2B-SCENARIO-DRAFT — Customer cart, draft and delivery lifecycle

- **Approved requirements / acceptance criteria:** [#51](https://github.com/njbestil/b2b-portal/issues/51), [#52](https://github.com/njbestil/b2b-portal/issues/52), [#53](https://github.com/njbestil/b2b-portal/issues/53); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Customer User; Customer Admin / User; Two Customer User sessions. Validate customer cart, draft and delivery lifecycle using real supported operations.
- **Preconditions, provider and environment boundaries:** JSON + PostgreSQL. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Create and reopen a persisted draft; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** Add, update and remove items; Quantity and foreign-item validation; Draft ownership and stale mutation; Delete draft and handle unknown create.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-DRAFT / D-CATALOG / D-ADDRESSES](../test-data.md).
- **Runbooks:** [order-draft-api.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/order-draft-api.md), [order-draft-items-api.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/order-draft-items-api.md)
- **Cases:** [B2B-UAT-DRAFT-001](../test-cases/b2b-uat-draft-001.md), [B2B-UAT-DRAFT-002](../test-cases/b2b-uat-draft-002.md), [B2B-UAT-DRAFT-003](../test-cases/b2b-uat-draft-003.md), [B2B-UAT-DRAFT-004](../test-cases/b2b-uat-draft-004.md), [B2B-UAT-DRAFT-005](../test-cases/b2b-uat-draft-005.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

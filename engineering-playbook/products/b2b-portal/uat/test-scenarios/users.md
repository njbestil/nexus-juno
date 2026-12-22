# B2B-SCENARIO-USERS — Company users and self-profile

- **Approved requirements / acceptance criteria:** [#41](https://github.com/njbestil/b2b-portal/issues/41), [#219](https://github.com/njbestil/b2b-portal/issues/219), [#220](https://github.com/njbestil/b2b-portal/issues/220); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Customer Admin; Customer Admin / User / Sales; Admin via supported API; Normal synthetic account. Validate company users and self-profile using real supported operations.
- **Preconditions, provider and environment boundaries:** JSON + PostgreSQL. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Create a Customer User and require first login; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** User directory scope and deactivation; User mutation validation and uncertainty; Self contact edits and version conflict; Normal password change revokes old sessions.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-ACCOUNTS / D-NEW-USER](../test-data.md).
- **Runbooks:** [company-users-ui.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/company-users-ui.md), [customer-user-management.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/customer-user-management.md), [self-profile.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/self-profile.md)
- **Cases:** [B2B-UAT-USERS-001](../test-cases/b2b-uat-users-001.md), [B2B-UAT-USERS-002](../test-cases/b2b-uat-users-002.md), [B2B-UAT-USERS-003](../test-cases/b2b-uat-users-003.md), [B2B-UAT-USERS-004](../test-cases/b2b-uat-users-004.md), [B2B-UAT-USERS-005](../test-cases/b2b-uat-users-005.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

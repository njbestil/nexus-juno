# B2B-SCENARIO-NOTIFY — User-scoped in-app notifications

- **Approved requirements / acceptance criteria:** [#91](https://github.com/njbestil/b2b-portal/issues/91), [#92](https://github.com/njbestil/b2b-portal/issues/92), [#93](https://github.com/njbestil/b2b-portal/issues/93); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Customer User + Admin + Sales; Customer User; Recipient + operator. Validate user-scoped in-app notifications using real supported operations.
- **Preconditions, provider and environment boundaries:** JSON + PostgreSQL. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Business events reach intended recipient; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** Read/unread persistence and navigation; Recovery and inaccessible notification target.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-NOTIFICATIONS](../test-data.md).
- **Runbooks:** [business-notifications.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/business-notifications.md), [notification-center.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/notification-center.md)
- **Cases:** [B2B-UAT-NOTIFY-001](../test-cases/b2b-uat-notify-001.md), [B2B-UAT-NOTIFY-002](../test-cases/b2b-uat-notify-002.md), [B2B-UAT-NOTIFY-003](../test-cases/b2b-uat-notify-003.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

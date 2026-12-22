# B2B-SCENARIO-CONFIG — Read-only policy overview and observed health

- **Approved requirements / acceptance criteria:** [#226](https://github.com/njbestil/b2b-portal/issues/226); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Internal Admin; Internal Admin + operator. Validate read-only policy overview and observed health using real supported operations.
- **Preconditions, provider and environment boundaries:** JSON + PostgreSQL. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Inspect actual supported policies; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** Degraded health and authority after probe.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-CONFIGURATION](../test-data.md).
- **Runbooks:** [portal-configuration.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/portal-configuration.md), [system-diagnostics-api.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/system-diagnostics-api.md)
- **Cases:** [B2B-UAT-CONFIG-001](../test-cases/b2b-uat-config-001.md), [B2B-UAT-CONFIG-002](../test-cases/b2b-uat-config-002.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

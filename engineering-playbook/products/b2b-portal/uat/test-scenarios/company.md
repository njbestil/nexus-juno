# B2B-SCENARIO-COMPANY — Company contacts and delivery locations

- **Approved requirements / acceptance criteria:** [#39](https://github.com/njbestil/b2b-portal/issues/39), [#40](https://github.com/njbestil/b2b-portal/issues/40); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Customer Admin; Customer User + assigned Sales + Internal Admin; Two Customer Admin sessions; Customer User. Validate company contacts and delivery locations using real supported operations.
- **Preconditions, provider and environment boundaries:** JSON + PostgreSQL. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Edit portal contacts and preserve commercial data; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** Read-only company access; Stale company edit and nullable fields; Create and edit delivery locations; Default replacement and retained history; Customer User selection and no active address.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-COMPANY / D-ADDRESSES](../test-data.md).
- **Runbooks:** [company-profile-api.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/company-profile-api.md), [delivery-address-api.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/delivery-address-api.md)
- **Cases:** [B2B-UAT-COMPANY-001](../test-cases/b2b-uat-company-001.md), [B2B-UAT-COMPANY-002](../test-cases/b2b-uat-company-002.md), [B2B-UAT-COMPANY-003](../test-cases/b2b-uat-company-003.md), [B2B-UAT-COMPANY-004](../test-cases/b2b-uat-company-004.md), [B2B-UAT-COMPANY-005](../test-cases/b2b-uat-company-005.md), [B2B-UAT-COMPANY-006](../test-cases/b2b-uat-company-006.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

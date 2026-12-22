# B2B-SCENARIO-INVOICE — Company invoices and synthetic documents

- **Approved requirements / acceptance criteria:** [#79](https://github.com/njbestil/b2b-portal/issues/79), [#80](https://github.com/njbestil/b2b-portal/issues/80), [#81](https://github.com/njbestil/b2b-portal/issues/81), [#135](https://github.com/njbestil/b2b-portal/issues/135); exact bullets and technical coverage obligations in [requirements coverage](../requirements-coverage.md).
- **User roles and business goal:** Customer Admin / User; Customer User. Validate company invoices and synthetic documents using real supported operations.
- **Preconditions, provider and environment boundaries:** JSON + PostgreSQL. Actual build, accounts and environment must be verified; no shared/production fixture. SQL submission and supported JSON behavior are distinct.
- **Positive path:** Own-company list, detail and exact values; follow its canonical persisted results through supported navigation.
- **Negative / edge paths:** Download the authorized synthetic document; Foreign document and unavailable origin.
- **End-to-end dependencies:** authenticated current role/company/assignment where required; selected store and HTTP Mock source as documented; preserved order/audit/invoice/notification correlations. Cross-feature journeys are in [E2E](e2e.md).
- **Test data:** [D-INVOICES](../test-data.md).
- **Runbooks:** [invoices-api.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/invoices-api.md), [invoice-ui-document.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/invoice-ui-document.md), [mock-erp-invoice-documents.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/mock-erp-invoice-documents.md)
- **Cases:** [B2B-UAT-INVOICE-001](../test-cases/b2b-uat-invoice-001.md), [B2B-UAT-INVOICE-002](../test-cases/b2b-uat-invoice-002.md), [B2B-UAT-INVOICE-003](../test-cases/b2b-uat-invoice-003.md).
- **Coverage gaps / evidence:** all cases remain Blocked until exact-build QA, fixtures/accounts and environment are verified. Provider technical guarantees require the linked internal tests; manual happy paths do not prove concurrency/recovery/security comprehensively.
- **Last updated:** 2026-11-30; revision 1.

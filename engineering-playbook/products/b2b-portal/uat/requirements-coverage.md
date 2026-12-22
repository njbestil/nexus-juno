# Requirements and criterion coverage

Snapshot 2026-11-30 21:17:28 Asia/Dubai; source: read-only GitHub Issue retrieval for https://github.com/njbestil/b2b-portal. 106 non-epic Issues, plus parent epics #1–#12 as organizational context only. GitHub state is historical snapshot metadata, not UAT readiness. The original requirements DOCX was not parsed; this baseline uses the verified Issue acceptance criteria as the authoritative executable scope. Reconcile a future conflicting requirement with PM/Owner rather than silently changing tests.

Every acceptance bullet below is assigned a manual business coverage set and/or a technical internal QA obligation. The mapped case set must be checked against all relevant clauses before readiness; no unexecuted clause is called covered by a pass. Technical-only security/concurrency/redaction/build guarantees are tested internally, never credited as a human UI result.

<a id="issue-13"></a>
## Issue #13: B2B-001 — Initialize monorepo

- Source: [#13](https://github.com/njbestil/b2b-portal/issues/13); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)); [DRAFT](test-scenarios/draft.md) ([B2B-UAT-DRAFT-001](test-cases/b2b-uat-draft-001.md), [B2B-UAT-DRAFT-002](test-cases/b2b-uat-draft-002.md), [B2B-UAT-DRAFT-003](test-cases/b2b-uat-draft-003.md), [B2B-UAT-DRAFT-004](test-cases/b2b-uat-draft-004.md), [B2B-UAT-DRAFT-005](test-cases/b2b-uat-draft-005.md)); [AUDIT](test-scenarios/audit.md) ([B2B-UAT-AUDIT-001](test-cases/b2b-uat-audit-001.md), [B2B-UAT-AUDIT-002](test-cases/b2b-uat-audit-002.md)); [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** `apps/web`, `apps/api`, `apps/mock-erp`, and `packages/*` build successfully.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-14"></a>
## Issue #14: B2B-002 — Configure TypeScript and shared tooling

- Source: [#14](https://github.com/njbestil/b2b-portal/issues/14); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)); [DRAFT](test-scenarios/draft.md) ([B2B-UAT-DRAFT-001](test-cases/b2b-uat-draft-001.md), [B2B-UAT-DRAFT-002](test-cases/b2b-uat-draft-002.md), [B2B-UAT-DRAFT-003](test-cases/b2b-uat-draft-003.md), [B2B-UAT-DRAFT-004](test-cases/b2b-uat-draft-004.md), [B2B-UAT-DRAFT-005](test-cases/b2b-uat-draft-005.md)); [AUDIT](test-scenarios/audit.md) ([B2B-UAT-AUDIT-001](test-cases/b2b-uat-audit-001.md), [B2B-UAT-AUDIT-002](test-cases/b2b-uat-audit-002.md)); [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Shared TypeScript config, linting, formatting, and workspace scripts work across the monorepo.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-15"></a>
## Issue #15: B2B-003 — Environment configuration

- Source: [#15](https://github.com/njbestil/b2b-portal/issues/15); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Required environment variables are validated at startup and `.env.example` is provided.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-16"></a>
## Issue #16: B2B-004 — Standard API response/error handling

- Source: [#16](https://github.com/njbestil/b2b-portal/issues/16); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)); [DRAFT](test-scenarios/draft.md) ([B2B-UAT-DRAFT-001](test-cases/b2b-uat-draft-001.md), [B2B-UAT-DRAFT-002](test-cases/b2b-uat-draft-002.md), [B2B-UAT-DRAFT-003](test-cases/b2b-uat-draft-003.md), [B2B-UAT-DRAFT-004](test-cases/b2b-uat-draft-004.md), [B2B-UAT-DRAFT-005](test-cases/b2b-uat-draft-005.md)); [AUDIT](test-scenarios/audit.md) ([B2B-UAT-AUDIT-001](test-cases/b2b-uat-audit-001.md), [B2B-UAT-AUDIT-002](test-cases/b2b-uat-audit-002.md)); [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** API returns standardized success/error structures and includes request IDs.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-17"></a>
## Issue #17: B2B-005 — Logging and health infrastructure

- Source: [#17](https://github.com/njbestil/b2b-portal/issues/17); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Structured logs and a health endpoint report API, storage, and ERP state.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-18"></a>
## Issue #18: B2B-006 — Frontend application shell

- Source: [#18](https://github.com/njbestil/b2b-portal/issues/18); state at retrieval: CLOSED.
- Mapped scenarios/cases: [A11Y](test-scenarios/a11y.md) ([B2B-UAT-A11Y-001](test-cases/b2b-uat-a11y-001.md), [B2B-UAT-A11Y-002](test-cases/b2b-uat-a11y-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Routing, layouts, role-aware navigation, and the base Figma design system are established.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-19"></a>
## Issue #19: B2B-007 — Define repository interfaces

- Source: [#19](https://github.com/njbestil/b2b-portal/issues/19); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)); [DRAFT](test-scenarios/draft.md) ([B2B-UAT-DRAFT-001](test-cases/b2b-uat-draft-001.md), [B2B-UAT-DRAFT-002](test-cases/b2b-uat-draft-002.md), [B2B-UAT-DRAFT-003](test-cases/b2b-uat-draft-003.md), [B2B-UAT-DRAFT-004](test-cases/b2b-uat-draft-004.md), [B2B-UAT-DRAFT-005](test-cases/b2b-uat-draft-005.md)); [AUDIT](test-scenarios/audit.md) ([B2B-UAT-AUDIT-001](test-cases/b2b-uat-audit-001.md), [B2B-UAT-AUDIT-002](test-cases/b2b-uat-audit-002.md)); [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Core repositories expose storage-independent contracts used by application services.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-20"></a>
## Issue #20: B2B-008 — PostgreSQL connection infrastructure

- Source: [#20](https://github.com/njbestil/b2b-portal/issues/20); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Connection pooling, health checks, and clean shutdown are implemented.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-21"></a>
## Issue #21: B2B-009 — Build migration runner

- Source: [#21](https://github.com/njbestil/b2b-portal/issues/21); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Ordered migrations run once and populate `schema_migrations`.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-22"></a>
## Issue #22: B2B-010 — Create MVP database migrations

- Source: [#22](https://github.com/njbestil/b2b-portal/issues/22); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** The approved schema, constraints, and indexes can be created from an empty PostgreSQL database.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-23"></a>
## Issue #23: B2B-011 — Build JSON storage engine

- Source: [#23](https://github.com/njbestil/b2b-portal/issues/23); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** JSON implementations support the required repository operations.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-24"></a>
## Issue #24: B2B-012 — Implement storage-provider selection

- Source: [#24](https://github.com/njbestil/b2b-portal/issues/24); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Startup selects PostgreSQL or JSON according to the approved fallback rules and exposes the active provider.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-25"></a>
## Issue #25: B2B-013 — Add demo seed/reset data

- Source: [#25](https://github.com/njbestil/b2b-portal/issues/25); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** A clean reproducible demo dataset can seed/reset PostgreSQL and JSON modes.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-26"></a>
## Issue #26: B2B-014 — Add internal order notes persistence

- Source: [#26](https://github.com/njbestil/b2b-portal/issues/26); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)); [DRAFT](test-scenarios/draft.md) ([B2B-UAT-DRAFT-001](test-cases/b2b-uat-draft-001.md), [B2B-UAT-DRAFT-002](test-cases/b2b-uat-draft-002.md), [B2B-UAT-DRAFT-003](test-cases/b2b-uat-draft-003.md), [B2B-UAT-DRAFT-004](test-cases/b2b-uat-draft-004.md), [B2B-UAT-DRAFT-005](test-cases/b2b-uat-draft-005.md)); [AUDIT](test-scenarios/audit.md) ([B2B-UAT-AUDIT-001](test-cases/b2b-uat-audit-001.md), [B2B-UAT-AUDIT-002](test-cases/b2b-uat-audit-002.md)); [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** `order_internal_notes` stores order, author, note, and timestamp; notes are inaccessible to customer roles.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-27"></a>
## Issue #27: B2B-015 — Implement login

- Source: [#27](https://github.com/njbestil/b2b-portal/issues/27); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Active users authenticate using email/password and securely hashed credentials.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-28"></a>
## Issue #28: B2B-016 — Access and refresh token sessions

- Source: [#28](https://github.com/njbestil/b2b-portal/issues/28); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Access/refresh token flow works and refresh sessions are revocable.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-29"></a>
## Issue #29: B2B-017 — Logout/session revocation

- Source: [#29](https://github.com/njbestil/b2b-portal/issues/29); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Logout revokes the active refresh session.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-30"></a>
## Issue #30: B2B-018 — First-login password change

- Source: [#30](https://github.com/njbestil/b2b-portal/issues/30); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Temporary-password users must change password before normal portal access.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-31"></a>
## Issue #31: B2B-019 — Forgot/reset password

- Source: [#31](https://github.com/njbestil/b2b-portal/issues/31); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Expiring one-use password-reset tokens are supported.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-32"></a>
## Issue #32: B2B-020 — RBAC authorization middleware

- Source: [#32](https://github.com/njbestil/b2b-portal/issues/32); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Backend endpoints enforce Internal Admin, Sales Staff, Customer Admin, and Customer User permissions.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-33"></a>
## Issue #33: B2B-021 — Customer tenant isolation

- Source: [#33](https://github.com/njbestil/b2b-portal/issues/33); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CATALOG](test-scenarios/catalog.md) ([B2B-UAT-CATALOG-001](test-cases/b2b-uat-catalog-001.md), [B2B-UAT-CATALOG-002](test-cases/b2b-uat-catalog-002.md), [B2B-UAT-CATALOG-003](test-cases/b2b-uat-catalog-003.md), [B2B-UAT-CATALOG-004](test-cases/b2b-uat-catalog-004.md), [B2B-UAT-CATALOG-005](test-cases/b2b-uat-catalog-005.md)); [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)); [INVOICE](test-scenarios/invoice.md) ([B2B-UAT-INVOICE-001](test-cases/b2b-uat-invoice-001.md), [B2B-UAT-INVOICE-002](test-cases/b2b-uat-invoice-002.md), [B2B-UAT-INVOICE-003](test-cases/b2b-uat-invoice-003.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Customer roles cannot access data belonging to another company.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-34"></a>
## Issue #34: B2B-022 — Sales assignment authorization

- Source: [#34](https://github.com/njbestil/b2b-portal/issues/34); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Sales Staff cannot access customers outside their active assignments.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-35"></a>
## Issue #35: B2B-023 — Authentication UI

- Source: [#35](https://github.com/njbestil/b2b-portal/issues/35); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)); [A11Y](test-scenarios/a11y.md) ([B2B-UAT-A11Y-001](test-cases/b2b-uat-a11y-001.md), [B2B-UAT-A11Y-002](test-cases/b2b-uat-a11y-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Login, reset-password, and first-login flows match the approved Figma experience.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-36"></a>
## Issue #36: B2B-024 — Customer Admin application API

- Source: [#36](https://github.com/njbestil/b2b-portal/issues/36); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ONBOARD](test-scenarios/onboard.md) ([B2B-UAT-ONBOARD-001](test-cases/b2b-uat-onboard-001.md), [B2B-UAT-ONBOARD-002](test-cases/b2b-uat-onboard-002.md), [B2B-UAT-ONBOARD-003](test-cases/b2b-uat-onboard-003.md), [B2B-UAT-ONBOARD-004](test-cases/b2b-uat-onboard-004.md), [B2B-UAT-ONBOARD-005](test-cases/b2b-uat-onboard-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** A business application creates a pending company and initial Customer Admin application state.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-37"></a>
## Issue #37: B2B-025 — Customer application UI

- Source: [#37](https://github.com/njbestil/b2b-portal/issues/37); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ONBOARD](test-scenarios/onboard.md) ([B2B-UAT-ONBOARD-001](test-cases/b2b-uat-onboard-001.md), [B2B-UAT-ONBOARD-002](test-cases/b2b-uat-onboard-002.md), [B2B-UAT-ONBOARD-003](test-cases/b2b-uat-onboard-003.md), [B2B-UAT-ONBOARD-004](test-cases/b2b-uat-onboard-004.md), [B2B-UAT-ONBOARD-005](test-cases/b2b-uat-onboard-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Public application and pending-state screens are implemented.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-38"></a>
## Issue #38: B2B-026 — Internal Admin application review

- Source: [#38](https://github.com/njbestil/b2b-portal/issues/38); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ONBOARD](test-scenarios/onboard.md) ([B2B-UAT-ONBOARD-001](test-cases/b2b-uat-onboard-001.md), [B2B-UAT-ONBOARD-002](test-cases/b2b-uat-onboard-002.md), [B2B-UAT-ONBOARD-003](test-cases/b2b-uat-onboard-003.md), [B2B-UAT-ONBOARD-004](test-cases/b2b-uat-onboard-004.md), [B2B-UAT-ONBOARD-005](test-cases/b2b-uat-onboard-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Internal Admin can approve/reject applications with reason; resulting actions are audit/notification ready.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-39"></a>
## Issue #39: B2B-027 — Company profile API/UI

- Source: [#39](https://github.com/njbestil/b2b-portal/issues/39); state at retrieval: CLOSED.
- Mapped scenarios/cases: [COMPANY](test-scenarios/company.md) ([B2B-UAT-COMPANY-001](test-cases/b2b-uat-company-001.md), [B2B-UAT-COMPANY-002](test-cases/b2b-uat-company-002.md), [B2B-UAT-COMPANY-003](test-cases/b2b-uat-company-003.md), [B2B-UAT-COMPANY-004](test-cases/b2b-uat-company-004.md), [B2B-UAT-COMPANY-005](test-cases/b2b-uat-company-005.md), [B2B-UAT-COMPANY-006](test-cases/b2b-uat-company-006.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Portal-owned editable company fields and ERP-owned read-only fields are correctly separated.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-40"></a>
## Issue #40: B2B-028 — Delivery address management

- Source: [#40](https://github.com/njbestil/b2b-portal/issues/40); state at retrieval: CLOSED.
- Mapped scenarios/cases: [COMPANY](test-scenarios/company.md) ([B2B-UAT-COMPANY-001](test-cases/b2b-uat-company-001.md), [B2B-UAT-COMPANY-002](test-cases/b2b-uat-company-002.md), [B2B-UAT-COMPANY-003](test-cases/b2b-uat-company-003.md), [B2B-UAT-COMPANY-004](test-cases/b2b-uat-company-004.md), [B2B-UAT-COMPANY-005](test-cases/b2b-uat-company-005.md), [B2B-UAT-COMPANY-006](test-cases/b2b-uat-company-006.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Customer Admin can manage active/default addresses; Customer User can only select existing active addresses.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-41"></a>
## Issue #41: B2B-029 — Customer User management

- Source: [#41](https://github.com/njbestil/b2b-portal/issues/41); state at retrieval: CLOSED.
- Mapped scenarios/cases: [USERS](test-scenarios/users.md) ([B2B-UAT-USERS-001](test-cases/b2b-uat-users-001.md), [B2B-UAT-USERS-002](test-cases/b2b-uat-users-002.md), [B2B-UAT-USERS-003](test-cases/b2b-uat-users-003.md), [B2B-UAT-USERS-004](test-cases/b2b-uat-users-004.md), [B2B-UAT-USERS-005](test-cases/b2b-uat-users-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Customer Admin can create/deactivate Customer Users and temporary-password flow applies.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-42"></a>
## Issue #42: B2B-030 — Account suspension behavior

- Source: [#42](https://github.com/njbestil/b2b-portal/issues/42); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ADMIN](test-scenarios/admin.md) ([B2B-UAT-ADMIN-001](test-cases/b2b-uat-admin-001.md), [B2B-UAT-ADMIN-002](test-cases/b2b-uat-admin-002.md), [B2B-UAT-ADMIN-003](test-cases/b2b-uat-admin-003.md), [B2B-UAT-ADMIN-004](test-cases/b2b-uat-admin-004.md), [B2B-UAT-ADMIN-005](test-cases/b2b-uat-admin-005.md), [B2B-UAT-ADMIN-006](test-cases/b2b-uat-admin-006.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Suspended users/companies lose customer-side access without deleting historical records.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-43"></a>
## Issue #43: B2B-031 — Create Mock ERP service

- Source: [#43](https://github.com/njbestil/b2b-portal/issues/43); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Independent HTTP service runs under `apps/mock-erp`.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-44"></a>
## Issue #44: B2B-032 — Mock ERP master data

- Source: [#44](https://github.com/njbestil/b2b-portal/issues/44); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CATALOG](test-scenarios/catalog.md) ([B2B-UAT-CATALOG-001](test-cases/b2b-uat-catalog-001.md), [B2B-UAT-CATALOG-002](test-cases/b2b-uat-catalog-002.md), [B2B-UAT-CATALOG-003](test-cases/b2b-uat-catalog-003.md), [B2B-UAT-CATALOG-004](test-cases/b2b-uat-catalog-004.md), [B2B-UAT-CATALOG-005](test-cases/b2b-uat-catalog-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Customers, products, pricing, eligibility, inventory, and credit data are seeded.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-45"></a>
## Issue #45: B2B-033 — Implement ErpGateway

- Source: [#45](https://github.com/njbestil/b2b-portal/issues/45); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Backend exposes an ERP-neutral interface with a Mock ERP adapter.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-46"></a>
## Issue #46: B2B-034 — Catalog synchronization/cache

- Source: [#46](https://github.com/njbestil/b2b-portal/issues/46); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CATALOG](test-scenarios/catalog.md) ([B2B-UAT-CATALOG-001](test-cases/b2b-uat-catalog-001.md), [B2B-UAT-CATALOG-002](test-cases/b2b-uat-catalog-002.md), [B2B-UAT-CATALOG-003](test-cases/b2b-uat-catalog-003.md), [B2B-UAT-CATALOG-004](test-cases/b2b-uat-catalog-004.md), [B2B-UAT-CATALOG-005](test-cases/b2b-uat-catalog-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** ERP catalog, pricing, and access data can populate portal repositories.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-47"></a>
## Issue #47: B2B-035 — Customer catalog API

- Source: [#47](https://github.com/njbestil/b2b-portal/issues/47); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CATALOG](test-scenarios/catalog.md) ([B2B-UAT-CATALOG-001](test-cases/b2b-uat-catalog-001.md), [B2B-UAT-CATALOG-002](test-cases/b2b-uat-catalog-002.md), [B2B-UAT-CATALOG-003](test-cases/b2b-uat-catalog-003.md), [B2B-UAT-CATALOG-004](test-cases/b2b-uat-catalog-004.md), [B2B-UAT-CATALOG-005](test-cases/b2b-uat-catalog-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Only eligible products and correct customer-specific pricing are returned.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-48"></a>
## Issue #48: B2B-036 — Catalog search/filter/pagination

- Source: [#48](https://github.com/njbestil/b2b-portal/issues/48); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CATALOG](test-scenarios/catalog.md) ([B2B-UAT-CATALOG-001](test-cases/b2b-uat-catalog-001.md), [B2B-UAT-CATALOG-002](test-cases/b2b-uat-catalog-002.md), [B2B-UAT-CATALOG-003](test-cases/b2b-uat-catalog-003.md), [B2B-UAT-CATALOG-004](test-cases/b2b-uat-catalog-004.md), [B2B-UAT-CATALOG-005](test-cases/b2b-uat-catalog-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Name/SKU/category/brand/availability filters and pagination work.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-49"></a>
## Issue #49: B2B-037 — Catalog UI

- Source: [#49](https://github.com/njbestil/b2b-portal/issues/49); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CATALOG](test-scenarios/catalog.md) ([B2B-UAT-CATALOG-001](test-cases/b2b-uat-catalog-001.md), [B2B-UAT-CATALOG-002](test-cases/b2b-uat-catalog-002.md), [B2B-UAT-CATALOG-003](test-cases/b2b-uat-catalog-003.md), [B2B-UAT-CATALOG-004](test-cases/b2b-uat-catalog-004.md), [B2B-UAT-CATALOG-005](test-cases/b2b-uat-catalog-005.md)); [A11Y](test-scenarios/a11y.md) ([B2B-UAT-A11Y-001](test-cases/b2b-uat-a11y-001.md), [B2B-UAT-A11Y-002](test-cases/b2b-uat-a11y-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Approved catalog and product-detail flows are implemented.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-50"></a>
## Issue #50: B2B-038 — MOQ/UOM presentation

- Source: [#50](https://github.com/njbestil/b2b-portal/issues/50); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CATALOG](test-scenarios/catalog.md) ([B2B-UAT-CATALOG-001](test-cases/b2b-uat-catalog-001.md), [B2B-UAT-CATALOG-002](test-cases/b2b-uat-catalog-002.md), [B2B-UAT-CATALOG-003](test-cases/b2b-uat-catalog-003.md), [B2B-UAT-CATALOG-004](test-cases/b2b-uat-catalog-004.md), [B2B-UAT-CATALOG-005](test-cases/b2b-uat-catalog-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Selling UOM, pack information, and MOQ are displayed accurately.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-51"></a>
## Issue #51: B2B-039 — Draft order CRUD

- Source: [#51](https://github.com/njbestil/b2b-portal/issues/51); state at retrieval: CLOSED.
- Mapped scenarios/cases: [DRAFT](test-scenarios/draft.md) ([B2B-UAT-DRAFT-001](test-cases/b2b-uat-draft-001.md), [B2B-UAT-DRAFT-002](test-cases/b2b-uat-draft-002.md), [B2B-UAT-DRAFT-003](test-cases/b2b-uat-draft-003.md), [B2B-UAT-DRAFT-004](test-cases/b2b-uat-draft-004.md), [B2B-UAT-DRAFT-005](test-cases/b2b-uat-draft-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Customer can create, update, and delete a draft order.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-52"></a>
## Issue #52: B2B-040 — Order item management

- Source: [#52](https://github.com/njbestil/b2b-portal/issues/52); state at retrieval: CLOSED.
- Mapped scenarios/cases: [DRAFT](test-scenarios/draft.md) ([B2B-UAT-DRAFT-001](test-cases/b2b-uat-draft-001.md), [B2B-UAT-DRAFT-002](test-cases/b2b-uat-draft-002.md), [B2B-UAT-DRAFT-003](test-cases/b2b-uat-draft-003.md), [B2B-UAT-DRAFT-004](test-cases/b2b-uat-draft-004.md), [B2B-UAT-DRAFT-005](test-cases/b2b-uat-draft-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Products can be added, updated, and removed with quantity validation.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-53"></a>
## Issue #53: B2B-041 — Cart/draft UI

- Source: [#53](https://github.com/njbestil/b2b-portal/issues/53); state at retrieval: CLOSED.
- Mapped scenarios/cases: [DRAFT](test-scenarios/draft.md) ([B2B-UAT-DRAFT-001](test-cases/b2b-uat-draft-001.md), [B2B-UAT-DRAFT-002](test-cases/b2b-uat-draft-002.md), [B2B-UAT-DRAFT-003](test-cases/b2b-uat-draft-003.md), [B2B-UAT-DRAFT-004](test-cases/b2b-uat-draft-004.md), [B2B-UAT-DRAFT-005](test-cases/b2b-uat-draft-005.md)); [A11Y](test-scenarios/a11y.md) ([B2B-UAT-A11Y-001](test-cases/b2b-uat-a11y-001.md), [B2B-UAT-A11Y-002](test-cases/b2b-uat-a11y-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Approved cart and draft-order experience is implemented.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-54"></a>
## Issue #54: B2B-042 — Submission validation engine

- Source: [#54](https://github.com/njbestil/b2b-portal/issues/54); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Account, product, MOQ, UOM, price, stock, address, and minimum-order-value rules are validated before submission.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-55"></a>
## Issue #55: B2B-043 — Price/stock change handling

- Source: [#55](https://github.com/njbestil/b2b-portal/issues/55); state at retrieval: OPEN.
- Mapped scenarios/cases: [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Submission returns actionable conflicts when current price or stock differs from the draft.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-56"></a>
## Issue #56: B2B-044 — Immutable order snapshots

- Source: [#56](https://github.com/njbestil/b2b-portal/issues/56); state at retrieval: OPEN.
- Mapped scenarios/cases: [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Submitted orders persist historical product, price, UOM, MOQ, delivery, and user snapshots.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-57"></a>
## Issue #57: B2B-045 — Submission idempotency

- Source: [#57](https://github.com/njbestil/b2b-portal/issues/57); state at retrieval: OPEN.
- Mapped scenarios/cases: [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Repeated submission with the same idempotency key cannot create duplicate portal or ERP orders.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-58"></a>
## Issue #58: B2B-046 — Order history and details

- Source: [#58](https://github.com/njbestil/b2b-portal/issues/58); state at retrieval: OPEN.
- Mapped scenarios/cases: [HISTORY](test-scenarios/history.md) ([B2B-UAT-HISTORY-001](test-cases/b2b-uat-history-001.md), [B2B-UAT-HISTORY-002](test-cases/b2b-uat-history-002.md), [B2B-UAT-HISTORY-003](test-cases/b2b-uat-history-003.md), [B2B-UAT-HISTORY-004](test-cases/b2b-uat-history-004.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Company users can search, filter, and view company order history/details.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-59"></a>
## Issue #59: B2B-047 — Reorder

- Source: [#59](https://github.com/njbestil/b2b-portal/issues/59); state at retrieval: OPEN.
- Mapped scenarios/cases: [HISTORY](test-scenarios/history.md) ([B2B-UAT-HISTORY-001](test-cases/b2b-uat-history-001.md), [B2B-UAT-HISTORY-002](test-cases/b2b-uat-history-002.md), [B2B-UAT-HISTORY-003](test-cases/b2b-uat-history-003.md), [B2B-UAT-HISTORY-004](test-cases/b2b-uat-history-004.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** A previous order creates a new draft and revalidates current eligibility, price, stock, and MOQ.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-60"></a>
## Issue #60: B2B-048 — Order UI/status timeline

- Source: [#60](https://github.com/njbestil/b2b-portal/issues/60); state at retrieval: CLOSED.
- Mapped scenarios/cases: [HISTORY](test-scenarios/history.md) ([B2B-UAT-HISTORY-001](test-cases/b2b-uat-history-001.md), [B2B-UAT-HISTORY-002](test-cases/b2b-uat-history-002.md), [B2B-UAT-HISTORY-003](test-cases/b2b-uat-history-003.md), [B2B-UAT-HISTORY-004](test-cases/b2b-uat-history-004.md)); [A11Y](test-scenarios/a11y.md) ([B2B-UAT-A11Y-001](test-cases/b2b-uat-a11y-001.md), [B2B-UAT-A11Y-002](test-cases/b2b-uat-a11y-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Order history, detail, and status timeline match the approved Figma flow.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-61"></a>
## Issue #61: B2B-049 — Mock ERP order submission

- Source: [#61](https://github.com/njbestil/b2b-portal/issues/61); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)); [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Mock ERP creates orders and respects idempotency keys.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-62"></a>
## Issue #62: B2B-050 — Portal ERP submission service

- Source: [#62](https://github.com/njbestil/b2b-portal/issues/62); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)); [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** A submitted portal order creates an integration transaction and sends the ERP request.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-63"></a>
## Issue #63: B2B-051 — Separate integration status handling

- Source: [#63](https://github.com/njbestil/b2b-portal/issues/63); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)); [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Business order status and technical integration status remain independent.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-64"></a>
## Issue #64: B2B-052 — Automatic retry policy

- Source: [#64](https://github.com/njbestil/b2b-portal/issues/64); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Only retryable technical failures auto-retry up to the configured limit.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-65"></a>
## Issue #65: B2B-053 — Mock ERP failure scenarios

- Source: [#65](https://github.com/njbestil/b2b-portal/issues/65); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Timeout, 503, validation, credit hold, insufficient stock, and duplicate-transaction scenarios are reproducible.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-66"></a>
## Issue #66: B2B-054 — ERP fulfillment status mapping

- Source: [#66](https://github.com/njbestil/b2b-portal/issues/66); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** ERP fulfillment states map to Confirmed, Fulfilling, and Delivered portal states.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-67"></a>
## Issue #67: B2B-055 — Delayed-processing customer UI

- Source: [#67](https://github.com/njbestil/b2b-portal/issues/67); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Customers see a business-friendly processing state without technical error details.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-68"></a>
## Issue #68: B2B-056 — Sales assigned-customer listing

- Source: [#68](https://github.com/njbestil/b2b-portal/issues/68); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Sales Staff sees only actively assigned customer companies.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-69"></a>
## Issue #69: B2B-057 — Sales customer detail

- Source: [#69](https://github.com/njbestil/b2b-portal/issues/69); state at retrieval: OPEN.
- Mapped scenarios/cases: [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Assigned customer users, catalog, pricing, and orders are visible to Sales Staff.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-70"></a>
## Issue #70: B2B-058 — Sales-assisted draft order

- Source: [#70](https://github.com/njbestil/b2b-portal/issues/70); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Sales Staff can create and edit their own assisted draft for an assigned customer.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-71"></a>
## Issue #71: B2B-059 — Internal order notes

- Source: [#71](https://github.com/njbestil/b2b-portal/issues/71); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Sales Staff can add internal notes that are not exposed to customer roles.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-72"></a>
## Issue #72: B2B-060 — Request customer confirmation

- Source: [#72](https://github.com/njbestil/b2b-portal/issues/72); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Sales Staff can designate a customer contact and request confirmation before submission.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-73"></a>
## Issue #73: B2B-061 — Customer confirm/reject flow

- Source: [#73](https://github.com/njbestil/b2b-portal/issues/73); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Designated Customer User or Customer Admin can confirm; rejection requires a reason; Sales Staff cannot approve their own assisted order.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-74"></a>
## Issue #74: B2B-062 — Submit confirmed assisted order

- Source: [#74](https://github.com/njbestil/b2b-portal/issues/74); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** A confirmed assisted order enters the normal ERP submission workflow.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-75"></a>
## Issue #75: B2B-063 — Sales Staff UI

- Source: [#75](https://github.com/njbestil/b2b-portal/issues/75); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)); [A11Y](test-scenarios/a11y.md) ([B2B-UAT-A11Y-001](test-cases/b2b-uat-a11y-001.md), [B2B-UAT-A11Y-002](test-cases/b2b-uat-a11y-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Assigned-customer and assisted-order screens match the approved Figma flows.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-76"></a>
## Issue #76: B2B-064 — Cancellation request workflow

- Source: [#76](https://github.com/njbestil/b2b-portal/issues/76); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CANCEL](test-scenarios/cancel.md) ([B2B-UAT-CANCEL-001](test-cases/b2b-uat-cancel-001.md), [B2B-UAT-CANCEL-002](test-cases/b2b-uat-cancel-002.md), [B2B-UAT-CANCEL-003](test-cases/b2b-uat-cancel-003.md), [B2B-UAT-CANCEL-004](test-cases/b2b-uat-cancel-004.md), [B2B-UAT-CANCEL-005](test-cases/b2b-uat-cancel-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Authorized Customer User, Customer Admin, or assigned Sales Staff can submit a cancellation request with a required reason.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-77"></a>
## Issue #77: B2B-065 — Mock ERP cancellation

- Source: [#77](https://github.com/njbestil/b2b-portal/issues/77); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CANCEL](test-scenarios/cancel.md) ([B2B-UAT-CANCEL-001](test-cases/b2b-uat-cancel-001.md), [B2B-UAT-CANCEL-002](test-cases/b2b-uat-cancel-002.md), [B2B-UAT-CANCEL-003](test-cases/b2b-uat-cancel-003.md), [B2B-UAT-CANCEL-004](test-cases/b2b-uat-cancel-004.md), [B2B-UAT-CANCEL-005](test-cases/b2b-uat-cancel-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Confirmed ERP orders can return approved or rejected cancellation outcomes.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-78"></a>
## Issue #78: B2B-066 — Cancellation UI

- Source: [#78](https://github.com/njbestil/b2b-portal/issues/78); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CANCEL](test-scenarios/cancel.md) ([B2B-UAT-CANCEL-001](test-cases/b2b-uat-cancel-001.md), [B2B-UAT-CANCEL-002](test-cases/b2b-uat-cancel-002.md), [B2B-UAT-CANCEL-003](test-cases/b2b-uat-cancel-003.md), [B2B-UAT-CANCEL-004](test-cases/b2b-uat-cancel-004.md), [B2B-UAT-CANCEL-005](test-cases/b2b-uat-cancel-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Requested, approved, and rejected cancellation states are clearly displayed.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-79"></a>
## Issue #79: B2B-067 — Mock ERP invoice generation

- Source: [#79](https://github.com/njbestil/b2b-portal/issues/79); state at retrieval: CLOSED.
- Mapped scenarios/cases: [INVOICE](test-scenarios/invoice.md) ([B2B-UAT-INVOICE-001](test-cases/b2b-uat-invoice-001.md), [B2B-UAT-INVOICE-002](test-cases/b2b-uat-invoice-002.md), [B2B-UAT-INVOICE-003](test-cases/b2b-uat-invoice-003.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Completed mock ERP scenarios expose invoice metadata and a document reference.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-80"></a>
## Issue #80: B2B-068 — Invoice synchronization/API

- Source: [#80](https://github.com/njbestil/b2b-portal/issues/80); state at retrieval: OPEN.
- Mapped scenarios/cases: [INVOICE](test-scenarios/invoice.md) ([B2B-UAT-INVOICE-001](test-cases/b2b-uat-invoice-001.md), [B2B-UAT-INVOICE-002](test-cases/b2b-uat-invoice-002.md), [B2B-UAT-INVOICE-003](test-cases/b2b-uat-invoice-003.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Invoice metadata synchronizes into the portal and company users can retrieve only their own invoices.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-81"></a>
## Issue #81: B2B-069 — Invoice UI/document

- Source: [#81](https://github.com/njbestil/b2b-portal/issues/81); state at retrieval: CLOSED.
- Mapped scenarios/cases: [INVOICE](test-scenarios/invoice.md) ([B2B-UAT-INVOICE-001](test-cases/b2b-uat-invoice-001.md), [B2B-UAT-INVOICE-002](test-cases/b2b-uat-invoice-002.md), [B2B-UAT-INVOICE-003](test-cases/b2b-uat-invoice-003.md)); [A11Y](test-scenarios/a11y.md) ([B2B-UAT-A11Y-001](test-cases/b2b-uat-a11y-001.md), [B2B-UAT-A11Y-002](test-cases/b2b-uat-a11y-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Invoice list, detail, and mock document download are implemented.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-82"></a>
## Issue #82: B2B-070 — Customer management

- Source: [#82](https://github.com/njbestil/b2b-portal/issues/82); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ADMIN](test-scenarios/admin.md) ([B2B-UAT-ADMIN-001](test-cases/b2b-uat-admin-001.md), [B2B-UAT-ADMIN-002](test-cases/b2b-uat-admin-002.md), [B2B-UAT-ADMIN-003](test-cases/b2b-uat-admin-003.md), [B2B-UAT-ADMIN-004](test-cases/b2b-uat-admin-004.md), [B2B-UAT-ADMIN-005](test-cases/b2b-uat-admin-005.md), [B2B-UAT-ADMIN-006](test-cases/b2b-uat-admin-006.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Internal Admin can view customer companies and activate or suspend accounts.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-83"></a>
## Issue #83: B2B-071 — Sales Staff management

- Source: [#83](https://github.com/njbestil/b2b-portal/issues/83); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ADMIN](test-scenarios/admin.md) ([B2B-UAT-ADMIN-001](test-cases/b2b-uat-admin-001.md), [B2B-UAT-ADMIN-002](test-cases/b2b-uat-admin-002.md), [B2B-UAT-ADMIN-003](test-cases/b2b-uat-admin-003.md), [B2B-UAT-ADMIN-004](test-cases/b2b-uat-admin-004.md), [B2B-UAT-ADMIN-005](test-cases/b2b-uat-admin-005.md), [B2B-UAT-ADMIN-006](test-cases/b2b-uat-admin-006.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Internal Admin can create, activate, and deactivate Sales Staff.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-84"></a>
## Issue #84: B2B-072 — Sales assignment management

- Source: [#84](https://github.com/njbestil/b2b-portal/issues/84); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ADMIN](test-scenarios/admin.md) ([B2B-UAT-ADMIN-001](test-cases/b2b-uat-admin-001.md), [B2B-UAT-ADMIN-002](test-cases/b2b-uat-admin-002.md), [B2B-UAT-ADMIN-003](test-cases/b2b-uat-admin-003.md), [B2B-UAT-ADMIN-004](test-cases/b2b-uat-admin-004.md), [B2B-UAT-ADMIN-005](test-cases/b2b-uat-admin-005.md), [B2B-UAT-ADMIN-006](test-cases/b2b-uat-admin-006.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Internal Admin can assign/reassign Sales Staff and exactly one active primary assignment per company is enforced.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-85"></a>
## Issue #85: B2B-073 — ERP integration monitoring

- Source: [#85](https://github.com/njbestil/b2b-portal/issues/85); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ADMIN](test-scenarios/admin.md) ([B2B-UAT-ADMIN-001](test-cases/b2b-uat-admin-001.md), [B2B-UAT-ADMIN-002](test-cases/b2b-uat-admin-002.md), [B2B-UAT-ADMIN-003](test-cases/b2b-uat-admin-003.md), [B2B-UAT-ADMIN-004](test-cases/b2b-uat-admin-004.md), [B2B-UAT-ADMIN-005](test-cases/b2b-uat-admin-005.md), [B2B-UAT-ADMIN-006](test-cases/b2b-uat-admin-006.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Internal Admin can search and inspect pending, successful, and failed integration transactions.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-86"></a>
## Issue #86: B2B-074 — Manual ERP retry

- Source: [#86](https://github.com/njbestil/b2b-portal/issues/86); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ADMIN](test-scenarios/admin.md) ([B2B-UAT-ADMIN-001](test-cases/b2b-uat-admin-001.md), [B2B-UAT-ADMIN-002](test-cases/b2b-uat-admin-002.md), [B2B-UAT-ADMIN-003](test-cases/b2b-uat-admin-003.md), [B2B-UAT-ADMIN-004](test-cases/b2b-uat-admin-004.md), [B2B-UAT-ADMIN-005](test-cases/b2b-uat-admin-005.md), [B2B-UAT-ADMIN-006](test-cases/b2b-uat-admin-006.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Internal Admin can manually retry only transactions marked retryable.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-87"></a>
## Issue #87: B2B-075 — System diagnostics

- Source: [#87](https://github.com/njbestil/b2b-portal/issues/87); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ADMIN](test-scenarios/admin.md) ([B2B-UAT-ADMIN-001](test-cases/b2b-uat-admin-001.md), [B2B-UAT-ADMIN-002](test-cases/b2b-uat-admin-002.md), [B2B-UAT-ADMIN-003](test-cases/b2b-uat-admin-003.md), [B2B-UAT-ADMIN-004](test-cases/b2b-uat-admin-004.md), [B2B-UAT-ADMIN-005](test-cases/b2b-uat-admin-005.md), [B2B-UAT-ADMIN-006](test-cases/b2b-uat-admin-006.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Admin diagnostics show active storage provider, database health, ERP provider, and ERP availability.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-88"></a>
## Issue #88: B2B-076 — Admin operations UI

- Source: [#88](https://github.com/njbestil/b2b-portal/issues/88); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ADMIN](test-scenarios/admin.md) ([B2B-UAT-ADMIN-001](test-cases/b2b-uat-admin-001.md), [B2B-UAT-ADMIN-002](test-cases/b2b-uat-admin-002.md), [B2B-UAT-ADMIN-003](test-cases/b2b-uat-admin-003.md), [B2B-UAT-ADMIN-004](test-cases/b2b-uat-admin-004.md), [B2B-UAT-ADMIN-005](test-cases/b2b-uat-admin-005.md), [B2B-UAT-ADMIN-006](test-cases/b2b-uat-admin-006.md)); [A11Y](test-scenarios/a11y.md) ([B2B-UAT-A11Y-001](test-cases/b2b-uat-a11y-001.md), [B2B-UAT-A11Y-002](test-cases/b2b-uat-a11y-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Customer, Sales Staff, assignment, integration-monitoring, retry, and diagnostics screens match the approved Figma flows.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-89"></a>
## Issue #89: B2B-077 — Audit logging service

- Source: [#89](https://github.com/njbestil/b2b-portal/issues/89); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUDIT](test-scenarios/audit.md) ([B2B-UAT-AUDIT-001](test-cases/b2b-uat-audit-001.md), [B2B-UAT-AUDIT-002](test-cases/b2b-uat-audit-002.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Audit records capture actor, role, action, target/entity, timestamp, and relevant metadata.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-90"></a>
## Issue #90: B2B-078 — Integrate audit events

- Source: [#90](https://github.com/njbestil/b2b-portal/issues/90); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUDIT](test-scenarios/audit.md) ([B2B-UAT-AUDIT-001](test-cases/b2b-uat-audit-001.md), [B2B-UAT-AUDIT-002](test-cases/b2b-uat-audit-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Security, account, order, assignment, cancellation, and ERP-retry actions create audit records.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-91"></a>
## Issue #91: B2B-079 — Notification service

- Source: [#91](https://github.com/njbestil/b2b-portal/issues/91); state at retrieval: CLOSED.
- Mapped scenarios/cases: [NOTIFY](test-scenarios/notify.md) ([B2B-UAT-NOTIFY-001](test-cases/b2b-uat-notify-001.md), [B2B-UAT-NOTIFY-002](test-cases/b2b-uat-notify-002.md), [B2B-UAT-NOTIFY-003](test-cases/b2b-uat-notify-003.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Application services can create user-scoped in-app notifications.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-92"></a>
## Issue #92: B2B-080 — Trigger business notifications

- Source: [#92](https://github.com/njbestil/b2b-portal/issues/92); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ONBOARD](test-scenarios/onboard.md) ([B2B-UAT-ONBOARD-001](test-cases/b2b-uat-onboard-001.md), [B2B-UAT-ONBOARD-002](test-cases/b2b-uat-onboard-002.md), [B2B-UAT-ONBOARD-003](test-cases/b2b-uat-onboard-003.md), [B2B-UAT-ONBOARD-004](test-cases/b2b-uat-onboard-004.md), [B2B-UAT-ONBOARD-005](test-cases/b2b-uat-onboard-005.md)); [NOTIFY](test-scenarios/notify.md) ([B2B-UAT-NOTIFY-001](test-cases/b2b-uat-notify-001.md), [B2B-UAT-NOTIFY-002](test-cases/b2b-uat-notify-002.md), [B2B-UAT-NOTIFY-003](test-cases/b2b-uat-notify-003.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Approved customer-application, user-creation, assisted-order, order, cancellation, and processing-delay scenarios generate notifications.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-93"></a>
## Issue #93: B2B-081 — Notification center UI

- Source: [#93](https://github.com/njbestil/b2b-portal/issues/93); state at retrieval: CLOSED.
- Mapped scenarios/cases: [NOTIFY](test-scenarios/notify.md) ([B2B-UAT-NOTIFY-001](test-cases/b2b-uat-notify-001.md), [B2B-UAT-NOTIFY-002](test-cases/b2b-uat-notify-002.md), [B2B-UAT-NOTIFY-003](test-cases/b2b-uat-notify-003.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Notification list supports read/unread state and navigation to relevant records.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-94"></a>
## Issue #94: B2B-082 — Admin audit viewer

- Source: [#94](https://github.com/njbestil/b2b-portal/issues/94); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUDIT](test-scenarios/audit.md) ([B2B-UAT-AUDIT-001](test-cases/b2b-uat-audit-001.md), [B2B-UAT-AUDIT-002](test-cases/b2b-uat-audit-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Internal Admin can filter and inspect audit records by defined fields.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-95"></a>
## Issue #95: B2B-083 — Repository unit/integration tests

- Source: [#95](https://github.com/njbestil/b2b-portal/issues/95); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)); [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)); [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)); [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)); [CANCEL](test-scenarios/cancel.md) ([B2B-UAT-CANCEL-001](test-cases/b2b-uat-cancel-001.md), [B2B-UAT-CANCEL-002](test-cases/b2b-uat-cancel-002.md), [B2B-UAT-CANCEL-003](test-cases/b2b-uat-cancel-003.md), [B2B-UAT-CANCEL-004](test-cases/b2b-uat-cancel-004.md), [B2B-UAT-CANCEL-005](test-cases/b2b-uat-cancel-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** PostgreSQL and JSON repository implementations pass equivalent behavior tests.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-96"></a>
## Issue #96: B2B-084 — Authorization test suite

- Source: [#96](https://github.com/njbestil/b2b-portal/issues/96); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)); [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)); [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)); [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)); [CANCEL](test-scenarios/cancel.md) ([B2B-UAT-CANCEL-001](test-cases/b2b-uat-cancel-001.md), [B2B-UAT-CANCEL-002](test-cases/b2b-uat-cancel-002.md), [B2B-UAT-CANCEL-003](test-cases/b2b-uat-cancel-003.md), [B2B-UAT-CANCEL-004](test-cases/b2b-uat-cancel-004.md), [B2B-UAT-CANCEL-005](test-cases/b2b-uat-cancel-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Cross-company access and unassigned Sales Staff access attempts are rejected.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-97"></a>
## Issue #97: B2B-085 — Order business-rule tests

- Source: [#97](https://github.com/njbestil/b2b-portal/issues/97); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)); [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)); [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)); [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)); [CANCEL](test-scenarios/cancel.md) ([B2B-UAT-CANCEL-001](test-cases/b2b-uat-cancel-001.md), [B2B-UAT-CANCEL-002](test-cases/b2b-uat-cancel-002.md), [B2B-UAT-CANCEL-003](test-cases/b2b-uat-cancel-003.md), [B2B-UAT-CANCEL-004](test-cases/b2b-uat-cancel-004.md), [B2B-UAT-CANCEL-005](test-cases/b2b-uat-cancel-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** MOQ, pricing, stock, address, snapshots, idempotency, and reorder rules are covered.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-98"></a>
## Issue #98: B2B-086 — ERP integration tests

- Source: [#98](https://github.com/njbestil/b2b-portal/issues/98); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Success, timeout, retry, idempotency, and business-rejection scenarios are covered.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-99"></a>
## Issue #99: B2B-087 — Sales/cancellation workflow tests

- Source: [#99](https://github.com/njbestil/b2b-portal/issues/99); state at retrieval: CLOSED.
- Mapped scenarios/cases: [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)); [CANCEL](test-scenarios/cancel.md) ([B2B-UAT-CANCEL-001](test-cases/b2b-uat-cancel-001.md), [B2B-UAT-CANCEL-002](test-cases/b2b-uat-cancel-002.md), [B2B-UAT-CANCEL-003](test-cases/b2b-uat-cancel-003.md), [B2B-UAT-CANCEL-004](test-cases/b2b-uat-cancel-004.md), [B2B-UAT-CANCEL-005](test-cases/b2b-uat-cancel-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Sales confirmation and cancellation permissions/state transitions are verified.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-100"></a>
## Issue #100: B2B-088 — Security middleware

- Source: [#100](https://github.com/njbestil/b2b-portal/issues/100); state at retrieval: OPEN.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)); [SUBMIT](test-scenarios/submit.md) ([B2B-UAT-SUBMIT-001](test-cases/b2b-uat-submit-001.md), [B2B-UAT-SUBMIT-002](test-cases/b2b-uat-submit-002.md), [B2B-UAT-SUBMIT-003](test-cases/b2b-uat-submit-003.md), [B2B-UAT-SUBMIT-004](test-cases/b2b-uat-submit-004.md), [B2B-UAT-SUBMIT-005](test-cases/b2b-uat-submit-005.md), [B2B-UAT-SUBMIT-006](test-cases/b2b-uat-submit-006.md), [B2B-UAT-SUBMIT-007](test-cases/b2b-uat-submit-007.md)); [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)); [SALES](test-scenarios/sales.md) ([B2B-UAT-SALES-001](test-cases/b2b-uat-sales-001.md), [B2B-UAT-SALES-002](test-cases/b2b-uat-sales-002.md), [B2B-UAT-SALES-003](test-cases/b2b-uat-sales-003.md), [B2B-UAT-SALES-004](test-cases/b2b-uat-sales-004.md), [B2B-UAT-SALES-005](test-cases/b2b-uat-sales-005.md), [B2B-UAT-SALES-006](test-cases/b2b-uat-sales-006.md), [B2B-UAT-SALES-007](test-cases/b2b-uat-sales-007.md)); [CANCEL](test-scenarios/cancel.md) ([B2B-UAT-CANCEL-001](test-cases/b2b-uat-cancel-001.md), [B2B-UAT-CANCEL-002](test-cases/b2b-uat-cancel-002.md), [B2B-UAT-CANCEL-003](test-cases/b2b-uat-cancel-003.md), [B2B-UAT-CANCEL-004](test-cases/b2b-uat-cancel-004.md), [B2B-UAT-CANCEL-005](test-cases/b2b-uat-cancel-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Rate limiting, secure headers, request/body limits, and request validation are enabled.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-101"></a>
## Issue #101: B2B-089 — End-to-end critical flows

- Source: [#101](https://github.com/njbestil/b2b-portal/issues/101); state at retrieval: CLOSED.
- Mapped scenarios/cases: [E2E](test-scenarios/e2e.md) ([B2B-UAT-E2E-001](test-cases/b2b-uat-e2e-001.md), [B2B-UAT-E2E-002](test-cases/b2b-uat-e2e-002.md), [B2B-UAT-E2E-003](test-cases/b2b-uat-e2e-003.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Critical Customer, Sales Staff, and Internal Admin journeys pass end to end.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-102"></a>
## Issue #102: B2B-090 — Responsive/accessibility review

- Source: [#102](https://github.com/njbestil/b2b-portal/issues/102); state at retrieval: CLOSED.
- Mapped scenarios/cases: [A11Y](test-scenarios/a11y.md) ([B2B-UAT-A11Y-001](test-cases/b2b-uat-a11y-001.md), [B2B-UAT-A11Y-002](test-cases/b2b-uat-a11y-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Key Figma flows are usable on desktop/mobile and basic accessibility requirements are met.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-103"></a>
## Issue #103: B2B-091 — Docker/local developer setup

- Source: [#103](https://github.com/njbestil/b2b-portal/issues/103); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Documented local setup starts web, API, Mock ERP, and optional PostgreSQL consistently.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-104"></a>
## Issue #104: B2B-092 — Render deployment

- Source: [#104](https://github.com/njbestil/b2b-portal/issues/104); state at retrieval: OPEN.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Static frontend and backend services deploy successfully to the intended Render setup.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-105"></a>
## Issue #105: B2B-093 — JSON fallback deployment verification

- Source: [#105](https://github.com/njbestil/b2b-portal/issues/105); state at retrieval: OPEN.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Deployed demo operates in JSON mode without PostgreSQL, with limitations documented.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-106"></a>
## Issue #106: B2B-094 — Portfolio README and architecture docs

- Source: [#106](https://github.com/njbestil/b2b-portal/issues/106); state at retrieval: CLOSED.
- Mapped scenarios/cases: [OPS](test-scenarios/ops.md) ([B2B-UAT-OPS-001](test-cases/b2b-uat-ops-001.md), [B2B-UAT-OPS-002](test-cases/b2b-uat-ops-002.md), [B2B-UAT-OPS-003](test-cases/b2b-uat-ops-003.md), [B2B-UAT-OPS-004](test-cases/b2b-uat-ops-004.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** README documents setup, architecture, storage fallback, Mock ERP scenarios, demo flow, and portfolio screenshots.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-134"></a>
## Issue #134: Mock ERP fulfillment scenarios and order-status retrieval

- Source: [#134](https://github.com/njbestil/b2b-portal/issues/134); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Mock orders expose deterministic synthetic fulfillment state through a documented backend-consumable order-status operation, using existing stable ERP/portal order correlation.
- **AC-2:** Agreed synthetic states support #66's Confirmed/Fulfilling/Delivered mapping. Preserve the distinction between initial order creation and fulfillment; do not silently equate created with delivered or change portal state.
- **AC-3:** Scenario selection/control is explicit and bounded for the trusted local/demo Mock, derived from frozen requirements. Existing normal creation, invoice fixtures, idempotency replay, failure scenarios and ledger bounds remain compatible.
- **AC-4:** Unknown IDs, malformed requests, unavailable scenarios and process restart return documented deterministic safe results; reads do not duplicate/regenerate orders or invoices.
- **AC-5:** Focused tests cover each state, correlation, repeated/concurrent reads, replay compatibility, unknown/malformed cases and existing Mock regressions. Required repository checks are reported with actual results.
- **AC-6:** Open one issue-linked implementation PR with wire examples and review evidence. No real ERP scheduler, public portal endpoint, database/schema addition, deployment or merge.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-135"></a>
## Issue #135: Mock ERP synthetic invoice document retrieval

- Source: [#135](https://github.com/njbestil/b2b-portal/issues/135); state at retrieval: CLOSED.
- Mapped scenarios/cases: [INVOICE](test-scenarios/invoice.md) ([B2B-UAT-INVOICE-001](test-cases/b2b-uat-invoice-001.md), [B2B-UAT-INVOICE-002](test-cases/b2b-uat-invoice-002.md), [B2B-UAT-INVOICE-003](test-cases/b2b-uat-invoice-003.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Provide a documented Mock backend operation resolving an issued synthetic invoice's existing opaque document reference to a deterministic, bounded downloadable synthetic document.
- **AC-2:** Preserve stable invoice/order/customer correlation and exact existing invoice metadata. The document is visibly synthetic/demo data; no invented taxes, recalculated commercial amounts, payment processing or real financial-document authority.
- **AC-3:** Unknown/malformed/unissued references return safe deterministic errors. Do not accept arbitrary URLs or filesystem paths, redirects, external fetches or expose arbitrary files.
- **AC-4:** Preserve metadata response compatibility and process-local invoice lifecycle; repeated/concurrent retrieval does not regenerate identities or alter order/fulfillment state.
- **AC-5:** Set appropriate explicit content type, bounded response size, safe download filename and cache/privacy behavior. Use established dependencies/fixtures; no paid service or unapproved new renderer. Choose the minimal format meeting the frozen mock-document requirement, escalating only a genuinely unspecified material format requirement.
- **AC-6:** Tests verify expected bytes/headers, lookup/correlation, repeated retrieval, malformed/traversal-like inputs, absent invoices/restart and Mock regressions. Report actual focused/required check results.
- **AC-7:** Open one issue-linked implementation PR with usage and remaining integration limits. No portal frontend, authorization bypass, production deployment or merge.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-144"></a>
## Issue #144: Mock ERP catalog eligibility and customer pricing source

- Source: [#144](https://github.com/njbestil/b2b-portal/issues/144); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CATALOG](test-scenarios/catalog.md) ([B2B-UAT-CATALOG-001](test-cases/b2b-uat-catalog-001.md), [B2B-UAT-CATALOG-002](test-cases/b2b-uat-catalog-002.md), [B2B-UAT-CATALOG-003](test-cases/b2b-uat-catalog-003.md), [B2B-UAT-CATALOG-004](test-cases/b2b-uat-catalog-004.md), [B2B-UAT-CATALOG-005](test-cases/b2b-uat-catalog-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Supply deterministic synthetic product records and company-specific eligibility/price inputs with exact decimal values, SKU, name, category, brand, selling UOM, MOQ, and explicit unknown/available stock scenarios.
- **AC-2:** Support bounded catalog lookup and deterministic name/SKU/category/brand/availability filters needed by the parent API without exposing internal mock controls to customer routes.
- **AC-3:** Keep source-of-truth values clearly identified as synthetic; do not invent prices, round decimals, or turn unknown stock into available stock.
- **AC-4:** Repeated reads are stable and do not mutate product, company, order, or invoice state.
- **AC-5:** Tests cover eligible/ineligible products, company-specific price inputs, exact decimal/UOM/MOQ preservation, combined filters, unknown availability, pagination inputs, and Mock regressions.
- **AC-6:** Document the producer contract and handoff to #47. No portal authorization/API, browser UI, production ERP, or merge.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-145"></a>
## Issue #145: Mock ERP order submission outcomes and duplicate replay

- Source: [#145](https://github.com/njbestil/b2b-portal/issues/145); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Represent synthetic ERP acceptance, business rejection (including credit/stock/invalid-item cases), and duplicate/existing-order outcomes with stable documented response shapes.
- **AC-2:** Repeating the same external request reference returns a consistent result and does not create a second synthetic ERP order; distinct references remain isolated.
- **AC-3:** Preserve submitted order/customer correlation and exact item quantities, UOM, prices, and snapshots; do not recalculate commercial values or mutate portal orders.
- **AC-4:** Scenarios are deterministic and test-controlled. No real ERP, network dependency, customer-facing endpoint, or hidden success fallback.
- **AC-5:** Tests cover success, business rejection, duplicate replay, malformed requests, correlation, and unchanged Mock state. Document the producer contract and handoff to #62.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-146"></a>
## Issue #146: Mock ERP transient and permanent failure scenarios

- Source: [#146](https://github.com/njbestil/b2b-portal/issues/146); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ERP](test-scenarios/erp.md) ([B2B-UAT-ERP-001](test-cases/b2b-uat-erp-001.md), [B2B-UAT-ERP-002](test-cases/b2b-uat-erp-002.md), [B2B-UAT-ERP-003](test-cases/b2b-uat-erp-003.md), [B2B-UAT-ERP-004](test-cases/b2b-uat-erp-004.md), [B2B-UAT-ERP-005](test-cases/b2b-uat-erp-005.md)).
- Classification: Technical/internal assurance with observable enabling business journeys. Repository/provider/API/failure/permissions tests and setup evidence must satisfy the technical criterion; owner testing supplies only the listed observable business checks.
- **AC-1:** Provide test-controlled timeout/unavailable/temporary-server-failure outcomes and permanent business-validation/credit/stock rejections with stable safe error codes.
- **AC-2:** Keep scenario selection explicit and isolated to Mock/test configuration; normal success remains deterministic and no failure scenario is enabled implicitly in production.
- **AC-3:** Preserve request correlation and idempotent replay across retry attempts; do not create duplicate synthetic ERP orders.
- **AC-4:** Tests prove technical outcomes are observable as retryable inputs, business outcomes are distinguishable and non-retryable inputs, and repeated requests preserve consistent state.
- **AC-5:** Document the producer contract and handoff to #64. No retry engine, real ERP integration, deployment, or merge.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-171"></a>
## Issue #171: B2B-095 — Provision isolated demo accounts for all roles

- Source: [#171](https://github.com/njbestil/b2b-portal/issues/171); state at retrieval: CLOSED.
- Mapped scenarios/cases: [AUTH](test-scenarios/auth.md) ([B2B-UAT-AUTH-001](test-cases/b2b-uat-auth-001.md), [B2B-UAT-AUTH-002](test-cases/b2b-uat-auth-002.md), [B2B-UAT-AUTH-003](test-cases/b2b-uat-auth-003.md), [B2B-UAT-AUTH-004](test-cases/b2b-uat-auth-004.md), [B2B-UAT-AUTH-005](test-cases/b2b-uat-auth-005.md), [B2B-UAT-AUTH-006](test-cases/b2b-uat-auth-006.md), [B2B-UAT-AUTH-007](test-cases/b2b-uat-auth-007.md), [B2B-UAT-AUTH-008](test-cases/b2b-uat-auth-008.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** A documented, explicitly enabled demo-account setup provides working sign-in for Internal Admin, Sales Staff, Customer Admin, and Customer User against synthetic demo data. Customer roles are tied to the seeded demo company; Sales has only the documented synthetic assignment.
- **AC-2:** Demo account provisioning is an explicit operator/deployment action; API startup never silently seeds or resets accounts/data.
- **AC-3:** Demo authentication is disabled by default. It can be enabled only for a dedicated demo/dev deployment with an isolated backing store; unsafe/missing configuration fails closed. Normal production deployments and the existing disabled-login seed behavior remain unchanged.
- **AC-4:** Passwords are provided through private deployment secrets or an equivalent protected provisioning channel, hashed before persistence, and never committed, returned by API, printed to logs, or included in public documentation. The operator guide identifies account emails/roles and explains how to provision/rotate each password without exposing values.
- **AC-5:** The setup is repeatable and bounded to the owned demo records. It does not overwrite unrelated users or real data, weaken normal authentication/RBAC, or expose a public role-switch/bypass.
- **AC-6:** Tests verify each role can authenticate and reaches only its authorized screens/data, including tenant isolation and Sales assignment limits; verify missing/invalid opt-in and production configuration refuse demo provisioning; verify reruns and failures do not corrupt existing demo or unrelated data.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-195"></a>
## Issue #195: Add recoverable JSON cancellation parity

- Source: [#195](https://github.com/njbestil/b2b-portal/issues/195); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CANCEL](test-scenarios/cancel.md) ([B2B-UAT-CANCEL-001](test-cases/b2b-uat-cancel-001.md), [B2B-UAT-CANCEL-002](test-cases/b2b-uat-cancel-002.md), [B2B-UAT-CANCEL-003](test-cases/b2b-uat-cancel-003.md), [B2B-UAT-CANCEL-004](test-cases/b2b-uat-cancel-004.md), [B2B-UAT-CANCEL-005](test-cases/b2b-uat-cancel-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Support authorized Customer Admin, Customer User and currently assigned Sales Staff cancellation with the same required-reason, delivered-order, tenant and draft-ownership rules as #76.
- **AC-2:** Preserve cancellation identity, order state, required audit evidence and one-attempt ERP correlation across interruption and restart without silently discarding private order data.
- **AC-3:** Fail closed on unknown ERP outcomes and never automatically repeat a potentially accepted cancellation after Mock restart.
- **AC-4:** Verify JSON/SQL behavior, concurrent order and cancellation operations, publication failures, recovery, authorization, and existing JSON writers. Retain the documented single-process/offline-writer limitations or explicitly establish stronger guarantees.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-219"></a>
## Issue #219: B2B-096 — Connect Company Users management workspace

- Source: [#219](https://github.com/njbestil/b2b-portal/issues/219); state at retrieval: CLOSED.
- Mapped scenarios/cases: [USERS](test-scenarios/users.md) ([B2B-UAT-USERS-001](test-cases/b2b-uat-users-001.md), [B2B-UAT-USERS-002](test-cases/b2b-uat-users-002.md), [B2B-UAT-USERS-003](test-cases/b2b-uat-users-003.md), [B2B-UAT-USERS-004](test-cases/b2b-uat-users-004.md), [B2B-UAT-USERS-005](test-cases/b2b-uat-users-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Replace /users with a connected Company Users screen following UsersPage in the supplied design ZIP, using the existing React feature/CSS/native-control conventions.
- **AC-2:** A normal Customer Admin can list only current-company Customer Admin/User records with real name, email, role, status and first-login state. Provide bounded pagination and refresh. Never invent last-login values or fetch another company's directory. Add a narrow management directory read capability/API if required; preserve existing generic read projections.
- **AC-3:** Customer Admin can create Customer Users only through the existing create API, entering name, email and a temporary password. The existing must-change-on-first-login flow applies. Never return, log, persist in browser storage or retain a submitted plaintext password.
- **AC-4:** Customer Admin can explicitly confirm deactivation of an eligible same-company Customer User through the existing command and current expected status. Admin/self, foreign-company and unsupported target roles/actions cannot be altered. No unsupported reactivation/reset-access action is presented as working.
- **AC-5:** Current account/company/session/role and expiry restrictions apply to reads and writes in SQL and JSON. Unknown/failed outcomes require refresh and are not automatically resubmitted. Loading/error/empty/validation/confirmation states, keyboard use and mobile reflow are usable; role previews cannot expose real data.
- **AC-6:** Actual-provider/API/client checks cover scope, supported actions, password-flow requirements, stale authority and failures; record relevant browser/static verification and open a focused review PR.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-220"></a>
## Issue #220: B2B-097 — Implement self-profile and account security workspace

- Source: [#220](https://github.com/njbestil/b2b-portal/issues/220); state at retrieval: CLOSED.
- Mapped scenarios/cases: [USERS](test-scenarios/users.md) ([B2B-UAT-USERS-001](test-cases/b2b-uat-users-001.md), [B2B-UAT-USERS-002](test-cases/b2b-uat-users-002.md), [B2B-UAT-USERS-003](test-cases/b2b-uat-users-003.md), [B2B-UAT-USERS-004](test-cases/b2b-uat-users-004.md), [B2B-UAT-USERS-005](test-cases/b2b-uat-users-005.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Replace the Profile placeholder for supported workspace roles with a connected, self-scoped profile screen and API. Read the actual authenticated account's name, email, mobile, role/company and access state; no caller-selected user/company or fake contact data.
- **AC-2:** Permit validated display-name/mobile edits with current-version conflict handling. Keep login email, role, company/status and ERP data read-only. Persist a nullable mobile field compatibly in PostgreSQL and JSON if needed; existing accounts and unrelated writers/data remain valid.
- **AC-3:** Provide authenticated normal-account password change requiring the current password, the existing replacement-password policy and fresh credential-bound authority. Recheck after password work/lock waits, publish safely, invalidate/revoke existing sessions and require a new login. Do not weaken the separate first-login/reset flows or reveal hashes, proofs or plaintext passwords.
- **AC-4:** Enforce current account/company lifecycle, normal access, role/membership, session/credential binding and expiry inside SQL and coordinated JSON operations. A user cannot read/change another account, and stale/concurrent credentials cannot overwrite a successful rotation. Preserve safe unknown-outcome/recovery behavior and redact audits/errors.
- **AC-5:** Follow the existing feature-first React/CSS/native-control architecture and supplied layout. Include labelled fields, honest read-only/unsupplied values, keyboard/focus, mobile reflow and loading/error/validation/conflict/success/relogin states. Never store profile passwords in browser persistence or automatically replay mutations.
- **AC-6:** Run meaningful provider/API/client/password/session regressions and applicable static/build/browser checks. Document any additive migration/JSON compatibility and a Proposed ADR; open a focused review PR with evidence.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-224"></a>
## Issue #224: B2B-098 — Connect role-scoped Dashboard workspace

- Source: [#224](https://github.com/njbestil/b2b-portal/issues/224); state at retrieval: CLOSED.
- Mapped scenarios/cases: [DASH](test-scenarios/dash.md) ([B2B-UAT-DASH-001](test-cases/b2b-uat-dash-001.md), [B2B-UAT-DASH-002](test-cases/b2b-uat-dash-002.md), [B2B-UAT-DASH-003](test-cases/b2b-uat-dash-003.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Replace the authenticated foundation Dashboard with the supplied role-appropriate summary layout: real counts, recent orders, attention items and contextual navigation. Keep unauthenticated shell preview explicitly separate from live data.
- **AC-2:** Customer Admin/User see only their company; Sales sees only currently eligible primary-assigned customers; Internal Admin sees authorized portal-wide summaries. Count complete authorized sets rather than presenting the first page as a total; clearly label time/status scope. Show unavailable financial or historical data honestly instead of sample totals, trends, delivery promises or frequent-purchase claims.
- **AC-3:** Add a narrow read-only aggregate API/repository capability if existing endpoints cannot provide correct scoped counts and bounded latest/attention data. Recheck current normal account, company/assignment, credential-bound session and expiry inside actual SQL and coordinated JSON operations. Reject caller-selected role/user/company overrides and project only required public fields.
- **AC-4:** Link actual records/actions to already supported destinations (including the companion Admin Orders workspace contract). Loading, unavailable, empty, refresh, keyboard/focus and mobile states must work. Do not perform orders/approvals/reorders implicitly from dashboard navigation.
- **AC-5:** Verify meaningful actual JSON/PostgreSQL provider, HTTP and production web-client behavior, scope/revocation/expiry and page-independent totals; run relevant static/build/browser checks. Document summary semantics and any companion merge order; open a focused review PR.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-225"></a>
## Issue #225: B2B-099 — Connect Internal Admin Orders workspace

- Source: [#225](https://github.com/njbestil/b2b-portal/issues/225); state at retrieval: CLOSED.
- Mapped scenarios/cases: [ADMIN](test-scenarios/admin.md) ([B2B-UAT-ADMIN-001](test-cases/b2b-uat-admin-001.md), [B2B-UAT-ADMIN-002](test-cases/b2b-uat-admin-002.md), [B2B-UAT-ADMIN-003](test-cases/b2b-uat-admin-003.md), [B2B-UAT-ADMIN-004](test-cases/b2b-uat-admin-004.md), [B2B-UAT-ADMIN-005](test-cases/b2b-uat-admin-005.md), [B2B-UAT-ADMIN-006](test-cases/b2b-uat-admin-006.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Replace the Internal Admin /orders placeholder with a connected read-only order workspace following the supplied Orders layout and existing Admin feature conventions. Select a real company, list its persisted orders with bounded paging/filtering, and inspect the selected order.
- **AC-2:** Provide actual business/integration states, dates, creator/context, saved items/delivery and immutable submitted snapshot/financial values where recorded. Distinguish unsubmitted current draft data from submitted immutable history and show absent legacy evidence honestly. No invented order number, totals, transition timestamps or progress.
- **AC-3:** Use existing read capabilities where complete; add a narrow Internal Admin-only repository/service/API where necessary for safe detail projection. Current normal Admin lifecycle, session/credential binding and hard expiry must be checked inside SQL/JSON operations. Validate company/order selectors and return no foreign-parent, credential or unrelated private data. Other roles and preview personas cannot use this global capability.
- **AC-4:** Allow deterministic direct company/order navigation from the companion Dashboard, refresh, empty/error/loading states, keyboard selection and mobile-contained tables. Business/ERP mutations and manual retry remain in their existing protected workflows; provide only supported context links.
- **AC-5:** Run meaningful JSON/PostgreSQL provider/API/production-client and scope/current-authority tests plus applicable static/build/browser checks. Document contracts, honest legacy/snapshot behavior and merge order; open a focused review PR.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

<a id="issue-226"></a>
## Issue #226: B2B-100 — Connect Internal Admin Configuration workspace

- Source: [#226](https://github.com/njbestil/b2b-portal/issues/226); state at retrieval: CLOSED.
- Mapped scenarios/cases: [CONFIG](test-scenarios/config.md) ([B2B-UAT-CONFIG-001](test-cases/b2b-uat-config-001.md), [B2B-UAT-CONFIG-002](test-cases/b2b-uat-config-002.md)).
- Classification: Business-facing acceptance, with provider/API authority, conflict, safety and redaction clauses retained as internal QA obligations.
- **AC-1:** Replace /configuration with an Internal Admin-only connected overview using the supplied reference-card/operational messaging layout. Show the actual supported cancellation-reason policy, application business-category policy, in-app notification definitions/capabilities and current service/dependency health.
- **AC-2:** Derive values from current implementation/runtime configuration or existing repository capabilities, not the design's sample counts/statuses. Clearly distinguish read-only policies, unsupported authoring and observed health; offer functional details/context links for supported operations instead of inert Manage buttons or fake CRUD.
- **AC-3:** Add a narrow authenticated read-only configuration projection if needed. Enforce current normal Admin status, credential-bound session, membership and hard expiry inside selected SQL/JSON provider operations. Recheck after slow probes before returning. Reject user/company/config-write selectors. Never expose secrets, connection strings, local paths, key IDs, environment dumps or raw dependency errors.
- **AC-4:** Preserve existing cancellation, onboarding, notification, submission and ERP data ownership. No new reference-data editor, editable financial rules, secret rotation, status overrides or deployment management is implied by this frontend issue.
- **AC-5:** Include honest loading/unavailable/degraded/empty and refresh states, native keyboard-accessible controls, mobile reflow and preview/role guards. Test real SQL/JSON/provider/API/web-client authority and redaction plus relevant static/build/browser behavior; document the supported policy surface and open a focused review PR.
- **Current coverage evidence:** Instructions prepared. Exact-target internal QA and human execution outstanding; see [evidence](evidence.md). No criterion is accepted by this preparation.

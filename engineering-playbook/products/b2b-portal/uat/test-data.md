# B2B Portal synthetic UAT data and operator setup

Last updated: 2026-11-30. Responsible: Software Engineer supplies fixtures and private accounts; DevOps verifies the intended environment; QA verifies readiness. Target: 55b57bfb7d25fc5189734240c360db9d68f2bd1d. No account/data availability was established by this preparation. Fixture labels below are preparation requirements, not claims that records have been created.

## D-ACCOUNTS

The current revision includes explicit opt-in demo provisioning from #171. This supersedes the old chat guidance that no provisioning path exists. A normal seed still leaves logins disabled. There is no default password. Use [demo-accounts.md](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/demo-accounts.md) for the protected process; obtain passwords through the operator's approved private channel, never this suite.

| Alias | Public synthetic email / identifier | Role / company | Verified usable? |
| --- | --- | --- | --- |
| UAT-IA | internal-admin@demo.example.test / d3e00000-0000-4000-8000-000000000010 | INTERNAL_ADMIN / none | No |
| UAT-SALES | sales-staff@demo.example.test / d3e00000-0000-4000-8000-000000000011 | SALES_STAFF / Company 1 primary only | No |
| UAT-CA | customer-admin@demo.example.test / d3e00000-0000-4000-8000-000000000021 | CUSTOMER_ADMIN / Company 1 | No |
| UAT-CU | customer-user@demo.example.test / d3e00000-0000-4000-8000-000000000031 | CUSTOMER_USER / Company 1 | No |
| UAT-FOREIGN | Separate approved synthetic Company 2 account; no default enabled email | Foreign-tenant control; company ID ends 000000000002 | No; four-role provisioning does not enable it |
| UAT-SALES-B | uat.sales.b.<run>@example.test; create through approved Admin workflow | Other creator/reassignment control | No |

Company 1 is d3e00000-0000-4000-8000-000000000001, ERP reference DEMO-C001. Seeded read-port records are not complete live business fixtures. The provisioner grants the reserved Sales primary assignment to Company 1 only. Do not reuse a shared store or assume company 2 credentials exist.

## Fixture catalogue

| Dataset ID | Exact sample / required state | Setup source and verification needed |
| --- | --- | --- |
| D-RESTRICTED | New Customer User with must-change state; disabled user; short expiry test session; fresh/expired one-use recovery proofs | Users/first-login/session/reset guides. Private proof handoff; no proof in URLs or artifacts. |
| D-APPLICATIONS | Unique uat.applicant.<run>@example.test, UAT Wholesale <run>, UAT Dock 1, Dubai; separate pending approve/reject/concurrency records | Public /apply with the actual labelled fields, plus Admin review. Do not invent a business category field. |
| D-COMPANY | Company 1 and Company 2, active; editable contact originals recorded privately where needed | Company profile and tenant guides. UAT Contact / UAT Trading for reversible synthetic edits. |
| D-ADDRESSES | UAT Dock A / UAT Warehouse 1, Dubai; UAT Dock B / UAT Warehouse 2, Dubai; inactive and no-active-address controls | Create through supported own-company address operations; record real IDs/defaults. |
| D-NEW-USER | uat.buyer.<run>@example.test; UAT Buyer; private temporary password | Customer Admin /users. Record only identity/state, never password. |
| D-CATALOG | Current Mock source with eligible/ineligible products, customer/default prices, known unknown/zero/positive stock, fractional MOQ/UOM, missing pack metadata | catalogue sync + Mock guide. The original read seed uses DEMO-P001–003; live Mock references/IDs must be recorded after actual sync, not assumed identical. |
| D-DRAFT | Fresh own draft, colleague/foreign draft controls, eligible products and active delivery | Actual customer draft workflow; never treat the seeded summary as a complete editable/submittable draft. |
| D-SUBMISSION | Fully configured minimum amount/currency approved for this synthetic run; adequate stock; exact prices; known-invalid variants | submission-validation-api and commercial-terms guides. Owner/Engineer records chosen minimum; this preparation chooses no business policy. |
| D-HISTORY | Snapshot-bearing submitted order, legacy summary without snapshot, >20 records for paging and known UTC date/status boundaries | Create through actual workflows or approved isolated test fixtures; record IDs, expected counts and source state. |
| D-ERP-SCENARIOS | Normal, timeout, 503, permanent validation/credit/stock rejection, bounded retries and fulfillment progression | Documented owned Mock test harness/operator scenario setup; no invented public scenario switch. |
| D-SALES / D-CONFIRMATION | Assigned Company 1; Sales A-owned draft; Sales B control; active designated customer; separate pending/confirmed/rejected cases | Sales workspace/confirmation runbooks. JSON supports review/rejection; full submission needs PostgreSQL. |
| D-CANCELLATION | Eligible order with provider-appropriate retained ERP correlation, delivered/foreign controls and restart/unknown-result cases | cancellation-api + json-cancellation-recovery. Preserve journal/claim and one-attempt correlation. |
| D-INVOICES | Own and foreign invoice metadata linked to recorded orders; valid opaque Mock document reference | invoices-api + invoice document guide. Explicit sync/fixture preparation, never automatic paid/PDF assumptions. |
| D-ADMIN | Active/suspended companies, two Sales accounts, current assignments, transaction states, >20 orders | Supported Admin workflows, dedicated provider fixture, full expected counts recorded. |
| D-NOTIFICATIONS | Supported recipient/event matrix, >one page read/unread messages, revoked target, restart controls | business-notifications + notification-center. Record actual event/delivery identities without private payload. |
| D-AUDIT | Controlled actor/action/target/time window for security/account/order/assignment/cancellation/retry | audit-event-integration + audit-viewer. Do not assert one universal event for unsupported actions. |
| D-DASHBOARD | Recorded complete per-role counts including drafts/statuses/assignments and >one page; known latest/attention IDs | dashboard.md semantics; all recorded dates, not first page totals. |
| D-CONFIGURATION | Current reason bound, uncollected category policy, ten built-in messages and known provider state | portal-configuration.md; read-only inspection, no shadow settings store. |
| D-E2E | Linked current catalogue → fresh draft → submission → fulfillment/invoice; independent Sales/JSON rejection journeys | critical-end-to-end.md and component cases; fixture APIs are not human results. |
| D-UI | Desktop, 320px and 390px; keyboard; populated, empty, unavailable and validation screens | Supplied design ZIP at D:/Developer/Design UIUX/Figma/B2B Food Ordering Portal.zip plus #102 feature evidence. Design fidelity is not reverified here. |
| D-ENVIRONMENT | Exact pinned build, recorded actual web/API/Mock URLs, provider, private session config and owned persistence | local-development.md and render-release-preflight.md. No hosted target selected/verified. |

## Operator setup sequence

1. Use a dedicated clean checkout at 55b57bfb7d25fc5189734240c360db9d68f2bd1d; the current chat worktree is older and was intentionally left in place. Read [local development](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/local-development.md) and [demo accounts](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/demo-accounts.md) at the pinned revision before using its commands. Node 24 LTS/npm 11 are required.
2. Install/build using npm ci and npm run build. Preserve any existing private .env; do not overwrite it. Choose an owned fresh b2b_demo_<unique_suffix> target. Stop API and every writer for seed/provisioning; never bootstrap automatically on startup.
3. Explicitly seed a dedicated disposable JSON target, or explicitly authorize migration/seed of a dedicated native-loopback PostgreSQL target. Docker Compose supports empty migrated SQL infrastructure; the seed's server-loopback guard may refuse bridge-connected Compose. Do not bypass that guard.
4. Configure private AUTH_JWT_* settings. Explicit demo opt-in requires NODE_ENV=development, DEMO_ACCOUNTS_ENABLED=true, DEMO_DEPLOYMENT=dedicated-demo and DEMO_ACCOUNTS_TARGET exactly matching the marked target. Privately supply distinct generated password variables to the operator command only; remove those variables afterward. Runtime consumes the opt-in/signing settings, not plaintext password variables.
5. Provision with the documented demo:accounts command for the selected provider, --offline and exact confirmation. JSON additionally needs the canonical --directory. A normal seed/reset restores disabled login profiles. Create additional foreign/temporary/second-Sales controls only through approved scoped setup; do not directly inject credentials or ownership markers.
6. Configure the intended JSON_DATA_DIR or private DATABASE_URL, ERP_BASE_URL and explicit submission minimum/currency where relevant. Start API, Mock ERP and Web in separate terminals using documented commands. Local intended ports are 3000, 3001 and 5173; use strict Web port and the server-only API proxy target. Record actual URLs, provider and SHA.
7. Verify all four real logins and applicable fixture states; health alone does not prove accounts or business data. Run applicable internal QA on the exact build and provider, record command/outcome/date/limits, then QA may mark the verified subset Ready for UAT. No readiness from old PR or Issue state alone.
8. Hosted setup follows separately approved Render selection, HTTPS routing and persistence/recovery review. This preparation performs no deployment, live secret changes or shared-store migration.

## Cleanup

Preserve owner observations, run records and sanitized evidence before changing fixtures. Prefer supported reversible contact/status/assignment changes; retain business/audit history. Keep passwords/proofs out of screenshots. Reset only an explicitly disposable owned marked target with every writer stopped and a separate deliberate operator action; do not reset to hide a defect. Never blindly remove locks/backups, drop unknown data, run down --volumes, or clean a shared/production database. Future build/data/config changes must invalidate affected human runs for retesting without erasing history.

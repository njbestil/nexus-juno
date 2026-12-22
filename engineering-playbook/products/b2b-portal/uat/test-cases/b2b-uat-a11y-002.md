# B2B-UAT-A11Y-002 — Responsive forms and contained business tables

- **Test Case ID:** B2B-UAT-A11Y-002
- **GitHub Issue Reference:** [#18](https://github.com/njbestil/b2b-portal/issues/18), [#35](https://github.com/njbestil/b2b-portal/issues/35), [#49](https://github.com/njbestil/b2b-portal/issues/49), [#53](https://github.com/njbestil/b2b-portal/issues/53), [#60](https://github.com/njbestil/b2b-portal/issues/60), [#75](https://github.com/njbestil/b2b-portal/issues/75), [#81](https://github.com/njbestil/b2b-portal/issues/81), [#88](https://github.com/njbestil/b2b-portal/issues/88), [#102](https://github.com/njbestil/b2b-portal/issues/102)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-18). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Desktop, mobile and keyboard business usability
- **User Role:** All roles
- **Test Scenario:** [A11Y](../test-scenarios/a11y.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** JSON + PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: Representative populated and empty/error screens; desktop plus 320px/390px viewport.
- **Required Test Data:** [D-UI](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In QA
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; [PR #233](https://github.com/njbestil/b2b-portal/pull/233) at bfca5fe820bd24b4b4c636450732ac1b931e2331; [PR #230](https://github.com/njbestil/b2b-portal/pull/230) at cc62c237e53e7d0b6123fe19858855a9cbf9311e; [PR #223](https://github.com/njbestil/b2b-portal/pull/223) at d4e91f0ba87316761687e16f849de0e9dc08057d; [PR #222](https://github.com/njbestil/b2b-portal/pull/222) at d7a507f7b7f5eb0347694c06b552b8f9b090337a; [PR #221](https://github.com/njbestil/b2b-portal/pull/221) at 591353a3d23546095895c31d7521119d451010e3; [PR #218](https://github.com/njbestil/b2b-portal/pull/218) at 0a59843f00ae58b0ae3e9e64c389587087de692e; [PR #217](https://github.com/njbestil/b2b-portal/pull/217) at e375182ea9784b74a90e62080c9531c86b48698c; [PR #215](https://github.com/njbestil/b2b-portal/pull/215) at f36b48a203da5485d2967c6a1fe369c958781ef0.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | Inspect key public, Products, drafts/history, invoices, Company, Users, Profile, Sales and Admin screens at each viewport. | Text/actions remain usable; tables scroll within their own region rather than overflowing the whole page. |
| 2 | Check validation/status feedback and compare intended layout with the supplied ZIP design. | Errors/results are perceivable and focusable where appropriate; no unsupported business sample data is shown. |
| 3 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

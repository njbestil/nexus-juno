# B2B-UAT-E2E-001 — Customer catalogue to delivered order and invoice

- **Test Case ID:** B2B-UAT-E2E-001
- **GitHub Issue Reference:** [#101](https://github.com/njbestil/b2b-portal/issues/101)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-101). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Complete critical business journeys
- **User Role:** Customer Admin / User + operator
- **Test Scenario:** [E2E](../test-scenarios/e2e.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: All component cases and complete submission/fulfillment/invoice fixtures are available.
- **Required Test Data:** [D-E2E](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In QA
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; [PR #223](https://github.com/njbestil/b2b-portal/pull/223) at d4e91f0ba87316761687e16f849de0e9dc08057d.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | Sign in, browse eligible pricing, create/edit a draft, select delivery and review fresh terms. | The same customer/company/draft context is preserved with valid current quantities and terms. |
| 2 | Submit, inspect history, advance only the owned Mock fulfillment scenario and synchronize invoice evidence. | One retained submitted order reaches the actual mapped delivered state. |
| 3 | Open/download the authorized synthetic invoice, then sign out. | The invoice correlates to the order; the session is revoked and no foreign data appears. |
| 4 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

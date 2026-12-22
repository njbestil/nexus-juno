# B2B-UAT-HISTORY-003 — Reorder uses current commercial rules

- **Test Case ID:** B2B-UAT-HISTORY-003
- **GitHub Issue Reference:** [#58](https://github.com/njbestil/b2b-portal/issues/58), [#59](https://github.com/njbestil/b2b-portal/issues/59), [#60](https://github.com/njbestil/b2b-portal/issues/60)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-58). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Company order history, timeline and reorder
- **User Role:** Customer User
- **Test Scenario:** [HISTORY](../test-scenarios/history.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** JSON + PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: Snapshot-bearing source; current price/eligibility/stock differs from submitted values.
- **Required Test Data:** [D-HISTORY](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In QA
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; [PR #206](https://github.com/njbestil/b2b-portal/pull/206) at 3b31b2a08e75a376b00306b1dca3b98966405121; [PR #196](https://github.com/njbestil/b2b-portal/pull/196) at 4d519b891153ddcf80251f76d4f5dd1cfa1144f5; [PR #194](https://github.com/njbestil/b2b-portal/pull/194) at 5e9b952c5764aa70c530927b9a2b1be8a789705c; [PR #189](https://github.com/njbestil/b2b-portal/pull/189) at 36af61a7e11e08ab41e32b8b8a32e1670c155c03.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | Explicitly reorder the previous order. | A new owned draft has new identities, copied quantities/product IDs and current validation issues/prices. |
| 2 | Inspect delivery, acknowledgement and the source order. | New draft requires delivery/fresh acknowledgement; original history remains unchanged. |
| 3 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

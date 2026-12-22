# B2B-UAT-AUDIT-002 — Filter audit and deny other roles

- **Test Case ID:** B2B-UAT-AUDIT-002
- **GitHub Issue Reference:** [#89](https://github.com/njbestil/b2b-portal/issues/89), [#90](https://github.com/njbestil/b2b-portal/issues/90), [#94](https://github.com/njbestil/b2b-portal/issues/94)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-89). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Business audit and protected inspection
- **User Role:** Internal Admin + Customer/Sales
- **Test Scenario:** [AUDIT](../test-scenarios/audit.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** JSON + PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: Enough audit records for defined filters/paging; known search window.
- **Required Test Data:** [D-AUDIT](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In QA
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; [PR #214](https://github.com/njbestil/b2b-portal/pull/214) at 162714b78a98c814ea6707431aa7fafaf0914913; [PR #211](https://github.com/njbestil/b2b-portal/pull/211) at 91a718cafa86114717c7cc1c261ec89269cbb5f8.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | Open Audit Logs and combine the currently supported field/date filters; inspect an event. | Filtered results and detail show recorded evidence rather than inferred actions. |
| 2 | Attempt the viewer/API as Customer or Sales. | Non-Admin access is denied and no audit editing/export capability is invented. |
| 3 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

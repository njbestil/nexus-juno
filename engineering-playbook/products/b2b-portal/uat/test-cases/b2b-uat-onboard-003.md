# B2B-UAT-ONBOARD-003 — Approve a pending application

- **Test Case ID:** B2B-UAT-ONBOARD-003
- **GitHub Issue Reference:** [#36](https://github.com/njbestil/b2b-portal/issues/36), [#37](https://github.com/njbestil/b2b-portal/issues/37), [#38](https://github.com/njbestil/b2b-portal/issues/38), [#92](https://github.com/njbestil/b2b-portal/issues/92)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-36). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Public application and Admin decisions
- **User Role:** Internal Admin
- **Test Scenario:** [ONBOARD](../test-scenarios/onboard.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** JSON + PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: A genuine pending application from ONBOARD-001 is available.
- **Required Test Data:** [D-APPLICATIONS](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In QA
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; [PR #216](https://github.com/njbestil/b2b-portal/pull/216) at 7bfb7fe16e5353a2b35a9e70eb91e91d187bd55d; [PR #179](https://github.com/njbestil/b2b-portal/pull/179) at f702ae4de9ab5dc13604a3aed19bce02bdc356dc.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | Open Customer Applications, inspect the submitted business/admin details and explicitly approve. | Canonical approved state appears; private password/hash material is absent. |
| 2 | Have the newly approved Admin sign in using its privately retained credential. | The appropriate first-login requirement applies before normal company access. |
| 3 | Inspect the related audit/notification processing state. | Recorded processing is shown honestly; pending delivery is not called complete. |
| 4 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

# B2B-UAT-SUBMIT-005 — Duplicate submission and unknown result

- **Test Case ID:** B2B-UAT-SUBMIT-005
- **GitHub Issue Reference:** [#54](https://github.com/njbestil/b2b-portal/issues/54), [#55](https://github.com/njbestil/b2b-portal/issues/55), [#56](https://github.com/njbestil/b2b-portal/issues/56), [#57](https://github.com/njbestil/b2b-portal/issues/57), [#61](https://github.com/njbestil/b2b-portal/issues/61), [#62](https://github.com/njbestil/b2b-portal/issues/62), [#63](https://github.com/njbestil/b2b-portal/issues/63)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-54). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Commercial review, validation and submission
- **User Role:** Customer User + QA operator
- **Test Scenario:** [SUBMIT](../test-scenarios/submit.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: Owned valid draft; QA uses same-key replay through the production client/HTTP harness without exposing proofs.
- **Required Test Data:** [D-SUBMISSION](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In QA
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; [PR #193](https://github.com/njbestil/b2b-portal/pull/193) at b854ab0817f7d959497413a1a5bb17c094bfd739; [PR #190](https://github.com/njbestil/b2b-portal/pull/190) at d60f58b3240ec6e0ef8ac9f78a432e95b6ed18f3; [PR #188](https://github.com/njbestil/b2b-portal/pull/188) at b0b3085e3111efcc643a1c89946feaba9d946487; [PR #186](https://github.com/njbestil/b2b-portal/pull/186) at 8b6c41725d246702673650524fc97b01c3a12695; [PR #182](https://github.com/njbestil/b2b-portal/pull/182) at be984917d51b422a690e8bdd03b98471d8197c57; [PR #181](https://github.com/njbestil/b2b-portal/pull/181) at 3f1c679b6e7888969fa65780e368a188d32b4ab2; [PR #180](https://github.com/njbestil/b2b-portal/pull/180) at dcd4dce9c138705f325615a9001e1012b6e7023a.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | Submit once, then replay the same command key while inspecting history and operator evidence. | Only one portal order and one initial ERP submission exist; replay returns the retained identity. |
| 2 | Simulate a lost response and inspect history before any new explicit action. | No automatic unsafe resubmission or fabricated success is shown. |
| 3 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

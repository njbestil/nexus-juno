# B2B-UAT-SALES-005 — Customer confirms or rejects; Sales cannot approve

- **Test Case ID:** B2B-UAT-SALES-005
- **GitHub Issue Reference:** [#34](https://github.com/njbestil/b2b-portal/issues/34), [#68](https://github.com/njbestil/b2b-portal/issues/68), [#69](https://github.com/njbestil/b2b-portal/issues/69), [#70](https://github.com/njbestil/b2b-portal/issues/70), [#71](https://github.com/njbestil/b2b-portal/issues/71), [#72](https://github.com/njbestil/b2b-portal/issues/72), [#73](https://github.com/njbestil/b2b-portal/issues/73), [#74](https://github.com/njbestil/b2b-portal/issues/74), [#75](https://github.com/njbestil/b2b-portal/issues/75), [#99](https://github.com/njbestil/b2b-portal/issues/99)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-34). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Assigned customers and assisted ordering
- **User Role:** Designated Customer User / Customer Admin + Sales
- **Test Scenario:** [SALES](../test-scenarios/sales.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** JSON + PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: Separate pending drafts for positive and rejection branches.
- **Required Test Data:** [D-SALES / D-CONFIRMATION](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In QA
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; [PR #218](https://github.com/njbestil/b2b-portal/pull/218) at 0a59843f00ae58b0ae3e9e64c389587087de692e; [PR #215](https://github.com/njbestil/b2b-portal/pull/215) at f36b48a203da5485d2967c6a1fe369c958781ef0; [PR #212](https://github.com/njbestil/b2b-portal/pull/212) at 78f1750b96c7f4f6ee1a03a817678b49e9b30a9b; [PR #210](https://github.com/njbestil/b2b-portal/pull/210) at b038c557c3fbbfb2d92413fcff47bdbdb1762edd; [PR #209](https://github.com/njbestil/b2b-portal/pull/209) at 40759182bc3c7d64507e858329b20a1df152945a; [PR #208](https://github.com/njbestil/b2b-portal/pull/208) at 9d5d83cd8e4b38bdeed438e2704f1167e798e79f; [PR #205](https://github.com/njbestil/b2b-portal/pull/205) at f948dc0e0c3e195e441828de0c61493abfe6cc73; [PR #204](https://github.com/njbestil/b2b-portal/pull/204) at d5239cc9765e97e531056b42739538e39c93c76a.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | As the permitted customer, inspect saved items and explicitly confirm the first request. | The real customer decision is retained; Sales cannot supply that approval. |
| 2 | Try blank rejection on the second request, then enter UAT quantity needs revision and reject. | A reason is required and the retained rejection is visible to Sales. |
| 3 | Attempt a foreign/undesignated decision with QA assistance. | The current contact/Admin and tenant policy is enforced. |
| 4 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

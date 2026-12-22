# B2B-UAT-ADMIN-005 — Global read-only order inspection

- **Test Case ID:** B2B-UAT-ADMIN-005
- **GitHub Issue Reference:** [#42](https://github.com/njbestil/b2b-portal/issues/42), [#82](https://github.com/njbestil/b2b-portal/issues/82), [#83](https://github.com/njbestil/b2b-portal/issues/83), [#84](https://github.com/njbestil/b2b-portal/issues/84), [#85](https://github.com/njbestil/b2b-portal/issues/85), [#86](https://github.com/njbestil/b2b-portal/issues/86), [#87](https://github.com/njbestil/b2b-portal/issues/87), [#88](https://github.com/njbestil/b2b-portal/issues/88), [#225](https://github.com/njbestil/b2b-portal/issues/225)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-42). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Customer, staff, assignment and order operations
- **User Role:** Internal Admin
- **Test Scenario:** [ADMIN](../test-scenarios/admin.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** JSON + PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: Two companies, >20 matching orders and both snapshot-bearing and legacy/draft records.
- **Required Test Data:** [D-ADMIN](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In QA
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; [PR #228](https://github.com/njbestil/b2b-portal/pull/228) at 46acbbf5cf6fe7d5102b8eeaff5f4118ad5f6ba2; [PR #210](https://github.com/njbestil/b2b-portal/pull/210) at b038c557c3fbbfb2d92413fcff47bdbdb1762edd; [PR #209](https://github.com/njbestil/b2b-portal/pull/209) at 40759182bc3c7d64507e858329b20a1df152945a; [PR #208](https://github.com/njbestil/b2b-portal/pull/208) at 9d5d83cd8e4b38bdeed438e2704f1167e798e79f; [PR #199](https://github.com/njbestil/b2b-portal/pull/199) at 8a5ea3bc20ab338c67b4028f8f765a91203d12cf; [PR #196](https://github.com/njbestil/b2b-portal/pull/196) at 4d519b891153ddcf80251f76d4f5dd1cfa1144f5; [PR #188](https://github.com/njbestil/b2b-portal/pull/188) at b0b3085e3111efcc643a1c89946feaba9d946487; [PR #187](https://github.com/njbestil/b2b-portal/pull/187) at 53cf8516e0e78c1b6abe6be3978e90e9b512df64.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | Open /orders, select a company and filter/page its orders; inspect a submitted and draft/legacy record. | Counts and selected detail are company scoped; saved snapshots/current draft/missing legacy evidence are distinguished. |
| 2 | Change company and try a foreign-parent order URL. | Selection resets; an order cannot be disclosed under the wrong company. |
| 3 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

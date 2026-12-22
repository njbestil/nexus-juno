# B2B-UAT-OPS-004 — Hosted JSON persistence and supported workflows

- **Test Case ID:** B2B-UAT-OPS-004
- **GitHub Issue Reference:** [#15](https://github.com/njbestil/b2b-portal/issues/15), [#17](https://github.com/njbestil/b2b-portal/issues/17), [#20](https://github.com/njbestil/b2b-portal/issues/20), [#21](https://github.com/njbestil/b2b-portal/issues/21), [#22](https://github.com/njbestil/b2b-portal/issues/22), [#23](https://github.com/njbestil/b2b-portal/issues/23), [#24](https://github.com/njbestil/b2b-portal/issues/24), [#25](https://github.com/njbestil/b2b-portal/issues/25), [#43](https://github.com/njbestil/b2b-portal/issues/43), [#45](https://github.com/njbestil/b2b-portal/issues/45), [#103](https://github.com/njbestil/b2b-portal/issues/103), [#104](https://github.com/njbestil/b2b-portal/issues/104), [#105](https://github.com/njbestil/b2b-portal/issues/105), [#106](https://github.com/njbestil/b2b-portal/issues/106)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-15). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Repeatable setup and hosted acceptance boundaries
- **User Role:** Deployment owner + Customer/Sales
- **Test Scenario:** [OPS](../test-scenarios/ops.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** Hosted JSON; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: Separately approved single-instance hosted JSON target and declared persistence/recovery behavior.
- **Required Test Data:** [D-ENVIRONMENT](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In Development
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; [PR #232](https://github.com/njbestil/b2b-portal/pull/232) at 420314ce12dd06838e9e52ca0746144f4b0e4c04; [PR #231](https://github.com/njbestil/b2b-portal/pull/231) at ec59755cfeab65114e499b0f99985b5148734d4f; [PR #178](https://github.com/njbestil/b2b-portal/pull/178) at f0be6de06465fc5bbdfea7746640e351a2bb06f5.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); also B-HOSTED. Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | Record storage.provider=json; sign in, browse, save/reopen a draft and run supported assisted review. | Supported JSON flows work with the same tenant/assignment limits; full ERP submission remains unavailable. |
| 2 | After an approved restart, inspect the saved draft and declared recovery behavior. | Observed persistence matches the approved plan; no data reset is used to fabricate success. |
| 3 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

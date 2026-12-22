# B2B-UAT-CANCEL-005 — Lost result and JSON restart recovery

- **Test Case ID:** B2B-UAT-CANCEL-005
- **GitHub Issue Reference:** [#76](https://github.com/njbestil/b2b-portal/issues/76), [#77](https://github.com/njbestil/b2b-portal/issues/77), [#78](https://github.com/njbestil/b2b-portal/issues/78), [#99](https://github.com/njbestil/b2b-portal/issues/99), [#195](https://github.com/njbestil/b2b-portal/issues/195)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-76). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Cancellation decisions and recoverable uncertainty
- **User Role:** Customer User + operator
- **Test Scenario:** [CANCEL](../test-scenarios/cancel.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** JSON + PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: Owned fixture; operator controls interruption/restart and retained ledger, never shared services.
- **Required Test Data:** [D-CANCELLATION](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In QA
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; [PR #218](https://github.com/njbestil/b2b-portal/pull/218) at 0a59843f00ae58b0ae3e9e64c389587087de692e; [PR #213](https://github.com/njbestil/b2b-portal/pull/213) at 83dfab421c36d642134e3421c5002764f0443611; [PR #201](https://github.com/njbestil/b2b-portal/pull/201) at 0d41a5756298d50a2ba7464d8fbb9fcdb868e02a; [PR #198](https://github.com/njbestil/b2b-portal/pull/198) at 21146f51453f2ab245c31a490b032185d65c01e3; [PR #196](https://github.com/njbestil/b2b-portal/pull/196) at 4d519b891153ddcf80251f76d4f5dd1cfa1144f5; [PR #194](https://github.com/njbestil/b2b-portal/pull/194) at 5e9b952c5764aa70c530927b9a2b1be8a789705c.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | Interrupt a cancellation response and restart the owned process if required; check status before another request. | Saved identity/order/audit/correlation survive supported recovery; no blind replay. |
| 2 | For an unknown ERP outcome, inspect operator reconciliation evidence. | The workflow fails closed; it does not automatically reclaim/resend a potentially accepted cancellation. |
| 3 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

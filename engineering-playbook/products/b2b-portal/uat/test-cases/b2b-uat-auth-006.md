# B2B-UAT-AUTH-006 — One-use password recovery

- **Test Case ID:** B2B-UAT-AUTH-006
- **GitHub Issue Reference:** [#27](https://github.com/njbestil/b2b-portal/issues/27), [#28](https://github.com/njbestil/b2b-portal/issues/28), [#29](https://github.com/njbestil/b2b-portal/issues/29), [#30](https://github.com/njbestil/b2b-portal/issues/30), [#31](https://github.com/njbestil/b2b-portal/issues/31), [#32](https://github.com/njbestil/b2b-portal/issues/32), [#35](https://github.com/njbestil/b2b-portal/issues/35), [#171](https://github.com/njbestil/b2b-portal/issues/171)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-27). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Sign-in, session lifecycle and recovery
- **User Role:** Synthetic Customer User + protected operator
- **Test Scenario:** [AUTH](../test-scenarios/auth.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** JSON + PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: Approved local/demo operator workflow and identity verification are available.
- **Required Test Data:** [D-ACCOUNTS / D-RESTRICTED](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
- **Development Status:** In QA
- **UAT Readiness Status:** Blocked
- **UAT Result:** Not Tested
- **Actual Result:** Not executed by Project Owner
- **Latest human run:** None
- **Internal QA evidence:** [Evidence register](../evidence.md#internal-qa). Current pinned source/runbooks were inspected on 2026-11-30; relevant existing tests and author-reported PR checks are supporting evidence only. No behavioral test or browser run was executed in this preparation. No verified complete QA result for this exact target/environment; see the test-path mapping in evidence.md.
- **Readiness gate evidence:** Implementation: pinned source inspected, evidence map linked. QA: exact-target/provider pass outstanding. Cases: revision 1 documented and structurally checked. Accounts/data: not verified or provisioned by this preparation. Environment: loopback checks did not establish availability or build identity. Hosted cases also require an approved target/deployment.
- **Remarks or Defect Reference:** B-ENV, B-QA and B-DATA in [progress](../progress.md); Responsible: Engineer/DevOps confirm build, private accounts, fixture and environment; QA verifies relevant current checks and releases this case. No defect Issue has been opened by preparation.
- **Last Updated Date:** 2026-11-30 (Asia/Dubai)

## Step-by-Step Testing Instructions

| Step | Action | Expected Result |
| --- | --- | --- |
| 0 | Verify and record exact target SHA, provider, URL, fixture IDs and case revision; satisfy the case preconditions. | All readiness gates are evidenced. If any is absent, record a blocker without assigning a human pass/fail. |
| 1 | Submit recovery for a known and an unknown synthetic email. | Both receive a generic receipt; no account enumeration or email-delivery claim. |
| 2 | After private operator verification, enter a current proof directly into the reset form and choose a private replacement. | One valid redemption succeeds and requires fresh login; proof/password fields clear. |
| 3 | Attempt to reuse that proof, then separately try an expired proof. | Both fail; no password or proof appears in URLs or screenshots. |
| 4 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

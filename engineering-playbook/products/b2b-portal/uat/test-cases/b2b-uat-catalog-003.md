# B2B-UAT-CATALOG-003 — Empty results, literal search and unavailable data

- **Test Case ID:** B2B-UAT-CATALOG-003
- **GitHub Issue Reference:** [#44](https://github.com/njbestil/b2b-portal/issues/44), [#46](https://github.com/njbestil/b2b-portal/issues/46), [#47](https://github.com/njbestil/b2b-portal/issues/47), [#48](https://github.com/njbestil/b2b-portal/issues/48), [#49](https://github.com/njbestil/b2b-portal/issues/49), [#50](https://github.com/njbestil/b2b-portal/issues/50), [#144](https://github.com/njbestil/b2b-portal/issues/144)
- **Business requirement / acceptance criterion:** Exact acceptance bullets are preserved in [requirements coverage](../requirements-coverage.md#issue-44). This case implements the observable checkpoints below within that mapped criterion set; technical assurance clauses remain internal QA obligations.
- **Feature or Module:** Account catalogue and commercial facts
- **User Role:** Customer User
- **Test Scenario:** [CATALOG](../test-scenarios/catalog.md)
- **Mandatory:** Yes — baseline acceptance scope from the linked Issues; this does not authorize new implementation or deployment.
- **Case revision:** 1
- **Implementation revision:** 55b57bfb7d25fc5189734240c360db9d68f2bd1d
- **Provider / environment:** JSON + PostgreSQL; intended isolated synthetic local UAT unless explicitly hosted. Actual environment/build/provider not yet verified.
- **Preconditions:** Common readiness gates in [README](../README.md#readiness-gates), plus: Known wildcard-like SKU text; Engineer can isolate API unavailability.
- **Required Test Data:** [D-CATALOG](../test-data.md); exact owned fixture IDs and expected initial state must be recorded before execution. Unavailable data is a blocker, never an inferred success.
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
| 1 | Search for UAT-NO-MATCH and then literal wildcard-like text. | Empty/literal results are honest; no unrelated catalogue matches are invented. |
| 2 | Temporarily make the fixture API unavailable, then use explicit retry after recovery. | A useful error appears; recovery reloads actual data without fixture success. |
| 3 | Record actual observations per checkpoint in test-results.md and retain non-sensitive evidence. | Only the Project Owner supplies Passed or Failed. Untested or blocked execution remains Not Tested. |

## Setup, cleanup and retesting

Use only the recorded disposable dataset. Restore any account/assignment/contact configuration deliberately changed by this case through supported commands; preserve retained order/audit and human results. No bulk reset, production action, direct credential edit or new integration policy is authorized. See [test data](../test-data.md#cleanup).

## Change and retest history

- 2026-11-30: revision 1 initialized from verified Issue criteria and pinned source. No existing human run; no historical result invalidated. Future relevant implementation/configuration changes require reevaluation and append-only invalidation/retest records.

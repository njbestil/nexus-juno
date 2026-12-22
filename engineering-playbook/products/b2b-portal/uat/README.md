# B2B Portal UAT

Open **[UAT-Test-Suite.xlsx](UAT-Test-Suite.xlsx)** for the live manual testing suite.

The workbook contains Instructions, Scenarios, Test Cases, Test Data, Execution History, Defects and Progress. It preserves all 90 existing cases, 20 scenarios, 106 linked Issue coverage records and 368 testing checkpoints. Use the Instructions tab first, then review Progress and filter Test Cases for Ready for UAT.

Current baseline: source revision 55b57bfb7d25fc5189734240c360db9d68f2bd1d, dated 30 November 2026. All cases remain Blocked / Not Tested. No human runs or business approval were recorded in the source; conversion does not change readiness or perform product QA.

The Project Owner performs manual tests and supplies actual results. Record original runs in Execution History; QA maintains cases, evidence and current projections. Progress formulas count current eligible human results and exclude invalidated, stale or incomplete provider coverage. Final business acceptance still requires explicit owner approval.

## Historical Markdown sources

The other Markdown files and test-cases/ and test-scenarios/ directories are retained historical migration sources, including [the previous overview](legacy-overview.md). They are not a second live testing record. Preserve them as evidence; make future UAT updates in the workbook.

Shared rules: [UAT standards](../../../standards/uat-standards.md), [workflow](../../../protocols/uat-workflow.md) and [workbook specification](../../../templates/uat/workbook-spec.md).
# UAT workbook specification

Generate a real macro-free **UAT-Test-Suite.xlsx** in `products/<project>/uat/` relative to the Engineering Playbook. These shared Markdown instructions are not product test documents.

## Seven required visible worksheets

| Tab | Required content |
| --- | --- |
| Instructions | Product/repository, QA owner, scope baseline, revision/provider/environment and availability, manual testing steps, legend, setup/cleanup, status definitions, human authority and explicit final approval record |
| Scenarios | Stable Scenario ID, business workflow/goal, roles, approved requirement/Issue criteria and links, dependencies, positive/negative/edge paths, related case IDs and last updated |
| Test Cases | One master record per case, with every field in the UAT standard; mandatory/active scope, revision, build/provider/environment, QA/readiness evidence and latest human run reference. Include readable numbered steps and expected results, not links to Markdown files |
| Test Data | Dataset ID, synthetic accounts/roles/tenant/state, sample inputs/baseline, provisioning/setup/cleanup, safe sources and verified availability. No passwords, tokens or credential-bearing URLs |
| Execution History | Append-only human run records: Run ID, case ID/revision, tester/date/timezone, build/provider/environment, step actuals, observations, result, defect/evidence/source attribution. Preserve corrections, invalidations and retests linked to prior runs |
| Defects | GitHub defect reference, related case/run IDs, observation/impact, blocking status, responsible role, resolution and retest evidence. A UAT cross-reference, not a replacement backlog |
| Progress | Formula-driven active/mandatory totals, readiness, current passes/failures, blocked/retesting counts, readiness/execution/acceptance percentages, scope/build/provider, last updated, blockers and final human approval state |

Use these tab names and order. Keep stable IDs, Excel tables with filters, frozen headers/identifying columns, readable fonts/widths/heights and wrapped long steps. Make Instructions the entry point.

## Inputs and calculations

- Add dropdowns for Development Status, UAT Readiness Status and UAT Result using the exact standard values. Clearly distinguish editable human fields from calculated cells.
- Use conditional formatting for Ready for UAT, Blocked, Requires Retesting, Passed and Failed; retain text.
- Calculate Progress from active case records and latest current attributed human runs. Count each case once, never each step/run. Do not count stale passes after a revision/build change or unresolved invalidation. Preserve historical result text and explicit current-result eligibility/run references.
- Use formulas for totals/percentages, with N/A for zero denominators. Tables/formulas/validation must support extensions; test an added record or document the exact extension procedure.
- Default unexecuted cases to Not Tested and actuals to Not executed by Project Owner. No fabricated example passes or automatic final approval.
- Store dates/numbers as typed values. Keep usable Issue/evidence links and relationships inside the workbook.
- Read and preserve owner-entered results, observations, run history and corrections before updating definitions. Never regenerate over human inputs.

## Creation, conversion and verification

Use the Spreadsheets skill and bundled authoring tools. Populate real approved product scope. Recalculate, inspect formulas/values, render every sheet, and verify readable long content, dropdowns, filters, panes, unique IDs and scenario/data/case/run relationships. Compare totals with independently read source records. Test input changes, invalidated results and zero-denominator handling in a disposable/restored copy. Export and verify a valid .xlsx.

Conversion must preserve every legacy case/scenario/data record, all three statuses, criteria, steps/expected results, source evidence, remarks, dates, human observations, runs, invalidations and approvals. Reconcile source/destination counts and IDs. Do not delete legacy documents/history to change format. On successful conversion, point the product profile/entry README to the workbook, label retained Markdown as a historical source, and use only the workbook for future live updates.

Updating shared instructions creates no product workbook. Run `Prepare UAT for <project>` or an explicitly requested conversion to generate/migrate the named suite.

# Standard — User Acceptance Testing

## Mandatory deliverable and location

Every current and future Nexus Juno product must have a continuously maintained UAT Test Suite, prepared before or alongside development from approved business requirements and GitHub Issue acceptance criteria. Keep it available for incremental manual testing throughout development. Assess impact per issue and apply the [workbook synchronization rules](../protocols/uat-workflow.md#workbook-synchronization) for batched updates, immediate invalidation and feature-level owner testing.

The canonical location is `products/<project>/uat/` relative to the **Engineering Playbook directory**: `D:/Developer/nexus-juno/engineering-playbook/products/<project>/uat/` in this workspace. Follow the same playbook-relative path convention as product profiles and meeting minutes. Record the absolute registry path in each product's instructions/profile when the application checkout is elsewhere. Never create a second suite in the application repository or at the Nexus Juno workspace root's `products/` directory.

The business-facing deliverable is **UAT-Test-Suite.xlsx**, a real Excel workbook. Shared instructions and workbook specifications remain Markdown.

```text
engineering-playbook/
├── templates/uat/workbook-spec.md
└── products/<project>/uat/
    ├── UAT-Test-Suite.xlsx
    └── README.md                 # Optional workbook link / migration note
```

Required worksheets: **Instructions, Scenarios, Test Cases, Test Data, Execution History, Defects, Progress**. Instructions provides overview, environment/setup and testing guidance. Scenarios holds business workflows and traceability. Test Cases is the complete master index with detailed steps, all three statuses and current results. Test Data holds safe fixtures. Execution History preserves human runs, corrections and retesting. Defects links findings to GitHub. Progress calculates readiness, execution and acceptance.

Follow [the workbook specification](../templates/uat/workbook-spec.md) for required fields, status dropdowns, filters, frozen headers, readable wrapped steps, editable human fields and formula-driven progress. Do not generate Markdown case/result files as the live UAT deliverable. Preserve existing documents and human evidence during verified conversion, mark retained Markdown as historical sources, and maintain the workbook as the single live UAT record.

The playbook houses shared instructions and product UAT in its registry. UAT is a verification deliverable, not a parallel task backlog. Updating instructions alone does not initialize or convert product suites.

## Coverage and case contract

Write from an end-user/business perspective. Cover positive and negative paths, edge cases, permissions and end-to-end business workflows. Map each business acceptance criterion to stable scenario/case IDs. Map technical-only criteria to internal QA evidence and the business journeys they enable; never claim human coverage for an unmapped criterion. Preserve approved scope; proposed cases are not new approved requirements.

Each case must include:

- Test Case ID; GitHub Issue Reference; approved business requirement/acceptance criterion reference.
- Feature or Module; User Role; Test Scenario.
- Preconditions; Required Test Data.
- Step-by-Step Testing Instructions with observable Expected Result for each meaningful checkpoint.
- Actual Result.
- Development Status; UAT Readiness Status; UAT Result.
- Remarks or Defect Reference; Last Updated Date.

Also record mandatory/optional scope, case revision, implementation revision, provider/environment, internal QA evidence (check, outcome, revision, date and coverage limits), and latest human run reference. A blank Actual Result is not a success. New cases start with Actual Result "Not executed by Project Owner" and UAT Result "Not Tested".

## Three independent status dimensions

Use these exact values; they are not GitHub Project Status options.

| Dimension | Values | Meaning |
| --- | --- | --- |
| Development Status | Not Started; In Development; In QA; Completed | Actual implementation progress; Completed needs implementation and applicable internal QA evidence |
| UAT Readiness Status | Not Ready; Ready for UAT; Blocked; Requires Retesting | Current ability/need to run this case manually |
| UAT Result | Not Tested; Passed; Failed | Latest recorded human validation, with historical runs retained |

Not Ready means work or preparation remains. Blocked means a specific dependency, data, environment or evidence gap prevents execution; name its owner and next action. Ready for UAT requires complete implementation, passed internal QA for the relevant behavior/revision, current cases, available test data/accounts and verified intended environment. Record evidence for **all** conditions. A closed Issue, merged PR, healthy endpoint or generated case is insufficient by itself.

After a change affecting a previously executed case, set Requires Retesting and identify the changed revision and invalidated run. Preserve its previous Passed/Failed result and actual observations as historical evidence; do not reset them or count them as current acceptance. A previously untested changed case remains Not Tested and must pass readiness gates again. Log invalidation and retesting in the Execution History worksheet.

## Human authority and history

Only the Project Owner performs business UAT, supplies actual observations and grants final business approval. AI agents must never execute on the owner's behalf, invent human results, mark human UAT Passed, or grant final acceptance. Internal automated/browser QA is separate evidence, never a human UAT run.

Agents may transcribe explicitly supplied human results with attribution, date, build/environment, case revision and source reference. An owner-supplied pass may be recorded as such; agents cannot infer it from silence, issue closure or QA. Append runs/corrections; never overwrite original observations. Preserve IDs and retain retired cases/history with an approved scope-change reference. Record defects in GitHub Issues and link them; do not silently edit approved requirements to make tests pass.

## Progress calculations

Use the current active scope and count each case once. Retired cases remain in history and are excluded only with approved scope evidence. Break down by provider/environment when readiness differs. Let N = active cases, R = Ready for UAT, B = Blocked, T = Requires Retesting. A current human result must match the current case revision and target build/configuration, have no unresolved invalidation, and not be Requires Retesting.

- Total test cases = N; ready = R; not yet ready = N - R (includes Not Ready, Blocked and Requires Retesting).
- Passed/failed = latest **current** human Passed/Failed counts. Show historical stale results separately.
- Blocked = B; pending retesting = T. These are readiness counts and overlap "not yet ready"; do not add them to it.
- UAT readiness percentage = 100 × R / N.
- UAT execution percentage = 100 × (current Passed + current Failed) / N.
- Overall acceptance progress = 100 × current mandatory Passed / active mandatory cases; show numerator/denominator and outstanding approval separately.
- With a zero denominator report N/A, never 100%. Round consistently to two decimal places.
- Include Last Updated Date, target build/environment, scope baseline, blockers and final approval state.

## Quality gates

**Ready for UAT:** implementation complete; internal QA passed; relevant cases current; required data/accounts and environments verified available. QA records the decision per case so a ready subset can run while other features develop.

**Final Business Acceptance:** all active mandatory cases have current human Passed results, blocking defects resolved, required retesting complete, and explicit Project Owner approval recorded with date, scope and revision/environment. PM verifies this evidence; agents cannot supply approval. Release authorization remains separate. Engineering Issue completion follows its actual definition of done: do not claim project/business acceptance from engineering completion, or close an Issue requiring UAT before that UAT gate is satisfied.

Follow [the workflow](../protocols/uat-workflow.md) and initialize from [the templates](../templates/uat/README.md).

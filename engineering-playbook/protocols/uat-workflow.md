# Protocol — Continuous UAT

Read [UAT standards](../standards/uat-standards.md). This applies to every current/future product and each development/QA cycle affecting business behavior.

## Execution keywords and scope

- **`Prepare UAT for <project>`** — PM resolves the named product, then coordinates the applicable Architect/Engineer/QA/DevOps responsibilities to initialize or refresh only that product's suite from verified requirements, implementation progress and QA evidence.
- **`Prepare UAT for all registered products`** — explicitly requests inventory and initialization/refresh of every registered product.

These are natural-language prompt triggers, not installed slash commands. A project name may be omitted only when the active product is unambiguous. Installing or editing these shared instructions/templates never runs product initialization by itself. Routine authorized product development still includes the continuous UAT maintenance required by this standard.

Execution creates or updates UAT-Test-Suite.xlsx with the seven required tabs and reports readiness, blockers, the suite path and pending human acceptance. It does not perform human UAT, mark human results Passed, deploy, alter approved business requirements, or authorize GitHub writes outside the user's request. Preserve existing cases and human history; require verified QA/data/environment evidence for readiness.

## Responsibilities

| Role | Responsibility |
| --- | --- |
| Project Manager | Include preparation/maintenance in planning; resolve canonical product path; track readiness against milestones; coordinate defects/retests and verify final gates |
| Technical Architect | Align scenarios with approved business requirements, architecture and integrations; identify cross-system workflows and provider constraints |
| Software Engineer | Notify QA of affected cases when implementation changes; supply revision, setup and test data; resolve human UAT defects |
| QA / Code Reviewer | Own, prepare and continuously maintain the suite; verify internal QA before readiness; keep instructions accurate and cases synchronized under products/<project>/uat/ |
| DevOps Engineer | Provide/configure testing environments; record exact build, provider, health, availability, limits and safe setup |
| Project Owner (Human) | Run manual UAT, record actual results/observations/feedback and provide final business acceptance |

These are responsibility contracts, not proof that independent agents ran.

## 1 — Initialize and plan

PM inventories `products/` relative to the Engineering Playbook directory and resolves each product by verified repository identity. The canonical suite is `products/<project>/uat/` in that same playbook registry; never initialize it under the workspace root. The deliverable is UAT-Test-Suite.xlsx with Instructions, Scenarios, Test Cases, Test Data, Execution History, Defects and Progress tabs. Register each current/future product's canonical workbook before development. Read approved requirements, current Issue acceptance, application instructions, implementation and available QA evidence. Follow the workbook specification in templates/uat/workbook-spec.md. Populate real cases in an actual .xlsx with dropdowns, filters, frozen headers, editable human fields and formula-driven progress. Read/preserve existing owner inputs and history before updates. Reconcile all legacy IDs/content/results during conversion and retain originals as historical sources. Verify calculations and visually inspect every sheet before delivery.

QA/Architect map requirements and business criteria to scenarios and stable case IDs. Identify technical-only criteria and supporting QA evidence explicitly. PM includes UAT impacts in the existing Issue plan, without creating a duplicate backlog or changing approved requirements. Missing/access-restricted evidence is a named blocker, never assumed readiness.

## 2 — Develop and maintain

Before or alongside feature development, QA writes positive, negative, edge and integrated manual cases. Engineer supplies data and environment setup. For each issue, the Engineer identifies changes to requirements, acceptance criteria, behavior, fixes or configuration. QA runs relevant internal checks and assesses the impact on cases and prior results.

In the Issue/PR, link the canonical suite and affected IDs, requirement/criterion mapping, implementation revision, internal QA outcomes and limitations, readiness decision and retest impact. Use a repository URL when published or an explicitly local registry path while unpublished. When UAT impact is absent, state why. Never claim a local file is published.

For changes after human execution, append an invalidation entry; mark affected cases Requires Retesting, retain old results, and remove stale passes from current acceptance counts. Defect fixes follow the same process. Preserve retired case IDs and original runs.

### Workbook synchronization

- **Per issue.** Record affected IDs and evidence in the existing Issue or PR. If a workbook update is pending, identify the changes there so work can resume after an interruption. A commit or PR alone does not require a workbook save or an owner test.
- **At batch close.** Normally group three issues. At the end of the batch, including a standalone issue or smaller final batch, QA runs proportionate regression checks and compares the evidence with the live workbook. Sync once before starting another batch if cases, coverage, instructions, data, revisions, evidence, readiness, retests or progress need updating. Edit only affected records and verify the resulting history and progress. If everything is current, skip the write and briefly record why in the handoff.
- **Sync sooner when necessary.** QA may sync earlier at its discretion. Immediately invalidate affected human runs under the rule above and withdraw stale readiness when a change makes a published case unreliable. Record owner feedback when supplied. Reconcile outstanding changes before inviting testing, declaring readiness or acceptance, or satisfying an explicit issue gate. If a lock prevents safe editing, preserve the owner's work, report the pending IDs and retry before relying on those records.
- **At feature completion.** PM invites the owner to run the verified end-to-end workflow when its prerequisites are met. The owner can test ready cases earlier. Routine PRs and batches do not require an owner run unless an explicit acceptance or release gate applies. Complete mandatory human testing and retests before final business acceptance.

## 3 — Internal QA and readiness

QA inspects actual implementation and verifies applicable QA outcomes against the intended revision/provider. DevOps/Engineer confirm the usable environment, accounts, data, routing and prerequisites without exposing secrets. QA records readiness evidence for each gate. Missing evidence keeps the case Not Ready or Blocked even if its Issue is Done.

Publish the ready subset in the master index, with exact environment/build and limitations. Recheck on deployment/configuration changes. Do not hold a verified ready subset until unrelated development is finished.

## 4 — Incremental human execution

The owner opens UAT-Test-Suite.xlsx, reads Instructions, filters Test Cases for Ready for UAT, prepares Test Data and follows numbered steps. Record a separate run in Execution History with tester, timestamp, case revision, build/provider/environment, actual results and observations. Record blockers separately from Passed/Failed; do not add another UAT Result value.

Agents may help explain cases and transcribe explicit owner feedback with attribution. They cannot turn their own QA runs into human results. QA updates case/index projections from human records and recalculates progress.

## 5 — Defects and retesting

PM coordinates linked GitHub defects; Engineer fixes; QA verifies internally, updates affected instructions/data and records the retest scope. Preserve human failed runs and prior passes. Cases requiring another human run remain Requires Retesting until prerequisites are verified and the owner completes the retest; record retest availability in Remarks without erasing the retest requirement. Append new human runs, link previous runs/defects, update projections and counts.

## 6 — Closeout

PM verifies current mandatory human passes, resolved blocking defects, completed retests and explicit dated owner approval for the exact scope/build/environment. Record explicit human approval in Instructions with supporting Execution History references and show its state in Progress. Never derive final approval automatically from a percentage. Missing approval means acceptance pending, even with 100% execution. Apply the product's Issue definition of done and separate release/production authorization gates. Keep the suite maintained after acceptance for future changes.

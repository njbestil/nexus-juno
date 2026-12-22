# Protocol — Engineering Workflow

The UAT deliverable is **UAT-Test-Suite.xlsx** under products/<project>/uat/ relative to the Engineering Playbook. Follow [the workbook specification](../templates/uat/workbook-spec.md) for the seven tabs, editable human results and progress formulas. Shared instructions remain Markdown; generated live UAT is Excel.

## UAT throughout the lifecycle

Apply [UAT workflow](uat-workflow.md) and [standards](../standards/uat-standards.md). PM plans UAT; QA prepares business cases before/alongside features. QA assesses each issue and follows [batch synchronization](uat-workflow.md#workbook-synchronization) for affected records in `products/<project>/uat/` relative to the Engineering Playbook directory.

Review handoffs include affected IDs, implementation/QA evidence, verified environment/data readiness and required retests. Release ready subsets for incremental human testing. UAT Development Status, UAT Readiness Status and UAT Result are separate from GitHub Project Status. Completed engineering does not imply Ready for UAT or final business acceptance. Where the definition of done requires human UAT, keep that gate open until explicit human evidence/approval exists.

## Project states

The expected GitHub Project Status workflow is:

`Backlog → Ready → In Progress → Review → Done`

- **Backlog:** captured and not yet approved/readied for execution.
- **Ready:** actionable scope, acceptance criteria and key dependencies settled.
- **In Progress:** active engineering work exists.
- **Review:** PR or other required verification/approval is pending.
- **Done:** product-specific definition of done met and verified.

Do not invent a Project status value, reset user-managed fields, or override existing automation. GitHub issue lifecycle (open/closed), PR lifecycle and Project status are **related but different**.

## Default role progression

`PM → Architect (when needed) → Engineer → QA → DevOps (when needed) → PM closeout`

Role order is logical, not proof of multiple concurrent processes. Delegate independent work only when the Codex environment provides such capability and the scope is isolated. Never claim independent QA when the implementer merely re-reads its own diff.

## Work routing examples

| Work | Roles |
| --- | --- |
| Small bug | PM, Engineer, QA |
| Feature affecting contracts/data | PM, Architect, Engineer, QA |
| CI pipeline change | PM, DevOps, QA |
| Architecture proposal | PM, Architect |
| Release | PM, QA, DevOps |

## Exit gates

- **Ready → In Progress:** requirements and dependencies are actionable; work actually begins.
- **In Progress → Review:** implementation exists and requested checks were attempted; PR/review evidence is accessible.
- **Review → Done:** acceptance and required approval gates met; merge/release conditions satisfied where applicable.
- **Blocked:** do not fabricate a sixth Status option. Retain appropriate configured Status; annotate blocker using Issue comment/label or available field.

## Escalation

Return QA findings to Engineer. Return unapproved design shifts to Architect/user. If two iterations cannot resolve a blocker or an external dependency is inaccessible, summarize attempts and escalate rather than cycling indefinitely.

Use [`handoff-protocol.md`](handoff-protocol.md) whenever ownership changes.

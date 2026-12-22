# Codex Project Instructions — <product-name>

The UAT deliverable is **UAT-Test-Suite.xlsx** under products/<project>/uat/ relative to the Engineering Playbook. Follow [the workbook specification](../templates/uat/workbook-spec.md) for the seven tabs, editable human results and progress formulas. Shared instructions remain Markdown; generated live UAT is Excel.

## Mandatory UAT registry configuration

- **Engineering Playbook product registry root:** `<absolute path to engineering-playbook/products>`
- **Canonical UAT suite:** `<registry root>/<product-name>/uat/`
- **QA owner / environment runbook:** `<role/contact and approved path>`

Read shared `standards/uat-standards.md` and `protocols/uat-workflow.md`, resolved against the configured playbook. Prepare scenarios and cases before or alongside development. Assess each issue and follow the workbook synchronization section of the shared UAT workflow for batch timing and immediate updates. Project-specific UAT belongs exclusively in this canonical registry, even when the application checkout/submodule is elsewhere. Link affected cases and evidence from Issues/PRs. Preserve human results, track retests and leave manual passes/final business acceptance to the Project Owner.

## Project identity (REQUIRED: fill before use)

- **Repository:** `<owner>/<repo>`
- **GitHub Project:** `<project title and verified URL or ID>`
- **Product profile:** `engineering-playbook/products/<product-name>/README.md` if available
- **Architecture / ADR location:** `<path>`
- **Test / lint / build commands:** `<commands or links>`
- **Additional release constraints:** `<environment, approval policy>`

## Shared workforce contract

The engineering instructions are vendored as a Git submodule at `engineering-playbook/`.

Before handling an engineering task:

1. Confirm the shared submodule exists and is initialized. If missing, state that shared instructions are unavailable; do **not** guess their contents.
2. Read `engineering-playbook/AGENTS.md` and `engineering-playbook/protocols/prompt-routing.md`.
3. On `work on issue`, read `engineering-playbook/protocols/issue-execution.md` and the applicable role/protocol/standard files referenced there or in shared instructions.
4. Resolve the exact GitHub Issue in **this** configured repository. GitHub Issues and Project statuses are authoritative for task state; no parallel Markdown task tracker.
5. Obey this project's architecture, test and release constraints in addition to shared standards. Do not treat `AGENTS.md` as permission for production deployment or high-risk changes.
6. Report verified code changes, checks, PR/Project status and approvals still required.

## Product-specific rules

For frontend architecture, implementation or review, read `engineering-playbook/standards/frontend-standards.md`. Use feature/component ownership, Tailwind styling reuse and `clsx` for conditional classes. Propose structural or architectural changes for review before implementation; document any agreed product-specific deviations here.

<!-- Replace with product rules. E.g., tenant isolation, stack/architecture, data ownership, test commands, cost constraints. Do not copy every shared protocol here. -->

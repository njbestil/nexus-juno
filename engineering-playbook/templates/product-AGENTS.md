# Codex Project Instructions — <product-name>

## Project identity (REQUIRED: fill before use)

- **Repository:** `<owner>/<repo>`
- **GitHub Project:** `<project title and verified URL or ID>`
- **Product profile:** `.ai-workforce/products/<product-name>/README.md` if available
- **Architecture / ADR location:** `<path>`
- **Test / lint / build commands:** `<commands or links>`
- **Additional release constraints:** `<environment, approval policy>`

## Shared workforce contract

The engineering instructions are vendored as a Git submodule at `.ai-workforce/`.

Before handling an engineering task:

1. Confirm the shared submodule exists and is initialized. If missing, state that shared instructions are unavailable; do **not** guess their contents.
2. Read `.ai-workforce/AGENTS.md` and `.ai-workforce/protocols/prompt-routing.md`.
3. On `work on issue`, read `.ai-workforce/protocols/issue-execution.md` and the applicable role/protocol/standard files referenced there or in shared instructions.
4. Resolve the exact GitHub Issue in **this** configured repository. GitHub Issues and Project statuses are authoritative for task state; no parallel Markdown task tracker.
5. Obey this project's architecture, test and release constraints in addition to shared standards. Do not treat `AGENTS.md` as permission for production deployment or high-risk changes.
6. Report verified code changes, checks, PR/Project status and approvals still required.

## Product-specific rules

<!-- Replace with product rules. E.g., tenant isolation, stack/architecture, data ownership, test commands, cost constraints. Do not copy every shared protocol here. -->

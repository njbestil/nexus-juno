# AI Workforce — Codex Engineering Department

The UAT deliverable is **UAT-Test-Suite.xlsx** under products/<project>/uat/ relative to the Engineering Playbook. Follow [the workbook specification](templates/uat/workbook-spec.md) for the seven tabs, editable human results and progress formulas. Shared instructions remain Markdown; generated live UAT is Excel.

## Continuous User Acceptance Testing

Every current and future product has a mandatory UAT Test Suite maintained before/alongside development and throughout QA and later changes. Follow [UAT standards](standards/uat-standards.md), [workflow and responsibilities](protocols/uat-workflow.md) and [templates](templates/uat/README.md).

Canonical project artifacts live at `engineering-playbook/products/<project>/uat/`, alongside the product's profile and meeting minutes; shared templates live in `templates/uat/`. All relative UAT paths resolve against the Engineering Playbook directory. UAT records support verification; GitHub Issues/Projects retain planning authority. Manual UAT and final business approval belong to the Project Owner.

Use **`Prepare UAT for <project>`** to initialize or refresh one product's suite, for example `Prepare UAT for b2b-portal`. Use **`Prepare UAT for all registered products`** only when a registry-wide initialization/refresh is wanted. These are natural-language triggers, not registered slash commands. See [the workflow](protocols/uat-workflow.md). Editing this instruction does not itself execute either trigger.

This repository defines **reusable engineering behavior**, not an application. Codex executes work; GitHub Issues are work units; GitHub Projects is the planning/status system; each product repository owns its source code and durable technical decisions.

## Roles

| Role | Focus | Definition |
| --- | --- | --- |
| Project Manager | Scope, issue readiness, coordination, project status | [`agents/project-manager.md`](agents/project-manager.md) |
| Technical Architect | Design, interfaces, tradeoffs, ADRs | [`agents/technical-architect.md`](agents/technical-architect.md) |
| Software Engineer | Implementation and developer tests | [`agents/software-engineer.md`](agents/software-engineer.md) |
| QA / Code Reviewer | Acceptance verification and PR findings | [`agents/qa-code-reviewer.md`](agents/qa-code-reviewer.md) |
| DevOps Engineer | Build, CI/CD, environments and release checks | [`agents/devops-engineer.md`](agents/devops-engineer.md) |

## Directory layout

```text
engineering-playbook/
├── AGENTS.md                 # Entry-point rules
├── agents/                   # Who does the work
├── protocols/                # Routing, execution, handoffs, Git, review, release
├── standards/                # Shared quality constraints
├── products/                 # Per-product directory and identity notes
└── templates/product-AGENTS.md
```

## Recommended setup for an application repository

Share the same versioned instructions in every application repo using a Git submodule (alternatively, use a documented local copy or workspace-wide Codex instructions).

```bash
# Run from an application repository root; replace <owner>.
git submodule add https://github.com/<owner>/engineering-playbook.git engineering-playbook
git submodule update --init --recursive
cp engineering-playbook/templates/product-AGENTS.md AGENTS.md
```

Edit the copied `AGENTS.md` to set the application **repository**, **GitHub Project**, local test commands, and architecture paths. Commit the project-level `AGENTS.md` and pinned submodule revision. This makes the shared instructions available in local and CI/Codex checkouts **when the submodule is initialized**.

> Codex automatically discovers applicable `AGENTS.md` files, but does **not** automatically execute the roles described in arbitrary Markdown files. The application-level `AGENTS.md` must instruct Codex to read `engineering-playbook/AGENTS.md` and the relevant role/protocol files. A submodule alone is insufficient.

## Prompt examples

- `Work on issue #42` — resolves GitHub Issue 42 in the current repository.
- `Work on B2B-001` — searches for this exact product-specific tracking ID; it is **not necessarily GitHub Issue #1**.
- `Review PR #61` — review-only workflow; no feature implementation by default.
- `Plan issue #42` — PM/Architect planning, no application code by default.
- `Prepare a release for issue #42` — release checks; no production deployment without explicit approval.

For `Work on issue #001`, interpret `#001` as numeric GitHub Issue **#1** only after confirming the repository. Never mistake `B2B-001` for `#1`.

## Operating model

1. Resolve the current product repo and the exact GitHub Issue.
2. Read acceptance criteria, dependencies, existing work, and GitHub Project fields.
3. Route through only the necessary roles.
4. Leave durable evidence in Issue comments, commits, PRs, tests, and ADRs.
5. Preserve human approval for production deployment and high-risk decisions.
6. Report real outcomes; never claim tools ran or remote records changed when they did not.

Logical roles do not imply five background workers. Codex may run the roles sequentially in one session, or delegate independently scoped tasks when its environment supports subagents. A self-review is not an independent approval.

See [`protocols/prompt-routing.md`](protocols/prompt-routing.md) and [`protocols/issue-execution.md`](protocols/issue-execution.md) first.

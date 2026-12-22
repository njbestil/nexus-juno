# Protocol — Prompt Routing

The UAT deliverable is **UAT-Test-Suite.xlsx** under products/<project>/uat/ relative to the Engineering Playbook. Follow [the workbook specification](../templates/uat/workbook-spec.md) for the seven tabs, editable human results and progress formulas. Shared instructions remain Markdown; generated live UAT is Excel.

## Goal

Translate a user instruction into an **unambiguous target**, an allowed intent, and the smallest appropriate role route. Do not turn every prompt into feature implementation.

## 1. Resolve context

Find current working repository (prefer configured product `AGENTS.md`, then verified local git remote) and its linked GitHub Project. If several repos/projects could match and no active context disambiguates, request the single missing identifier before making remote changes.

### Issue identifiers are not interchangeable

- `issue #001`, `#1`: numeric **GitHub Issue #1** inside the resolved repository; leading zero is display padding only.
- `B2B-001`: **custom work ID** in an Issue title/body or an explicit configured field. Search exact ID in the resolved repository; do not assume it is GitHub Issue #1.
- A number without repo context is not globally unique. Never use an issue with the same number from a different repository.
- If lookup produces zero or multiple matches, report results and do not guess.

## 2. Determine requested intent

| User language | Intent | Initial route | Allowed default |
| --- | --- | --- | --- |
| `work on issue`, `implement`, `fix` | Execute | PM → (Architect if needed) → Engineer → QA → (DevOps if needed) | Branch, code, tests and review PR; no automatic merge/production deploy |
| `plan issue`, `design` | Plan | PM → Architect | Plan or ADR proposal; no application implementation |
| `review PR`, `check code` | Review | QA | Findings and checks; no unrelated edits |
| `configure CI`, `deployment pipeline` | Infrastructure | PM → DevOps → QA | Scoped CI/IaC work; production action gated |
| `release`, `deploy` | Release | PM → QA → DevOps | Preparation only until environment/approval are clear |
| `status`, `what's blocked` | Report | PM | Read-only GitHub report |
| `Meeting rundown for <project>` | Meeting rundown | PM | Inspect available evidence, create one local minutes file, and present rundown; no task execution or GitHub status changes |
| `create issue`, `prioritize backlog` | Planning | PM | GitHub Issue/Project updates within explicit scope |

| `Demo video`, `Demo video for <project>`, or a request for a product demonstration video | Product demo | PM → Software Engineer → QA, with DevOps when needed | Run the product locally, record and verify an MP4, and save it under the product path |

Direct explicit instructions override default routes when safe and consistent with approval rules.

For `Meeting rundown for <project>`, follow [`meeting-minutes.md`](meeting-minutes.md). Optional Issue filters and natural-language additions narrow the report. This is a natural-language trigger, not a registered slash command. It creates a file under `products/<project>/meeting-minutes/` relative to the Engineering Playbook. An explicit update to an existing meeting reuses that file.

For `Demo video`, resolve the active product or use the explicitly named product. Optional wording can specify a feature, audience, filename, or destination. Follow [`demo-video.md`](demo-video.md). The trigger is a natural-language chat instruction. A standalone demo leaves GitHub Issue and Project status unchanged.

## 3. Preflight checks

Route **`Prepare UAT for <project>`** to PM → QA, with Architect/Engineer/DevOps responsibilities as needed, under [uat-workflow.md](uat-workflow.md). Initialize or refresh only the named product's canonical suite. **`Prepare UAT for all registered products`** explicitly expands execution to the full registry. These are natural-language triggers; updating shared instructions alone does not execute them. Keep human execution and final acceptance with the Project Owner.

Read actual Issue/PR and project state; look for existing branch/PR, duplicates, dependencies, acceptance criteria, protected scope, and user authorization. If no GitHub access is available, do not fabricate lookup or status changes.

## 4. Route only relevant roles

Technical Architect is required for significant cross-boundary/data/API/security decisions; DevOps for pipeline/environment/release changes. QA checks acceptance for implementation work. Short fixes may skip Architect/DevOps.

## 5. Output

Record target repo and Issue, selected route, reason, status/blockers and next action. Follow [`issue-execution.md`](issue-execution.md) for execution tasks.

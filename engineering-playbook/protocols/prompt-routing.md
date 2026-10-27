# Protocol — Prompt Routing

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
| `create issue`, `prioritize backlog` | Planning | PM | GitHub Issue/Project updates within explicit scope |

Direct explicit instructions override default routes when safe and consistent with approval rules.

## 3. Preflight checks

Read actual Issue/PR and project state; look for existing branch/PR, duplicates, dependencies, acceptance criteria, protected scope, and user authorization. If no GitHub access is available, do not fabricate lookup or status changes.

## 4. Route only relevant roles

Technical Architect is required for significant cross-boundary/data/API/security decisions; DevOps for pipeline/environment/release changes. QA checks acceptance for implementation work. Short fixes may skip Architect/DevOps.

## 5. Output

Record target repo and Issue, selected route, reason, status/blockers and next action. Follow [`issue-execution.md`](issue-execution.md) for execution tasks.

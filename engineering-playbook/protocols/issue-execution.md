# Protocol — Execute a GitHub Issue

## Mandatory UAT integration

Apply [UAT workflow](uat-workflow.md) alongside the stages below:

- **Identify/readiness:** resolve the canonical registry suite; map approved business criteria to existing/new cases before or alongside development.
- **Design/implement:** notify QA of changed behavior and supply synthetic data/setup/revision; record affected cases for [batch synchronization](uat-workflow.md#workbook-synchronization) and apply immediate exceptions.
- **Verify:** QA checks actual implementation and passed internal QA, current cases, available accounts/data/environment before readiness. Preserve human results and flag affected executed cases Requires Retesting after changes.
- **Prepare review:** Issue/PR handoff links suite and case IDs, criterion mapping, QA evidence, readiness/blockers and retest needs; explain when UAT has no impact.
- **Release/close:** follow the actual Issue definition of done. Engineering closure never substitutes for human acceptance. Any required UAT/business gate needs current mandatory human passes, resolved blockers, completed retests and explicit Project Owner approval.

Do not add UAT values to GitHub Project Status or change approved Issue criteria unnecessarily.

Trigger examples: `Work on issue #001`, `Implement #42`, `Fix B2B-017`.

## Contract

A work request authorizes **scoped engineering implementation and normal GitHub collaboration**, subject to tool permissions. It does not imply permission to merge, deploy to production, change high-risk architecture/security policy, or circumvent repository protection.

## Execution stages

### 0 — Identify

Resolve product repository and exact Issue using [`prompt-routing.md`](prompt-routing.md). Confirm title, open/closed state, labels, assignees, acceptance criteria, blockers/dependencies, linked PRs, and GitHub Project item (if present). If Issue belongs to a different product than the open repository, do not edit the wrong repository.

### 1 — Readiness (Project Manager)

- Check actionability, definition of done and duplicate/in-progress work.
- Check existing Project workflow automations before manually setting Status.
- If blocked or ambiguous, preserve status, document the blocker and stop or complete only an explicitly safe subtask.
- Move **Ready → In Progress** when work truly begins, and only when authorized access exists; handle Backlog per the project's triage rule rather than bypassing it silently.

### 2 — Design (Architect when justified)

Review relevant code, current ADRs and contracts. Provide concise approach, edge cases, test strategy, and migration/security implications. Significant irreversible/architectural decisions require user approval before implementation.

### 3 — Implement (Engineer)

Check working tree, previous changes and existing PR; use a linked Issue branch, implement scoped changes, add meaningful tests and run available checks. Do not erase concurrent work. Document verified results, not optimistic assertions.

### 4 — Verify (QA)

Review against every acceptance criterion, read diff/CI evidence and test targeted behavior. Return blocking findings to Engineer; repeat until cleared or escalate when verification cannot finish. Clearly distinguish self-review from independent review.

### 5 — Prepare review (PM + Engineer)

Open/update an Issue-linked PR when permitted; include acceptance mapping, testing, risks and notes. Move Project to **Review** when PR/review work is genuinely pending. Never treat PR creation alone as completion.

### 6 — Release-readiness (DevOps when needed)

Validate CI and deployment implications. Production deployment or destructive environment actions require explicit approval and product-specific release protocol.

### 7 — Close (PM)

**Done** requires the project's actual definition of done (commonly merged changes, verified acceptance and required approvals; deployment if explicitly part of the Issue). Inspect built-in GitHub Projects workflows and prefer not to create conflicting updates. Close the Issue only when justified. Otherwise leave it Review or blocked with a concrete next action.

## Required end report

```text
Repository / GitHub Issue:
Route executed:
Code / branch / PR (verified only):
Tests and CI (pass/fail/not run):
Acceptance criteria satisfied / pending:
Project Status (verified only):
Blockers / approvals still required:
Next action:
```

No access to GitHub? State exactly which remote stages were skipped. No tools/tests? State limitations without pretending execution.

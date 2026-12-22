# Protocol — GitHub authentication

Use for new or changed GitHub automation. Evaluate each [registered product](../products/README.md) separately, even in a shared host repository. A role or chat session cannot exchange credentials under this preview. Keep interactive access and existing approved workflows unchanged unless explicitly authorized.

## Decision matrix

| First applicable condition | Strategy |
| --- | --- |
| No automation requirement or existing Project rules already cover it | Keep current process. Avoid duplicate writers. |
| Approved native automation or job-scoped `GITHUB_TOKEN` meets the need with equal or lower risk | Prefer that option with minimal permissions. |
| Personal repository, personal or public App, unrelated organization, unsupported host, endpoint or permission, or uncertain eligibility | Retain approved access for covered operations. Leave gaps manual or blocked. No organization migration required. |
| No measured improvement, owner approval, isolation or tested recovery path | Keep existing mechanism. No rollout. |
| All gates pass | Pilot Actions workload federation on a low-risk operation. Keep a viable independent recovery path throughout preview. |

## Adoption checklist

1. PM identifies required reads, writes, actors, triggers, frequency, target IDs and completion evidence. Check existing automation and [status gates](engineering-workflow.md).
2. Verify live repository and Project owners separately, enabled Actions, runner and action policies, protected refs, current workflows, installation scope and product instructions. A shared host does not isolate products by directory.
3. Architect rechecks the official sources below on the actual host. Require a private App (Only on this account) owned by the same organization on any plan, installed for the intended resources before use. Confirm policy availability, GitHub Actions issuer, no pending App transfer and available capacity. Up to ten policies per App. Policies must be removed before transfer or publication.
4. Inventory approved authentication and consumers without reading secrets. Compare effective permissions, stored keys, rotation effort and manual interventions.
5. Apply the matrix per operation. Verify installation token support and all additional permissions against the exact endpoint. Reject excessive grants, including organization-wide access that cannot be safely shared.
6. Propose the baseline and target (e.g. one stored App key to zero for this workflow), App and full grants, selected repositories, policy conditions, workflow diff, validation, preview risks, fallback, rollback owner and review date.
7. Record explicit product owner approval for precise changes before editing a product, creating/installing an App, changing grants, trust or secrets. Obtain required administrator authorization separately. Reapprove scope changes.
8. DevOps coordinates setup with an organization owner or App manager. Engineer implements authorized operations under [security standards](../standards/security-standards.md#github-workflow-credentials). QA runs the checks below before enabling writes.
9. PM records the outcome including declined, blocked and reverted decisions. Reassess when GitHub changes preview terms, ownership, permissions, workflows or requirements.

## Preview boundary

Checked 2026-12-20 against the [announcement](https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/), [configuration guide](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/workload-federation-in-github-apps) and [policy restrictions](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/creating-a-workload-federation-policy-for-a-github-app). Public preview can change. Never make production dependent on its availability.

Each policy matches one repository, top-level workflow path and branch. Set explicit event types. Bind an environment where required. All conditions within a policy must match, but any matching policy suffices. Review every policy. Reusable workflow callers each need their own trust.

Direct OIDC with App client ID supports only installation token creation, authenticated App lookup and organization, repository or user installation lookups. Other App JWT endpoints still need traditional signing. Use the resulting installation token for resource APIs. User installation lookup does not enable personal App adoption.

## Operation review

Verified against GitHub's [installation token permission table](https://docs.github.com/en/rest/authentication/permissions-required-for-github-apps) (IAT), [Project item API](https://docs.github.com/en/rest/projects/items) and [Issues API](https://docs.github.com/en/rest/issues/issues). Repository paths below follow `/repos/{owner}/{repo}`. Permissions are App grants, distinct from workflow YAML permissions. These are candidates, never blanket authorization.

| Operation | REST method and path | Required access and safeguards |
| --- | --- | --- |
| Project reconciliation | GET `/orgs/{org}/projectsV2/{project_number}/fields` and `.../items` | Organization Projects read. Verify linked content visibility separately. Paginate and stop on incomplete data. |
| Status update | PATCH `/orgs/{org}/projectsV2/{project_number}/items/{item_id}` | Organization Projects write. Match the Issue, item, Status field ID and single-select option ID. Send only that field in `fields`, reread and verify. User-owned equivalent rejects installation tokens. |
| Issue reporting and creation | GET or POST `issues` | Issues read for listing (exclude PRs), write for creation. Check Issues enabled and deduplicate by stable work ID. |
| Assignment | POST `issues/{number}/assignees` | Issues write. Check assignability and verify returned assignees. Role names are not accounts. |
| Agent handoff | POST `issues/{number}/comments` | Issues write on Issues or Pull requests write on PRs. Follow [handoff rules](handoff-protocol.md). One sanitized comment per transition, no autonomous agent execution implied. |
| PR lifecycle | GET or POST `pulls`, PATCH `pulls/{number}` | Pull requests read for reports, write for create/edit. Verify head, base main and review state per [Git protocol](git-protocol.md). No merge or branch push grant implied. |
| QA evidence | POST `check-runs` or POST `pulls/{number}/reviews` | Checks write for a check on the verified SHA, Pull requests write for a COMMENT review. Neither substitutes for human approval or UAT. |
| Orchestration | POST `actions/workflows/{workflow_id}/dispatches` | Actions write. Allowlist workflow, protected ref and inputs. Require enabled workflow_dispatch on default branch. Correlate runs, prevent recursion and verify downstream outcome. |

Reports default to read-only. Reconciliation writes require their own approved row. Recheck current state immediately before mutation, serialize per target and stop on conflicts. Never infer Done from a closed Issue or green check.

## Pilot and validation

Copy either [Issue inventory](../templates/github-actions/issue-inventory.yml) or [PR inventory](../templates/github-actions/pr-inventory.yml) into the approved repository's `.github/workflows/` only after approval. Replace OWNER/REPO and the deliberately invalid action pin with the reviewed full SHA of [create-github-app-token v3.5.0 or later](https://github.com/actions/create-github-app-token). Set repository variable `APP_CLIENT_ID`. Omit private-key input and owner override to default to this repository. Match the policy to that file, protected main and workflow_dispatch only. Restrict dispatch access to approved operators. Use a runner with gh installed. Samples count records only.

- [ ] Parse YAML, review pins, grants, branch protection, event and environment conditions. Test first in an approved isolated target with equivalent restrictions.
- [ ] Verify expected App installation and selected repositories, successful read and known counts. Confirm no credential exposure and post-job revocation.
- [ ] Confirm wrong repository, caller, branch, event and missing required environment cannot mint. Distinguish skipped jobs from verified policy denials. Test missing client ID, absent installation and insufficient permissions. Verify no side effects.
- [ ] For approved writes use disposable fixtures. Confirm allowed change by read-back, denied out-of-scope action, unchanged unrelated fields, duplicate delivery, stale state, timeout, expiry, throttling and partial failure.
- [ ] Rehearse rollback and manual continuity. Compare actual benefit to baseline. Record sanitized run links, failures and untested cases. Keep writes disabled on gaps.

## Failure and rollback

Installation tokens expire after one hour. Keep default action post-job revocation. Split long work into bounded jobs with fresh exchange and renewed authorization checks. Never cache or forward tokens.

On authentication failure, denial or ambiguous target, stop and report sanitized evidence to PM and DevOps. Check policy claims, installation and endpoint grants. Never automatically switch identities or broaden access. Bound transient retries, honor rate limits and reconcile uncertain writes before replay.

On regression, suspected exposure or preview withdrawal, disable the affected trigger, cancel runs and have the authorized administrator remove affected trust. Revoke active tokens or contain the installation with approval. Removing trust alone does not invalidate issued tokens. Review audit evidence and reconcile partial writes before resuming. Restore the approved prior workflow revision and access only after confirming it remains safe and authorized. Otherwise use approved manual handling or remain blocked. Verify recovery by read-back. Retire old secrets only after checking shared consumers, recovery and explicit approval.

## Registry record

In `products/<project>/README.md` record date, reviewer, repository and Project ownership, operations, eligibility evidence, existing and selected method, rationale, measured benefit, approval reference, non-secret configuration and policy references, effective grants, validation links, outcome, fallback owner and review date. Mark unknowns explicitly. Never record credential values.

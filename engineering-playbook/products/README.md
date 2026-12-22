# Product Directory

The UAT deliverable is **UAT-Test-Suite.xlsx** under products/<project>/uat/ relative to the Engineering Playbook. Follow [the workbook specification](../templates/uat/workbook-spec.md) for the seven tabs, editable human results and progress formulas. Shared instructions remain Markdown; generated live UAT is Excel.

## Canonical Nexus Juno UAT registry

Every registered current/future product's suite belongs at `products/<project>/uat/` relative to the Engineering Playbook directory, alongside its profile and meeting minutes. Project-specific UAT is stored only in this playbook product registry. Use `Prepare UAT for <project>` to initialize or refresh the named suite; use `Prepare UAT for all registered products` for an explicitly requested registry-wide run. Installing/updating this instruction does not create product artifacts.

For onboarding, inventory this registry, resolve repository identity and establish the suite before development. Follow [UAT standards](../standards/uat-standards.md), [workflow](../protocols/uat-workflow.md) and [templates](../templates/uat/README.md). Suite/progress files are required testing artifacts, not copies of Issue backlogs.

Each product profile identifies the actual source repository, GitHub Project, and product-specific constraints. These profiles are **pointers and context**, not copies of GitHub Issue backlogs.

A product profile should specify:

- Product name and `owner/repo` GitHub repository identity.
- GitHub Project identity (and URL or ID once verified).
- Configured workflow statuses and fields if known.
- Location of project `AGENTS.md`, requirements, architecture/ADRs, test commands and deployment guidance.
- Product-specific limits or approvals that change implementation decisions.
- When automation is evaluated, record the [authentication decision](../protocols/github-authentication.md#registry-record) in that product's profile. Missing records confer no new authority.

Use the **live repository/Issue/Project** when available. If profile content and current remote state disagree, inspect and reconcile rather than silently overwriting project data.

Profiles are optional for products that already have complete `AGENTS.md` configuration. Never infer that a new product repository exists from a folder name alone.

## Proposed products

- [explore-nj](explore-nj/README.md) — search Nexus Juno knowledge, ask questions and inspect the evidence behind each answer.

## Meeting minutes

Trigger a rundown with `Meeting rundown for <project>`, for example `Meeting rundown for b2b-portal before we start today's tasks.` The PM reviews available evidence and saves one file at `products/<project>/meeting-minutes/YYYY-MM-DD_HH-mm-ss_meeting_minutes.md`, using Asia/Dubai time. Each file starts with a plain-language project overview, progress by product area, recent changes, each agent's contribution, matters needing your attention, and next steps. Supporting evidence and technical details go at the bottom. Updates to that meeting stay in the same file.

Follow [`../protocols/meeting-minutes.md`](../protocols/meeting-minutes.md) and use [`../templates/meeting-minutes.md`](../templates/meeting-minutes.md). These are historical work records; GitHub Issues/Projects remain authoritative for scope and status.

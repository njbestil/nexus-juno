# Product Directory

Each product profile identifies the actual source repository, GitHub Project, and product-specific constraints. These profiles are **pointers and context**, not copies of GitHub Issue backlogs.

A product profile should specify:

- Product name and `owner/repo` GitHub repository identity.
- GitHub Project identity (and URL or ID once verified).
- Configured workflow statuses and fields if known.
- Location of project `AGENTS.md`, requirements, architecture/ADRs, test commands and deployment guidance.
- Product-specific limits or approvals that change implementation decisions.

Use the **live repository/Issue/Project** when available. If profile content and current remote state disagree, inspect and reconcile rather than silently overwriting project data.

Profiles are optional for products that already have complete `AGENTS.md` configuration. Never infer that a new product repository exists from a folder name alone.

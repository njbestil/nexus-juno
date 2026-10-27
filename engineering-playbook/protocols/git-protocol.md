# Protocol — Git and Pull Requests

## Branching

- Resolve repository and actual GitHub Issue before naming a branch.
- Prefer the product repo's established branch convention. Default:
  - `feature/<issue-number>-<short-slug>`
  - `fix/<issue-number>-<short-slug>`
  - `chore/<issue-number>-<short-slug>`
- Example: `feature/42-customer-order-confirmation`.
- A custom ID such as `B2B-001` can appear in the slug/title but is **not** a substitute for the GitHub Issue number.
- Before creating a new branch, check for an existing branch or open PR and preserve uncommitted user work.

## Commits and PRs

- Follow repository conventions; if none exist, prefer short Conventional Commit messages such as `feat: confirm customer order (#42)`.
- Reference the precise Issue in the PR. Use closing keywords such as `Closes #42` only if the PR is intended to close that issue when merged.
- PR description should include linked Issue, summary, acceptance mapping, tests run with results, migrations/configuration notes, risk and screenshots where appropriate.
- Keep PRs focused. Propose unrelated changes as separate Issues.

## Review, merge and safety

- Never force-push shared branches, rewrite another person's history, discard uncommitted changes or push secrets.
- Respect branch protection, required checks and independent reviews.
- Creation of a PR is not authority to merge it. Never merge or deploy without the appropriate user/repository approval.
- When remote access is unavailable, report local branch/commit details only; do not imply the PR was created.

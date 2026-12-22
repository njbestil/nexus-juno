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

## Pull request target

Open pull requests **ready for review** by default. Use a draft only when the user explicitly requests one. Verify the review state and base branch on GitHub after creation.

- Start each issue branch from the latest fetched `origin/main`. Explicitly set the base of every PR, including drafts and recovery PRs, to `main`.
- When work depends on another PR, wait until its changes are verified on `main` before branching. Work on independent issues in the meantime. Never target a feature branch.
- Verify the base and intended diff on GitHub after opening and before recommending merge. Correct a wrong base and recheck the diff and tests before handoff. If `main` is unavailable, report the blocker.
- Verify the intended changes reached `main` before reporting integration or starting dependent work.

## Commits and PRs

- Follow repository conventions; if none exist, prefer short Conventional Commit messages such as `feat: confirm customer order (#42)`.
- Reference the precise Issue in the PR. Use closing keywords such as `Closes #42` only if the PR is intended to close that issue when merged.
- PR description should include linked Issue, summary, acceptance mapping, tests run with results, migrations/configuration notes, risk and screenshots where appropriate.
- Keep PRs focused. Propose unrelated changes as separate Issues.

## Attach PRs to the working Codex chat

Whenever you create or take ownership of a PR, attach it to the Codex chat performing the work so it appears under **Pull requests** in that chat's sidebar. Posting the URL in a message alone does not satisfy this requirement.

Attach the PR immediately after creation, or when resuming work on an existing PR. Verify the attachment using the available tool or UI before reporting success.

If attachment is unavailable or fails, include the PR link in your handoff and explicitly report that sidebar attachment remains pending. Do not claim it was attached.

Attachment supports work tracking; it does not approve or merge the PR. GitHub Issues and Projects remain the authoritative task and status records.

## Review, merge and safety

- Never force-push shared branches, rewrite another person's history, discard uncommitted changes or push secrets.
- Respect branch protection, required checks and independent reviews.
- Creation of a PR is not authority to merge it. Never merge or deploy without the appropriate user/repository approval.
- When remote access is unavailable, report local branch/commit details only; do not imply the PR was created.

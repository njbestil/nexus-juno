# Protocol — Role Handoffs

## Goal

Enable the next role (or later Codex session) to continue work **without relying on transient chat history**. Keep the GitHub Issue, PR and repository as the durable records.

## Minimum handoff payload

Use an Issue comment for scope/coordination decisions and a PR description/review for code-specific evidence.

```markdown
### Engineering handoff
- **Issue:** <owner/repo>#<number> (and custom ID, if any)
- **From → To:** <role> → <role>
- **Goal / acceptance:** <only the relevant criteria>
- **Completed:** <actual actions and durable links>
- **Decisions / constraints:** <ADR or precise reference>
- **Verification:** <commands, results, or not run>
- **Risks / blockers:** <specific facts>
- **Requested next action:** <what should happen and by whom>
```

## Where artifacts live

- **Issue:** business requirement, acceptance criteria, priority, dependencies, current blocker, status context.
- **PR:** implementation summary, tests/CI, screenshots when relevant, QA findings and resolution.
- **Product repo:** durable ADR, architecture, code, tests, runbooks.
- **GitHub Project:** status and configured planning metadata.
- **`ai-workforce`:** role/protocol/standard definitions only; never copy every Issue into Markdown here.

## Rules

1. Handoff references an unambiguous repository and Issue, never only `#001` without context.
2. Separate observed facts, proposed decisions and unverified assumptions.
3. Do not post secrets, private user data, credentials or sensitive payloads into comments.
4. Do not flood the Issue with repetitive status comments; update only at meaningful transitions.
5. If GitHub cannot be accessed, give a copyable local handoff and explicitly say it was **not posted**.

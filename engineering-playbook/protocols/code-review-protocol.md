# Protocol — Code Review

## Scope

Review the exact Issue, linked PR, changed files, affected contracts, tests and nearby regression paths. Do not assume a passing build proves acceptance criteria.

## Checklist

- Requirements: each acceptance criterion has implementation and evidence.
- Functional: edge cases, state transitions, errors, idempotency and concurrency where relevant.
- Security: authentication, authorization/tenant scope, input validation, secrets, least privilege, injection and sensitive logs.
- Data: migrations, compatibility, integrity, indexing, error recovery, fallback behavior if designed.
- Quality: clear boundaries, maintainability, reasonable complexity, changed test coverage and project conventions.
- Operations: configuration, observability, CI changes, potential deployment impact.

## Review findings format

```markdown
### Finding: <short title>
- **Severity:** Blocker | Major | Minor | Suggestion
- **Location:** <verified path and line/range>
- **Evidence:** <observable condition or reproduction>
- **Impact:** <what breaks and when>
- **Requested change:** <testable correction>
```

Blocker and Major findings prevent an unqualified merge recommendation until addressed or explicitly accepted by an authorized reviewer. Avoid speculative findings; state uncertainty.

## Verdict and evidence

Summarize test commands/run IDs with pass/fail/not-run, remaining risks, and one of: **Changes requested**, **No blocking findings**, or **Blocked—insufficient evidence**. A reviewer who is also the implementer must label the result a **self-check**, not independent approval.

## Feedback loop

Engineer addresses findings on the same Issue/PR; QA rechecks changes. If the fix changes scope or architecture materially, route back to PM/Architect. Do not falsely mark Review/Done while blocking issues remain.

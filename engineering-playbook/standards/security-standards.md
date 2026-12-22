# Standard — Security and Privacy

Security applies at every role and every trust boundary.

## Minimum requirements

1. **Authentication and authorization:** check identity and permissions server-side; enforce object-level and tenant/company scoping for every data access, including list/search APIs.
2. **Input handling:** validate untrusted data; use safe query/command APIs, parameterization, output encoding and least-privilege file/process operations.
3. **Secrets:** use approved secret storage/environment settings; never commit, print or post tokens, passwords, private keys or credentials.
4. **Sensitive data:** minimize collection/retention/logging; redact credentials and personal data in tests, commits, Issues and PRs.
5. **Dependencies:** review new packages, licenses and known risks; avoid unnecessary attack surface.
6. **Sessions and access:** use appropriate token/session expiration, CSRF safeguards for cookie-auth flows, secure cookie settings and scoped service permissions.
7. **Failure safety:** avoid leaking internal stack traces to clients; apply bounded retries, rate limiting and idempotency where relevant.
8. **Operational controls:** protect deployment permissions, production data and secrets; do not bypass branch or environment protections.

## GitHub workflow credentials

Apply the [authentication protocol](../protocols/github-authentication.md) per product. Treat every trusted workflow as capable of using the **entire installation**. Policy conditions control who can authenticate, not the permissions they may request. Separate Apps for different product, repository or privilege boundaries. Give each agent operation a separate job and fresh minimal token. Never hand credentials between agents, products, jobs or runs.

Protect the exact workflow and all code it runs with required review and branch rules blocking force pushes. Pin actions to reviewed full commit SHAs. Use isolated clean runners. Grant only the minting job `id-token: write`, with no unrelated steps. It permits OIDC requests, not resource writes. Restrict events in the App policy itself. Exclude fork code, untrusted artifacts, arbitrary inputs and indirect triggers such as `pull_request_target`, `issue_comment` and `workflow_run`. Require a policy-bound protected environment with reviewers for sensitive access or decline that design.

Keep tokens in memory within the job, using masked action outputs only in the consuming step's environment. No debug tracing, credential persistence, raw responses, chat, documentation, artifacts, caches or job outputs containing credentials. Record only time, product, run URL, initiating actor, App/installation identity, operation, target ID, decision, result and request ID when available in access-controlled run records. Link sanitized evidence from handoffs. Investigate unexpected activity against available GitHub audit records.

## Mandatory escalation

Security-boundary redesign, widened access, elevated permissions, production credential changes, destructive production operations and substantive privacy risk require explicit authorized approval. A passing test suite is not a security signoff.

When finding vulnerabilities, use private channels appropriate to the product; do not publish exploit details or sensitive production data in public issues.

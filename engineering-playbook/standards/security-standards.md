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

## Mandatory escalation

Security-boundary redesign, widened access, elevated permissions, production credential changes, destructive production operations and substantive privacy risk require explicit authorized approval. A passing test suite is not a security signoff.

When finding vulnerabilities, use private channels appropriate to the product; do not publish exploit details or sensitive production data in public issues.

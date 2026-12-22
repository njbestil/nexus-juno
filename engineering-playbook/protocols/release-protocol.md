# Protocol — Release and Deployment

## UAT and business acceptance gate

Include the canonical suite, exact release build/provider/environment, current progress and required owner approval in preflight. For final business acceptance, verify all mandatory cases have current human passes, blocking defects are resolved and required retesting is complete, with explicit Project Owner approval. AI QA, a closed Issue or 100% execution cannot grant this approval. Reassess cases after release/configuration changes under [UAT workflow](uat-workflow.md). UAT approval does not itself authorize a production deployment.

## Release preparation

DevOps reads product-specific runbooks, the exact Issues/PRs, environment constraints, branch protections, migrations, CI results and required approvals.

## Preflight checklist

- Target environment identified; exact commit/tag and change scope verified.
- CI and relevant tests checked; any failures/waivers explicitly documented.
- Secrets supplied through an approved secret manager or environment configuration, not committed to code.
- Configuration differences, feature flags, external services and availability assessed.
- Data backup/migration sequencing and compatibility reviewed if needed.
- Monitoring, health checks, smoke tests and rollback path specified.
- Security and access approvals verified.

## Authorization gates

- **Local/test/staging:** perform only actions allowed by current environment and user/tool permissions.
- **Production:** require **explicit user approval for the concrete deployment** (target environment and intended release). A generic `work on issue` instruction is not production authorization.
- **Destructive migration, secret rotation, permission elevation, irreversible cleanup:** require explicit approval even outside routine deployment.
- Respect protected branches and organizational release controls; do not bypass safeguards.

## Post-action record

Report environment, actual commit/tag, deployment/run reference, smoke-test evidence, observed errors, rollback state and follow-up Issues. Do not report a deployment as successful unless the deployment action and checks actually completed.

## Failure path

Stop unsafe rollout actions, preserve evidence, use authorized rollback/runbook steps, communicate the failure, and create/link remediation work through GitHub Issues rather than hidden task files.

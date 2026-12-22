# B2B Portal — continuous user acceptance testing

Canonical local suite: **D:/Developer/nexus-juno/engineering-playbook/products/b2b-portal/uat**. Product: [njbestil/b2b-portal](https://github.com/njbestil/b2b-portal); planning source: [B2B Portal Project 4](https://github.com/users/njbestil/projects/4). Prepared 2026-11-30 21:17:28 Asia/Dubai. Responsibilities: QA maintains scenarios/cases and readiness; PM coordinates scope/blockers; Engineer/DevOps supply verified environment/data; the Project Owner performs manual UAT and grants final business acceptance.

This initialized suite contains **90 mandatory manual cases across 20 business scenarios**. It covers current business Issue criteria plus explicit negative/edge/provider boundaries and hosted acceptance still requiring an approved environment. Preparation is complete as documentation; execution readiness is **Blocked**, with zero cases currently Ready for UAT. This does not mean 90 product defects exist. No human outcome has been supplied.

## Start here

1. Read [current progress and blockers](progress.md), then [private account/fixture setup](test-data.md). Four public synthetic account emails are listed there; no default password exists. Current main includes explicit demo provisioning (#171), unlike the old checkout discussed earlier in chat.
2. Engineer/DevOps prepare and verify the exact pinned target/environment and accounts. QA records applicable current internal results and marks the genuinely verified subset Ready for UAT in [master index](test-suite.md) and detailed cases.
3. The Project Owner selects a ready case, follows its numbered checkpoints and records actual per-step observations in [human results](test-results.md). Record build, provider, data IDs, case revision, timestamp and any defect. Keep blocked prerequisites separate from pass/fail.
4. QA maintains case/index projections and [progress](progress.md) from explicit human feedback. Preserve all runs. Relevant changes invalidate prior runs for retesting; do not rewrite history.
5. PM verifies all mandatory current passes and resolved defects/retests, then records the owner's explicit dated approval for the exact build/environment. Deployment is a separate authorization.

## Build and environment

- Target source: **55b57bfb7d25fc5189734240c360db9d68f2bd1d**, captured read-only from live main. Target case revision: **1**. [Source README](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/README.md).
- Current chat checkout: 4d386539ac08333af91ce4ab4abad1ad6ee8dd97; it was not updated to the target. Do not execute this suite against that old checkout and call it current-main acceptance.
- Intended local URLs: http://127.0.0.1:5173/login, API http://127.0.0.1:3000, Mock http://127.0.0.1:3001/mock-erp/v1. Actual availability/build identity: unverified; probes from this chat did not establish a successful environment. No hosted URL is known.
- Provider: explicitly record PostgreSQL or JSON from the actual selected store. Selection occurs at startup; runtime failure does not switch providers. JSON is one online writer and supports draft/assisted review paths, with successful ERP submission unavailable. Full submit/fulfillment E2E uses PostgreSQL.
- Current runbooks: [local development](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/local-development.md), [demo accounts](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/demo-accounts.md), [critical journeys](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/critical-end-to-end.md), [Render preparation](https://github.com/njbestil/b2b-portal/blob/55b57bfb7d25fc5189734240c360db9d68f2bd1d/docs/render-release-preflight.md). The suite author did not seed, migrate, provision secrets/accounts, run behavioral checks or deploy.

## Readiness gates

Each case needs five independently evidenced gates: actual implementation at the intended revision; applicable passed internal QA on that revision/provider; current accurate case instructions; usable verified accounts/fixtures; and available verified environment/routing/configuration. Closed Issues/merged PRs/old tests/healthy endpoints alone are insufficient. Current source inspection and structural case validation support preparation only. No case is marked Completed or Ready based solely on Issue state.

## Suite navigation

- [Master case index](test-suite.md) and [criterion-by-criterion traceability](requirements-coverage.md).
- [Scenario workflows](test-scenarios/auth.md); the master index links every scenario and detailed manual case in test-cases/.
- [Test data, private credential process and cleanup](test-data.md).
- [Evidence register and internal test mappings](evidence.md).
- [Append-only human execution/results](test-results.md).
- [Counts, formulas, provider breakdowns and readiness owners](progress.md).

Technical-only criteria are assigned internal QA obligations and enabling business journeys in the coverage file. New manual cases are verification of approved scope, not a duplicate backlog. GitHub remains the task/status source. Every human result starts Not Tested / Not executed by Project Owner; AI QA cannot become an owner pass. No earlier human history was present at canonical initialization.

## Maintenance

Apply [UAT standards](../../../standards/uat-standards.md) and [workflow](../../../protocols/uat-workflow.md) each relevant development/QA cycle. Preserve IDs; append change/retest history; update coverage/index/progress together. Keep the suite in this Engineering Playbook product folder; do not create another copy in an application checkout or the workspace-root products directory. Canonical files are local unpublished verification artifacts; no GitHub write or independent QA approval is claimed.

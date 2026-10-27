# Standard — Testing and Evidence

## Test layers

- **Unit:** logic, invariants, edge cases and error handling.
- **Integration:** actual module/repository/adapter contracts and persistence behavior as available.
- **API / contract:** successful and failed requests, validation, auth and backwards compatibility.
- **End-to-end:** critical user journeys when infrastructure and tooling support it.
- **Static checks:** product formatter/linter/typechecker/build pipeline.

Choose proportional coverage rather than forcing every layer for every change.

## Acceptance-based verification

Every applicable acceptance criterion needs a test, inspection or reproducible manual check. Include negative paths, duplicate requests, permissions, missing data and external failure modes when relevant. Protect against regressions with targeted tests.

## Evidence requirements

For each reported check include command/test name and a truthful status: **passed**, **failed**, **skipped**, or **not run**, with a reason for skipped/not run. Distinguish local, CI, staging and production results. A generated or theoretical test is not proof it passed.

## Test reliability

Prefer deterministic fixtures, isolated state, stable assertions and clear cleanup. Do not hide red CI, relax tests just to pass, or replace a failing check with unverified optimism. If required environments/services are unavailable, explain the coverage gap and gate accordingly.

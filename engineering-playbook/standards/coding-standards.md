# Standard — Code Quality

These are language-agnostic defaults; product-specific conventions and linters define concrete syntax.

1. **Scope:** change only what supports the Issue. Avoid unrelated refactors and speculative features.
2. **Clarity:** prefer explicit names, small cohesive units, straightforward control flow and business vocabulary.
3. **Boundaries:** keep transport/UI, domain/service logic and data/integration implementation responsibilities distinct according to the product architecture.
4. **Contracts:** honor API/schema compatibility; validate inputs at trust boundaries and return useful structured errors without exposing internals.
5. **Failures:** handle timeouts, retries, partial failure and idempotency intentionally where operations warrant them. Never suppress exceptions without a defined recovery path.
6. **Data:** preserve invariants, referential integrity, authorization scopes and transactional consistency. Avoid hidden global state and accidental N+1 queries.
7. **Dependencies:** reuse existing supported libraries before adding new ones; justify any new dependency or infrastructure cost.
8. **Observability:** use structured logging and error context where supported, but never log secrets or unnecessary personal data.
9. **Maintenance:** remove debugging leftovers, dead code and outdated comments. Update nearby docs only when behavior materially changes.
10. **Verification:** run the product's applicable formatter/linter/typechecker/build/test commands. Record what passed, failed, and was not run.

For frontend work, also follow [`frontend-standards.md`](frontend-standards.md): feature/component ownership, Tailwind styling reuse, and conditional classes with `clsx`.

Do not impose a specific language, framework, formatter or folder layout on a product that has already made those decisions. Apply shared frontend preferences through an agreed proposal when existing product decisions differ.

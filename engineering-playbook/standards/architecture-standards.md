# Standard — Architecture Decisions

## Principles

- Honor the established product architecture and source-of-truth boundaries.
- Separate concerns by business capability and use explicit interfaces where they reduce coupling.
- Favor reversible, incremental changes over broad rewrites.
- Keep data ownership and tenant boundaries explicit; revalidate dynamic business rules at critical transitions.
- Plan for compatibility, observability, failure modes, cost and testability.
- Do not add services, infrastructure or paid dependencies merely for architectural neatness.

## When an ADR is warranted

Create or update a product-repo ADR for significant database/model changes, public API contracts, integration ownership, auth/security boundaries, new infrastructure, deployment topology or irreversible migration choices. Routine implementation details can remain in a short Issue/PR design note.

## ADR minimum

```markdown
# ADR-XXX: <decision>
- **Status:** Proposed | Accepted | Superseded
- **Related Issue:** <owner/repo>#<number>
## Context
## Options considered
## Decision
## Consequences and risks
## Migration / verification
```

Do not mark an ADR **Accepted** before the necessary approval has actually occurred.

## Design review questions

- What owns each piece of data and business logic?
- What are the trust/tenant boundaries?
- How are backward compatibility and failures handled?
- What is the smallest design that satisfies the Issue?
- Can it be tested and safely operated with the product's budget and environment?

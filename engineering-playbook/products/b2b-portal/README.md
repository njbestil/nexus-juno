# Product Profile — B2B Portal

> Routing reference only. Verify live GitHub identity and settings before any write.

- **Application repository:** `njbestil/b2b-portal`
- **GitHub Project:** `B2B Portal` (resolve exact project ID/URL through GitHub before editing)
- **Project Status values:** `Backlog → Ready → In Progress → Review → Done`
- **Planning fields:** Priority, Epic, Phase, Estimate, Type, Release (use actual configured options)
- **Issue work IDs:** `B2B-001`, etc. are project tracking identifiers and must be searched/resolved to the actual GitHub Issue number; they are not equivalent to `#1`, etc.
- **Technology (baseline):** React/TypeScript frontend; Express/TypeScript API; mock ERP integration; shared contracts/validation/config packages. Verify current repo before relying on this.

## Source-of-truth boundaries

GitHub Issues/Projects control task metadata and workflow; the application repo controls implementation and architecture documentation. The external ERP/mock ERP abstraction owns ERP-designated data, while the portal must enforce company/tenant boundaries and user permissions.

## Where to read next

Read the application repo's `AGENTS.md`, current requirements and ADRs, and the specific Issue. Do not store a second task list here or presume a feature is ready because its tracking ID exists.

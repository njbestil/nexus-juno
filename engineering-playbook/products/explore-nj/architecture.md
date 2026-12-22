# explore-nj architecture

**Proposed · 19 December 2026** · [Product profile](README.md)

## Repository layout

Keep the existing playbook in place. Add the application and its packages alongside it in a pnpm workspace. The paths below describe the proposed design.

```text
nexus-juno/
├── apps/
│   ├── web/src/
│   │   ├── app/                 # React routes, layout and providers
│   │   ├── features/            # Home, assistant, knowledge and products
│   │   ├── components/          # Shared layout and controls
│   │   └── styles/              # Tailwind theme, base and focus styles
│   └── api/src/
│       ├── modules/             # Conversations, projects and source access
│       ├── middleware/          # Permissions, validation and errors
│       └── jobs/                # Index refresh and later GitHub sync
├── packages/
│   ├── core/                    # Product selection and engineering rules
│   ├── ai/                      # Context selection, model adapter and citations
│   ├── knowledge/               # Readers, indexing and retrieval
│   ├── integrations/            # Repository and GitHub adapters
│   ├── database/                # Schema and migrations
│   ├── contracts/               # Shared TypeScript API types
│   └── ui/                      # Reusable accessible components
├── engineering-playbook/
│   ├── agents/, protocols/, standards/, templates/
│   └── products/<slug>/         # Profile, proposed project.json and evidence
├── config/                      # Workspace, source and integration settings
├── infrastructure/              # Local Docker Compose services
└── docs/adr/                    # Architecture decisions after review
```

React, Vite and Tailwind provide the browser interface. An Express API owns file access, retrieval and model calls. Both use TypeScript. PostgreSQL stores conversations, source metadata and a rebuildable search index. pgvector supports semantic retrieval when an embedding provider is configured. This adds a local database dependency, so validate the benefit against keyword search before enabling embeddings.

## How a question reaches its sources

```mermaid
flowchart TD
    Web[Browser] --> API[Express API]
    API --> Scope[Resolve product and permitted sources]
    Scope --> Search[Search indexed passages]
    Files[Approved playbook and product files] --> Readers[Markdown, DOCX and XLSX readers]
    Readers --> Search
    Scope --> GitHub[Optional live GitHub reads]
    Search --> Context[Selected evidence with source IDs]
    GitHub --> Context
    Context --> Model[Configured AI provider]
    Model --> Check[Validate citation IDs]
    Check --> Web
    Search --> Viewer[Search results and source viewer]
    Viewer --> Web
```

Store the product, file revision, section or worksheet, case ID where applicable and refresh time with each passage. Refresh changed files and remove deleted or revoked content from search. Recheck access when opening a citation. Show missing or stale evidence directly in the answer.

## Connecting B2B Portal

Use the [existing profile](../b2b-portal/README.md) to verify product identity. The following is an example of a future sibling file named `project.json`. Paths resolve relative to that product directory.

```json
{
  "id": "b2b-portal",
  "name": "B2B Portal",
  "repository": "njbestil/b2b-portal",
  "githubProjectId": null,
  "sources": {
    "profile": "README.md",
    "meetings": "meeting-minutes/*.md",
    "requirements": "B2B_Portal_Requirements_and_Project_Plan_clean.docx",
    "uat": "uat/UAT-Test-Suite.xlsx"
  }
}
```

For each new product, validate its manifest against the workspace source policy, confirm the repository identity and preview the approved files before indexing. Resolve the GitHub Project ID separately before enabling live status. Registration alone grants no external access.

| Question | Authoritative evidence |
| --- | --- |
| Who reviews a change? | Shared role definitions and protocols |
| What was discussed? | Dated meeting minutes |
| Which cases passed human acceptance? | Current UAT workbook and execution history |
| What is implemented? | Connected product repository at a recorded revision |
| What is in progress now? | Live GitHub Issues and Projects when connected |

## Access and verification

Bind the first release to localhost. Restrict reads to approved paths, reject paths escaping the product root and exclude credential files, backups, temporary files and legacy UAT copies. Keep secrets server-side. Configure which excerpts may leave the machine before enabling external generation or embeddings. Treat retrieved text as evidence and keep execution permissions separate from role selection.

Before development, prepare the product UAT suite from approved criteria. Verify project isolation, credential exclusion, source refresh, missing evidence, citation accuracy and search without AI. Check keyboard navigation, mobile layout and unavailable integrations. Only the project owner records human acceptance.

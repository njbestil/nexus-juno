# explore-nj

**Product proposal · 19 December 2026**

Explore Nexus Juno gives the project owner one place to ask questions across Nexus Juno, explore individual products and check the sources behind each answer. The first product to connect is B2B Portal.

## Example journey

Select **B2B Portal** and ask **“What still needs my acceptance?”** Juno reads the current UAT workbook, separates cases ready for testing from blocked cases and links each finding to its sheet and case ID. A dated meeting note can explain a blocker. If the workbook is unavailable, Juno reports that gap. Live issue status requires a connected GitHub source.

## First release

- **Explore Nexus Juno** opens on the [galaxy interface](ui.md). Ask directly or select one of five engineering roles.
- **Conversation** supports follow-ups, dated citations and an optional engineering role. Automatic routing follows the [prompt routing protocol](../../protocols/prompt-routing.md).
- **Knowledge** searches approved documents and opens the cited section beside the answer. Search and browsing work without an AI provider.
- **Products** shows the selected profile, available sources and their last refresh time.

The proposed first release runs locally for one owner with read-only access to source material. The application stores its own conversations and index. Shared access, GitHub writes and delegated execution require separate design decisions.

## Product identity

| Item | Proposed location or status |
| --- | --- |
| Host repository | `njbestil/nexus-juno` |
| Shared instructions | [Engineering Playbook](../../AGENTS.md) |
| Design | [Architecture and integration](architecture.md) |
| GitHub Project and Issues | No linkage established in this proposal |
| Acceptance suite | Planned at `engineering-playbook/products/explore-nj/uat/UAT-Test-Suite.xlsx` before development |

## Delivery sequence

Start with the galaxy landing page and product discovery, then add document search and source viewing, followed by cited AI answers and conversation history. Later phases introduce live GitHub reads, meeting and UAT dashboards, then approval-controlled actions and a separately configured execution runtime.

The technology choices and external AI data policy remain open for review. This profile records the proposal. GitHub Issues and Projects will hold approved work and delivery status.

# Protocol — Meeting Minutes

## Purpose and trigger

Give the user an easy-to-read overview of the project's current position before the next batch of tasks. Explain what is working, what changed, what is being worked on, what needs attention, and what happens next. Include each participating agent's contribution in plain language.

The natural-language trigger is **`Meeting rundown for <project>`**. It is an instruction recognized through prompt routing, not a registered slash command.

Examples:

- `Meeting rundown for b2b-portal.`
- `Meeting rundown for b2b-portal before we start today's tasks. Include each agent's contributions, unfinished work, blockers, and recommended next steps.`
- `Meeting rundown for b2b-portal covering issues #12 and #18.`

Route the request to the Project Manager. Resolve the product profile and actual repository identity before interpreting Issue numbers. Ask for clarification only if the target cannot be resolved unambiguously. An explicit Issue filter limits the rundown; otherwise cover work since the previous meeting and unresolved work relevant to continuation. For the first meeting, state the inspected sources and coverage period instead of claiming a complete history.

## One file per meeting

Create exactly one file per explicit trigger at:

`products/<project>/meeting-minutes/YYYY-MM-DD_HH-mm-ss_meeting_minutes.md`

Resolve this path relative to the Engineering Playbook directory, not the active application repository. Use Asia/Dubai time (UTC+04:00) and a 24-hour clock. For example:

`products/b2b-portal/meeting-minutes/2026-10-29_09-30-00_meeting_minutes.md`

Use [`../templates/meeting-minutes.md`](../templates/meeting-minutes.md). Create the meeting-minutes directory when needed. Use the meeting start time and keep the filename stable for subsequent updates. If another meeting already uses that name, select the next available second without overwriting it. Every new explicit trigger starts a new file; a request to update an identified existing meeting updates that file.

Keep all agent contributions, decisions, evidence, outcomes, blockers, and continuation instructions in this single file. Do not create agent log files or meeting indexes.

## PM execution

1. Read the latest previous meeting by filename timestamp, including an unfinished meeting. Follow older references as needed to resolve outstanding context. If none exists, identify this as the first recorded meeting.
2. Inspect relevant Issues, PRs, GitHub Project state, repository changes, and available agent reports. Reconcile earlier claims with current evidence and record discrepancies. Do not treat a filename, chat summary, or agent report as proof of task completion.
3. Create the new file using the template. Lead with a short project overview, followed by progress by product area, changes since the previous meeting, agent contributions, matters needing the user's attention, and next steps. Show the current position as well as recent activity; state which areas could not be checked. An Issue-filtered rundown must clearly state that it covers only part of the project.
4. Summarize each participating agent/session's contribution: work performed, the outcome or benefit, and what remains. Record actual roles and session details in supporting references. Mark unavailable reports as **not reported**; do not infer participation or accomplishments.
5. Present the rundown in chat with a link to the saved file and identify unverified information. The trigger authorizes the local minutes record; it does not start recommended tasks, change GitHub statuses, or authorize remote messages.
6. If authorized work continues as part of the meeting, update the same file at meaningful milestones, handoffs, and session closeout. Before a later batch begins, review this record and current evidence again. Do not automatically create additional meeting files without a new trigger.
7. Give a short, ordered list of next steps with intended owners and anything needed before work can start. Put supporting links, technical evidence, record details, and precise continuation notes at the bottom of the same file.

## Plain-language reporting

- Write for the person overseeing the product. Use familiar words, short sentences, and concrete outcomes. Explain what a change means for customers, the business, or the next stage of work.
- Start with two or three sentences covering the current capability, main remaining work, and most important concern. Keep this overview before administrative details or technical references.
- Group progress by recognizable product features or business areas, such as customer access, product browsing, and ordering. Do not use Issue numbers or code module names as the only descriptions.
- Prefer "Customers can now browse products" over "Implemented the catalogue endpoint." Explain technical terms briefly only when needed to understand a decision.
- Keep each agent's contribution specific but brief: what they worked on, what they achieved or found, and what remains. Avoid repeating information across sections. Include only agents that participated.
- Make requests to the user explicit: what decision is needed, why it matters, what is affected, and who needs to respond. If none is needed, say "No decision is needed from you at this time." Briefly include important decisions already made and their reasons.
- Distinguish "built," "tested," and "available to users." Describe blockers and their impact without exaggeration. Do not invent completion percentages, delivery dates, or "on track" claims without an agreed scope and schedule supported by evidence.
- Keep commands, file paths, commit references, detailed test results, and precise technical handoff notes in supporting references at the bottom, only where useful. Summarize material failures and uncertainties in the main overview too; do not bury concerns that affect readiness or a user decision.
- Explain uncertainty simply, for example: "The engineer reported this is finished, but testing has not confirmed it yet." Use the same plain-language approach in the chat rundown.

## Contributions and ownership

- Each participating agent supplies specific work performed, findings and outcomes, files/artifacts, Issue/branch/commit/PR references, decisions with rationale, verification commands and results, unfinished work, blockers, and the exact continuation action and intended owner.
- The PM is the single writer responsible for consolidating reports. Agents supply contributions through the available authorized handoff channel; do not concurrently edit the meeting file. This protocol does not require spawning agents or authorize messaging other chats.
- One running agent may perform several roles; identify those roles in its contribution and keep session identifiers in supporting references. Do not imply independent agents or independent QA merely because different role definitions were used.
- Distinguish PM-verified evidence, agent-reported outcomes, proposals, and unknowns. Record failed checks and checks not run, with reasons. Link evidence rather than copying full backlogs or tool transcripts.
- Preserve earlier outcomes. Append timestamped corrections with reasons when facts change. Record the last-updated time. Close the meeting when its rundown is consolidated; closing a meeting does not establish that its Issues are Done. Leave an explicit continuation note if interrupted.

## Source-of-truth and access boundaries

GitHub Issues remain authoritative for scope and acceptance; GitHub Projects remains authoritative for planning/status. Minutes provide historical context and supplement required Issue/PR handoffs, ADRs, and completion evidence. They do not create a parallel task tracker or waive approval gates.

If GitHub, a repository, or an agent report is unavailable, record the sources actually inspected and the limitations. Continue the rundown with available evidence; never fabricate remote checks, updates, or reports. If the central minutes path is inaccessible, report that restriction and provide the content in chat, explicitly stating that it was not saved; do not silently create an alternate log elsewhere.

Do not include secrets, credentials, sensitive payloads, or unnecessary personal data.

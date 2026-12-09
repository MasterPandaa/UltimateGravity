---
name: jira
description: "[Unified Atlassian & Enterprise Suite] Complete Jira workitems, Confluence PRDs/spaces, Bitbucket code reviews, team rollups, and enterprise knowledge graph search via twg CLI."
---

# Atlassian Teamwork Graph (Jira & Enterprise Suite)

## Core Capabilities (Unified Companion Clusters)
1. **Jira Workitems & Sprints**: Query issues, transitions, boards, duplicates, and cleanup merged work (`twg-jira`, `twg-jira-resolve-merged-work`).
2. **Confluence Docs & Knowledge**: Pages, PRDs, whiteboards, database tables, and space bootstrap (`twg-confluence`, `twg-space-creation`).
3. **Engineering & Code Review**: Multi-repo dependency search, CI/CD pipeline status, and PR reviews (`twg-code-review`, `twg-engineering-work`).
4. **Enterprise Search & Context**: Deep iterative knowledge search and cross-repo context discovery (`twg-agentic-search`, `twg-context-discovery`).
5. **Operational Health & Incidents**: On-call handoffs, PIR root-cause analysis, and reliability audits (`twg-operational-health`).
6. **Responsibility & Rollups**: Code owner routing, sprint rollups, decision readiness, and artifact publishing (`twg-responsibility-routing`, `twg-status-rollups`, `twg-artifacts`).

## Core Rules
- **Ground Context**: Resolve Jira, Confluence, Bitbucket, JSM, Assets, Slack, and Drive links via `twg` CLI before guessing.
- **Routing**: Follow `references/ROUTING.md` to choose between `resolve`, `search`, `context`, and `responsibility`.
- **Full CLI Guide**: Read `references/playbook.md` for setup, auth, and command syntax.

## References (1-Hop)
- `references/playbook.md` — Read when checking `twg` CLI setup, auth profiles, flags, or error recovery.
- `references/ROUTING.md` — Read when selecting between `resolve`, `search`, `context`, and `responsibility` subcommands.
- `references/HELP.md` — Read when discovering `twg` companion skills or unknown CLI command options.
- `references/OUTPUT.md` — Read when parsing `twg` JSON envelopes, projections, or output file paths.
- `references/USER-IDENTIFIERS.md` — Read when resolving assignees, team hierarchies, or ambiguous account IDs.
- `references/KNOWLEDGE-IDENTIFIERS.md` — Read when selecting Jira/Confluence/Bitbucket entity selectors.
- `references/ASSETS_GRAPH.md` — Read when querying JSM Assets or teamwork knowledge-graph relations.
- `references/inferred-teams.md` — Read when inferring owning squads or collaboration clusters.

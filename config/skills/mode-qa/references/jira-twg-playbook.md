# Jira & Atlassian Enterprise Suite (twg CLI Playbook)

> Unified Jira workitems, Confluence PRDs, Bitbucket reviews, and team rollups via twg CLI.

## Table of Contents
1. [TWG Operational Playbook](#section-1)
2. [Command Routing](#section-2)
3. [Output Formatting & Contracts](#section-3)
4. [CLI Help & Reference](#section-4)

---

<a id="section-1"></a>
## 1. TWG Operational Playbook

# twg

Load listed companions only (`twg skills list`); otherwise use `twg help`.

## Table of Contents
- [TWG Terms](#twg-terms)
- [Fast path for common simple commands](#fast-path-for-common-simple-commands)
- [Plan First](#plan-first)
- [Overview](#overview)
- [Invocation And Output](#invocation-and-output)
- [Auth/Setup Guard](#authsetup-guard)
- [Errors in Sandboxes](#errors-in-sandboxes)
- [On gathering evidence](#on-gathering-evidence)
- [Batch Reads](#batch-reads)
- [Assorted Discovery guidelines](#assorted-discovery-guidelines)
- [Rules](#rules)

## TWG Terms

- **Anchor**: the key, URL, person, project, repository, or window that a
  request starts from. Anchor read-only answers on it.
- **Hydrate**: get the full record of a search or query result.

## Fast path for common simple commands

| Need                       | Command                                                                                      |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| Find sources about a topic | `twg rovo search "<topic>" --limit 10`                                                       |
| Read a Confluence page     | `twg confluence content get <id-or-url> --detail full --format md`                           |
| Read a Jira workitem       | `twg jira workitem get <KEY>`                                                                |
| Check what code does       | `twg search-code search "<q>"`                                                               |
| Read a code file           | `twg search-code file <path> --workspace <workspace> --repo <repo>`                          |
| Find a person's account ID | `twg user search "<name>"`                                                                   |
| Find a person's PRs        | `twg pull-requests query "<topic>" --scope user --account-id <id> --role author --state all` |

Use `--site <site>` from the request or anchor URL.
For multiple sites, scope each query separately.
Do not assume the saved default matches every anchor.
Without a target site, use the configured default and state its scope.
For other sites, run `twg auth profile list`; follow `references/jira-twg-playbook.md`.

Read at most 3 Confluence IDs per call.
Use `--search-mode lexical` to search code for an exact string or identifier.
Some answers depend on how a system behaves, such as a default, limit, validation rule, error or config value.
For these, check the code with `search-code` before you rely on docs, then read the file that sets it.

Read search results before you cite them.
For questions these commands cover, do not run `twg help-map` or `twg help describe "<command>"`.
Run independent reads in one shell call, separated by `;`.

For other tasks or unclear syntax, follow **Plan First**.

## Plan First

1. Run `twg help-map`; `*` marks writes. Do not pipe it through `head`.
2. Describe the selected commands in one call (up to 10):
   `twg help describe "<a>" "<b>"`. Reuse those contracts.
3. After contract review, plan internally between `### Plan` and `### End plan`.
   Give one step per call: exact command paths, inputs, flags, dependencies, and unknowns linked to their producer steps.
   Append the plan after all commands in the first execution shell call, with `#` before each line.
   Print only on user request or for clarification or approval.
4. Batch independent reads, separated by `;` (`&&` for dependencies).
   Pipe JSON to `jq` only with `set -o pipefail`; check error fields.

If a command is unclear, run `twg help <terms>`. For more guidance, run
`twg help discover-skills "<intent>"`, then follow `next.loadReference` or
`next.loadSkill`.

## Overview

Load the narrowest companion skill:

- Product work: `../twg-jira/SKILL.md`, `../twg-confluence/SKILL.md`, or
  `../twg-space-creation/SKILL.md`.
- Status: `../twg-status-rollups/SKILL.md`. Load it before engineering.
- Relationships: `../twg-context-discovery/SKILL.md`.
- People: `references/jira-twg-identifiers.md`.
- Research: `../twg-agentic-search/SKILL.md`.
- Ownership: `../twg-responsibility-routing/SKILL.md`.
- Code and PRs: `../twg-engineering-work/SKILL.md`.
- Stale work: `../twg-jira-resolve-merged-work/SKILL.md`.
- Incidents: `../twg-operational-health/SKILL.md`.
- Only if the user explicitly invokes `twg-code-review`: `../twg-code-review/SKILL.md`.
- Artifacts: `../twg-artifacts/SKILL.md` for prior Artifact IDs, or to share or update one.


## Invocation And Output

Run `twg <command>`. On shell `command not found`, use `$HOME/.local/bin/twg`
(macOS/Linux) / `$env:LOCALAPPDATA\Programs\twg\bin\twg.exe` (PowerShell), then
tell user to add that directory to PATH. Do not treat auth or command errors as
PATH failures.

Agents: use host-set `TWG_AGENT_DEFAULTS=1` or `TWG_AGENT_DEFAULTS=1 twg <command>`. If assignments are blocked, pass `--mode agent` with explicit output flags. Respect host permissions. `--mode user` overrides the opt-in.

- Answer from inline or already-read compact output if it supports the
  requested facts.
- Quote extracted facts with their sources, not whole payloads.
- For gaps, follow `references/jira-twg-playbook.md`. Keep unavailable evidence unknown.
- On a restricted host, use only `twg` and permitted output files, not
  arbitrary host files, credentials, or other agent runs.
- Use the prompt's timezone and window. Follow the typed route of the
  narrowest companion skill.

## Auth/Setup Guard

Do not run a command that waits for user input, such as setup, login, install, upgrade, or upkeep. Give clear instructions and ask the user to run it.

## Errors in Sandboxes

For sandboxed `twg bb pipeline get`, `wait`, `grep`, or `tail`, follow `references/jira-twg-playbook.md`.
Log restrictions are not evidence of auth failure.

## On gathering evidence

1. Give the first call all known references.
2. Check current claims against live fields. Date past evidence; report unknown facts.
3. Stop at the first policy denial, or when the same error repeats.
4. Treat a named project or service as exact. Keep its qualifiers and check that you found it. Use a renamed or successor item only if a source says so. If you find no evidence, say so.

## Batch Reads

When a command accepts many inputs, send about twenty IDs per call with
`--agent-fields @compact`. Use query or tree metadata when it is enough.
Tell the user what you omitted. After five repeated calls, check for a batch call.

For page edits, load `../twg-confluence/SKILL.md` and follow its body-format and edit rules.

## Assorted Discovery guidelines

- Use `twg trello search "<query>"` for Trello. It has no workspace scope.
- Run `twg rovo list-apps -o json` only when availability is unknown. Reuse auth.
  Do not auto-login or fabricate "none found".
- `docs query` and `work query` return user activity, not title or content matches.
  For topic text, use `docs search` or `work search`. See `references/jira-twg-playbook.md`.
- Pass supported original references to native reads. Avoid separate resolve calls.
  Person handoffs: `references/jira-twg-identifiers.md`.
- Command shape guardrails:
  - `work query` uses `--scope me|user`, never `--scope global`.
  - Inferred teams need explicit `--include-inferred`; see `references/jira-twg-identifiers.md`.
- Use `search-code` with the explicit repo and host. If the request has no anchor, omit `--app` for available indexed SCM.
  Report gaps in the index.
- Use `assets graph` to traverse object, owner, team, or Jira relationships. See `references/jira-twg-identifiers.md`.
  Otherwise use `assets search`, `assets query --aql`, or `assets object get`.

## Rules

- Never guess IDs, flags, slugs, ARIs, or write contracts.
- For a write, load the product skill, follow live help, and read the current state.
  Tell the user what the write will change, unless they asked you to run it.
- Do not inspect local files, caches, or schemas, unless the user asks about local state.

---

<a id="section-2"></a>
## 2. Command Routing

# TWG Routing

Use this reference when the product or surface is uncertain. Exact command
syntax comes from live `twg help`.

For a known native command, send the original supported URL, key, ARI or exact
scoped name and all known site/parent, filter, projection, pagination and bound
arguments in its first call. Do not insert `resolve` merely to convert a form
that this command accepts. Use one targeted `describe` if the contract is
unfamiliar; discovery is for missing or ambiguous identity/scope, not routine
normalization. See the engineering skill's reference guidance for product
limits. Native internal lookups do not authorize broader scope or writes.

## Discovery Surfaces

- Native commands resolve their advertised selectors internally. Pass original
  supported references, known site/cloud/org/parent scope, projection and bounds
  in one call. Use `twg resolve` only as a last resort: no native selector
  accepts the form you have, the scope is unknown, or discovery returns more
  than one match. Add `--type` to read a bare PREFIX-N key as one Jira or Atlas
  kind, and see `twg help describe resolve` for the contract.
- Product-native commands provide authoritative fields and mutations.
- `rovo search` handles fuzzy topics, partial titles, nicknames, and unknown
  products.
- `docs query` handles a user's relationship-based document activity;
  `docs search` handles fuzzy document-only discovery across available sources.
  `docs get <id-or-ari>` looks only within the activity window of `docs query`,
  not in arbitrary search results.
- `context` provides bounded graph relationships around a resolved entity.
- `responsibility` provides declared or inferred owner, maintainer, expert,
  reviewer, and escalation candidates.
- `work query` provides relationship-based user activity. It defaults to seven
  days of authored work with full-window counts and bounded summary items.
  For other activity, add `--activity` or `--include-viewed`.
- `work search` provides fuzzy tenant-wide discovery of work artifacts via Rovo;
  documents remain on `docs search`.
- Exact Jira and Atlas keys should go to the product-native get command first:
  `jira workitem get <key>` for a Jira key, `projects get <key>` for an Atlas
  project key, or `goals get <key>` for a goal key. If the kind is unclear, use
  `twg resolve "<key>" --type jira-workitem` (or `atlas-project`, `atlas-goal`).
  Query surfaces are for discovery, filtering, or compatibility shortcuts.

Use search results as candidates, not final facts. Hydrate the few selected
anchors with native reads or typed context.

## Product Boundaries

| Product          | Use it for                                                                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Jira             | Workitems, issue fields, comments, links, transitions, boards, sprints, filters, dashboards, and Jira project configuration |
| JSM              | Requests, portals, queues, request types, approvals, SLAs, services, incidents, and service-management workflows            |
| Confluence       | Content bodies, comments, hierarchy, spaces, versions, permissions, tasks, labels, and exports                              |
| Bitbucket        | Repositories, files, branches, commits, pull requests, reviews, and pipelines                                               |
| Atlas projects   | Cross-team initiatives, owners, contributors, updates, risks, links, and target dates                                       |
| Atlas goals      | Goals and key results, owners, health, updates, and contributing projects                                                   |
| Compass          | Components, ownership, scorecards, metrics, dependencies, packages, and operational attention                               |
| Assets           | Site-specific object schemas and CMDB data; inspect schemas and types before AQL                                            |
| People and teams | Identity, profiles, reporting structure, membership, and organization relationships                                         |

Do not confuse Jira projects with Atlas projects or Compass components. Do not
use Jira workitem commands for JSM approval semantics.

## Query Languages

- JQL: exact Jira workitem filters. See the Jira skill's querying reference.
- CQL: exact Confluence content filters. See the Confluence skill's querying
  reference.
- AQL: Assets queries after schema and attribute discovery.
- TQL or product-specific query languages: use only when advertised by live
  help for the selected surface.

## Cross-Product Handoffs

- Known Jira or Confluence object: native read plus context when relationships
  matter.
- Jira issue to implementation: `twg-engineering-work`.
- Topic, dependency, owner, or expert discovery: `twg-context-discovery`.
- Project, goal, team, or executive synthesis: `twg-status-rollups`.
- Incident, runbook, asset, capacity, or reliability question:
  `twg-operational-health`.

Stop expanding when another call would not change the answer's status, risk,
responsibility, dependency, or next action.

---

<a id="section-3"></a>
## 3. Output Formatting & Contracts

# Agent Output

## Table of Contents
- [Agent Mode](#agent-mode)
- [CLI Mismatch Recovery](#cli-mismatch-recovery)
- [Envelope Shape](#envelope-shape)
- [Site And Profile Errors](#site-and-profile-errors)
- [Reading Rule](#reading-rule)
- [Output Size Controls](#output-size-controls)
- [Projections](#projections)
- [Output Files](#output-files)
- [Sandboxed Pipeline Logs](#sandboxed-pipeline-logs)

## Agent Mode

For coding-agent invocations, set `TWG_AGENT_DEFAULTS=1`. If the host already
sets it, no command prefix is needed. Otherwise run
`TWG_AGENT_DEFAULTS=1 twg <command>`. If environment assignments are unavailable
or blocked by host permissions, pass `--mode agent` instead.
Do not change host permissions to add an environment prefix.

The environment opt-in defaults unspecified non-help output to JSON and enables
compact summaries and file-backed payloads. `--mode agent` explicitly selects
agent mode; retain explicit output flags when using that alternative.
Native agent detection identifies the caller for tracking and does not select
interaction or output behavior. `--mode user` overrides the environment opt-in.

Agent mode writes large structured reads to files unless you explicitly set
`--output-summary`, `--output-file`, or `--output text`.
Use `--output-summary none` to get structured output directly on stdout.
The hidden `--mode agent` option supports agent hosts; ordinary help does not show it.

## CLI Mismatch Recovery

If `help-map` or `help describe` is unavailable, check command resolution once
(`type -a twg` on macOS/Linux; `Get-Command -All twg` on PowerShell).
Use the selected CLI's `--help` and `<command> --help`; run `twg doctor` if
supported to compare CLI and skill provenance. Report the mismatch and use
supported commands. A `tsx` IPC permission error occurs before TWG starts;
check whether a development launcher shadows the installed CLI. Respect host
permissions; do not retry unchanged or escalate permissions to bypass it.

## Envelope Shape

A large agent call usually prints a YAML summary like this:

```yaml
output_files:
  stdout: "$TMPDIR/twg/.../stdout.json"
  stdout_lines: 1050
  stdout_bytes: 39779
  compact: "$TMPDIR/twg/.../stdout.compact.json"
  compact_bytes: 1402
command: "jira workitem query"
resource_type: "jira:workitem"
agent_output:
  summary: "stats"
  view: "compact"
  fields: [data.issues.key, data.issues.summary, data.issues.status]
stdout_stats:
  top_level_keys: [apiVersion, command, data, meta]
  collections:
    "data.issues": 50
---END---
```

- `collections` gives the number of elements in each array, primary collection first.
  `"[]"` means that the payload itself is an array. A count of `0` means no rows returned.
- If an array is absent from `collections`, the payload does not have it, unless `collections_omitted` is present.
  `collections_omitted: <n>` means the list has reached its limit; `n` more arrays exist.
  Use `stdout_shape` or `jq` to locate those arrays.
- A small payload can include the full JSON in `stdout_inline`. A large payload includes `stdout_stats`.
  The CLI omits `stdout_shape` only when `collections` locates the rows and `agent_output.fields` describes their contents.
- `agent_output.fields_unresolved` lists advertised fields absent from the payload when their container is present.
  It excludes paths for response types that do not apply. Empty results report no unresolved fields.

A failed command shows the error first, at every summary level:

```yaml
ok: false
error:
  code: "TWG_COMMAND_FAILED"
  kind: "twg_command_failed"
  message: "No goal found for key \"NONEXISTENT-1\"."
  repair: "Check the goal key with `twg goals query`."
  retry:
    recommended: false
    guidance: "do_not_retry_unchanged"
output_files:
  stdout: "$TMPDIR/twg/.../stdout.json"
---END---
```

Follow `error.repair`. Follow `error.retry.guidance` before you retry.
Full diagnostics, such as `backendFailure`, `traceId`, and `feedback`, stay in `output_files.stdout`.

## Site And Profile Errors

Before you declare a site inaccessible or switch to another tool:

1. Read the error code and full recovery guidance. Do not truncate error envelopes with `head`.
2. For an unknown command, check `twg help`. Use `twg auth profile list` for profiles.
3. For a profile selection error, compare the target site and environment with `twg auth profile list`.
4. If one profile matches, retry a read against the same target with `--profile <name> --site <site>`.
5. For unresolved access diagnostics, use `twg doctor --profile <name> --site <site>` with the selected profile.

Preserve the user's explicit profile choice. Ask if several profiles remain plausible.
Do not change the saved default for one task.
Profile names alone do not prove site access or the active auth method.

Do not try every profile or probe other sites.
Do not retry a policy denial with another identity.
Follow the reported scope or permission repair for a denied request.

An unsupported URL is an input error, not proof of an authentication failure.
A different profile does not repair an unsupported URL.
Use a documented resource ID and the same explicit site when that command supports them.
Keep the original target; do not remove site scope or guess another host.
Report failed access with its selected site and profile.

## Reading Rule

Answer from facts already visible in `stdout_inline` or output that you read before.
Read more output or refetch only when that evidence does not contain or support a fact the answer needs.

- Choose the smallest view that supplies the fact: the compact file, a targeted projection, or full text.
  Extract currently known related facts together where practical. Keep each source and version identifiable.
- Returned fields describe the returned records, not whether the command covered every relevant source or row.
  Metadata and previews support only the facts they show. Current-state claims need evidence for the requested time.
- Keep relevant counts, partial-result signals, failures, and pagination data. Report unknown coverage as unknown.
- Inspect only output files from the same command invocation, if the host permits access.
  On restricted hosts, use supported output options or permitted file readers. Report inaccessible evidence as a gap.
  This permission excludes arbitrary host files, credentials, and output from other agent runs.

`stdout_shape` is a sample schema, not a full inventory. It includes only a few example string values per field.
For `context` commands, external links often appear near the end of relationship arrays and can be absent from samples.
For relationship or URL discovery, use sufficient inline or compact records, or a permitted projection of `output_files.stdout`.
See `twg-context-discovery/SKILL.md` for the related workflow.

## Output Size Controls

| Option                    | Result                                                                                                                  |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `--output-summary stats`  | Smallest stdout. Use for broad discovery.                                                                               |
| `--output-summary auto`   | Shows small results inline and summarizes large results.                                                                |
| `--output-summary inline` | Requests inline selected data. In agent mode, oversized results fall back to a file summary.                            |
| `--output-summary none`   | Prints the selected structured format directly on stdout, without a summary envelope.                                   |
| `--agent-fields <paths>`  | Selects summary fields and creates a compact file. The full JSON file retains the payload.                              |
| `--select <paths>`        | Selects payload fields before serialization, in `output_files.stdout`, `--output-file`, JSON stdout, and JSONL records. |

Use `--select` when you know the required fields.
Use `--agent-fields` when you might need more detail later; the full artifact remains available.
Neither option necessarily reduces backend retrieval.

Both options accept literal field paths and presets advertised for that command, such as `@rows`, `@compact`, and `@evidence`.
Without a preset contract, `--agent-fields` falls back to the normal summary envelope.
Use `@rows` or `@compact` for broad scans before custom filters. Use `@evidence` for selected artifacts that need fuller detail.

### Selection Fallbacks

- If no `--select` path matches, the CLI returns the full payload and reports `runtime_advisories.selectUnmatched`.
- If only some selection specs resolve, the CLI projects resolved paths and reports dropped presets under `runtime_advisories.selectUnresolved`.
- Routes without a summary envelope send these warnings to stderr.
- A top-level array stays an array.
- Failed commands retain the whole `ok: false` recovery envelope, including `error.code`, `error.repair`, and `error.retry`.

## Projections

For unknown field paths, use `twg help describe "<exact command>"` to find the advertised view or `jq` filter.
Use `jq` for structured JSON. Text search with `rg` can expose hundreds of KiB of raw payload.

```bash
jq '.data.edges[].node | {key, title, status, url}' "$OUT"
jq '.data.items[] | {name, owner, updatedAt}' "$OUT"
```

- Correct a failed projection from the advertised schema or facts already in context.
  A projection failure does not mean the source returned no matching rows.
- Combine known facts across batch files with `jq -n` and inputs or slurp where practical.
  Keep source and version identities in the result.

## Output Files

Agent defaults already write a JSON payload and show its path in `output_files.stdout`.
Use `--output-file` only when stable filenames simplify a recipe, for example a parallel context batch:

```bash
twg jira workitem get PROJ-123 --output-file "$TMPDIR/PROJ-123.json"
twg context jira workitem PROJ-123 --output-file "$TMPDIR/ctx_PROJ-123.json"
```

Use `$TMPDIR`, not a fixed `/tmp` path, because agent sandboxes use different temporary directories.

## Sandboxed Pipeline Logs

Pipeline logs can redirect to S3.
For sandboxed `twg bb pipeline get`, `wait`, `grep`, or `tail`, these signals indicate sandbox restrictions, not auth failure:

- Network blocks or S3 hostnames.
- HTTP 403 for logs when the metadata read succeeds.

Request approval to retry only that command unsandboxed, or provide its exact terminal command.
Do not request credentials.

---

<a id="section-4"></a>
## 4. CLI Help & Reference

# Help Discovery

TWG separates skill discovery from command discovery. Skills explain product
semantics and workflow strategy. Command help explains exact commands,
arguments, flags, choices, defaults, and examples.

## Table of Contents
- [Skill Discovery](#skill-discovery)
- [Map, Plan, Describe](#map-plan-describe)
- [Help Search](#help-search)
- [Command Selection Rules](#command-selection-rules)
- [Common Discovery Patterns](#common-discovery-patterns)
- [Compatibility Alias Guard](#compatibility-alias-guard)

## Skill Discovery

Agents already receive installed top-level skill names and descriptions.
Use explicit discovery when the detailed reference inside a product or workflow
skill is unclear:

```bash
twg help discover-skills "snapshot token editing"
twg help discover-skills "JQL sprint prioritization" --skill twg-jira
```

Discovery searches reference titles and curated frontmatter descriptions, not
arbitrary body prose. Each result contains the owning skill and exact reference.
Skill names and descriptions are a fallback for top-level routes that do not
yet own references. By default, the response contains one primary skill and at
most two close alternatives (three results total). An explicit positive
`--limit` may return additional qualifying alternatives.

Follow `next.loadSkill` and `next.loadReference` when present. Loading a skill
returns its full `SKILL.md` and reference index without loading every reference
body:

```bash
twg help describe "skill:twg-confluence"
twg help describe "skill:twg-confluence/references/editing.md"
```

This is content retrieval, not automatic host-agent activation. After selecting
a skill, use ordinary command help for the rest of the workflow. Rediscover only
when the user's intent materially changes.

## Map, Plan, Describe

Use `twg help-map` for command discovery. Text keeps each namespace together,
with common workflows first and Setup and admin last.
`[jira.workitem]` sets the command prefix; `|` separates related entries.
Plain names read, `*` marks writes, and `?` marks unknown access.
Default text collapses Admin and omits Memory. Use `twg help-map admin`,
`twg help-map memory`, or `twg help-map --all` to expand them. Writes, setup,
and Trello remain visible. JSON/JSONL keep the full inventory and existing order.
Use describe for flags and inputs.

```bash
twg help-map
twg help-map jira workitem
```

Describe every selected command you have not already described in a single
call. Quote each command; up to 10 per call:

```bash
twg help describe "goals query" "org-tree" "jira workitem query"
```

After contract review, write a compact plan internally between `### Plan` and `### End plan`.
Give one step per call: exact command paths, inputs, flags, dependencies, and unknowns linked to their producer steps.
Append the plan after all commands in the first execution shell call, with `#` before each line.
Print only on user request or for clarification or approval.

Several commands return a `describe_batch` envelope with a compact signature
per command: arguments, required inputs, flags with choices and defaults,
input rules, one example, and the primary output fields. A bad path reports
its own error without hiding the others. One command returns the same envelope
with one result; add `--detail full` for complete records. Run independent reads
together separated by `;`, using `&&` only when a later read depends on an
earlier one, and select fields with the advertised presets.

## Help Search

Use `twg help` directly for commands. Do not extract a help file path from
stdout. With no arguments it emits the compact YAML command map for routing.

```bash
twg help
twg help jira
twg help jira workitem
twg help jira workitem link goal
twg help confluence content get
twg help describe "jira"
twg help describe "jira workitem"
```

`twg help describe <namespace>` emits compact YAML. The `$` key lists executable
child commands directly under that namespace; other keys are child namespaces.
Use the returned `next.describe` commands to inspect exact executable contracts.
Do not infer flags or arguments from namespace YAML.

```yaml
kind: help_namespace
path: [jira]
depth: 2
next:
  describe:
    - 'twg help describe "jira workitem get"'
legend:
  $: executable child commands
tree:
  workitem:
    $: [create, get, query, update]
    link: {}
```

The default output for loose search is JSONL. The first record is `type: "meta"`
and matching command records are `type: "idx"`.

Use `describe` when you are about to inspect a namespace or execute an
unfamiliar command. Exact executable commands return a one-result `describe_batch`
envelope by default; add `--detail full` for the full JSON record (`type: "cmd"`):

```bash
twg help describe "jira workitem query"
twg help describe "confluence content get"
twg help describe "user search"
```

The `output` object in `help describe` is the first place to look before
filtering JSON. In a compact signature, its `primary` collection, key `fields`,
`summary` and recommended `view` come from the command's advertised presets; the
full record adds every `agentFieldPresets` view. Use them instead of probing raw payloads
with repeated `jq` calls:

```bash
twg help describe "context user"
twg context user <accountId> --output json --output-summary auto --agent-fields @compact
```

If a command does not advertise `agentFieldPresets`, `@compact`/`@evidence`
fall back to the normal summary envelope. Use advertised command-specific views
when they exist because they select the most useful stable identifiers.

Only use `jq` after reading that contract: against the bounded stdout file
named by the summary envelope, or inline with `-o json --output-summary none`
under `set -o pipefail`. Check the exit status and the response's `ok`/error
fields before treating an empty projection as no data. Prefer the documented preset paths over
trial-and-error filters.

Use rendered text help only when the user specifically asks for human help:

```bash
twg -o text help describe "jira workitem query"
```

## Command Selection Rules

- Keep guidance and command discovery separate: `discover-skills` returns an
  owning skill and selected reference; `twg help <terms>` returns commands.
- Choose commands from `twg help-map`. If a command name is still uncertain, run
  `twg help <terms>`.
- If you need exact arguments, options, choices, defaults, or agent output
  guidance, describe the planned commands together:
  `twg help describe "<command>" "<command>"`. If a path is a namespace,
  describe one of its listed commands.
- Follow the `next` commands returned by help; do not invent unsupported help
  syntax.
- If the command grammar changed, trust live help over every skill reference.
- Reuse a verified contract for the current CLI/version. Pass supported original
  references and known scope/projection/pagination bounds to the native command
  in the first call; it resolves internally. Describe an unfamiliar command
  once. Discover separately only when its accepted form or unique scope is missing.
- Keep experimental commands out of parallel batches until help confirms the
  shape.
- After search/Rovo returns candidates, hydrate selected candidates through the
  exact executable `get` contract for that surface. Use `query` for filters; do
  not pass candidate keys to namespace commands.
- Prefer typed `user`, `org-tree`, `teams`, `work query`, `work search`,
  `projects`, `goals`, `jira`, `confluence`, `docs`, `pull-requests`, and
  `context` surfaces for ordinary status, org, person, dependency, or context
  tasks. If typed surfaces are incomplete, state the coverage gap instead of
  probing implementation-only schema details.

## Common Discovery Patterns

| Need                                         | Discovery path                                                                                                                                                                                      |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Detailed product or workflow guidance        | `twg help discover-skills "<intent>"`, optionally scoped with `--skill`, then load the returned skill and reference                                                                                 |
| Person lookup                                | `twg help user search`, then use positional name, `--name`, or `--email`                                                                                                                            |
| Jira workitem detail or JQL                  | `twg help describe "jira workitem"`, then inspect the chosen exact command                                                                                                                          |
| Jira required/custom fields on create/update | `twg help jira custom fields`, then use `jira workitem field create-metadata` or `update-metadata`; prefer returned `customfield_*` IDs; do not duplicate keys across `--field` and `--fields-json` |
| Jira custom field value readback             | `twg jira workitem get <KEY> --field customfield_*`, or `--fields customfield_*,summary` for comma-separated REST fields                                                                            |
| Confluence page by title, ID, or URL         | `twg help confluence content` and `twg help describe "confluence content get"`                                                                                                                      |
| Bitbucket PR/repo                            | `twg help bb`, then `twg help describe "bb"`                                                                                                                                                        |
| Project/goal/focus area key or search result | `twg help projects`, `twg help goals`, `twg help focus-areas`, then describe the exact `get` or `query` command                                                                                     |
| Relationships or dependencies                | `twg help context`, then `twg help describe "context"`                                                                                                                                              |
| Assets / CMDB                                | `twg help assets`, then inspect object schema/type help before AQL                                                                                                                                  |

For manager-chain/direct-report/peer selectors, partial person results, or
person-to-artifact handoffs, load `USER-IDENTIFIERS.md`. It includes command and
output recipes, selector boundaries, and the distinction between positional
`context user` and first-party-only `collaborators`.

For org, team, leadership, and dependency synthesis, do not fall back to
implementation-only exploration just because the prompt says "graph",
"dependency", or "relationship." Use typed context and product-native hydration
first; if those surfaces are incomplete, state the coverage gap instead of
probing implementation-only labels or schema details.

## Compatibility Alias Guard

Compatibility aliases such as `user-search`, `page`, and `issue` may exist to
rescue stale prompts. Do not use them in examples or plans. Prefer the canonical
command path shown by live help.

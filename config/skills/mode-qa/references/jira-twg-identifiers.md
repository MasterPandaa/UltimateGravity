# Jira & Atlassian Identifiers, Assets Graph & Teams

> Reference guide for resolving Atlassian ARIs, user identifiers, inferred teams, and asset graphs.

## Table of Contents
1. [Knowledge Identifiers](#section-1)
2. [User Identifiers](#section-2)
3. [Inferred Teams](#section-3)
4. [Assets Graph](#section-4)

---

<a id="section-1"></a>
## 1. Knowledge Identifiers

# Knowledge selectors

Reuse an applicable contract from the current CLI/version. When unfamiliar,
read one targeted describe. Supply the original supported reference and all
known site/cloud/org/parent scope, fields, limits and cursors in the first
native call; the SDK resolves internally and shares pending lookups within
that invocation. Internal HTTP reads are not additional harness model turns.

- Confluence content selectors accept advertised IDs, matching ARIs and URLs.
  Exact titles additionally require `--reference-space` (space ID/key/ARI/URL/name).
  Use native batches for several known pages. Inspect ordered failures.
- Confluence space selectors accept IDs, keys, matching ARIs/URLs or exact names
  in the selected site. Docs/Rovo space filters use the same space selectors.
- Atlas project/goal gets accept repeatable `--id` as well as existing positionals:
  keys, UUIDs, matching ARIs/Home URLs and exact selected-site names.
- Focus gets accept repeatable `--id` and existing ARI forms. UUID/Home URL
  resolution uses the selected Focus workspace; exact names require a site.
- Talent position get accepts position keys, UUIDs, ARIs/Home URLs. `--worker`
  instead accepts a person reference and requires exactly one complete position;
  multiple positions require an explicit position selector.

Forms differ by resource; use the actual command contract. Display names of
new resources are values to create, not selectors. Review/task/template/macro/
export handles, group/access-class/role IDs and raw query text keep their native
contracts. Embedded target conflicts, ambiguous matches, missing scope or
incomplete lookup stop dispatch. Separate discovery only when a reference cannot
uniquely identify the intended resource. Never choose the first fuzzy result,
probe another tenant, or rewrite JQL/CQL/TQL/RQL automatically.

Code is optional. Planning, authoring, confirmation and auth guidance remain
unchanged. No token or turn savings are measured by selector fixture tests.

---

<a id="section-2"></a>
## 2. User Identifiers

# User Identifiers And Hierarchy Handoffs

Keep the IDs, site, and time window that a command returns, and reuse them. Replace placeholders
with returned values. Check focused `twg help describe "<command>"` for availability.

[Routes](#routes) · [Hierarchy](#hierarchy) · [Actor sets](#exact-actor-sets) ·
[Partial results](#partial-results) · [Context/collaborators](#context-and-collaborators)

## Table of Contents
- [Routes](#routes)
- [Ambiguous Names](#ambiguous-names)
- [Hierarchy](#hierarchy)
- [Exact Actor Sets](#exact-actor-sets)
- [Partial Results](#partial-results)
- [Context And Collaborators](#context-and-collaborators)

## Routes

1P = Atlassian identity, not employment class or workstream;
3P = `IdentityThirdPartyUser` ARI.

| Intent | Command / selector | Handoff or boundary |
| --- | --- | --- |
| Immediate manager | `user manager --identifier` | 1P requester; manager may be 1P or 3P |
| 1P direct reports, one level | `user direct-reports --account-id` or `people describe '<aaid>' --direct-reports` | No 3P gate needed; check facet status |
| 1P reporting subtree, all levels | `org-tree --account-id --down-only --depth` | One tree query, not recursive direct-report calls; disclose depth/coverage limits |
| 1P ancestors | `org-tree --account-id --up-only` | Also `--name`/`--email`; no `--identifier` |
| Mixed manager chain | `user manager-chain --identifier --depth 1–4` | `data.managers[]`: `identifier`, `actorIdentifiers` |
| Mixed direct reports | `user direct-reports --identifier` | `data.directReports[]`; mixed identities |
| Mixed reporting peers | `user peers --identifier` | `data.manager`, `data.peers[]`; excludes subject |
| Activity | `work/docs/meetings/videos query --identifier` | AAID, `IdentityUser` ARI, or gated 3P ARI |
| Conversations/mentions | `context user '<identifier>'` | One positional identity; narrow 3P coverage below |
| Collaborators | `collaborators --account-id '<aaid>'` | 1P subject; ranking, not reporting peers |

For 1P-only requests, use 1P routes directly; do not probe mixed routes first.
Do not reconstruct a reporting subtree by querying each person's direct reports.
Org activity uses tree/batched rollups, not per-person activity loops.

- Reporting routes require enriched availability. Mixed chains, peers, identifier
  reports, and 3P queries also require `twg_cli_third_party_identity_queries` for
  the authenticated caller/tenant, not the queried person. Native 1P manager
  lookup needs no 3P gate; its fallback does. Login alone does not enable it.
- Never evade denial through account/site/gate/env changes or substitute 1P-only
  coverage for mixed results.
- Never mix canonical, legacy, or actor selectors; fabricate an ARI from an email;
  put 3P ARIs in `--account-id`; or substitute the caller.
- `user get` has no `--identifier`; `user bulk-lookup` rejects 3P ARIs. Keep
  returned identities instead of naming them through unsupported profile lookups.

## Ambiguous Names

If a name matches several people and one of them is in `twg collaborators --limit 50`,
do not stop to ask. Answer for that candidate, and list the others at the end.

## Hierarchy

```bash
twg user get --site '<site>' -o json
twg user manager --identifier '<returned-data.accountId>' --site '<site>' -o json
twg work query --scope user --identifier '<manager-identifier>' --activity all --since 14d --site '<site>' -o json
```

| Manager response | Downstream `--identifier` |
| --- | --- |
| `data.managerIdentifier.ari` present | That exact 3P ARI, even if `data.manager` is null |
| Otherwise `data.manager.accountId` present | That 1P AAID |
| Neither present in a successful response | No manager returned; stop this handoff |

| Returned evidence | Say | Do not infer |
| --- | --- | --- |
| Null profile, manager identifier present | “No 1P profile returned”; query the identity | No 1P account exists; identity unqueryable |
| Document relationship + update date | “Document updated; personal activity date unknown” | Personal activity date, authorship, impact |

Empty 1P facets or `org-tree` ancestors do not exclude a 3P manager; check `user manager`.

First-party hierarchy: `--down-only` retrieves descendants; `--up-only` retrieves
ancestors. Choose descendant depth for the requested scope; disclose any remaining
boundary or partial result rather than claiming an unlimited tree.

For org-tree counts, calculate locally from the saved full `stdout.json`, not
rendered bullets or `stdout.compact.json`. With `--include-counts`, use an
available local JSON tool; this Node example checks the returned tree:

```bash
node - '<saved-stdout.json>' <<'JS'
const r = JSON.parse(require('node:fs').readFileSync(process.argv[2], 'utf8'));
const root = r.data.tree;
const walk = n => [n, ...n.directReports.flatMap(walk)];
const nodes = walk(root);
const counts = {
  immediateReports: root.directReports.length,
  descendants: nodes.length - 1,
  totalPeople: nodes.length,
};
const subtreeCount = root.subtreeCount === undefined && counts.immediateReports === 0
  ? 0 : root.subtreeCount;
if (new Set(nodes.map(n => n.accountId)).size !== nodes.length ||
    subtreeCount !== counts.descendants ||
    r.meta.resultCount !== counts.totalPeople) throw Error('Roster counts disagree');
console.log(JSON.stringify(counts));
JS
```

Copy computed totals consistently into the answer; `subtreeCount` excludes the
root. On disagreement, disclose it rather than guessing or refetching. For
one-level reports, calculate `data.directReports.length` instead. Empty child
arrays mean no further reports **returned**, not independently verified leaves.
Coverage describes returned sources, not independent directory completeness.
Active, selected, and discarded reconciliation rows differ; report their counts
without inventing discard reasons or historical status.

```bash
twg org-tree --account-id '<aaid>' --down-only --depth '<depth>' --include-counts --site '<site>' -o json
twg org-tree --account-id '<aaid>' --up-only --site '<site>' -o json
twg user direct-reports --account-id '<aaid>' --site '<site>' -o json
twg people describe '<aaid>' --direct-reports --site '<site>' -o json
```

Mixed-identity hierarchy, when advertised and enabled:

```bash
twg user manager-chain --identifier '<person-id>' --depth 2 --site '<site>' -o json
twg user direct-reports --identifier '<person-id>' --site '<site>' -o json
twg user peers --identifier '<person-id>' --site '<site>' -o json
```

Chain depth defaults to 1; `data.truncated: true` means more levels, not
incomplete actor sets. Reports/peers cap at 25 logical people. Overflow,
ambiguity, cycles, or incomplete scans fail closed; never shrink the roster to bypass them.

## Exact Actor Sets

Pass one logical person's complete `actorIdentifiers[].ari` set in one call:

```bash
twg docs query --actor-identifier '<actor-ari-1>' --actor-identifier '<actor-ari-2>' --since 14d --site '<site>' -o json
```

- Supported by work/docs/meetings/videos queries, even when hidden from help.
  Without an actor set, use canonical `--identifier` on those queries.
- Maximum 25 actors; deduplicate exact ARIs only. No same-email re-expansion,
  merging people, dropping aliases, or per-alias queries.
- Never combine with `--identifier`, `--account-id`, `--assignee`, `--participant`,
  topic search, or `--include-viewed`. Unsupported on context, collaborators, and artifact get.

## Partial Results

`docs query` without `--first` scans pages automatically. Manual pagination
(`--first`) and partial scans include `data.pageInfo`; complete automatic scans omit it.

| Evidence | Action |
| --- | --- |
| Exit 3 / `meta.partial` / `meta.failures` | Keep usable data; disclose failed/uncovered sections and people |
| Policy/organization denial | Stop that route; neither empty evidence nor proof the identity gate is off; no unchanged retry or automatic relogin |
| Docs automatic scan: exit 0, no partial/truncation signal, no `data.pageInfo` | Requested scan complete; do not rescan merely to obtain pagination metadata |
| Docs manual page: `data.pageInfo.hasNextPage: true`, no partial signal | Continue with its returned cursor; preserve exact person/actors, site, window |
| Docs manual page: `data.pageInfo.hasNextPage: false`, no partial signal | No further pages for this query |
| Docs partial/truncated scan | Follow `meta.failures` recovery guidance; resume only with a returned safe cursor |
| Missing pagination metadata in manual mode or an unknown contract | Pagination completeness unverified; do not invent a terminal page |
| Empty/partial/access-limited results | Describe scope and gaps, not “this person did no work” |

```bash
twg docs query --identifier '<person-ari>' --since 14d --site '<site>' -o json
twg docs query --identifier '<person-ari>' --since 14d --first 100 --after '<returned-cursor>' --site '<site>' -o json
```

Docs rows are `data.documents[]`. Never invent cursors; report unfinished pagination.
Scan completion covers the requested scope (from `--after`, if supplied), not
complete source indexing or permissions. Missing metadata alone is not a reason to retry.
Work defaults to authored activity; use `--activity all` for broader coverage.
Other people's viewed history is unavailable. Attribute roles from returned
relationships; counts do not prove impact.

## Context And Collaborators

Check `context user` help for 3P support; absence is a capability gap, not permission to coerce an AAID.

```bash
twg context user '<returned-3p-ari>' --since 14d --detail summary --site '<site>' -o json
twg collaborators --account-id '<verified-aaid>' --limit 10 --site '<site>' -o json
```

| 3P context contract | Returned value |
| --- | --- |
| Relationships | `user_member_of_conversation` → `ExternalConversation`; `user_mentioned_in_message` → `ExternalMessage` |
| Subject | `data.object.ari` preserves input; type `IdentityThirdPartyUser`; no alias expansion |
| Summary | `data.relationshipSummary[]`: `relationshipName`, `count`, `targets[]` |
| Full detail / continuation | `data.relationships[]` / `data.pagination`, not docs' `pageInfo` |

Membership alone does not establish recent activity. Keep collaborators separate from
reporting peers; preserve IDs/scores. Names or ID formats prove neither identity
equivalence nor distinctness. Never infer providers from opaque IDs or treat scores
as confidence without a documented definition. Collaborators and PR queries require
1P subjects; see `../../twg-status-rollups/references/personal-work-summary.md` for PRs.

---

<a id="section-3"></a>
## 3. Inferred Teams

# Inferred Teams

Default teams commands return canonical TeamV2 teams. Use inferred teams only when
the user explicitly asks for inferred teams, project/space-backed teams, or gives
an inferred-team ID from a previous result.

- Query canonical teams: `twg teams query --query <query>`.
- Include inferred teams: `twg teams query --query <query> --include-inferred --site <site>`.
- Follow up on an inferred team: pass the returned `teamIdForFollowUp` to
  `twg teams get <teamIdForFollowUp> --include-inferred --site <site>` or
  `twg teams members list <teamIdForFollowUp> --include-inferred --site <site>`.
- Follow-up IDs are first-class InferredTeam workspace ARIs:
  `ari:cloud:graph-store::inferred-team/workspace/<workspaceId>/<teamId>`.
  They require `--include-inferred` on `teams get` and `teams members list`.
- Inferred teams are project/space-backed semantic handles (JiraProject or
  ConfluenceSpace), not canonical teams. Treat fields such as
  `semanticType: "inferred_team"`, `backingEntityType`, `backingEntityAri`,
  `backingEntityKey`, `backingEntityName`, `backingEntityUrl`,
  `traversalRelationship: "inferred_team_collaborates_on_inferred_project"`,
  and `fallbackReason: "include_inferred"` as provenance.
- `--include-inferred` cannot be combined with `--all` because inferred teams
  are member-scoped.
- Inferred lookups require a resolved site context (`--site` or configured site).
- Path tier stays Basic for `teams`. `--include-inferred` is a
  `[Paid: Enriched]` opt-in (may consume credits). Billing stays on the
  command path (no separate inferred event); backend Cypher costing covers the
  inferred pathway without reclassifying canonical teams reads as paid.

---

<a id="section-4"></a>
## 4. Assets Graph

# Assets Graph — Early Intercept

Use `assets graph` **only when the task needs a relationship traversal** —
connecting two or more entities (object→owner, object→team, Jira issue→object) or
filtering one entity by a related one. For a single-type lookup, an attribute read
on a known object, or a keyword find with **no hop**, stay on `assets search` /
`assets query --aql` / `assets object get` — do **not** fetch the graph schema or
call `connections`; those need no schema download, so they are faster and are the
right default when the shape is not relational. When a traversal *is* needed,
reach for it first (before `assets search`/AQL for discovery) and aim for **one**
`connections` call covering the whole requested path — adding hops is free, adding
commands is not.

The downloaded schema is the source of truth. Take every type, relationship,
and field name **from it** — never from `assets search`, AQL, or the prompt's
wording verbatim.

1. **Fetch the schema once, to a file.**
   `twg assets graph schema -o json --output-file /tmp/assets-schema.json` (add
   `--workspace <id-or-ari>` / `--site <site>` for a non-default workspace). Use an
   absolute path so re-runs reuse it. It is large — piping to stdout truncates into
   invalid JSON — so always `--output-file` and `jq` the file (cached ~24h). This
   *is* discovery: do **not** `help describe` the graph subcommands first.
   Once you know the nouns, scope reads with `--node <name>` (repeatable, fuzzy):
   `twg assets graph schema --node "Maruti Suzuki" -o json` returns just that type
   plus its relationships — prefer it over re-`jq`-ing the whole file.
2. **Match each noun to an exact type `name`.** Nouns rarely match verbatim
   ("Maruti Suzuki Cars" → `Maruti Suzuki`, "Hyundai cars" → `Hyundai`). Enumerate
   and match — never `assets search`/AQL to find a type:
   `jq -r '.data.nodes[].name' file` (also `.data.staticNodeTypes[]` and
   `.data.staticNodeAliases|keys[]`). Match case-insensitively, substring both
   directions, and on the distinctive token after dropping qualifiers/plurals.
   **Never dump the whole schema to stdout** — do not `jq '.data.nodes'`,
   `.data.relationships`, or a whole-object projection *with `metadata`* to the
   terminal (that alone can be >1 MB and burns the context). `jq` only the fields
   you need (`.name`, keys), filter to the resolved type
   (`jq '.data.nodes[]|select(.name=="Maruti Suzuki")' file`), or use
   `schema --node`; route any broad projection to another `--output-file`.
3. **Pick the relationship for every hop from the schema; pass one `-r` per hop**
   (path order, or `--relationships r1,r2,...`). `relationships[]` = dynamic edges
   (any Assets endpoint); `staticRelationships[]` = static product↔product edges
   (e.g. `IdentityUser`→`ConfluencePage`); `JiraIssue`↔`AssetsObject` = the static
   bridge `jira-work-item-links-assets-object`. Omitting `-r` on a pair with
   multiple edges is a hard failure in agent mode — pick up front.
4. **People→team uses `AtlassianUser`/`AtlassianTeam`** via the static edge
   `atlassian_user_is_in_atlassian_team`. `IdentityUser` aliases `AtlassianUser`, so
   `… IdentityUser AtlassianTeam -r <owner-rel> -r atlassian_user_is_in_atlassian_team`.
   `IdentityTeam` has **no** membership edge.
5. **Execute the whole path:**
   `twg assets graph connections <t1> <t2> … -r <r1> -r <r2> --execute -o json`
   (`--execute` required in agent mode; `--show-cypher` to inspect; `--direction
   out|in|any`; `--optional-hop <n>` for OPTIONAL MATCH).
6. **Filter / timebound in the same call** with `-w "[N:|rN:]field[op]value"` (`N` =
   0-based node index, default 0; `rN` = hop N's relationship metadata; ops
   `= != > >= < <=`). Use the **exact graph field name, bare** (read
   dynamic-node fields from `nodes[].metadata`) — not the AQL name (`Updated`/`Created`
   hard-fail here). Node timestamps are `createdAt`/`lastUpdated`; edges expose the
   same two. **Identity and product nodes are keyed by `ari`, not `id`.** For a
   rolling window, precompute the absolute cutoff (ISO dates auto-wrap in
   `datetime()`), e.g. `-w "0:lastUpdated>2026-07-22"` or `-w "r0:lastUpdated>2026-07-22"`.

**Rows hydrate supported product types inline.** Confluence pages/blogposts, Jira
issues, Loom videos, and Atlas goals/projects come back with display fields
(name/title, key, url, status, updated) already on the row — read them, no
follow-up `content get` / `workitem get` needed. **Assets objects (cmdb) and users
are not hydratable** (OAuth scope) and return id/ARI only; get those names with
the product-native command (`assets object get`, `resolve`, `user search`), one
batched call per type (repeat `--account-id` / pass multiple ids), not one per row.
Because a cmdb object can't be hydrated, **any path that includes a dynamic Assets
node returns id-only for the whole row** (hydration is skipped, not failed) — so
Assets-anchored paths always need a product-native lookup for the object names.
`--no-hydrate` forces id-only everywhere.

**Trust the tool's self-correction.** A wrong type surfaces
`Unknown graph node type "…". Did you mean: …?`; a missing edge lists reachable
targets. Act on those hints — do not fall back to `assets search` or client-side joins.

**AQL is the helper, not the enemy.** Where the graph path can't answer — a bounded
object/attribute fact, or object recency (`Updated > now(-10d)`, AQL's attribute
names) — use one `twg assets query --aql "<AQL>"`. A time window alone is never a
reason to leave `connections` — use `-w` (step 6). `assets search` is only a
shallow name lookup: for owner/attribute work inspect the schema/object type
first, then batch `assets query`/`assets object query` with repeated
`--account-id` rather than one call per object.

Split into multiple commands only when a single one is truly impossible: a
non-linear shape (branch/cycle), or a hop with no edge in
`relationships[]`/`staticRelationships[]`/the Jira bridge (pick a different
intermediate type). Path length, static/product hops, and time windows are not
reasons to split.

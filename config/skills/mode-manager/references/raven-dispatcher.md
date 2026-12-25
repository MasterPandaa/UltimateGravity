# Raven Multi-Agent Execution Plane

Multi-agent coordination protocol inspired by EverMind-AI Raven ("The Harness of Harnesses"). Partitions complex engineering goals across Antigravity Tri-Role specialists while strictly isolating context and preventing concurrent file edit collisions.

---

## 1. Core Invariants
- **Collision-Free Partitioning**: Target files are divided into mutually disjoint sets per specialist role.
- **Context Bleed Barrier**: Raw subagent logs remain inside isolated subagent contexts (`Workspace: 'branch'`); only synthesized deliverables return to the main loop.
- **Mandatory Step 0 Gate**: Injects canonical skill ingestion blocks before subagent file access.

---

## 2. Native Subagent Dispatch Workflow
Use Antigravity's native `invoke_subagent` (for isolated specialist roles with `Workspace: 'branch'`) or `run_workflow` (for deterministic parallel fan-outs) with explicit disjoint file ownership and machine-verifiable acceptance criteria.

---

## 3. Evidence & Acceptance Gate
- Subagent file sets must have zero overlap ($\text{Set}_A \cap \text{Set}_B = \emptyset$).
- Subagents run in isolated workspace (`branch` or `share`).
- Synthesis eliminates raw terminal outputs, reporting verified exit codes and diffs only.

---

## 4. Orchestration Decision Heuristic & Swarm Brief Contract

- **Primitive Selection (Avoid Sequential-Parallel Penalty):** Parallel multi-agent teams drop $-39\%$ to $-70\%$ on sequential planning steps and $\approx -30\%$ on overlapping files; `/swarm` also consumes $4\text{--}5\times$ single-agent quota. Route deliberately:
  - **Sequential / Tightly Coupled Edits** $\to$ **Solo Mode** or **Orchestrator**.
  - **Same Steps on Repeat** $\to$ `/run-workflow` (typed schema, no cross-talk).
  - **One Hard Bug or Race** $\to$ `/boost` (depth over breadth).
  - **Broad Disjoint Lanes** $\to$ `/swarm` (named workers + `@verifier` on shared board).
  - **Multi-Day Milestones** $\to$ `/teamwork` (fresh-successor handoffs + audit gates).
- **4-Part Swarm Brief Contract:** Every worker brief must explicitly state: (1) `OWNS` (exact paths/packages), (2) `MUST NOT TOUCH` (forbidden paths/APIs), (3) `DONE MEANS` (executable command or observable check, never vague adjectives), and (4) `"without deleting assertions"`. Require **repo-relative paths + 1-based line numbers** for all read-only audit findings.
- **Operational & Host Guardrails (Windows 8GB RAM):**
  - **Read-Only First:** Run a read-only investigation swarm on unfamiliar repositories before launching a writing swarm.
  - **Land-Before-Kill:** Removing a worker deletes its `share`/`branch` working copy; always land/merge changes before `kill`.
  - **8GB RAM Concurrency Cap:** Limit concurrent build/compiler/headless-browser workers to $\le 2$ simultaneous executions (`max_parallel_workers <= 2`) to prevent RAM exhaustion and disk thrashing; verify exact tool names in `.agents/agents/*.md` frontmatter so custom subagents never hang.
  - **Heavy-Command Serialization Lock:** Serialize heavy `install`, `typecheck`, or compiler builds across parallel workers (never run concurrent dependency installs or full typechecks simultaneously on 8GB RAM), and remove ephemeral worktrees (`git worktree remove`) before turn-end checkpoints.
  - **Research Track Budget & Straggler Cancellation** (from `google-gemini/demolab`): Decompose broad surveys into 3–5 non-overlapping sub-questions (cap 2–3 on heavy/slow models) with an 8–12 search/tool step budget per track, primary-source verification, and cancel stalled stragglers once the majority tracks finish.

---

## 5. Model-Tier Routing & Thinking-Effort Discipline

Match model tier and thinking effort to task complexity instead of defaulting every subagent call to a heavy parent model:

| Task Archetype | Recommended Model / Mode | Effort & Notes |
| :--- | :--- | :--- |
| **Deep Long-Horizon Planning / Multi-File Migration / Security Audits** | `Gemini Carbon` (`Medium`/`High`) or native `Orchestrator (Carbon)` | Defaults to `Medium`; `XHigh` is unsupported. |
| **Complex Daily Coding / Refactoring / Plan & Verify** | `Gemini Neon` (`High`) or native `Orchestrator (Neon)` | Step down to `Medium`/`Low` on straightforward tasks to avoid over-reasoning. |
| **Bounded Subagent Execution / Extraction / Batch QA / Scraping** | Explicit `Model` override to `Gemini Helium` (`Low`/`Medium`) or `Gemini Hydrogen` (`Low`/`Medium`) | Keep agent profiles at `model: inherit`; set `Low`/`Medium` explicitly since `Hydrogen` defaults to `High` thinking. |
| **Browser Subagent** | Platform default (`flash`) | Keep default unless the user explicitly requests another model. |

- **Bounded Worker Contract**: Fast workers (`Helium`/`Hydrogen`) must receive explicit output schemas/fields and minimal exposed file/tool scope.
- **Static Prefix Ordering**: Place shared reference contracts before dynamic per-task inputs to preserve implicit prompt caching.
- **Shared Context Budget**: Thinking tokens, tool calls, and output share the active context budget with inputs; compact at milestone checkpoints before heavy reasoning turns.


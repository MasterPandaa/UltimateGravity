---
name: antislop-code
description: "[Surgical Coding & Anti-Complexity] Enforces minimal surgical edits, surfaces hidden assumptions, and prevents over-engineering. DO NOT USE for fullstack domain architecture (use clean-code-fullstack)."
license: MIT
---

# Karpathy Guidelines & Anti-Overengineering Guard

> Invariant: Surgical simplicity over speculative bloat. Bias toward caution and zero dead code.

## 1. Think Before Coding
- State assumptions explicitly; never pick silently when multiple interpretations exist.
- Surface tradeoffs upfront; push back pro-actively if a simpler, safer approach exists.
- **CS Rigor Over Vague Prompting (arXiv:2603.14133)**: Reject unconstrained, informal "vibe coding". Direct AI mutations through formal Computer Science invariants: explicit schema contracts, input/output boundary conditions, transaction boundaries, and deterministic error states. High-precision written specification predicts zero-regression code.

## 2. Simplicity & Anti-Overengineering (Stop-That-Shit Axioms / `/antislop-code`)
- **Minimum Necessary Code**: No unrequested features, no single-use abstractions, no speculative configurability.
- **Zero Code Slop**: Never write narrative comments restating *what* code does (explain *why* only), never leave fake `// TODO` stubs, and never wrap impossible edge cases in defensive `try/catch` blocks.
- **No Unprompted Checksums/Hashing**: Never calculate, output, or persist SHA256/MD5 hashes unless demanded.
- **Strict Scope Locking**: A localized bug fix must never reformat whole files, reorder keys, or add unsolicited docs.
- **Python Stdlib-Shadowing Guard**: Never name project scripts `numbers.py`, `math.py`, `statistics.py`, `random.py`, or `types.py` — they silently shadow stdlib and break NumPy/SciPy imports.

## 3. Surgical Changes (Anti-Band-Aid & Anti-Anchor)
- Target edits precisely to prevent diff regressions; never copy legacy debt or anti-patterns.
- **Codebase Overrides Instructions (arXiv:2610.30571)**: When repository instructions/docs conflict with the working codebase, the active codebase patterns and passing tests take precedence over stale instruction files.
- **Anti-Band-Aid Hard Gate**: Never slap patches over rotten architecture; refactor touched root seams cleanly.
- Clean up orphans: remove imports, variables, or functions rendered unused by your mutation.

## 4. Goal-Driven Execution & Bounded Verification
- Transform requests into verifiable goals (reproduce deterministically -> surgical fix -> verified clean run).
- For UI changes, do not rely solely on compiler output; verify live browser rendering and 4 UI states.
- **Bounded Verification Ceiling**: Cap verification at 1–2 targeted rounds. Never spin in infinite re-verification loops that burn token budget without new evidence.

## 5. Autonomous Ratchet Loop & Deep Investigation
- **Overnight Ratchet (`/goal`)**: follow `references/autonomous-ratchet-loop.md` (steering via `program.md` -> atomic edit -> bounded scalar benchmark -> git ratchet / hard revert).
- **Deep Architecture & Intent Anchoring**: read `references/deep-architecture-investigation.md` and `references/intent-anchoring-and-anti-rogue-armor.md` before cross-module refactors.

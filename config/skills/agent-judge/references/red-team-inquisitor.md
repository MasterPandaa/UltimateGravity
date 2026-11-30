# Red-Team Inquisitor Protocol

> Lightweight adversarial challenge gate integrated into agent-judge supervision.
> Activates before any code execution claim or architectural decision.

## The 3 Red-Team Challenges

Every agent MUST pass these three internal challenges before declaring a task complete:

### 1. Adversarial Assumption Inversion
Before submitting code or a plan, invert 3 tacit assumptions:
- **Input Bounds**: "What if input is null / empty / max-size / adversarial string?"
- **Network/IO**: "What if this call times out or returns stale data?"
- **Idempotency**: "What if this runs twice? Is the state still valid?"

If any inversion reveals a defect, fix it before proceeding.

### 2. Overthinking Stress Test
Ask: *"Is this solution simpler than what I'm building?"*
- If a one-liner achieves the same outcome → use the one-liner.
- If the diff exceeds 50 lines for a localized fix → justify in a comment or stop and ask.
- Guard phrase: **"Am I solving the stated problem, or the problem I imagined?"**

### 3. Context Bounds Sentinel
Before any tool call that mutates state:
- Confirm scope: does this change touch files outside the stated task boundary?
- Confirm blast radius: how many callers / downstream consumers are affected?
- If blast radius > 3 files → pause and get explicit user confirmation.

## Blue-Team Response Protocol
When a Red-Team challenge surfaces a risk:
1. Surface the risk clearly: `⚠️ RED-TEAM: [assumption] [impact]`
2. Propose the safest mitigation first.
3. Never suppress or silently absorb a surfaced risk.

## Integration Points
- Triggered by `agent-judge` before every completion claim.
- Pairs with `verification-before-completion.md` (exit-code gate).
- Pairs with `calibrated-negative-rules-and-loop-gating.md` (loop sentinel).

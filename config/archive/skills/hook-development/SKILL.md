---
name: hook-development
description: "[Automation Hook & Pre-Command Gate Engine] Standardized lifecycle orchestration for assistant hooks (hooks.json) and deterministic context injection. DO NOT USE for application runtime business logic."
---

# Hook Development

The definitive hook engineering and lifecycle automation suite for autonomous AI coding agents. Hooks provide deterministic, zero-token overhead intervention points across agent sessions, enabling programmatic enforcement of safety gates, automatic context injection, and background task synchronization.

---

## Non-Negotiable Core Rules & Hook Safety Gates

### 1. Deterministic Execution & Strict Timeouts
- **Enforce Hard Timeouts**: Every lifecycle hook must declare a strict execution timeout (maximum 5–10 seconds). Never allow a hook to hang indefinitely or wait on interactive stdin.
- **Fail-Closed on Security Hooks**: If a pre-execution security or verification hook exits with a non-zero code, the intercepted tool call must be aborted immediately.

### 2. Stream & Context Overhead Hygiene
- **Minimal Stdout Emission**: Hooks should execute quietly. Only emit structured context strings to stdout if the specific hook event is designed for context injection.
- **Diagnostics to Stderr**: All internal hook logging, execution timestamps, and telemetry must be routed to stderr or file logs.

---

## Hook Lifecycle Events & Operating Modes

| Event Trigger | Timing | Primary Purpose | Example Use Case |
|---|---|---|---|
| **`pre_tool_call`** | Immediately before tool execution | Intercept arguments, enforce safety gates, validate parameters. | Block `git push --force` or unparameterized SQL queries. |
| **`post_tool_call`** | Immediately after tool returns | Capture outputs, check for errors, trigger automated follow-ups. | Auto-run linter or test suite after file edit. |
| **`session_start`** | Session initialization | Inject environment state, verify authentication tokens. | Run `mcp-auth-keeper.js` or check 1Password vault status. |
| **`session_end`** | Session termination | Teardown temporary resources, clean up stale worktrees. | Prune dangling worktrees and temporary scratch files. |

---

## Standard Configuration & Reference Implementations

### 1. Canonical `hooks.json` Specification
```json
{
  "version": "1.0",
  "hooks": [
    {
      "id": "gate-git-destructive",
      "event": "pre_tool_call",
      "matcher": { "tool_name": "run_command", "argument_pattern": "git.*push.*--force" },
      "command": "node scripts/hooks/block_force_push.js",
      "timeout_ms": 3000,
      "action_on_failure": "ABORT"
    },
    {
      "id": "post-edit-linter",
      "event": "post_tool_call",
      "matcher": { "tool_name": "edit_file" },
      "command": "python scripts/hooks/auto_lint.py",
      "timeout_ms": 5000,
      "action_on_failure": "WARN"
    }
  ]
}
```

### 2. Hook Script Implementation Pattern (Node.js)
```javascript
// scripts/hooks/block_force_push.js
const rawArgs = process.env.TOOL_ARGUMENTS || "{}";
try {
  const args = JSON.parse(rawArgs);
  const command = args.CommandLine || "";

  if (command.includes("--force") || command.includes("-f")) {
    console.error("🛑 HOOK GATE: Force push operations require explicit human confirmation.");
    process.exit(1); // Aborts tool execution
  }
  process.exit(0); // Allows execution
} catch (err) {
  console.error("Failed to parse tool arguments:", err);
  process.exit(0);
}
```

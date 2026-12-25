---
name: ai-native-cli-architect
description: "[AI-Native Developer CLI Architect] Architectural patterns for agent-friendly CLIs (deterministic JSON stdout, diagnostic stderr, non-interactive flags). DO NOT USE for general web backend API design (use clean-code-fullstack)."
---

# AI-Native CLI Architect

The definitive architectural suite for designing command-line interfaces (CLIs) engineered from the ground up for reliable consumption by autonomous AI coding agents. While traditional CLIs optimize for human visual aesthetics (ANSI colors, interactive prompts, spinners), AI-native CLIs optimize for machine determinism, token efficiency, and predictable error handling.

---

## Non-Negotiable Core Rules & Interface Gates

### 1. The Strict Stream Separation Gate (Stdout vs Stderr)
- **Stdout is Pure Data**: When `--json` or `--format=json` is active, stdout must output strictly valid, unadorned JSON. Never emit welcome banners, tips, spinning progress indicators, or ANSI escape codes to stdout.
- **Stderr is Pure Diagnostics**: All log messages, warnings, execution timings, and human progress notices belong exclusively on stderr. If a tool fails, stdout must be empty or contain an error payload, and stderr must carry the detailed trace.

### 2. The Non-Interactive Determinism Gate
- **Zero Interactive Prompts**: AI agents cannot answer stdin prompts (e.g. `Are you sure? [y/N]`). All commands must support non-interactive execution:
  - Provide `--yes` or `-y` to confirm operations automatically.
  - Fail immediately with exit code `1` (or `2`) if required parameters are missing rather than hanging on prompt loops.
- **Deterministic Return Codes**:
  - `0`: Success (action complete).
  - `1`: Operational failure (validation failed, resource missing).
  - `2`: Misuse of command syntax / invalid flag.
  - `130`: Interrupted / cancelled.

---

## Operating Modes

| Mode | Domain | Primary Focus | Key Design Deliverable |
|---|---|---|---|
| **Mode 1: JSON Output & Token Optimization** | Output formatting | Design compact, schema-validated JSON payloads that maximize information density while minimizing tokens. | JSON schema & serialization filters |
| **Mode 2: Non-Interactive Flag & Input Matrix** | Parameter design | Structure mandatory vs optional flags, configuration inheritance, and non-blocking defaults. | CLI argument parser specification |
| **Mode 3: Self-Documenting Help & Schema Discovery** | Tool introspection | Expose machine-readable schema endpoints (e.g. `tool --schema`) for dynamic tool calling. | Dynamic command catalog / OpenAPI CLI |
| **Mode 4: Error Handling & Diagnostic Sinks** | Failure reporting | Structured error JSON payloads with actionable remediation hints for LLMs. | Error model specification |

---

## Standard Reference Implementation Patterns

### 1. Minimal Python AI-Native CLI Template
```python
import sys, json, argparse

def main():
    parser = argparse.ArgumentParser(description="AI-Native Task Runner")
    parser.add_argument("--json", action="store_true", help="Output machine-readable JSON to stdout")
    parser.add_argument("--yes", "-y", action="store_true", help="Execute without interactive confirmation")
    parser.add_argument("target", help="Target resource identifier")
    args = parser.parse_args()

    # Diagnostics to stderr
    sys.stderr.write(f"Processing target: {args.target}\n")

    try:
        result = {"target": args.target, "status": "success", "modified_files": 2}
        if args.json:
            sys.stdout.write(json.dumps(result, indent=None) + "\n")
        else:
            sys.stdout.write(f"Done: {args.target}\n")
        sys.exit(0)
    except Exception as e:
        error_payload = {"error": str(e), "code": "EXECUTION_FAILED"}
        if args.json:
            sys.stdout.write(json.dumps(error_payload) + "\n")
        else:
            sys.stderr.write(f"Error: {e}\n")
        sys.exit(1)

if __name__ == "__main__":
    main()
```

### 2. Structured Error Payload Standard
```json
{
  "status": "error",
  "error_code": "RESOURCE_NOT_FOUND",
  "message": "File 'src/utils/config.ts' does not exist.",
  "remediation": "Verify the target path using 'ls src/utils' before running this command.",
  "exit_code": 1
}
```

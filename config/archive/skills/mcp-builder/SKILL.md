---
name: mcp-builder
description: "[Model Context Protocol Server Architect] Design, implementation, and stdio/HTTP testing of custom MCP servers in TypeScript and Python. DO NOT USE for consuming existing external MCP tools."
---

# MCP Builder

Guides the creation of secure, fast, and compliant Model Context Protocol (MCP) servers that connect AI agents to internal databases, custom APIs, and local services.

## Table of Contents

- [Architecture & Transport Matrix](#architecture-transport-matrix)
- [Non-Negotiable Core Rules](#non-negotiable-core-rules)
- [Complete Implementation Blueprints](#complete-implementation-blueprints)
- [Practical Real-World Archetypes](#practical-real-world-archetypes)
- [Antigravity Registration (`mcp_config.json`)](#antigravity-registration-mcp_configjson)
- [Testing & Verification Runbook](#testing-verification-runbook)
- [Security & Verification Checklist](#security-verification-checklist)

---

## Architecture & Transport Matrix

Antigravity natively supports two transport types for communication between host agents and MCP servers:

| Feature | Stdio Transport (`stdio`) | Streamable HTTP Transport (`sse` / `/mcp`) |
| :--- | :--- | :--- |
| **Execution Model** | Local sub-process spawned by agent host | Long-running daemon or remote cloud service |
| **Communication** | Bidirectional JSON-RPC over `stdin`/`stdout` | HTTP POST requests with Server-Sent Events (SSE) |
| **Network Overhead**| Zero (local IPC pipes) | Network latency, TLS handshake, HTTP framing |
| **Security Scope** | Inherits user/process OS file permissions | Requires token auth (Bearer), CORS, and firewall rules |
| **Concurrency** | Dedicated 1:1 process per agent session | Multi-client support, pooled resources, shared state |
| **Best For** | Local CLI tools, local DB bridges, system scripts | Centralized internal microservices, remote APIs |

### Transport Selection Rule:
- Default to **Stdio Transport** for development, local scripts, and agent-specific private workflows.
- Use **Streamable HTTP Transport** when hosting shared organizational tools, serverless endpoints, or heavy resource engines accessed across distributed nodes.

---

## Non-Negotiable Core Rules

### 1. Stdout Purity (Zero Terminal Leaks)
- In Stdio transport, `stdout` is exclusively reserved for valid JSON-RPC frames.
- **Rule**: NEVER use raw `print()` (Python) or `console.log()` (JavaScript/TypeScript).
- Any unformatted text sent to `stdout` breaks JSON deserialization on the agent side, triggering fatal `JSON-RPC parse error` or connection drops.
- **Fix**: Direct all diagnostic logs to `stderr` (`sys.stderr.write` / `console.error`) or write to rotating file handlers.

### 2. Schema Hardening & Parameter Constraints
- Every tool parameter MUST declare explicit data types, boundary constraints, and unambiguous docstrings.
- Ambiguous schemas lead to LLM hallucination and bad tool calls.
- Enforce bounds at the schema level: string lengths (`min_length`, `max_length`), numeric boundaries (`ge`, `le`, `min`, `max`), and enumerated choices (`Literal` or `enum`).
- Validate inputs inside the handler using Pydantic or Zod before executing business logic.

### 3. Secret Hygiene & Zero-Hardcoding
- Never hardcode API keys, passwords, database URIs, or tokens inside MCP source code.
- Always ingest secrets from environment variables (`os.environ` or `process.env`).
- In Antigravity, declare required secrets inside the `"env"` block of `~/.gemini/config/mcp_config.json`.
- Scrub sensitive credentials from all error messages and `stderr` diagnostic logs.

---

## Complete Implementation Blueprints

### 1. FastMCP (Python) Complete Blueprint
Covers tools (`@mcp.tool`), resources (`@mcp.resource`), prompt templates (`@mcp.prompt`), and structured error handling (`McpError`).

```python
"""production_server.py: FastMCP production server with tools, resources, and prompts."""
import logging
import os
import sys
from mcp.server.fastmcp import FastMCP
from mcp.shared.exceptions import McpError
from mcp.types import ErrorCode
from pydantic import Field

# Configure logging strictly to stderr to keep stdout pure for JSON-RPC
logging.basicConfig(
    stream=sys.stderr,
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("mcp-server")

# Ingest configuration from environment
API_KEY = os.environ.get("SERVICE_API_KEY", "")

# Initialize FastMCP application
mcp = FastMCP("production-service", dependencies=["pydantic", "httpx"])


# --- TOOLS ---
@mcp.tool()
def search_system_metrics(
    metric_type: str = Field(description="Metric category: 'cpu', 'memory', or 'disk'"),
    lookback_minutes: int = Field(default=30, ge=1, le=1440, description="Window in minutes (1-1440)"),
) -> str:
    """Fetch aggregated system telemetry metrics for a specified time window."""
    valid_metrics = {"cpu", "memory", "disk"}
    if metric_type.lower() not in valid_metrics:
        raise McpError(ErrorCode.InvalidParams, f"Invalid metric_type '{metric_type}'. Must be one of: {valid_metrics}")

    logger.info(f"Querying {metric_type} metrics over {lookback_minutes}m window")
    return f'{{"metric": "{metric_type}", "window_min": {lookback_minutes}, "status": "healthy", "utilization_pct": 42.5}}'


# --- RESOURCES ---
@mcp.resource("system://metrics/{metric_type}")
def get_metric_snapshot(metric_type: str) -> str:
    """Expose live system state snapshots as a direct read-only resource."""
    logger.info(f"Reading snapshot resource for: {metric_type}")
    return f'{{"resource": "{metric_type}", "snapshot_timestamp": "2026-10-20T12:00:00Z", "active_nodes": 4}}'


# --- PROMPT TEMPLATES ---
@mcp.prompt()
def diagnose_node_incident(node_id: str, severity: str = "warning") -> str:
    """Generate a standard incident diagnosis prompt for LLM triage."""
    return f"""You are investigating an operational alert on node: {node_id} (Severity: {severity}).
Steps:
1. Call `search_system_metrics` for cpu and memory over the last 60 minutes.
2. Read the resource `system://metrics/cpu` to check active topology.
3. Formulate root cause hypotheses and recommended recovery actions."""


if __name__ == "__main__":
    logger.info("Starting FastMCP server over stdio...")
    mcp.run(transport="stdio")
```

---

### 2. TypeScript MCP (`@modelcontextprotocol/sdk`) Complete Blueprint
Covers Zod validation, tool registration, request routing, safe logging, and graceful shutdown handlers (`SIGINT`/`SIGTERM`).

```typescript
/** index.ts: Production TypeScript MCP server with Zod schema validation & signal traps */
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  McpError,
  ErrorCode,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";

// Safe stderr logger - NEVER write unformatted strings to stdout
const logger = {
  info: (msg: string) => process.stderr.write(`[INFO] ${new Date().toISOString()} ${msg}\n`),
  error: (msg: string) => process.stderr.write(`[ERROR] ${new Date().toISOString()} ${msg}\n`),
};

// Define input schema using Zod
const CalculateQuotaSchema = z.object({
  userId: z.string().min(3).max(64).describe("Target user identifier"),
  tier: z.enum(["free", "pro", "enterprise"]).default("free").describe("Subscription level"),
  additionalUnits: z.number().int().min(0).max(1000).default(0).describe("Burst units requested"),
});

const server = new Server(
  { name: "quota-manager", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

// Register available tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "calculate_quota",
      description: "Compute remaining rate limit and storage allocation for user",
      inputSchema: {
        type: "object",
        properties: {
          userId: { type: "string", description: "Target user identifier" },
          tier: { type: "string", enum: ["free", "pro", "enterprise"], default: "free" },
          additionalUnits: { type: "number", minimum: 0, maximum: 1000, default: 0 },
        },
        required: ["userId"],
      },
    },
  ],
}));

// Handle tool executions with strict schema validation
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name !== "calculate_quota") {
    throw new McpError(ErrorCode.MethodNotFound, `Tool not found: ${request.params.name}`);
  }

  const parsed = CalculateQuotaSchema.safeParse(request.params.arguments);
  if (!parsed.success) {
    const errorDetails = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new McpError(ErrorCode.InvalidParams, `Schema validation failure: ${errorDetails}`);
  }

  const { userId, tier, additionalUnits } = parsed.data;
  logger.info(`Calculating quota for ${userId} (tier: ${tier}, extra: ${additionalUnits})`);

  const baseQuota = tier === "enterprise" ? 50000 : tier === "pro" ? 10000 : 1000;
  const total = baseQuota + additionalUnits * 10;

  return {
    content: [
      {
        type: "text",
        text: JSON.stringify({ userId, tier, totalQuota: total, remaining: total - 120 }),
      },
    ],
  };
});

// Bootstrap & Graceful shutdown handling
async function bootstrap() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  logger.info("TypeScript MCP server running on stdio transport");

  const shutdown = async (signal: string) => {
    logger.info(`Received ${signal}. Closing server connections...`);
    try {
      await server.close();
      logger.info("Server closed successfully.");
      process.exit(0);
    } catch (err) {
      logger.error(`Error during shutdown: ${err}`);
      process.exit(1);
    }
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

bootstrap().catch((error) => {
  logger.error(`Bootstrap fatal failure: ${error}`);
  process.exit(1);
});
```

---

## Practical Real-World Archetypes

### Archetype 1: Database Bridge MCP (Read-Only Safety)
Runs read-only queries with SQL injection prevention, strict statement whitelisting, and row capping.

```python
"""db_bridge.py: Read-only database query bridge with hard boundaries."""
import os, re, sqlite3, sys
from mcp.server.fastmcp import FastMCP
from mcp.shared.exceptions import McpError
from mcp.types import ErrorCode

mcp = FastMCP("db-bridge")
DB_PATH = os.environ.get("DATABASE_PATH", "analytics.db")

FORBIDDEN_KEYWORDS = re.compile(r"\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|TRUNCATE|GRANT|EXEC)\b", re.IGNORECASE)

@mcp.tool()
def execute_readonly_query(sql_query: str, max_rows: int = 50) -> str:
    """Execute a read-only SQL query against the internal analytics store."""
    if FORBIDDEN_KEYWORDS.search(sql_query):
        raise McpError(ErrorCode.InvalidParams, "Only read-only SELECT queries are permitted.")
    if max_rows < 1 or max_rows > 100:
        raise McpError(ErrorCode.InvalidParams, "max_rows must be between 1 and 100.")

    # Enforce SQLite query_only pragma to guarantee zero side-effects
    conn = sqlite3.connect(f"file:{DB_PATH}?mode=ro", uri=True)
    try:
        cursor = conn.cursor()
        cursor.execute(f"SELECT * FROM ({sql_query}) LIMIT {max_rows}")
        columns = [desc[0] for desc in cursor.description or []]
        rows = cursor.fetchall()
        return str({"columns": columns, "count": len(rows), "data": rows})
    except Exception as exc:
        raise McpError(ErrorCode.InternalError, f"Database query failed: {exc}")
    finally:
        conn.close()

if __name__ == "__main__":
    mcp.run(transport="stdio")
```

### Archetype 2: REST API Wrapper MCP (With Retries & Timeouts)
Connects to external REST endpoints with timeout guards, exponential retry on rate-limiting, and header auth.

```python
"""api_wrapper.py: Resilient HTTP REST API wrapper."""
import os, time, sys, httpx
from mcp.server.fastmcp import FastMCP
from mcp.shared.exceptions import McpError
from mcp.types import ErrorCode

mcp = FastMCP("api-wrapper")
API_BASE_URL = os.environ.get("UPSTREAM_API_URL", "https://api.example.com/v1")
AUTH_TOKEN = os.environ.get("UPSTREAM_API_TOKEN", "")

@mcp.tool()
def fetch_external_records(endpoint: str, query_filter: str = "") -> str:
    """Fetch external records with backoff retry and timeout protection."""
    headers = {"Authorization": f"Bearer {AUTH_TOKEN}", "Accept": "application/json"}
    target_url = f"{API_BASE_URL.rstrip('/')}/{endpoint.lstrip('/')}"
    params = {"filter": query_filter} if query_filter else {}

    for attempt in range(3):
        try:
            with httpx.Client(timeout=10.0) as client:
                res = client.get(target_url, headers=headers, params=params)
                if res.status_code == 429 and attempt < 2:
                    time.sleep(2 ** attempt)
                    continue
                res.raise_for_status()
                return res.text
        except httpx.HTTPStatusError as e:
            raise McpError(ErrorCode.InternalError, f"Upstream API returned status {e.response.status_code}")
        except httpx.RequestError as e:
            if attempt == 2:
                raise McpError(ErrorCode.InternalError, f"Connection to upstream failed after retries: {e}")
            time.sleep(1.0)
    raise McpError(ErrorCode.InternalError, "Unexpected request failure.")

if __name__ == "__main__":
    mcp.run(transport="stdio")
```

### Archetype 3: Local Tooling / CLI Bridge MCP
Executes local system utilities deterministically without shell injection vulnerabilities.

```python
"""cli_bridge.py: Secure local binary execution without arbitrary shell execution."""
import os, shlex, subprocess, sys
from mcp.server.fastmcp import FastMCP
from mcp.shared.exceptions import McpError
from mcp.types import ErrorCode

mcp = FastMCP("cli-bridge")
ALLOWED_COMMANDS = {"git": ["status", "log", "diff", "branch"], "ffmpeg": ["-version"]}
WORKSPACE_ROOT = os.path.abspath(os.environ.get("WORKSPACE_DIR", os.getcwd()))

@mcp.tool()
def run_safe_cli(binary: str, subcommand: str, extra_args: str = "") -> str:
    """Run an authorized CLI utility inside the bounded workspace root."""
    if binary not in ALLOWED_COMMANDS:
        raise McpError(ErrorCode.InvalidParams, f"Binary '{binary}' is not permitted.")
    if subcommand not in ALLOWED_COMMANDS[binary]:
        raise McpError(ErrorCode.InvalidParams, f"Subcommand '{subcommand}' is not in allowlist.")

    cmd = [binary, subcommand]
    if extra_args:
        safe_tokens = [t for t in shlex.split(extra_args) if not t.startswith(";")]
        cmd.extend(safe_tokens)

    # Note: shell=False is MANDATORY to prevent shell injection
    try:
        res = subprocess.run(cmd, cwd=WORKSPACE_ROOT, capture_output=True, text=True, timeout=15, shell=False)
        return str({"exit_code": res.returncode, "stdout": res.stdout[:2000], "stderr": res.stderr[:500]})
    except subprocess.TimeoutExpired:
        raise McpError(ErrorCode.InternalError, "Command execution timed out after 15 seconds.")
    except Exception as exc:
        raise McpError(ErrorCode.InternalError, f"CLI execution failed: {exc}")

if __name__ == "__main__":
    mcp.run(transport="stdio")
```

---

## Antigravity Registration (`mcp_config.json`)

Register your custom servers in `~/.gemini/config/mcp_config.json` (or OS equivalent `C:/Users/<Username>/.gemini/config/mcp_config.json`).

### 1. Stdio Server Registration (Python & Node.js)
```json
{
  "mcpServers": {
    "local-python-tool": {
      "command": "C:/Python312/python.exe",
      "args": ["-u", "C:/Projects/mcp-servers/production_server.py"],
      "cwd": "C:/Projects/mcp-servers",
      "env": {
        "SERVICE_API_KEY": "env:SECRET_KEY",
        "DATABASE_PATH": "C:/Data/analytics.db",
        "PYTHONUNBUFFERED": "1"
      }
    },
    "local-ts-tool": {
      "command": "node",
      "args": ["C:/Projects/ts-mcp/dist/index.js"],
      "cwd": "C:/Projects/ts-mcp",
      "env": {
        "NODE_ENV": "production"
      }
    }
  }
}
```
> [!TIP]
> Always add `-u` (Python) or `PYTHONUNBUFFERED=1` to ensure stdio streams are flushed immediately without OS buffer delay.

### 2. Streamable HTTP Server Registration
```json
{
  "mcpServers": {
    "remote-enterprise-mcp": {
      "url": "https://mcp.internal.company.com/mcp",
      "headers": {
        "Authorization": "Bearer srv_tok_99182374"
      }
    }
  }
}
```

---

## Testing & Verification Runbook

### Method 1: Interactive Testing with MCP Inspector
The official MCP Inspector provides a full interactive UI to trigger tools, inspect responses, and test parameter schemas:

```powershell
# For Python Stdio server:
npx @modelcontextprotocol/inspector python -u production_server.py

# For TypeScript/Node server:
npx @modelcontextprotocol/inspector node dist/index.js
```
The inspector starts a local web dashboard (typically at `http://localhost:5173`) allowing you to click tools, check error responses, and observe real-time JSON-RPC packets.

### Method 2: Manual Stdio Pipe Testing
Verify standard input/output handling directly via shell piping before registering in Antigravity:

```powershell
# In PowerShell:
@'
{"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "test-harness", "version": "1.0"}}}
{"jsonrpc": "2.0", "method": "notifications/initialized"}
{"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}}
'@ | python -u production_server.py
```

### Method 3: Troubleshooting Matrix

| Symptom / Error | Root Cause | Immediate Resolution |
| :--- | :--- | :--- |
| `JSON-RPC parse error` or `Unexpected token` | Unsanitized logging written to `stdout`. Library banner or `print()` collided with JSON-RPC. | Replace all `print()` / `console.log()` with `sys.stderr.write` or `console.error`. Set `PYTHONUNBUFFERED=1`. |
| `Connection timed out` on initialization | Process waiting on interactive `stdin` input, or `mcp.run()` not reached due to import hang. | Check if imports prompt for credentials or run blocking loops outside handlers. |
| `Tool not found` or `MethodNotFound` | Tool name mismatch or tool registration failed before transport connected. | Verify tool naming in `tools/list` response; verify decorator registration order. |
| `InvalidParams` error returned to agent | Schema constraints too strict or LLM argument types mismatch (e.g. string passed instead of integer). | Enhance parameter descriptions with explicit examples and default values. |
| Process exits immediately with code 1 | Missing environment variable, bad Python virtualenv, or unhandled rejection during bootstrap. | Run the command directly in terminal with the same `env` variables to inspect startup tracebacks. |

---

## Security & Verification Checklist

- [ ] **Stdout Sanitized**: No bare `print()` or `console.log()` anywhere in codebase; logging strictly routed to `stderr`.
- [ ] **Schema Bound**: All parameters use Pydantic `Field` or Zod types with boundaries (`min`, `max`, `ge`, `le`).
- [ ] **Zero Hardcoded Secrets**: Tokens and database strings read exclusively from `env` or `mcp_config.json`.
- [ ] **Error Safety**: Errors raised as `McpError(ErrorCode...)` with user-friendly actionable messages; raw internal stack traces hidden.
- [ ] **Read-Only / Safety Gates**: Database queries guarded against SQL injection; CLI executions disallow `shell=True`.
- [ ] **Clean Termination**: TypeScript and Python servers cleanly catch `SIGINT` and `SIGTERM` signals and close active connections.

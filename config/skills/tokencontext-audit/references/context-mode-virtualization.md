# Context-Mode Output Virtualization: SQLite FTS5 & BM25 Buffering

> **Pattern Origin**: Absorbed from `mksglu/context-mode` (§8 External Proposal Protocol).

This specification details the virtualization and intent-driven filtering layer for bulky tool outputs (>5KB), reducing context window bloat by 95%–99% while preserving complete factual accuracy.

---

## 1. The Context Bloat Failure Mode

When coding agents execute tools—such as headless browser DOM snapshots (Playwright/Puppeteer), wide-scope server logs, bulky package manager trees, or large REST API JSON payloads—individual tool observations often exceed $10\text{--}100+\text{ KB}$.

Dumping these payloads unpruned into the chat context triggers:
1. **Context Window Saturation**: Rapidly approaches context ceilings, forcing premature compaction and context decay within 30 minutes.
2. **Attention Dilution**: Low Signal-to-Noise Ratio (SNR < 20%) distracts the model from critical architectural constraints and recent task directives.
3. **Token Tax Inflation**: Every turn re-transmits the bloated history, multiplying inference latency and API cost.

---

## 2. Virtualization Architecture (SQLite FTS5 + BM25)

Instead of pasting verbose tool outputs directly into conversational memory, Context-Mode intercepts bulky streams and virtualizes them via a lightweight local SQLite database:

```mermaid
flowchart TD
    Tool["Tool Execution<br/>(Playwright DOM, Server Logs, API JSON)"]
    --> CheckSize{Payload Size > 5 KB?}
    CheckSize -- "No (<= 5 KB)" --> Direct["Inline to Conversation Context"]
    CheckSize -- "Yes (> 5 KB)" --> Intercept["Context Virtualization Layer"]

    subgraph VirtualLayer ["Local Virtualization Engine (< 5MB RAM)"]
        Intercept --> Spill["Spill Raw Stream to Disk<br/>(scratch/tool_streams.db)"]
        Spill --> Index["Index into SQLite FTS5 Virtual Table"]
        Index --> BM25["Execute BM25 Keyword Search<br/>(Target Error, Identifier, Route)"]
    end

    BM25 --> Distill["Inject Relevant Match Snippets Only<br/>(95%--99% Token Reduction)"]
    Distill --> Agent["Agent Working Memory (Clean 0-30% Sweet Spot)"]

    style VirtualLayer fill:#1e293b,stroke:#38bdf8,stroke-width:2px,color:#fff
    style Agent fill:#1e293b,stroke:#22c55e,stroke-width:2px,color:#fff
```

---

## 3. Database Schema & Search Protocol

The local database resides transiently under `scratch/virtual_context.db`:

```sql
-- Virtual full-text search table with BM25 ranking
CREATE VIRTUAL TABLE IF NOT EXISTS tool_stream_fts USING fts5(
    stream_id,
    tool_name,
    timestamp,
    raw_content,
    tokenize = 'porter unicode61'
);

-- Intent-driven targeted snippet query
SELECT snippet(tool_stream_fts, 3, '[[', ']]', '...', 15) AS relevant_snippet,
       bm25(tool_stream_fts) AS rank
FROM tool_stream_fts
WHERE tool_stream_fts MATCH :search_term
ORDER BY rank
LIMIT 5;
```

---

## 4. Invariants & Operational Rules

1. **Anti-Dump Threshold**: Observations $> 5\text{ KB}$ ($\approx 1,250$ tokens) must not be rendered raw in conversational context. Spilling to scratch and indexing takes precedence.
2. **Deterministic Retrieval**: BM25 relevance filtering requires zero additional LLM inference passes, running deterministically in $< 10\text{ ms}$ on SQLite.
3. **Session Continuity & Recovery**: State changes and significant error signatures indexed in the virtual context log serve as recovery anchors during context compaction or agent restarts.
4. **Host Resource Boundary**: SQLite FTS5 runs in-process or via lightweight CLI/Node scripts, consuming $< 5\text{ MB}$ RAM on Windows host, with zero external daemon overhead.

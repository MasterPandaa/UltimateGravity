# Backend Engineering Standards & SQL Optimization

## Backend: Non-Obvious Local Standards & Hard Invariants

> Focused backend invariants only; omit generic CRUD/REST textbook explanations.
> Related deep specs: [`rag-architecture.md`](rag-architecture.md) | [`agentic-systems.md`](agentic-systems.md)

### 1. Architecture, Contracts & Idempotency
- **3-Tier Isolation**: Routes/Controllers (parse + validate + map status) -> Domain Services (HTTP/DB-agnostic logic) -> Repositories (sole SQL/ORM & transaction boundary).
- **Filesystem-First API Invariants**: Store OpenAPI / Zod contracts in-repo (`api/openapi.yaml`, `contracts/*.ts`) and synthesize offline test mocks (MSW/Vitest). Assert on every endpoint:
  1. Exact HTTP status (`200`/`201`/`204`/`4xx`/`5xx`).
  2. Strict response schema (reject extra unmodeled properties).
  3. Latency SLA (`< 300ms` local mocks, `< 1000ms` local integration).
  4. **Idempotency Keys & Guarantee**: Support **Idempotency Keys** on retriable mutations; repeating `POST`/`PUT` with identical `Idempotency-Key` or payload produces identical DB state and deterministic output.
- **Data & Precision**: Normalized foreign keys, `NOT NULL`, `UNIQUE` constraints, reversible sequential migrations, UTC timestamps, integer minor units (cents) or arbitrary-precision decimals for money (never floats), and keyset cursor pagination over deep `OFFSET`.
- **High-Frequency Lookup Defense (Bloom Filter)**: Put an in-memory/Redis Bloom Filter ahead of the DB for username/slug/coupon existence checks to skip redundant queries on guaranteed misses.

### 2. Security, Hardening & Supply-Chain Defense
- **Boundary Validation & Auth**: Validate all inputs with strict schemas (reject unknown fields); use parameterized SQL/queries exclusively; verify **per-resource** authorization (mitigate BOLA/IDOR) and slow password hashes (`Argon2id`/`bcrypt`/`scrypt`).
- **Zero Hardcoded Secrets**: Inject credentials solely via env vars or secret managers—never hardcoded in source or logs; validate required keys at startup (fail-fast); strip stack traces and DB errors from client error envelopes; sanitize structured JSON logs.
- **File Uploads**: Validate MIME bytes, cap size, store outside webroot, and ignore client filenames.
- **Windows Supply-Chain Defense**: Audit third-party scraper/package `package.json` (`preinstall`/`postinstall`) and Python `setup.py`/`__init__.py` before installing; run external pipelines in isolated sub-processes without host SSH keys, JWTs, or browser profiles.

### 3. Concurrency, Event Loop & Scraping Ingestion
- **Node.js Event Loop Protection**: Never load/parse bulk JSON/CSV `> 5MB` synchronously (`readFile` + `JSON.parse`). Stream-parse via `stream.promises.pipeline`, `stream-json`, or `worker_threads` with strict HTTP body limits.
- **Third-Party Resilience**: Enforce timeouts, bounded exponential backoff with jitter, circuit breakers, optimistic concurrency (`version` column), and idempotent background jobs.
- **Declarative Extraction & TLS Impersonation**: Decouple fetch from Zod/Pydantic parsing (`z.coerce.number()`—fail fast on layout drift). Escalate extraction cleanly: Tier-0 `curl_cffi` (`impersonate="chrome124"`) -> Tier-1 `Scrapling`/`Firecrawl` MCP -> Tier-2 headless `Playwright`.

### 4. Python, Endpoint & Container Hardening Invariants
- **Python Linting**: Use Rust-based `ruff` (`ruff check` & `ruff format`) for sub-second linting.
- **Cloud Endpoint Decoupling**: Bind cloud URLs (`AWS_ENDPOINT_URL`, `SUPABASE_URL`, `S3_ENDPOINT`) to env vars so integration suites switch seamlessly to local emulators.
- **5 Dockerfile Production Invariants**: (1) Multi-stage build (`alpine`/`distroless`/`-slim`, `--omit=dev`); (2) Copy dependency manifests before `COPY . .` for layer caching; (3) Non-root `USER appuser` (CWE-250); (4) Explicit `HEALTHCHECK`; (5) Zero `.env`/keys in build context (use `--mount=type=secret`).
- **Compose**: Set explicit `cpus`/`memory` limits, named volumes, and private internal networks for DB/Redis.

---

## SQL Optimization & Multi-Dialect Reference

### 1. Query Plan Analysis Across Engines

#### PostgreSQL
```sql
EXPLAIN (ANALYZE, BUFFERS, VERBOSE)
SELECT u.id, count(o.id)
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.created_at >= NOW() - INTERVAL '30 days'
GROUP BY u.id;
```
- **Sequential Scan (`Seq Scan`) on large tables**: Look for missing indexes on filter/join columns.
- **Nested Loop with high row count**: Check if index scan or hash join is more optimal.
- **Buffers**: Look for `Buffers: shared read` indicating cache misses.

#### MySQL
```sql
EXPLAIN FORMAT=JSON
SELECT ...;
```
- Look for `Using filesort` or `Using temporary`.
- Verify `key` column is using the expected index.

#### SQLite
```sql
EXPLAIN QUERY PLAN
SELECT ...;
```
- Watch out for `SCAN TABLE` (requires indexing) vs `SEARCH TABLE ... USING INDEX`.

---

### 2. Dialect Matrix Cheat Sheet

| Feature | PostgreSQL | Snowflake | BigQuery | Redshift | Databricks |
|---|---|---|---|---|---|
| **Date Trunc** | `DATE_TRUNC('month', ts)` | `DATE_TRUNC('MONTH', ts)` | `DATE_TRUNC(ts, MONTH)` | `DATE_TRUNC('month', ts)` | `DATE_TRUNC('MONTH', ts)` |
| **JSON Extract** | `col->>'field'` | `col:field::string` | `JSON_VALUE(col, '$.field')` | `JSON_EXTRACT_PATH_TEXT(col, 'field')` | `col:field` |
| **String Concat** | `a \|\| b` | `a \|\| b` or `CONCAT(a, b)` | `CONCAT(a, b)` | `a \|\| b` | `CONCAT(a, b)` |
| **Deduplication** | `DISTINCT ON (k) ...` | `QUALIFY ROW_NUMBER() ... = 1` | `QUALIFY ROW_NUMBER() ... = 1` | Subquery with `ROW_NUMBER() = 1` | `QUALIFY ROW_NUMBER() ... = 1` |

---

### 3. Correctness Verification Checklist

- [ ] Does the optimized query return identical row counts on empty/null tables?
- [ ] Are `NULL` values handled correctly in join predicates (`IS NOT DISTINCT FROM`)?
- [ ] Does the execution time improve by at least 30% without introducing memory bloat (`work_mem`)?
- [ ] Are aggregate sums/averages checked with deterministic checksums before and after?

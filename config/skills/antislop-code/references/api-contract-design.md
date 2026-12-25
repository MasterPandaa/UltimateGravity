# API & Interface Contract Design

## Table of Contents
- [Overview](#overview)
- [When to Use vs Negative Boundaries](#when-to-use-vs-negative-boundaries)
- [Phase 1: Core Architectural Laws](#phase-1-core-architectural-laws)
- [Phase 2: Standard Contract Scaffolding](#phase-2-standard-contract-scaffolding)
- [Phase 3: The 10-Step Deterministic Review Rubric](#phase-3-the-10-step-deterministic-review-rubric)
- [Phase 4: Financial-Grade Atomic Idempotency](#phase-4-financial-grade-atomic-idempotency)
- [Phase 5: Reference Grounding & Anti-Hallucination Gate](#phase-5-reference-grounding--anti-hallucination-gate)
- [Phase 6: Review Verdict & Severity Schema](#phase-6-review-verdict--severity-schema)

---

## Overview
Governs pre-implementation specification, scaffolding, and auditing of public and internal API contracts (REST, GraphQL, gRPC). Ensures endpoints, payloads, error envelopes, and auth boundaries are backward-compatible and locked down before writing backend code.

---

## When to Use vs Negative Boundaries

### Use When:
- Designing new REST, GraphQL, or gRPC endpoints before backend coding starts.
- Creating the shared data exchange contract (`api-contract.md` or OpenAPI spec).
- Generating shared TypeScript type definitions between frontend and backend.
- Auditing proposed endpoint changes for breaking modifications or architectural drift.
- Establishing idempotency keys for side-effecting financial, email, or webhook transactions.

### DO NOT USE For:
- Client-side data fetching queries or TanStack Query hooks (read `frontend.md`).
- SQL query execution plans or table indexing (read `backend.md`).
- Deployed runtime pentesting or infrastructure security audits (use `/mode-security`).
- Git diff reviews of already written code (read `code-review-playbook.md`).

---

## Phase 1: Core Architectural Laws

### 1. Hyrum's Law
> *"With a sufficient number of users of an API, all observable behaviors of your system will be depended on by somebody, regardless of what you promise in the contract."*
- **Design Rule**: Ordering, header casing, error message text, timing, and HTTP status codes all become de facto contracts.
- Never expose internal database column names, internal IDs, or stack traces.
- Treat every external or third-party response as untrusted data; validate at ingress boundaries before consumption.

### 2. The One-Version Rule
- Avoid forcing consumers to choose between incompatible versions.
- **Rule**: Extend rather than fork. Prefer additive, backward-compatible changes over breaking changes.

### 3. Boundary Validation (Zod / Pydantic)
- Validate strictly at ingress boundaries (route handlers, webhook receivers, third-party payloads).
- Trust internal code once validated; avoid redundant internal re-validation layers.

### 4. Legacy Integration Access Hierarchy (Bridge-Anything Pattern)
- When integrating legacy software lacking an API (`duozokker/bridge-anything`), verify licensing/authorization first and follow strict precedence: **Vendor API -> Interface Files -> Read-Only DB User -> UI Automation** (writes strictly through a path the legacy software itself uses, proven by diffing DB state around one real action).
- Isolate legacy storage behind a thin contract-first REST/MCP/CLI bridge tested on an anonymized snapshot while maintaining `BRIDGE.md`, `UNKNOWNS.md`, and `DATA-PROTECTION.md`.

---

## Phase 2: Standard Contract Scaffolding
Every feature touching APIs should define a concise contract (e.g., `docs/api-contract.md`) before code generation:

```markdown
# API Contract: [Feature Name]

## 1. Endpoints Overview
| Method | Path | Auth | Tenant Scoped | Description |
| :--- | :--- | :--- | :---: | :--- |
| `POST` | `/api/v1/workspaces/:id/invoices` | Bearer JWT | Yes | Generates billing invoice |
| `GET`  | `/api/v1/workspaces/:id/invoices` | Bearer JWT | Yes | List paginated invoices |

## 2. Standard Envelopes
- Success: `{ data: { ... } }`
- Error: `{ error: { code: "UPPER_SNAKE_CODE", message: "Human summary", details?: unknown } }`
- Mutating Billing/Webhook Header: `Idempotency-Key: <UUIDv4>`
```

---

## Phase 3: The 10-Step Deterministic Review Rubric
Evaluate every proposed contract against these 10 gates before implementation:

1. **Extraction Completeness**: All methods, paths, request bodies, response shapes, status codes, and auth scopes are enumerable.
2. **Naming & Path Consistency**:
   - Plural nouns for resources, zero verbs (`/invoices`, never `/createInvoice`).
   - Ownership hierarchy (`/projects/:id/tasks`).
   - Query parameters in `camelCase`; URL paths in `kebab-case`.
3. **HTTP Method Semantics**: `GET` (safe/read-only/cacheable), `POST` (create/non-idempotent), `PUT` (full idempotent replace), `PATCH` (partial idempotent update), `DELETE` (idempotent removal, `204`/`200`).
4. **Envelope & Nullability Hygiene**: Consistent `{ data: ... }` envelope, explicit nullables (`string | null`), zero unstructured `any` wildcards.
5. **Error Contract Semantic Mapping**: `400` malformed syntax, `401` unauthenticated, `403` unauthorized/RBAC, `404` missing resource, `409` state conflict/duplicate, `422` schema/semantic validation error, `500` unexpected server fault (zero leaked stack traces).
6. **Authentication & Multi-Tenant Scoping**: Every mutating endpoint enforces auth; multi-tenant resources require explicit `workspaceId` / `organizationId` scoping.
7. **Pagination Contracts**: List endpoints enforce bounded pagination (`cursor` or `page`/`pageSize`, default 20, max 100) with `hasMore`, `nextCursor`, and `totalCount`.
8. **Idempotency Strategy**: Financial charges, outbound emails, and webhooks require `Idempotency-Key`.
9. **Evolution & Backward Compatibility**: Additive optional fields only; never delete/rename live fields without a formal deprecation window.
10. **Alignment with Existing System Conventions**: Match existing codebase envelopes, casing, and error codes.

---

## Phase 4: Financial-Grade Atomic Idempotency
Prevent Time-of-Check to Time-of-Use (TOCTOU) race conditions by claiming keys atomically via a database unique constraint:

```typescript
const key = req.headers['idempotency-key'];
const requestHash = crypto.createHash('sha256').update(JSON.stringify(req.body)).digest('hex');

try {
  await db.idempotencyKeys.insert({
    key,
    state: 'IN_PROGRESS',
    requestHash,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 86400 * 1000)
  });
} catch (error) {
  if (isUniqueConstraintViolation(error)) {
    const existing = await db.idempotencyKeys.find(key);
    if (existing.requestHash !== requestHash) {
      return res.status(422).json({
        error: { code: 'IDEMPOTENCY_KEY_PAYLOAD_MISMATCH', message: 'Key reused with different payload.' }
      });
    }
    if (existing.state === 'IN_PROGRESS') {
      return res.status(409).json({
        error: { code: 'CONCURRENT_REQUEST', message: 'Request currently processing. Retry shortly.' }
      });
    }
    return res.status(existing.responseStatus).json(existing.responseBody);
  }
  throw error;
}

const result = await processFinancialCharge(req.body);
await db.idempotencyKeys.update(key, { state: 'SUCCEEDED', responseStatus: 201, responseBody: result });
```

---

## Phase 5: Reference Grounding & Anti-Hallucination Gate
1. Ground every external parameter, rate limit, header requirement, or third-party SDK behavior in primary docs or `context7`.
2. Flag unverified assumptions explicitly as `[ungrounded: <assumption>]`.
3. Contracts with `> 2` ungrounded markers cannot receive `READY_TO_IMPLEMENT`.

---

## Phase 6: Review Verdict & Severity Schema
- **P0 (Blocker)**: Missing auth, unhandled financial TOCTOU race, breaking change without migration, or missing tenant scoping.
- **P1 (High)**: Inconsistent error envelope, unbounded list pagination, or HTTP method misuse.
- **P2 (Minor)**: Casing inconsistency or ambiguous naming.

Verdict format: `Status: [READY_TO_IMPLEMENT | NEEDS_REVISION | BLOCKED]`, Findings (`[P0/P1/P2] Gate X`), Grounded References, and Ungrounded Markers.

# Frontend Engineering, API Integration & Live Browser Sentinel

## Table of Contents
1. Frontend: Non-Obvious Engineering Standards & Visual Delegation
2. Frontend API Integration Patterns
3. Browser Sentinel (Frontend Dev Server & Live Error Sentinel)

## Frontend: Non-Obvious Engineering Standards & Visual Delegation

> Engineering structure, state, CWV, accessibility, and SEO invariants. All visual styling rules live in `/antislop-ui`.

### 1. Architecture, State & Mandatory 4 UI States
- **Presentation vs. Orchestration**: Separate pure UI components (`ui/`) from feature data/state containers (`features/<domain>/{components,hooks,api,types}`); prefer slot composition and discrete `variant`/`size` unions over stacked boolean props.
- **State Discipline**: Compute derived state rather than syncing duplicate state; manage server cache via TanStack Query/SWR; store shareable filters/tabs/pagination in URL search params; disable duplicate form submits.
- **Mandatory 4 UI States** (every interactive data view):
  1. **Loading**: Layout-mirroring skeletons matching final dimensions (zero CLS).
  2. **Empty**: Explain why empty + single concrete next-action CTA.
  3. **Error (3-Pillar Formula)**: Avoid raw status codes (`Error 403`). Provide (a) what happened in plain language, (b) contextual reason, and (c) direct resolution CTA button.
  4. **Success**: Verified across sparse, dense, and long alphanumeric payloads, plus deterministic rollback for optimistic updates.

### 2. Accessibility, SSR Hydration & Mobile Ergonomics (Vercel Standards)
- **Focus Ring Accessibility (`:focus-visible`)**: STRICTLY PROHIBITED to strip focus outlines (`outline-none`) without an explicit replacement ring (`focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary`).
- **Next.js SSR hydration safety**: Never nest `<button>` inside `<Link>`/`<a>`, never nest block elements (`<div>`/`<p>`) inside `<p>`, and defer client-only values (`localStorage`, local dates) post-mount (`useEffect` / `isMounted`).
- **Semantics & Mobile Ergonomics**: Native `<button>`/`<a>`/`<label>` over clickable `<div>`; `aria-live` for dynamic updates; `env(safe-area-inset-*)` on sticky bars; explicit `autoComplete`, `inputMode="numeric"`, and `enterKeyHint` on forms; true typographic glyphs (`’`, `…`).

### 3. Core Web Vitals Invariants & Anti-Vanity Gate
- **LCP (<= 2.5s)**: Above-the-fold hero media must use `fetchpriority="high"` + `<link rel="preload" as="image">`; ban `loading="lazy"` on LCP candidates; enforce `font-display: swap` + preload critical woff2 fonts.
- **INP (<= 200ms)**: Yield long tasks (`> 50ms`) via `scheduler.yield()`; debounce search + abort stale requests with `AbortController`; batch DOM reads before writes.
- **CLS (<= 0.1)**: Explicit `width`/`height` or `aspect-ratio` on all media/embeds; `content-visibility: auto` + `contain-intrinsic-size` on long feeds.
- **Anti-Vanity Gate**: Ban artificial `setTimeout` delays gaming Lighthouse; verify under CPU/3G–4G throttling.

### 4. Technical SEO & URL Migration Gate
- **Metadata & JSON-LD**: Self-referencing canonical `<link rel="canonical">` matching exact protocol/trailing-slash; OG (`og:image` `1200x630` `<200KB`) + Twitter cards; Schema.org JSON-LD; programmatic `sitemap.xml` and strict `robots.txt`.
- **Sequential Headings & Clean Links**: Exactly one `<h1>` per page with no skipped depths; zero internal 301/302/404 links; descriptive `alt` on content images (`alt=""` + `aria-hidden="true"` on decorative).
- **Redesign Migration Gate**: Map every changed URL 1-to-1 via HTTP `301` (never bulk-redirect to homepage) and strip staging `noindex` meta/headers before production.

### 5. Visual Craft, Brand & Motion SSoT Delegation
Do not duplicate visual design, typography, icon, or motion specifications inside fullstack docs. Delegate to canonical SSoTs:
- **Visual Hierarchy, Optical Math (Concentric Radius, `tabular-nums`, 44px Hit Targets), Contrast (`>= 4.5:1`, no `#000000`), 3-Layer Tokens, `DESIGN.md`**: **`/antislop-ui`** (`antislop-ui/reference/craft-floor.md`, `antislop-ui/reference/optical-interface-craft.md`).
- **Logos & OKLCH Brand Palettes**: **`/mode-creative`** (`/mode-creative/references/brand-svg-and-color.md`, `/mode-creative/references/brand-svg-and-color.md`).
- **GSAP Scroll, Compositor-Only Motion (`transform`/`opacity`) & `prefers-reduced-motion`**: **`/motion-design`** (`motion-design/references/motion-thinking.md`, `motion-design/references/gsap-scroll.md`).

---

## Frontend API Integration Patterns

The comprehensive frontend data-fetching and server state management suite. Designed to bridge client interfaces and backend endpoints with zero layout jank, robust network resilience, type-safe contract bindings, and seamless optimistic interactions.

---

### Table of Contents
- [Non-Negotiable Core Rules & Data Fetching Gates](#non-negotiable-core-rules-data-fetching-gates)
- [Operating Modes](#operating-modes)
- [Standard Reference Implementation Patterns](#standard-reference-implementation-patterns)

### Non-Negotiable Core Rules & Data Fetching Gates

#### 1. The Optimistic Rollback Gate
- **Never Mutate Without Rollback**: Every optimistic UI mutation (e.g. toggling a like, reordering items, quick submit) must preserve the previous state snapshot in `onMutate`.
- **Guaranteed Revert on Failure**: If the network request fails or returns an error status, the cache must be rolled back deterministically to the snapshot and a user-facing toast/error state must be displayed.

#### 2. The Type-Safe Client Contract Gate
- **Zero Untyped Fetch Calls**: Never use bare `fetch('/api/...')` without typing the response payload. Wrap all network calls in dedicated API client modules with Zod/Valibot schema parsers or strongly typed TypeScript interfaces.
- **Query Key Factory Pattern**: Always define query keys as structured tuple constants using a Query Key Factory to prevent cache invalidation collisions.

#### 3. The Doherty Threshold Gate (< 400ms Perceived Response)
- **400ms Psychological Cliff**: Doherty & Thadani (IBM) research proves that user productivity and perceived performance peak when system feedback occurs under 400 milliseconds. Beyond 400ms, the user's flow state is disrupted.
- **Mandatory Three Fast-Response Layers**:
  1. *Optimistic Mutations*: Mutate the UI immediately (0-50ms) before server response completes.
  2. *Hover-Triggered Prefetching*: Attach queryClient.prefetchQuery when the cursor hovers over navigation buttons or list item links.
  3. *Zero-Latency Skeletons*: Render instant layout skeletons (< 100ms) rather than blank white screens or centered spinning loaders.

---

### Operating Modes

| Mode | Domain | Primary Focus | Key Techniques |
|---|---|---|---|
| **Mode 1: Query Key & Cache Architecture** | Server state caching | Define hierarchical, predictable cache keys and stale-time policies. | Query Key Factories, `staleTime`, `gcTime` |
| **Mode 2: Optimistic Mutation & Rollback** | Instant UI responsiveness | Apply instant UI updates before server confirmation with bulletproof fallback. | `onMutate`, `onError`, `onSettled` |
| **Mode 3: Type-Safe API Client Abstraction** | Network layer | Build resilient HTTP client wrappers with interceptors and error normalization. | Fetch/Axios wrappers, Zod validation |
| **Mode 4: Infinite Scroll & Pagination** | Large list fetching | Manage cursor-based and offset pagination without duplicate items or layout shift. | `useInfiniteQuery`, cursor pagination |
| **Mode 5: Agent-UI Event Streaming** | Real-time agent UX | Event-driven lifecycle bindings between autonomous agent backends and frontend state. | AG-UI Protocol, SSE streaming |

---

### Standard Reference Implementation Patterns

#### 1. Query Key Factory Pattern
```typescript
export const todoKeys = {
  all: ["todos"] as const,
  lists: () => [...todoKeys.all, "list"] as const,
  list: (filters: { status?: string }) => [...todoKeys.lists(), filters] as const,
  details: () => [...todoKeys.all, "detail"] as const,
  detail: (id: string) => [...todoKeys.details(), id] as const,
};
```

#### 2. Robust Optimistic Mutation Pattern (TanStack Query v5)
```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { todoKeys } from "./todoKeys";
import { updateTodoApi, Todo } from "./api";

export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTodoApi,
    onMutate: async (newTodo: Todo) => {
      // 1. Cancel outgoing queries
      await queryClient.cancelQueries({ queryKey: todoKeys.detail(newTodo.id) });

      // 2. Snapshot previous value
      const previousTodo = queryClient.getQueryData<Todo>(todoKeys.detail(newTodo.id));

      // 3. Optimistically update cache
      queryClient.setQueryData<Todo>(todoKeys.detail(newTodo.id), newTodo);

      // 4. Return context with snapshot
      return { previousTodo, newTodo };
    },
    onError: (err, newTodo, context) => {
      // 5. Rollback on failure!
      if (context?.previousTodo) {
        queryClient.setQueryData(todoKeys.detail(newTodo.id), context.previousTodo);
      }
    },
    onSettled: (newTodo) => {
      // 6. Invalidate to refetch fresh server truth
      if (newTodo) {
        queryClient.invalidateQueries({ queryKey: todoKeys.detail(newTodo.id) });
      }
    },
  });
}
```


#### 3. Agent-to-UI Event Lifecycle Pattern (Absorbed from `ag-ui`)
```typescript
// Standardized Event-Driven Contract between Agent Runtime and UI
export type AgentUIEvent =
  | { type: "AGENT_THINKING"; delta: string }
  | { type: "TOOL_INVOCATION"; tool: string; args: Record<string, unknown> }
  | { type: "UI_STATE_MUTATION"; state: "loading" | "empty" | "error" | "success"; payload?: unknown }
  | { type: "USER_ACTION_RESOLVED"; actionId: string; result: unknown };
```

---

## Browser Sentinel (Frontend Dev Server & Live Error Sentinel)

This skill provides ultra-lightweight, zero-bloat frontend error surveillance directly inside Antigravity without requiring external heavy browser automation servers or background daemons.

### When to Use
- After modifying frontend components (React, Next.js, Vue, Vite, Tailwind).
- To verify that a local development server is running cleanly and not throwing runtime error overlays or hydration mismatches.
- Fulfills the **Live Browser Visual Verification Gate** mandated in engineering standards.

### Usage & Commands

Run via the lightweight standalone script:
`node C:\Users\Luthfi\.gemini\scripts\browser-sentinel.js probe [url]`

#### 1. Auto-Detect Active Local Server
Probes common local ports (`3000`, `5173`, `8080`) automatically:
```powershell
node C:\Users\Luthfi\.gemini\scripts\browser-sentinel.js probe
```

#### 2. Probe a Specific URL
```powershell
node C:\Users\Luthfi\.gemini\scripts\browser-sentinel.js probe http://localhost:5173
```

### Diagnostics Detected
1. **Error Overlays**: `<vite-error-overlay>`, Next.js error portals (`__next_error__`), Webpack crash screens.
2. **SSR Hydration Errors**: Uncaught React hydration mismatches between server and client render.
3. **HTTP Failures**: 500 Internal Server Errors, uncaught syntax or import exceptions in client bundle.

### Memory & Performance Invariant
- **RAM Footprint**: ~0 MB when idle, < 25 MB during execution.
- **Engine**: Uses native Microsoft Edge engine (`msedge.exe`) with `--headless --dump-dom`, requiring zero extra npm packages or daemon processes.

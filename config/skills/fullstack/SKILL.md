---
name: fullstack
description: "[Fullstack, TypeScript & API Standards] Layered architecture, Zod/Pydantic, 4 UI states, advanced TypeScript types, TanStack Query/SWR, and optimistic updates. DO NOT USE for visual UI styling/tokens (use antislop-ui) or PR diffs (use code-review)."
---

# Clean Code Fullstack Architecture

## Core Standards
- **Layered Boundaries**: Separate Route/Controller -> Service -> Repository; validate all inputs (Zod/Pydantic).
- **Idempotency & Transactions**: Enforce transaction boundaries and idempotent mutations.
- **Visual Craft Co-Load Gate**: Fullstack governs engineering structure, state, and API wiring—never ship unstyled or generic UI from `fullstack` alone. Whenever building or modifying user-facing frontend components or pages, co-load `/antislop-ui` (`antislop-ui/reference/craft-floor.md` + `antislop-ui/reference/optical-interface-craft.md`) for visual hierarchy, tokens, and optical craft.
- **4 UI States & Live Browser Gate**: Every interactive view must handle Loading, Empty, Error (with retry), and Success; `tsc --noEmit` is insufficient—verify every UI change in a real browser before claiming completion.
- **Detailed Standards**: Consult `references/playbook.md` and domain references below (including TypeScript Pro & Frontend API).

## References (1-Hop)
- `references/playbook.md` — Read when choosing backend/frontend layering, Zod validation, or error-boundary patterns.
- `references/backend.md` — Read when designing API routes, services, repositories, or idempotent DB writes.
- `references/frontend.md` — Read when wiring React/Next.js views, state machines, and `/antislop-ui` co-loading.
- `references/frontend-api-integration.md` — Read when integrating TanStack Query/SWR, caching, or optimistic mutations.
- `references/typescript-pro.md` — Read when authoring strict generic types, discriminated unions, or inference helpers.
- `references/codebase-untangling.md` — Read when refactoring legacy spaghetti modules or seam extraction.
- `references/mobile-expo.md` — Read when building Expo / React Native routes, storage, or EAS builds.
- `references/rag-architecture.md` — Read when designing retrieval pipelines, chunking, or multimodal indexing.
- `references/agentic-systems.md` — Read when building multi-step LLM agent loops, observability, or shift-change state.

---
name: fullstack
description: "[Fullstack, TypeScript & API Standards] Layered architecture, Zod/Pydantic, 4 UI states, advanced TypeScript types, TanStack Query/SWR, and optimistic updates. DO NOT USE for UI component styling (use design-system) or PR diffs (use code-review)."
---

# Clean Code Fullstack Architecture

## Core Standards
- **Layered Boundaries**: Separate Route/Controller -> Service -> Repository; validate all inputs (Zod/Pydantic).
- **Idempotency & Transactions**: Enforce transaction boundaries and idempotent mutations.
- **4 UI States & Live Browser Gate**: Every interactive view must handle Loading, Empty, Error (with retry), and Success; `tsc --noEmit` is insufficient—verify every UI change in a real browser before claiming completion.
- **Detailed Standards**: Consult `references/playbook.md` and domain references below (including TypeScript Pro & Frontend API).

## References (1-Hop)
`references/agentic-systems.md`, `references/animejs-motion.md`, `references/backend.md`, `references/codebase-untangling.md`, `references/frontend.md`, `references/frontend-api-integration.md`, `references/gsap-motion.md`, `references/mobile-expo.md`, `references/playbook.md`, `references/rag-architecture.md`, `references/review-checklist.md`, `references/typescript-pro.md`, `references/workspace-hygiene-and-anti-pollution.md`

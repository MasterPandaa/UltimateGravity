---
name: antislop-writing
description: "[Writing, Copy & Text Humanizer] Write and review text: copywriting, content, promo copy, CTAs, documents; remove AI tropes and AI watermarks (invisible Unicode, AI traces) from text, code and documents. DO NOT USE for explaining topics to the user (use explain) or README/GitHub launch (use github-maker)."
---

# Antislop-Writing — Copywriting, Humanizer & AI Watermark Owner

> Invariant: Zero AI tropes, zero hidden Unicode watermarks, zero fabricated facts. Sole owner of AI watermark stripping across text, code, and documents.

## 1. Two-Pass Prose Workflow
- **Pass 1 (Diagnosis & Fact-Lock)**: Lock all verified facts, numbers, quotes, and technical terms; scan for AI clichés, filler hedges, formulaic transitions, cross-field/cross-section redundancy, channel-role mismatch, and invisible Unicode/watermark characters.
- **Pass 2 (Reconstruction & Gate)**: Rewrite with varied sentence burstiness, concrete verbs, and Outcome-Driven CTAs; verify fact retention and run `scripts/validate-prose.js` when auditing long-form prose.

## 2. Core Domains & Boundaries
- **Copywriting & Promotions**: Landing copy, product copy, promotional texts, and concrete post-click CTAs without fake urgency or fabricated social proof.
- **Document & Text Review**: Tighten clarity, cut boilerplate, and align tone for external/user-facing documents.
- **Information Architecture & Channel Fit**: Enforce **One Fact, One Home** (never echo identical bio, location, education, or availability clauses across adjacent UI slots) and adapt depth to each platform's reader (LinkedIn vs. GitHub vs. Portfolio) before rewriting.
- **AI Watermark Removal (SSoT)**: Strip zero-width spaces, invisible bidi overrides, smart-punctuation fingerprints, and AI telemetry markers across prose, source files, and documents.
- **Boundaries**: Route visual UI styling to `/antislop-ui`, teacher-to-user learning explanations to `/explain`, and GitHub repo launch docs to `/github-maker`.

## References (1-Hop)
- `references/anti-ai-slop-guide.md` — Read when diagnosing AI tells, Indonesian calques, cross-section redundancy, platform-function fit, and enforcing the Two-Pass Diagnosis-to-Validation Gate.
- `references/prose-editing-and-hygiene.md` — Read when applying the 8-Criteria Humanization Rubric, Outcome-Driven CTAs, sanitizing invisible Unicode watermarks, or running `scripts/validate-prose.js`.

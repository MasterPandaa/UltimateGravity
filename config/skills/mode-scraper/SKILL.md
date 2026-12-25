---
name: mode-scraper
description: "[Scraping & Data Extraction] Extract data from websites, social media, GitHub repos and APIs, RSS and YouTube transcripts; collect datasets; scrape APIs with escalation from reverse-API JSON to Scrapling to Firecrawl/Playwright."
---

# Mode-Scraper — Multi-Platform Web, Social, GitHub & API Extraction

> Invariant: Prefer lightweight structured endpoints over heavy headless browsers. Respect anti-bot boundaries: if gated by CAPTCHA, login wall, or HTTP 403/Turnstile, stop and report the block — never bypass CAPTCHAs.

## 1. 3-Tier Extraction Escalation
1. **Tier 1 — Zero-Browser APIs & Feeds**: Extract structured JSON/Markdown via Reverse-API endpoints, Reddit `.json`, GitHub API/`gh`, RSS feeds, YouTube transcripts, or `r.jina.ai`.
2. **Tier 2 — Stealth HTTP / Scrapling / Firecrawl**: Escalate to `scrapling` or `firecrawl` MCP/CLI when static fetch hits dynamic headers or anti-bot TLS checks.
3. **Tier 3 — Headless Playwright CLI**: Use `@playwright/cli` (1 browser instance max on 8GB RAM) only when JS hydration is required; validate extracted datasets with `scripts/schema_validator.py`.

## References (1-Hop)
- `references/reverse-api-scraping.md` — Read when extracting Reddit, X/Twitter, YouTube, GitHub, RSS, or internal JSON APIs without browsers.
- `references/playwright-scraping.md` — Read when escalating to Tier-3 headless Playwright CLI for JS-rendered pages and network capture.
- `references/vectorless-tree-rag.md` — Read when structuring large scraped corpora into hierarchical tree indexes for clean retrieval.

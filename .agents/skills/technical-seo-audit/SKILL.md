---
name: technical-seo-audit
description: >
  Technical SEO, programmatic indexation, Schema.org graph verification, and AI crawler audit skill for web applications.
  Use when analyzing search engine rankings, auditing programmatic HTML generation (SSG), verifying Schema.org JSON-LD
  graphs (@type Quiz, WebApplication, WebSite), testing bilingual hreflang/canonical parity, checking robots.txt rules
  for AI bots (PerplexityBot, GPTBot, ClaudeBot), or diagnosing crawl budget and internal linking bottlenecks.
  Trigger on mentions of "SEO audit", "search ranking", "robots.txt", "sitemap.xml", "Schema.org", "JSON-LD",
  "hreflang", or "AI crawlers".
---

# Technical SEO & Programmatic Crawlability Audit Guide

This skill governs the auditing, validation, and maintenance of search engine optimization (SEO), programmatic HTML rendering, and AI retrieval bot accessibility across web applications (e.g. Tregz Quiz at `tregz.com`).

---

## 1. Technical Invariants for Programmatic Web Applications

### A. Structured Data & Schema.org Graph Invariants
1. **Valid JSON-LD Serialization**:
   - Every pre-rendered HTML page must embed an inline `<script type="application/ld+json">` block.
   - All dynamic characters inside JSON strings must be strictly escaped against XSS and HTML parser breakage:
     - `<` -> `\u003c`
     - `>` -> `\u003e`
     - `&` -> `\u0026`
     - U+2028 / U+2029 -> `\u2028` / `\u2029`
2. **Schema Entity Typing**:
   - **Quiz Pages**: Embed `@type: "Quiz"` with nested `hasPart: [{ @type: "Question", name: ..., acceptedAnswer: { @type: "Answer", text: ... } }]`.
   - **Hub / Category Pages**: Embed `@type: "CollectionPage"` or `"ItemPage"` referencing the quiz catalog.
   - **Application Root**: Embed `@type: "WebApplication"` and `@type: "WebSite"` with search action potential.

### B. Internationalization & Canonical Integrity
1. **Bidirectional `hreflang` Parity**:
   - If page `A` (`en`) links to page `B` (`fr`) via `<link rel="alternate" hreflang="fr" href="B" />`, page `B` must reciprocate with `<link rel="alternate" hreflang="en" href="A" />`.
   - Always declare `<link rel="alternate" hreflang="x-default" href="A" />` targeting the root language.
2. **Absolute Canonical Matching**:
   - Canonical URLs must be fully qualified with HTTPS protocol and target domain:
     `<link rel="canonical" href="https://tregz.com/quiz/<slug>.html" />`.
   - Never point canonicals to redirect URLs, trailing-slash mismatches, or query strings.

### C. AI Retrieval & Search Bot Directives (`robots.txt`)
1. **Explicit AI Bot Ingestion**:
   - LLM search and citation engines (Perplexity, ChatGPT Search, Claude) rely on designated bot tokens.
   - Ensure `robots.txt` explicitly allows or maintains permissive defaults for:
     ```text
     User-agent: PerplexityBot
     Allow: /

     User-agent: GPTBot
     Allow: /

     User-agent: ClaudeBot
     Allow: /

     User-agent: Google-Extended
     Allow: /
     ```
2. **Sitemap Reference**:
   - Always declare absolute paths to primary and partitioned sitemaps at the end of `robots.txt`:
     ```text
     Sitemap: https://tregz.com/sitemap.xml
     Sitemap: https://tregz.com/sitemap-quizzes.xml
     ```

---

## 2. Automated Diagnostic & Audit CLI Commands

Run these fast non-interactive commands to audit live deployment health:

### 1. HTTP Response Headers & Compression
Verify HTTP 200 status, HTTPS redirection, Cloudflare caching, and security headers:
```bash
curl -sI https://tregz.com | grep -E "HTTP|content-type|cache-control|cf-cache-status|strict-transport"
```

### 2. Robots Directives & Sitemap Accessibility
Verify bot permissions and sitemap references:
```bash
curl -sL https://tregz.com/robots.txt
```
Inspect sitemap XML structure and partition sizes:
```bash
curl -sL https://tregz.com/sitemap-quizzes.xml | head -n 30
```

### 3. Programmatic HTML Head & Structured Data Inspection
Inspect pre-rendered metadata on an individual leaf node:
```bash
curl -sL https://tregz.com/quiz/african-capitals.html | sed -n '/<head>/,/<\/head>/p' | grep -E "canonical|hreflang|application\/ld\+json|title|description"
```

### 4. Search Engine Indexation Probing
Probe index coverage across branded and long-tail topics:
- **Branded Query Authority**: `site:tregz.com quiz` or `"tregz.com" quiz`
- **Catalog Node Coverage**: `site:tregz.com/quiz/`
- **Exact Leaf Node Indexation**: `"african-capitals.html" tregz`

---

## 3. Resolving Crawl Traps & Ranking Bottlenecks

| Bottleneck | Root Cause | Engineering Solution |
|---|---|---|
| **Sitemap Orphan Pages** | Quiz pages are listed in `sitemap-quizzes.xml` but have zero incoming internal HTML links from `/` or category hubs. | Implement pre-rendered HTML anchor links (`<a href="/quiz/<slug>.html">`) in category templates and directory grids. |
| **Low Head-Term Authority** | Generic high-volume keywords (e.g. "trivia quiz") are monopolized by high-DA domains (Sporcle, Quizlet). | Target long-tail programmatic clusters (e.g. "African capitals trivia 100 questions") and syndicate backlinks from educational directories. |
| **JSON-LD Parsing Failures** | Unescaped double quotes or HTML entities in question inquiries break inline script syntax. | Route all JSON-LD serialization through `jsonLd()` helper enforcing unicode escaping. |
| **Duplicate Content Flags** | `en` and `fr` variants sharing identical titles without reciprocal `hreflang` headers. | Enforce parallel locale generation and reciprocal alternate tags in `export-static-html.js`. |

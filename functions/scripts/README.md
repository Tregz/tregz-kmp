# Tregz Quiz Generation, Authoring & Programmatic SEO Pipeline

This directory contains the headless authoring engines, catalog generators, validation suites, and static HTML pre-rendering tools for the Tregz Quiz platform (`tregz.com`).

---

## 1. Directory Structure

```
functions/scripts/
├── authoring/                 # Deterministic standalone authoring scripts for authentic 100-question topics
├── generators/
│   ├── bulk/                  # Algorithmic bulk quiz generation engine
│   │   ├── catalog.js         # Master topic catalog per category
│   │   ├── builder.js         # Schema validation (validateQuiz) and seed emission
│   │   ├── core-generator.js  # Capitalization, distractor filtering, RNG utilities
│   │   └── categories/        # Domain-specific generators (geography, history, science, etc.)
├── seeds/                     # Production JSON seed files partitioned by category
│   ├── .authentic-manifest.json # Tracking manifest for verified authentic seeds
│   └── <category>/<slug>.json   # Canonical 100-question quiz seed files
├── check-collisions.js        # Cross-category entity collision detection
├── clean-quizzes.js           # Automated prefix removal and option capitalization linter
├── export-static-html.js      # Zero-cold-start static HTML pre-renderer (SSG) & XML sitemap builder
├── build-cdn-assets.js        # High-performance CDN metadata packaging
├── upload-bulk.js             # Firestore production sync and batch update utility
├── build-authentic-catalog.js # App allow-list of authentic quizzes (placeholders stay hidden)
├── check-firestore-names.js   # Read-only: catalog names without an exact Firestore match
└── test-seo-invariants.js     # Automated validation suite for SEO, JSON-LD, and crawler compliance
```

---

## 2. Invariants for Quiz Seeds

All seed files (`seeds/<category>/<slug>.json`) must strictly comply with the following invariants:

1. **Bilingual Parity**:
   - Exactly 100 multiple-choice questions in `questions` (English).
   - Exactly 100 corresponding translations in `strings.fr` (French array).
   - Identical option counts (`4` per question, `score: 0`, `total: 0`).

2. **Clean Inquiries (No Prefixes/Disambiguators)**:
   - Question strings must never contain bracketed topic identifiers (e.g. `[Cinema Q1]`) or synthetic disambiguators (`(#2)`).

3. **Capitalized Answer Options**:
   - Every answer option across English and French must start with an uppercase character.
   - French articles and contractions must be capitalized (e.g. `"L'Atlantique"`, `"Le Jura"`, `"Les Andes"`).

4. **Correct Answer Positioning & Length Bias Guard**:
   - Index `0` is always the correct answer in the seed. Runtime clients shuffle choices upon display.
   - The correct answer (`options[0]`) must not be systematically longer than distractors. The script checks answer-length bias: if `options[0]` is the longest option in >35% of questions, authoring fails. The target ratio is 15–30%.

5. **Entity Exclusivity & Cross-Catalog Repeat Guard**:
   - Run `node functions/scripts/check-collisions.js` before adding new topics to ensure zero overlap with existing quizzes.
   - Authentic authoring (`authoring/<topic>.js`) tracks verified seeds in `seeds/.authentic-manifest.json` (`{ authentic: true, updatedAt, category }`) and validates cross-catalog repeats (word Jaccard $\ge 0.3$ with matching correct answer, or $\ge 0.6$) across all manifested authentic seeds, not only same-category neighbors.
   - Topics halted by safety classifiers (see `.agents/roadmaps/20261029_authentic_quiz_pipeline_checkpoint.md`) remain as non-authentic placeholder seeds in `catalog-detailed.json` / `seeds/` and are excluded from `.authentic-manifest.json`.

---

## 3. Static Site Generation (SSG) & Programmatic SEO Pipeline

To achieve zero-cold-start delivery and maximum search engine indexation, quizzes are pre-rendered into static HTML:

```bash
# Pre-render static HTML for all quizzes, category hubs, and sitemap-quizzes.xml:
node functions/scripts/export-static-html.js
```

Pages are written to `quiz/shared/src/jsMain/resources/`, which the web build merges with the hand-written pages in `shared/src/webMain/resources/`. A quiz that already has a hand-written page there (for example `quiz/the-beatles.html`) is skipped, so the two never collide.

### Technical SEO & Crawlability Requirements
- **Schema.org Structured Data**: Pre-rendered pages inject inline JSON-LD (`@type: "Quiz"`, `WebApplication`, `WebSite`) with safe unicode escaping (`\u003c`, `\u003e`, `\u0026`).
- **Multilingual Alternates**: Bidirectional `hreflang` tags link English (`https://tregz.com/quiz/<slug>.html`) and French (`https://tregz.com/fr/quiz/<slug>.html`) counterparts, with `x-default` targeting English.
- **Localized Names**: French pages (title, meta, JSON-LD, breadcrumb, heading, category hubs) use the seed's `nameFr`, falling back to `catalog-detailed.json`'s `nameFr`. "Play" links keep the English `name`, which the app uses to look the quiz up.
- **AI Crawler Directives**: `robots.txt` (hand-written, in `shared/src/webMain/resources/`) explicitly authorizes modern AI ingestion agents (`PerplexityBot`, `GPTBot`, `ClaudeBot`, `Google-Extended`).
- **Internal Link Graphs**: Category hubs and index pages provide pre-rendered anchor links (`<a href="...">`) to eliminate orphan leaf page crawl traps.

---

## 4. Automated Testing & Verification

Run the automated SEO and metadata invariant test suite:

```bash
node functions/scripts/test-seo-invariants.js
```

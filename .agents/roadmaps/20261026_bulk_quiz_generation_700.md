# Implementation Roadmap: Bulk Generation and Integration of 700 Popular Quizzes

**Date**: 2026-10-26  
**Module**: `quiz` (`functions/scripts/`, `quiz/compose/`, `quiz/shared/`, `functions/index.js`)  
**Status**: Completed  

---

## 1. Overview
- **Objective**: Author an offline batch generation pipeline to pregenerate 700 distinct popular quizzes (100 per category across all 7 categories: Geography, Science, History, Music, Cinema, Literature, Pop Culture). Each quiz contains exactly 100 multiple-choice questions with 4 choices (index 0 correct) and complete parallel French translations (`strings.fr`). Implement Firestore batch upload with rate-limiting, static CDN caching for zero Firestore reads, paginated category browsing with search in `Settings.kt`, dynamic SEO sitemap discovery, and 1,414 pre-rendered physical static HTML pages for instant search engine indexing.
- **Blast Radius**:
  - `functions/scripts/generators/bulk/`: Generator engine and category generators (700 quizzes).
  - `functions/scripts/upload-bulk.js`: Batch Firestore upload with exponential backoff.
  - `functions/scripts/export-static-html.js`: SSG pre-renderer generating 1,414 physical HTML pages.
  - `quiz/compose/src/commonMain/kotlin/.../Settings.kt` & `Category.kt`: Paginated browsing & search UI.
  - `quiz/shared/src/commonMain/kotlin/.../CloudInterrogate.kt`: Static CDN catalog hydration.
  - `functions/index.js`: Dynamic sitemap and SEO rendering.
- **Risk Level**: Low (additive offline scripts + non-breaking client UI enhancements).

---

## 2. Invariants & Rules Checklist
- [x] **Category Parity**: Exactly matches 7 enum entries in `Category.kt` (Geography, Science, History, Music, Cinema, Literature, Pop Culture).
- [x] **Question Integrity**: Exactly 100 questions per quiz; 4 unique options per question; options[0] is the correct answer; score=0, total=0.
- [x] **Bilingual Completeness**: Exactly 100 matching French translations in `strings.fr` for every quiz.
- [x] **Deduplication**: Inquiries within a quiz and topics within a category are mutually distinct.
- [x] **Imports & Styling**: All Kotlin imports are clean and top-level; no inline FQNs.
- [x] **Static Pre-Rendering (SSG)**: 1,414 physical HTML pages (EN & FR) + physical XML sitemap generated in `quiz/shared/src/jsMain/resources/`.
- [x] **Verification**: Passes `./gradlew :quiz:compose:allTests` and `./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync`.

---

## 3. Implementation Steps

### Step 3.1: Topic Catalog & Base Generator Architecture
- Define 100 distinct topics per category (700 total) in `functions/scripts/generators/bulk/topics.js`.
- Create `builder.js` to enforce schema validation, deduplication, translation alignment, and checkpoint disk persistence to `functions/scripts/seeds/<category>/<quiz-slug>.json`.

### Step 3.2: Domain Generator Engines for All 7 Categories
Implement high-capacity programmatic fact and question synthesis modules:
1. `geography.js` (100 topics)
2. `science.js` (100 topics)
3. `history.js` (100 topics)
4. `music.js` (100 topics)
5. `cinema.js` (100 topics)
6. `literature.js` (100 topics)
7. `pop-culture.js` (100 topics)

### Step 3.3: Master Headless CLI Runner & Seed Checkpointing
- Create `functions/scripts/generators/bulk/generate-all.js` with resume capability, CLI flags (`--category`, `--verify`, `--force`), progress monitoring, and stats output.
- Execute generator to generate and persist all 700 quizzes.

### Step 3.4: Batch Firestore Upload & CDN Static Delivery
- Create `functions/scripts/upload-bulk.js` targeting `tregz-web` with exponential backoff on HTTP 429/503 and upload manifest checkpointing.
- Build lightweight static `catalog.json` containing the 700 quizzes map for CDN delivery to eliminate Firestore read costs on app startup.

### Step 3.5: Client UI Enhancements in `Settings.kt` and `Category.kt`
- In `Category.kt`, provide category lookup and ordering utilities.
- In `Settings.kt`, add search query filtering and paginated browsing controls (15 items per page with Prev/Next buttons and page indicator).

### Step 3.6: Dynamic SEO & Sitemap Routing
- Verify and update `functions/index.js` to ensure `loadCatalog()` supports the 700 quizzes for SSR category hub and quiz rendering, and `renderQuizSitemap` lists all 700 quizzes.

### Step 3.7: Gradle Verification & Build Sync
- Run `./gradlew :quiz:compose:allTests`.
- Run `./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync`.

### Step 3.8: Catalog Deduplication & SubjectCard Contrast Fix
- Standardized core subjects (`The Beatles`, `The Simpsons`, `Game of Thrones`, `The Lord of the Rings`, `Marvel Cinematic Universe`, `James Bond 007`, `Friends`, `Seinfeld`, etc.) to clean generic titles across catalogs and generators.
- Resolved 51 overlapping topics between Batch 1 and Batch 2 in `topics-batch2.js`, replacing them with distinct popular franchise topics (e.g., *The Office*, *The Witcher*, *Red Dead Redemption*, *Zelda: Breath of the Wild*, *BioShock*, *Studio Ghibli*, *Apollo 11*, *Neuroscience*).
- Deleted redundant `The Beatles: Abbey Road to Cavern` quiz document in remote Firestore and patched `quizzes/_catalog` with the clean 1,400-topic map.
- Fixed `SubjectCard` selection state in `Subject.kt` with solid gold background (`Color(0xFFCE9720)`) and crisp white text/icons (`Color.White`) for high-contrast accessibility.


---
name: quiz-generator
description: >
  Generates, formats, validates, and deploys 100-question bilingual (EN & FR) popular quizzes for the Tregz Quiz
  multiplatform application. Enforces strict invariants: clean inquiries with no bracketed subject prefixes,
  uppercase initial characters for all answer options, parallel French translations, static HTML pre-rendering,
  and CDN/Firestore syncing. Trigger on mentions of "generate quiz", "quiz creator", "quiz seeds", "bulk quizzes",
  or modifying quiz catalog topics.
---

# Quiz Generation & Formatting Guide

This skill governs the generation, formatting, validation, and static publication of quizzes in the Tregz Quiz project.

---

## 1. Core Invariants & Formatting Rules

Every quiz seed file (`functions/scripts/seeds/<category>/<slug>.json`) must strictly adhere to the following rules:

1. **Clean Inquiry Text (Zero Prefix/Suffix)**:
   - **NEVER** include the quiz subject, topic name, or question number in brackets within `inquiry` (e.g. `[10 Things I Hate About You Q1]`).
   - The question text must be purely the question itself (e.g. `"Who directed the acclaimed motion picture \"Taxi Driver\"?"`).
   - Do not append synthetic numerical disambiguators like `(#2)` or `(n°2)`.

2. **Capitalized Answer Options**:
   - Every answer option (options[0..3]) in both English (`questions`) and French (`strings.fr`) **must start with an uppercase letter**.
   - In French, noun phrases and articles must be capitalized (e.g. `"L'Australie"`, `"Le Brésil"`, `"La Mer Méditerranée"`, `"Les Pyramides"`, `"Un pyramidion"`). Never leave options starting with lowercase `le`, `la`, `l'`, `les`, `un`, `une`, or lowercase common nouns.
   - Use `capitalizeOption(str)` from `core-generator.js` on every option.

3. **Answer Integrity & Structure**:
   - Exactly 4 options per question.
   - Index `0` is **always** the correct answer. The client UI shuffles them at runtime.
   - All 4 options within a question must be distinct (case-insensitive).
   - Initial state: `"score": 0, "total": 0`.

4. **Quiz Size & Bilingual Completeness**:
   - Exactly 100 multiple-choice questions in `questions`.
   - Exactly 100 parallel French translations in `strings.fr` with matching option counts.
   - `popular: true`.
   - Category must be one of the 7 supported enums: `geography`, `science`, `history`, `music`, `cinema`, `literature`, `pop-culture`.

5. **Strict Subject Exclusivity (No Redundant or Overlapping Entities)**:
   - **One Quiz per Core Subject**: Exactly ONE comprehensive quiz per band/artist, author, director, franchise, mythological system, or historical era across the entire application.
   - **No Sub-Topic Splitting**: NEVER split an entity into separate quizzes for the band vs. an album (e.g. do NOT have both "The Beatles" and "The Beatles: Abbey Road", or "Pink Floyd" and "The Dark Side of the Moon"), or a film saga into individual movie installments (e.g. no separate quizzes for Star Wars Episodes IV, V, VI; cover the franchise comprehensively in one quiz).
   - **Cross-Category Distinctiveness**: Before creating a topic, verify entity uniqueness using `node functions/scripts/check-collisions.js`. New topics must cover unexplored entities, countries, scientific disciplines, historical civilizations, or distinct artistic movements.

---

## 2. Directory Structure & Key Files

```
functions/scripts/
├── seeds/
│   ├── <category>/              # e.g. cinema/, geography/, history/, ...
│   │   └── <quiz-slug>.json     # 100-question quiz seed JSON
│   └── .upload-manifest.json    # Firestore upload checkpoint tracking
├── generators/
│   ├── bulk/
│   │   ├── catalog.js           # Topic definitions per category
│   │   ├── builder.js           # Schema validation (validateQuiz) and persistence
│   │   ├── core-generator.js    # RNG, capitalizeOption, option deduplication
│   │   ├── generate-all.js      # Headless bulk generator runner
│   │   └── categories/          # Category-specific generator engines
│   │       ├── cinema.js
│   │       ├── geography.js
│   │       ├── history.js
│   │       ├── literature.js
│   │       ├── music.js
│   │       ├── pop-culture.js
│   │       └── science.js
├── clean-quizzes.js             # Automated bracket removal & option capitalization
├── export-static-html.js        # Static HTML SSG exporter (2,800+ pages + sitemap)
├── build-cdn-assets.js          # Fast CDN catalog metadata builder
└── upload-bulk.js               # Firestore batch uploader & patcher (--update)
```

---

## 3. Workflow for Adding New Quizzes

When adding new quizzes or expanding the catalog:

### Step 1: Define Topics & Check Collisions
Add distinct, high-interest topics in `functions/scripts/generators/bulk/catalog.js` (or topic batch files):
```javascript
{ name: "Topic Name", nameFr: "Nom du Sujet en Français", slug: "topic-slug", tags: ["tag1", "tag2"] }
```
Verify zero subject overlap:
```bash
node functions/scripts/check-collisions.js
```

### Step 2: Generate Quizzes
Run the offline generator:
```bash
node functions/scripts/generators/bulk/generate-all.js --category=<category>
```
Or for all categories:
```bash
node functions/scripts/generators/bulk/generate-all.js
```

### Step 3: Clean & Validate Quizzes
Run the formatting audit to ensure 0 bracketed prefixes and 100% capitalized options:
```bash
node functions/scripts/clean-quizzes.js
```

### Step 4: Pre-render Static HTML & Sitemap
Regenerate static HTML pages for SEO and CDN delivery:
```bash
node functions/scripts/export-static-html.js
```

### Step 5: Update Web Bundle & Verify
Sync the web development bundle:
```bash
./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync
```
Verify tests across multiplatform modules:
```bash
./gradlew :quiz:compose:allTests
```

### Step 6: Deploy / Update Firestore
Upload new seeds or patch existing documents:
```bash
# Dry run check
node functions/scripts/upload-bulk.js --dry-run --update

# Live upload/patch
node functions/scripts/upload-bulk.js --update
```

A live upload also refreshes the app allow-list (see "App allow-list" below); commit `authentic.json` and rebuild the app so the new quizzes appear.

---

## 4. Authentic High-Depth Quiz Generation Pipeline (Option A & Multi-Model Execution)

When generating comprehensive, authoritative, non-synthetic quizzes across science, geography, history, and literature:

### 1. The Rate Limit Obstacle & Option A Architectural Pattern
- External free-tier API endpoints (e.g. Gemini free-tier REST endpoints) suffer from restrictive requests-per-minute (RPM) and tokens-per-day (TPD) quotas, throwing `429 Resource Exhausted`.
- **Option A (In-Session Agent & CLI Generation)**: Bypasses external free-tier endpoints by generating structured knowledge directly within high-capacity agent sessions or via local CLI tools (`functions/scripts/run-claude-pipeline.js`).

### 2. Chunked Authoring & Script Generation
- Attempting to output 100 deep bilingual questions in a single generation payload can hit model output limits or produce malformed JSON.
- Decompose authoring into two halves (questions 1–50, then 51–100) inside the per-topic script `functions/scripts/authoring/<topic>.js`, or via isolated scratch chunks under `scratch/<slug>/` before assembling into `authoring/<topic>.js`.

### 3. Schema Invariants for Authentic Datasets
- Exactly 100 questions per quiz.
- Exactly 4 options per question (`options[0]` = correct answer).
- Bilingual parity: English (`questions[i]`) and French (`strings.fr[i]`) must have identical question counts and matching option indices.
- Zero synthetic fillers: every distractor must be a plausible, scientifically valid entity belonging to the same semantic class.

### 4. Authoring Script Pattern (current practice)
- Each authentic quiz is a self-contained script in `functions/scripts/authoring/<topic>.js` (reference: `authoring/lesser-sunda-islands.js`).
- Each script holds `Q = [[enInquiry, enOptions, frInquiry, frOptions], ...]`, enforces the invariants (100 entries, capitalized options, no prefixes, « » only in French, straight quotes only in English), calls `validateQuiz`, writes `seeds/<category>/<slug>.json`, and sets the slug in `seeds/.authentic-manifest.json`.
- **Answer-length bias**: the correct option must be strictly the longest in roughly 15–30% of questions (near 0% is the reverse giveaway); scripts print the ratio and fail above 35%.
- **Overlapping catalog topics**: cap shared sub-topics (e.g. Tsingy in Madagascar, Milford Sound in Southern Alps) so the dedicated quiz keeps its scope, and skim related authentic seeds to avoid repeated inquiries.
- **Catalog name parity (anti-template-leak)**: after cloning an authoring template, verify that both `name` and `nameFr` match `catalog-detailed.json` for the target `slug` (never leave the template topic's title).
- **French terminology & clue leakage**: review French translations for domain-accurate terms rather than literal calques (e.g. `L'eau polymérique (polywater)` not `La polyeau`, `Les « dees »` not `Les dés`), and audit intra-quiz paired questions (e.g. Nobel laureate who won vs. discovery) so one question does not give away another's answer.
- **Localized static HTML vs. Play-link lookup**: `export-static-html.js` renders `seed.nameFr || catalog.nameFr` in French page titles, meta tags, JSON-LD, headings, and category hubs, while preserving English `seed.name` in `?quiz=` Play links for client lookup.
- **Cross-catalog repeat scan**: overlap lists must come from grepping each topic's key terms across ALL authentic seeds (other categories included), not only same-topic slugs. After each batch, flag any new question with word Jaccard ≥0.3 and the same correct answer, or ≥0.6, against every authentic seed, and replace true repeats.
- **Safety-classifier halts**: if an agent is stopped mid-run by a safety classifier on dual-use/pathogen-adjacent biology topics (e.g. CRISPR, recombinant DNA, vaccine design), leave the placeholder seed unmanifested and record it for a catalog decision rather than rewording around the block. Decided topics are listed in the checkpoint's "Dropped topics" and "Watch list" entries; check them before planning a batch.
- **Parallel agents**: give each agent its own scratch subfolder; re-run a script if a concurrent manifest write dropped its slug.
- **App allow-list (reveal on completion)**: the app lists only authentic quizzes; every other catalog topic is a template placeholder and stays hidden. The list is `quiz/compose/src/commonMain/composeResources/files/authentic.json`, generated from `seeds/.authentic-manifest.json` by `functions/scripts/build-authentic-catalog.js`. `upload-bulk.js` rebuilds it after each live upload, so a quiz is revealed once its authentic seed is in Firestore; never edit the file by hand, and never reveal a topic before its seed is uploaded (the app would load the placeholder). `node functions/scripts/build-authentic-catalog.js --check` fails when the list is stale.

---

## 5. Parallel Subagent Authoring & Quality Assurance Protocol

When authoring multiple authentic topics concurrently via autonomous subagents:

1. **Per-Topic Scratch Workspace Isolation**:
   - Each parallel subagent MUST work in its own isolated scratch directory: `scratch/<slug>/`.
   - Never share common scratch file names (e.g., `scratch/part1.json`), which caused cross-agent overwrites and race conditions.
   - Distinct `SLUG` constants must be validated before running authoring scripts to prevent overwriting existing seeds.

2. **Concurrent Manifest Synchronization**:
   - When multiple subagents complete topics simultaneously, writing to `seeds/.authentic-manifest.json` concurrently can drop keys.
   - Subagents must check and reconcile `.authentic-manifest.json` after authoring or execute manifest updates sequentially.

3. **Inquiry Similarity & Overlap Auditing**:
   - Run cross-catalog inquiry similarity checks across **all** authentic seeds (other categories included): flag any question with word Jaccard index $\ge 0.3$ and matching correct answer, or $\ge 0.6$ overall, against already committed authentic seeds.
   - Always perform a semantic entity inspection for geographically or conceptually adjacent topics (e.g., *Oceanography* vs. *Marine Biology*, or *Electromagnetism* vs. *Optics*).

4. **Multiplatform Verification Pipeline**:
   ```bash
   # 1. Verify SEO and schema graph invariants
   node functions/scripts/test-seo-invariants.js

   # 1b. Verify the app allow-list matches the authentic manifest
   node functions/scripts/build-authentic-catalog.js --check

   # 2. Re-export static HTML pre-rendered pages & sitemaps
   node functions/scripts/export-static-html.js

   # 3. Compile JS bundle & execute Compose Multiplatform test suite
   ./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync
   ./gradlew :quiz:compose:allTests
   ```


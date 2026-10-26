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

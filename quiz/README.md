# Tregz Quiz Architecture & Multiplatform Engine

The **Tregz Quiz** application is a high-performance, bilingual (English & French) trivia platform built on **Kotlin Multiplatform (KMP)** and **Compose Multiplatform**, targeting Android, iOS, and Web (Canvas / Wasm / JS).

---

## 1. Architectural Separation & Dependency Inversion

The project enforces a strict boundary between presentation logic and infrastructure:

```
                  ┌────────────────────────────────────────┐
                  │              :quiz:compose             │
                  │   (Presentation & Domain Interface)    │
                  └───────────────────▲────────────────────┘
                                      │ implementation
                  ┌───────────────────┴────────────────────┐
                  │              :quiz:shared              │
                  │   (Infrastructure & Target Platform)   │
                  └──────▲───────────────────────────▲─────┘
                         │                           │
          ┌──────────────┴──────────┐   ┌────────────┴─────────────┐
          │      :quiz:android      │   │           :ios           │
          │   (Android App Host)    │   │  (App & AppLight Targets)│
          └─────────────────────────┘   └──────────────────────────┘
```

### 1.1. Presentation Layer (`:quiz:compose`)
- **Location**: `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/`
- **Responsibilities**:
  - Pure Compose UI layouts (`Home`, `Quiz`, `Subject`, `Profile`, `Settings`), design tokens, and shared vector drawables.
  - Domain models (`Ask`, `Trivia`, `Board`, `User`, `Category`, `Difficulty`).
  - Abstract backend contract (`CloudBackend` interface) with interactive previews (`CloudBackendPreview`).
- **Design Invariant**: Contains **zero heavy infrastructure dependencies** (no Firebase, no cloud AI keys, no platform secrets). This ensures instantaneous build times, rapid local previews, and fully isolated unit testing across all host platforms.

### 1.2. Integration & Infrastructure Layer (`:quiz:shared`)
- **Location**: `quiz/shared/src/`
- **Responsibilities**:
  - Implements the concrete `Cloud : CloudBackend` service communicating with **GitLive Firebase** (Firestore, Auth, Analytics) and the **Gemini AI API**.
  - Platform-specific bridges across source sets:
    - `commonMain`: Shared reactive state flows, root `App()` composable container, and AI subject evaluation heuristics (`Subjects.kt`).
    - `androidMain`, `iosMain`, `jsMain`: Secrets resolution, Google Sign-In, and platform-native logging.
    - `webMain`: Browser entry point hosting the Compose Canvas/Wasm DOM container (`main.kt`).

---

## 2. Catalog & Offline Generation Pipeline

To eliminate runtime latency and generative AI quota consumption for mainstream trivia, the application relies on an offline pre-generated catalog of **1,610 quizzes** across 7 primary categories:
`geography`, `science`, `history`, `music`, `cinema`, `literature`, `pop-culture` (230 distinct topics per category).

### 2.1. Structural Invariants
Every quiz seed (`functions/scripts/seeds/<category>/<slug>.json`) adheres to strict invariants:
1. **Clean Inquiry Text**: Zero brackets, subject prefixes, or question counter artifacts in `inquiry` strings (e.g. `"Who directed the film 'Taxi Driver'?"`, never `"[Taxi Driver Q1]..."`).
2. **Capitalized Options**: All four multiple-choice options in both English and French must start with an uppercase letter, including French grammatical articles (`"L'Australie"`, `"La Seine"`).
3. **Canonical Entity Exclusivity**: Exactly ONE comprehensive quiz per band, franchise, author, director, or historical era. Sub-topic splitting (e.g. separate band vs album quizzes) is strictly forbidden.
4. **Bilingual Parity**: Exactly 100 questions in `questions` and 100 parallel translations in `strings.fr`.

### 2.2. Generator & Validation Tooling
```bash
# 1. Verify entity uniqueness and prevent duplicate subjects
node functions/scripts/check-collisions.js

# 2. Bulk generate offline topic seeds
node functions/scripts/generators/bulk/generate-all.js

# 3. Clean prefixes and validate capitalization invariants
node functions/scripts/clean-quizzes.js

# 4. Export static crawlable HTML pages and sitemap for search crawlers (SEO)
node functions/scripts/export-static-html.js

# 5. Build optimized CDN metadata bundle
node functions/scripts/build-cdn-assets.js
```

---

## 3. Cloud Group Scoreboards & Security Rules

Users can create and join collaborative trivia challenge groups using unique 3-digit identifiers (e.g., `104`, `872`):
- **Model**: `Group(members = mapOf(uid to name), scores = mapOf(quizId to mapOf(uid to score)))`.
- **Ranking**: Computes the top four scores per quiz (`Group.ranking(quizId)`).
- **Firestore Security Rules**: Configured in `quiz/shared/firestore.rules` under `/groups/{groupId}`, ensuring users can join groups, contribute scores, and query group rankings while preventing unauthorized data manipulation.

---

## 4. Verification & Testing

### 4.1. Model Serialization Invariants (`ModelWireTest`)
`quiz/compose/src/commonTest/.../ModelWireTest.kt` pins the exact wire serialization format of Firestore documents (`Ask`, `Trivia`, `Board`, `User`) and monitors localization key stability via SHA checksums (`PINNED_VERSION = 12`). Any intentional schema migration must be accompanied by an update to these pinned assertions.

### 4.2. Algorithmic Domain Tests (`CommonTest`)
`quiz/shared/src/commonTest/.../CommonTest.kt` validates:
- Multi-tier difficulty distribution (`Difficulty.Easy`, `Hard`, `Expert`).
- Fuzzy subject matching and duplicate catalog detection (`Subjects.similar`).
- Subject qualification criteria for dynamic user inquiries.
- Group ranking calculation (top 4 participants) and 3-digit alphanumeric code generation.

### 4.3. Test Execution Commands
```bash
# Run multiplatform presentation tests (JVM, JS, iOS Simulator)
./gradlew :quiz:compose:allTests

# Run shared infrastructure & domain unit tests
./gradlew :quiz:shared:testAndroidHostTest :quiz:shared:jsNodeTest

# Hot-reload web development bundle
./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync
```

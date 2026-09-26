# Implementation Roadmap: Shared Polyglot Dynamic Translation Module

## 1. Overview
- **Objective**: Extract the Gemini-based dynamic UI translation and Firestore caching pipeline currently used in `quiz` into an independent multiplatform module (`:polyglot`), enabling `tremenz` (and future modules) to dynamically translate web labels and cache translations on the fly.
- **Blast Radius**: High modularity, Low regression risk. Impacted modules: `settings.gradle.kts`, `:polyglot` (new module), `:tremenz:shared`.

## 2. Invariants & Rules Checklist
- [ ] Imports: Clean top-level imports only (no inline fully qualified types).
- [ ] Folder & Sibling Naming: `polyglot` starts with unique initial `p`; subpackages follow Tregz naming rules.
- [ ] Secrets Safety: `GEMINI_API_KEY` resolved through platform `Secrets` (gitignored env / assets / process.env).
- [ ] Graceful Fallback: If network / quota / Gemini / Firestore fails, UI seamlessly displays English default strings without crashing.
- [ ] Token Economy: Translations are cached in Firestore per language & version; Gemini is only invoked once per language per version release.

---

## 3. Step-by-Step Implementation Recipes

### Step 3.1: Register `:polyglot` Module in Gradle
- **Target File**: `file:///Users/Jerome/Code/Kotlin/Tregz/settings.gradle.kts`
- **Anchor**: Line 40
- **Action**: Add `include(":polyglot")`

### Step 3.2: Create `polyglot/build.gradle.kts`
- **Target File**: `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/build.gradle.kts`
- **Action**: Create build script configured for Android, JS, and iOS targets with dependencies:
  - `libs.kotlinx.coroutines.core`
  - `libs.kotlinx.serialization.json`
  - `libs.generativeai.kmp`
  - `libs.firebase.firestore`
  - `libs.firebase.auth`
  - `libs.ktor.client.core`
  - Android: `libs.dotenv.kotlin`

### Step 3.3: Implement `polyglot` Platform DI (`Language` & `Secrets`)
- **Target Files**:
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/commonMain/kotlin/com/tregz/polyglot/di/Language.kt`
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/androidMain/kotlin/com/tregz/polyglot/di/Language.android.kt`
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/jsMain/kotlin/com/tregz/polyglot/di/Language.js.kt`
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/iosMain/kotlin/com/tregz/polyglot/di/Language.ios.kt`
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/commonMain/kotlin/com/tregz/polyglot/di/Secrets.kt`
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/androidMain/kotlin/com/tregz/polyglot/di/Secrets.android.kt`
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/jsMain/kotlin/com/tregz/polyglot/di/Secrets.js.kt`
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/iosMain/kotlin/com/tregz/polyglot/di/Secrets.ios.kt`

### Step 3.4: Implement AI Translation Engine (`Gemini` & `PolyglotTranslator`)
- **Target Files**:
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/commonMain/kotlin/com/tregz/polyglot/ai/Gemini.kt`
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/commonMain/kotlin/com/tregz/polyglot/ai/PolyglotTranslator.kt`
- **Logic**:
  - Uses `gemini-flash-lite-latest` via `GenerativeModel`.
  - Prompts Gemini to translate values of `Map<String, String>` into target language code, returning valid JSON format `{ "key": "translated_value" }`.
  - Parses JSON into a `Map<String, String>` with graceful error handling.

### Step 3.5: Implement Cloud Cache & Orchestrator (`PolyglotCache` & `PolyglotManager`)
- **Target Files**:
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/commonMain/kotlin/com/tregz/polyglot/io/cloud/PolyglotCache.kt`
  - `file:///Users/Jerome/Code/Kotlin/Tregz/polyglot/src/commonMain/kotlin/com/tregz/polyglot/PolyglotManager.kt`
- **Logic**:
  - `PolyglotCache`: Reads/writes document `collection/lang` from Firestore with a `version` check.
  - `PolyglotManager`: Coordinates cache check -> Gemini generation fallback on miss -> async upload -> updates `StateFlow<Map<String, String>>`.

### Step 3.6: Integrate `:polyglot` into `:tremenz:shared`
- **Target Files**:
  - `file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/shared/build.gradle.kts`: Add `implementation(projects.polyglot)`.
  - `file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/shared/src/commonMain/kotlin/com/tregz/tremenz/ui/label/LabelKey.kt`: Provide `LabelKey.defaultMap: Map<String, String>`.
  - `file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/shared/src/jsMain/kotlin/com/tregz/tremenz/ui/label/LabelText.kt`: Use `PolyglotManager` to resolve translated labels on JS.

---

## 4. Verification & Testing Matrix
- **Compilation Check**:
  ```bash
  ./gradlew :polyglot:compileKotlinJs :polyglot:compileAndroidMain
  ./gradlew :tremenz:shared:compileKotlinJs :tremenz:shared:compileAndroidMain
  ```
- **Test Verification**:
  ```bash
  ./gradlew :tremenz:shared:testAndroidHostTest
  ```
- **Expected Outcome**: All targets compile cleanly and existing unit tests pass without regressions.

---

## 5. Claude Code Directives
- Follow each step sequentially.
- Maintain senior mobile hygiene and top-level imports.
- Run Gradle compilation checks immediately upon completing the changes.

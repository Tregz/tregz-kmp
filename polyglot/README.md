# Polyglot — KMP Cloud-Cached Localization & AI Translation Module

`polyglot` (`com.tregz.polyglot`) is a Kotlin Multiplatform library inside `Tregz` providing runtime UI string localization across **Android**, **iOS**, and **Web (JS)** backed by **Cloud Firestore** caching and **Gemini Flash** translation.

---

## 1. Architecture & Data Flow

1. **Resolution Pipeline (`PolyglotManager`)**:
   - Exposes `strings: StateFlow<Map<String, String>>`, initialized to `defaultStrings` (English source map).
   - `loadTranslations(langCode)` serializes concurrent requests via a `Mutex` and drops superseded in-flight requests (`requestedLanguage != langCode`).
   - **English / Blank Short-Circuit**: `"en"` or blank `langCode` immediately resets `_strings` to `defaultStrings` without querying Firestore or calling Gemini (supporting runtime Android/Web locale switches back to English).
   - **Cache Lookup (`PolyglotCache` / `PolyglotFirestoreCache`)**: Reads `collectionPath / "$documentPrefix$langCode"` (e.g., `strings/tremenz-fr`) and checks `version`:
     - `version == expectedVersion` → `Hit`
     - Missing doc or `version < expectedVersion` → `Miss` (triggers Gemini translation and overwrites cache)
     - `version > expectedVersion` or network/auth error → `Error` (leaves newer client docs untouched and avoids re-paying for AI translation)
   - **Failure Backoff**: Any cache `Error` or failed translation records a `TimeMark` in `failures[langCode]`, suppressing retries for `5 minutes` (`FAILURE_BACKOFF`).

2. **Validation Guardrails (`PolyglotValidator`)**:
   - `sanitize(source, candidate)` discards unknown keys, blank values, and any translation whose sorted placeholder tokens (`%s`, `%1$d`, `{name}`, `${name}`, `{{name}}`) do not match the source string.
   - `isAcceptable(source, sanitized)` requires **>= 80%** (`MIN_COVERAGE_PERCENT = 80`) of non-blank source entries to survive sanitization before updating UI state or uploading to Firestore.

3. **Platform Wiring**:
   - Each platform implements `expect val language: Language` (`di/Language.*.kt`), `Secrets`, and `ensureFirebaseInitialized()` (`io/cloud/PolyglotFirebase.*.kt`).
   - In Jetpack Compose (`androidMain`), callers should pass `LocalInspectionMode.current` short-circuiting before invoking `loadTranslations()` so Android Studio `@Preview` renders never trigger network or Firebase initialization calls.

---

## 2. Requirements

- **Kotlin Multiplatform Targets**: `android` (`compileSdk = 37.1`, `minSdk = 26`), `iosArm64`, `iosSimulatorArm64`, `js` (browser + nodejs).
- **Secrets**: `GEMINI_API_KEY` must be configured per target via `Secrets` (never committed).
- **Firestore**: Anonymous Firebase Auth enabled (`PolyglotFirestoreCache.ensureAuth()`) with rules permitting read/write on the target `collectionPath`.

---

## 3. Testing

Pure unit tests live in `polyglot/src/commonTest/kotlin/com/tregz/polyglot/PolyglotManagerTest.kt` and inject fake `PolyglotCache` and `PolyglotTranslator` implementations over `kotlinx-coroutines-test`:

```bash
# Run Polyglot host unit tests
./gradlew :polyglot:testAndroidHostTest
```

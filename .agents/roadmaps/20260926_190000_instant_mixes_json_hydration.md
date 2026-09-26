# Roadmap: Instant Mixes JSON Hydration & Firebase Re-sync

- **Date**: 2026-09-26
- **Target**: `tremenz/`
- **Status**: Completed & Verified

## Motivation
When visiting the website or starting the app, the Mixes catalogue takes noticeable time to appear. It previously awaited Firebase SDK initialization, anonymous authentication, 3 collection queries (`apero`, `bistro`, `club`), subcollection queries for each mix (`list`), and poster download URL resolution against Firebase Storage.

By pre-bundling a `mixes.json` snapshot of the catalogue, the application hydrates all playlists instantly upon startup. Once the background Firebase sync completes, it non-destructively reconciles / upserts any updates into the repository with zero UI flicker or item duplication.

## Milestones

1. **Asset Generation & Automation Script**:
   - `tremenz/scripts/export_mixes.mjs`: Script to export all Firestore documents, tracks, and Storage download URLs into `mixes.json`.
   - Generated assets placed in:
     - `tremenz/mixes.json`
     - `tremenz/shared/src/jsMain/resources/mixes.json`
     - `tremenz/shared/src/androidMain/assets/mixes.json`

2. **Parser & Repository Upsert Support**:
   - `commonMain`:
     - In `ModelParser.kt`: `expect fun parseMixesJson(jsonString: String): List<Pair<ModelData.Audio?, ModelData.Video>>`
     - In `ModelRepository.kt`: Add `setMixes(pairs)` and enhance `add(audio, video, posterUrl)` to perform idempotent upserts based on ID and media type.
   - `jsMain`:
     - Implement `actual fun parseMixesJson(...)` and `ModelRepository.loadMixes()` using `window.fetch("mixes.json")`.
     - Update `Main.kt` to trigger `ModelRepository.loadMixes()` on initial `LaunchedEffect`.
   - `androidMain`:
     - Implement `actual fun parseMixesJson(...)` and `ModelRepository.loadMixes(context: Context)`.
     - Update `MainActivity.kt` to trigger `ModelRepository.loadMixes(this)`.

3. **Automated Verification & Unit Tests**:
   - Unit tests in `ModelRepositoryTest.kt` verifying `parseMixes` correctly decodes audio, video, track lists, and poster URLs.
   - Tests validating that calling `ModelRepository.add(...)` after `setMixes(...)` updates items in place without duplicate records.
   - Build verification:
     - `./gradlew :tremenz:shared:testAndroidHostTest`
     - `./gradlew :tremenz:shared:compileKotlinJs`
     - `./gradlew :tremenz:shared:jsDevelopmentExecutableCompileSync`

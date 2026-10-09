# Audit Catalog Expansion & KMP Hardening (2026-10-08)

## 1. Overview
In this session, an autonomous deep audit pass was conducted across the Tregz repository (`/Users/Jerome/Code/Kotlin/Tregz`), adapting the daily audit scheduler architecture originally designed for Simaudio. All discovered non-conformances were remediated in `godlike` mode (without committing).

## 2. Audits Performed & Findings Remediated

### A1 (Repo & Secret Hygiene)
- **Finding**: Accidental git tracking of a 114KB binary image file `private` in the repository root.
- **Remediation**: Untracked `private` via `git rm --cached private` and added `/private` to root `.gitignore`.

### A3 (Static Analysis & Lint)
- **Finding**: Manifest label redundancy in `:tremenz:android/AndroidManifest.xml` and unnecessary safe call on non-null timer in `MediaEmbed.kt`.
- **Remediation**: Removed redundant attribute and simplified safe call.

### A4 (Translations & Resource Strings)
- **Finding**: Missing French translation key `<string name="channel_off_air">` in `values-fr/strings.xml`.
- **Remediation**: Added `<string name="channel_off_air">Rien de prévu à cette heure</string>`.

### A7 (Volume & DSP Audio Safety)
- **Finding**: Verified PCM sample clamping `[-32768, 32767]` in `:miksing` (`LocalDspSeparator.kt`, `AudioGenerator.kt`).

### A8 (Concurrency & Lifecycle)
- **Finding**: Unconfined `GlobalScope.launch` in `RemoteApiSeparator.kt` and reflection-based launch names in `quiz/compose` (`Resources.kt`, `Presenter.kt`).
- **Remediation**: Scoped within structured `coroutineScope` and replaced reflection with clean string literals.

### A9 (Cloud & Trust Boundaries)
- **Finding**: Cleartext traffic was enabled in `tremenz/android/AndroidManifest.xml`, `ReceiverMain` was exported without intent filtering necessity, Cloud Functions `videoId` lacked validation, and Firestore rules lacked authenticated UID ownership enforcement.
- **Remediation**: Disabled cleartext traffic, unexported `ReceiverMain`, added strict 11-character regex `/^[a-zA-Z0-9_-]{11}$/` in `functions/index.js`, and bound `userId == request.auth.uid` in `quiz/shared/firestore.rules`.

### A10 (KMP & iOS Targets)
- **Finding**: Missing `bundleId` compiler warning when building debug XCFramework in `quiz/shared`.
- **Remediation**: Configured `binaryOption("bundleId", "com.tregz.$xcName")` in `quiz/shared/build.gradle.kts`.

### A11 (Material Design 3 & Accessibility)
- **Finding**: Android 15 edge-to-edge was missing in `:tremenz:android` and `:miksing`; raw `fontSize = 12..18.sp` and `RoundedCornerShape(8.dp)` bypassed theme tokens across 7 files; answer options in `Quiz.kt` lacked unified accessibility radio semantics.
- **Remediation**:
  - Added `enableEdgeToEdge()` in `MainActivity.kt` for both `:tremenz:android` and `:miksing`.
  - Replaced raw text sizes and shapes with `MaterialTheme.typography` and `MaterialTheme.shapes` in `PageHeading.kt`, `PageEmptyState.kt`, `PageAbout.kt`, `PageNews.kt`, `PageContact.kt`, `PagePhotos.kt`, `ScreenTracks.kt`, `ScreenLibrary.kt`, and `App.kt`.
  - Upgraded radio option selection in `Quiz.kt` to `Modifier.selectable(..., role = Role.RadioButton)` with `RadioButton(onClick = null)`.

## 3. Backport to Simaudio & Shared Intelligence
- Created `intelligence/Global/.agents/rules/daily-audit-scheduler.md` defining the 13-category audit catalog and pace calculations.
- Symlinked `.agents/rules/daily-audit-scheduler.md` in Tregz.
- Documented cadence policy: Unattended runs must execute **daily (03:00)** rather than hourly to prevent Gradle cache churn and token waste.

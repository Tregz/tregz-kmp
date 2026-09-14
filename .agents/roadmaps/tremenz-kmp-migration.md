# Tremenz Compose Multiplatform Migration Roadmap

## Goal Description
Modernize the `tremenz` Android app into a Compose Multiplatform (KMP) project that shares UI components and design (Material 3) with a new Web target. The KMP web target will subsume the existing static website (currently in `src/webMain/resources`), while extending it with Web-exclusive tabs (News, Photos, Contact). Platform-specific logic (Firebase, Media playback, Cast) must be cleanly abstracted.

## Proposed Migration Phases

### Phase 1: Build Configuration Migration
Convert `tremenz/build.gradle.kts` from a standard Android app to a KMP project.
*   **[MODIFY]** `tremenz/build.gradle.kts`:
    *   Replace `com.android.application` with `org.jetbrains.kotlin.multiplatform` and `com.android.application` (or `androidMultiplatform` if using convention plugins like `robbins`).
    *   Define `android {}` and `js { browser() }` (or `wasmJs`) targets.
    *   Migrate dependencies into `sourceSets { commonMain { ... }, androidMain { ... } }`.
    *   Replace Google Firebase Android dependencies with `dev.gitlive` KMP Firebase equivalents for shared logic, keeping specific Google Services only in `androidMain` where necessary.

### Phase 2: Project Source Set Restructuring
Align the source directory structure with KMP conventions.
*   **[MOVE]** `src/main/java` -> `src/androidMain/kotlin`
*   **[MOVE]** `src/main/res` & `AndroidManifest.xml` -> `src/androidMain/`
*   **[NEW]** `src/commonMain/kotlin/com/tregz/tremenz/`
    *   Move shared Compose UI (`ui/component`, `ui/theme`, `ui/screen`) from Android to Common.
*   **[NEW]** `src/webMain/kotlin/com/tregz/tremenz/`
    *   Establish entry point `Main.kt` (`CanvasBasedWindow` or `renderComposable`).

### Phase 3: Platform Abstraction (Expect/Actual)
Isolate logic that currently relies on Android-native frameworks.
*   **Media Playback (`io/audio`, `io/player`)**: Create `expect class TremenzPlayer` in `commonMain`. 
    *   `androidMain` `actual`: Wrap the existing Android ExoPlayer/MediaPlayer implementation.
    *   `webMain` `actual`: Implement HTML5 `<audio>` or Web Audio API wrapper.
*   **Cast (`io/cast`)**: Create `expect` interface for Cast operations.
    *   `androidMain`: Use `play-services-cast-framework`.
    *   `webMain`: Stub out or implement Chrome Sender API.
*   **Firebase (`io/cloud`)**: Migrate common Firestore/Auth/Analytics calls to GitLive Firebase KMP SDK, or use `expect/actual` if sticking to native SDKs for specific features (e.g. Crashlytics).

### Phase 4: Shared UI & Navigation
Refactor the Compose UI to build cross-platform screens.
*   Extract the core app layout (App Scaffold, Navigation Suite) into `commonMain/kotlin/.../App.kt`.
*   Ensure M3 Theme is strictly multiplatform (remove any Android-specific `dynamicDarkColorScheme` if used, or handle it via expect/actual).
*   **Web-Exclusive Tabs**:
    *   Implement **News**, **Photos**, and **Contact** screens in `commonMain/kotlin/.../ui/screen`.
    *   Abstract navigation routes so that the Web target includes these three routes in its Navigation Suite/Drawer, while the Android target filters them out.

### Phase 5: Web Entry Point & Static Asset Integration
Integrate KMP Web with the existing static website resources.
*   The existing static assets in `src/webMain/resources` (e.g., `index.html`, CSS, PHP scripts, `assets/`, `docs/`) will serve as the host environment.
*   Modify `index.html` to load the compiled Kotlin/JS (or Wasm) script bundle.
*   Verify KMP resource access (`composeResources`) or adapt to load images directly from the static `assets/` folder.

## User Review Required & Open Questions

> [!IMPORTANT]
> **Web Target: JS vs WasmJs**
> `quiz/shared` and `robbins` both use `js { browser() }`. Should we stick to `js` for Tremenz to ensure compatibility, or promote it to `wasmJs` for better performance? Note: Wasm doesn't yet support all KMP libraries.

> [!WARNING]
> **GitLive Firebase vs. Expect/Actual Native**
> The Android app heavily uses `com.google.firebase.*`. We can switch these to `dev.gitlive.*` (which wraps Web and Android Firebase natively), but this requires refactoring the `io/cloud` layer completely. Alternatively, we can leave `io/cloud` as Android-only and create simple interfaces to bridge what the Web needs. 

> [!NOTE]
> **Routing / URLs on Web**
> The website currently relies on static pages (`order-fr.html`, `booking.php`). In a Compose Web App, routing is typically Single Page App (SPA) based. How should we handle legacy PHP/HTML links?

## Verification Plan

### Automated Tests
- `./gradlew :tremenz:test` to verify common/android logic.
- `./gradlew :tremenz:jsBrowserTest` (if added) for web logic verification.

### Manual Verification
- `./gradlew :tremenz:assembleDebug`: Verify the Android app compiles and launches correctly without regressions.
- `./gradlew :tremenz:jsBrowserDevelopmentRun`: Launch the Web target locally. Verify that the News, Photos, and Contact tabs are visible and styled consistently with Material 3. Verify media playback works in-browser.

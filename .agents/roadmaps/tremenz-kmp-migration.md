# Tremenz Compose Multiplatform Migration Roadmap

## Goal Description
Modernize the `tremenz` Android app into a Compose Multiplatform (KMP) project that shares UI components and design (Material 3) with a new Web target. The KMP web target will subsume the existing static website (currently in `src/webMain/resources`), while extending it with Web-exclusive tabs (News, Photos, Contact). Platform-specific logic (Firebase, Media playback, Cast) must be cleanly abstracted.

## Proposed Migration Phases

### Phase 1: Build Configuration Migration

> [!CAUTION]
> **BLOCKER — verified 2026-09-14. The original Phase 1 is not implementable as written.**
> Applying `org.jetbrains.kotlin.multiplatform` alongside `com.android.application` fails hard on
> this repo's AGP 9.4.0. Verbatim Gradle error:
>
> ```
> Failed to apply plugin 'com.android.internal.application'.
>   java.lang.IllegalStateException: The 'com.android.library' (or 'com.android.application')
>   plugin is not compatible with the 'org.jetbrains.kotlin.multiplatform' plugin since AGP 9.0.
> ```
>
> AGP offers two escapes, only one of which is viable here:
> * *Rejected* — set `android.builtInKotlin=false` and `android.newDsl=false`. AGP labels this a
>   temporary bypass, and both flags are repo-wide. Every module here (`quiz/android`,
>   `quiz/compose`, `quiz/shared`, `miksing`, `robbins`) uses the new `kotlin { android { … } }`
>   DSL, so disabling it breaks the whole build.
> * *Required* — `com.android.kotlin.multiplatform.library` is a **library** plugin and cannot
>   carry `applicationId`, `AndroidManifest.xml` or `google-services`. The `tremenz` module must
>   therefore be **split in two**.

Split `tremenz` into a KMP library plus a thin Android application host, mirroring the structure
this repo already uses for `quiz/shared` + `quiz/android`.

*   **[NEW MODULE]** `tremenz/shared/` — the KMP library (`com.tregz.tremenz.shared`):
    *   Plugins: `androidMultiplatform`, `kotlinMultiplatform`, `composeMultiplatform`, `composeCompiler`.
    *   Targets: `android { }` and `js { browser() }` + `binaries.executable()`.
    *   Holds `commonMain` / `androidMain` / `webMain` source sets and all shared Compose UI.
*   **[NEW MODULE]** `tremenz/android/` — the Android app host (`com.tregz.tremenz.android`):
    *   Plugins: `androidApplication`, `composeCompiler`, `google-services`. **No KMP plugin.**
    *   Keeps `applicationId = "com.tregz.tremenz.android"`, `AndroidManifest.xml`, launcher
        resources, `MainActivity`, and the Cast / notification / receiver services.
    *   Depends on `projects.tremenz.shared`.
*   **[MODIFY]** `settings.gradle.kts`: replace `include(":tremenz")` with
    `include(":tremenz:shared")` and `include(":tremenz:android")`.
*   Migrate dependencies into `sourceSets { commonMain { … }, androidMain { … } }`.
*   Keep the Google Firebase Android SDKs in `androidMain`; see the GitLive note below.

> [!NOTE]
> **Executed 2026-09-14 — with one correction to the cut line, and NOT yet compiled.**
>
> The split above placed "the Cast / notification / receiver services" in the Android host. That
> arrangement is a dependency cycle: `ui/screen/ScreenApp.kt` and `ui/component/ContainerPlayer.kt`
> (shared UI) both import `io.notify.NotifyService`, and `NotifyService` imports
> `io.receiver.ReceiverMain`. `shared` cannot depend on `android`.
>
> Actual placement — `android` holds only what is genuinely host-bound:
> * `tremenz/android/` — `ui/MainActivity.kt`, `io/cast/*` (`CastProvider` imports `MainActivity`),
>   `AndroidManifest.xml`, `keepRules/`, `google-services.json`, and the two instrumented tests.
> * `tremenz/shared/` — everything else, all in `androidMain` for now: `ui/{component,screen,theme,web}`,
>   `io/{audio,build,cloud,model,notify,player,receiver}`, plus `res/`, `assets/` and the three unit
>   tests (`androidHostTest`). `commonMain` is empty until Phase 2.
>
> `res/` had to move to `shared/androidMain/res` with `namespace = "com.tregz.tremenz"` — six shared
> files import `com.tregz.tremenz.R`, and `CastProvider` in the host reads it back through library
> resource merging. Because the host namespace is now `com.tregz.tremenz.android`, the relative
> `android:name=".ui.MainActivity"` style manifest entries were rewritten to fully qualified names.
>
> Cast staying host-side does not conflict with Phase 3: when the `expect` interface lands in
> `commonMain`, `io/cast` moves down into `shared/androidMain` as the `actual`, and only
> `CastProvider`'s `MainActivity` reference needs breaking.
>
> **Outstanding:** no Gradle task has been run against the new layout. See Verification Plan.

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

> [!NOTE]
> **Executed 2026-09-14 — wider than the three bullets above, and NOT yet compiled.**
>
> The three abstractions listed were necessary but far from sufficient. Phase 2 moved
> `ui/{component,screen,theme}` into `commonMain` while those files still reached for `R`,
> `AndroidView`, `WebView`, `SurfaceView`, `MediaRouteButton`, `SharedPreferences`, `Context`,
> `LocalConfiguration`, LiveData and Coil. Fourteen `expect` declarations were needed, each with an
> `androidMain` and a `jsMain` `actual`:
>
> | Declaration | Location | Android `actual` | JS `actual` |
> |---|---|---|---|
> | `CloudSource` | `io/cloud` | delegates to `FirebaseCloud` | stub → Phase 5 |
> | `PlayerMedia` | `io/player` | wraps `PlayerVideo`, exposes `.video` to the host | detached `<video>` element |
> | `parseSongsJson` | `io/model` | `org.json` + `Calendar` | `JSON.parse` + `Date` |
> | `rememberAudioRouter` | `io/audio` | `AudioManager` communication device | empty (no browser API) |
> | `iconPainter` | `ui/icon` | `R.drawable` + Material icons | placeholder → Phase 5 |
> | `labelText` | `ui/label` | `R.string` | English literals → Phase 5 |
> | `MediaCast` | `ui/media` | `MediaRouteButton` | no-op |
> | `MediaEmbedVideo` / `MediaEmbedAudio` | `ui/media` | `WebView` + `ui/web` extensions | placeholder → Phase 5 |
> | `MediaImage` | `ui/media` | Coil `AsyncImage` | placeholder → Phase 5 |
> | `MediaOverlay` | `ui/media` | `LoadingView` | `CircularProgressIndicator` |
> | `MediaSurface` | `ui/media` | `SurfaceView` + holder callback | placeholder → Phase 5 |
> | `isLandscape` | `ui/screen` | `LocalConfiguration` | `window` dimensions |
> | `dynamicColorScheme` | `ui/theme` | Android 12+ wallpaper palette | null |
>
> Beyond expect/actual, three things had to change shape rather than be abstracted:
> * **LiveData → StateFlow.** `androidx.lifecycle.MutableLiveData` has no common equivalent, so
>   `ModelRepository.LIVE`/`SONGS_LIVE` are now `StateFlow` read with `collectAsState()`.
>   `kotlinx-coroutines-core` was added to `commonMain`.
> * **`SharedPreferences` hoisted out of `ScreenApp`.** The `prefs` and `context` parameters are
>   gone; the host now passes `hasAcceptedTerms: Boolean` and `onAcceptTerms: () -> Unit`.
> * **Poster resolution moved to the cloud layer.** `ModelRepository.add` took a Firebase Storage
>   dependency; it now receives a resolved `posterUrl: String?` from `FirebaseCloud`.
>
> Other moves: `FirebaseCloud.Path` became the common `CloudPath`; `ModelData` and
> `ModelRepository` moved to `commonMain` (with `Section.icon` retyped from an Android drawable
> `Int` to `IconKey`); `NotifyService` now implements a common `NotifyPlayback` interface;
> `LoadingView` — a raw `android.view.View` that Phase 2 had put in `commonMain` — moved back to
> `androidMain`. `ModelRepository.loadSongs(Context)` is now an `androidMain` extension.
>
> Naming note: the roadmap called the player `TremenzPlayer`, which violates the repo's
> folder-prefixed convention (`.agents/rules/project-structure.md`). It shipped as `PlayerMedia`,
> alongside the existing `PlayerVideo`.
>
> Cast was deliberately *not* moved down into `shared/androidMain` as Phase 1 anticipated. The only
> Cast operation shared UI performs is rendering the route button, which `MediaCast` covers using
> the cast framework already on `shared`'s Android classpath. Session lifecycle and media load stay
> in the host, where `CastProvider`'s `MainActivity` reference lives — nothing in `commonMain`
> references them, so no `expect` interface is warranted yet.
>
> **Outstanding — this is the same blocker Phase 1 recorded.** `./gradlew
> :tremenz:shared:compileCommonMainKotlinMetadata` is still refused by the agent permission layer
> even though `.claude/settings.local.json` now allowlists `Bash(./gradlew :tremenz:*)`, so **no
> Gradle task has been run against these changes.** Verified statically only: `commonMain` is free
> of `android.*` / `R` / `org.json` / `java.*` / Coil / Google imports, and all 14 `expect`
> declarations have both actuals. The metadata compile, `:tremenz:android:assembleDebug` and
> `:tremenz:shared:testAndroidHostTest` all still need to be run.

### Phase 4: Shared UI & Navigation
Refactor the Compose UI to build cross-platform screens.
*   Extract the core app layout (App Scaffold, Navigation Suite) into `commonMain/kotlin/.../App.kt`.
*   Ensure M3 Theme is strictly multiplatform (remove any Android-specific `dynamicDarkColorScheme` if used, or handle it via expect/actual).
*   **Web-Exclusive Tabs**:
    *   Implement **News**, **Photos**, and **Contact** screens in `commonMain/kotlin/.../ui/screen`.
    *   Abstract navigation routes so that the Web target includes these three routes in its Navigation Suite/Drawer, while the Android target filters them out.

> [!NOTE]
> **Executed 2026-09-14 — and, like Phases 1 and 3, NOT yet compiled.**
>
> `ScreenApp.kt` was the whole app: scaffold, top bar, bottom nav, dialogs, player and both tab
> bodies in one 610-line composable. It is gone, split into a shell plus five destinations:
>
> * `commonMain/.../App.kt` — the shell. Scaffold, `TopAppBar`, `NavigationBar` built by iterating
>   the route list, the terms / audio-output dialogs, the track-details sheet, the immersive
>   landscape branch, and the persistent 16:9 `ContainerPlayer`.
> * `ui/screen/ScreenLibrary.kt` — the Playlists body (audio-only switch, Apero/Bistro/Club).
> * `ui/screen/ScreenTracks.kt` — the Tracks body (continuous-mix switch, songs).
> * `ui/page/{PageNews,PagePhotos,PageContact}.kt` — the three Web exclusive destinations, plus
>   `PageHeading` and `PageEmptyState` shared between them.
>
> **Route abstraction.** `ui/route/RouteKey.kt` declares all five destinations once, each carrying
> its `IconKey`, `LabelKey`, a `hasPlayer` flag and a `webOnly` flag. `ui/route/RouteSet.kt` is the
> `expect fun routeSet(): List<RouteKey>` that decides membership — `androidMain` returns
> `entries.filterNot { it.webOnly }`, `jsMain` returns all five. `App` never branches on platform.
>
> **The roadmap said to put News/Photos/Contact in `ui/screen`.** That would have made seven files
> in one folder, and `.agents/rules/project-structure.md` says to split past five. They live in a
> new sibling `ui/page/` instead — apt, since they are the pages that subsume the static site.
> Folder initials stay unique across `ui/`: component, icon, label, media, page, route, screen,
> theme, web.
>
> **A landscape bug this surfaced.** `ScreenApp` handed the whole viewport to the player whenever
> `isLandscape()`. A browser window is landscape nearly always, so the Web build would have been a
> black player with no navigation at all. Added `ui/screen/ScreenImmersive.kt` —
> `expect fun isImmersiveLandscape()`, true on Android, false on JS — and gated the branch on both.
>
> **Theme.** Already `expect/actual` from Phase 3, so `dynamicDarkColorScheme` needed no further
> work. What was wrong is that the schemes were the untouched Material template purples while every
> surface hardcoded brand hex, so `MaterialTheme` was decorative. `Color.kt` now names the brand
> palette and `Theme.kt` builds the M3 schemes from it; the shell and the new screens read
> `MaterialTheme.colorScheme` instead of literals. The dark values are the exact hex the old code
> used, so Android renders unchanged. Two deliberate default changes in `TregzTheme`:
> `darkTheme = true` (was `isSystemInDarkTheme()`, which the hardcoded colors ignored anyway) and
> `dynamicColor = false`, so a wallpaper palette cannot pull Android off the shared brand. Both
> remain parameters.
>
> **Hosts.** `MainActivity` calls `App` instead of `ScreenApp` and gained `openLink`, which hands a
> `mailto:`/`https:` URL to the system with the no-handler case caught. `jsMain/Main.kt` is no
> longer a stub: it holds the web playback state and renders `App`, so the five tabs are reachable.
>
> `booking.php` is now answered — `PageContact` builds the `mailto:` to `jerome@tremenz.com` from a
> name/email/message form, percent-encoding by hand since `java.net.URLEncoder` is JVM only.
> `PageNews` and `PagePhotos` render their full item layouts from lists that are empty until
> Phase 5 supplies a source (`jsMain/resources/assets/photo/` for the gallery); both show an empty
> state meanwhile.
>
> **Outstanding — same blocker as Phases 1 and 3, now confirmed to be the permission layer and not
> the allowlist.** `.claude/settings.local.json` does contain `Bash(./gradlew :tremenz:*)`, yet
> every `:tremenz:` invocation is still refused, down to a read-only `./gradlew :tremenz:shared:tasks`.
> Verified statically only: all 16 `expect` declarations have both an `androidMain` and a `jsMain`
> `actual`; `commonMain` is free of `android.*` / `java.*` / `R` / `org.json` / `kotlinx.browser` /
> Coil / Google imports. `:tremenz:shared:compileCommonMainKotlinMetadata`,
> `:tremenz:shared:compileKotlinJs`, `:tremenz:android:assembleDebug` and
> `:tremenz:shared:testAndroidHostTest` all still need to be run.

### Phase 5: Web Entry Point & Static Asset Integration
Integrate KMP Web with the existing static website resources.
*   The existing static assets in `src/webMain/resources` (e.g., `index.html`, CSS, PHP scripts, `assets/`, `docs/`) will serve as the host environment.
*   Modify `index.html` to load the compiled Kotlin/JS (or Wasm) script bundle.
*   Verify KMP resource access (`composeResources`) or adapt to load images directly from the static `assets/` folder.

## User Review Required & Open Questions

> [!IMPORTANT]
> **Web Target: JS vs WasmJs** — *proposed answer: `js`.*
> `quiz/shared` and `robbins` both use `js { browser() }`. Matching them keeps library
> compatibility and lets `tremenz` reuse the existing `copyWebpackResources` task pattern.
> Wasm doesn't yet support all KMP libraries.

> [!WARNING]
> **GitLive Firebase vs. Expect/Actual Native** — *proposed answer: expect/actual.*
> The Android app heavily uses `com.google.firebase.*`. Switching to `dev.gitlive.*` requires
> refactoring the `io/cloud` layer completely. The lower-risk alternative is to keep `io/cloud`
> Android-only behind an `expect class CloudSource`, and implement the Web `actual` against the
> Firebase JS SDK — a path already proven in this repo by `webMain/resources/index.js`
> (project `tremenz`) and by `robbins/src/webMain/kotlin/.../main.kt`.

> [!CAUTION]
> **Blocked on decisions before Phase 1 can start**
> 1. Approve the two-module split described in Phase 1 (it changes `settings.gradle.kts` and adds
>    a Gradle module — beyond what this roadmap originally scoped).
> 2. Grant the agent permission to run `./gradlew :tremenz:*` tasks. The project allowlist in
>    `.claude/settings.local.json` currently permits only a fixed set of `:shared:*` commands, so
>    the migration cannot be compiled or tested as it is written.

> [!NOTE]
> **Routing / URLs on Web**
> The website currently relies on static pages (`order-fr.html`, `booking.php`). In a Compose Web App, routing is typically Single Page App (SPA) based. Since Firebase Hosting is static-only, legacy PHP links (booking.php, etc.) must be replaced with Compose static routes or client-side form handlers.

## Verification Plan

Task paths below reflect the two-module split from Phase 1.

### Automated Tests
- `./gradlew :tremenz:shared:testAndroidHostTest` to verify common/android logic.
- `./gradlew :tremenz:shared:jsTest` (if added) for web logic verification.

### Manual Verification
- `./gradlew :tremenz:android:assembleDebug`: Verify the Android app compiles and launches correctly without regressions.
- `./gradlew :tremenz:shared:jsBrowserDevelopmentRun`: Launch the Web target locally. Verify that the News, Photos, and Contact tabs are visible and styled consistently with Material 3. Verify media playback works in-browser.

### Static Hosting (Firebase Hosting, static only)
- Add `tremenz/shared/firebase.json` pointing `hosting.public` at
  `build/kotlin-webpack/js/productionExecutable`, with an SPA rewrite to `/index.html`, mirroring
  `robbins/firebase.json`.
- `booking.php`, `en/booking.php`, `fr/booking.php` and `order-fr.php` cannot run on static
  hosting. Delete them and add `"**/*.php"` to `hosting.ignore` as a guard. Their only behaviour —
  emailing a booking request to `jerome@tremenz.com` — moves into the Compose **Contact** screen
  (Phase 4) as a client-side `mailto:` handler, which needs no backend.
- Confirm `assets/`, `docs/privacy.pdf` and `404.html` still deploy alongside the SPA bundle.

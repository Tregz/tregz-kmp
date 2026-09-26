# Tremenz - Jetpack Compose Audio/Video Streaming App Module

`tremenz` is an Android application module integrated into the `Tregz` project workspace (`com.tregz.tremenz`). It provides an interactive audiovisual playback interface built with **Jetpack Compose**, **Google Cast Framework**, **Firebase Cloud Services**, and **Coil**.

## Architecture & Key Features

1. **Jetpack Compose UI Paradigm**:
   - Modern single-activity (`MainActivity.kt`) UI architecture replacing legacy Android XML Views & Fragments.
   - Dynamic Navigation Suite Scaffold (`NavigationSuiteScaffold`) with Material 3 design tokens.
   - Media playback tabs for Audio (`Mixcloud` via WebView) and Video (`SurfaceView` + `MediaPlayer`).
   - Categorized section filter chips (`Apero`, `Bistro`, `Club`).
   - Modal bottom sheet displaying tracklists for selected media.
   - Dynamic Audio Output device picker dialog (Bluetooth / Speaker routing).
   - Embedded Google Cast MediaRouteButton for TV / remote playback.

2. **Data & Cloud Sync Layer**:
   - `DataCloud.kt` handles Cloud Firestore data synchronization.
   - Uses Kotlin Coroutine extensions (`tasks.await()`) for clean asynchronous data fetching without callback nesting.
   - Direct server fetching support (`Source.SERVER`) to bypass stale local cache when querying nested subcollections (`list` of tracks).

3. **Firebase Security & App Check**:
   - Integrates `firebase-appcheck-debug` for development and emulator execution.
   - `DebugAppCheckProviderFactory` is conditionally installed in `MainActivity.onCreate()` when `BuildConfig.DEBUG` is active.
   - Resolves HTTP 412 Storage errors by enforcing GCP default service account bucket re-linking.

## Project Requirements

- **SDK**: `minSdk = 26`, `compileSdk = 37`, `targetSdk = 37`
- **JVM Toolchain**: Java 17 / Kotlin 2.x
- **Build System**: Gradle with Type-Safe Project Accessors
- **Config File**: `google-services.json` must be present at `tremenz/google-services.json`

## Testing Suite

- **Unit Tests**: Located in `src/test/java/com/tregz/tremenz/data/DataModelsTest.kt`. Tests domain model instantiation and properties.
- **Instrumented Tests**: Located in `src/androidTest/java/com/tregz/tremenz/data/FirebaseInstrumented.kt`. Runs automated tests against Cloud Firestore authentication and video data retrieval.

## Building and Running

Run from the root workspace directory (`/Users/Jerome/Code/Kotlin/Tregz`):

### Android Application Module

```bash
# Compile debug APK
./gradlew :tremenz:assembleDebug

# Run unit tests
./gradlew :tremenz:testDebugUnitTest

# Run instrumented tests on active emulator/device
./gradlew :tremenz:connectedDebugAndroidTest
```

### Web Application Module (`:tremenz:shared`)

```bash
# Start development webpack dev server on localhost
./gradlew :tremenz:shared:jsBrowserDevelopmentRun

# Build production bundle
./gradlew :tremenz:shared:jsBrowserProductionWebpack

# Emulate production hosting locally with Firebase Emulator
(cd tremenz/shared && firebase emulators:start --only hosting)
```


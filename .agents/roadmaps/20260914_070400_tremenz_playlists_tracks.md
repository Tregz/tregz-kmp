# Roadmap: Tremenz Playlists & Tracks Navigation Redesign

- **Date**: 2026-09-14
- **Target**: `tremenz/`
- **Status**: Completed & Verified

## Completed Milestones

1. **Assets & Data Models**:
   - Copied `miksing-export.json` to `tremenz/src/main/assets/miksing-export.json`.
   - Added `ModelData.Song` in [`ModelData.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/main/java/com/tregz/tremenz/io/model/ModelData.kt) with YouTube poster & video URL generation.
   - Refactored [`ModelRepository.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/main/java/com/tregz/tremenz/io/model/ModelRepository.kt) with `parseSongs(jsonString)` pure function (31 songs parsed, sorted, and UTC year derived).

2. **YouTube Embedded Player & Loading Animation**:
   - Created custom `LoadingView` with spotlight animation in [`LoadingView.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/main/java/com/tregz/tremenz/ui/component/LoadingView.kt).
   - Embedded YouTube IFrame API with fixed positioning and JavaScript control bridge in [`WebExtension.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/main/java/com/tregz/tremenz/ui/web/WebExtension.kt).
   - Integrated into [`ContainerPlayer.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/main/java/com/tregz/tremenz/ui/component/ContainerPlayer.kt) with 16:9 ratio and crossfade between poster/loading and video frame.
   - Added transitional pause guards and service initialization safety in [`MainActivity.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/main/java/com/tregz/tremenz/ui/MainActivity.kt) and [`NotifyService.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/main/java/com/tregz/tremenz/io/notify/NotifyService.kt).

3. **UI & Navigation Redesign**:
   - Bottom navigation bar with "Playlists" and "Tracks" in [`ScreenApp.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/main/java/com/tregz/tremenz/ui/screen/ScreenApp.kt).
   - Header "Audio only" switch filtering playlists by media type.
   - Collapsible category rows ("Apero", "Bistro", "Club") with item counts.
   - Track details modal bottom sheet.

4. **Automated Host & Device Test Suites**:
   - **Host Unit Tests**:
     - [`ModelRepositoryTest.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/test/java/com/tregz/tremenz/io/model/ModelRepositoryTest.kt) (JSON parsing, sorting, year derivation, genre fallbacks, edge cases).
     - [`WebExtensionTest.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/test/java/com/tregz/tremenz/ui/web/WebExtensionTest.kt) (HTML generation, viewport, CSS, JS bridge).
     - [`DataModelsTest.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/test/java/com/tregz/tremenz/data/DataModelsTest.kt) (data models).
     - Execution: `./gradlew :tremenz:test` (11/11 passed).
   - **Device Instrumented Tests**:
     - [`ScreenAppDeviceTest.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/androidTest/java/com/tregz/tremenz/ui/screen/ScreenAppDeviceTest.kt) (Compose UI tests for tabs, switching, audio switch, collapsible categories).
     - [`FirebaseInstrumented.kt`](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/androidTest/java/com/tregz/tremenz/io/cloud/FirebaseInstrumented.kt) (Auth & Firestore).
     - Execution: `./gradlew :tremenz:connectedDebugAndroidTest` (7/7 passed).

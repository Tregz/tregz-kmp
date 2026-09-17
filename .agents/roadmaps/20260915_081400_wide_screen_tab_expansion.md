# Dual-Engine Architecture Roadmap: Wide Screen Tab Expansion & Overlay

**Timestamp:** 20260915_081400  
**Target Module:** `tremenz/shared`  
**Files Impacted:**
- `tremenz/shared/src/commonMain/kotlin/com/tregz/tremenz/App.kt`
- `tremenz/shared/src/commonMain/kotlin/com/tregz/tremenz/ui/screen/ScreenInfo.kt`
- `tremenz/shared/src/androidHostTest/kotlin/com/tregz/tremenz/ui/screen/ScreenExpansionTest.kt`

---

## 1. Problem Statement & Invariants
On wide displays (where `width > height`, such as landscape orientation on mobile browsers, tablets, and web desktop), the persistent 16:9 player (`aspectRatio(16f / 9f)`) calculates its height as `width * 9 / 16`. Because height is constrained, this fills almost the entire vertical viewport, pushing or squashing the tab content below it so that it is severely truncated or invisible.

### Invariants:
1. **Never Resize the Player:** When tab content expands over the player, the player MUST NOT be resized, squashed, or unmounted. Video/audio playback, webview/iframe instances, and hardware surfaces must remain completely undisturbed.
2. **Minimum Tab Content Visible Height:** A minimum visible height threshold (`minTabHeight`, default `180.dp`) determines whether tab content is constrained.
3. **Tab Click Interaction:**
   - When tab content height is below the threshold:
     - Clicking on a tab expands it above (over) the player view.
     - Clicking again on the selected tab collapses it back down to reveal the player.
   - When tab content height meets or exceeds the threshold (e.g. portrait or sufficiently tall window):
     - Clicking tabs navigates normally without overlaying.
4. **Smooth Motion & Cohesion:** Tab content transitions smoothly over the player without jittering using `animateDpAsState`.
5. **Multiplatform Parity:** Clean KMP Compose code, running seamlessly on Android and Web (Kotlin/JS & Wasm).

---

## 2. Implementation Strategy

### A. Layout Structure in `App.kt`
Replace the rigid `Column` containing `ContainerPlayer` and route/info content with a `BoxWithConstraints`:
- Underneath: `ContainerPlayer` fixed at `Modifier.fillMaxWidth().aspectRatio(16f / 9f)`.
- Above: Content container `Box` with animated `topPadding` (`animateDpAsState`).
  - When collapsed: `topPadding = playerHeight`
  - When expanded: `topPadding = 0.dp`
  - Solid background `scheme.background` cleanly overlays the player.

### B. Tab Click Handling
- NavigationBar:
  - If constrained: re-clicking current tab toggles `isTabExpanded = !isTabExpanded`. Clicking another tab selects it and sets `isTabExpanded = true`.
  - If unconstrained: normal navigation.
- ScreenInfo:
  - Supports toggling expansion upon tab click when constrained.

---

## 3. Verification Plan
- Unit test `ScreenExpansionTest.kt` in `androidHostTest`.
- `./gradlew :tremenz:shared:testAndroidHostTest`
- `./gradlew :tremenz:shared:compileKotlinJs`

# Tremenz — KMP Compose Multiplatform Audio/Video Streaming App

`tremenz` is a Kotlin Multiplatform (KMP) application inside the `Tregz` monorepo (`com.tregz.tremenz`) targeting **Android** (`:tremenz:android`) and **Web / Kotlin/JS** (`:tremenz:shared`). It pairs **Compose Multiplatform**, **Material 3**, **Firebase**, **Polyglot**, and **Google Cast** into a unified streaming experience.

---

## 1. Module Layout & Platform Seams

| Module | Role |
|---|---|
| `tremenz/shared/` | `commonMain` Compose UI, domain models (`ModelData`, `ModelRepository`), accent/typo search (`ModelSearch`), responsive layout math (`AreaTabs`), theme tokens (`Theme`, `ThemeSwitch`); `androidMain` media/Cast/notifications/Polyglot wiring; `jsMain` web entry point, HTML/CSS resources, `firebase.json` |
| `tremenz/android/` | Android application host (`com.tregz.tremenz.android`), `MainActivity`, `AndroidManifest.xml`, `CastProvider`, R8 keep rules (`keepRules/rules.keep`), Compose UI device tests |

### Platform Feature Gates (`ui/route/RouteSet.kt`)

| Expect Function | Android | Web (`jsMain`) | Purpose |
|---|---|---|---|
| `routeSet()` | `[MIXES]` | `RouteKey.entries` | Controls bottom navigation visibility (`routes.size > 1`) |
| `hasSearch()` | `true` | `false` | Enables bottom Mixes search bar + leading audio-only / trailing sort controls |
| `hasSettings()` | `true` | `false` | Routes top-left toolbar icon to `ScreenPreferences` (Settings) instead of the Share dialog |
| `isAndroid()` | `true` | `false` | Android-only spacing (`8.dp` top `LazyVerticalGrid` padding) and wordmark height cap (`36.dp`) |

---

## 2. Key Technical Logic & Requirements

### Search, Sorting & Overlay Geometry
- **Accent-Insensitive Fuzzy Search (`io/model/ModelSearch.kt`)**: Because KMP `commonMain` has no `java.text.Normalizer`, `searchWords()` folds diacritics via an explicit `ACCENTED` / `PLAIN` table plus ligature expansion (`œ`→`oe`, `æ`→`ae`, `ß`→`ss`). `isNear()` allows `0` typos for 1–3 char words, `1` Levenshtein edit for 4–7 chars, and `2` for 8+ chars across prefixes so results narrow live while typing.
- **Anchored Bottom Search Bar (`ScreenLibrary.kt`)**: Uses `Surface` + `SearchBarDefaults.InputField(expanded = true)` instead of `ExpandedFullScreenSearchBar` (which docks to the top of the viewport) so the bar stays anchored above the soft keyboard flanked by audio-only (`MOVIE` / `MOVIE_OFF`) and sort (`HOURGLASS_ARROW_UP` / `SORT_BY_ALPHA`) buttons.
- **Tab / Search Overlay (`AreaTabs.kt`)**: `isTabOverPlayer()` slides results over the persistent 16:9 player whenever `isSearching` is active or when a constrained viewport (`tabContentHeight < 180.dp`, e.g., Android tablet in landscape) expands its bottom toggle row (`App.kt`).

### Localization (`ui/label/LabelText.kt` + `:polyglot`)
- Both `jsMain` and `androidMain` wire `PolyglotManager(collectionPath = "strings", documentPrefix = "tremenz-", version = LabelKey.VERSION, defaultStrings = LabelKey.defaults)`.
- Android reacts to `LocalConfiguration.current.locales[0]?.language`, skips network lookups in Compose Previews (`LocalInspectionMode.current`), and falls back immediately to `R.string.*` (`values/` & `values-fr/`) until Firestore/Gemini translations load.

### Day/Night Theming & Toolbar Parity (`Theme.kt`, `ThemeSwitch.kt`, `themes.xml`)
- `TregzTheme` defaults to `isSystemInDarkTheme()` on Android (`MainActivity` uses `SystemBarStyle.auto` for the bottom navigation bar and `SystemBarStyle.dark` for status icons over the red/crimson top toolbar).
- `ThemeSwitch.onToolbarColor` unifies the top-left icon, centered `WORDMARK`, and trailing `MediaRouteButton` tint (`mediaRouteTheme` / `mediaRouteButtonTint` in `values/themes.xml` and `values-night/themes.xml`).

### Android 17 Cast & Notification Resources
- **Android 17 (`targetSdk = 37`) Local Network Restriction**: Standard in-app Cast LAN discovery is blocked without `ACCESS_LOCAL_NETWORK`. Tremenz delegates Cast device selection to the system Output Switcher via `<service>` / `MediaTransferReceiver` in `AndroidManifest.xml` and `.setShowSystemOutputSwitcherOnCastIconClick(true)` in `CastProvider.kt`.
- **MediaRouter 1.9.0 Drawables**: `androidx.mediarouter:1.9.0` removed `ic_media_play_light` / `ic_media_pause_light`; `NotifyService.kt` and `notification_main.xml` use app-owned drawables (`ic_media_play`, `ic_media_pause`, `ic_media_close`).

### Google Play Release, R8 & Privacy Compliance
- **SDK & Versioning (`tremenz/android/build.gradle.kts`)**: `minSdk = 26`, `compileSdk = 37.1` (`release(37) { minorApiLevel = 1 }`, required by `androidx.compose.*:1.13.0`), `targetSdk = 37`. Bump `versionCode` (e.g. `YYYYMMDD`) for every Play Console upload.
- **R8 Optimization (`optimization { enable = true }`)**: Enabled on `release` to satisfy Google Play DEX obfuscation thresholds, paired with `keepRules/rules.keep` preserving `CastProvider.<init>()` (manifest reflection) and `YouTubeBridge` `@JavascriptInterface` methods. Keep `tremenz/android/release/` gitignored.
- **Privacy Policy (`text/html`)**: Google Play rejects `application/pdf` links. `privacy.html` and `fr/privacy.html` serve compliant HTML policies (`text/html; charset=utf-8`), `firebase.json` redirects `/docs/privacy.pdf` → `/privacy.html` with `301`, and `ScreenPreferences` exposes an in-app Privacy Policy link.

### Web Deployment & CDN Cache-Busting (`tremenz/shared/firebase.json`)
- `firebase.json` serves `build/kotlin-webpack/js/productionExecutable` with `max-age=86400` on `.js` assets and `max-age=0, no-cache, no-store` on `.html`.
- Because Webpack hashes the **Skiko `.wasm`** filename per production build while `index.html` loads `/shared.js?v=YYYYMMDD_HHMM`, **always bump the `?v=` query parameter in `index.html`** before rebuilding and deploying (`firebase deploy --only hosting`), otherwise Cloudflare serves a stale cached `shared.js` pointing at a deleted `.wasm` hash (blank black page).

---

## 3. Build, Test & Emulator Commands

Run from the repository root:

```bash
# Android Debug APK
./gradlew :tremenz:android:assembleDebug

# Android Release Bundle (.aab with R8 mapping)
./gradlew :tremenz:android:bundleRelease

# Shared JVM Host Unit Tests (AreaTabsTest, DataModelsTest, ThemeSwitchTest, WebExtensionTest, ModelRepositoryTest)
./gradlew :tremenz:shared:testAndroidHostTest

# Compile Android Instrumented Tests
./gradlew :tremenz:android:compileDebugAndroidTestKotlin

# Kotlin/JS Compile & Dev Bundle Sync
./gradlew :tremenz:shared:compileKotlinJs :tremenz:shared:jsDevelopmentExecutableCompileSync

# Production Web Bundle & Firebase Hosting Deploy
./gradlew :tremenz:shared:jsBrowserDistribution
(cd tremenz/shared && firebase deploy --only hosting)
```

### Android Emulator (`Pixel_Tablet` API 35+) Troubleshooting
- **Renderer crash (`Error: -2`)**: Ensure `~/.android/advancedFeatures.ini` has `Vulkan = on` (API 35+ requires GLES 3.1 via ANGLE on Vulkan).
- **`emulator-5554 unauthorized` timeout**: Ensure `~/.android/adbkey.pub` exists alongside `~/.android/adbkey` (`adb keygen` / `openssl` pubkey extraction without overwriting `adbkey`), avoid mixing Homebrew `adb` with `$ANDROID_HOME/platform-tools/adb`, and clear stale `*.lock` files in `~/.android/avd/<AVD>.avd/` before Cold Boot.

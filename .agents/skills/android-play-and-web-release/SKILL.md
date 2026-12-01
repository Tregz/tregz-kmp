---
name: android-play-and-web-release
description: >
  Operational runbook for Android 17 (targetSdk 37 / compileSdk 37.1) platform compliance, Google Play release
  requirements (R8 obfuscation, versionCode, HTML privacy policy), Kotlin/JS + Skiko Wasm Firebase Hosting
  cache-busting behind Cloudflare, and macOS Android Emulator Vulkan/ADB troubleshooting in Tregz.
  Use when preparing Play Console `.aab` releases, fixing Android 17 Cast discovery or Compose 1.13+ SDK bumps,
  deploying `tremenz/shared` to Firebase Hosting, or diagnosing emulator/ADB launch failures.
---

# Android 17, Google Play & KMP Web Release Runbook

---

## 1. Android 17 (`targetSdk = 37`) & SDK Alignment

1. **`compileSdk` Minor API Level (`37.1+`)**:
   - `androidx.compose.*:1.13.0+` AAR metadata requires `compileSdk` 37.1 or higher.
   - Configure all Android/KMP library and app modules uniformly using the AGP minor API DSL:
     ```kotlin
     compileSdk {
         version = release(37) {
             minorApiLevel = 1
         }
     }
     ```
2. **Local Network / Cast Discovery Without `ACCESS_LOCAL_NETWORK`**:
   - On Android 17 (`targetSdk = 37`), in-app Cast device discovery is blocked unless `ACCESS_LOCAL_NETWORK` is declared (which triggers extra Play Console permissions review).
   - Prefer delegating Cast selection to the system Output Switcher:
     - Register `androidx.mediarouter.media.MediaTransferReceiver` (`android:exported="true"`) in `AndroidManifest.xml`.
     - Set `.setShowSystemOutputSwitcherOnCastIconClick(true)` on `CastOptions.Builder`.
3. **MediaRouter 1.9+ Removed Drawables**:
   - `androidx.mediarouter:1.9.0` removed internal `ic_media_play_light` / `ic_media_pause_light`. Always use app-owned notification vector drawables in `res/drawable/`.
4. **Compose Previews & Polyglot Safety**:
   - Guard runtime Firebase/network calls inside `@Composable` helpers (e.g. `LabelText.kt`) with `if (LocalInspectionMode.current) return ...` and lazily instantiate platform hardware wrappers (`MediaPlayer`) so Android Studio `@Preview` renders cleanly.

---

## 2. Google Play Console `.aab` Release Checklist

1. **Unique `versionCode`**:
   - Google Play rejects uploads whose integer `versionCode` was already used regardless of `versionName`. Use a monotonically increasing integer (e.g. `YYYYMMDD`).
2. **R8 Code Optimization & Obfuscation (`0%` Threshold Warning)**:
   - Enable `optimization { enable = true }` inside `buildTypes.release` (`tremenz/android/build.gradle.kts`) so R8 shrinks, optimizes, and obfuscates DEX bytecode and emits `mapping.txt` inside `.aab`.
   - Maintain `src/main/keepRules/rules.keep` for any reflection/JNI/JS bridges:
     - Manifest-referenced classes (e.g. `CastProvider.<init>()`)
     - `@JavascriptInterface` methods (e.g. `YouTubeBridge`)
   - Ensure release output directories (`tremenz/android/release/`) are `.gitignore`d so large `.aab` / `mapping.txt` artifacts are never committed.
3. **Privacy Policy (`text/html`, In-App + Console)**:
   - Google Play rejects URLs returning `Content-Type: application/pdf` with *"does not link to a valid privacy policy page"*.
   - Serve compliant `text/html; charset=utf-8` policies (`/privacy.html`, `/fr/privacy.html`), redirect legacy PDF URLs via `301` in `firebase.json`, and include a matching **Privacy Policy** link inside the Android app's Settings screen (`ScreenPreferences`).
   - Verify live headers via `curl -I` (and remember Cloudflare edge cache TTLs on legacy routes).

---

## 3. Firebase Hosting + Cloudflare Cache-Busting (Kotlin/JS + Skiko Wasm)

When `firebase.json` sets long `max-age` (e.g. `86400`) on `**/*.js` while HTML has `max-age=0, no-cache`:
- **Failure mode (Blank black page)**: Every `:tremenz:shared:jsBrowserDistribution` webpack build emits a new content-hashed Skiko `.wasm` filename (e.g. `<hash>.wasm`) referenced inside `shared.js`. If `index.html` still loads `/shared.js?v=<old>`, Cloudflare serves the cached old `shared.js`, which requests the deleted `.wasm` hash (`404`) and freezes rendering on a black canvas.
- **Required Deploy Sequence**:
  1. Bump `<script defer src="/shared.js?v=YYYYMMDD_HHMM"></script>` in `src/jsMain/resources/index.html`.
  2. Run `./gradlew :tremenz:shared:jsBrowserDistribution`.
  3. Run `(cd tremenz/shared && firebase deploy --only hosting)`.
  4. Verify live URLs: `index.html` references the new `?v=`, `shared.js?v=...` returns `HTTP 200`, and the referenced `.wasm` returns `HTTP 200`.

---

## 4. macOS Android Emulator & ADB Recovery

- **Immediate termination (`Could not start renderer! Error: -2`)**: API 35+ AVDs (`Pixel_Tablet`) require GLES 3.1 via ANGLE on Vulkan; ensure `~/.android/advancedFeatures.ini` has `Vulkan = on` (use `-feature -Vulkan` per-AVD only for legacy images).
- **`emulator-5554 unauthorized` / 5-minute timeout**:
  - Verify both `~/.android/adbkey` and `~/.android/adbkey.pub` exist (regenerate `.pub` from the existing private key without rotating `adbkey`, so physical devices remain authorized).
  - Avoid conflicting `adb` binaries (e.g. Homebrew `/opt/homebrew/bin/adb` vs `$ANDROID_HOME/platform-tools/adb`).
  - Clear orphaned processes (`kill`) and stale `*.lock` files inside `~/.android/avd/<AVD>.avd/` before Cold Booting.

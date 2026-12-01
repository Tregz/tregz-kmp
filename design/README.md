# Design — Shared Compose Multiplatform Design System

`design` (`com.tregz.design`) is the design system shared by every Compose app in Tregz: `quiz/compose`, `robbins` and `tremenz/shared`. It gives Android, iOS and the web the same colors, shapes, spacing, motion and adaptive layout breakpoints, so the apps look and behave alike without copying theme code between modules.

It holds no screens and no app logic, only the building blocks the apps' own themes are made from.

---

## 1. Contents

| Package | File | Provides |
|---|---|---|
| `theme` | `ThemeColor.kt` | `ThemeColor.light(brand)` / `ThemeColor.dark(brand)`: complete Material 3 color schemes, including the `surfaceContainer*` ladder, built from a `ThemeBrand` of 11 colors. |
| `theme` | `ThemeColor.kt` | `ThemeExtra` with `lightExtra` / `darkExtra`: success roles Material 3 has no slot for. |
| `theme` | `ThemeLocal.kt` | `LocalThemeExtra`: the composition local that carries the active `ThemeExtra`. |
| `theme` | `ThemeShape.kt` | `TregzShapes`: the Material 3 Expressive corner scale (4, 8, 16, 28, 36 dp). |
| `theme` | `ThemeGap.kt` | `ThemeGap`: spacing tokens (`Hair` 4 dp to `Giant` 48 dp) and the 48 dp minimum touch `Target`. |
| `motion` | `MotionSpring.kt` | `MotionSpring`: the Material 3 Expressive springs, which the JetBrains Material 3 artifact keeps internal. |
| `motion` | `MotionReduced.kt` | `isReducedMotion()`: whether the user asked the system for less motion, observed live on each platform. |
| `window` | `WindowClass.kt` | `WindowClass`, `WindowWidth`, `WindowHeight`: Material 3 window size classes, with `hasRail` and `hasTwoPanes` helpers. |
| `window` | `WindowProvider.kt` | `WindowProvider` and `LocalWindowClass`: measure the available space and expose its `WindowClass` to everything below. |

---

## 2. Design Decisions

1. **One brand in, two full schemes out**: a module supplies only its brand colors. `ThemeColor` derives the remaining roles and the dark scheme, which swaps primary and container roles over a warm, near-black surface.
2. **Motion respects the user**:
   - Every spring takes a `reduced` flag and returns `snap()` when it is set.
   - The typed `@Composable` variants (`spatialDp`, `spatialFloat`, `alpha`) read `isReducedMotion()` by default.
   - They are critically damped, so sizes never overshoot below zero and alpha stays within 0..1 (`alphaOf` still clamps it).
3. **Reduced motion follows each platform's own setting**:

   | Platform | Signal |
   |---|---|
   | Android | `Settings.Global.ANIMATOR_DURATION_SCALE == 0`, watched with a `ContentObserver` |
   | iOS | `UIAccessibilityIsReduceMotionEnabled()`, updated on `UIAccessibilityReduceMotionStatusDidChangeNotification` |
   | Web | `matchMedia("(prefers-reduced-motion: reduce)")`, with the legacy `addListener` fallback for Safari < 14 |

   Each observer is registered in a `DisposableEffect` and removed when it leaves composition.
4. **Layouts measure, not query the platform**: `WindowProvider` uses `BoxWithConstraints`, so the same breakpoints apply in an Android window, an iOS view controller or a browser tab. Breakpoints follow Material 3:
   - width: 600, 840 and 1200 dp
   - height: 480 and 900 dp
   
   Measurements that are not finite (NaN or unbounded) fall back to `Compact`.

---

## 3. Usage

Add the dependency:

```kotlin
// <module>/build.gradle.kts
commonMain.dependencies {
    implementation(project(":design"))
}
```

Build a theme from a brand:

```kotlin
private val AppBrand = ThemeBrand(
    primary = Color(0xFF6B4E16), onPrimary = Color.White,
    primaryContainer = Color(0xFFF6DFA8), onPrimaryContainer = Color(0xFF241A00),
    tertiary = Color(0xFF3E6837), onTertiary = Color.White,
    tertiaryContainer = Color(0xFFBEEFB0), onTertiaryContainer = Color(0xFF002201),
    surface = Color(0xFFFFF8F0), onSurface = Color(0xFF1F1B13), onSurfaceVariant = Color(0xFF4D4639)
)

@Composable
fun AppTheme(dark: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) {
    val scheme = if (dark) ThemeColor.dark(AppBrand) else ThemeColor.light(AppBrand)
    val extra = if (dark) ThemeColor.darkExtra else ThemeColor.lightExtra
    CompositionLocalProvider(LocalThemeExtra provides extra) {
        MaterialTheme(colorScheme = scheme, shapes = TregzShapes, content = content)
    }
}
```

Adapt the layout and the motion:

```kotlin
WindowProvider { window ->
    if (window.hasRail) RailLayout() else BottomBarLayout()
}

val size by animateDpAsState(if (expanded) 240.dp else 96.dp, MotionSpring.spatialDp())
```

---

## 4. Requirements

- **Targets**: `android` (`compileSdk = 37.1`, `minSdk = 26`), `iosArm64`, `iosSimulatorArm64`, `js` (browser).
- **Dependencies**: Compose Multiplatform runtime, foundation, ui and material3 only.

---

## 5. Testing

`WindowClassTest` in `src/commonTest` covers the width and height breakpoint boundaries and when a window gets a rail or two panes:

```bash
./gradlew :design:testAndroidHostTest
```

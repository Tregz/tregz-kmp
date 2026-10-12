# Material 3 Expressive design audit (all modules) — 2026-10-09

Status: **report only, no code changed.** Findings come from three read-only static audits (no app was run). Quiz headline claims were re-checked by hand against the source (`Layout.kt:32-35`, `Quiz.kt:53,59`, `Toolbar.kt:44`, `Settings.kt:107-109`, no WindowSizeClass anywhere in `quiz/`, `Content.swift` missing `var body`). All other rows are agent-verified with quoted lines but not independently re-read. Contrast ratios are hand-computed. Treat them as approximate.

Path prefixes: `Q`=`quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/`, `T`=`tremenz/shared/src/commonMain/kotlin/com/tregz/tremenz/` (`TA`=androidMain, `TJ`=jsMain), `R`=`robbins/src/commonMain/kotlin/com/tregz/robbins/ui/`, `L`=`learning/src/main/java/com/tregz/learning/`, `M`=`miksing/src/main/kotlin/com/miksing/app/ui/`.

## 0. Library reality (verified in the Gradle cache)

- JetBrains `material3:1.9.0` (quiz, tremenz, robbins) keeps these `internal`: `MaterialExpressiveTheme`, `MotionScheme.expressive()/standard()`, emphasized type styles, `largeIncreased`/`extraLargeIncreased` shape tokens, `MediumFlexibleTopAppBar`. A grep for `ExperimentalMaterial3ExpressiveApi` shows the annotation itself is internal.
  - Of the shape tokens, only `ShapeDefaults.LargeIncreased`/`ExtraLargeIncreased` were reported usable (robbins/learning/miksing agent). The quiz agent reported the `Shapes.kt` tokens as internal. Check before relying on either.
- Absent in 1.9.0: `ButtonGroup`, `ToggleButton` (expressive), `FloatingToolbar`, `LoadingIndicator`, wavy progress, `ButtonDefaults` size variants.
- Public and usable now: `ShortNavigationBar`, `WideNavigationRail`, `ModalWideNavigationRail`, `NavigationRail`, `SegmentedButton`, `carousel/` (`HorizontalMultiBrowse`/`Uncontained`/`CenteredHero`), `Tooltip`, `pulltorefresh`.
- No `WindowSizeClass` in JB material3 1.9.0. The `adaptive` entries in `libs.versions.toml:41,51-54` are Android-only and used only by `learning` (and navigation-suite in tremenz androidMain). Derive the size class from `BoxWithConstraints`/`LocalWindowInfo` in common code.
- The Gradle cache holds androidx `material3-android:1.4.0` and `adaptive-android:1.3.0`, not the catalog's 1.1.0. Run `./gradlew :miksing:dependencies --configuration releaseRuntimeClasspath` to confirm what the BOM 2026.09.00 resolves to before adopting androidx Expressive in learning/miksing.
- Expressive spring tokens to copy by hand (`ExpressiveMotionTokens.kt:22-33`; damping/stiffness): spatial default 0.8/380, fast 0.6/800, slow 0.8/200; effects default 1.0/1600, fast 1.0/3800, slow 1.0/800.

## 1. Answer to the headline question: why Quiz content stays small

Four things combine, and nothing reads the window size:

1. Fixed rows: `Q ui/component/Layout.kt:32-35` (82/148/82/24 dp = 336 dp).
2. Fixed column: `Q ui/Quiz.kt:53` (360 dp) and `Q ui/component/Toolbar.kt:44` (380 dp).
3. Type ceiling: `Q ui/Quiz.kt:59` `autoSize = StepBased(8.sp, 16.sp)`.
4. No `WindowSizeClass`/`BoxWithConstraints`-based scaling anywhere in `quiz/`.

Fix in two layers. Cheap stopgap: a `BoxWithConstraints` at the top of `Theme()` that provides a scaled `LocalDensity` (`k = min(w/360, h/640).coerceIn(1f, 2.4f)`). Proper fix: a `WindowWidthClass` helper (Compact <600, Medium <840, Expanded <1200, Large), `heightIn(min=…)` instead of fixed heights, a centered `widthIn(max=840.dp*s)` column, size-class-driven type, and a two-pane layout at ≥840 dp (Quiz + Settings/Profile) instead of the pager.

## 2. Cross-cutting recommendations

| # | Recommendation | Where it shows up |
|---|---|---|
| X1 | New shared KMP module `design/` (`com.tregz.design`): one `TregzTheme(brand, darkTheme, dynamicColor)`, `TregzPalette(seed)` generating full light and dark `ColorScheme` (all `surfaceContainer*`), `ExtendedColors` (success, warning, brand accents), `TregzShapes`, `tregzTypography(bodyFamily, displayFamily)` with hand-rolled emphasized styles, `TregzMotion` (the spring table above) and `LocalReduceMotion`. | Five divergent themes: `Q ui/Theme.kt`, `T ui/theme/Theme.kt`, `R Theme.kt`, `L ui/theme/Theme.kt`, `M ui/theme/Theme.kt`. Only tremenz has a full dark/light scheme. |
| X2 | `LocalWindowSize` with Compact/Medium/Expanded/Large and `contentMaxWidth(size)` + `Spacing` tokens (4/8/16/24/32/48). Android actual = `currentWindowAdaptiveInfo`; web/iOS = `BoxWithConstraints`. | Every "does not scale" row below. |
| X3 | `expect fun isReducedMotion()` (Android `ANIMATOR_DURATION_SCALE==0`, web `matchMedia('(prefers-reduced-motion: reduce)')`, iOS `UIAccessibility.isReduceMotionEnabled`). | Quiz gold backdrop, Tremenz carousel/spotlight, Robbins pulse/marquee/Forest. |
| X4 | One root `TregzSurface` owning insets and system-bar style. | Quiz (`safeContentPadding`), miksing (partial edge-to-edge), tremenz (none), iOS (`Content.swift`). |
| X5 | Fix the iOS build break first: `ios/App/UI/Content.swift:10-13` has `struct Content: View {` followed directly by `Representable()` with no `var body: some View`. | Blocks any iOS verification. |

## 3. Quiz (`quiz/`)

### A. Large screens

| Finding | Sev | file:line | Fix |
|---|---|---|---|
| Fixed row heights 82/148/82/24 dp | High | `Q ui/component/Layout.kt:32-35` | `heightIn(min = …*s)`, let content wrap |
| Question capped at 16 sp, min 8 sp | High | `Q ui/Quiz.kt:59` | range from size class; `minFontSize = 14.sp`; use `headlineSmall`/`titleLarge` on Expanded |
| Question forced into a 360 dp column | High | `Q ui/Quiz.kt:53,58` | centered `widthIn(max = 840.dp*s)` |
| Toolbar fixed 380 dp with 120 dp cells and a 40 dp spacer | High | `Q ui/component/Toolbar.kt:44,77,83,87,93,98,104,108,115` | `fillMaxWidth().widthIn(max=…)`, weighted cells |
| Content pinned to the top (`Arrangement.Center` inside `verticalScroll` has no effect) | High | `Q ui/Home.kt:64-68`; `Q ui/component/Container.kt:32-39` | `heightIn(min = maxHeight)` on the inner column or centered Box with scroll inside |
| No two-pane layout; Quiz, Settings and Profile are separate pager pages | High | `Q ui/Home.kt:71,109-157`; `Q ui/Route.kt:3-7` | ≥840 dp: `Row { Quiz(1.4f); Column(1f){Settings; Profile} }`, no pager |
| Pager `heightIn(300.dp)` is a minimum, not a maximum | Med | `Q ui/Home.kt:103-107` | bounded parent plus `weight(1f)` |
| Settings widths fixed at 240 dp (chip, dropdown, field) | Med | `Q ui/Settings.kt:108,116,140,158` | `widthIn(min=240, max=480*s)` |
| Fixed 36 dp rows (scoreboard, Profile radios) | Med | `Q ui/Settings.kt:234`; `Q ui/Profile.kt:67` | `heightIn(min = 36.dp*s)` |
| Default `Button` (40 dp, 14 sp) never scales | Med | `Q ui/Quiz.kt:94-112`; `Q ui/Profile.kt:85-94`; `Q ui/Settings.kt:244-247` | `heightIn(min = 56.dp*s)`, `titleMedium` |
| Icons fixed at 24 dp in 48 dp buttons | Med | `Q ui/component/Icon.kt:12-17` | `size` parameter scaled by `s` |
| Fixed `padding(start/end = 72.dp)` text inset | Low | `Q ui/Settings.kt:282`; `Q ui/Profile.kt:49`; `Q ui/component/Layout.kt:47` | `widthIn(max=480*s).padding(horizontal=16.dp)` |
| Embedded notice is a narrow strip with small buttons | Low | `Q ui/Embedded.kt:49,52` | cap width, scale spacing |
| Logo image fixed (108 dp intrinsic) | Low | `Q ui/component/Toolbar.kt:65-71` | `size(72.dp*s)` |
| Points counter in 24 dp footer, default `bodyLarge` | Low | `Q ui/Quiz.kt:113`; `Q ui/component/Layout.kt:35` | `titleMedium`, `heightIn(min)` |
| Gold backdrop scales with `max(w,h)/108` but content stays 360 dp (ring off-screen in landscape) | Low | `Q ui/component/GoldBackdrop.kt:72` | scale with `min(w,h)` or tie to content width |
| Pager state hard-coded `pageCount = { 3 }`, `initialPage = 1` | Low | `Q ui/Home.kt:71` | derive from `Route` |

### B. Expressive

| Finding | Sev | file:line | Fix |
|---|---|---|---|
| `MaterialTheme` gets no typography, shapes or motion | High | `Q ui/Theme.kt:16-23`; `Q ui/component/Container.kt:21-26` | pass `quizTypography`, `quizShapes`; spring specs by hand |
| No dark scheme or dynamic color; `primaryContainer = 0xFFECECEC` misused as page background; `surfaceContainer*` unused | High | `Q ui/Theme.kt:17-27`; `Q ui/component/Container.kt:21-30` | `lightColorScheme`/`darkColorScheme`; background = `surface`/`surfaceContainerLow`; gold as tertiary |
| Hard-coded `RoundedCornerShape(10)` gold chip, duplicated | Med | `Q ui/Settings.kt:109,159` | extract one composable, `shapes.large` or 28 dp |
| No motion design (reveal only toggles bold; default pager spec) | Med | `Q ui/Quiz.kt:85-89,94-106` | `animateColorAsState(spring(0.6f, 380f))`, `AnimatedContent` |
| Answers are RadioButton rows | Med | `Q ui/Quiz.kt:64-93` | selectable `Surface` per option with morphing corner, or `SegmentedButton` |
| Bare pager + hand-built toolbar; no nav component | Med | `Q ui/Home.kt:92-99`; `Q ui/component/Toolbar.kt` | `ShortNavigationBar` compact / `WideNavigationRail` expanded (public in 1.9.0) |
| Type roles unused (12 sp `labelMedium` toolbar, literal bold question) | Med | `Q ui/component/Toolbar.kt:81,91,102,113`; `Q ui/Quiz.kt:57-60` | `headlineSmall`, `titleMedium` |
| `Theme()` and `Container()` duplicate the same color override | Low | `Q ui/Theme.kt:16-23`; `Q ui/component/Container.kt:21-26` | `Container` calls `Theme {}` |
| `CircularProgressIndicator` with hacked sizes | Low | `Q ui/Settings.kt:176-192` | `size(24.dp*s)`, semantics |
| Gold backdrop: 12 s linear loop, `Path()` allocated per draw | Low | `Q ui/component/GoldBackdrop.kt:73,93-97` | `drawWithCache`/`remember` the path |
| Share dialog is plain `AlertDialog` with a TODO | Low | `Q ui/popup/PopupClipboard.kt:21-25` | `SelectionContainer` plus share action |

### C. Accessibility

| Finding | Sev | file:line | Fix |
|---|---|---|---|
| Answer rows have no minimum height (~24-28 dp target) | High | `Q ui/Quiz.kt:67-80` | `heightIn(min = 48.dp)`, `fillMaxWidth()` |
| Fixed-height boxes break at 200% font | High | `Q ui/component/Layout.kt:32-35` | remove fixed heights, add `@Preview(fontScale = 2f)` |
| `autoSize` min 8 sp defeats font scale | High | `Q ui/Quiz.kt:59` | `minFontSize = 14.sp` |
| White on gold `0xFFCE9720` ≈ 2.6:1 | High | `Q ui/Settings.kt:107,109,157,159` | dark on-gold (≈7:1) or tertiary pair |
| Profile radio capped at 36 dp | Med | `Q ui/Profile.kt:66-74` | `heightIn(min=48.dp)`, whole row `selectable` |
| `onSurfaceVariant 0xFF916A17` on `0xFFECECEC` ≈ 4.2:1 | Med | `Q ui/Theme.kt:19`; `Q ui/component/Container.kt:23` | darken to ≈ `0xFF7A5710` |
| Correct answer shown only by bold vs normal | Med | `Q ui/Quiz.kt:85-89` | icon + container color, live-region announcement |
| Stale a11y label captured once with `remember` | Med | `Q ui/Settings.kt:167-174` | derive each render |
| Six controls for three actions; bare `.clickable` without role | Med | `Q ui/component/Toolbar.kt:54-63,70,85,95,106,117` | one button per action, `role`, `onClickLabel` |
| Gold animation ignores reduce-motion | Med | `Q ui/component/GoldBackdrop.kt:93-97`; `shared/src/webMain/resources/styles.css:31-33` | X3 |
| Logo description does not describe the action | Low | `Q ui/component/Toolbar.kt:65-71` | `onClickLabel` |
| Spinner has no semantics | Low | `Q ui/Settings.kt:181-191` | `contentDescription` |
| Links `DarkGray` 14 sp Light, not styled as links | Low | `Q ui/Settings.kt:261`; `Q ui/Profile.kt:97` | `TextLinkStyles`, underline |
| Selected/revealed state lost when pager disposes the page | Low | `Q ui/Quiz.kt:46-47`; `Q ui/Home.kt:103-107` | `rememberSaveable` or `beyondViewportPageCount` |
| Web canvas: hidden text block has no controls | Low | `shared/src/webMain/resources/index.html:60-68` | revisit with Compose-web a11y tree |

### D. Tokens, insets, dark mode

| Finding | Sev | file:line | Fix |
|---|---|---|---|
| No dark mode on any platform (Android light-only theme; web declares `light dark` but canvas is light) | High | `quiz/android/src/main/AndroidManifest.xml:16`; `shared/src/webMain/resources/index.html:6`; `Q ui/Theme.kt:17-27` | DayNight theme + dark scheme |
| Hard-coded colors; `CE9720` duplicated in Settings and GoldBackdrop | Med | `Q ui/Settings.kt:107,109,157,159,261`; `Q ui/Profile.kt:97`; `Q ui/Theme.kt:18-21`; `Q ui/component/GoldBackdrop.kt:35-43` | roles / one gold token |
| `ios/App/UI/Content.swift` does not compile | Med (blocks iOS) | `ios/App/UI/Content.swift:10-13` | restore `var body: some View { Representable() }` |
| Scattered spacing literals | Low | `Q ui/Home.kt:69,101`; `Q ui/Settings.kt:110,137,163`; `Q ui/Embedded.kt:49,52`; `Q ui/component/Container.kt:40,42` | `Spacing` object |
| Subject field: no `ImeAction`, no `bringIntoView` | Low | `Q ui/Settings.kt:139-153` | `KeyboardOptions`, `bringIntoViewRequester` |
| `DropdownMenu` anchored to plain `Text` | Low | `Q ui/Settings.kt:104-136` | `ExposedDropdownMenuBox` |
| iOS `Lightweight.kt` renders a null-backend preview from production code | Low | `quiz/compose/src/iosMain/kotlin/com/tregz/quiz/compose/ui/Lightweight.kt:5-7` | confirm intent, rename |
| Insets (`safeContentPadding` after `goldBackdrop`) | Info | `Q ui/Theme.kt:30`; `quiz/android/.../MainActivity.kt:16` | no change needed |

### E. Project rules

| Finding | Sev | file:line | Fix |
|---|---|---|---|
| `ui/` has 7 files (limit: split above 5) | Low | `Q ui/` | group into `ui/screen/` |
| `io/Retain.kt` and `io/Response.kt` share initial R | Low | `Q io/` | rename one |
| Wildcard import | Low | `quiz/shared/src/commonMain/kotlin/com/tregz/quiz/shared/ui/App.kt:3` | explicit import |
| Redundant same-package and `kotlin.collections.set` imports | Low | `Q ai/Intelligence.kt:3-4`; `Q io/Presenter.kt:15` | delete |
| Unsorted/interleaved imports | Low | `Q ui/Quiz.kt:3-12`; `Q ui/Settings.kt:43-54`; `Q ui/Home.kt:26-36` | format |
| `Sharing.kt` lacks `.android/.js/.ios` suffix unlike siblings | Low | `quiz/compose/src/androidMain/.../di/Sharing.kt` | rename |
| Custom `Icon` shadows `material3.Icon` | Low | `Q ui/component/Icon.kt:4,11` | rename |

## 4. Tremenz (`tremenz/`)

### A. Large screens

| Finding | Sev | file:line | Fix |
|---|---|---|---|
| Any Android landscape window becomes full-screen black player (also tablets/foldables) | High | `T App.kt:243`; `TA ui/screen/ScreenImmersive.kt:4`; `TA ui/screen/ScreenOrientation.kt:8-9`; `tremenz/android/build.gradle.kts:16` | immersive only for compact height (<~480 dp) |
| Wide-screen design is a height workaround; 16:9 player eats the pane on 1080p; no two-pane or rail | High | `T ui/screen/ScreenInfo.kt:34,46`; `T App.kt:393,463` | ≥840 dp: player column + content pane in a `Row`; keep player in one `movableContentOf` |
| Lists are one full-width column (64 dp cover far from the switch on wide windows) | High | `T ui/screen/ScreenLibrary.kt:85`; `ScreenTracks.kt:39`; `ScreenChannels.kt:61`; `T ui/component/CardMedia.kt:57-60` | `LazyVerticalGrid(Adaptive(320.dp))` or `widthIn(max=840)` |
| Bottom `NavigationBar` at every width | Med | `T App.kt:323` | `ShortNavigationBar` / `NavigationRail` / `WideNavigationRail` |
| Top bar does not scroll away; fixed 64 dp wordmark | Med | `T App.kt:270,279,289` | `enterAlwaysScrollBehavior`, hide bottom nav at compact height |
| Web pages unbounded line length | Med | `T ui/page/PageNews.kt:105-109`; `PageAbout.kt:62-66`; `PageContact.kt:70-74,84,93,113`; `PageHeading.kt:23-26` | `widthIn(max=840)`, 2 columns ≥840 |
| Photos fixed 3 columns at any width (88 dp to 613 dp squares) | Med | `T ui/page/PagePhotos.kt:235,246-248` | `LazyVerticalGrid(Adaptive(140.dp))` or carousel |
| Enlarged photo stays dialog-sized | Med | `T ui/page/PagePhotos.kt:267-285` | `usePlatformDefaultWidth = false`, `widthIn(max=1200)` |
| Hero 1280×720 art upscaled/cropped on wide web | Med | `T ui/component/CarouselPlayer.kt:35-39,73` | 2560w variants by size class |
| Spotlight overlay uses raw px and fixed `56.sp` | Med | `T ui/media/MediaOverlay.kt:55,63,73-77` | measure text; size from typography |
| Mixcloud/SoundCloud iframe fixed 400 px | Med | `TA ui/web/WebExtension.kt:63` | `height="100%"` |
| Fixed media/icon sizes (64/48/24 dp) | Low | `T ui/component/CardMedia.kt:79,108`; `ScreenChannels.kt:146,171` | width-class tokens |
| Credit label 11 sp, dots fixed | Low | `T ui/component/CarouselPlayer.kt:94,106` | `labelSmall` |
| Web tab row always scrollable | Low | `T ui/screen/ScreenInfo.kt:120-124` | `PrimaryTabRow` ≥600 dp |
| Web `isLandscape` read once, no resize listener | Low | `TJ ui/screen/ScreenOrientation.kt:7-11` | derive from container size |
| Headings do not scale (`headlineMedium`, no `display*`) | Low | `T ui/page/PageHeading.kt:29`; `Type.kt` | larger style ≥840 dp |

### B. Expressive

| Finding | Sev | file:line | Fix |
|---|---|---|---|
| Theme passes no shapes/motion | Med | `T ui/theme/Theme.kt:65-69` | `Shapes(...)`, `Motion.kt` springs; Android `MaterialExpressiveTheme` via expect/actual |
| Hard-coded, inconsistent shapes (8/4/6/28 dp) | Med | `T ui/component/CardMedia.kt:64,80`; `ScreenChannels.kt:134`; `ScreenLibrary.kt:192`; `PagePhotos.kt:178,186,249,282`; `ContainerPlayer.kt:147` | `MaterialTheme.shapes.*`, animated corner on press/playing |
| Typography partial: 7 of 15 styles; body/label fall back to default font | Med | `T ui/theme/Type.kt:27-76`; `ScreenInfo.kt:141` | define all 15 + emphasized extensions |
| Color roles incomplete (`secondaryContainer`, `tertiaryContainer`, error, inverse unset; `secondary == primary`) | Med | `T ui/theme/Theme.kt:10-32`; `T App.kt:351-357`; `ScreenChannels.kt:79`; `ScreenLibrary.kt:103`; `ScreenTracks.kt:57` | complete the scheme from seed |
| Page cards invisible (`surface == background`) | Med | `T ui/page/PageNews.kt:109`; `PageAbout.kt:66`; `PageContact.kt:74`; `PagePhotos.kt:165`; `PageEmptyState.kt:26` | `surfaceContainerLow/High` or `OutlinedCard` |
| Default springs and one linear 800 ms tween | Low | `T ui/component/CarouselPlayer.kt:58`; `T App.kt:395`; `CardMedia.kt:60` | motion presets |
| Dynamic color built but never enabled; light scheme unreachable | Low | `T ui/theme/Theme.kt:34-43,56-58`; `TJ Main.kt:27`; `tremenz/android/.../MainActivity.kt:214` | opt-in setting or delete |
| Mode rows use `Switch` | Low | `T ui/screen/ScreenLibrary.kt:95-107`; `ScreenTracks.kt:49-61`; `ScreenChannels.kt:70-83` | `SingleChoiceSegmentedButtonRow` for Video/Audio |
| Hand-built pager/gallery despite public carousels | Low | `T ui/component/CarouselPlayer.kt:49-110`; `PagePhotos.kt:235-259` | `HorizontalMultiBrowse`/`CenteredHero` carousel |
| `CircularProgressIndicator` with fixed sizes | Low | `T ui/screen/ScreenChannels.kt:169-173`; `CardMedia.kt:106-110` | `expect fun LoadingSpinner()` |
| Custom 56 dp round play button | Low | `T ui/component/ContainerPlayer.kt:132-157` | `FilledIconButton`/`IconToggleButton` |

### C. Accessibility

| Finding | Sev | file:line | Fix |
|---|---|---|---|
| Switches have no associated label | High | `T ui/screen/ScreenLibrary.kt:95-107`; `ScreenTracks.kt:49-61`; `ScreenChannels.kt:70-83` | `Row.toggleable(role = Switch)`, `onCheckedChange = null` on the Switch |
| Nav item not selected while collapsed | Med | `T App.kt:330` | `selected = route == destination` |
| Playing state shown only by title color | Med | `T ui/component/CardMedia.kt:93`; `ScreenChannels.kt:154` | icon + `selected` semantics |
| Hard-coded English content descriptions | Med | `T ui/component/CardMedia.kt:77,122`; `ScreenLibrary.kt:223`; `ContainerPlayer.kt:70,99,153`; `T App.kt:313`; `TJ ui/media/MediaCast.kt:20`; `PagePhotos.kt:183,245,278`; `CarouselPlayer.kt:41,71` | `LabelKey` entries + `values-fr` |
| Android cast button 24 dp | Med | `T App.kt:300-306`; `TA ui/media/MediaCast.kt:15-22` | `minimumInteractiveComponentSize()` (verify on device) |
| Carousel auto-advances forever, ignores reduced motion | Med | `T ui/component/CarouselPlayer.kt:51-62` | pause on touch/focus, pause button, X3 |
| Output button opens an empty dialog | Med | `T App.kt:309-317`; `TA io/audio/AudioRouter.kt:28`; `TJ io/audio/AudioRouter.kt:10-15` | hide when `outputs()` is empty |
| Web iframes and `<video>` have no accessible name | Med | `TJ ui/media/MediaEmbed.kt:89-99,489-498`; `TJ io/player/PlayerMedia.kt:8-19` | `title`/`aria-label` |
| Contact fields: no keyboard options/validation; submit silently disabled | Med | `T ui/page/PageContact.kt:78-116` | `keyboardOptions`, `supportingText` |
| Decorative/duplicate descriptions ("Cover Image", repeated photo text) | Low | `T ui/screen/ScreenChannels.kt:144`; `ScreenLibrary.kt:204`; `PagePhotos.kt:245`; `CardMedia.kt:77` | `null` or "Photo 3 of 6" |
| Spotlight animation has no reduced-motion check | Low | `T ui/media/MediaOverlay.kt:30-39` | X3 |
| Loading label `0xFF484848` on black ≈ 2.3:1 | Low | `T ui/media/MediaOverlay.kt:57` | ≈ `0xFF8A8A8A` |
| `#intro` DOM removed on mount; screen-reader behavior unverified | Low | `TJ Main.kt:25` | keep visually hidden, test with VoiceOver/NVDA |
| Clickable rows/links without role or label | Low | `T ui/component/CardMedia.kt:70,230`; `ScreenLibrary.kt:194`; `PagePhotos.kt:179,251` | `role`, `onClickLabel` |
| Info toggle description never changes | Low | `TJ ui/media/MediaCast.kt:19-20` | state-dependent text |
| Overlay title: no `maxLines`, fixed `18.sp` | Low | `T ui/component/ContainerPlayer.kt:121-130` | `maxLines=2`, `titleMedium` |
| WebView disables pinch zoom | Low | `TA ui/web/WebExtension.kt:155` | drop `user-scalable=no` |
| Notification small icon is multi-color launcher art; ImageViews unlabeled | Low | `TA io/notify/NotifyService.kt:56`; `res/layout/notification_main.xml:14-28` | monochrome status icon |

### D. Tokens, insets, lifecycle

| Finding | Sev | file:line | Fix |
|---|---|---|---|
| Rotation/config change destroys playback UI and stops video (no `configChanges`, `remember` not `rememberSaveable`, `onDestroy` stops player) | High | `tremenz/android/.../MainActivity.kt:65-69,272-274,534-535`; `tremenz/android/src/main/AndroidManifest.xml:22-33`; `T App.kt:120,133`; `ScreenInfo.kt:111`; `ScreenLibrary.kt:55-58`; `ScreenChannels.kt:59`; `CardMedia.kt:53` | `configChanges`, state in ViewModel/service, `rememberSaveable` (verify on device) |
| `enableEdgeToEdge()` default styles on a forced-dark app; no `windowBackground` (white flash) | Med | `tremenz/android/.../MainActivity.kt:162`; `T ui/theme/Theme.kt:56`; `res/values/themes.xml:3`; `res/values-night/themes.xml:3` | `SystemBarStyle.dark(TRANSPARENT)`, dark window background |
| Immersive branch hides no bars and applies no insets (0 inset usages in tremenz) | Med | `T App.kt:244-264`; `ContainerPlayer.kt:116-120`; `TA ui/screen/ScreenImmersive.kt` | `expect/actual` immersive effect, `displayCutout` padding |
| Back always `finish()`es even with Info/tab expanded | Med | `tremenz/android/.../MainActivity.kt:249-253` | `BackHandler` in `App` |
| ~1000 lines of dead legacy CSS incl. `input{display:none}` and `h1{position:absolute;color:#f00}` | Med | `tremenz/shared/src/jsMain/resources/index.css:22-1120`; `index.html:120-176` | delete all but the shell rules |
| Raw color literals | Low | `T App.kt:247,440`; `ContainerPlayer.kt:53,79,110,123,129,147,154`; `CarouselPlayer.kt:81,97,105`; `MediaOverlay.kt:57,68-71`; `TJ ui/media/MediaImage.kt:60`; `MediaSurface.kt:77`; `T ui/theme/Theme.kt:31,38` | scheme roles/tokens |
| No spacing tokens | Low | `T ui/component/CardMedia.kt:59`; `ScreenChannels.kt:130,139`; `PageNews.kt:108,112` | `Spacing` CompositionLocal |
| Brand colors drift across XML/CSS/Compose | Low | `res/values/colors.xml:8-60`; `res/values/themes.xml:4-7`; `T ui/theme/Color.kt:6,16`; `index.css:70,1130,1136`; `404.css:8,20` | generate from `Color.kt` |
| `privacy.html` light by default on a dark-only site, system font | Low | `privacy.html:6,32-34` (+ `fr/privacy.html`) | match `about.html` |
| PWA manifest lacks 512 px and maskable icons | Low | `manifest.webmanifest:10-14` | add icons |
| Mixcloud embed forces light widget | Low | `TA ui/web/WebExtension.kt:60`; `TJ ui/media/MediaEmbed.kt:478` | `light=0` |

### E. Project rules

| Finding | Sev | file:line | Fix |
|---|---|---|---|
| Duplicate unique initials (`ScreenImmersive`/`ScreenInfo` = I; `CarouselPlayer`/`ContainerPlayer` = P) | Med | `T ui/screen/`, `T ui/component/` | rename (e.g. `ScreenSite`, `CarouselHero`) |
| `MediaCast` expect/actual semantics disagree (cast button vs Info toggle) | Med | `T ui/media/MediaCast.kt:6-16`; `TA ui/media/MediaCast.kt:10-23`; `TJ ui/media/MediaCast.kt:12-24` | split cast and `InfoToggle` |
| Android `labelText` maps 14 keys; French Android shows English for the rest | Med | `TA ui/label/LabelText.kt:9-23`; `res/values-fr/strings.xml:1-12` | route through Polyglot |
| `MediaImage`: Android no error/fallback; JS refetches/decodes full size | Med | `T ui/media/MediaImage.kt:7-10`; `TA ui/media/MediaImage.kt:16-21`; `TJ ui/media/MediaImage.kt:28-49,60` | fallback, cache, placeholder |
| Instrumented test expects tabs that no longer exist | Med | `tremenz/android/src/androidTest/.../ScreenAppDeviceTest.kt:37-89` | rewrite |
| `ui/page` and `ui/screen` have 6 files each | Low | `T ui/page/`, `T ui/screen/` | split |
| Layout maths in a screen file | Low | `T ui/screen/ScreenInfo.kt:26-94` | move to new folder |
| Fully qualified inline types | Low | `TA ui/web/WebExtension.kt:55,86`; `TJ ui/media/MediaSurface.kt:37`; `TJ io/cloud/CloudSource.kt:48,73,109,137` | import |
| Unused imports | Low | `T App.kt:17,55`; `PagePhotos.kt:38,42`; `CardMedia.kt:35`; `TA ui/media/MediaEmbed.kt:19`; `TA io/cloud/FirebaseCloud.kt:5`; `ScreenAppDeviceTest.kt:4,5,8` | remove |
| `isContinuousMix` never reaches the embed | Low | `T ui/component/ContainerPlayer.kt:56-64`; `T ui/media/MediaEmbed.kt:20`; `TJ ui/media/MediaEmbed.kt:54-63` | pass through |
| Stale route KDocs; Android nav bar hidden (single route) | Low | `TA ui/route/RouteSet.kt:3`; `T ui/route/RouteSet.kt:3-7`; `RouteKey.kt:6-14`; `T App.kt:86-88,322` | update or add routes |
| Dead code (`PAGE_PHOTO_VENUES`, test-only `PAGE_NEWS_ENTRIES`, `ROUTE_TRACKS`) | Low | `T ui/page/PagePhotos.kt:55-90`; `PageNews.kt:33-54`; `T App.kt:481-484`; `LabelKey.kt:67` | delete |
| `IconKey` (ui) leaks into `io/model` | Low | `T io/model/ModelData.kt:3,39`; `ModelRepository.kt:4,11-13` | map in UI |
| Share URL `www.tremenz.com` vs canonical `tremenz.com`; state written during composition | Low | `T App.kt:185`; `ContainerPlayer.kt:86-88`; `PageContact.kt:123-125` | fix |

## 5. Robbins (`robbins/`)

| Finding | Sev | file:line | Fix | Check |
|---|---|---|---|---|
| About: unbounded column, 5:4 photo ≈1050×1300 dp, ~150 chars/line | High | `R jerome/Jerome.kt:706,734,756` | wide: 2-column Row, photo `widthIn(max=420)`, cap line length ~640 dp | A |
| Skills/Expertise/Contact never become multi-column | High | `R jerome/Jerome.kt:789-799,857-877,865,900-912` | `FlowRow` / 3 weighted cards | A |
| 1100 dp cap plus fixed 36 sp/17 sp type on 1440-2560 dp windows | High | `R jerome/Jerome.kt:118,342,351,689,747,868` | `LocalTypeScale`: 36→48→64 sp, max width 1100→1280 | A |
| Terrence page capped at 480 dp everywhere | High | `R terrence/Terrence.kt:87,125,283` | size-class table 480/640/840 | A |
| Terrence fixed heights/widths (badge 220/200×100, slide 300, wrapper 340, logo 200) | Med | `R terrence/Terrence.kt:98-106,111,157,168,176,188,246,273` | `aspectRatio(16f/10f)`, `ContentScale.Crop`, typography styles | A |
| Landing page is a small centered cluster (logo 200 dp) | Med | `R Main.kt:36,40-45,49-54` | Expanded: two side-by-side cards | A |
| Ad hoc breakpoints 600/760 dp | Med | `R jerome/Jerome.kt:170,269` | one `WindowWidthClass` helper | A |
| Below 600 dp the nav links and "Travaillons ensemble" CTA vanish | Med | `R jerome/Jerome.kt:207,216` | `ShortNavigationBar` or overflow menu | A |
| Phone mockup fixed 220×448 dp | Med | `R jerome/Jerome.kt:284,473-474` | scale with width | A |
| Forest: tree count `width/20`, bitmap rebuilt on every resize, fixed stroke radii | Med | `R Forest.kt:35-42,78,155,171,225-227,240` | `coerceIn(8,60)`, debounce, scale strokes | A |
| No theme sets `MotionScheme`/`Shapes`; robbins uses `copy()` with 4 overrides and `primaryContainer = White` as background | Med | `R Theme.kt:13-24` | shared theme (X1) | B, D |
| Pills with literal shapes (`999.dp`, `50.dp`) | Med | `R jerome/Jerome.kt:186,239,599`; `R terrence/Terrence.kt:99,104` | `MaterialTheme.shapes.*` | B |
| Hand-built nav bar and page dots | Low | `R jerome/Jerome.kt:161-251`; `R terrence/Terrence.kt:201-231` | `ShortNavigationBar`/`WideNavigationRail`; pager/carousel | B |
| Dark OS: shell dark, then white Compose flash | Med | `R Theme.kt:14-24`; `robbins/src/webMain/resources/index.html:6`; `shell.css:2,24-27` | dark scheme or `color-scheme: light` | D |
| Jerome private token set plus repeated literals (`0xFF16140F` ×3, `0xD9FBF9F4`) | Med | `R jerome/Jerome.kt:81-90` vs `527,531,533,535,588,712,722,476,485,431-437,840-847` | move to shared tokens | D |
| `65.dp` nav height repeated 3× | Low | `R jerome/Jerome.kt:105,121,175` | one constant | D |
| Canvas px mixed with dp | Low | `R jerome/Jerome.kt:484-487,646-647,712-713` | `with(density){…toPx()}` | D |
| New `FontFamily` per access, passed through ~15 composables | Low | `R jerome/JeromeFonts.kt:19-38`; `Jerome.kt:98-100,123-139` | fonts into `Typography` | D |
| Terrence colors declared inside the composable | Low | `R terrence/Terrence.kt:39-41,94,156` | file-scope tokens | D |
| No inset handling, no `viewport-fit=cover` | Low | `R Main.kt:27`; `R terrence/Terrence.kt:72-84`; `R jerome/Jerome.kt:113-122`; `index.html:5` | `safeDrawing` | D |
| White text on light swatches (JS yellow ≈1.3:1, Xamarin ≈1.7:1, Firebase ≈1.6:1) | Med | `R jerome/Jerome.kt:844,845,847,884` | choose foreground by luminance | C |
| Contact label ≈3.6:1 (`Cream` α0.4 on `Ink`, 10.5 sp); `Ink3` on `Cream3` ≈4.2:1 | Med | `R jerome/Jerome.kt:918,720` | α0.6, `Ink2` | C |
| Many text sizes <12 sp (9-11 sp) | Med | `R jerome/Jerome.kt:210,403,496,506,584,676,887,918`; `R terrence/Terrence.kt:157,246` | ≥12 sp | C |
| Pills 33-36 dp tall, no role | Med | `R jerome/Jerome.kt:184-192,224-233` | `minimumInteractiveComponentSize()`, `role = Button` | C |
| Hero CTA `onClick = {}` does nothing; ghost button has no handler | Med | `R jerome/Jerome.kt:359-360,597,608-621` | wire to `onNavigate(...)` | C |
| Phone mockup exposed to screen readers as real UI | Med | `R jerome/Jerome.kt:465-566` | `clearAndSetSemantics` | C |
| Pulse, 38 s marquee and Forest loop have no reduced-motion check | Med | `R jerome/Jerome.kt:261-266,634-641,652`; `R Forest.kt:53-59` | X3 | C |
| Terrence slides/dots have no description/state/role; phone+email one link | Med | `R terrence/Terrence.kt:154-165,185-197,212-221,270-276` | `stateDescription`, `Role.Tab`, split `tel:`/`mailto:` | C |
| No heading semantics | Low | `R jerome/Jerome.kt:683-693`; `R terrence/Terrence.kt:131` | `heading()` | C |
| Visible and announced names differ | Low | `R Main.kt:53,70` | align | C |
| Text-glyph arrows read as "leftwards arrow" | Low | `R jerome/Jerome.kt:193,243,359` | vector icons | C |
| Fixed `height(65.dp)` nav at large font | Med | `R jerome/Jerome.kt:121,175` | `heightIn(min=)` | C |
| Web: hidden text block mirrors only part of the content | Low | `robbins/src/webMain/resources/index.html:53-68`; `shell.css:30-32` | keep in sync | C |
| `Jerome.kt` is 943 lines / ~25 composables | Med | `R jerome/Jerome.kt` | split into `JeromeNav`/`Hero`/`About`/`Skills`/`Contact`/`Phone`/`Colors` | E |
| Wildcard imports | Low | `R terrence/Terrence.kt:3,5,10,21,35`; `R Forest.kt:6,8` | explicit | E |
| Fully qualified inline type | Low | `robbins/src/webMain/.../main.kt:38` | import | E |
| Public previews in production source | Low | `R terrence/Terrence.kt:283-287`; `R jerome/Jerome.kt:939-943` | `private` | E |

## 6. Learning (`learning/`)

| Finding | Sev | file:line | Fix | Check |
|---|---|---|---|---|
| Detail forms stretch full width; no selected state in list | Med | `L ui/ChallengeListScreen.kt:43-58`; `L ui/ChallengeDetailScreen.kt:53-58,116,146` | `selected` on item, `widthIn(max=720)` | A |
| Key data in `bodySmall` 12 sp | Low | `L ui/ChallengeDetailScreen.kt:89-90`; `L ui/BanditChallengeScreen.kt:144` | `bodyMedium`, table on Expanded | A |
| Detail placeholder / "not found" are bare text | Low | `L MainActivity.kt:75,100-104` | icon + `headlineSmall` + strings | A |
| `MaterialTheme(colorScheme, typography, content)`; no motion/shapes | Med | `L ui/theme/Theme.kt:53-57` | `MaterialExpressiveTheme` (after BOM check) | B |
| Per-call `fontWeight`; `Typography` overrides only `bodyLarge` with template comments | Med | `L ui/ChallengeListScreen.kt:62-64`; `ChallengeDetailScreen.kt:60-62,74,85,99`; `BanditChallengeScreen.kt:75,100,120,179`; `ui/theme/Type.kt:10-34` | emphasized styles in theme | B |
| Shape inconsistency (`extraLarge` vs `medium`) | Low | `L ui/ChallengeDetailScreen.kt:147` vs `BanditChallengeScreen.kt:165` | theme shapes | B |
| Dynamic color default, fallback is stock purple | Low | `L ui/theme/Color.kt:5-11`; `Theme.kt:14-34,40` | brand seed, dynamic opt-in | B |
| Hard-coded success/fail colors | Med | `L ui/ResultDashboard.kt:65,72`; `L ui/BanditChallengeScreen.kt:190,198,205,214` | extended `success*` roles, `errorContainer` | B |
| `engine.execute` runs synchronously in `onClick`, no progress | Med | `L ui/ChallengeDetailScreen.kt:137-152` | coroutine + `LoadingIndicator` | B |
| Pass and fail both show `CheckCircle` (only tint differs) | Med | `L ui/BanditChallengeScreen.kt:195-199` | `Error` icon for fail | C |
| Results appear below the button silently | Med | `L ui/ChallengeDetailScreen.kt:154-156` | live region / Snackbar | C |
| `Card` uses `Modifier.clickable` not `Card(onClick)` | Low | `L ui/ChallengeListScreen.kt:47-54` | `Card(onClick=)` | C |
| `Scaffold` padding applied to whole `NavDisplay`; no `TopAppBar`/back | Med | `L MainActivity.kt:42-47` | per-screen `contentPadding`, `TopAppBar` | D |
| `ResultDashboard` pads 16 dp inside 16 dp (≈32 dp) | Low | `L ui/ResultDashboard.kt:27` with `ChallengeDetailScreen.kt:57,156` | tokens | D |
| Unused imports (`Box`, `background`, `border`, `RoundedCornerShape`, `clip`, `Analytics`, stray `@OptIn`) | Low | `L ui/BanditChallengeScreen.kt:3,4,6,16,19,39,49`; `L ui/ChallengeDetailScreen.kt:3,5,30`; `L ui/theme/Theme.kt:3` | remove | E |
| Template comment block in `Type.kt`; `Dest` and a duplicate nav preview in `MainActivity.kt` | Low | `L ui/theme/Type.kt:18-33`; `L MainActivity.kt:89-143` | clean/move | E |

## 7. Miksing (`miksing/`)

| Finding | Sev | file:line | Fix | Check |
|---|---|---|---|---|
| Phone column on every window; cards `fillMaxWidth` | High | `M MainScreen.kt:68-76,176,306,386` | add adaptive dep; Expanded: two columns / `SupportingPaneScaffold` | A |
| Fixed 10-15 sp text, no scaling | Med | `M MainScreen.kt:142,220,251,282,288,318,371,466,491,578,584,616,649` | typography roles + expanded multiplier | A |
| Theme: no motion/shapes; dark-only with 8 roles; `darkTheme` ignored | Med | `M ui/theme/Theme.kt:13-22,25-29,42-45` | full light/dark scheme from seed | B |
| Ad hoc shapes (8-16 dp literals) | Med | `M MainScreen.kt:125,179,200,265,358` | theme shapes | B |
| Source selector is two hand-built tiles, color-only selection | Med | `M MainScreen.kt:197-257` | `ButtonGroup` + `ToggleButton` (androidx) or `SegmentedButton`; `selectable(role = RadioButton)` | B, C |
| Circular + linear progress for the same value in a fixed 100 dp box | Med | `M MainScreen.kt:322-348` | one indicator; wavy/`LoadingIndicator` on androidx | B |
| Hard-coded slate/neon literals | Med | `M MainScreen.kt:61-62,177,201,266,328,346,443,480,520,545-547,597` | scheme roles | D |
| `onPrimary E2E8F0` on `6366F1` ≈3.6:1 at 15 sp bold | Med | `M ui/theme/Theme.kt:21`; `M MainScreen.kt:357,371` | darker `onPrimary` or `4F46E5` | C |
| Fixed `height(56.dp)` button holding a long label | Med | `M MainScreen.kt:355,369-371` | `heightIn(min=56.dp)` | C |
| Error banner at bottom of scroll column, not a live region | Med | `M MainScreen.kt:107-112,626-653` | `liveRegion` or Snackbar | C |
| Two tab stops for one action; 40 dp `IconButton` | Low | `M MainScreen.kt:534,593-600` | one control, 48 dp (verify with scanner) | C |
| Redundant descriptions ("AI Powered", "Separate", "Status", "Playing", "Error"); Slider unlabeled | Low | `M MainScreen.kt:135,366,459,560,641` | `null` when adjacent; label Slider | C |
| "Locked" chip ≈2.6:1 at 10 sp | Low | `M MainScreen.kt:615-619` | full `MutedSlate` | C |
| Edge-to-edge partial (`statusBarsPadding`/`navigationBarsPadding`; deprecated bar colors; auto bar style on dark UI) | Med | `M MainScreen.kt:70-71`; `M ui/theme/Theme.kt:35-37`; `miksing/src/main/kotlin/com/miksing/app/MainActivity.kt:16` | `safeDrawingPadding`, `SystemBarStyle.dark` | D |
| Ad hoc spacing (8-30 dp) | Low | `M MainScreen.kt:79-105` | tokens | D |
| Unused template colors (`Purple80`… `SoftGreen`) | Low | `miksing/src/main/kotlin/com/miksing/app/ui/theme/Color.kt:5-11,22` | delete | E |
| Six public top-level composables in a 653-line file | Low | `M MainScreen.kt:118,169,300,379,507,626` | `private`/split by feature | E |

## 8. iOS (`ios/`)

| Finding | Sev | file:line | Fix | Check |
|---|---|---|---|---|
| `Content` has no `var body`, build break (also removed `import AppLight`) | High | `ios/App/UI/Content.swift:10-13` | restore `var body: some View { Representable() }` | D |
| Safe area owned twice or not at all (`Representable()` without `.ignoresSafeArea`, and quiz `safeContentPadding()`) | Med | `ios/App/UI/Content.swift:11`; `Q ui/Theme.kt:30` | pick one owner (X4) | D |
| Google sign-in uses `connectedScenes.first`/`windows.first` and `fatalError` | Med | `ios/App/GoogleAuth.swift:26-30` | pick the `foregroundActive` scene and key window; throw | A |
| Stale file headers (`TregzApp.swift`, `ContentView.swift`, …) | Low | `ios/App/App.swift:2`; `Content.swift:2`; `Representable.swift:2`; `ios/AppLight/UI/Lightweight.swift:2`; `GoogleAuth.swift:2` | fix or drop | E |
| Dynamic Type mapping to Compose `fontScale` unverified | Low | `ios/App/UI/Representable.swift:13-15` | manual test at AX5 | C |

## 9. Suggested order (needs your approval before any edit)

1. Fix `Content.swift` (build break).
2. Add the `design/` module skeleton and `WindowWidthClass` helper (X1, X2), then use it to scale the Quiz first: replace fixed heights/column, size-class type, two-pane at ≥840 dp.
3. Tremenz: stop treating landscape as immersive on tablets; add the two-pane/rail layout; fix config-change state loss; label the switches.
4. Accessibility sweep: touch targets, contrast, `selectable`/`toggleable` semantics, reduced motion (X3).
5. Robbins/Miksing wide layouts; Learning theme cleanup.
6. Project-rule cleanups (naming, imports, dead code).

## Coverage

- **Read in full by the audits:** every Compose/Kotlin UI file inventoried (quiz 19 incl. platform `di/`, tremenz ~46, robbins 7, learning 6, miksing 2 + `MainActivity`/theme files), the 5 Swift files, web `index.html`/CSS shells, the Android manifest and resources, and `gradle/libs.versions.toml`. JB `material3-1.9.0-sources.jar` was grepped for API visibility.
- **Checks applied:** A responsive, B M3 Expressive, C accessibility, D tokens/insets/theme, E project rules, each as a separate pass per module.
- **Skipped or unverifiable:**
  - No app was built or run. Rendering claims (contrast, wrapping at 200% font, `Arrangement.Center` inside `verticalScroll`, rotation state loss, 48 dp targets, Compose Web screen-reader exposure, iOS Dynamic Type) need on-device checks.
  - Which androidx material3/adaptive versions the BOM resolves to, and whether a JB `adaptive` artifact exists for web/iOS, is unconfirmed.
  - Binary assets were checked only for size. Data JSON, non-UI logic, and the `privacy`/`delete-account` pages beside the Quiz `index.html` were not audited.
  - The Quiz and Robbins/Learning/Miksing/iOS agents reported different visibility for the `*Increased` shape tokens (see section 0).
  - Only the Quiz headline claims were independently re-read by me. Everything else is agent-verified, with quoted lines.

## 10. Remediation status (2026-10-12, uncommitted)

Done: `design/theme` (`TregzShapes`, `ThemeGap`, `ThemeColor` light/dark builder, `ThemeExtra`); Quiz/Robbins/Tremenz/Miksing themes on shared shapes and complete schemes; Quiz dark scheme and surface roles; Robbins `color-scheme: light` (no dark flash); Quiz correct-answer check mark, 14 sp minimum, link color; Tremenz list width cap (840 dp), 48 dp cast target, decorative image descriptions, localized Output label; Miksing full scheme, `safeDrawingPadding`, dark `SystemBarStyle`, live-region error banner; Learning detail width cap and live-region results; text below 12 sp raised in Robbins, Miksing, Tremenz.

Open: Quiz two-pane layout and navigation component; Tremenz adaptive grids/photos, hard-coded English descriptions beyond the ones above, `BackHandler`; Robbins multi-column About/Skills and `LocalTypeScale`; Miksing wide layout; Learning `MaterialExpressiveTheme` (needs BOM check); `ThemeExtra` is not yet provided by any module; device checks listed in Coverage.

### Update (2026-10-12, second pass, uncommitted)

Done: Quiz two-pane layout at >= 840 dp measured inside the density scale (`Home.kt`; pager kept below); Robbins About and Skills side by side from 760 dp (`WIDE_SECTION`); Tremenz photo grid 3-6 adaptive columns, photo tiles with button role, site pages capped at 840 dp (`ScreenSite.kt`).

Still open: Quiz navigation bar/rail; Tremenz `BackHandler` (needs a common back API or a MainActivity hook), remaining English descriptions; Robbins `LocalTypeScale`; Miksing wide layout; Learning `MaterialExpressiveTheme`; on-device checks.

### Update (2026-10-12, third pass, uncommitted)

Done: Tremenz `BackHandler` (new `compose-uiBackhandler` catalog entry) closes Info or collapses the tab before leaving; Miksing two-column layout from 840 dp (inputs left, playback right, 1200 dp cap); Robbins Jerome column 1280 dp from 1600 dp windows.

Still open: Quiz navigation bar/rail; remaining English descriptions in Tremenz; Terrence 480 dp cap and type scale; Learning `MaterialExpressiveTheme`; on-device checks.

### Update (2026-10-12, fourth pass)

Done: Terrence cards 480 dp, 640 dp from 840 dp windows; the enlarged photo dialog image is decorative.

Checked and rejected: Learning `MaterialExpressiveTheme`. The BOM resolves androidx `material3:1.4.0`, but Learning compiles against the JetBrains artifact where `MaterialExpressiveTheme`, `MotionScheme` and `ExperimentalMaterial3ExpressiveApi` are internal ("Cannot access ... it is internal"). Use hand-copied springs from `design/` instead, or exclude the JB artifact from `:learning`.

Still open: Quiz navigation bar/rail; remaining English descriptions (venue logo/photo labels, hero photo, JS Info toggle); on-device checks.

### Update (2026-10-12, fifth pass, uncommitted)

Done: Tremenz hero photo and web Info toggle descriptions localized (`HERO_PHOTO`, `INFO_SHOW`, `INFO_HIDE`; Android `values` and `values-fr`; `LabelKey.VERSION` 4 so Polyglot refetches). Remaining English descriptions are venue logo/photo labels, which double as link labels and need per-venue wording.

Still open: Quiz navigation bar/rail (needs visual verification, so not done blind); on-device checks.

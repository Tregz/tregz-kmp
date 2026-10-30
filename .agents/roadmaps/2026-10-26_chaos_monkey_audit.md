# Chaos-monkey resilience audit (all modules) — 2026-10-26

Status: **report only, no code changed.** Six auditors read every non-test source file in scope in full, each running six separate passes (C1 network/backend, C2 exceptions, C3 concurrency/lifecycle, C4 input/layout, C5 platform/environment, C6 resources). Nothing was built or run.

Verification: every row carries a `file:line` the auditor quoted from source. Rows marked **[V]** were re-read by me against the source after the audit. Rows marked **[rt]** depend on Compose or browser runtime semantics and need a run to confirm. Severity: H = crash, data loss, security, or unrecoverable state; M = degraded or stuck state a user can hit; L = edge case or hardening.

Path prefixes: `T`=`tremenz/shared/src/commonMain/kotlin/com/tregz/tremenz/`, `TA`=`tremenz/shared/src/androidMain/kotlin/com/tregz/tremenz/`, `TJ`=`tremenz/shared/src/jsMain/kotlin/com/tregz/tremenz/`, `TH`=`tremenz/android/src/main/kotlin/com/tregz/tremenz/ui/MainActivity.kt`, `QC`=`quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/`, `QS`=`quiz/shared/src/commonMain/kotlin/com/tregz/quiz/shared/`, `MK`=`miksing/src/main/kotlin/com/miksing/`, `LN`=`learning/src/main/java/com/tregz/learning/`, `FN`=`functions/`, `RB`=`robbins/src/commonMain/kotlin/com/tregz/robbins/`, `DS`=`design/src/`, `PG`=`polyglot/src/`.

## 0. Summary and recommended fix order

| Module | H | M | L |
|---|---|---|---|
| Tremenz common (TC) | 2 | 11 | 27 |
| Tremenz Android/web/host (TP) | 9 | 24 | 42 |
| Quiz compose (QC) | 14 | 17 | 14 |
| Quiz shared/iOS/Android (QS) | 2 | 19 | 24 |
| Robbins, design, polyglot (RD) | 3 | 19 | 38 |
| Miksing, learning, functions (MF) | 4 | 27 | 44 |

Fix order I recommend (all need your approval before any edit):

1. **Security:** stored XSS in `renderQuiz` (MF-H1); callable `extractAudioUrl` with no App Check/auth plus disabled TLS verification (MF-H2/M); Miksing remote separator leaks the bearer key to a server-supplied host (MF-H4); exported receiver with generic action names (TP-M1).
2. **Crashes and hangs:** Miksing WAV chunk loop (MF-H3 [V]); Tremenz `MediaPlayer.start()` in idle/preparing state (TP-H1..H3); Quiz `detached` scope dying on first failure (QC-H1 [V]); `Difficulty.entries[level]` (QC-M).
3. **Silent data loss:** Quiz `Trivia.copy` drops `id` so non-English users never save scores (QC-H [V]); Quiz reveal state lost on page swipe overwrites scores (QC-H); `Response.error` null for message-less exceptions (QC-H [V]); Firestore rules vs client user-doc creation (QS-H).
4. **Stuck-forever UI:** Quiz backend failure / empty questions leave "Loading ..." forever (QC-H); Settings spinner never cleared (QC-H [V]); Tremenz Channels/Library empty-vs-failed (TC-M); Android WebView offline spinner (TP-M); web shell spinner on bundle failure (QS/RD-M).
5. **Concurrency:** Tremenz `ModelRepository` public mutable lists mutated from IO and main (TC-H [V]); poster updates never emitted (TC-H).

## 1. Tremenz common (`T`, `commonMain`)

| ID | Finding | Sev | file:line | Fix |
|---|---|---|---|---|
| TC-1 | Public unsynchronised mutable collections in a global object, written off the main thread (`ITEMS`, `SONGS`, `CHANNELS_DATA`, `ACTIVE_SONGS`). Overlapping syncs → `ConcurrentModificationException`, wrong-slot overwrite, empty-map window at `clear()+putAll()` **[V]** | H | `T io/model/ModelRepository.kt:15,20,26,38,78-79`; `ui/screen/ScreenChannels.kt:60-61`; `ModelData.kt:47` | Private backing lists; publish immutable snapshots via `StateFlow.update {}` on one dispatcher |
| TC-2 | Poster updates never reach the UI: `posterUrl` is a body property so `data class` equality ignores it and the `StateFlow` does not emit | H | `ModelRepository.kt:106-107,115`; `ModelData.kt:35,99-107` | Put `posterUrl` in the constructor or emit a version counter |
| TC-3 | Channels tab cannot tell loading/failed from "nothing scheduled": all cards disabled forever when the JSON is slow, offline or malformed | M | `ui/screen/ScreenChannels.kt:141,145,177`; `ModelRepository.kt:29` | Loading/Loaded/Failed state plus retry |
| TC-4 | `CloudSource.sync()` returns nothing: Mixes/Edits stay empty with no spinner, error or retry | M | `io/cloud/CloudSource.kt:10`; `ui/screen/ScreenLibrary.kt:134`; `ScreenTracks.kt:83` | Result or status flow |
| TC-5 | `parseMixDocument` throws on one malformed Firestore doc (tracks are guarded, the mix is not) | M | `io/model/ModelParser.kt:79-80` | `runCatching`/`mapNotNull` |
| TC-6 | Dedup key ignores the collection: same doc id in apero/bistro/club overwrites | M | `ModelRepository.kt:57,113`; `ModelParser.kt:81` | Key by (path, id) |
| TC-7 | `ACTIVE_SONGS` swapped non-atomically (`clear()` then `addAll`): auto-advance reader sees an empty queue | M | `ModelRepository.kt:90-91` | Swap an immutable list |
| TC-8 | Rapid double-tap on a channel card starts the channel twice (closure captures stale `isOnAir`) | M | `ui/screen/ScreenChannels.kt:107,114-123` | Read `ACTIVE_CHANNEL.value` inside the click; debounce |
| TC-9 | Rotation re-creates the player: two `ContainerPlayer` call sites, `remember` state resets | M | `App.kt:253-275,452` | One call site; hoist state |
| TC-10 | Contact form and Info tab state are `remember`, lost on tab switch, Info close, rotation | M | `ui/page/PageContact.kt:47-49`; `ui/screen/ScreenSite.kt:43`; `App.kt:475-484` | `rememberSaveable` or hoist |
| TC-11 | Error callbacks carry only an `Int`; a removed or region-blocked video shows nothing | M | `App.kt:104,108`; `ui/media/MediaEmbed.kt:17` | Error state, message, auto-skip |
| TC-12 | Channel hour read once per recomposition; clock, timezone, DST changes leave counts and queue stale | M | `ScreenChannels.kt:106`; `ModelChannel.kt:6-9`; `ScreenChannels.kt:121` | Observe a ticking hour state; re-resolve queue |
| TC-13 | Output device list computed once with `remember`; Bluetooth connect/disconnect ignored | M | `App.kt:163,333` | Observe device changes |
| TC-14 | Preparing state has no timeout and video controls are hidden while preparing, so a stuck prepare cannot be cancelled | M | `ui/component/ContainerPlayer.kt:67-83,105-113`; `CardMedia.kt:104-110` | Timeout, error path, keep a stop control |
| TC-15 | Per-recomposition catalogue scans (up to 24 passes, three cards) | M | `ScreenChannels.kt:106`; `ModelChannel.kt:66-79` | `remember(channels, hour, startFromBeginning)` |
| TC-16 | Loading overlay recomposes at 60 fps and allocates brush, list, style each frame | M | `ui/media/MediaOverlay.kt:36-45,72-85` | Read in draw phase, cache colors |
| TC-17 | Unknown mix categories are invisible (only apero/bistro/club sections) | L | `ScreenLibrary.kt:77,82,87`; `ModelParser.kt:114` | "Other" section or log |
| TC-18 | Non a-z channel buckets never scheduled | L | `ModelChannel.kt:24-47,66` | Iterate real keys or validate |
| TC-19 | Top-level parsers throw on non-object root (captive-portal HTML, array) | L | `ModelParser.kt:37,55` | Return empty/`Result` |
| TC-20 | Per-entry decode failures swallowed with no log or count | L | `ModelParser.kt:85` | Count and log; error if all dropped |
| TC-21 | `youtubeVideoId` matches any `v=` substring; rejects `youtu.be` | L | `ModelChannel.kt:87-88` | Parse URL properly |
| TC-22 | Empty `type` with no `host` builds a malformed Dropbox URL | L | `ModelData.kt:111,114`; `ModelWire.kt:39` | Reject at parse |
| TC-23 | `setMixes` upserts only, never prunes | L | `ModelRepository.kt:46-61` | Replace or diff |
| TC-24 | Overlong `mailto:` (percent-encoding triples size) | L | `ui/page/PageContact.kt:138` | Cap length |
| TC-25 | `routes.first()` on an empty list | L | `App.kt:125` | `firstOrNull` |
| TC-26 | `outputs()` throw inside composition crashes; `select` has no result | L | `io/audio/AudioRouter.kt:8,10`; `App.kt:163` | `runCatching`, return result |
| TC-27 | State written during composition | L | `ui/component/ContainerPlayer.kt:86-88` | Latch in `LaunchedEffect` |
| TC-28 | `clear()` does not republish and leaves other caches | L | `ModelRepository.kt:95-98` | Publish, clear all |
| TC-29 | No debounce on `onPlayMedia`; request storm while preparing | L | `ui/component/CardMedia.kt:69`; `App.kt:426-429` | Ignore taps while preparing |
| TC-30 | Route, Info, dialog and tab state not saveable | L | `App.kt:125,127-128,130,138` | `rememberSaveable` |
| TC-31 | Back does not cover route change or dialogs | L | `App.kt:141-143` | Add route to back stack or document |
| TC-32 | "Link copied" snackbar queues behind the Indefinite terms snackbar | L | `App.kt:151-155,234-236` | Dismiss current or second host |
| TC-33 | Terms not enforced before playback (confirm intent) | L | `App.kt:426-429` | Gate or document |
| TC-34 | Hero carousel animates under the opaque tab overlay | L | `ui/component/CarouselHero.kt:56-67`; `App.kt:517-543` | Pause when covered |
| TC-35 | Loading beam hard-coded in px; 56 sp fixed label breaks at 2x font | L | `MediaOverlay.kt:62,80-84` | Derive from measured text |
| TC-36 | Expanded-card state keyed by position; ids repeat across collections so `key = id` would crash the grid | L | `ScreenLibrary.kt:140,156,172`; `ScreenTracks.kt:83`; `CardMedia.kt:52` | Composite keys after dedup |
| TC-37 | `SideEffect` toggles shell state: one-frame flash at the 180 dp threshold | L | `App.kt:401-408` | Derive state |
| TC-38 | Photo dialog 4:3 image can push Close off short windows | L | `ui/page/PagePhotos.kt:250-252` | `heightIn(max)`, scroll |
| TC-39 | Two sources of truth for video play/pause icon | L | `ContainerPlayer.kt:134,151` | Drive from `isVideoPlaying` |
| TC-40 | Hard-coded English labels bypass localisation | L | `CardMedia.kt:121`; `ScreenLibrary.kt:241`; `ContainerPlayer.kt:153`; `App.kt:308`; `PageContact.kt:131`; `PagePhotos.kt:148` | New `LabelKey`s |
| TC-41 | Terms snackbar restarts when label strings change | L | `App.kt:149` | Key on `termsAccepted` |
| TC-42 | Notification play state updated only on UI taps | L | `ContainerPlayer.kt:134-142` | Report from player observer |
| TC-43 | `bucketsAt(hour)` accepts any Int; negative `%` gives off-air | L | `ModelChannel.kt:24,72` | `mod(24)` |
| TC-44 | O(n²) upsert and list copy per document | L | `ModelRepository.kt:54,57,60,115` | Batch |
| TC-45 | Unbounded caches | L | `ModelRepository.kt:15,20,26,38` | Cap |
| TC-46 | Lazy items without keys | L | `ScreenLibrary.kt:140-172`; `ScreenTracks.kt:83`; `App.kt:170` | Composite keys |

## 2. Tremenz Android, web and host (`TA`, `TJ`, `TH`)

| ID | Finding | Sev | file:line | Fix |
|---|---|---|---|---|
| TP-1 | Notification play toggle for a YouTube song calls `player.start()` on an idle `MediaPlayer` → `IllegalStateException` in `onReceive` | H | `TH 522-532` | Branch on media type; guard `start()`; try/catch |
| TP-2 | Double-tap a video: second tap `start()`s while Preparing → crash | H | `TH 402-410` | Guard on `isPreparingVideoState` |
| TP-3 | `setDataSource` and `seekTo` unguarded; `seekTo` right after `prepareAsync` throws | H | `TH 370,498-499` | try/catch; seek in `OnPreparedListener` |
| TP-4 | Video prepare not cancelled when switching to a song; video starts over the song | H | `TH 442-444,341-345` | `reset()` on switch; check media in prepared listener |
| TP-5 | Static `media` outlives the Activity; recreation (font scale, locale) leaves toggle branch so tapping never plays | H | `TH 541,67`; manifest `configChanges` | Add `fontScale|locale|layoutDirection`; reset in `onDestroy` |
| TP-6 | No audio-focus loss handling and no `ACTION_AUDIO_BECOMING_NOISY` | H | `TA io/audio/AudioHelper.kt:74-86` | Pause on LOSS, duck, noisy receiver |
| TP-7 | Android song-ended fires twice (`onEnding` then state 0); second `playNextSong` skips a song | M | `TA ui/web/WebExtension.kt:340-342,360-363`; `TH 93-100,137-139,453` | De-dup, keep guard through `playMedia` |
| TP-8 | Web ad-detection (`duration <= 35`) fires per message and cascades skips | H | `TJ ui/media/MediaEmbed.kt:297-299`; `TJ Main.kt:79-83,144-148` | One-shot per deck |
| TP-9 | Shared repository lists mutated from IO and main on Android cold start | H | `TA io/model/ModelLoader.kt:65-70`; `TA io/cloud/FirebaseCloud.kt:22-23` | One dispatcher or Mutex |
| TP-10 | Android YouTube WebView: offline → `onYouTubeIframeAPIReady` never fires → permanent spinner | M | `TA ui/web/WebExtension.kt:121-125,175`; `TH 447-449` | Timeout, `script.onerror`, clear preparing |
| TP-11 | Error auto-advance has no cap: cycles the catalogue forever | M | `TH 154-156,87`; `TJ Main.kt:132-138` | Count consecutive errors |
| TP-12 | Chromecast: `videos/<genre>` MIME and fixed 360000 ms duration | M | `TH 302,460` | `video/mp4`, real duration |
| TP-13 | Android sign-in failure silently disables the service and cloud sync | M | `TH 183-187` | Start service independently; log and retry |
| TP-14 | Release never installs an App Check provider; debug provider is on the release classpath | M | `TH 170-173`; `tremenz/android/build.gradle.kts:54` | `debugImplementation`; Play Integrity |
| TP-15 | Web `fetch` never checks `response.ok`; no timeout or retry | M | `TJ io/model/ModelLoader.kt:17-18,37-38,58-59` | Check `ok`, abort timeout, retry, error state |
| TP-16 | Web `MediaImage` fetch plus manual decode: CORS-less host gives permanent grey box | M | `TJ ui/media/MediaImage.kt:36,43-44,60` | `<img>` path or placeholder |
| TP-17 | `CastButtonFactory.setUpMediaRouteButton` unguarded: crash without Play Services | M | `TA ui/media/MediaCast.kt:19-21` | try/catch |
| TP-18 | Web message handler `catch (_: Throwable) {}` swallows real bugs | M | `TJ ui/media/MediaEmbed.kt:312-313` | Catch parse errors only; log |
| TP-19 | Zombie foreground notification after Back; service never stopped | M | `TH 278-285,255-258`; `TA io/notify/NotifyService.kt:98-101` | `stopService`/`stopSelf` |
| TP-20 | Notification Exit does not stop playback | M | `TH 521`; `TA NotifyService.kt:73-75` | `ON_EXIT` stops playback |
| TP-21 | `startForeground` failure swallowed → uncatchable `ForegroundServiceDidNotStartInTimeException` | M | `TA NotifyService.kt:61,65-69` | `stopSelf()` in catch |
| TP-22 | `START_STICKY` restart with null intent and no receiver: dead buttons | M | `TA NotifyService.kt:70` | `START_NOT_STICKY` or media session |
| TP-23 | `onResume`/`onPause` overwrite the notification with the idle video player's state | M | `TH 268-276` | Derive from active media |
| TP-24 | `AudioHelper.stop()` requests focus and never abandons; request dropped without abandoning | M | `TA io/audio/AudioHelper.kt:68-72,61-65,40`; `TH 438,446,457` | Fix naming and logic |
| TP-25 | `AudioHelper.isPaused` gated to API 31 though minSdk is 26 | M | `TA AudioHelper.kt:18-22`; `gradle/libs.versions.toml:4` | Remove gate |
| TP-26 | Song picked during crossfade leaves overlapping audio; `isTransitioning` stuck on error | M | `TA ui/web/WebExtension.kt:290,306-307,388-392,439-454,243` | Reset on error and new load |
| TP-27 | Web: song picked mid-fade is written to the deck that is fading in | M | `TJ ui/media/MediaEmbed.kt:395-399,205-207,215-217` | Queue until fade ends |
| TP-28 | Exported receiver with generic actions `onPlay`/`onExit`; no export flag below API 33 | M | `TH 205-207,210`; `TA io/receiver/ReceiverMain.kt:11-12,17-18` | `RECEIVER_NOT_EXPORTED`, namespaced actions |
| TP-29 | Web `canplay` handler force-plays after seeks and refills | M | `TJ Main.kt:47-49` | Auto-start once |
| TP-30 | `isLandscape()` read once, no resize listener | M | `TJ ui/display/DisplayOrientation.kt:6-11` | Resize-backed state |
| TP-31 | Web hidden-tab handling absent; staging depends on throttled timers and frames [rt] | M | `TJ MediaEmbed.kt:318,376,188`; `Main.kt:92` | `visibilitychange` resync |
| TP-32 | Android WebView allows in-frame navigation (no `shouldOverrideUrlLoading`) | M | `TA ui/web/WebExtension.kt:105-139,497,502,507` | Block non-allowlisted URLs |
| TP-33 | `POST_NOTIFICATIONS` declared, never requested | M | manifest `:9`; `TH 323-335,185` | Request permission |
| TP-34 | Notification channel `IMPORTANCE_DEFAULT` with vibration; updates re-alert | M | `TA io/notify/NotifyChannel.kt:20,25-26`; `NotifyService.kt:82` | `IMPORTANCE_LOW`, `setOnlyAlertOnce` |
| TP-35 | WebViews never destroyed; bridge holds Activity lambdas | M | `TA ui/media/MediaEmbed.kt:40-51,82-92`; `WebExtension.kt:140` | `onRelease` destroy |
| TP-36 | Static video `MediaPlayer` never released; holder callbacks pile up | M | `TH 540,279`; `TA ui/media/MediaSurface.kt:15-17` | Release in `onDestroy` |
| TP-37 | Web: no image cache, full-size decodes | M | `TJ ui/media/MediaImage.kt:28,36-44` | LRU, sized images |
| TP-38 | Web N+1 sequential awaits, no timeout | L | `TJ io/cloud/CloudSource.kt:79-112` | Parallel, `withTimeout` |
| TP-39 | Web has no offline handling | L | `TJ resources/index.html:174` | Service worker, banner |
| TP-40 | Android Firestore parse errors swallowed, channel silently missing | L | `TA io/cloud/FirebaseCloud.kt:94-96,102-105,32` | Partial-failure state |
| TP-41 | Bundled JSON parse failure leaves catalogue empty | L | `TA io/model/ModelLoader.kt:27-29,50-52,71-73` | Empty/error state |
| TP-42 | Coil `AsyncImage` has no error painter | L | `TA ui/media/MediaImage.kt:16-21` | `error=`/`fallback=` |
| TP-43 | `WebView(ctx)` creation unguarded | L | `TA ui/media/MediaEmbed.kt:42,84` | Guard |
| TP-44 | Cancellation swallowed in Firestore code | L | `TA FirebaseCloud.kt:94,102` | Rethrow |
| TP-45 | Empty or log-only catches around Cast and prefs | L | `TH 282-292`; `TA NotifyService.kt:65-69` | Narrow and log |
| TP-46 | Web `main()` force-unwraps `document.body` | L | `TJ Main.kt:24` | Early return |
| TP-47 | `element.play()` assumed to return a Promise | L | `TJ io/player/PlayerMedia.kt:30-33` | Null-check |
| TP-48 | Ids interpolated into JS/HTML unescaped | L | `TA WebExtension.kt:507,184,65` | JSON-escape |
| TP-49 | Cast state listener registered twice, removed once; web listeners never removed | L | `TH 196,264,288`; `TJ Main.kt:45-73` | Matching remove, `DisposableEffect` |
| TP-50 | Unscoped coroutine scopes; cross-thread non-volatile flags; `Error` not caught | L | `TA FirebaseCloud.kt:31`; `TA io/model/ModelLoader.kt:44,65,53,74` | App scope, `@Volatile` |
| TP-51 | Notification has no content intent | L | `TA NotifyService.kt:32-60` | Launch `PendingIntent` |
| TP-52 | Notification rebuilt each start resets icon state | L | `TA NotifyService.kt:32-60` | Build once |
| TP-53 | Web pause/play during iframe boot is lost | L | `TJ MediaEmbed.kt:452-457,143-144` | Re-assert from poll |
| TP-54 | Back handler always `finish()`; shared `BackHandler` priority unconfirmed | L | `TH 255-259` | Delegate |
| TP-55 | Web `message` listener does not check origin/source | L | `TJ MediaEmbed.kt:261-269,64` | Verify source |
| TP-56 | `postMessage(..., "*")` to YouTube frames | L | `TJ MediaEmbed.kt:147-149,153-155,454-456` | Target origin |
| TP-57 | Bridge exposed to all frames; file/content access on | L | `TA WebExtension.kt:140,93-94` | Disable, validate |
| TP-58 | `isContinuousMix` ignored on web; poll fires `onEnding` every ~7 s | L | `TJ MediaEmbed.kt:61,338,353-358` | Gate poll |
| TP-59 | Android audio embed reloads on every `update`; UA `"1"`; weak encoding | L | `TA ui/media/MediaEmbed.kt:88-90`; `WebExtension.kt:68,61` | Guard on url change |
| TP-60 | `window.open` without `noopener` | L | `TJ Main.kt:166` | `noopener,noreferrer` |
| TP-61 | Foreground service start may be refused when backgrounded | L | `TH 326-334` | Retry on resume |
| TP-62 | `allowBackup` restores the terms-accepted flag | L | manifest `:13`; `res/xml/backup_descriptor.xml:3` | Exclude pref |
| TP-63 | Output routing: no failure handling, result ignored | L | `TA io/audio/AudioRouter.kt:35-36`; `AudioExtension.kt:42,24,41` | Check result |
| TP-64 | Channel hour uses device clock; no timezone/time-set observation | L | `TA io/model/ModelChannelAndroid.kt:5`; `TJ ModelChannelJs.kt:5` | Observe broadcasts |
| TP-65 | `#intro` removed before Compose starts; blank page on failure | L | `TJ Main.kt:25-26` | Remove after first frame |
| TP-66 | Web Firebase SDK partial load: degraded state invisible | L | `TJ io/cloud/CloudSource.kt:18-26`; `index.html:107-114` | Surface |
| TP-67 | Manual cache-busting query strings | L | `index.html:118,174` | Content hashes |
| TP-68 | Every cloud item republishes the full list | L | `ModelRepository.kt:115`; `TA FirebaseCloud.kt:46`; `TJ CloudSource.kt:112` | Batch |
| TP-69 | Document logging on main thread in release | L | `TA FirebaseCloud.kt:59,117` | Gate on `BuildConfig.DEBUG` |
| TP-70 | ~850 KB JSON parsed on the main thread on web | L | `TJ ModelLoader.kt:39` | Worker/chunks |
| TP-71 | Constant postMessage poll even when paused | L | `TJ MediaEmbed.kt:318,321-328` | Pause when idle |
| TP-72 | Fade intervals can overlap on rapid skips | L | `TA WebExtension.kt:304-321` | Clear before re-arm |
| TP-73 | French strings incomplete (non-translatable keys intentional), web output routing browser-only | L | `res/values-fr/strings.xml`; `TJ io/audio/AudioRouter.kt:15` | Note only |

## 3. Quiz compose (`QC`)

| ID | Finding | Sev | file:line | Fix |
|---|---|---|---|---|
| QC-1 | `detached` scope has no `SupervisorJob`: one failure kills it, then `record()` never saves a score again **[V]** | H | `QC io/Retain.kt:12-13`; `io/Presenter.kt:111-115,166` | Add `SupervisorJob()`; try/catch in `member()` |
| QC-2 | `Trivia.copy(translated=…)` drops body fields `id`/`indexed`: scores and leaderboard never saved for non-English users **[V]** | H | `io/Presenter.kt:206,169,84`; `io/model/Trivia.kt:21` | Move `id` to constructor or copy it |
| QC-3 | `Response.error` is null for message-less exceptions, so failure is read as success **[V]** | H | `io/Response.kt:7`; `ui/Settings.kt:119,185` | Test `exception != null || throwable != null` |
| QC-4 | Validation failure returns before `isProgressShown = false`; Done icon hidden for good **[V]** | H | `ui/Settings.kt:185-187,178` | try/finally |
| QC-5 | UI-scope coroutines have no try/catch; a throw leaves the spinner stuck | H | `ui/Settings.kt:92-96,117-122,183-193` | try/finally |
| QC-6 | `presenter.member()` runs in the composition body: duplicate auth observers each recomposition while anonymous **[V]** | H | `ui/Home.kt:59`; `io/Presenter.kt:109-116` | `LaunchedEffect`/init with a guard Job |
| QC-7 | Quiz reveal/selection state in plain `remember`; lost when the pager disposes the page; re-reveal overwrites a correct score with false | H | `ui/Quiz.kt:48-49,102`; `io/Presenter.kt:171`; `ui/Home.kt:156-160` | Hold in presenter or `rememberSaveable`; idempotent `record` |
| QC-8 | No timeouts, no error state: hung Firestore call keeps the placeholder, Reveal still clickable | H | `io/Presenter.kt:135,24` | `withTimeout`, Loading/Loaded/Failed |
| QC-9 | Init coroutine swallows a failure and never reaches `quiz()` | H | `io/Presenter.kt:62-73` | Separate catch, always fall through |
| QC-10 | Empty `questions` accepted as success; placeholder forever | H | `io/Presenter.kt:144-147`; `io/model/Trivia.kt:38-39` | Treat empty as failure |
| QC-11 | `generate()` null, or translator null for non-English, leaves "Loading ..." forever | H | `io/Presenter.kt:150-156,204-207` | Set `_trivia` first, localise best-effort |
| QC-12 | Pager fixed 420 dp: long question or 2x font clips options and Reveal | H | `ui/Home.kt:37,152`; `ui/Quiz.kt:56-63` | Flexible height or per-page scroll |
| QC-13 | Unbounded `all()` result composed eagerly; refetches on every tap when only one subject | M | `ui/Settings.kt:111`; `io/Presenter.kt:79` | Lazy list, TTL, cap |
| QC-14 | Null or unvalidated `submit` result shown as success while the presenter ignores it | M | `io/Presenter.kt:190-199`; `ui/Settings.kt:188` | Explicit failure |
| QC-15 | Global exception handler only prints; login and translate launches uncaught | M | `io/Retain.kt:11`; `io/Presenter.kt:99-106,203-209` | Route to error state |
| QC-16 | `NSLog(diagnostic)` with untrusted text as the format string | M | `iosMain/.../di/Console.ios.kt:15` | `NSLog("%@", …)` |
| QC-17 | `shuffled[i]` indexed with `questions.size` bound: `IndexOutOfBounds` after `onAppend` | M | `io/Presenter.kt:122-123,138` | Bound by `shuffled.size` |
| QC-18 | `Difficulty.entries[level]` crashes on out-of-range persisted level | M | `ui/Profile.kt:61`; `io/model/Board.kt:13` | `getOrElse`, `coerceIn` |
| QC-19 | Generate path plays a quiz while `id` is null; answers silently dropped | M | `io/Presenter.kt:153-156,169`; `io/model/User.kt:26` | Set `id` before `first()` |
| QC-20 | One failure in record pipeline skips the user upload; optimistic `onUpdated` | M | `io/Presenter.kt:172-178` | Separate try blocks |
| QC-21 | Activity `Context` captured in a long-lived retained coroutine | M | `io/Presenter.kt:111-113` | `applicationContext` |
| QC-22 | No guard against concurrent `quiz()`/`submit()`: last writer wins | M | `io/Presenter.kt:59-70,190-197` | Single Job or Mutex |
| QC-23 | `submit` runs on a UI scope cancelled on page disposal; `_subject` set before `quiz()` | M | `io/Presenter.kt:191-193`; `ui/Settings.kt:117` | Run on presenter scope |
| QC-24 | Question cursor `i` never reset; Next skips or goes dead; exhausted quiz re-records | M | `io/Presenter.kt:56,91-96` | Reset in `first()`; end state |
| QC-25 | `first()` defaults `level = 0`: translation completion resets difficulty mid-question | M | `io/Presenter.kt:91-93,147,207`; `ui/Profile.kt:62` | Preserve level |
| QC-26 | Record pipeline mutates shared collections off-main while UI reads | M | `io/Presenter.kt:170-171`; `ui/Quiz.kt:50`; `ui/Settings.kt:215` | Immutable updates |
| QC-27 | Rapid Login taps start duplicate auth flows | M | `ui/Profile.kt:94-95`; `ui/Home.kt:103`; `io/Presenter.kt:99` | In-flight flag |
| QC-28 | Login failure dialog state lost if Profile page is disposed first | M | `ui/Home.kt:89-90,103-106` | Hoist to `Home` |
| QC-29 | Share and embed URLs interpolate unencoded subject text | M | `ui/Settings.kt:225`; `ui/Embedded.kt:51` | Percent-encode |
| QC-30 | Subject field has no trim, empty check, length cap | M | `ui/Settings.kt:132-146,184` | Validate client-side |
| QC-31 | JS clipboard path: no try/catch, `ClipboardItem` may be undefined | M | `ui/popup/PopupClipboard.kt:29`; `jsMain/.../Sharing.js.kt:14` | Feature-detect |
| QC-32 | `backend.initialize` outside any try: init failure crashes startup | M | `ai/Resources.kt:23,25` | Move inside try |
| QC-33 | iOS `share` builds the controller and never presents it | M | `iosMain/.../di/Sharing.ios.kt:15-16` | Present |
| QC-34 | Messenger intent fallback always fires; subject injected into the intent URL | M | `jsMain/.../Sharing.js.kt:44,55-57` | Encode, cancel timer |
| QC-35 | Blank or partial translated strings applied verbatim | L | `ai/Resources.kt:27-28` | Merge with defaults |
| QC-36 | Duplicate option text collides on `Pair` equality | L | `ui/Quiz.kt:68,86` | Select by index |
| QC-37 | `catch (Throwable)` swallows `CancellationException` | L | `io/Presenter.kt:71,178,216`; `ai/Resources.kt:36,43` | Rethrow |
| QC-38 | `Strings.en` silently empty on failure | L | `ai/Strings.kt:83-85` | Log |
| QC-39 | Leaderboard prints "null" for nameless player; mutates other users' boards in composition | L | `ui/Settings.kt:215` | `?: txAnonymous`, read-only lookup |
| QC-40 | Android `startActivity` unguarded | L | `androidMain/.../di/Sharing.android.kt:27,18` | try/catch |
| QC-41 | Settings taps trigger unthrottled leaderboard fetches; direction flips mid-animation | L | `ui/Home.kt:134-136,122-126` | Debounce, `targetPage` |
| QC-42 | `onUnused()` no-op; init coroutines never cancelled | L | `io/Retain.kt:32-34`; `io/Presenter.kt:59` | Cancel |
| QC-43 | Anonymous progress is memory-only | L | `io/Presenter.kt:176-177` | Persist locally |
| QC-44 | Settings keeps a local copy of subject: stale after init validation | L | `ui/Settings.kt:75` | Key or hoist |
| QC-45 | Reveal with no selection records a wrong answer | L | `ui/Quiz.kt:102` | Require selection |
| QC-46 | Fixed-width toolbar text with no `maxLines`; `SubjectChip` fixed 56 dp | L | `ui/component/Toolbar.kt:78-86,100-106`; `ui/Settings.kt:278` | Ellipsis, `heightIn` |
| QC-47 | iOS entry hosts the preview backend (unconfirmed it ships) | L | `iosMain/.../ui/Lightweight.kt:5-6`; `ui/Home.kt:170` | Verify |
| QC-48 | Messenger iOS path stacks unconditional timers | L | `Sharing.js.kt:61-63` | Chain on failure |
| QC-49 | `FBAV/` matches all Facebook in-app browsers; `share` no-op without `navigator.share` | L | `Sharing.js.kt:19,28-30` | Fallback to copy |
| QC-50 | Language captured once per process; empty code treated as non-English | L | `androidMain/.../Language.android.kt:6`; `iosMain/.../Language.ios.kt:9`; `jsMain/.../Language.js.kt:7` | Read per use |
| QC-51 | Auth error match relies on an English Firestore string | L | `io/Presenter.kt:101` | Match on codes |
| QC-52 | Gold backdrop allocates a `Path` and 20 closures per frame, runs forever | M | `ui/component/GoldBackdrop.kt:76,113,101-105` | Reuse, pause off-screen |
| QC-53 | Per-recomposition `console.log` | L | `ui/Home.kt:62` | Remove |

## 4. Quiz shared, Android host, iOS (`QS`)

| ID | Finding | Sev | file:line | Fix |
|---|---|---|---|---|
| QS-1 | Rules require user doc id == `auth.uid` but client creates with `collection.add(user)` (random id) and updates by stored id **[V rule]** | H | `QS io/cloud/CloudMember.kt:113,129-131`; `quiz/shared/firestore.rules:24-34` | `document(uid).set(user)` |
| QS-2 | Web login keeps the old anonymous uid; rules compare `resource.data.uid == auth.uid` | H | `jsMain/.../Auth.js.kt:23,30`; `firestore.rules:32` | Use `credential.user.uid` or `linkWithPopup` |
| QS-3 | Android builds `User` from the credential, not the Firebase uid | M | `androidMain/.../Auth.android.kt:40,45-50` | Return Firebase uid |
| QS-4 | Unguarded `signInAnonymously` and Firestore calls throw to callers | M | `QS io/cloud/CloudInterrogate.kt:24-25,30,69-71`; `CloudLocalize.kt:15,18`; `CloudMember.kt:48-56` | `runCatching`, timeout |
| QS-5 | One malformed document fails the whole call | M | `CloudInterrogate.kt:30`; `CloudMember.kt:57,97` | Per-doc `runCatching` |
| QS-6 | Read-modify-write on missing fields throws; score lost | M | `CloudInterrogate.kt:45,119-120` | Nullable get |
| QS-7 | Translation list shorter than questions: `zip` silently deletes questions | M | `CloudInterrogate.kt:98`; `io/model/Trivia.kt:24-26` | Check sizes |
| QS-8 | Fenced or prose AI JSON throws; no `ignoreUnknownKeys` | M | `ai/Json.kt:5`; `ai/Subjects.kt:28`; `ai/Texts.kt:17` | Extract brackets, lenient Json |
| QS-9 | Generated content not validated (count, 4 options) before persisting to the shared bank | M | `ai/Subjects.kt:47,49` | Validate before `insert` |
| QS-10 | Client deletes a shared translation doc on version mismatch; mixed versions fight | M | `CloudLocalize.kt:22-25`; `firestore.rules:48` | Versioned doc id |
| QS-11 | Rules let any signed-in (anonymous) user overwrite shared quizzes and strings | M | `firestore.rules:40,48` | Cloud Function or shape checks |
| QS-12 | `observe` stops permanently on the first error; mutates caller `User` | M | `CloudMember.kt:36-44,38` | try inside `collect`, `copy` |
| QS-13 | `GoogleIdTokenParsingException` and Firebase auth errors escape `sign()` | M | `Auth.android.kt:35-56,60-65` | Catch `Exception` |
| QS-14 | Swift `fatalError` in sign-in path | M | `ios/App/GoogleAuth.swift:26-30` | Throw; pick foreground scene |
| QS-15 | `isTranslating` global flag sticks `true` (no `finally`) | M | `io/model/Trivia.kt:16,30,25` | try/finally |
| QS-16 | Lost updates on whole-array read-modify-write; each answer rewrites ~100 questions | M | `CloudInterrogate.kt:45-47,119-127,55-57` | Transactions, `increment` |
| QS-17 | Duplicate append/localise work (`100` hard-coded vs `TOTAL`) | M | `CloudInterrogate.kt:80-82,102-104`; `ai/Subjects.kt:75` | In-flight guard |
| QS-18 | `App()` rebuilds `Initializer`, `IntelligenceShared`, auth read every recomposition | M | `QS ui/App.kt:14-21` | `remember` |
| QS-19 | No saved state on Android recreate | M | `quiz/android/.../MainActivity.kt:15-22`; manifest `:17-19` | `rememberSaveable` |
| QS-20 | Missing `Config.xcconfig` leaves literal `$(GEMINI_API_KEY)` read as a valid key | M | `ios/App/Info.plist:11`; `polyglot/.../Gemini.kt:12` | Treat `$(` as blank |
| QS-21 | Missing `GoogleService-Info.plist` crashes at launch on a clean checkout | M | `ios/App/App.swift:27`; `.gitignore:22` | Example file, pre-build check |
| QS-22 | Missing `env.js`/`assets/env` silently disables AI | M | `polyglot/.../Gemini.kt:12-16`; `ai/Subjects.kt:18,38,60,66` | Fail release build |
| QS-23 | Web shell: infinite spinner if `shared.js` fails; no `onerror` | M | `shared/src/webMain/resources/index.html:179,184`; `styles.css:22` | Error and timeout |
| QS-24 | Raw AI text used as subject, untrimmed | L | `ai/Subjects.kt:64-65` | Trim, cap |
| QS-25 | `/quiz/**` rewrites have no fallback | L | `quiz/shared/firebase.json:57-68` | Monitor/prerender |
| QS-26 | `catch (Throwable)`/`Exception` eat cancellation | L | `ai/Subjects.kt:30,51,67`; `ai/Texts.kt:25`; `CloudMember.kt:42,24`; `Trivia.kt:47`; `Ask.kt:26`; `CloudInterrogate.kt:109,124` | Rethrow |
| QS-27 | User cancel of Google sheet surfaces as a generic error | L | `GoogleAuth.swift:33`; `Auth.ios.kt:17`; `CloudMember.kt:75` | Map `canceled` |
| QS-28 | Possible double `resume` in JS login | L | `Auth.js.kt:26-34` | `isActive` guard |
| QS-29 | Wrong tag in `submit` log; swallowed score-write error then writes anyway | L | `ai/Subjects.kt:68`; `CloudInterrogate.kt:124-127` | Fix tag, return early |
| QS-30 | `questions.last()` on empty throws | L | `io/model/Trivia.kt:25` | `lastOrNull` |
| QS-31 | Check-then-write race in localize cache | L | `CloudLocalize.kt:41-45` | `set(merge)` |
| QS-32 | Silent account chooser at startup; iOS auth flow emits once; Firebase init on every `onCreate` | L | `Auth.android.kt:60-65`; `Auth.ios.kt:37-41`; `MainActivity.kt:18` | Silent sign-in, `authStateChanged`, `Application` |
| QS-33 | URL subject filter misses bidi/zero-width characters; no prompt-side cap | L | `webMain/.../main.kt:43,19`; `ai/Subjects.kt:39` | Filter Cf/Zs, NFKC, cap |
| QS-34 | Exact-case subject match creates duplicate banks | L | `CloudInterrogate.kt:34-36` | Normalised key |
| QS-35 | Release iOS builds the Debug XCFramework; no Crashlytics dSYM upload | L | `project.pbxproj:412,395-432` | Drop line; add script |
| QS-36 | Unused `secrets` in quiz is unguarded and has a wrong header comment | L | `Secrets.android.kt:7-10`; `Secrets.js.kt:13`; `webpack.config.d/env.js:7` | Delete or guard |
| QS-37 | Manifest: backup on, light-only theme, R8 off | L | `AndroidManifest.xml:11,16`; `quiz/android/build.gradle.kts:34` | Rules, DayNight, R8 |
| QS-38 | `FirebaseApp.initializeApp` unguarded; missing favicon; stale Wasm claims | L | `webMain/.../main.kt:37`; `index.html:20,33,89,156`; `build.gradle.kts:56` | Guard, add file, fix text |
| QS-39 | UA sniff "bot" misclassifies embeds; CSP report-only; Karma Safari-only; heavy launcher vector | L | `webMain/.../io/Window.kt:20`; `firebase.json:21,23,24`; `build.gradle.kts:60`; `ic_launcher_background.xml` | Feature-detect, enforce, headless Chrome |
| QS-40 | `players()` needs a Firestore index per quiz field; prompt grows with exclusion list | L | `CloudMember.kt:53-56`; `ai/Subjects.kt:19-20` | Pre-create index, cap |

## 5. Robbins, design, polyglot (`RD`)

| ID | Finding | Sev | file:line | Fix |
|---|---|---|---|---|
| RD-1 | Unvalidated Gemini output is persisted to the shared cache (keys, blanks, placeholders) | H | `PG .../ai/PolyglotTranslator.kt:43`; `PolyglotManager.kt:51-53` | Validate keys and placeholders before upload |
| RD-2 | Forest heartbeat redraws a full-window bitmap every frame forever | H | `RB ui/Forest.kt:66-72,60` **[V line 69]** | Stop after generation |
| RD-3 | Forest branch count scales with window area, retained, drawn synchronously [rt] | H | `Forest.kt:236,154-171,169,91-98,240-242` | Cap depth/count; off-thread |
| RD-4 | `retrieve` returns null for miss, error and mismatch → paid re-translate and overwrite of a good doc | M | `PolyglotCache.kt:58-60`; `PolyglotManager.kt:47` | Sealed result |
| RD-5 | Version mismatch deletes the shared doc from the client | M | `PolyglotCache.kt:50-53` | Versioned doc id |
| RD-6 | No timeout on the Gemini call | M | `PolyglotTranslator.kt:37` | `withTimeout` |
| RD-7 | No negative caching or backoff; every launch retries | M | `PolyglotManager.kt:55-57,30-33` | Remember failures |
| RD-8 | `robbins.js` and resources lack Cache-Control; version skew | M | `robbins/firebase.json:34-45`; `index.html:19,72` | `no-cache` / hashed names |
| RD-9 | Spinner spins forever if the bundle fails | M | `robbins/.../index.html:67-72`; `jerome/index.html:90-95`; `terrence/index.html:85-90` | `onerror`, timeout |
| RD-10 | Image and font resources have no error fallback (`MissingResourceException`) | M | `JeromeTitle.kt:84`; `Terrence.kt:96,98`; `JeromeFonts.kt:19-26` | Safe loader |
| RD-11 | `catch (Throwable)` around suspend calls swallows cancellation | M | `PolyglotTranslator.kt:44-46`; `PolyglotCache.kt:30,52,58-61,75-77` | Rethrow |
| RD-12 | `FirebaseApp.initializeApp` unguarded before `ComposeViewport` | M | `robbins/.../webMain/.../main.kt:32,34` | try/catch |
| RD-13 | `PolyglotManager` scope never cancelled | M | `PolyglotManager.kt:22` | `close()` |
| RD-14 | No single-flight on `loadTranslations`; stale language can overwrite newer | M | `PolyglotManager.kt:37,31,43,51` | Mutex, language check |
| RD-15 | Section scroll targets from `positionInRoot()` may include scroll offset [rt] | M | `Jerome.kt:45-46,75-77,80-82,86-88` | Parent-relative offsets |
| RD-16 | `Forest` bitmap 0/huge/Infinity; a new full-size bitmap per distinct size; density not a key | M | `Forest.kt:43-53,46-50,64` | Pixel guard, clamp, debounce |
| RD-17 | `JeromeNav` fixed 65 dp height and dp-only breakpoint break at 2x font | M | `JeromeNav.kt:46,51,93-120`; `Jerome.kt:71` | `heightIn(min)` |
| RD-18 | Terrence header fixed 100 dp with multi-line 24 sp text | M | `Terrence.kt:135-153` | `heightIn(min)` |
| RD-19 | 8 dots × 48 dp exceed card width on phones | M | `Terrence.kt:247-259,81-92` | FlowRow or "n / 8" |
| RD-20 | `Main` not scrollable; weights collapse in landscape or large font | M | `Main.kt:27-29,31,73` | `verticalScroll` |
| RD-21 | Marquee loop jumps (uses `maxValue/2`), stalls when viewport is wider than content | M | `JeromeHero.kt:259,266-269` | Use content half width |
| RD-22 | `MotionSpring` spatial specs overshoot below zero; generic `<T>` | M | `DS motion/MotionSpring.kt:15-22` | Typed clamped variants |
| RD-23 | JS `isReducedMotion` calls `matchMedia`/`addEventListener` unguarded | M | `DS .../js/MotionReduced.kt:14,18` | try/catch, `addListener` |
| RD-24 | Locale fixed at first access; platforms disagree | M | `Language.android.kt:6,9`; `Language.js.kt:6`; `PolyglotManager.kt:28`; `Language.ios.kt:8-9` | Getter and observation |
| RD-25 | Hero pulse recomposes the hero subtree each frame | M | `JeromeHero.kt:66-71,83,100` | Read in draw phase |
| RD-26 | Forest composed behind every screen, hidden but animating | M | `Theme.kt:41-42`; `Jerome.kt:61` | Compose on Main only |
| RD-27 | Large slideshow images decoded on demand | M | `Terrence.kt:221-231` | Resized variants |
| RD-28 | Forest foliage retained for effect lifetime | M | `Forest.kt:90,169` | Draw-and-discard |
| RD-29 | Firebase init failure swallowed on web; later calls fail one by one | L | `PolyglotFirebase.js.kt:24-26` | `initialized` flag |
| RD-30 | Whole table in one prompt; strict decode drops everything on one non-string | L | `PolyglotTranslator.kt:33,41,43,17` | Chunk, lenient decode |
| RD-31 | Moving model alias; missing key only logged | L | `Gemini.kt:8`; `PolyglotTranslator.kt:24-26` | Pin; surface flag |
| RD-32 | CSP report-only | L | `robbins/firebase.json:23` | Enforce |
| RD-33 | `history.pushState` / `openUri` can throw | L | `main.kt:48-50`; `Terrence.kt:198-200` | try/catch |
| RD-34 | Secrets loader and `Gemini.flash` cache failure as null forever; `ensureAuth` swallows | L | `Secrets.android.kt:10,13-15`; `Gemini.kt:12-17`; `PolyglotCache.kt:30-32` | Log, resettable |
| RD-35 | Check-then-act anonymous sign-in; singletons capture state once | L | `PolyglotCache.kt:27-29`; `PolyglotTranslator.kt:12`; `Gemini.kt:10` | Mutex, inject |
| RD-36 | `App(initialScreen)` navigation not saveable; web history grows on every Back | L | `App.kt:21,31-32`; `main.kt:48-50` | `rememberSaveable`, `history.back()` |
| RD-37 | Phone mockup 220×448 and `MetaRow` 100 dp clip at 2x font; 200 sp glyph inflates cards | L | `JeromeDevice.kt:101-102,120,124-177`; `JeromeAbout.kt:91-92`; `JeromeSkills.kt:92-97` | Scale or `drawBehind` |
| RD-38 | Possible busy loop when `maxValue == 1` [rt] | L | `JeromeHero.kt:265-270` | `yield`/`continue` |
| RD-39 | Window class: NaN/Infinity map to largest; `hasTwoPanes` ignores height; no hysteresis | L | `DS window/WindowClass.kt:22,25,28-39`; `WindowProvider.kt:26` | Policy, height check |
| RD-40 | `ThemeBrand` inputs unvalidated; `ThemeGap.Target` 48 dp vs hard-coded smaller targets; copy not localised | L | `ThemeColor.kt:11-22,42-43,108-114`; `JeromeNav.kt:64-66`; `JeromeAbout.kt:53-55`; `JeromeContact.kt:37,43,45` | Validate, `minimumInteractiveComponentSize` |
| RD-41 | Android/iOS reduced-motion read once, not reactive; `MotionSpring` defaults `reduced=false` | L | `DS .../android/MotionReduced.kt:11-13`; `.../ios/MotionReduced.kt:8`; `MotionSpring.kt:15-27` | Observe; required param |
| RD-42 | Region/script dropped from language code; `PolyglotManager` ctor reads `window` in Node | L | `Language.android.kt:6`; `Language.js.kt:6`; `PolyglotManager.kt:38,28`; `polyglot/build.gradle.kts:25-28` | BCP-47, guard |
| RD-43 | No `wasmJs` target for `design`/`polyglot`; no `BackHandler` in Robbins | L | `design/build.gradle.kts:19-26`; `polyglot/build.gradle.kts:25-28`; `robbins/.../App.kt:31-32` | Add or confirm |
| RD-44 | Unknown paths show Main without correcting the URL; spinner `align-content` on old browsers; French page with English fallback; `LocalThemeExtra` defaults to light | L | `main.kt:60-64,48`; `shell.css:13-16`; `jerome/index.html:2,89,90`; `ThemeLocal.kt:6` | `replaceState`, flex, localise |
| RD-45 | Reduced-motion forest shows nothing for seconds; infinite transition kept alive; marquee runs off-screen; spinner element never removed | L | `Forest.kt:100,103`; `JeromeHero.kt:65-71,263-271`; `shell.css:19-23` | Skip delays, conditional transition |
| RD-46 | `FontFamily` and spring specs rebuilt per call; `println` logging; `.firebase` cache tracked | L | `JeromeFonts.kt:19-21`; `MotionSpring.kt:15-28`; `PolyglotManager.kt:29-56`; `robbins/.gitignore` | `remember`, constants, ignore |

## 6. Miksing, learning, functions (`MF`)

| ID | Finding | Sev | file:line | Fix |
|---|---|---|---|---|
| MF-1 | Stored XSS: quiz data in JSON-LD via `JSON.stringify` with no `<` escaping **[V]** | H | `FN index.js:263,265,539,542` | `.replace(/</g,'\\u003c')`; validate names on write |
| MF-2 | `extractAudioUrl` has no App Check, no auth check, no rate limit, runs a heavy subprocess **[V]** | H | `FN index.js:12` | `enforceAppCheck`, require auth, quota |
| MF-3 | WAV chunk loop never advances for chunk size `-8` (signed read) → infinite loop on import and separation **[V]** | H | `MK app/MainViewModel.kt:415-423`; `MK dsp/LocalDspSeparator.kt:66-70,98-108` | Unsigned Long, bounds, iteration cap |
| MF-4 | Remote separator sends the bearer key to a server-supplied `downloadUrl` (latent: class not wired in) | H | `MK remote/RemoteApiSeparator.kt:124-127` | Same-origin and https only |
| MF-5 | `renderQuiz` reads the whole `quizzes` collection per request | H | `FN index.js:69,70` | Query by slug, cache with TTL |
| MF-6 | TLS verification disabled on the yt-dlp request **[V]** | M | `FN index.js:22` | Remove flag |
| MF-7 | No timeout or classification on yt-dlp; all failures are `internal`; success can contain `url: undefined`; `acodec` as MIME | M | `FN index.js:20,32-34,28-31` | Timeout, error classes, validate |
| MF-8 | `extractAudioUrl` has no `maxInstances`, `concurrency`, memory or timeout options; no caching | M | `FN index.js:12,20` | Set options, cache |
| MF-9 | Unpinned yt-dlp binary, no engines field | M | `FN package.json:17`; `index.js:5` | Pin, `engines.node` |
| MF-10 | `renderQuiz` 500s for all pages on a non-string `name` or missing `name` (`slugify`, `toLowerCase`) | M | `FN index.js:90,356,481,511` | Guard types |
| MF-11 | Non-Latin names slugify to empty: broken canonical, colliding route, bad sitemap | M | `FN index.js:90,128,613` | Fall back to doc id |
| MF-12 | Seeder: Gemini `fetch` has no timeout, no retry, exits 0 on failures; AI items not validated | M | `FN scripts/seed-popular.js:63,69-72,214-216,93,118` | Timeout, retry, exit code, validate |
| MF-13 | Remote separator: no timeout; 200 non-JSON treated as audio; unbounded memory; OOM is an `Error` | M | `MK remote/RemoteApiSeparator.kt:78,133-134,132` | `HttpTimeout`, WAV header check, stream |
| MF-14 | `catch (Throwable)` converts cancellation to Failure | M | `MK RemoteApiSeparator.kt:40,68`; `MK dsp/LocalDspSeparator.kt:33,57` | Rethrow |
| MF-15 | Streamed WAV with data size ≥ 0x80000000 gives negative size: unprocessed copy returned as "success" | M | `MK dsp/LocalDspSeparator.kt:133-137` | Unsigned, fail if `<= 0` |
| MF-16 | OOM on large WAV not caught; process crash | M | `MK app/MainViewModel.kt:163,230`; `LocalDspSeparator.kt:136,113` | Size check, stream |
| MF-17 | `MediaPlayer` calls throw in error state; no `setOnErrorListener`; `prepare()` on Main | M | `MK app/MainViewModel.kt:318,307,333,275-278,277` | try/catch, `prepareAsync`, release on failure |
| MF-18 | Separation job not tracked or cancellable; no re-entrancy guard | M | `MainViewModel.kt:145-146,156` | Keep Job |
| MF-19 | Source can be switched mid-separation; stems attributed to the new input | M | `MainScreen.kt:226,257`; `MainViewModel.kt:220-228` | Disable or tag by input |
| MF-20 | Concurrent imports share one temp filename | M | `MainViewModel.kt:111,135-139` | Mutex, unique names |
| MF-21 | No audio focus; playback continues over calls and in background | M | `MainViewModel.kt:275`; `MainActivity.kt:13-31` | AudioAttributes, focus, `onStop` |
| MF-22 | Challenge engine runs solutions on the main thread with no timeout | M | `LN ui/ChallengeDetailScreen.kt:149`; `BanditChallengeScreen.kt:153` | `withTimeout` on Default |
| MF-23 | Missing Ktor engine dependency; `HttpClient()` would fail when wired | L | `miksing/build.gradle.kts:56` | Add okhttp engine |
| MF-24 | Error body shown unbounded; download error leaks signed URL and drops status; format hard-coded; no retry/429 | L | `RemoteApiSeparator.kt:107,130,37,106` | Truncate, status, parse header |
| MF-25 | Sitemap unbounded; Gemini truncation undetected | L | `FN index.js:595`; `seed-popular.js:75-80` | Paginate, `finishReason` |
| MF-26 | `decodeURIComponent` URIError returns 500; `questions` assumed array | L | `FN index.js:67,149-150` | try/catch, `Array.isArray` |
| MF-27 | Seeder: backfill update outside try; `--limit` negative; unknown `--category` silent; `--force` resets stats; key passed on CLI and in URL; prod project default | L | `seed-popular.js:168,39,137,206,40,54,19` | Validate, header key, require `--project` |
| MF-28 | Playback: `stopPlayback` may skip `release()`; seek storm; error never cleared; `!!` after null check | L | `MainViewModel.kt:357-360,357,98,191,218`; `MainScreen.kt:498,127` | try/finally, seek on finish |
| MF-29 | `openInputStream` null ignored; negative chunk size gives confusing error; odd chunks not padded; MIME vs support | L | `MainViewModel.kt:112,415-423`; `LocalDspSeparator.kt:70,108,123`; `MainScreen.kt:88` | Explicit errors, pad |
| MF-30 | Demo file read while being generated; process-death state loss; no lifecycle-aware collect | L | `MainViewModel.kt:79-80,52`; `AudioGenerator.kt:58`; `MainScreen.kt:46` | Temp+rename, `SavedStateHandle` |
| MF-31 | Temp files never deleted; full-screen recomposition per progress tick; forever `while(true)` poll; DSP loop uncancellable | L | `MainViewModel.kt:372-375,331`; `MainScreen.kt:46`; `LocalDspSeparator.kt:143-162` | Cleanup, `isActive` |
| MF-32 | Time format with negative duration; default locale digits | L | `MainViewModel.kt:466-470,317` | `coerceAtLeast(0)`, `Locale.ROOT` |
| MF-33 | `apiUrl` scheme unchecked with key; unconditional INTERNET permission | L | `RemoteApiSeparator.kt:80`; `miksing/src/main/AndroidManifest.xml:4` | Require https |
| MF-34 | Learning: silent no-op when registry key missing; null error message shows "Failed"; Bandit `isSuccess` always false; mock solutions return fixed answers; unknown nav key crashes; results state not saveable | L | `BanditChallengeScreen.kt:150`; `ChallengeDetailScreen.kt:148,50`; `ChallengeEngine.kt:46,33`; `SampleSolutions.kt:6,24`; `learning/.../MainActivity.kt:78` | Surface errors, fallback |
| MF-35 | Learning: `Class.forName` strings break under R8; `LinkageError` bypasses the engine catch | L | `SampleSolutions.kt:31`; `learning/build.gradle.kts:25-27`; `ChallengeEngine.kt:51` | Keep rules, `Throwable` |
| MF-36 | Long/RTL file names unbounded in Miksing UI | L | `MainScreen.kt:305-309` | Ellipsis |
| MF-37 | `escapeHtml` skips `catIcon`; unguarded `GEMINI` handling noted | L | `FN index.js:367` | Escape |
| MF-38 | Disk full or evicted cache leaves partial stems | L | `MainViewModel.kt:191` | Temp+rename |
| MF-39 | Progress emissions launched per chunk, may arrive out of order | L | `RemoteApiSeparator.kt:88-90` | Conflate |
| MF-40 | Anonymous callers: `videoId` regex is strict (no injection path found) | n/a | `FN index.js:14` | none |

## 7. Coverage

**Read in full by the six auditors** (non-test, non-build): `quiz/compose` (56 files incl. androidMain/iosMain/jsMain), `quiz/shared` (all source sets, build and Firebase config, rules, web shell), `quiz/android`, `ios/` (Swift, plist, xcconfig templates, targeted pbxproj sections; secret values masked), `tremenz/shared` commonMain, androidMain, jsMain (HTML/CSS/manifest shell), `tremenz/android` (host, manifest), `robbins` (Kotlin, HTML shells, hosting config), `design`, `polyglot`, `miksing` (including the uncommitted `RemoteApiSeparator.kt` and `RemoteResponse.kt`), `learning`, `functions` (`index.js`, `package.json`, `scripts/seed-popular.js`).

**Not read, with reasons:**
- Tests and build output (out of scope); `functions/node_modules`, `functions/venv`, `package-lock.json` (third-party/generated).
- `robbins/.agents/skills/**` and `skills-lock.json` (tooling, not app source).
- Binary resources (images, fonts, audio, video) and `colors.xml`/launcher drawables (checked by size or name only).
- Static pages not scripted: `about`/`privacy` HTML (grepped for scripts only), `sitemap.xml`, `quiz/*.html`, `fr/`, `coding/`, `privacy.html`, `404.html`, `llms.txt` under Quiz `webMain`.
- JSON data assets (`mixes.json`, `miksing-export.json`, `music_videos.json`, `categories.json`, `popular-topics.json`): parsed as valid JSON, not audited line by line.
- Real secret files (`env.js`, `assets/env`, `Config.xcconfig`, `GoogleService-Info.plist`): presence confirmed with values masked.
- `quiz/shared` Compose UI was audited under `quiz/compose`; layout in `quiz/shared` is only `App.kt`.

**Not verifiable without running:** rows marked [rt]; Compose/browser throttling behaviour; whether any caller catches the throws listed under C1/C2 where the caller lives in another module; iOS build (no compile break found by reading); real Firestore rule behaviour against the client (verified by reading rules and client code only).

**Checks that found nothing** (per auditor): negative/NaN padding math in `AreaTabs.kt` and Quiz `Scale.kt`/`Profile.kt` guards; the earlier spring-overshoot padding bug is already clamped at `App.kt`; Tremenz carousel modulo, photo grid math, year helper; no `!!` or unchecked casts in Tremenz common or Robbins/design/polyglot; Android bridge callbacks are all marshalled to the UI thread; `CastProvider` lookup guarded; `ReceiverMain` exported=false in manifest; yt-dlp argument injection (strict `videoId` regex); no secrets in `functions/index.js`; Swift compile break (none found by reading).

**Process notes:** findings are the auditors' quoted evidence, not all re-run by me; I re-read the rows marked [V] (detached scope, `Trivia.copy`/`id`, `Response.error`, `member()` in composition, Settings spinner path, Firestore user rules, `extractAudioUrl` guards and TLS flag, Forest heartbeat, `ModelRepository` public lists, JSON-LD escaping, WAV chunk loop).

## 8. Remediation plan (2026-10-26, godlike, no commit)

Strategy: six implementers with disjoint file ownership, edit-only (no Gradle inside agents, to avoid lock contention); the lead then compiles and tests module by module and feeds errors back. Policy: implement every High and Medium, plus every Low that is a cheap local fix. Defer, with a written reason, anything that needs a product or infrastructure decision (Firestore rules redesign, Cloud Function proxying, service worker, wasm targets, release signing, new dependencies). Never commit, never touch secrets.

| Wave | Owner scope | Files owned |
|---|---|---|
| A | Tremenz common + data layer | `tremenz/shared/src/commonMain/**`, `androidMain/.../io/cloud,model`, `jsMain/.../io/cloud,model` |
| B | Tremenz platforms and host | `tremenz/android/**`, `androidMain/.../ui,io/audio,notify,receiver,player`, manifest and res, `jsMain/.../ui`, `Main.kt`, jsMain resources |
| C | Quiz compose | `quiz/compose/src/**` |
| D | Quiz shared, host, iOS | `quiz/shared/**` (incl. `firebase.json`, `firestore.rules`), `quiz/android/**`, `ios/**` |
| E | Robbins, design, polyglot | `robbins/**`, `design/**`, `polyglot/**` |
| F | Miksing, learning, functions | `miksing/**`, `learning/**`, `functions/**` |

Then: lead compiles (`compileKotlinJs`, `compileAndroidMain`, unit tests per module), fixes errors, appends a results section here listing fixed, deferred and failed rows.

## 9. Remediation results (2026-10-26, uncommitted)

Verification run by the lead: JS and Android compile for design, polyglot, quiz compose, quiz shared, robbins, tremenz shared, tremenz android (debug and release), miksing, learning; iOS simulator compile for quiz compose; unit tests for design, polyglot, quiz compose and shared, tremenz shared, learning, miksing and quiz JS node tests; `node --check` on `functions/`; web dev bundles synced. Two fixes were needed after the agents finished: `Dp.isFinite` in `design/.../WindowClass.kt`, a non-exhaustive `when` in the Tremenz `MainActivity`, a missing `popoverPresentationController` import in Quiz iOS sharing, and the Miksing remote tests moved from `runTest` (virtual time fired the new wall-clock timeouts) to `runBlocking`. A null Cast URL guard was added in `MainActivity.onChromecast`.

Not run: any iOS Xcode build, any on-device or in-browser behaviour, `./gradlew :design:allTests` (its `checkComposeUiTestConfigurationForJs` task failed on the JS UI-test configuration, unrelated to these edits, not investigated), Firebase deploys, the seeder.

### Deferred or partial (needs a decision, a runtime check, or a new dependency)
- Firestore rules and Cloud Function redesign for shared writes (QS-11), sitemap pagination (MF-25), yt-dlp pinning and `engines` (MF-9), `ktor-client-okhttp` catalog entry (MF-23), R8 and keep rules (MF-35).
- Service worker and offline banner (TP-39), content-hashed filenames (TP-67, RD-8 hashing), backup and consent policy (TP-62), Play Integrity for release App Check (TP-14), `androidx.webkit` bridge origin limit (TP-57), WebView UA (TP-59), resized images (TP-37, RD-27), enforced CSP (RD-32, QS-39), wasmJs targets (RD-43), pinned Gemini model (RD-31).
- Quiz: activity context in presenter (QC-21), merge-with-defaults for translated strings (QC-35), persisting anonymous progress (QC-43), iOS entry point intent (QC-47), live locale observation (QC-50 partial).
- Tremenz common: player reuse across rotation with `movableContentOf` (TC-9), stop control while preparing (TC-14), covered-carousel pause (TC-34), measured-text beam (TC-35), one-frame flash (TC-37), notification state from player observer (TC-42), cap on caches (TC-45).

### Manual follow-ups
- `git rm --cached robbins/.firebase/hosting.*.cache`, then keep `.firebase/` ignored.
- The real `quiz/shared/webpack.config.d/env.js` header comment still says `env.example.js` (not read, it holds secrets).
- Add Android strings for new LabelKeys (optional, defaults exist): ACTION_RETRY, CHANNEL_OTHER, MEDIA_COLLAPSE, MEDIA_DETAILS, MEDIA_EXPAND, PHOTO_LOGO, PLAYER_PAUSE, PLAYER_PLAY, PLAYER_UNAVAILABLE, STATUS_EMPTY, STATUS_FAILED (`LabelKey.VERSION` is now 5).
- `extractAudioUrl` now requires Firebase Auth and App Check: no client calls it today. The seeder needs `--project=<id>` and `GEMINI_API_KEY` in the environment.
- Miksing's INTERNET permission was removed until `RemoteApiSeparator` is wired in.

### Follow-up pass (2026-10-26, uncommitted)

**Browser check** (built-in browser, Quiz :8080 and Tremenz :8081, 375 and 1280 wide): Quiz toolbar reaches Quiz, Settings and Profile on phone; at 1280 one pane at a time under the toolbar. Tremenz phone: crimson top bar, white icons, bottom bar. Tremenz 1280x800: the player fills the window; Mixes, Edits and Chans reveal over it, a second click on the same tab collapses it, starting a mix collapses it, playback continues underneath; the grid shows 3 columns. Failure states were forced by blocking Firestore, Storage and the bundled JSON in the page: Tremenz shows the failed notice and Retry, and one Retry restores Mixes, Edits and Chans; Quiz shows "Cloud service failure" and its button reloads the question.

**Bugs found in the browser and fixed:**
- Web shell watchdog (`shared/src/webMain/resources/boot.js`) always fired at 30 s: Compose mounts its canvas in a closed shadow root and replaces the body, so `querySelector('canvas')` is null, and `fail()` then threw on the removed `#load-error` (dev overlay "Cannot read properties of null"). It now treats a spinner that left the document as drawn and null-checks the message. Same canvas test fixed in `robbins/src/webMain/resources/shell.js` (it would have appended "The page failed to load" over a working page).
- Quiz retry after a cloud failure loaded the question but kept English UI strings: the failed translation was never retried. `Resources.retry()` now runs with `Presenter.retry()` (verified: French strings come back).

**Rows closed:**
- QC-35: `Strings.withDefaults` drops blank translated values so they fall back to English; applied to cloud and generated strings (`ModelWireTest.blankTranslatedStringsFallBackToEnglish`).
- QC-21: `Presenter.member` is a suspend function run by Home's `LaunchedEffect(context)`, no longer on the retained `detached` scope, so the Activity is released with the screen. `applicationContext` was rejected: Credential Manager needs an Activity.
- TC-9: one `movableContentOf` player (`App.kt`) used by the immersive landscape layout and the scaffold, so rotation moves the embed instead of remounting it (Android only, `configChanges` keeps the Activity).
- TC-14: a Cancel control (`ACTION_CANCEL`) shows while a video or song prepares and calls `onStopPlayback` (verified on web: stops and returns to the hero). No automatic timeout added.
- TC-34: the hero carousel stops advancing while an expanded tab covers the player.
- TC-35: the loading beam's centre and radius come from the measured label; the label is 56 dp, single line, so a large font scale cannot wrap it.
- TC-37: the overlay and `LocalPlayerOverlayTop` read this frame's `isConstrained`; the synced flag only serves the navigation bar.
- TC-42: already covered by the Android host, which calls `syncNotification()` on every player state change.
- TC-45: already covered by the repository rewrite (keyed dedup, replace on reload) and the 64-entry web image LRU (TP-37 partial). The web image fetch now rethrows `CancellationException`.
- Android strings (values and values-fr) for ACTION_CANCEL, ACTION_RETRY, CHANNEL_OTHER, MEDIA_COLLAPSE, MEDIA_DETAILS, MEDIA_EXPAND, PHOTO_LOGO (`formatted="false"`, `%s` replaced in common code), PLAYER_PAUSE, PLAYER_PLAY, PLAYER_UNAVAILABLE, STATUS_EMPTY, STATUS_FAILED. Keys unchanged, so `LabelKey.VERSION` stays 5.
- Manual: `robbins/.firebase/hosting.*.cache` untracked (staged deletion, file kept locally, `.firebase/` ignored); the `env.js` header comment fixed with a comment-only substitution, file not read.

**Deferral confirmed:**
- TP-57 partial: file and content access are off and bridge states are validated; limiting the bridge to the top frame needs `androidx.webkit` (`addWebMessageListener` with origin rules), a new dependency.
- TP-59 partial: the audio embed reloads only on a URL change; the `"1"` user agent stays until a device check shows the Mixcloud/SoundCloud widgets work without it.
- QC-43 (anonymous progress needs a storage choice), QC-47 (needs an Xcode build), QC-50 (live locale observation needs per-platform listeners), and the infrastructure rows above are unchanged.

**New finding, fixed afterwards (uncommitted):** Tremenz web now runs a named `tremenz` app on the bundled modular SDK (`jsMain/.../io/cloud/CloudFirebase.kt`), the CDN compat tags are gone, and Polyglot only checks for its own default app; verified at 375 and 1280 with no warning, a single gapi load and no overlay. Original finding: the Tremenz web page loaded Firebase twice (compat 11.3.0 from the CDN in `index.html`, plus the bundled 10.12.2 that Polyglot initializes), so two auth instances load gapi and an intermittent cross-origin "u[v] is not a function" reaches the dev overlay, mostly under phone emulation.

**Verified:** `:tremenz:shared:compileKotlinJs`, `:tremenz:android:assembleDebug`, `:tremenz:shared:testAndroidHostTest`, `:quiz:compose:testAndroidHostTest`, `:quiz:compose:jsNodeTest`, `:quiz:compose:compileKotlinIosSimulatorArm64`, `:quiz:shared:compileKotlinJs`, `:quiz:shared:compileAndroidMain`; `node --check` on both shell scripts; dev bundles synced. Not verified: Android rotation with the movable player, the Cancel control on Android, Xcode.

### Backend decisions (2026-10-26, uncommitted)

- **QS-11, decided: tighter rules, client writes kept.** `quiz/shared/firestore.rules` now bounds each crowd-sourced write. `quizzes`: create is `{name, questions}` only (name 1-64 chars, at most 100 questions, never `_catalog`); updates may touch only `questions` and `strings`, never shrink the bank or exceed 100, and keep seeded fields (`slug`, `category`...) unchanged; `_catalog` accepts one appended name under `other` at a time and keeps the existing ones. `groups`: numeric codes, `members`/`scores` only, and a write may add or rename only the caller in `members`. `strings` (Quiz bundles and Polyglot bundles such as `tremenz-fr`): an integer `version` that never goes backwards, size caps, bundle id pattern, and no deletes (the client no longer deletes). 30 emulator tests pass (scratch suite, `@firebase/rules-unit-testing`, Firestore emulator on Android Studio's JDK 25; firebase-tools needs Java 21+, the system JDK is 17). Remaining limits: rules cannot tell a plausible fake question or translation from a real one, and they cannot check other players' nested group scores. Enforce App Check on Firestore in the console. Deployed to `tregz-web` on 2026-10-26 (rules only, `firebase deploy --only firestore:rules` from `quiz/shared`); the live rules were read back and match the tested file.
- **MF-9, partly done.** `functions/package.json` now declares `engines.node: "22"`. This was required, not optional: `firebase-admin` 14 needs Node 22 or later, and no `firebase.json` in the repo declares a functions runtime (none has a `functions` block at all, so the deploy config lives outside the repo). yt-dlp stays unpinned on purpose: `youtube-dl-exec` downloads the latest GitHub release when `npm install` runs at deploy, so each deploy is frozen at that day's version (local copy 2026.08.19). Pinning would make builds reproducible, but YouTube changes break old yt-dlp versions within weeks, so a pin turns into a forced bump. The binary is a Python zipapp, so the runtime needs `python3`: not verified on Cloud Functions.
- **MF-25, re-reviewed after today's Quiz changes: still an issue, a different one.** The 50,000-URL sitemap cap is far away (about 1,616 seeded quizzes, so about 3,200 URLs). The cost is `loadCatalog()`: it reads every full `quizzes` document (about 51 KB each with 100 questions and translations, so about 80 MB for the seeded set) every 60 s per warm instance, for the sitemap, the directory, every category page and the `findQuiz` fallback. Today's change only merges the light local seed list. The fix needs a choice: project to `name`/`slug`/`category` and store a `questionCount` field for the category cards, or serve the lists from the `_catalog` document.
- **MF-35, closed as not applicable.** Learning ships only on the web (`learning/src/webMain/resources/kata.html`, static), so the Android release build is never published. Shrinking was never a deliberate choice: `optimization { enable = false }` is the new-project template default, present since the module was created (6f2a17b). Tremenz Android has the same default in a shipped app (larger APK, no keep rules tested).
- **MF-23, deferred with Miksing**, still in development.

### MF-25 fix and rules verification (2026-10-26, uncommitted)

- **MF-25 fixed:** `loadCatalog()` (`functions/index.js`) reads only `name`, `slug`, `category` and `questionCount` (`CATALOG_FIELDS`). Category cards show the stored `questionCount` and no count when it is missing. `findQuiz` loads the full document behind a catalog match; local seed entries still hydrate from their seed files. `questionCount` is written by the client on create (`Trivia.questionCount`, defaulting to the question count, pinned in `ModelWireTest`) and on every append (`CloudInterrogate.insert(id, Ask)`), and by every seeding path: `seed-popular.js` (new documents, plus a backfill of `questionCount` in its skip path), and `push-popular.js`, `update-popular.js` and `upload-bulk.js` through `toQuizFields` in `convert-to-firestore.js`. Production documents have no count yet. `seed:popular` only covers the 14 topics in `popular-topics.json`, and `upload-bulk --update` replaces whole documents (losing play counters), so neither is a backfill: use `npm run backfill:question-count -- --project=tregz-web [--dry-run]` (`functions/scripts/backfill-question-count.js`), which pages through `quizzes` and writes only `questionCount`. Run it before deploying the functions, or category cards show no counts until it runs. The `seed-popular.js` skip path now writes `questionCount` alone when only the count is missing, instead of also rewriting `category`, `category_name`, `popular` and `slug`.
- **Rules:** create accepts `questionCount` only when it equals the questions; updates accept it as an integer between 0 and the question count, so apps released before the field (which append without it) keep working and their count lags. Quiz names are capped at 128, not 64: the in-app catalog has subjects up to 103 characters and the client stores the full subject as the name.
- **Verification:**
  - 50 emulator tests pass: 30 targeted cases plus 20 replays of each client write path. The replays use documents shaped like production (read-only check of `tregz-web`: "The Beatles" has 100 questions with counters, `strings.fr` with 100 entries, `category`/`popular`/`slug`, no `questionCount`; `_catalog` has no `other`; `strings/fr` is integer version 12; `groups` is empty). That replay found the 64-character cap problem.
  - 7 checks call the real `renderQuiz` and `renderQuizSitemap` against the emulator: the sitemap, the category count, the directory page, a quiz found by slug, a quiz found only through the projected catalog, a local seed quiz, and a 404.
  - Quiz compose and shared tests (JVM and JS), plus JS, Android and iOS simulator compiles, pass.
  - Rules deployed (see above). Not done: the functions deploy, a real device or browser session against the live rules, and the backfill run.

- **Live check (2026-10-27):** with the deployed rules, Quiz web (local dev build on the production project) loaded "The Beatles", answered and revealed question 74; the counter transaction wrote (document `updateTime` 00:26:26 UTC) with no permission error. Backfill script tested on the emulator with 452 documents: dry run reports and writes nothing, the real run sets 301 counts and leaves slugs, translations and counters alone, a second run updates nothing, and it refuses to run without `--project`. It could not run on `tregz-web` from here: the local application default credentials are denied.
- **Backfill credentials:** the first run failed with `PERMISSION_DENIED` because the local application default credentials belong to mobile@simaudio.com, while `tregz-web` belongs to jerome@tregz.com (the Firebase CLI login). Use a separate gcloud config for the Tregz account (`CLOUDSDK_CONFIG=$HOME/.config/gcloud-tregz gcloud auth application-default login`) and pass its file with `--credentials=`; the script now accepts a user login file as well as a service-account key, and `--credentials` wins over `GOOGLE_APPLICATION_CREDENTIALS`.
- **Backfill run on `tregz-web` (2026-10-27, by Jerome):** a sample of the first 300 quiz documents all carry `questionCount` (299 at 100, one at 99); "The Beatles" shows 100 with `slug` and `category` unchanged; `_catalog` was not touched (its `updateTime` is still 2026-10-26 22:12). Still open: deploy the functions (deploy config is outside the repo) and enforce App Check on Firestore in the console.

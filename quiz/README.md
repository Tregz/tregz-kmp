# Quiz — Kotlin Multiplatform Trivia App

The quiz is the trivia app published at `tregz.com`. It runs on Android, iOS and the web from one Kotlin Multiplatform code base: the screens are written once in Compose Multiplatform, the quiz bank lives in Cloud Firestore, and Gemini writes new quizzes, adds questions and translates text on demand. Every catalog quiz also exists as a static English and French HTML page, so search engines can index the content without running the app.

---

## 1. What the App Does

1. **Pick a subject**: the player picks a topic from a catalog of 7 categories (`geography`, `science`, `history`, `music`, `cinema`, `literature`, `pop-culture`) or types any other subject. The app opens on "World Capitals"; on the web, `?quiz=<subject>` opens another one.
2. **Answer questions**: each question has 4 options. The player picks one, the answer is revealed, and the next question follows. Only the first answer to a question counts.
3. **Create a quiz**: a typed subject not in the bank is checked by Gemini. It is accepted, matched to an existing quiz that already covers it, or rejected with a short reason. An accepted subject gets 100 generated questions, saved to Firestore for every later player.
4. **Questions adapt to the crowd**: every answer updates the question's `score` and `total` counters. A question's `Difficulty` (`Easy`, `Hard`, `Expert`) comes from how often players miss it, and the player's chosen level puts questions of that difficulty first.
5. **Compare scores**: the scoreboard shows the 4 best players of the quiz. A player can also create or join a group with a numeric code (3 to 6 digits) to rank only against that group.
6. **Sign in**: players start with an anonymous Firebase session and can sign in with Google to keep their scores in a profile.
7. **Any language**: the interface follows the device or browser language. Non-English interface strings and questions are translated by Gemini on first use, then cached in Firestore for everyone. Catalog quizzes ship with hand-checked French translations.
8. **In-app browsers**: on the web, when the page is opened inside the Facebook, Instagram, WhatsApp or similar in-app browsers, the app first offers to reopen the quiz in the real browser.

---

## 2. Modules

| Module | Package / ID | Role |
|---|---|---|
| `quiz/compose` | `com.tregz.quiz.compose` | Screens (`Home`, `Subject`, `Quiz`, `Scoreboard`, `Profile`), the `Presenter` state holder, data models and the `CloudBackend` / `Intelligence` interfaces. No Firebase and no API keys. iOS framework: `QuizComposeKit`. |
| `quiz/shared` | `com.tregz.quiz.shared` | Implements those interfaces with Firebase (Firestore, Auth, Analytics) and Gemini, holds the root `App()` composable, the per-platform sign-in and secrets, and the web entry point. iOS framework: `QuizSharedKit` (static, also packaged as an XCFramework). |
| `quiz/android` | `com.tregz.quiz.android` | Android host app (`applicationId = "com.tregz.app"`). `MainActivity` initializes Firebase and shows `App()`. |
| `ios/Tregz.xcodeproj` | `com.tregz.app` | SwiftUI host. The `App` target embeds `QuizSharedKit`. The `AppLight` target (`com.tregz.light`) embeds only `QuizComposeKit` and shows the UI with preview data. |

Dependencies point one way: `quiz/android` and the iOS `App` target depend on `quiz/shared`, which depends on `quiz/compose`, `polyglot` (Gemini client and string translation) and `design` (shared theme and window size classes).

---

## 3. Architecture & Data Flow

1. **Interfaces in `compose`, implementations in `shared`**:
   - `CloudBackend` exposes `account` (`CloudAccount`), `exam` (`CloudExam`) and `interpret` (`CloudInterpret`). `Cloud` in `quiz/shared` implements them with `CloudMember`, `CloudInterrogate` and `CloudLocalize`.
   - `Intelligence` exposes a `creator` (`Subjects`, quiz generation) and a `translator` (`Texts`, string translation). `IntelligenceShared` provides both.
   - Previews and the `AppLight` target use `CloudBackendPreview` and `IntelligencePreview`, so the UI builds and renders without network or keys.
2. **Firestore collections** (rules in `quiz/shared/firestore.rules`):

   | Collection | Written by | Content |
   |---|---|---|
   | `quizzes` | `CloudInterrogate` | One document per quiz: `name`, `questions`, `questionCount`, and translations under `strings.<language>`. The `_catalog` document lists topics by category, plus player-made subjects under `other`. |
   | `users` | `CloudMember` | One document per Firebase uid: profile and points per quiz. Feeds the top-4 scoreboard. |
   | `groups` | `CloudMember` | One document per group code: `members` (name by uid) and `scores` (points by uid, by quiz). |
   | `strings` | `CloudLocalize` | Translated interface strings, one document per language code, tagged with `Strings.VERSION_INT`. |

   Every call first makes sure a Firebase user exists (`ensureSignedIn()` signs in anonymously). The rules require a signed-in user and limit the shape of each write: quizzes grow but never shrink (at most 100 questions), a player writes only their own `users` document, and nothing can be deleted from a client.
3. **Loading a quiz** (`Presenter`):
   - The catalog shown in the picker is the bundled `composeResources/files/catalog.json`, merged with the Firestore `_catalog` document. Topics missing from `authentic.json` are template placeholders and stay hidden until they are authored for real.
   - `CloudInterrogate.retrieve()` finds the quiz by name. A stored quiz with fewer than 100 questions gets one more Gemini question per load. A quiz with no translation in the player's language is translated in the background.
   - When no quiz exists, `Subjects.generate()` asks Gemini for 100 questions, keeps the valid ones, and `insert()` saves the quiz and adds its name to the catalog.
   - Answer counters and question appends run in Firestore transactions, so concurrent players do not overwrite each other.
4. **Gemini usage**: all calls go through `Gemini.flash` from the `polyglot` module (model `gemini-flash-lite-latest`). Quiz uses it to validate and format subjects, generate and extend quizzes, translate questions, and translate interface strings (`PolyglotTranslator`). Without `GEMINI_API_KEY`, `Gemini.flash` is `null`: existing quizzes still load, but no content is generated or translated.
5. **Web app and static pages**:
   - The web app is Kotlin/JS rendered with Compose on a canvas (`ComposeViewport` in `webMain/.../main.kt`). Its HTML shell and static pages (`index.html`, `privacy.html`, `delete-account.html`, `/coding/`) come from the repository-level `shared/src/webMain/resources` folder, which is not a Gradle project.
   - `quiz/shared/src/jsMain/resources` holds 4,594 pre-rendered quiz pages: 2,297 under `quiz/` (English) and 2,297 under `fr/quiz/` (French), plus `catalog.json`, `catalog-detailed.json`, `robots.txt` and `sitemap-quizzes.xml`. They carry `hreflang` alternates and Schema.org JSON-LD, and their "play" links open the app on that quiz.
   - Firebase Hosting (`quiz/shared/firebase.json`, project `tregz-web`) serves these files first. `/quiz/**`, `/fr/quiz/**` and `/sitemap-quizzes.xml` requests that match no file are rewritten to the `renderQuiz` and `renderQuizSitemap` Cloud Functions in `functions/index.js`.

---

## 4. Platforms

### Requirements

- **Android**: `compileSdk = 37.1`, `minSdk = 26`. Firebase needs `quiz/android/src/google-services.json`, which is not in git.
- **iOS**: Xcode with the `ios/Tregz.xcodeproj` project, targets `iosArm64` and `iosSimulatorArm64`. The `App` target needs `ios/App/GoogleService-Info.plist` (not in git; start from `GoogleService-Info.example.plist`). Its build phase stops with an error when the file is missing.
- **Web**: Kotlin/JS (`js` target, browser). There is no `wasmJs` target; Compose still draws through Skiko's `skiko.wasm`.

### Run

```bash
# Android: build the debug APK
./gradlew :quiz:android:assembleDebug

# iOS: compile the shared code, or build the XCFramework
./gradlew :quiz:shared:compileKotlinIosSimulatorArm64
./gradlew :quiz:shared:assembleQuizSharedKitDebugXCFramework

# Web: start the development server
./gradlew :quiz:shared:jsBrowserDevelopmentRun

# Web: refresh the bundle of a server that is already running
./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync
```

For iOS, open `ios/Tregz.xcodeproj` and run the `App` scheme. Its build phase calls `./gradlew :quiz:shared:embedAndSignAppleFrameworkForXcode` (the `AppLight` target calls the same task on `:quiz:compose`).

The production web build (`jsBrowserProductionWebpack`) writes to `quiz/shared/build/kotlin-webpack/js/productionExecutable`, the `public` folder of Firebase Hosting in `quiz/shared/firebase.json`.

---

## 5. Content Pipeline

Catalog quizzes are not written by the app. They are authored offline as JSON seeds in `functions/scripts/seeds/<category>/<slug>.json` (230 topics per category, 1,610 in total). Each seed holds 100 questions with 4 options, the correct one first, and 100 parallel French translations in `strings.fr`. The app shuffles the options at display time.

The Node scripts in `functions/scripts/` generate and check the seeds, upload them to Firestore (`upload-bulk.js`), build the app's `authentic.json` allow-list (`build-authentic-catalog.js`), and pre-render the static pages and sitemap (`export-static-html.js`).

See [`functions/scripts/README.md`](../functions/scripts/README.md) for the seed rules and the scripts, and [`.agents/skills/quiz-generator/SKILL.md`](../.agents/skills/quiz-generator/SKILL.md) for the authoring workflow.

---

## 6. Secrets

The only secret is `GEMINI_API_KEY`. It is read through the `Secrets` interface and kept out of git on each platform:

| Platform | Source |
|---|---|
| Android | `quiz/shared/src/androidMain/assets/env`, read with `dotenv-kotlin` |
| iOS | `ios/Configuration/Config.xcconfig` (template: `Config.example.xcconfig`), read from `Info.plist` |
| Web | `quiz/shared/webpack.config.d/env.js` (template: `env.js.example`), inlined by webpack `DefinePlugin` |

A missing key never crashes the app; AI features are turned off. The key is still embedded in each shipped build, so keeping it out of git limits exposure but does not make it private. Firebase client identifiers are public by design and live in `di/Config.kt`; the data behind them is protected by `firestore.rules` and App Check.

See [`environment/README.md`](../environment/README.md) for the full file list and the `package-secrets.sh` / `install-secrets.sh` scripts.

---

## 7. Testing

| Test | Module | Covers |
|---|---|---|
| `ModelWireTest` | `quiz/compose` | Firestore field names and serialized shape of `Ask`, `Board`, `User`, `Trivia`; the `Strings` key set, which must not change without a `VERSION_INT` bump; English fallback for blank translations. |
| `CommonTest` | `quiz/shared` | Difficulty from answer ratios, question ordering by level, subject similarity against the catalog, group ranking (4 best) and group code length. |
| `AndroidHostTest` | `quiz/shared` | Overriding the platform `language` with MockK on the host JVM. |
| `JsTest` | `quiz/shared` | `GEMINI_API_KEY` resolves through `Secrets` on JS (the Node test task sets a placeholder value). |

```bash
# quiz/compose: Android host, JS (browser and Node) and iOS simulator
./gradlew :quiz:compose:allTests

# quiz/shared: Android host and Node.js
./gradlew :quiz:shared:testAndroidHostTest :quiz:shared:jsNodeTest
```

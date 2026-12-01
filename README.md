This is a Kotlin Multiplatform project targeting Android, iOS, and Web.

## Architecture & Modules

### Quiz Architecture (`quiz/compose` vs. `quiz/shared`)
See [:quiz README](./quiz/README.md) for detailed architecture, offline catalog generation, cloud group scoreboards, and multiplatform testing documentation.

The Quiz project separates pure UI presentation from backend infrastructure and platform integration via dependency inversion:

* [/quiz/compose](./quiz/compose/src) (**`QuizComposeKit` — Presentation Layer**):
  - Pure Compose Multiplatform UI components, screen layouts (`Home`, `Quiz`, `Profile`, `Settings`), design tokens, and shared resources/drawables.
  - Defines domain models and abstract backend contracts (`CloudBackend` interface) with mock previews (`CloudBackendPreview`).
  - Contains **zero heavy infrastructure dependencies** (no Firebase, no Gemini AI keys, no secrets), enabling rapid compile times, isolated unit/UI testing, and instant previews.

* [/quiz/shared](./quiz/shared/src) (**`QuizSharedKit` — Integration & Infrastructure Layer**):
  - Depends on `quiz/compose` (`implementation(projects.quiz.compose)`).
  - Supplies concrete backend implementations (`Cloud : CloudBackend`), wiring GitLive Firebase (Auth, Firestore, Analytics) and Gemini AI.
  - Manages target-specific secrets and platform bridges:
    - `commonMain`: Shared logic, root `App()` composable wiring backend to UI, and cloud providers.
    - `androidMain`, `iosMain`, `jsMain`: Platform-specific secrets resolution, Google Auth, and logging.
    - `webMain`: Web browser entry point (`main.kt` hosting the Compose Canvas/DOM viewport).

* [/quiz/android](./quiz/android/src):
  - The Quiz Android application host (`com.tregz.quiz.android`, application ID `com.tregz.app`), consuming `quiz/shared`.

* [/ios](./ios):
  - Contains iOS application targets:
    - `App`: Full production iOS app embedding `QuizSharedKit.xcframework`.
    - `AppLight`: Lightweight developer preview target embedding only `QuizComposeKit.framework` without backend or Firebase overhead.

* [/tremenz](./tremenz):
  - Jetpack Compose Android & KMP shared module (`com.tregz.tremenz`) migrated from standalone `tremenz`. See [:tremenz README](./tremenz/README.md) for detailed architecture, Firebase App Check setup, and testing documentation.

### Build and Run Tremenz App Module

- on macOS/Linux
  ```shell
  ./gradlew :tremenz:assembleDebug
  ```
- on Windows
  ```shell
  .\gradlew.bat :tremenz:assembleDebug
  ```

### Build and Run Quiz Android Application

To build the development version of the Quiz Android app:
- on macOS/Linux
  ```shell
  ./gradlew :quiz:android:assembleDebug
  ```
- on Windows
  ```shell
  .\gradlew.bat :quiz:android:assembleDebug
  ```

### Build and Run Web Application

To build and run the development version of the web app, use the run configuration from the run widget
in your IDE's toolbar or run it directly from the terminal:
- for the Wasm target (faster, modern browsers):
  - on macOS/Linux
    ```shell
    ./gradlew :quiz:shared:wasmJsBrowserDevelopmentRun
    ```
  - on Windows
    ```shell
    .\gradlew.bat :quiz:shared:wasmJsBrowserDevelopmentRun
    ```
- for the JS target (slower, supports older browsers):
  - on macOS/Linux
    ```shell
    ./gradlew :quiz:shared:jsBrowserDevelopmentRun
    ./gradlew :quiz:shared:jsBrowserProductionWebpack
    ```
  - on Windows
    ```shell
    .\gradlew.bat :quiz:shared:jsBrowserDevelopmentRun
    ```

### Build and Run iOS Application

To build and run the development version of the iOS app, use the run configuration from the run widget
in your IDE’s toolbar or open the [/ios](./App) directory in Xcode and run it from there.

---

Learn more about [Kotlin Multiplatform](https://www.jetbrains.com/help/kotlin-multiplatform-dev/get-started.html),
[Compose Multiplatform](https://github.com/JetBrains/compose-multiplatform/#compose-multiplatform),
[Kotlin/Wasm](https://kotl.in/wasm/)…

We would appreciate your feedback on Compose/Web and Kotlin/Wasm in the public Slack channel [#compose-web](https://slack-chats.kotlinlang.org/c/compose-web).
If you face any issues, please report them on [YouTrack](https://youtrack.jetbrains.com/newIssue?project=CMP).
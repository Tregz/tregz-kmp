This is a Kotlin Multiplatform project targeting Android, iOS, Web.

* [/quiz/shared](./quiz/shared/src) is for Quiz domain logic and UI shared across Android, iOS, and Web.
  It contains several subfolders:
  - [commonMain](./quiz/shared/src/commonMain/kotlin) is for code that’s common for all targets.
  - Other folders are for Kotlin code that will be compiled for only the platform indicated in the folder name (e.g. `androidMain`, `iosMain`, `jsMain`, `webMain`).

* [/quiz/compose](./quiz/compose/src) provides Compose Multiplatform UI components and design system for Quiz (`QuizComposeKit`).

* [/quiz/android](./quiz/android/src) is the Quiz Android application host (`com.tregz.quiz.android`).

* [/ios](./ios/App) contains iOS applications. Even if you’re sharing your UI with Compose Multiplatform,
  you need this entry point for your iOS app. This is also where you should add SwiftUI code for your project.

* [/tremenz](./tremenz) is the Jetpack Compose Android app module (`com.tregz.tremenz`) migrated from standalone `tremenz`. See [:tremenz README](./tremenz/README.md) for detailed architecture, Firebase App Check setup, and testing documentation.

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
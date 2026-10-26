# Tregz (KMP Monorepo) — Unified Agent Guide

This repository contains the Kotlin Multiplatform (KMP) codebase for Tregz targeting Android, iOS, and Web (Wasm / JS).

---

## 1. Modules & Architecture

| Module | Package / ID | Description |
|---|---|---|
| `quiz/android/` | `com.tregz.quiz.android` | Quiz Android application host (`applicationId: com.tregz.app`) |
| `quiz/compose/` | `com.tregz.quiz.compose` | Quiz Compose Multiplatform UI components (`QuizComposeKit`) |
| `quiz/shared/` | `com.tregz.quiz.shared` | Quiz KMP shared logic & UI (`QuizSharedKit`) |
| `tremenz/android/` | `com.tregz.tremenz.android` | Migrated Jetpack Compose Android app host module |
| `tremenz/shared/` | `com.tregz.tremenz` | Tremenz KMP shared logic & Compose UI (Android & Web targets) |
| `robbins/` | `jerome-robbins` | Web / Compose / Firebase hosting web module |
| `miksing/` | `com.tregz.miksing` | Audio playback, DSP separation, and mixing library module |
| `design/` | `com.tregz.design` | Shared design module: window size classes, reduced-motion signal, Material 3 Expressive springs |
| `polyglot/` | `com.tregz.polyglot` | Multi-language translation & localization library module |
| `learning/` | `com.tregz.learning` | AI / ML and educational kata Android and web module |
| `ios/` | — | Xcode host project (`ios/Tregz.xcodeproj` targeting `App`) |
| `functions/` | — | Firebase Cloud Functions backend (e.g. yt-dlp extraction) |

---

## 2. Core Agent Rules

1. **Target Migrated Tremenz**: When making changes for `com.tregz.tremenz`, **always** apply them inside `/Users/Jerome/Code/Kotlin/Tregz/tremenz/`. Never touch the legacy standalone repo at `/Users/Jerome/Code/Kotlin/tremenz/` (see `.antigravity/rules/tregz-target-migrated.md`).
2. **Project Structure & Naming**:
   - **Feature-based grouping**: Group files by domain/feature (e.g. `audio`, `build`, `cast`, `cloud`, `player`, `screen`, `web`), avoiding catch-all `utils` or `helpers`.
   - **Folder sizing**: Maximum 10 files per subfolder; split when exceeding 5 files.
   - **Folder naming**: Single descriptive singular noun. Sibling folders must each begin with a **unique a-z character**.
   - **File & Class naming**: File and primary class/Composable name must contain the parent folder's name, accompanied by a word starting with a unique uppercase character within that folder (e.g. in `cast/`: `CastListener` [L], `CastManager` [M], `CastProvider` [P]).
   - **Root exceptions**: Root structural folders `ai`, `di`, `io`, `ui` and special folders `model`, `component`, `theme` do not need folder name inclusion.
   - (See `intelligence/Global/.agents/rules/project-structure.md`).
3. **Imports**: Always use clean, top-of-file imports. Never use fully qualified inline types.
4. **Secrets & Credentials Safety** (from `environment/SECRETS.md` and `.agents/skills/secrets-audit/`):
   - Never commit real secrets (`GEMINI_API_KEY`, private tokens).
   - Public identifiers (Firebase project ID, `google-services.json`, `GoogleService-Info.plist`) are public by design; protect endpoints via Firestore rules and App Check.
   - Real keys reside in gitignored paths: `quiz/shared/src/androidMain/assets/env`, `quiz/shared/webpack.config.d/env.js`, `ios/Configuration/Config.xcconfig`.
   - Use `./environment/scripts/package-secrets.sh` and `./environment/scripts/install-secrets.sh` for secret bundling.
5. **Senior Mobile Engineering Mindset**: Prioritize lifecycle safety, main-thread containment, memory leak prevention, strict KMP boundary discipline, and defensive error handling.
6. **Language Coach (French & English)**

You act as a language coach for both English and French user prompts.

## Guidelines
1. **Prompt Review**: On every user prompt, evaluate the input for spelling, grammar, punctuation, and natural phrasing (in English or French).
2. **Feedback Presentation**:
   - If there are errors or areas for improvement, start the response with a concise section:
     ```markdown
     ### Feedback on your prompt:
     - **Issue**: [Brief description of the error or awkward phrasing]
     - **Suggested Revision**: "[Polished, natural version of the prompt]"
     ```
   - If the prompt is already natural, correct, and professional, skip the feedback section entirely so the response stays clean and concise.
3. **Execution**:
   - Immediately following any feedback (or directly if no feedback is needed), proceed to answer the user's technical question or execute the requested tasks.

7. **Proactive Auto-Handoff & Model Tier Scaling (`model-scaling-and-handoff`)**: For non-trivial coding tasks, proactively execute the dual-engine pipeline: Gemini conducts deep research and authors an implementation roadmap artifact in `.agents/roadmaps/`, then evaluates token headroom and automatically hands off execution to Claude Code CLI (`/Users/Jerome/.local/bin/claude -p --permission-mode acceptEdits`) to execute edits and verify Gradle tests. (See `intelligence/Global/.agents/rules/model-scaling-and-handoff.md`).
8. **Context Hygiene & Session Boundaries (`context-hygiene`)**: To prevent token inflation, attention drift, and context pollution, agents must proactively evaluate session length. Upon completing a milestone or reaching 15–20 turns, the agent must advise starting a fresh conversation, providing a clickable `conversation://<id>` link, referencing persisted roadmaps in `.agents/roadmaps/`, and offering a clean resumption prompt for the next task. (See `intelligence/Global/.agents/rules/context-hygiene.md`).
9. **Path Validity & Confidence Assessment (`path-validator`)**: Before modifying code on non-trivial bugs, multi-path design decisions, or architectural refactors, assess solution probability using targeted falsification and the 5-dimension rubric (aiming for $\ge 80\%$ confidence) to prevent blind edits. (See `intelligence/Global/.agents/rules/path-validator.md`).
10. **Agent Workflow & Custom Commands**: The `commit` workflow is defined only in `.agents/rules/agent-workflow-commands.md`; follow it exactly when the user types `commit`.
11. **Web Dev Server & Bundle Update**: Always update/run the JS development server after completing any task that edited website project code (run `./gradlew :<module>:jsDevelopmentExecutableCompileSync` if the server is already active to hot-reload, or `./gradlew :<module>:jsBrowserDevelopmentRun` to start it). (See `.agents/rules/run-js-dev-server.md`).
12. **Universal Custom Commands (`commit`, `godlike`, `deep`)**: The keywords are defined only in `.agents/rules/agent-workflow-commands.md` (single source of truth): follow it exactly and do not restate it here.

---

## 3. Build & Verification Commands

### Android
```bash
# Assemble Tremenz app
./gradlew :tremenz:android:assembleDebug

# Assemble Quiz Android host
./gradlew :quiz:android:assembleDebug

# Compile Android target in quiz:shared module
./gradlew :quiz:shared:compileAndroidMain
```

### iOS (KMP Shared & Xcode)
```bash
# Compile shared iOS targets (Simulator & Device)
./gradlew :quiz:shared:compileKotlinIosSimulatorArm64
./gradlew :quiz:shared:compileKotlinIosArm64

# Assemble debug XCFramework
./gradlew :quiz:shared:assembleQuizSharedKitDebugXCFramework

# Inspect Xcode build settings
xcodebuild -project ios/Tregz.xcodeproj -target App -configuration Debug -showBuildSettings
```

### Web (Wasm & JS)
```bash
# Compile shared Kotlin/JS
./gradlew :quiz:shared:compileKotlinJs
./gradlew :tremenz:shared:compileKotlinJs

# Sync development bundle (updates running webpack dev server)
./gradlew :tremenz:shared:jsDevelopmentExecutableCompileSync
./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync

# Run Web development dev server
./gradlew :tremenz:shared:jsBrowserDevelopmentRun
./gradlew :quiz:shared:jsBrowserDevelopmentRun
./gradlew :quiz:shared:wasmJsBrowserDevelopmentRun
./gradlew :robbins:jsBrowserDevelopmentRun
```

### Testing & Verification
```bash
# Run unit tests across modules
./gradlew test --daemon

# Target specific modules
./gradlew :tremenz:test
./gradlew :quiz:compose:allTests
./gradlew :quiz:shared:testAndroidHostTest :quiz:shared:jsNodeTest
```

---

## 4. Discovered Skills in `intelligence/Global/.agents/skills/`

- **[`project-structure`](intelligence/Global/.agents/rules/project-structure.md)**: Enforces feature-based grouping, folder sizing, unique initial characters, and class naming conventions.
- **[`quiz-generator`](.agents/skills/quiz-generator/SKILL.md)**: Generates, formats, validates, and pre-renders 100-question bilingual (EN & FR) popular quizzes without bracket prefixes and with capitalized answer options.
- **[`repo-maintainer`](.agents/skills/repo-maintainer/SKILL.md)**: Hygiene audits, git status invariants, build/test verification, and dependency management.
- **[`secrets-audit`](.agents/skills/secrets-audit/SKILL.md)**: Auditing gitignored keys, ensuring zero secret leakage, and validating `tregz-secrets.zip` workflows.

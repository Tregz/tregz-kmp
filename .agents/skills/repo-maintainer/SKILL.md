---
name: repo-maintainer
description: Comprehensive repository maintenance workflows covering git hygiene, dependency auditing, build and test verification, code formatting, and release changelog generation.
---

# Repository Maintainer Playbooks

This skill equips agents with operational runbooks for inspecting, maintaining, and keeping the repository in a healthy, buildable, and production-ready state.

## 1. Quick Health & Hygiene Audit

Run this routine to verify working tree cleanliness:

```bash
# Check working tree status
git status -s

# Check for untracked artifacts or accidental build file additions
git status --ignored -s

# Inspect the last 5 commits for message conventions
git log -n 5 --oneline
```

### Checks & Invariants:
- Ensure no sensitive files (`local.properties`, keystores, credentials, `.env`) are tracked.
- Ensure build outputs (`build/`, `.gradle/`, `.kotlin/`, `node_modules/`, `*.hprof`) are strictly ignored.
- Check that branch is synchronized with remote before starting major maintenance.

---

## 2. Build & Test Verification

For Gradle-based codebases (Kotlin Multiplatform / Android / Java):

```bash
# Run standard compilation and unit tests
./gradlew test --daemon

# Run verification / linting tasks
./gradlew check --daemon
```

### In Multi-module / KMP Projects:
- Target specific modules when testing isolated components to conserve resources:
  - `./gradlew :tremenz:shared:testAndroidHostTest`
  - `./gradlew :tremenz:android:assembleDebug`
  - `./gradlew :polyglot:testAndroidHostTest`
  - `./gradlew :quiz:shared:testAndroidHostTest`
- Note project rules (e.g. `com.tregz.tremenz` is migrated inside `/tremenz/`, never the legacy standalone `tremenz` repo).
- For Android / Play Store / Firebase Hosting release checklists (`compileSdk 37.1`, R8 `optimization`, `MediaTransferReceiver`, HTML privacy policy, and Cloudflare `?v=` cache-busting), see `.agents/skills/android-play-and-web-release/SKILL.md`.

---

## 3. Dependency & Catalog Maintenance

Inspect `gradle/libs.versions.toml` and root `build.gradle.kts`:

```bash
# Run Gradle dependency updates report (if plugin present)
./gradlew dependencyUpdates

# Check dependencies of a specific module
./gradlew :shared:dependencies
```

### Guidelines for Dependency Bumps:
1. Update one library family at a time (e.g. Kotlin/Compose compiler alignment, AndroidX libraries, Ktor/Coroutines).
2. Always execute `./gradlew compileKotlin` or `./gradlew test` immediately after modifying version numbers.
3. Keep version definitions centralized in `gradle/libs.versions.toml`.

---

## 4. Code Formatting & Static Analysis

```bash
# Run formatting or lint checks (depending on installed plugins)
./gradlew ktlintCheck
./gradlew spotlessCheck
```

If auto-formatting is enabled:
```bash
./gradlew ktlintFormat
./gradlew spotlessApply
```

---

## 5. Release & Changelog Drafting

When preparing for a release or milestone:

1. Identify the previous release tag:
   ```bash
   git describe --tags --abbrev=0
   ```
2. Generate commit list grouped by type:
   ```bash
   git log $(git describe --tags --abbrev=0)..HEAD --oneline
   ```
3. Classify changes into:
   - **Features (`feat`)**: New functionality
   - **Fixes (`fix`)**: Bug fixes and stability improvements
   - **Maintenance (`chore`, `deps`, `refactor`)**: Internal updates, dependency upgrades
   - **Documentation (`docs`)**: README, docs, guides
4. Verify documentation matches updated modules and version bump before tagging.

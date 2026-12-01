# Project Rule: Target Migrated Tregz Project for com.tregz.tremenz

## Rule Description
When working on code changes, debug fixes, tests, or features for package `com.tregz.tremenz` (applicationId `com.tregz.tremenz.android`):

* **Target Directory**: Always apply changes inside the **migrated module within the main Tregz project**:
  `tremenz/` (in this repository)
* **Do NOT modify**: The legacy standalone project (a separate checkout outside this monorepo).

## Affected Subpaths:
- Source code: `tremenz/shared/src/` (commonMain, androidMain, jsMain)
- Build script: `tremenz/shared/build.gradle.kts`, `tremenz/android/build.gradle.kts`
- Android Tests: `tremenz/shared/src/androidHostTest/`

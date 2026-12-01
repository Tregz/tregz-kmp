# Tregz Project Structure Specifics

These rules extend the Global `project-structure.md` with conventions specific to the Tregz project.

## 1. Root & Special Case Folders
- Tregz root-level architectural folders are `ai`, `di`, `io`, and `ui` (such as `com.tregz.tremenz.io` and `com.tregz.tremenz.ui`).
- Multiplatform platform implementations in `di/` (e.g. `Console.android.kt` $\to$ `ConsoleAndroid`) are an accepted KMP pattern.

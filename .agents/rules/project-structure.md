# Project Structure & Naming Guidelines

These rules dictate the organization and naming conventions for files and folders within the project, enforcing a highly structured, scalable, and easy-to-browse architecture.

## 1. Feature-based Grouping
Folders should group files by their feature or domain (e.g., `audio`, `build`, `cast`, `cloud`, `player`, `screen`, `web`) rather than by technical type (avoid dumping grounds like `utils`, `helpers`, `providers`, or `extensions`).

## 2. Folder Sizing
- **Maximum 10 files** per subfolder.
- If a folder exceeds **5 files**, consider splitting it into relevant subfolders.

## 3. Folder Naming Conventions
- **Single Relevant Word:** Use a single, descriptive word for a folder name. Prefer singular nouns (e.g., `model`, `receiver`, `component`, `player`, `screen`, `theme`) to easily integrate with file names.
- **Unique Initial Character:** Sibling folders within the same parent (e.g., inside `io/` or `ui/`) must each start with a **unique a-z character** to optimize visual scanning and sorting.

## 4. Root & Special Case Folders
- The root-level architectural folders `ai`, `di`, `io`, and `ui` apply to the root of Kotlin package source sets within projects/modules (such as `com.tregz.tremenz.io` and `com.tregz.tremenz.ui`), rather than the filesystem repository root.
- Files directly under base structural folders (`ai`, `di`, `io`, `ui`) OR the special case folders `model`, `component`, and `theme` do not need to contain the folder name (e.g., `di/Console.kt`, `io/model/Ask.kt`, `ui/component/Container.kt`, and `ui/theme/Color.kt` are correct).

## 5. File & Class/Method Naming Conventions
- **Folder Name Inclusion:** For all other subfolders, a file's name **and its primary class or Composable method** must **contain** its parent folder's name (e.g., `CastManager` inside the `cast/` folder, `CloudAccount` inside `cloud/`, or `fun PopupFailure()` inside `PopupFailure.kt` in the `popup/` folder).
- **Readability Priority:** The order of words in the class/method name should prioritize natural readability. It does not strictly need to be a prefix (e.g., `BuildProvider` is preferred over `ProviderBuild`).
- **Unique Uppercase Character:** The word accompanying the folder name must start with an uppercase character that is **unique within that folder**. 
  - *Example in `cast/`:* `CastListener` (L), `CastManager` (M), `CastProvider` (P), `CastView` (V).
  - *Example in `cloud/`:* `CloudAccount` (A), `CloudBackend` (B), `CloudExam` (E), `CloudInterpret` (I).

# Tregz Secrets & Key Scripts

This directory contains shell utilities for packaging, backing up, and restoring local untracked credentials and configuration across the Tregz repository.

## Script Catalog

### 1. `package-secrets.sh`
- **Purpose**: Gathers all local untracked configuration and secret files into `environment/tregz-secrets.zip`.
- **Packaged Targets**:
  - `environment/settings.local.json` (Claude Code CLI local permissions)
  - `local.properties` (SDK paths, local props)
  - `quiz/shared/src/androidMain/assets/env` (Gemini API key for Android)
  - `quiz/shared/webpack.config.d/env.js` (Gemini API key for Web)
  - `ios/Configuration/Config.xcconfig` (Gemini API key for iOS)
- **Usage**:
  ```bash
  ./environment/scripts/package-secrets.sh
  ```

### 2. `install-secrets.sh`
- **Purpose**: Unpacks an incoming `environment/tregz-secrets.zip` archive, restoring files to their target paths, recreating the `.claude/settings.local.json` symlink, and setting secure `chmod 600` permissions.
- **Usage**:
  ```bash
  ./environment/scripts/install-secrets.sh
  ```

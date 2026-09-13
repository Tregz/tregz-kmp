# Tregz Secrets & Key Management

This document defines how API keys, credentials, and environment configuration are handled across Tregz (Android, iOS, and Web).

## Core Principles

1. **You cannot hide secrets inside client applications.**
   Anything packaged into an APK, AAB, IPA, or JS bundle is readable by anyone who downloads it.
2. **Public identifiers vs Real secrets:**
   - **Public identifiers** (Firebase project IDs, Google Services API keys in `google-services.json` and `GoogleService-Info.plist`, OAuth client IDs) are public by design. They live as committed constants in `Config.kt`. Their protection relies on Firestore Security Rules (`firestore.rules`) and App Check.
   - **Real secrets** (`GEMINI_API_KEY`) go through the `Secrets` interface, are gitignored, and must never be committed.
3. **Centralized environment folder:**
   Local environment variables, Claude Code permissions, and packaging scripts reside in `environment/`.

---

## Configuration & Secret Files Inventory

| File Path | Description | Git Status | Template File |
| :--- | :--- | :--- | :--- |
| `environment/settings.local.json` | Claude Code CLI permission history | **Gitignored** | *(linked from .claude/settings.local.json)* |
| `quiz/shared/src/androidMain/assets/env` | Gemini API key for Android | **Gitignored** | *(shared via environment/tregz-secrets.zip)* |
| `quiz/shared/webpack.config.d/env.js` | Gemini API key for Web | **Gitignored** | `quiz/shared/webpack.config.d/env.js.example` |
| `ios/Configuration/Config.xcconfig` | Gemini API key for iOS | **Gitignored** | `ios/Configuration/Config.example.xcconfig` |
| `local.properties` | Android SDK and local developer properties | **Gitignored** | *(standard Android SDK)* |

---

## Developer Onboarding & Sharing Secrets

When setting up a new developer machine or sharing credentials with authorized team members:

### 1. Packaging Secrets (Existing Developer)
To bundle your local untracked secrets into an archive for sharing:
```bash
./environment/scripts/package-secrets.sh
```
This generates `environment/tregz-secrets.zip` containing your local keys, xcconfigs, and assets.

### 2. Installing Secrets (New Developer)
Once you receive `tregz-secrets.zip`, place it in `environment/` (or the repository root) and run:
```bash
./environment/scripts/install-secrets.sh
```
The script will unpack all files to their expected locations, establish the `.claude/settings.local.json` symlink, and set restrictive permissions (`chmod 600`).

---

## Verifying Local Security

To check that all local secret files remain gitignored:
```bash
for f in environment/settings.local.json .claude/settings.local.json quiz/shared/src/androidMain/assets/env quiz/shared/webpack.config.d/env.js ios/Configuration/Config.xcconfig environment/tregz-secrets.zip; do
  printf '%-50s ' "$f"
  git check-ignore -q "$f" && echo "IGNORED (OK)" || echo "TRACKED/NOT IGNORED (WARNING)"
done
```

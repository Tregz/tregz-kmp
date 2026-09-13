#!/usr/bin/env bash
#
# package-secrets.sh
# Packages local untracked Tregz configuration and secrets into a secure archive
# for sharing with authorized developers or backup.
#
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
OUTPUT_ZIP="${1:-$REPO_ROOT/environment/tregz-secrets.zip}"

cd "$REPO_ROOT"

echo "==> Scanning for Tregz secret and configuration files..."

FILES_TO_PACK=()

check_file() {
    local file="$1"
    if [[ -f "$file" ]]; then
        FILES_TO_PACK+=("$file")
        echo "  [FOUND] $file"
    else
        echo "  [MISSING] $file (skipped)"
    fi
}

# 1. Claude CLI permissions
if [[ -f "environment/settings.local.json" ]]; then
    check_file "environment/settings.local.json"
elif [[ -f "keys/settings.local.json" ]]; then
    check_file "keys/settings.local.json"
elif [[ -f ".claude/settings.local.json" && ! -L ".claude/settings.local.json" ]]; then
    check_file ".claude/settings.local.json"
fi

# 2. Local properties
check_file "local.properties"

# 3. Android dotenv secret (Gemini API key)
if [[ -f "quiz/shared/src/androidMain/assets/env" ]]; then
    check_file "quiz/shared/src/androidMain/assets/env"
elif [[ -f "shared/src/androidMain/assets/env" ]]; then
    check_file "shared/src/androidMain/assets/env"
fi

# 4. Webpack env injection
if [[ -f "quiz/shared/webpack.config.d/env.js" ]]; then
    check_file "quiz/shared/webpack.config.d/env.js"
elif [[ -f "shared/webpack.config.d/env.js" ]]; then
    check_file "shared/webpack.config.d/env.js"
fi

# 5. iOS xcconfig
check_file "ios/Configuration/Config.xcconfig"

# 6. Optional .env
if [[ -f "environment/.env" ]]; then
    check_file "environment/.env"
elif [[ -f "keys/.env" ]]; then
    check_file "keys/.env"
elif [[ -f ".env" ]]; then
    check_file ".env"
fi

if [[ ${#FILES_TO_PACK[@]} -eq 0 ]]; then
    echo "❌ No secret files found to package!"
    exit 1
fi

rm -f "$OUTPUT_ZIP"
zip -q "$OUTPUT_ZIP" "${FILES_TO_PACK[@]}"

echo ""
echo "✅ Secrets successfully packaged into: $OUTPUT_ZIP"
echo "Contents:"
unzip -l "$OUTPUT_ZIP"
echo ""
echo "⚠️  Store and transfer this file securely (e.g. 1Password, encrypted AirDrop, private vault)."
echo "    DO NOT commit $OUTPUT_ZIP to git."

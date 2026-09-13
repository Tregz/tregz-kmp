#!/usr/bin/env bash
#
# install-secrets.sh
# Extracts a secrets package (tregz-secrets.zip) into the current Tregz repository
# and sets proper local file permissions and symlinks.
#
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DEFAULT_ARCHIVE="$REPO_ROOT/environment/tregz-secrets.zip"
if [[ ! -f "$DEFAULT_ARCHIVE" && -f "$REPO_ROOT/keys/tregz-secrets.zip" ]]; then
    DEFAULT_ARCHIVE="$REPO_ROOT/keys/tregz-secrets.zip"
elif [[ ! -f "$DEFAULT_ARCHIVE" && -f "$REPO_ROOT/tregz-secrets.zip" ]]; then
    DEFAULT_ARCHIVE="$REPO_ROOT/tregz-secrets.zip"
fi
ARCHIVE="${1:-$DEFAULT_ARCHIVE}"

cd "$REPO_ROOT"

if [[ ! -f "$ARCHIVE" ]]; then
    echo "❌ Secrets archive not found at: $ARCHIVE"
    echo "Usage: $0 [path/to/tregz-secrets.zip]"
    exit 1
fi

echo "==> Extracting secrets from: $ARCHIVE"
unzip -o "$ARCHIVE" -d "$REPO_ROOT"

# Normalize settings.local.json and maintain Claude CLI symlink
mkdir -p environment .claude
if [[ -f "keys/settings.local.json" && ! -f "environment/settings.local.json" ]]; then
    mv keys/settings.local.json environment/settings.local.json
fi
if [[ -f ".claude/settings.local.json" && ! -L ".claude/settings.local.json" ]]; then
    mv .claude/settings.local.json environment/settings.local.json
fi
if [[ -f "environment/settings.local.json" ]]; then
    ln -sf ../environment/settings.local.json .claude/settings.local.json
fi

# Set restricted permissions on sensitive files
chmod 600 local.properties environment/settings.local.json 2>/dev/null || true
chmod 600 quiz/shared/src/androidMain/assets/env shared/src/androidMain/assets/env 2>/dev/null || true
chmod 600 quiz/shared/webpack.config.d/env.js shared/webpack.config.d/env.js 2>/dev/null || true
chmod 600 ios/Configuration/Config.xcconfig 2>/dev/null || true
chmod 600 environment/.env 2>/dev/null || true

# If archive had legacy shared/ path, move into quiz/shared/
if [[ -f "shared/src/androidMain/assets/env" && ! -f "quiz/shared/src/androidMain/assets/env" ]]; then
    mkdir -p quiz/shared/src/androidMain/assets
    mv shared/src/androidMain/assets/env quiz/shared/src/androidMain/assets/env
fi
if [[ -f "shared/webpack.config.d/env.js" && ! -f "quiz/shared/webpack.config.d/env.js" ]]; then
    mkdir -p quiz/shared/webpack.config.d
    mv shared/webpack.config.d/env.js quiz/shared/webpack.config.d/env.js
fi

echo ""
echo "✅ Secrets successfully installed into the repository:"
[[ -f "environment/settings.local.json" ]] && echo "  - environment/settings.local.json (linked from .claude/settings.local.json)"
[[ -f "local.properties" ]] && echo "  - local.properties"
[[ -f "quiz/shared/src/androidMain/assets/env" ]] && echo "  - quiz/shared/src/androidMain/assets/env"
[[ -f "quiz/shared/webpack.config.d/env.js" ]] && echo "  - quiz/shared/webpack.config.d/env.js"
[[ -f "ios/Configuration/Config.xcconfig" ]] && echo "  - ios/Configuration/Config.xcconfig"
[[ -f "environment/.env" ]] && echo "  - environment/.env"

echo ""
echo "You can now run Gradle or Xcode builds cleanly."

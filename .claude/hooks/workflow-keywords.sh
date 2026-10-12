#!/bin/sh
# UserPromptSubmit hook: when a prompt uses a workflow keyword (commit, godlike, leading deep),
# inject the canonical definition so it is read instead of guessed. The rule file is the single
# source of truth; this script only quotes it and fails loudly when it is stale or missing.
root="${CLAUDE_PROJECT_DIR:-$(pwd)}"
rule="$root/.agents/rules/agent-workflow-commands.md"

prompt=$(python3 -c 'import json,sys; print(json.load(sys.stdin).get("prompt",""))' 2>/dev/null)
lower=$(printf '%s' "$prompt" | tr '[:upper:]' '[:lower:]')

hit=""
case " $lower " in *[!a-z]godlike[!a-z]*) hit="$hit godlike";; esac
case " $lower " in *[!a-z]commit[!a-z]*) hit="$hit commit";; esac
case "$lower" in deep\ *) hit="$hit deep";; esac
[ -z "$hit" ] && exit 0

echo "Workflow keyword(s) detected:$hit. Follow the definitions below exactly (source: $rule)."
if [ ! -r "$rule" ]; then
  echo "WARNING: $rule is missing or unreadable. Run 'git submodule update --init intelligence' and look in the Intelligence repo before acting."
  exit 0
fi
for k in $hit; do
  if ! grep -qi "\`$k\`" "$rule"; then
    echo "WARNING: '$k' is not defined in the checked-out intelligence submodule (stale pin). Update the submodule (git -C intelligence fetch && checkout origin/main) or read /Users/Jerome/Code/Intelligence/Global/.agents/rules/agent-workflow-commands.md."
  fi
done
cat "$rule"

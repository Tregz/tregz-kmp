# Agent Workflow & Custom Commands

## 1. Proactive Shared Intelligence Maintenance
**Agents must proactively maintain the Shared Intelligence (`.shared-docs`).**
Developers should not have to manually remember to update documentation. If you (the Agent) resolve a complex CI/CD issue, establish a new architectural pattern, resolve a code signing conflict, or write a new custom script, you MUST proactively update the relevant markdown files in `.shared-docs/.agents/rules/` (or create a new one) *before* finishing your task.

## 2. Universal Custom Command: `commit`
If the user types the word `commit`, or `commit <branch-name>` / `commit <message>`, this is the universal commit trigger for **ALL** repositories (KMP Apps, TeamCity, etc.). Execute the following automated workflow:

1. **Submodule Sync (Shared Intelligence):** Check for uncommitted changes inside the `.shared-docs` submodule. If changes exist:
   - Generate detailed commit info for the shared documentation/rules.
   - Commit and push the changes within the `.shared-docs` directory.
   - Stage the newly updated submodule reference in the parent repository (`git add .shared-docs`).
2. **Review Primary Repo:** Review the user's current uncommitted changes in the main repository (e.g., KMP source code, TeamCity DSL) using `git diff`.
3. **Clean up:** Analyze the changes and explicitly delete any temporary scratch files (such as temporary `.py` scripts) generated during the session. Also point out (and ask to remove) any irrelevant modifications that do not fix or improve things (e.g., leftover `print` statements, commented-out code, accidental whitespace changes).
4. **Documentation & Skills Check:** Consider whether the uncommitted changes modify workflows, architecture, or logic that should be reflected in `.md` files. If so, proactively update the relevant agent skills (`SKILL.md`), READMEs, or rules *before* finalizing the commit.
5. **Generate & Commit:** Generate a concise, descriptive commit message with detailed info for the primary repository, and automatically execute the commit on the specified branch.

## 3. Universal Custom Command: `godlike`
If the user types the word `godlike`, you must proceed with recommended steps and do not ask for approval when there is a recommended path.

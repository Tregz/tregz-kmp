# Agent Workflow & Custom Commands

## 1. Proactive Rule Maintenance
**Agents must proactively maintain the agent rules in `.agents/`.**
Developers should not have to manually remember to update documentation. If you (the Agent) resolve a complex CI/CD issue, establish a new architectural pattern, resolve a code signing conflict, or write a new custom script, you MUST proactively update the relevant markdown files in `.agents/rules/` (or create a new one) *before* finishing your task.

## 2. Universal Custom Command: `commit`
If the user types the word `commit`, or `commit <branch-name>` / `commit <message>`, this is the commit trigger for this repository. Execute the following automated workflow:

1. **Review Changes:** Review the user's current uncommitted changes in the main repository (e.g., KMP source code) using `git diff`.
2. **Clean up:** Analyze the changes and explicitly delete any temporary scratch files (such as temporary `.py` scripts) generated during the session. Also point out (and ask to remove) any irrelevant modifications that do not fix or improve things (e.g., leftover `print` statements, commented-out code, accidental whitespace changes).
3. **Documentation & Skills Check:** Consider whether the uncommitted changes modify workflows, architecture, or logic that should be reflected in `.md` files. If so, proactively update the relevant agent skills (`SKILL.md`), READMEs, or rules *before* finalizing the commit.
4. **Symlinks Check:** Verify that `.claude/CLAUDE.md`, `.antigravity/rules/GEMINI.md` (both linking to `.agents/rules/AGENTS.md`) and `.claude/skills` (linking to `.agents/skills`) resolve. Fix any broken link.
5. **Generate & Commit:** Generate a concise, descriptive commit message with detailed info for the primary repository, and automatically execute the commit on the specified branch.

## 3. Universal Custom Command: `godlike`
If the user types the word `godlike`, you must proceed with recommended steps and do not ask for approval when there is a recommended path. It never overrides explicit constraints in a prompt (e.g. "do not commit", safety rules) and does not imply `commit`.

## 4. Universal Custom Command: `deep`
If a prompt starts with the word `deep` used as a standalone modifier (e.g. `deep audit the quiz site`), apply this method to the rest of the prompt.

- **Trigger guard**: treat `deep` as the trigger only when it is a leading directive. If it is part of a technical phrase (`deep link`, `deep copy`, `deep nesting`, `deep clone`, `deep merge`, `deep sleep`), it is **not** the trigger: handle the prompt normally. If still ambiguous, do not trigger and ask in one short line.
- **Inventory first**: list every file/page/module in scope before analysing; never sample.
- **One pass per check**: run each audit, skill, or guide separately (use parallel subagents when available) instead of one blended pass.
- **Evidence only**: verify every finding with a quoted `file:line`; drop anything unconfirmed.
- **Report everything confirmed**: no top-N cut-off, include low-severity findings, grouped in a table (finding, severity, file:line, fix, source check).
- **Coverage section**: state which files and checks were covered, and which were skipped and why. Finish only when every inventoried item is checked.
- **Report only** for audits and reviews: do not edit code until the user approves the fixes.

## 5. Automated Workflow Determination

Agents must automatically evaluate task context and select the corresponding workflow without waiting for manual command keywords:

### A. Claude Workflow (Dual-Engine / Auto-Handoff)
Automatically engage the Claude workflow (`model-scaling-and-handoff.md`) under any of the following conditions:
- **Non-Trivial Coding & Verification**: For multi-file refactoring, substantial feature implementations, or running/debugging test suites (Gradle/compiler loops): Gemini handles deep AST research, verifies architectural constraints, and produces a lean roadmap in `.agents/roadmaps/`; then automatically hands off to Claude Code CLI (`claude -p --permission-mode acceptEdits`) to execute edits and run verification tests.
- **Thrashing & Failure Escalation**: If a bug fix or test fails $\ge 2$ consecutive attempts (user reports "still not working" or repeated build failures), STOP guessing in Gemini. Automatically escalate to Claude Code CLI for an independent second opinion and resolution without asking for permission.
- **Service Degradation Fallback**: If Gemini API experiences severe latency, timeouts, or continuous 5xx errors, bypass the Gemini phase and route tasks directly to Claude Code CLI.
- **Explicit Transitions**: Prompt contains unified delimiters (`[SWITCH_TO: claude-code]`, `>>> Claude Code:`, `--claude-code`) or natural language handoff instructions.

*Skip condition*: Keep single-file edits, trivial syntax or string fixes, read-only queries, documentation changes in the current agent.

### B. Standard Specialized Workflows
- **Commit Workflow (`commit`)**: Automatically run on `commit` keyword or explicit commit requests; executes diff review, scratch file cleanup, docs check, symlink verification, and commit.
- **Deep Audit Workflow (`deep`)**: Automatically run when a prompt starts with `deep`; executes full inventory, isolated checks, quoted `file:line` verification, and report-only output.
- **Isolated Worktree Workflow**: Automatically run for all automated maintenance, cron jobs, or background scripts touching git branches (`git worktree add`).
- **Context Hygiene Workflow**: Automatically evaluate session length and trigger the boundary advisory at $\ge 15-20$ turns or upon milestone completion.


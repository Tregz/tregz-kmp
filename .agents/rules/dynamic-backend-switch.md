# Dynamic Backend Switch (Gemini $\rightarrow$ Claude Code)

Combining the strengths of **Gemini** (deep multi-file semantic research, wide context analysis, architectural planning) and **Claude Code** (fast localized refactoring, agentic tool loops, compiler-driven test resolution) yields superior velocity and accuracy.

## Policy: Proactive Auto-Handoff
For non-trivial coding tasks (multi-file refactors, feature implementations, or running verification test suites):
1. **Phase 1 (Gemini / Antigravity)**:
   - Perform deep codebase research and analyze invariants.
   - Author an implementation roadmap artifact in `.agents/roadmaps/<YYYYMMDD_HHMMSS>_<task>.md`.
2. **Phase 2 (Claude Code CLI)**:
   - Evaluate token headroom and execute edits and test verification via Claude Code CLI (`/Users/Jerome/.local/bin/claude -p --permission-mode acceptEdits`).
   - If Claude quota is unavailable or exhausted, fall back to executing directly in Gemini.
3. **Model Tier Scaling**:
   - Dynamically scale between Gemini Flash (fast/medium effort) and Gemini Pro (high effort) for deep architectural root-cause synthesis whenever an issue encounters repeated test/build failures (>2 cycles), low path validity (<60%), or complex concurrency bugs, de-escalating back to Flash/Claude Code for mechanical execution.

## Mid-Sentence Transition Delimiters
Recognize and honor mid-sentence transitions in unified prompts:
- Delimiters: `[SWITCH_TO: claude-code]`, `>>> Claude Code:`, `| Claude Code:`, `=> Claude Code:`, `--claude-code`.
- Natural transitions: e.g. *"...research X and write a roadmap, then hand off to Claude Code to implement..."*.

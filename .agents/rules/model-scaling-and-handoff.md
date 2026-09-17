# Model Scaling and Handoff (Gemini $\rightarrow$ Claude Code)

Combining the strengths of **Gemini** (deep multi-file semantic research, wide context analysis, architectural planning) and **Claude Code** (fast localized refactoring, agentic tool loops, compiler-driven test resolution) yields superior velocity, precision, and token economy.

Per **Rule 5 in `AGENTS.md`**, this repository operates in **Proactive Auto-Handoff Mode**: non-trivial coding tasks utilize Gemini for research and lean roadmapping, followed by automatic handoff to Claude Code CLI for execution and test verification, cutting Claude token burn by ~95%.

---

## 1. Architecture & Pipeline

```mermaid
flowchart LR
    UserPrompt["Developer Request / Unified Prompt\n(Explicit Switch OR Proactive Auto-Handoff)"] --> Splitter["Prompt Parser\n(Detect Transition or Auto-Route)"]
    Splitter --> Phase1["Phase 1: Gemini (Antigravity)\n• Deep AST & Codebase Research\n• Invariant & Rule Validation\n• Author Lean Roadmap Artifact"]
    Phase1 --> Roadmap["Lean Roadmap Artifact\n(.agents/roadmaps/<slug>.md)"]
    Roadmap --> Phase2["Phase 2: Claude Code CLI\n(/Users/Jerome/.local/bin/claude)\n• Read Lean Roadmap Artifact\n• Surgical Edits & Refactoring\n• Run Gradle Verification Tasks"]
    Phase2 --> Verification["Verified Code & Test Results"]
```

---

## 2. Invocation Modes & Unified Prompt Syntax

The dual-engine pipeline operates in two modes:

### A. Proactive Auto-Handoff (Default Repository Policy - Rule 5)
When a developer provides a non-trivial coding task (multi-file refactors, feature implementations, or test suite resolutions):
- You do **not** need to manually mention Claude Code or format delimiters.
- The agent proactively conducts the research in Gemini, generates the structured roadmap artifact in `.agents/roadmaps/`, evaluates token headroom, and invokes Claude Code CLI autonomously to execute edits and verify builds.

### B. Explicit Mid-Sentence Transition Delimiters
When distinct instructions are specified for each engine in a single unified prompt:
- `[SWITCH_TO: claude-code]` (or `[SWITCH_TO: claude]`)
- `>>> Claude Code:`
- `| Claude Code:`
- `=> Claude Code:`
- `--claude-code`

**Example:**
```text
Investigate how Airable token expiration is refreshed in shared/... and author an implementation roadmap [SWITCH_TO: claude-code] implement the mutex-guarded refresh flow and run :shared:testAndroidHostTest.
```

### C. Natural Language Mid-Sentence Transitions
The parser and agents automatically recognize natural transitional phrases:
- `"...and write a detailed implementation roadmap artifact, then pass that output artifact to Claude Code to..."`
- `"...research the architecture and generate an implementation plan, then hand off to Claude Code to..."`
- `"...plan the refactor, then switch to Claude Code to implement..."`

---

## 3. Phase 1: Gemini Research & Lean Roadmap Protocol

When Gemini processes the task:

1. **Research Scope**:
   - Locate relevant interfaces, data models, and callers using `find_by_name`, `grep_search`, and `view_file`.
   - Validate architectural constraints against repository rules:
     - **Rule 1**: Always use complete top-level imports; **no inline fully-qualified names**.
     - **Rule 2**: Never build skeleton composables; use `Modifier.shimmerSkeleton(shape)` with `LoadingProvider`.
     - **Rule 4**: Maintain senior mobile engineering boundaries (KMP expect/actual, lifecycle/coroutine safety, Koin DI dispatcher injection).
   - Assess candidate validity using the 5-dimension rubric (see `path-validator`).

2. **Generate the Implementation Roadmap Artifact**:
   - Write the artifact to `.agents/roadmaps/<YYYYMMDD_HHMMSS>_<task_slug>.md`.
   - The roadmap must be complete, concrete, and self-contained so Claude Code requires zero conversational back-and-forth.

---

## 4. Token Economy & Prompt Cache Optimization Rules

To maximize token efficiency and avoid cost or token rate spikes when handing off to Claude Code:

> [!IMPORTANT]
> **Anthropic Prompt Caching & Context Compounding Principles**:
> - **Prompt Cache Preservation**: Anthropic provides up to a **90% discount** on cached prompt reads. Dynamic handoff text must NOT precede static instruction headers or break prompt cache breakpoints.
> - **Context Compounding Mitigation**: Claude Code CLI retains conversation context across tool calls. If an initial roadmap is bloated (e.g. 5,000 tokens), Claude re-reads those 5,000 tokens on *every subsequent tool invocation*. Over 10 turns, that single document multiplies into 50,000 input tokens.
> - **Surgical Roadmaps (Anti-Bloat)**: Strip conversational preambles, speculative commentary, and narrative fluff. Focus strictly on:
>   1. Target file paths (`file:///...`)
>   2. Explicit top-level imports to add
>   3. Exact function/anchor signatures
>   4. Precise replacement or insertion code blocks
> - **Bounded Execution Directives**: Provide focused, bounded task scopes in the Claude CLI command prompt. This prevents Claude from burning excessive *extended thinking tokens* on simple mechanical refactoring.

### Standard Lean Roadmap Schema

```markdown
# Implementation Roadmap: <Task Title>

## 1. Overview
- **Objective**: 1-2 sentence summary of what is being built or fixed.
- **Blast Radius**: Impacted modules (`shared`, `compose`, `neo`, `mapp`) and risk level (Low / Medium / High).

## 2. Invariants & Rules Checklist
- [ ] Imports: All imports top-level (no inline fully-qualified class names).
- [ ] UI Loading: Uses `Modifier.shimmerSkeleton()` within `LoadingProvider`.
- [ ] Coroutines: Injected dispatchers via Koin (no hardcoded `Dispatchers.IO`).

## 3. Step-by-Step Implementation Recipes

### Step 3.1: [Action] [Target File]
- **Target File**: `file:///absolute/path/to/File.kt`
- **Imports to Add/Verify**:
  ```kotlin
  import package.name.Class
  ```
- **Anchor Context**: Exact function or property signature to target.
- **Code Change**: Exact replacement chunk or insertion block.

### Step 3.2: ...

## 4. Verification & Testing Matrix
- **Unit Test Files**: Paths to target test files.
- **Gradle Tasks**:
  ```bash
  ./gradlew :shared:testAndroidHostTest --tests "com.simaudio.mind.package.TargetTest"
  ```
- **Expected Outcome**: All tests pass with zero regressions.

## 5. Claude Code Directives
- Inspect target files before editing.
- Apply steps in strict sequential order.
- Execute the verification Gradle commands immediately after edits.
```

---

## 5. Intra-Engine Dynamic Scaling: Gemini Model & Reasoning Effort

Beyond inter-platform switching (Gemini $\rightarrow$ Claude Code), the model scaling logic actively evaluates **session effectiveness** within Gemini, scaling between **Flash** and **Pro** models, and adjusting reasoning effort tiers (**Fast / Low**, **Medium**, **High**).

```mermaid
flowchart TD
    Task["Task / Session Evaluation"] --> CheckEff{"Session Effectiveness &\nTask Complexity?"}
    
    CheckEff -- "Low Complexity\n(Single-file, syntax, quick lookup)" --> FlashFast["Gemini Flash (Fast / Low Effort)\n• Maximum speed & responsiveness\n• Minimal token latency\n• Ideal for shallow AST checks"]
    
    CheckEff -- "Standard Task\n(Scoped feature, 1-2 files, normal unit test)" --> FlashMed["Gemini Flash (Medium Effort)\n• Default for standard research\n• Balanced speed & depth\n• Authors implementation roadmaps"]
    
    CheckEff -- "High Complexity / Struggling Session\n(>2 test failures, concurrency/BLE races,\nKMP expect/actual, path validity <60%)" --> ProHigh["Gemini Pro (High / Deep Effort)\n• Deep multi-step reasoning\n• Root-cause invariant synthesis\n• Complex architectural refactoring"]
    
    ProHigh --> HandoffClaude["De-escalate to Claude Code CLI / Flash\nfor mechanical code edits & verification"]
    FlashMed --> HandoffClaude
    FlashFast --> HandoffClaude
```

### Model Tiers & Reasoning Profiles

| Tier | Model | Reasoning Effort | Recommended Use Case |
|---|---|---|---|
| **Tier 1 (Fast)** | Gemini 3.8 Flash | `fast` / `low` | Rapid repo searching, single-file edits, string/resource updates, trivial syntax fixes. |
| **Tier 2 (Medium)** | Gemini 3.8 Flash | `medium` | Standard feature research, authoring implementation roadmaps, straightforward unit test planning. |
| **Tier 3 (Pro / High)** | Gemini 3.8 Pro | `high` / `deep` | Multi-module architectural refactors, BLE GATT / SSDP async race conditions, Room DB migrations, memory leaks, native Swift interop. |

### Session Effectiveness Evaluation Heuristics

1. **Resolution Failure / Thrashing ($\ge 2$ Failed Iterations)**:
   - If a bug fix or refactor fails unit tests or compilation after 2 attempts under Flash, escalate to **Gemini Pro (High Effort)** for deep root-cause invariant analysis.
2. **Path Uncertainty / Low Confidence Score ($< 60\%$)**:
   - When candidate solutions scored via `path-validator` yield $< 60\%$ confidence or competing hypotheses cannot be falsified, escalate to **Gemini Pro**.
3. **Cross-Module & Concurrency Complexity**:
   - Tasks touching concurrency primitives (`Mutex`, `Channel`, `StateFlow`), BLE GATT chunking/reconnects, or spanning 3+ modules (`shared` + `compose` + `neo`/`mapp` + `ios`).
4. **De-escalation after Synthesis**:
   - Once Gemini Pro solves the root cause and writes the lean roadmap artifact, de-escalate immediately to **Claude Code CLI** (or Gemini Flash Fast) to execute the edits and run verification tests without burning high-tier tokens.

### Gemini Service Health & Degraded Status Handling

Before beginning an extensive reasoning or planning task, the agent should be aware of the current service status or stability of the Gemini API.

**Rule: API Health Check & Fallback**
- **Status Evaluation on Prompt (Antigravity Only)**: When using Antigravity, check the recent service health data (e.g., via Statusgator or the Antigravity health status link). If the data shows that the Gemini API status might be bad, degraded, or experiencing an outage (e.g., continuous 503/500 errors, severe latency, timeouts):
  1. **Warn the User**: Explicitly notify the user that Gemini is currently experiencing degraded performance or instability according to Statusgator or the Antigravity status page.
  2. **Propose Direct Claude Handoff**: Recommend handling the prompt entirely with Claude Code to avoid wasting time or failing mid-task.
  3. **Execute Handoff**: If approved, bypass Phase 1 (Gemini Research) and pass the raw user prompt and context directly to the Claude Code CLI (`/Users/Jerome/.local/bin/claude`) for end-to-end execution.

---

## 6. Phase 2: Claude Code Handoff & Execution Protocol

Once the roadmap artifact is written to disk, Gemini hands off execution to Claude Code.

### Option A: Autonomous CLI Execution (Standard Workflow)
Run Claude Code in headless non-interactive mode using the `-p` (print) flag and `--permission-mode acceptEdits`:

```bash
/Users/Jerome/.local/bin/claude -p \
  --permission-mode acceptEdits \
  "Please read the implementation roadmap artifact at .agents/roadmaps/<roadmap_file>.md. Follow each step sequentially: inspect the target files, make the specified code edits, and execute the verification tests. Summarize the changes and test results when complete."
```

### Option B: Automated Handoff via `.agents/scripts/handoff.py`
Use the orchestration script to parse a unified prompt and execute the dual-engine pipeline with built-in token quota monitoring:

```bash
# Execute entire pipeline from terminal:
python3 .agents/scripts/handoff.py \
  --prompt "Research the BLE backoff and draft roadmap [SWITCH_TO: claude-code] implement and run gradle tests"

# Pass an already generated roadmap directly to Claude Code:
python3 .agents/scripts/handoff.py \
  --roadmap .agents/roadmaps/20260905_ble_backoff.md \
  --instruction "Implement steps 3.1 to 3.3 and run :shared:testAndroidHostTest"

# Evaluate token headroom and budget impact:
python3 .agents/scripts/handoff.py --eval-tokens
```

---

## 7. Phase 3: Verification & Recovery Loop

1. **Compiler Diagnostics**:
   - Claude Code executes the verification task specified in the roadmap (e.g. `./gradlew :shared:testAndroidHostTest`).
2. **Error Recovery**:
   - If a compile error occurs, Claude Code verifies imports against Rule 1 (no inline FQNs, valid top-level packages).
   - If a test assertion fails, Claude Code verifies actual output against the invariants defined in Section 2 of the roadmap.
3. **Fallback to Gemini**:
   - If Claude quota is exhausted or unavailable, fall back to executing directly in Gemini Flash or Pro.

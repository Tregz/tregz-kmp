# Path Validity & Confidence Assessment

When tackling complex bugs, architectural choices, or ambiguous issues, jumping straight into code changes often leads to trial-and-error thrashing—burning tokens and polluting the context window.

This rule provides a **lightweight, token-efficient heuristic rubric** to estimate the **validity probability** of candidate paths *before* writing code.

---

## 1. When to Evaluate Path Validity

Evaluate candidate paths whenever:
- There are **2 or more plausible ways** to solve a problem (e.g. quick patch vs. architectural refactor vs. state model tweak).
- The root cause is not 100% verified (hypothetical bug source).
- The change touches high-impact shared infrastructure (Koin/di, Firebase sync, routing, auth).
- A proposed fix has potential cross-platform side-effects (Android vs. iOS vs. Web).

---

## 2. Token Budget Principles

- **Single-Pass Evaluation**: Score paths in the current prompt context using a lean table. Do not spawn subagents or multi-turn debates unless explicitly requested.
- **Targeted Falsification**: Before writing diffs, read *at most 1–2 critical files* to verify the core assumption. Disprove bad paths early.
- **Avoid "Blind Edits"**: Editing 5 files, failing a build, reverting, and trying again consumes thousands of tokens. Spending a brief check upfront to validate path probability yields massive net savings.

---

## 3. Probability Scoring Rubric

Evaluate candidate paths using these 5 weighted dimensions (Total: 100%):

| Dimension | Weight | Criteria |
|---|---|---|
| **1. Root Cause Alignment** | **30%** | Does this path fix the underlying invariant violation rather than masking symptoms or patching a downstream callsite? |
| **2. Architectural Fit** | **25%** | Does it honor KMP conventions, project structure rules, and clean separation of concerns? |
| **3. Blast Radius & Regressions** | **20%** | What is the probability of breaking downstream consumers or the opposite target platform? (Higher score = lower risk). |
| **4. Testability & Falsifiability** | **15%** | Can the fix be easily verified with a focused unit test? |
| **5. Implementation Simplicity** | **10%** | Fewest moving parts, minimal file diff, and least cognitive overhead for future maintainers. |

### Validity Probability Tiers:
- **$\ge 80\%$ (High Confidence)**: Recommended default path. Clear root cause, low blast radius, idiomatic KMP. Proceed with implementation.
- **$50\% - 79\%$ (Moderate Confidence / Viable Alternative)**: Needs an explicit *falsification check* (inspect 1 file/contract) or user confirmation before editing.
- **$< 50\%$ (Low Confidence / High Hazard)**: Antipattern, fragile workaround, or high regression hazard. Reject or present trade-offs to the user.

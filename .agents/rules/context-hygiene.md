# Context Hygiene & Session Boundary Guard

Long, monolithic conversation threads degrade AI coding performance. As chat transcripts accumulate dozens of turns, tool outputs, and superseded code iterations:
1. **Per-Turn Token Inflation**: Every subsequent prompt re-evaluates the massive accumulated transcript, burning tokens and slowing response latency.
2. **Attention Drift & Hallucination**: The model's attention diffuses over obsolete hypotheses and abandoned diffs, increasing the probability of regressions.
3. **Cross-Domain Pollution**: Switching topics carries irrelevant mental context into the new problem space.

## Trigger Heuristics & Thresholds
Evaluate session health and proactively advise starting a fresh conversation whenever **any** of the following conditions are met:
- **Turn Count**: $\ge 15 - 20$ turns. Context window is saturated with old tool calls and command outputs.
- **Task Milestone Completed**: Feature built, tested, and verified.
- **Topic / Module Pivot**: Switching subsystems (e.g. `quiz/` $\rightarrow$ `tremenz/` or `robbins/`).
- **Heavy Debug Loop**: $> 3$ iterative compile/fix loops.

## Standard Session Transition Advisory
When a trigger threshold is reached, append a clean, non-intrusive Context Health Advisory at the end of the response:
- Link to the current session via `conversation://<conversation-id>`.
- Point to persisted roadmap or walkthrough artifacts in `.agents/roadmaps/`.
- Provide a clean resumption starter prompt for the next conversation.

# Daily Audit Scheduler & Unified Multiplatform Audit Catalog

This rule defines the autonomous daily audit scheduler specification, unified audit catalog (A1–A13), budget pacing protocols, fail-safe behaviors, and cron configurations for the Tregz repository.

---

## 0. Hard Safety & Operational Invariants

1. **Read-Only Invariant in Scheduled Runs**: Automated unattended runs are strictly read-only: no edits to the repository, no commits, no pushes, no git history rewrites, no key rotation or deletion, no Firebase deploys, and no package installs (`brew`, `npm`, `pip`). If a tool is missing, log `"needs install: <tool>"` and proceed. Nothing is written inside the repository; the budget file lives outside it (see 4.1).
2. **Workspace Isolation**: Never execute `git checkout` or switch branches inside the developer's primary workspace directory (prevents dirty stash clobbers). Create an isolated git worktree under `~/.tregz/audit-worktrees/<date>` on `origin/main`, execute all checks there, and clean up the worktree upon completion.
3. **External Reports & Locking**: Reports, ledgers, and logs live strictly outside the repo in a dedicated out-of-tree folder (`${ANALYTIC_DIR:-~/.tregz}/audit-reports/`). An exclusive run lock (`.lock`) containing PID and ISO-8601 timestamp must be acquired before starting. Locks older than 12 hours must be broken and logged as stale orphans.
4. **Zero Secret Leakage**: Never print, log, or persist credential values in reports. Report file path, line number, credential type, and a masked identifier only (e.g. `sk-ant-***`, `AIzaSy***`).
5. **Subscription & Billing Hard Stop**: Both providers (Gemini/Antigravity and Claude) operate on weekly subscriptions without overage.
   - Never enable paid usage, extra usage, API pay-as-you-go, or auto-top-up.
   - Unset `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, and `GOOGLE_API_KEY` in spawned processes to guarantee runs execute under subscription quotas only. For Claude CLI calls:
     ```bash
     env -u ANTHROPIC_API_KEY claude -p --model opus --permission-mode plan "<briefing>"
     ```
   - If a provider can only run with an API key, its budget for the day is 0.
   - Reaching a weekly limit or billing prompt immediately stops that provider for the rest of the run.
6. **Cadence & Resource Protection**:
   - Run **once a day, unattended (03:30 local time)**.
   - **Never run hourly**: Hourly runs churn the Gradle daemon, invalidate build caches, drain developer battery, and waste weekly token budgets.
7. **Execution Mode Separation**:
   - `godlike` does NOT imply `commit`. Autonomous scheduled tasks NEVER commit.
   - In scheduled unattended mode, audits are strictly report-only.
   - In manual / on-demand mode, if triggered with `godlike`, the agent may apply verified fixes directly in the working tree, but the user retains sole authority over `commit`.

---

## 1. Budget & Pace Protocol

### 1.1 Quota Pace Formula
- $L$ = `percentLeft` (share of weekly quota remaining, integer 0–100).
- $W$ = percentage of weekly window remaining:
  $$W = 100 \times \frac{\text{windowEndsAt} - \text{now}}{\text{windowDays} \times 24\text{h}}$$
- Surplus $S = L - W$:
  - If $S \le 0$: Quota used faster than time has elapsed — run 0 model audits.
- Spendable quota:
  $$\text{Spendable} = S - \text{reservePercent}\quad (\text{default reserve}: 15\%)$$
- Hard floor: If $L \le \text{reservePercent}$, that provider is completely OFF for the entire run.
- Days left:
  $$\text{daysLeft} = \max(1, \lceil\text{days until windowEndsAt}\rceil)$$
- Daily budget:
  $$\text{todayBudget} = \min\left(\frac{\text{spendable}}{\text{daysLeft}}, 20\right)$$
- **Use-it-or-lose-it**: If $\text{daysLeft} \le 1$ and $\text{spendable} > 0$, $\text{todayBudget} = \text{spendable} - 3$.

### 1.2 Fail-Safe Matrix & Exception Behaviors

| Trigger Scenario | Scheduled Task Behavior | On-Demand / Interactive Behavior |
|---|---|---|
| **Stale Budget File (>12h old)** | Unless `bypassPacing: true`, `todayBudget` = 0%. Write `skipped: pace/unknown budget` to `ledger.md` and stop immediately. Withhold T0 tool audits to prevent unattended daemon churn. When `bypassPacing: true`, proceed with standard daily cadence. | Warn user. Prompt for fresh usage readout or accept explicit bypass command. |
| **Both Providers at 0% Budget** | Unless `bypassPacing: true`, hard stop. No audits executed. Lock released. | Run T0/T1 tool-only passes if explicitly requested with `ignore-budget`. |
| **Short Rolling Limit (5h throttle)** | Non-fatal checkpoint. Pause execution and set timer if reset is $\le 6\text{h}$; resume from checkpoint. | Report wait time to user; yield control. |
| **Weekly Limit / Billing Prompt** | Provider marked exhausted for remainder of run. Never retry past weekly limits. | Warn user; fall back to alternative provider. |
| **Single Provider Outage** | Unaffected provider continues with its own daily allocation. Tasks requiring the down provider (e.g. Opus for safety) are marked `"LOWER CONFIDENCE (unverified)"`. | Inform user of single-provider fallback. |
| **Manual / Headroom Bypass (`bypassPacing: true`)** | If `audit-budget.json` contains `"bypassPacing": true` (e.g. ample token headroom) or command begins with `deep --all-quota`, bypass $S$, reserve floors, and stale file halts while strictly retaining API-key and billing guards. | Permitted when token usage is not constrained. |

> [!WARNING]
> **Stale Usage & Fail-Safe Blocking**: When `bypassPacing` is `false` (fail-safe active), note that token usage metrics in `audit-budget.json` are not always up to date. If the snapshot becomes older than 12 hours (e.g. if the external Claude refresher job is idle or Gemini quota is `null`), the fail-safe trigger will evaluate `todayBudget = 0%` and completely block all scheduled audits from running. Keep `bypassPacing: true` enabled as long as weekly token headroom is ample.

---

## 2. Unified Multiplatform Audit Catalog

Costs represent initial percentage estimates of one provider's weekly quota (T0 = Tool-only, S ~1–2%, M ~3–6%, L ~8–15%, XL ~15%+). Update with measured rolling averages from `ledger.md`.

| ID | Audit Name | Scope & Verification Commands | Cadence | Cost | Mode |
|---|---|---|---|---|---|
| **A1** | **Repo & Secrets Hygiene** | `gitleaks git`, uncommitted binaries (`find . -size +50k`), `.gitignore` invariants, worktree and permission file leak scans | Daily | T0 | Normal |
| **A2** | **Dependency CVEs & Updates** | `osv-scanner -r .`, Gradle dependency updates, `gradle/libs.versions.toml` drift | Weekly | T0 | Normal |
| **A3** | **Static Analysis & Lint** | Android Lint (`./gradlew :<module>:lintDebug`), detekt, ktlint, compiler warnings | Weekly | T0+S | Normal |
| **A4** | **i18n & Resource Strings** | Missing translations (`values/` vs `values-fr/`, `values-de/`), invalid format specifiers | Weekly | S | Normal |
| **A5** | **Build & Test Verification** | `./gradlew test --daemon`, Compose multiplatform tests, iOS simulator compilation | Daily | S-M | Normal |
| **A6** | **Commit Regression Review** | Security & correctness review of git commits since the last run | Daily (if commits) | M | Normal |
| **A7** | **Audio & DSP Safety** | PCM sample clamping bounds `[-32768, 32767]`, volume limiter invariants, audio session lifecycle, clipping prevention | Monthly | L | **Deep** |
| **A8** | **Concurrency & Scopes** | Zero unconfined `GlobalScope`, structured coroutine scoping (`coroutineScope`, `SupervisorJob`), Main thread containment | Bi-weekly | L | **Deep** |
| **A9** | **Cloud & Trust Boundaries** | `firestore.rules` authenticated UID binding, Cloud Functions regex validation, cleartext traffic disabled, unexported components | Bi-weekly | L | **Deep** |
| **A10** | **KMP & Native Target Parity** | `expect`/`actual` parity, XCFramework `bundleId` linker options, `@Throws(Exception::class)`, Kotlin/JS compilation | Weekly | M | **Deep** |
| **A11** | **Material 3 & Compose A11y** | Android 15 `enableEdgeToEdge()`, M3 tokens (typography, shapes, colors), 48dp touch targets, selectable row semantics (`Role.RadioButton`) | Weekly | M | Normal |
| **A12** | **Architecture Invariants** | Package sizing ($\le 10$ files per folder), unique initial letter conventions for sibling packages, no `utils`/`helpers` dumping grounds | Monthly | S | Normal |
| **A13** | **Documentation Drift** | Cross-check `AGENTS.md`, `CLAUDE.md`, `environment/README.md` and module READMEs vs disk reality, rule symlinks, version catalog drift | Monthly | S | Normal |
| **A14** | **Mutation Testing** *(Optional)* | Mutation testing on critical security/safety classes. Run only if `spendable >= 30` and A5 passed this week. | Monthly | XL | **Deep** |
| **A15** | **Runtime Leak & StrictMode** *(Device)* | StrictMode and LeakCanary runtime inspection. Run ONLY if `adb devices` reports an active device. | Monthly | L | Normal |
| **A16** | **Code Smells & Refactoring** | Audit against Fowler code smells, Primitive Obsession, Feature Envy, Long Parameter Lists, and behavior-preserving refactoring safety (`refactoring-audit` skill) | Monthly | M | Normal |

### 2.1 Score and Pick Algorithm
$$\text{Priority} = \frac{\text{staleness} \times \text{risk} \times \text{changeImpact}}{\text{cost}}$$
- **Staleness**: $\min(3, \text{days since last run} / \text{cadence})$; never run = 3.
- **Risk weighting**: A7, A9 = 3; A8 = 2.5; A1, A6, A10, A11 = 2; others = 1.
- **Change impact**: 2 if files in scope changed since commit recorded in ledger; 1 if unchanged; 0.2 if not due and nothing changed.
- **Selection limits**:
  - At most 4 audits per day.
  - At most ONE L or XL audit per day unless $\text{spendable} \ge 30$.
  - Alternation: After an L-heavy day, prefer T0/S/M on the following day.

### 2.2 Deep Mode Protocol (A7, A8, A9, A10, A14)
When running deep audits:
1. Prompt starts with the standalone trigger `deep`, e.g. `"deep audit concurrency in <scope>"`.
2. **Inventory First**: Enumerate every file and line count in scope before analyzing. Never sample.
3. **One Pass Per Check**: Run separate passes per invariant.
4. **Evidence Only**: Require verified, quoted `file:line` citations. Drop unconfirmed findings.
5. **Coverage Section**: Explicitly list all checked files, skipped files, and reasons.
6. **Cost Pacing**: If the pre-run estimate exceeds today's budget, slice by module and run across consecutive days.

---

## 3. Provider Role Assignment

- **Gemini (Flash / Pro via Antigravity)**:
  - Deep inventory scanning and plumbing passes (A1, A2, A3, A4, A5, A10, A11, A12, A13).
  - External report compilation, roadmap syncing, and ledger tracking.
- **Claude (Sonnet / Haiku via CLI)**:
  - Mid-tier code review and KMP compiler warnings analysis.
- **Claude (Opus via CLI)**:
  - High-precision safety judgements: Audio/DSP safety (A7), Concurrency & Scopes (A8), Security & Trust boundaries (A9), and toolchain internals.
  - Brief Opus with concrete file:line evidence using `--permission-mode plan`. Never auto-accept edits in unattended runs.

---

## 4. Operational Runbooks & Task Configurations

### 4.1 Scheduled & On-Demand Configurations
- **Cadence**: Daily at 03:30 local time (`30 3 * * *`).
- **Target Repo**: the repository root
- **Budget File**: `~/.tregz/audit-budget.json`
- **Target Branch**: `origin/main`
- **Worktree**: `~/.tregz/audit-worktrees/<date>`
- **Reports**: `${ANALYTIC_DIR:-~/.tregz}/audit-reports/` (`latest.md`, `ledger.md`, `<date>_<audit-id>.md`).
- **Lockfile**: `${ANALYTIC_DIR:-~/.tregz}/audit-reports/.lock`

#### Tregz Scheduled Cron Prompt (Unattended)
```text
You are the autonomous daily audit scheduler for the Tregz repository (KMP repo: :quiz:android, :quiz:compose, :quiz:shared, :learning, :miksing, :polyglot, :robbins, :tremenz:android, :tremenz:shared, ./functions, ./ios). You run once a day, unattended, in Antigravity as Gemini.
Read first: .agents/rules/agent-workflow-commands.md; .agents/rules/daily-audit-scheduler.md. Prefix shell commands with rtk.

Execute today's audit cycle following the Daily Audit Scheduler rules:
1. SAFETY INVARIANTS: Run strictly READ-ONLY. Never commit, push, or edit repository files. Never switch branches in the primary workspace; create an isolated git worktree under ~/.tregz/audit-worktrees/<date> on origin/main and remove it upon completion. Acquire ~/.tregz/audit-reports/.lock.
2. BUDGET & PACE: Read ~/.tregz/audit-budget.json. Calculate L, W, S, spendable, and todayBudget. Enforce fail-safes: unless bypassPacing is true, if budget is stale (>12h) or spendable <= 0, log 'skipped: pace/unknown budget' to ~/.tregz/audit-reports/ledger.md and stop. When bypassPacing is true, proceed with daily audit selection.
3. SELECT AUDITS: Score and select audits from the unified catalog (A1–A13), focusing on Tregz modules:
   - A1 Repo & Secrets Hygiene (T0)
   - A2 Dependency CVEs (T0)
   - A3 Static Analysis & Lint (T0+S)
   - A4 i18n & Resource Strings (S)
   - A5 Build & Test Verification (./gradlew test) (S-M)
   - A6 Commit Regression Review (M)
   - A7 Audio & DSP Safety (clamping [-32768, 32767] in :miksing) (L, Deep)
   - A8 Concurrency & Scopes (zero GlobalScope in :polyglot, :tremenz) (L, Deep)
   - A9 Cloud & Trust Boundaries (functions/index.js regex, firestore.rules UID binding) (L, Deep)
   - A10 KMP & Native Parity (quiz/shared bundleId, expect/actual) (M, Deep)
   - A11 Material 3 & Android 15 Edge-to-Edge (enableEdgeToEdge in MainActivity, M3 tokens) (M)
   - A12 Architecture Invariants (folder sizing <= 10 files, no utils/helpers) (S)
   - A13 Documentation Drift (AGENTS.md, module tables, symlinks) (S)
4. EXECUTE & RECORD: Execute selected audits. For critical judgements, call Claude Opus CLI in plan mode. Write findings to ~/.tregz/audit-reports/<date>_<audit-id>.md. Append records to ledger.md and compile ~/.tregz/audit-reports/latest.md. Clean up the worktree and release the lock.
```

#### Tregz On-Demand Workflow Prompt (`deep` + `godlike`)
```text
deep audit the Tregz codebase across modules (:quiz, :learning, :miksing, :polyglot, :robbins, :tremenz, functions, ios) and remediate findings in godlike mode.
Read first: .agents/rules/agent-workflow-commands.md; .agents/rules/daily-audit-scheduler.md. Prefix commands with rtk.

Execution guidelines:
1. DEEP DIRECTIVE: Inventory all files in scope first. Run one pass per catalog check (A1 through A13). Quote verified file:line evidence for every finding. Include a complete coverage section.
2. GODLIKE REMEDIATION: You may apply verified fixes and refactorings directly to non-conforming files without stopping for interactive confirmation.
3. COMMIT SAFETY: Autonomous runs NEVER commit. The user retains sole commit authority via the explicit 'commit' command.
4. AUDIO & CONCURRENCY GUARDS: Never weaken audio sample clamping or coroutine lifecycle safety.
```

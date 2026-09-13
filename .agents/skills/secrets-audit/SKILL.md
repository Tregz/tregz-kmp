---
name: secrets-audit
description: Audit and fix how a project stores API keys and secrets across Android, iOS, web bundles and Firebase. Use when reviewing env/secrets handling, deciding whether a value is a real secret or a public identifier, hunting leak paths before a public release, rotating an exposed key, or adding a new credential to a multiplatform project.
---

# Secrets & Env Audit

You cannot hide a secret inside a client you ship. Anything packaged into an APK, IPA or JS bundle is readable by whoever holds it, and no amount of obfuscation changes that.

So the goal is never concealment. It is:

1. Shrink the set of values that are genuinely secret.
2. Prove where each remaining one travels.
3. Close the paths by which it escapes into version control or a public artifact.

Work the phases in order. Phase 3 is where the real findings are, and it depends on Phase 2 being right.

## 1. Inventory

Enumerate every credential-shaped value and what reads it, before judging any of it.

```bash
# Credential-shaped literals. Covers both Google key formats — see the note below.
grep -rniE 'AIza[0-9A-Za-z_-]{35}|AQ\.[0-9A-Za-z_-]{20,}|sk-ant-|sk-[A-Za-z0-9]{20,}|ghp_|github_pat_|"private_key"|BEGIN [A-Z ]*PRIVATE KEY' . \
  | grep -vE '/build/|/\.git/|node_modules|/\.gradle/'

# The plumbing that reads them.
grep -rniE 'getEnv|BuildConfig|buildConfigField|local\.properties|dotenv|process\.env|import\.meta\.env|objectForInfoDictionaryKey|DefinePlugin' . \
  --include='*.kt' --include='*.kts' --include='*.swift' --include='*.js' --include='*.ts' \
  | grep -vE '/build/|node_modules'
```

**Google API keys are no longer only `AIza...`.** Since 2026, AI Studio also issues keys prefixed `AQ.`. A scanner that greps only for `AIza` reports a clean repo while a live Gemini key sits in it. Match both.

Produce a table before continuing — value → what reads it → which platforms → where stored. You cannot classify what you have not enumerated.

## 2. Classify: secret or public identifier

This is the decision everything downstream rests on, and the one most often wrong.

**The rule: does the issuer publish this value in client configuration by design?**

| Public identifier — commit it | Real secret — never commit |
| --- | --- |
| Firebase Web/Android/iOS API keys | AI provider keys (Gemini, OpenAI, Anthropic) |
| OAuth client IDs, reversed client IDs | Service-account JSON, Admin SDK credentials |
| Project / app / messaging-sender / measurement IDs | Third-party server API keys |
| Bundle IDs, package names | Signing keys, keystore passwords |

Public identifiers already ship in `google-services.json`, `GoogleService-Info.plist` and every web bundle. Google documents them as public. Hiding them buys nothing. What actually protects them is Security Rules, App Check, and OAuth redirect allowlists — if those are absent, no amount of key secrecy compensates.

**Why mixing the two categories is actively harmful.** Routing public identifiers through a "secrets" pipeline makes the pipeline *look* protective. The next real secret added inherits that false assurance and gets treated as adequately handled because it is "only gitignored." Keep the indirection narrow so it stays meaningful.

Actions:

- Public identifiers → plain committed constants in one named place.
- Real secrets → the env indirection, and nothing else goes there.

## 3. Trace every leak path

A gitignored source file proves nothing on its own. Check each path.

**a. Tracked build artifacts — check this first.** The highest-yield finding, and the one people miss, because the source file *is* correctly ignored.

```bash
git ls-files | grep -iE '\.(aab|apk|ipa|zip|jar|tar\.gz)$'
# For each hit, look inside:
unzip -l <artifact> | grep -iE 'assets|env|plist'
grep -aoE 'AIza[0-9A-Za-z_-]{35}|AQ\.[0-9A-Za-z_-]{20,}' <artifact> | sort -u
```

Gitignoring an env file is void if a committed artifact embeds it. Add `*.aab`, `*.apk`, `*.ipa` and release output directories to `.gitignore`.

**b. Per-module gitignore drift.** In multi-module repos each module carries its own `.gitignore`, and they fall out of sync. One module ignoring `webpack.config.d/env.js` says nothing about its sibling.

```bash
find . -name '.gitignore' -not -path '*/node_modules/*' -exec echo '--- {}' \; -exec cat {} \;
```

**c. Publicly served bundles.** Bundler inlining (`DefinePlugin`, `import.meta.env`, `NEXT_PUBLIC_`) writes the literal into JS that a web host serves to anyone. Grep the built output, and the deployed URL if it is live.

**d. Agent and tool permission history.** Files like `.claude/settings.local.json` and `keys/settings.local.json` record approved commands *verbatim*. A key passed as a `curl` argument is captured there, and that file is often tracked.

```bash
git ls-files | xargs grep -l 'AIza\|AQ\.' 2>/dev/null   # includes settings files
```

When isolating permission files, local environment variables, and packaging utilities into a centralized directory (e.g. `environment/settings.local.json`, `environment/.env`, and `environment/scripts/`), maintain a relative symlink for tool discovery (`.claude/settings.local.json -> ../environment/settings.local.json`). Furthermore, store generated secret backup archives directly inside `environment/` (e.g. `environment/<project>-secrets.zip`) rather than polluting the repository root. Ensure `.gitignore` explicitly covers the canonical secrets, symlinks, and zip archives (`environment/settings.local.json`, `.claude/settings.local.json`, `environment/.env`, `environment/*.zip`).

Pass secrets via a file or environment variable, never as a command-line argument:

```bash
KEY=$(sed -n 's/^MY_API_KEY=//p' path/to/env)   # keeps it off the command line
```

**e. Git history.** Once a secret has been committed, untracking it does not remove the blob. **Rotation is mandatory, not optional** — treat history exposure as disclosure, especially in a public repo.

**f. Logs and tests.** `println` of a key value lands in CI logs. Also check that test placeholders are not asserted tautologically — a test that sets `MY_KEY=MY_KEY` and asserts non-empty verifies nothing.

**g. Comments that claim a pipeline exists.** Treat any comment describing build-time substitution as a claim to verify, not a fact. Grep for the task or mechanism it names:

```bash
grep -rn '<taskNameFromComment>' --include='*.kts' --include='*.gradle' .
```

A comment reading *"substituted at build time by the `processResources` task, which reads local.properties — do not hardcode"* sitting directly above a hardcoded key means the task was never written or was deleted. The comment then actively misleads every later reader into assuming protection that was never there.

## 4. Verify each platform actually resolves

An env pipeline can be entirely dead and fail **silently**, especially where the failure returns `""` instead of throwing. Never infer from the presence of code that a value arrives. Run the command and read the value.

| Platform | Verify with |
| --- | --- |
| Android assets / dotenv | `unzip -p <artifact> base/assets/env` |
| Android BuildConfig | `grep -r 'MY_KEY' build/generated/source/buildConfig/` |
| iOS Info.plist + xcconfig | `xcodebuild -project X.xcodeproj -target T -configuration Debug -showBuildSettings \| grep MY_KEY` |
| JS bundle | `grep -oE 'AIza[0-9A-Za-z_-]{35}\|AQ\.[0-9A-Za-z_-]{20,}' build/.../main.js` |

**The iOS trap specifically.** An xcconfig is inert unless the project references it. Check that `baseConfigurationReference` is set on the target's build configurations, and that the key is declared in `Info.plist` as `$(MY_KEY)`. A gitignored xcconfig absent from the pbxproj yields empty strings on every build, forever, with no error. Validate edits with `plutil -lint Info.plist project.pbxproj`.

## 5. Decide placement, proportionally

Work down the ladder:

- **Public identifier** → committed constant. Finished.
- **Real secret, server-side only** → secret manager or functions config. Finished.
- **Real secret a shipped client must send** → accept that it is extractable, then:
  - **Always:** rotate; restrict the key to the single API it needs; cap its quota so abuse degrades instead of escalating; gitignore it and commit a `.example` template beside it.
  - **Proxy it when** billing is attached, the value grants privileged data access, or abuse is plausible at your user scale.
  - **Do not proxy when** the project is free and unbilled and quota exhaustion is the entire failure mode. Write down the trigger that should change the answer — usually "before public launch" or "when billing is enabled" — so the deferral is a decision rather than an oversight.

**Obfuscation is not a boundary.** NDK storage, string encryption and R8 raise the effort to extract; they do not change the outcome. Enable R8 for release builds, and never count it as protection.

## 6. Guard before claiming done

Scan what git **would** commit, not merely what it tracks — new untracked files are the gap:

```bash
git ls-files --cached --others --exclude-standard -z \
  | xargs -0 grep -lE 'AIza[0-9A-Za-z_-]{35}|AQ\.[0-9A-Za-z_-]{20,}' 2>/dev/null
```

Use `-E`, not BRE alternation — `\|` is unreliable across BSD and GNU `grep`.

Then assert the split explicitly — every real secret IGNORED, every template TRACKABLE:

```bash
for f in <secret files> <example files>; do
  printf '%-50s ' "$f"
  git check-ignore -q "$f" && echo IGNORED || echo TRACKABLE
done
```

Finally: build the targets you touched, and confirm a `.example` exists for every gitignored env file so a fresh clone is reproducible.

## Platform reference

| Stack | Mechanism | Reaches client? | Trap |
| --- | --- | --- | --- |
| KMP | `expect`/`actual` over a `Secrets` interface | per-actual | one dead actual fails silently while others work |
| Android | `assets/` + dotenv | yes — plaintext asset | `unzip -p` reads it; ships in AAB |
| Android | `BuildConfig` field | yes — compiled constant | "not in source" ≠ not in APK |
| Android | `local.properties` → Gradle | only if piped into code | often defined and never read; dead config |
| iOS | xcconfig → `Info.plist` → `NSBundle` | yes — plist in bundle | inert without `baseConfigurationReference` |
| iOS | `GoogleService-Info.plist` | yes | public identifiers only; safe |
| Web | webpack `DefinePlugin` | yes — string literal in JS | served publicly by the host |
| Web | Vite `import.meta.env.VITE_*` | yes, if `VITE_`-prefixed | prefix is the whole opt-in |
| Web | Next `NEXT_PUBLIC_*` | yes, if prefixed | unprefixed stays server-side |
| Firebase | `google-services.json` | yes | public by design; commit it |
| Firebase | Functions secrets / params | no | correct home for real secrets |

## Red flags

| Thought | Reality |
| --- | --- |
| "It's gitignored, so it's safe." | Check whether a built artifact is tracked. |
| "It's in BuildConfig, not source." | BuildConfig constants are in the APK. |
| "This Firebase key leaked — rotate it." | It is public by design. Fix Rules and App Check instead. |
| "The env pipeline exists, so it works." | Run the verify command. Silent `""` is the common failure. |
| "I'll hide it in the NDK." | Effort, not a boundary. |
| "No `AIza` hits, so we're clean." | Google also issues `AQ.`-prefixed keys. |
| "I only need to scan tracked files." | Untracked-but-committable files are the gap. |
| "A comment says it's injected at build time." | Grep for the task. It may not exist. |

## Worked example

The audit this skill came from, on a public KMP repo shipping Android, iOS and web:

- Three of four values in the `Secrets` interface were public identifiers. Removing them shrank the code and made the one real secret legible.
- A release `.aab` had been tracked since the initial commit, embedding `assets/env` — so the gitignored Gemini key was public in git anyway. Rotation was mandatory.
- The iOS actual had never returned a value: its xcconfig was absent from the pbxproj, so `getEnv` returned `""` and the AI feature silently never worked on that platform.
- Validation `curl`s wrote the new key into tracked `.claude/settings.local.json` as approved-command history — caught only by the Phase 6 scan.
- A tracked `app.js` carried a comment claiming its key was injected at build time by a Gradle task that does not exist in the repo, ending "do not hardcode the real key here" — immediately above a hardcoded key.
- A retired fallback model, and a `try/catch` that could not have caught it because the constructor performs no network call.

# Learning — Coding Kata Android App

`learning` (`com.tregz.learning`, applicationId `com.tregz.learning.android`) is an Android app for practising coding katas. Each challenge comes with test cases, and the app runs a Kotlin or Java solution against them and shows which cases pass. It includes a reinforcement learning challenge, the multi-armed bandit, alongside classic algorithm exercises.

It is a Jetpack Compose app that targets Android only. Its multi-armed bandit kata is also published for the browser by the Café Coding site (see [coding/README.md](../coding/README.md)).

---

## 1. Layout

| Package | Contents |
|---|---|
| `data` | `Challenge`, `TestCase`, `Result` (serializable models) and `ChallengeRepository`, which holds the built-in challenges. |
| `engine` | `ChallengeEngine`, which runs a solution against a challenge's test cases. |
| `samples` | Reference solutions in Kotlin (`SampleSolutions.kt`) and Java (`TwoSumJava`, `MultiArmedBanditJava`), mapped by `SolutionRegistry`. |
| `ui` | `ChallengeListScreen`, `ChallengeDetailScreen`, `BanditChallengeScreen` and `ResultDashboard`, plus the Material 3 theme. |

### Challenges

| Challenge | Difficulty |
|---|---|
| Two Sum | Easy |
| Palindrome Number | Easy |
| Roman to Integer | Easy |
| Multi-Armed Bandit RL | Medium |

`src/webMain/resources/kata.html` is a copy of the browser version of the bandit kata. The published copy lives in `coding/`. No build serves this one.

---

## 2. How It Works

1. **Navigation**: `MainActivity` uses Navigation 3 with a list-detail scene strategy. On a wide screen, the challenge list and the selected challenge appear side by side. On a phone, they appear one after the other.
2. **Running a solution**: `ChallengeEngine.execute` loads the solution class by name through reflection. It calls the solution's one-argument method once per test case and compares the output with the expected value.
   - Simulation challenges such as the bandit report `PASS` or `FAIL` on the first line of their output, followed by details.
3. **Safety**: `ChallengeEngine.executeSafely` runs the solution on `Dispatchers.Default` with a 10-second timeout.
   - A solution that loops forever cannot freeze the UI, and the caller always gets a timeout result.
   - Exceptions, missing classes and `LinkageError` (for example, a class stripped by R8) become failed results instead of crashes.

---

## 3. Build & Test

```bash
./gradlew :learning:assembleDebug
./gradlew :learning:testDebugUnitTest
```

`ChallengeEngineTest` runs a Java solution and a Kotlin solution through the engine, and checks that a throwing solution becomes a failed result.

- **Targets**: Android only (`compileSdk = 37.1`, `minSdk = 26`, `targetSdk = 37`).

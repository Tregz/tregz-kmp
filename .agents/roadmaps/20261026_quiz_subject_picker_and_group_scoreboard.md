# Implementation Roadmap: Subject Picker Landing, Quiz Validation & Group Scoreboard

**Date**: 2026-10-26  
**Module**: `quiz` (`quiz/compose/`, `quiz/shared/`)  
**Status**: Ready for Execution  

---

## 1. Overview
- **Objective**: 
  1. Reposition Subject picker as the landing subject configuration page replacing Settings.
  2. Replace Subject picker back button with a `+` button, enabled only when search text is non-empty, which acts as the quiz creation trigger.
  3. Implement subject evaluation to verify if a submitted subject qualifies for a generic, distinctive trivia quiz, showing an alert dialog if already covered by an existing/similar quiz or if unqualified.
  4. Rename Settings page to Scoreboard (`Settings.kt` -> `Scoreboard.kt`, `Route.Settings` -> `Route.Scoreboard`).
  5. In `Quiz.kt`, make the score row at the bottom clickable to navigate to the Scoreboard page.
  6. In `Scoreboard.kt`, replace the subject editing row with a back arrow to return to Quiz, and a central input that defaults to "All scores", editable to create/join a custom group scoreboard.
  7. On editing, suggest a unique 3-digit group code (or more digits if exhausted). When submitted, if a code is entered, join the user to that group and display the group's 4 best scores for the quiz.
  8. Implement cloud persistence for groups in Firestore (`/groups/{groupId}`), update `firestore.rules`, and add unit tests validating group logic and subject evaluation.
- **Blast Radius**:
  - `quiz/compose/src/commonMain/composeResources/drawable/ic_add.xml` (new vector asset)
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ui/Route.kt`
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ui/Subject.kt`
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ui/Scoreboard.kt` (renamed from `Settings.kt`)
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ui/Quiz.kt`
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ui/Home.kt`
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ui/component/Toolbar.kt`
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ai/Strings.kt`
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ai/Creator.kt`
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/io/Presenter.kt`
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/io/cloud/CloudAccount.kt`
  - `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/io/cloud/CloudBackend.kt`
  - `quiz/shared/src/commonMain/kotlin/com/tregz/quiz/shared/ai/Subjects.kt`
  - `quiz/shared/src/commonMain/kotlin/com/tregz/quiz/shared/io/cloud/CloudMember.kt`
  - `quiz/shared/firestore.rules`
  - `quiz/compose/src/commonTest/kotlin/com/tregz/quiz/compose/io/model/ModelWireTest.kt`
  - `quiz/shared/src/commonTest/kotlin/com/tregz/quiz/shared/CommonTest.kt`
- **Risk Level**: Medium (touches UI navigation, Firestore group schema, and AI evaluation pipeline).

---

## 2. Invariants & Rules Checklist
- [ ] Top-level imports only (no inline fully qualified type names).
- [ ] Pager page sizing and locked containers preserved (no layout jumping).
- [ ] Firestore security rules for `/groups/{groupId}` authored via `firestore-rules-author` subagent.
- [ ] Version and checksum in `Strings.kt` bumped and pinned in `ModelWireTest.kt`.
- [ ] Headless test execution: `./gradlew :quiz:compose:allTests` and `./gradlew :quiz:shared:testAndroidHostTest`.

---

## 3. Step-by-Step Implementation Recipes

### Step 3.1: Vector Asset `ic_add.xml`
Create `quiz/compose/src/commonMain/composeResources/drawable/ic_add.xml`:
```xml
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="960"
    android:viewportHeight="960">
  <path
      android:fillColor="#000000"
      android:pathData="M440,520L200,520L200,440L440,440L440,200L520,200L520,440L760,440L760,520L520,520L520,760L440,760L440,520Z"/>
</vector>
```

### Step 3.2: Subject Evaluation Data Types in `Creator.kt`
In `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ai/Creator.kt`:
Define `SubjectAssessment`:
```kotlin
sealed interface SubjectAssessment {
    data class Valid(val formatted: String) : SubjectAssessment
    data class Covered(val alike: String) : SubjectAssessment
    data class Unqualified(val reason: String) : SubjectAssessment
}
```
Add to `interface Creator`:
```kotlin
suspend fun evaluate(subject: String, catalog: Map<String, List<String>>): SubjectAssessment
```

### Step 3.3: Implement Evaluation in `Subjects.kt`
In `quiz/shared/src/commonMain/kotlin/com/tregz/quiz/shared/ai/Subjects.kt`:
1. Check exact/fuzzy match against existing catalog:
   If found or strongly similar -> `SubjectAssessment.Covered(matched)`
2. Query `Gemini.flash`:
   Prompt evaluates whether subject is generic & distinctive for a trivia quiz, not too niche/personal/gibberish, and not covered by an existing subject.
   Parses response to `Valid`, `Covered`, or `Unqualified`.
3. Fallback gracefully if AI is unavailable (validate length >= 3 and letters).

### Step 3.4: Cloud Group Data Model & Backend Interface
In `CloudAccount.kt`:
```kotlin
suspend fun suggestGroupCode(): String = "101"
suspend fun group(code: String, quizId: String): List<User> = emptyList()
suspend fun joinGroup(code: String, user: User, quizId: String): List<User> = emptyList()
```
Implement in `CloudMember.kt`:
- Collection `/groups/{code}`.
- Suggest 3-digit code by picking random 100..999 and checking if document exists. If all taken, expand to 4 digits.
- On `joinGroup`: updates `/groups/{code}` document with user UID in `members` and user's score in `scores.<quizId>.<uid>`.
- Returns top 4 users sorted by score descending.

### Step 3.5: Rename `Settings.kt` to `Scoreboard.kt` and Route Update
- In `Route.kt`: rename `Settings(1)` to `Scoreboard(1)`.
- Rename `quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ui/Settings.kt` to `Scoreboard.kt`.
- Function `fun Scoreboard(...)`.
- Change top row:
  - Leading icon: Back arrow (`ic_undo`) with `onClick = onBack`.
  - Central input: displays "All scores" when viewing all scores, or "Group $code" when in a group.
  - When editing: text field with suggested 3-digit unique number.
  - Trailing icon: `ic_done` to submit group code or revert to "All scores", `ic_edit` to enter editing.
  - Leaderboard rows display the 4 players (global or group).

### Step 3.6: Update `Subject.kt`
In `Subject.kt`:
- Replace leading `Icon(Res.drawable.ic_undo)` with `Icon(Res.drawable.ic_add, strings().btAdd, enabled = searchQuery.isNotBlank())`.
- When clicked: evaluate subject with progress indicator.
- If covered or unqualified: show `PopupFailure(message, strings, onDismiss)`.
- If valid: call `onSelect(formatted)` and clear query.

### Step 3.7: Update `Quiz.kt`
In `Quiz.kt`:
- Add `onScoreClick: () -> Unit = {}`.
- Make score text clickable: `Text("${score().first}/${score().second}", modifier = Modifier.clickable(onClick = onScoreClick))`.

### Step 3.8: Update `Home.kt` & `Toolbar.kt`
- Wire navigation:
  `toScoreboardAction` navigates to `Route.Scoreboard.page`.
  Scoreboard back arrow calls `toQuizAction()`.
  Quiz score click calls `toScoreboardAction()`.
  Subject selection navigates to `Route.Quiz.page`.
- Presenter maintains `groupCode: StateFlow<String?>` and switches player list between all scores and group scores.

### Step 3.9: Firestore Rules
Delegate to `firestore-rules-author` subagent to add rules for `/groups/{groupId}`:
```javascript
match /groups/{groupId} {
  allow read, create, update: if signedIn();
  allow delete: if false;
}
```

### Step 3.10: Verification
- Update `Strings.kt` and pin checksum in `ModelWireTest.kt`.
- Run `./gradlew :quiz:compose:allTests`.
- Run `./gradlew :quiz:shared:testAndroidHostTest`.
- Run `./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync`.

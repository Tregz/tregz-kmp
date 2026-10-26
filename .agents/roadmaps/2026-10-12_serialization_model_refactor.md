# Serialization / model-layer refactor

Scan of shared Kotlin serialization (no Room/SQLDelight in repo; "entities" are Firestore documents).

## Done (uncommitted)
- **Tremenz**: `ModelWire.kt` (wire models) + common `ModelParser.kt` replace the Android `org.json` and JS `kotlin.js.Json` parsers. `CloudSource.kt` (JS Firestore `dynamic`) now goes through `parseMixDocument`. Platform loaders live in `ModelLoader.kt`. `utcYear()` replaces `Calendar`/`Date`.
- **Quiz**: `quiz/compose/src/commonTest/.../ModelWireTest.kt` pins the Firestore shape of `Ask`, `Board`, `User`, `Trivia` and the `Strings` key set / `VERSION_INT`.

## Findings that corrected the first scan
- `Board.level` and `User.scoreboard` ARE persisted (kotlinx.serialization stores body properties with a backing field). Only `@Transient` fields and getters are excluded.
- `Ask.score/total` and `Board.level` are runtime state stored in Firestore; `Trivia.indexed/user/id/translated` and `Ask.answers` are not.

## Remaining
1. Split quiz wire docs from session state (`TriviaSession`: shuffle, level ordering, answers). Keep `@SerialName`s; `ModelWireTest` is the safety net.
2. ~~String field names in `updateFields`~~ done: `Trivia.NAME/QUESTIONS` and `User.NAME/UID` are `@SerialName` constants used by the queries and partial updates; `ModelWireTest` checks them against the serializer descriptors.
3. ~~Miksing `SeparationResponse` private~~ done: `RemoteResponse` (internal, `remote/RemoteResponse.kt`) with unknown-key, API-error and missing-URL contract tests.
4. Polyglot `PolyglotCache.retrieve` reads `version` then decodes the bundle: left as is on purpose. Both read the same local snapshot (no extra network), and `PolyglotBundle.version` defaults to 1, so decoding once would treat a document missing `version` as v1 instead of invalidating it.

## Verify
`./gradlew :tremenz:shared:testAndroidHostTest :tremenz:shared:compileKotlinJs :tremenz:android:assembleDebug :quiz:compose:testAndroidHostTest :quiz:compose:jsNodeTest :quiz:shared:testAndroidHostTest :quiz:shared:jsNodeTest`

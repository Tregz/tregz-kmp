package com.tregz.quiz.compose.io.model

import com.tregz.quiz.compose.ai.Strings
import com.tregz.quiz.compose.io.Response
import kotlinx.serialization.decodeFromString
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlin.test.Test
import kotlin.test.assertEquals

/**
 * Pins the Firestore document shape of the quiz models. Firestore stores whatever these classes
 * serialize, so a renamed or newly (non-)transient property silently changes stored data. When one
 * of these fails on purpose, migrate the stored documents before updating the expectation.
 */
class ModelWireTest {
    private val json = Json { encodeDefaults = true }

    @Test
    fun askStoresInquiryOptionsAndCounters() {
        val ask = Ask("Q?", listOf("a", "b")).apply { score = 1; total = 2 }
        assertEquals("""{"inquiry":"Q?","options":["a","b"],"score":1,"total":2}""", json.encodeToString(ask))
    }

    @Test
    fun boardStoresScoresAndLevel() {
        val board = Board("b1", mutableMapOf("q" to true)).apply { level = 2 }
        assertEquals("""{"id":"b1","scores":{"q":true},"level":2}""", json.encodeToString(board))
    }

    @Test
    fun userStoresIdentityQuizzesAndScoreboard() {
        val user = User("e@x.com", "Ann Lee", "uid1", mutableMapOf("t" to 3))
        user.board("b1")
        assertEquals(
            """{"email":"e@x.com","name":"Ann Lee","uid":"uid1","quizzes":{"t":3},"scoreboard":[{"id":"b1","scores":{},"level":0}]}""",
            json.encodeToString(user)
        )
    }

    @Test
    fun triviaStoresNameQuestionsAndCount() {
        val trivia = Trivia("T", listOf(Ask("Q?", listOf("a"))))
        assertEquals(
            """{"name":"T","questions":[{"inquiry":"Q?","options":["a"],"score":0,"total":0}],"questionCount":1}""",
            json.encodeToString(trivia)
        )
    }

    @Test
    fun triviaCopyKeepsTheDocumentIdAndOrder() {
        val trivia = Trivia("T", listOf(Ask("Q?", listOf("a")))).apply { id = "doc1" }
        trivia.mix()
        val copy = trivia.copy(translated = true)
        assertEquals("doc1", copy.id)
        assertEquals(trivia.indexed, copy.indexed)
    }

    @Test
    fun triviaWithoutStoredCountCountsItsQuestions() {
        val decoded = json.decodeFromString<Trivia>("""{"name":"T","questions":[{"inquiry":"Q?","options":["a"]}]}""")
        assertEquals(1, decoded.questionCount)
    }

    @Test
    fun responseWithoutMessageStillReportsFailure() {
        val response = Response<String>(exception = Exception())
        assertEquals(true, response.isFailure)
        assertEquals(true, response.error != null)
        assertEquals(null, Response("ok").error)
    }

    @Test
    fun boardLevelIsClampedToTheDifficulties() {
        val board = Board("b1").apply { level = 99 }
        assertEquals(Difficulty.Expert.ordinal, board.level)
    }

    @Test
    fun fieldNameConstantsMatchTheSerializedKeys() {
        val trivia = Trivia.serializer().descriptor
        assertEquals(
            listOf(Trivia.NAME, Trivia.QUESTIONS, Trivia.QUESTION_COUNT),
            List(trivia.elementsCount) { trivia.getElementName(it) }
        )
        val user = User.serializer().descriptor.let { d -> List(d.elementsCount) { d.getElementName(it) } }
        assertEquals(true, User.NAME in user && User.UID in user)
    }

    @Test
    fun stringsKeysAreStableUnlessVersionIsBumped() {
        // Translated bundles are cached per key set under VERSION_INT: change one, bump the other.
        val checksum = Strings.en.keys.sorted().joinToString("|").fold(7) { h, c -> h * 31 + c.code }
        assertEquals(PINNED_VERSION to PINNED_KEYS, Strings.VERSION_INT to checksum)
    }

    @Test
    fun stringsRoundTripThroughTheTranslatorShape() {
        val tolerant = Json { ignoreUnknownKeys = true }
        val element = JsonObject(
            Strings.en.mapValues { JsonPrimitive(it.value) }
        )
        val decoded = tolerant.decodeFromJsonElement(Strings.serializer(), element)
        assertEquals(Strings.instance.btCancel, decoded.btCancel)
        assertEquals(Strings.en.size, Strings.en.keys.count { it.isNotBlank() })
    }

    @Test
    fun blankTranslatedStringsFallBackToEnglish() {
        val tolerant = Json { ignoreUnknownKeys = true }
        val partial = JsonObject(mapOf("btCancel" to JsonPrimitive("Annuler"), "btCopy" to JsonPrimitive(" ")))
        val merged = Strings.withDefaults(tolerant.decodeFromJsonElement(Strings.serializer(), partial))
        assertEquals("Annuler", merged.btCancel)
        assertEquals(Strings.instance.btCopy, merged.btCopy)
        assertEquals(Strings.instance.btDone, merged.btDone)
    }

    private companion object {
        const val PINNED_VERSION = 12
        const val PINNED_KEYS = -1512872103
    }
}

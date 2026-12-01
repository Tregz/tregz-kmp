package com.tregz.quiz.shared.io.model

import com.tregz.quiz.compose.io.model.User
import kotlinx.serialization.Serializable
import kotlin.random.Random

/**
 * Firestore document of `/groups/{code}`. Maps rather than lists, so a merged write adds one
 * member or one score without reading the document first.
 */
@Serializable
data class Group(
    /** Display name by uid. */
    val members: Map<String, String> = emptyMap(),
    /** Points by uid, by quiz id. */
    val scores: Map<String, Map<String, Int>> = emptyMap()
) {
    /** The [limit] best members on quiz [quizId], as users carrying that single score. */
    fun ranking(quizId: String, limit: Int = RANKING): List<User> =
        scores[quizId].orEmpty().entries
            .sortedWith(compareByDescending<Map.Entry<String, Int>> { it.value }.thenBy { it.key })
            .take(limit)
            .map { (uid, points) ->
                User(null, members[uid]?.takeIf { it.isNotBlank() }, uid, mutableMapOf(quizId to points)).also { it.id = uid }
            }

    companion object {
        const val COLLECTION = "groups"
        const val RANKING = 4
        const val MIN_DIGITS = 3

        /** A random code of exactly [digits] digits, never starting with 0. */
        fun code(digits: Int, random: Random = Random): String {
            val size = digits.coerceAtLeast(MIN_DIGITS)
            var low = 1L
            repeat(size - 1) { low *= 10 }
            return random.nextLong(low, low * 10).toString()
        }

        /** True for the codes [code] can produce, at least [MIN_DIGITS] digits. */
        fun isCode(text: String): Boolean =
            text.length >= MIN_DIGITS && text.all { it in '0'..'9' } && text.first() != '0'
    }
}

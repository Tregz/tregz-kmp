package com.tregz.quiz.shared.ai

import com.tregz.polyglot.ai.Gemini
import com.tregz.quiz.shared.di.logging
import com.tregz.quiz.shared.io.model.isValid
import com.tregz.quiz.compose.ai.Creator
import com.tregz.quiz.compose.ai.SubjectAssessment
import com.tregz.quiz.compose.io.model.Ask
import com.tregz.quiz.compose.io.Response
import com.tregz.quiz.compose.io.model.Trivia
import com.tregz.quiz.compose.io.model.User
import dev.shreyaspatil.ai.client.generativeai.type.content
import kotlinx.coroutines.CancellationException
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

class Subjects : Creator {
    private val file = this::class.simpleName
    
    override suspend fun append(trivia: Trivia): Ask? {
        return try {
            Gemini.flash?.generateContent(content {
                text("Ask me 1 additional question about ${trivia.name.take(MAX_SUBJECT)}," +
                        " different from these: ${exclusions(trivia)}." +
                        " Provide the right answer and 3 probable but false answers." +
                        " When an answer is a name, do not end it with a dot." +
                        " Format the response in json, starting with '{'." +
                        " The serial named for a question is 'inquiry'." +
                        " The serial named for the list of answers is 'options'," +
                        " where the right one is first.")
            })?.text?.let {
                Json.decode<Ask>(it).takeIf { ask -> ask.isValid() }
            }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Throwable) {
            logging.debug(file, ::append.name, ex.message)
            null
        }
    }

    override suspend fun evaluate(
        subject: String,
        catalog: Map<String, List<String>>
    ): SubjectAssessment {
        val capped = subject.trim().take(MAX_SUBJECT)
        val existing = catalog.values.flatten().distinct()
        // A catalog match needs no AI round trip, and holds even when the AI is unavailable.
        similar(capped, existing)?.let { return SubjectAssessment.Covered(it) }
        if (!qualifies(capped)) return SubjectAssessment.Unqualified(UNQUALIFIED_REASON)
        return try {
            val shortlist = shortlist(capped, existing)
            Gemini.flash?.generateContent(content {
                text("Evaluate '$capped' as the subject of a new 100-question trivia quiz." +
                        " It qualifies when it is a generic and distinctive topic that many people" +
                        " know about, not too niche, personal, offensive or meaningless." +
                        " Existing quizzes that may already cover it: $shortlist." +
                        " Format the response in json, starting with '{'." +
                        " The serial named 'verdict' is 'valid', 'covered' or 'unqualified'." +
                        " The serial named 'subject' is the subject formatted as a proper noun," +
                        " starting with a capital letter." +
                        " The serial named 'alike' is the existing quiz covering it, when covered." +
                        " The serial named 'reason' is a short sentence, when unqualified.")
            })?.text?.let { assess(Json.decode<Verdict>(it), capped, existing) }
                ?: fallback(capped)
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Throwable) {
            logging.debug(file, ::evaluate.name, ex.message)
            fallback(capped)
        }
    }

    override suspend fun generate(subject: String, user: () -> User) : Trivia? {
        return try {
            Gemini.flash?.generateContent(content {
                text("Ask me $TOTAL questions about ${subject.trim().take(MAX_SUBJECT)}." +
                        " For each question, provide the right answer " +
                        " and 3 probable but false answers." +
                        " When an answer is a name, do not end it with a dot." +
                        " Format the response in json, starting it on the start of the array '['" +
                        " The serial named for a question is 'inquiry'." +
                        " The serial named for the list of answers is 'options'," +
                        " where the right one is first." +
                        " Validate that the response contains $TOTAL questions.")
            })?.text?.let {
                val asked = Json.decode<List<Ask>>(it)
                // Only well-formed questions reach the shared bank; a short or empty batch is rejected.
                val valid = asked.filter { ask -> ask.isValid() }
                    .distinctBy { ask -> ask.inquiry }
                    .take(TOTAL)
                if (valid.size < MIN_QUESTIONS) {
                    logging.debug(file, ::generate.name, "Rejected ${valid.size} of ${asked.size} questions")
                    null
                } else Trivia(subject, valid, user)
            }
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Throwable) {
            logging.debug(file, ::generate.name, ex.message)
            null
        }
    }

    override suspend fun submit(subject: String) : Response<String> {
        return try {
            logging.debug(file, ::submit.name, "Subject: $subject")
            val capped = subject.trim().take(MAX_SUBJECT)
            Gemini.flash?.generateContent(content {
                text("Format subject '$capped' to be a valid proper noun," +
                        " starting with a capital letter. If the subject is 'the Beatles band'," +
                        " return 'The Beatles' without quotes.")
            })?.text?.trim()?.removeSurrounding("\"")?.trim()?.take(MAX_SUBJECT)
                ?.takeIf { it.isNotEmpty() && '\n' !in it }
                ?.let { Response(it) }
                ?: Response(exception = Exception("AI error"))
        } catch (ex: CancellationException) {
            throw ex
        } catch (ex: Throwable) {
            logging.debug(file, ::submit.name, ex.message)
            // TODO Response(subject) if AI is busy
            Response(throwable = ex)
        }
    }

    private fun exclusions(trivia: Trivia): List<String> =
        trivia.questions.takeLast(MAX_EXCLUSIONS).map { it.inquiry.take(MAX_INQUIRY) }

    @Serializable
    private data class Verdict(
        val verdict: String = "",
        val subject: String = "",
        val alike: String = "",
        val reason: String = ""
    )

    private fun assess(verdict: Verdict, subject: String, existing: List<String>): SubjectAssessment {
        val formatted = verdict.subject.trim().removeSurrounding("\"").trim().take(MAX_SUBJECT)
            .takeIf { it.isNotEmpty() && '\n' !in it } ?: subject
        return when (verdict.verdict.trim().lowercase()) {
            "valid" -> similar(formatted, existing)?.let { SubjectAssessment.Covered(it) }
                ?: SubjectAssessment.Valid(formatted)
            // Only an alike that really exists is shown; an invented one falls back to the subject.
            "covered" -> SubjectAssessment.Covered(
                existing.firstOrNull { it.equals(verdict.alike.trim(), ignoreCase = true) } ?: formatted
            )
            "unqualified" -> SubjectAssessment.Unqualified(verdict.reason.trim().ifEmpty { UNQUALIFIED_REASON })
            else -> fallback(subject)
        }
    }

    companion object {
        const val TOTAL = 100
        private const val MIN_QUESTIONS = 10
        private const val MAX_SUBJECT = 64
        private const val MAX_EXCLUSIONS = 50
        private const val MAX_INQUIRY = 120
        private const val MAX_SHORTLIST = 40
        private const val MIN_LETTERS = 3
        private const val SIMILARITY = 0.75
        private const val UNQUALIFIED_REASON = "The subject is too short or has no letters."
        private val STOPWORDS = setOf("the", "of", "and", "an", "in", "on", "de", "du", "des", "la", "le", "les", "et")

        /** Significant words of [text]: lowercase, without stopwords, with a naive plural stem. */
        fun tokens(text: String): Set<String> = text.lowercase()
            .map { if (it.isLetterOrDigit()) it else ' ' }
            .joinToString("")
            .split(' ')
            .filter { it.length > 1 && it !in STOPWORDS }
            .map { if (it.length > 3 && it.endsWith("s")) it.dropLast(1) else it }
            .toSet()

        /** The existing subject that [subject] duplicates or nearly duplicates, if any. */
        fun similar(subject: String, existing: List<String>): String? {
            val words = tokens(subject)
            if (words.isEmpty()) return null
            return existing.firstOrNull { candidate ->
                val other = tokens(candidate)
                val union = (words + other).size
                union > 0 && (words intersect other).size.toDouble() / union >= SIMILARITY
            }
        }

        /** The offline floor: at least [MIN_LETTERS] letters, used when the AI cannot judge. */
        fun qualifies(subject: String): Boolean = subject.count { it.isLetter() } >= MIN_LETTERS

        fun fallback(subject: String): SubjectAssessment =
            if (qualifies(subject)) SubjectAssessment.Valid(subject.trim().replaceFirstChar { it.uppercaseChar() })
            else SubjectAssessment.Unqualified(UNQUALIFIED_REASON)

        /** Existing subjects sharing a word with [subject]: enough context for the AI, far below the full catalog. */
        private fun shortlist(subject: String, existing: List<String>): List<String> {
            val words = tokens(subject)
            return existing.filter { (tokens(it) intersect words).isNotEmpty() }.take(MAX_SHORTLIST)
        }
    }
}
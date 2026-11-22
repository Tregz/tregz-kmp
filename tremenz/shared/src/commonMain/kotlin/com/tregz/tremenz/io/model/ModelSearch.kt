package com.tregz.tremenz.io.model

// Common code has no java.text.Normalizer, so the accents met in artist names are folded by hand.
private const val ACCENTED = "àáâãäåāçćčèéêëēěìíîïīłñńòóôõöøōùúûüūýÿžšś"
private const val PLAIN = "aaaaaaaccceeeeeeiiiiilnnooooooouuuuuyyzss"

/** Lower case, accents dropped, split into words: "Beyoncé & Jay-Z" -> [beyonce, jay, z]. */
internal fun searchWords(text: String): List<String> = text.lowercase()
    .replace("œ", "oe").replace("æ", "ae").replace("ß", "ss")
    .map { c -> ACCENTED.indexOf(c).let { if (it < 0) c else PLAIN[it] } }
    .joinToString("")
    .split(Regex("[^\\p{L}\\p{N}]+"))
    .filter { it.isNotEmpty() }

/**
 * Whether every query word starts some word of [text], allowing a typo or two so "beionce" finds
 * "Beyoncé". Prefixes count, so results narrow while the word is still being typed.
 */
internal fun fuzzyContains(text: String, query: List<String>): Boolean {
    val words = searchWords(text)
    return query.all { q -> words.any { isNear(q, it) } }
}

// Short words must be exact: one typo in three letters matches almost anything.
private fun isNear(query: String, word: String): Boolean {
    if (word.startsWith(query)) return true
    val budget = when {
        query.length <= 3 -> return false
        query.length <= 7 -> 1
        else -> 2
    }
    // The prefix may be one letter longer or shorter when the typo is a missing or extra letter.
    return (query.length - 1..query.length + 1).any { n ->
        n <= word.length && distance(query, word.take(n)) <= budget
    }
}

/** Levenshtein edit distance, two rows at a time. */
private fun distance(a: String, b: String): Int {
    var previous = IntArray(b.length + 1) { it }
    for (i in a.indices) {
        val current = IntArray(b.length + 1)
        current[0] = i + 1
        for (j in b.indices) {
            val cost = if (a[i] == b[j]) 0 else 1
            current[j + 1] = minOf(current[j] + 1, previous[j + 1] + 1, previous[j] + cost)
        }
        previous = current
    }
    return previous[b.length]
}

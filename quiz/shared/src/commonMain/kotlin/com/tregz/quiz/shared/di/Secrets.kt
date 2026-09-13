package com.tregz.quiz.shared.di

/**
 * Access to values that must not be committed.
 *
 * Only genuinely secret values belong here. Firebase API keys and OAuth client IDs are
 * public identifiers by design — they ship in every google-services.json and web bundle —
 * so they live as plain constants in [Config], not behind this interface.
 *
 * Note that [GEMINI_API_KEY] is still embedded in the shipped artifact on every platform
 * and can be extracted from it. Keeping it out of version control limits the blast radius;
 * it does not make the key private. Only a backend proxy would do that.
 */
interface Secrets {

    fun getEnv(key: String): String

    companion object {
        const val GEMINI_API_KEY = "GEMINI_API_KEY"
    }
}

expect val secrets: Secrets

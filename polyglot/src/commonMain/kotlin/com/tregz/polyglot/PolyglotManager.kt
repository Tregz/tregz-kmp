package com.tregz.polyglot

import com.tregz.polyglot.ai.PolyglotTranslator
import com.tregz.polyglot.di.language
import com.tregz.polyglot.io.cloud.PolyglotBundle
import com.tregz.polyglot.io.cloud.PolyglotCache
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class PolyglotManager(
    private val collectionPath: String = "strings",
    private val documentPrefix: String = "",
    private val version: Int,
    private val defaultStrings: Map<String, String>,
    private val translator: PolyglotTranslator = PolyglotTranslator.default,
    private val cache: PolyglotCache = PolyglotCache.default,
    private val scope: CoroutineScope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
) {
    private val _strings = MutableStateFlow(defaultStrings)
    val strings: StateFlow<Map<String, String>> = _strings.asStateFlow()

    init {
        val lang = language.code
        println("[Polyglot] Initializing for detected language: '$lang'")
        if (lang != "en" && lang.isNotBlank()) {
            scope.launch {
                loadTranslations(lang)
            }
        }
    }

    suspend fun loadTranslations(langCode: String) {
        val docId = "$documentPrefix$langCode"
        println("[Polyglot] Checking cache at '$collectionPath/$docId' (version $version)...")
        val cached = cache.retrieve(collectionPath, docId, version)
        if (cached != null && cached.isNotEmpty()) {
            println("[Polyglot] Cache hit for '$docId' with ${cached.size} strings")
            _strings.value = defaultStrings + cached
            return
        }

        println("[Polyglot] Cache miss for '$docId'. Requesting translation via Gemini...")
        val translated = translator.translate(defaultStrings, langCode)
        if (translated != null && translated.isNotEmpty()) {
            println("[Polyglot] Gemini translation succeeded for '$docId' (${translated.size} strings)")
            _strings.value = defaultStrings + translated
            scope.launch {
                cache.upload(collectionPath, docId, PolyglotBundle(version, translated))
            }
        } else {
            println("[Polyglot] Translation failed for '$docId'. Using default strings.")
        }
    }

    fun get(key: String): String {
        return _strings.value[key] ?: defaultStrings[key] ?: key
    }
}

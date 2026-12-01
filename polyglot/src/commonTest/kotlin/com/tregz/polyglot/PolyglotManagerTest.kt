package com.tregz.polyglot

import com.tregz.polyglot.ai.PolyglotTranslator
import com.tregz.polyglot.ai.PolyglotValidator
import com.tregz.polyglot.io.cloud.PolyglotBundle
import com.tregz.polyglot.io.cloud.PolyglotCache
import com.tregz.polyglot.io.cloud.PolyglotCacheResult
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.test.StandardTestDispatcher
import kotlinx.coroutines.test.TestScope
import kotlinx.coroutines.test.advanceUntilIdle
import kotlinx.coroutines.test.runTest
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalCoroutinesApi::class)
class PolyglotManagerTest {

    private val defaults = mapOf(
        "GREETING" to "Hello %s",
        "TITLE" to "Mixes",
        "EMPTY" to "No items",
        "ACTION" to "Play",
        "CLOSE" to "Close"
    )

    private class FakeCache(
        var result: PolyglotCacheResult = PolyglotCacheResult.Miss
    ) : PolyglotCache {
        var lookups = 0
        val uploads = mutableListOf<Triple<String, String, PolyglotBundle>>()

        override suspend fun retrieve(
            collectionPath: String,
            languageCode: String,
            expectedVersion: Int
        ): Map<String, String>? = null

        override suspend fun lookup(
            collectionPath: String,
            languageCode: String,
            expectedVersion: Int
        ): PolyglotCacheResult {
            lookups++
            return result
        }

        override suspend fun upload(
            collectionPath: String,
            languageCode: String,
            bundle: PolyglotBundle
        ) {
            uploads += Triple(collectionPath, languageCode, bundle)
        }
    }

    private class FakeTranslator(
        var response: Map<String, String>? = null
    ) : PolyglotTranslator {
        var calls = 0
        override suspend fun translate(
            strings: Map<String, String>,
            targetLanguage: String
        ): Map<String, String>? {
            calls++
            return response
        }
    }

    @Test
    fun enAndBlankResetToDefaultsWithoutHittingCacheOrTranslator() = runTest {
        val cache = FakeCache(
            PolyglotCacheResult.Hit(
                mapOf(
                    "GREETING" to "Bonjour %s",
                    "TITLE" to "Mixes",
                    "EMPTY" to "Aucun élément",
                    "ACTION" to "Lire",
                    "CLOSE" to "Fermer"
                )
            )
        )
        val translator = FakeTranslator()
        val manager = PolyglotManager(
            version = 1,
            defaultStrings = defaults,
            translator = translator,
            cache = cache,
            scope = TestScope(StandardTestDispatcher(testScheduler))
        )

        manager.loadTranslations("fr")
        assertEquals("Aucun élément", manager.get("EMPTY"))
        assertEquals(1, cache.lookups)

        manager.loadTranslations("en")
        assertEquals(defaults, manager.strings.value)
        assertEquals(1, cache.lookups)
        assertEquals(0, translator.calls)

        manager.loadTranslations("fr")
        assertEquals("Aucun élément", manager.get("EMPTY"))
        assertEquals(2, cache.lookups)

        manager.loadTranslations("")
        assertEquals(defaults, manager.strings.value)
        assertEquals(2, cache.lookups)
        manager.close()
    }

    @Test
    fun cacheHitSanitizesAndMergesOverDefaults() = runTest {
        val cache = FakeCache(
            PolyglotCacheResult.Hit(
                mapOf(
                    "GREETING" to "Bonjour", // missing %s placeholder -> stripped
                    "TITLE" to "Mixages",
                    "EMPTY" to "Aucun élément",
                    "ACTION" to "Lire",
                    "CLOSE" to "Fermer",
                    "UNKNOWN" to "Ignored"
                )
            )
        )
        val translator = FakeTranslator()
        val manager = PolyglotManager(
            version = 2,
            defaultStrings = defaults,
            translator = translator,
            cache = cache,
            scope = TestScope(StandardTestDispatcher(testScheduler))
        )

        manager.loadTranslations("fr")
        assertEquals("Hello %s", manager.get("GREETING"))
        assertEquals("Aucun élément", manager.get("EMPTY"))
        assertFalse(manager.strings.value.containsKey("UNKNOWN"))
        assertEquals(0, translator.calls)
        manager.close()
    }

    @Test
    fun cacheMissTranslatesValidatesAndUploads() = runTest {
        val cache = FakeCache(PolyglotCacheResult.Miss)
        val translated = mapOf(
            "GREETING" to "Bonjour %s",
            "TITLE" to "Mixages",
            "EMPTY" to "Aucun élément",
            "ACTION" to "Lire",
            "CLOSE" to "Fermer"
        )
        val translator = FakeTranslator(translated)
        val scope = TestScope(StandardTestDispatcher(testScheduler))
        val manager = PolyglotManager(
            collectionPath = "strings",
            documentPrefix = "tremenz-",
            version = 3,
            defaultStrings = defaults,
            translator = translator,
            cache = cache,
            scope = scope
        )

        manager.loadTranslations("fr")
        scope.advanceUntilIdle()

        assertEquals(1, translator.calls)
        assertEquals("Fermer", manager.get("CLOSE"))
        assertEquals(1, cache.uploads.size)
        val (path, docId, bundle) = cache.uploads.single()
        assertEquals("strings", path)
        assertEquals("tremenz-fr", docId)
        assertEquals(3, bundle.version)
        assertEquals(translated, bundle.strings)
        manager.close()
    }

    @Test
    fun cacheErrorAppliesFailureBackoff() = runTest {
        val cache = FakeCache(PolyglotCacheResult.Error("offline"))
        val translator = FakeTranslator()
        val manager = PolyglotManager(
            version = 1,
            defaultStrings = defaults,
            translator = translator,
            cache = cache,
            scope = TestScope(StandardTestDispatcher(testScheduler))
        )

        manager.loadTranslations("fr")
        manager.loadTranslations("fr")

        assertEquals(1, cache.lookups)
        assertEquals(0, translator.calls)
        assertEquals(defaults, manager.strings.value)
        manager.close()
    }

    @Test
    fun validatorEnforcesPlaceholdersAndEightyPercentCoverage() {
        val fourOfFive = mapOf(
            "GREETING" to "Hola %s",
            "TITLE" to "Mezclas",
            "EMPTY" to "Sin elementos",
            "ACTION" to "Reproducir",
            "CLOSE" to "   " // blank -> stripped
        )
        val sanitized = PolyglotValidator.sanitize(defaults, fourOfFive)
        assertEquals(4, sanitized.size)
        assertTrue(PolyglotValidator.isAcceptable(defaults, sanitized))

        val threeOfFive = sanitized.filterKeys { it != "ACTION" }
        assertFalse(PolyglotValidator.isAcceptable(defaults, threeOfFive))
    }
}

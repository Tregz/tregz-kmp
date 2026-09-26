package com.tregz.tremenz.io.model

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

class ModelRepositoryTest {

    @Test
    fun testParseSongsFromSampleJson() {
        val sampleJson = """
            {
                "song": {
                    "id_1": {
                        "artist": "ZHU",
                        "name": "Faded",
                        "genre": "Deep House",
                        "releasedAt": 1400000000000
                    },
                    "id_2": {
                        "artist": "Armin van Buuren",
                        "name": "Communication",
                        "featuring": "Singer",
                        "mixedBy": "DJ",
                        "genre": "Trance",
                        "releasedAt": 946684800000
                    }
                }
            }
        """.trimIndent()

        val songs = ModelRepository.parseSongs(sampleJson)

        assertEquals(2, songs.size)
        // Check sorting: "Armin van Buuren" before "ZHU"
        assertEquals("Armin van Buuren", songs[0].artist)
        assertEquals("id_2", songs[0].id)
        assertEquals("Singer", songs[0].featuring)
        assertEquals("DJ", songs[0].mixedBy)
        assertEquals("Trance", songs[0].genre)
        assertEquals(2000L, songs[0].year)

        assertEquals("ZHU", songs[1].artist)
        assertEquals("id_1", songs[1].id)
        assertNull(songs[1].featuring)
        assertNull(songs[1].mixedBy)
        assertEquals(2014L, songs[1].year)
    }

    @Test
    fun testParseSongsGenreFallbacks() {
        val jsonWithMixedBy = """
            {
                "song": {
                    "id_mix": {
                        "artist": "Artist A",
                        "name": "Track A",
                        "mixedBy": "Master Mixer"
                    }
                }
            }
        """.trimIndent()

        val songsWithMixedBy = ModelRepository.parseSongs(jsonWithMixedBy)
        assertEquals(1, songsWithMixedBy.size)
        assertEquals("Mix: Master Mixer", songsWithMixedBy[0].genre)

        val jsonWithoutMixOrGenre = """
            {
                "song": {
                    "id_yt": {
                        "artist": "Artist B",
                        "name": "Track B"
                    }
                }
            }
        """.trimIndent()

        val songsWithoutMix = ModelRepository.parseSongs(jsonWithoutMixOrGenre)
        assertEquals(1, songsWithoutMix.size)
        assertEquals("YouTube", songsWithoutMix[0].genre)
        assertEquals(0L, songsWithoutMix[0].year)
    }

    @Test
    fun testParseSongsEmptyAndMalformedJson() {
        val emptyJson = "{}"
        val emptyResult = ModelRepository.parseSongs(emptyJson)
        assertTrue(emptyResult.isEmpty())

        val emptySongObject = """{"song": {}}"""
        val emptySongResult = ModelRepository.parseSongs(emptySongObject)
        assertTrue(emptySongResult.isEmpty())
    }

    @Test
    fun testParseActualMiksingExportAsset() {
        val candidateFiles = listOf(
            File("src/androidMain/assets/miksing-export.json"),
            File("tremenz/shared/src/androidMain/assets/miksing-export.json")
        )
        val assetFile = candidateFiles.firstOrNull { it.exists() }
        assertNotNull("miksing-export.json file should exist in project", assetFile)

        val jsonString = assetFile!!.readText()
        val songs = ModelRepository.parseSongs(jsonString)

        assertEquals("miksing-export.json should contain 31 songs", 31, songs.size)

        // Verify each song has valid non-empty fields
        songs.forEach { song ->
            assertTrue("Song ID should not be blank", song.id.isNotBlank())
            assertTrue("Song artist should not be blank", song.artist.isNotBlank())
            assertTrue("Song name should not be blank", song.name.isNotBlank())
            assertTrue("Poster URL should point to YouTube img", song.posterUrl?.startsWith("https://img.youtube.com/vi/") == true)
            assertTrue("Media URL should point to YouTube watch", song.mediaUrl.startsWith("https://www.youtube.com/watch?v="))
        }

        // Verify list is sorted alphabetically by artist
        for (i in 0 until songs.size - 1) {
            val current = songs[i].artist.lowercase()
            val next = songs[i + 1].artist.lowercase()
            assertTrue("Songs should be sorted by artist: '$current' <= '$next'", current <= next)
        }
    }

    @Test
    fun testRepositoryClearAndSections() {
        ModelRepository.clear()
        assertEquals(3, ModelRepository.ITEMS.size)
        assertEquals("apero", ModelRepository.ITEMS[0].name.lowercase())
        assertEquals("bistro", ModelRepository.ITEMS[1].name.lowercase())
        assertEquals("club", ModelRepository.ITEMS[2].name.lowercase())
    }

    @Test
    fun testParseMixesJson() {
        val sampleJson = """
            {
              "apero": [
                {
                  "id": "mix1",
                  "name": "chillmix",
                  "path": "apero",
                  "type": "mp4",
                  "year": 2024,
                  "sono": "https://www.mixcloud.com/tremenz/chillmix/",
                  "host": "https://dropbox.com/mix1.mp4",
                  "posterUrl": "https://storage.googleapis.com/ps_chillmix.jpg",
                  "list": [
                    {
                      "id": "01",
                      "artist": "Artist A",
                      "title": "Track 1",
                      "cut": "Edit",
                      "mix": "Remix"
                    }
                  ]
                }
              ]
            }
        """.trimIndent()

        val pairs = ModelRepository.parseMixes(sampleJson)
        assertEquals(1, pairs.size)
        val (audio, video) = pairs[0]

        assertNotNull(audio)
        assertEquals("mix1", audio!!.id)
        assertEquals("chillmix", audio.name)
        assertEquals("apero", audio.path)
        assertEquals("https://storage.googleapis.com/ps_chillmix.jpg", audio.posterUrl)
        assertEquals(1, audio.list.size)
        assertEquals("Artist A", audio.list[0].artist)

        assertEquals("mix1", video.id)
        assertEquals("https://dropbox.com/mix1.mp4?&raw=1", video.mediaUrl)
        assertEquals("https://storage.googleapis.com/ps_chillmix.jpg", video.posterUrl)
        assertEquals(1, video.list.size)
    }

    @Test
    fun testSetMixesAndUpsertDeduplication() {
        ModelRepository.clear()
        assertEquals(3, ModelRepository.ITEMS.size) // 3 sections

        val video1 = ModelData.Video("v1", "https://dropbox.com/v1", "vid1", "apero", "mp4", 2024)
        val audio1 = ModelData.Audio("v1", "vid1", "apero", "https://mixcloud.com/v1", "mp4", 2024)

        ModelRepository.setMixes(listOf(Pair(audio1, video1)))
        assertEquals(5, ModelRepository.ITEMS.size) // 3 sections + 1 audio + 1 video

        // Calling add() with the same ID (e.g. from live Firebase sync) should update in place, not duplicate
        val updatedVideo = ModelData.Video("v1", "https://dropbox.com/v1_updated", "vid1", "apero", "mp4", 2024)
        ModelRepository.add(audio1, updatedVideo, "https://storage.googleapis.com/ps_updated.jpg")

        assertEquals(5, ModelRepository.ITEMS.size) // Still 5 items
        val retrievedVideo = ModelRepository.ITEMS.filterIsInstance<ModelData.Video>().first { it.id == "v1" }
        assertEquals("https://storage.googleapis.com/ps_updated.jpg", retrievedVideo.posterUrl)
        assertEquals("https://dropbox.com/v1_updated?&raw=1", retrievedVideo.mediaUrl)
    }
}

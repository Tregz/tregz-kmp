package com.tregz.tremenz.io.model

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertThrows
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

        val songs = parseSongsJson(sampleJson)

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

        val songsWithMixedBy = parseSongsJson(jsonWithMixedBy)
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

        val songsWithoutMix = parseSongsJson(jsonWithoutMixOrGenre)
        assertEquals(1, songsWithoutMix.size)
        assertEquals("YouTube", songsWithoutMix[0].genre)
        assertEquals(0L, songsWithoutMix[0].year)
    }

    @Test
    fun testParseSongsEmptyAndMalformedJson() {
        val emptyJson = "{}"
        val emptyResult = parseSongsJson(emptyJson)
        assertTrue(emptyResult.isEmpty())

        val emptySongObject = """{"song": {}}"""
        val emptySongResult = parseSongsJson(emptySongObject)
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
        val songs = parseSongsJson(jsonString)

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

        val pairs = parseMixesJson(sampleJson)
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

    @Test
    fun testUtcYearAcrossBoundaries() {
        assertEquals(1970L, utcYear(0L))
        assertEquals(1969L, utcYear(-1L))
        assertEquals(1999L, utcYear(946_684_799_999L))
        assertEquals(2000L, utcYear(946_684_800_000L))
        assertEquals(2024L, utcYear(1_709_164_800_000L)) // 2024-02-29
        assertEquals(2024L, utcYear(1_735_689_599_999L)) // 2024-12-31T23:59:59.999Z
        assertEquals(2025L, utcYear(1_735_689_600_000L))
    }

    @Test
    fun testParseMixesToleratesBadEntriesAndFloatYear() {
        val pairs = parseMixesJson("""{"club":[1,{"id":""},{"id":"ok","year":2024.0,"list":[{"id":"t"}]}]}""")
        assertEquals(1, pairs.size)
        val video = pairs[0].second
        assertEquals("club", video.path)
        assertEquals(2024L, video.year)
        assertEquals("Undefined artist", video.list[0].artist)
        assertEquals("Undefined title", video.list[0].title.also { assertNull(pairs[0].first) })
    }

    @Test
    fun testParseMusicVideosDropsUnplayableClips() {
        val json = """{"ch":{"a":[{"youtube_url":"https://youtube.com/watch?v=abc&t=1","artist":"A","title":"T","genre":" ","release_date":"2019-05-01","artwork":"http://x/y.jpg"},{"youtube_url":"nope"},"junk"]}}"""
        val songs = parseMusicVideosJson(json).getValue("ch").getValue("a")
        assertEquals(1, songs.size)
        assertEquals("abc", songs[0].id)
        assertEquals("YouTube", songs[0].genre)
        assertEquals(2019L, songs[0].year)
        assertEquals("http://x/y.jpg", songs[0].posterUrl)
    }

    @Test
    fun testParseMixDocumentFromFirestoreShape() {
        val (audio, video) = parseMixDocument(
            id = "doc1",
            path = "club",
            mixJson = """{"name":"night","type":"mp4","year":"2023","sono":"https://soundcloud.com/x","host":null,"createdAt":{"seconds":1}}""",
            trackJsons = listOf("""{"id":"t1","title":"One"}""", "not json")
        )!!
        assertEquals("doc1", video.id)
        assertEquals("club", video.path)
        assertEquals(2023L, video.year)
        assertEquals("night", video.name)
        assertEquals(1, video.list.size)
        assertEquals("Undefined artist", video.list[0].artist)
        assertEquals(video.list, audio!!.list)
    }

    @Test
    fun testParseMixDocumentReturnsNullForMalformedDocument() {
        assertNull(parseMixDocument("doc", "club", "not json", emptyList()))
    }

    @Test
    fun testParsersRejectNonObjectRootsAndReportDroppedEntries() {
        assertThrows(IllegalArgumentException::class.java) { parseMixesJson("[1,2]") }
        assertThrows(IllegalArgumentException::class.java) { parseMusicVideosJson("[]") }
        assertThrows(IllegalArgumentException::class.java) { parseSongsJson("\"text\"") }

        var skipped = -1
        var total = -1
        parseMixesJson("""{"club":[1,{"id":""},{"id":"ok"}]}""") { s, t -> skipped = s; total = t }
        assertEquals(2, skipped)
        assertEquals(3, total)
    }

    @Test
    fun testYoutubeVideoIdReadsOnlyTheVideoParameter() {
        assertEquals("abc", youtubeVideoId("https://www.youtube.com/watch?v=abc&t=1"))
        assertEquals("abc", youtubeVideoId("https://www.youtube.com/watch?list=x&v=abc"))
        assertEquals("abc", youtubeVideoId("https://youtu.be/abc?t=4"))
        assertEquals("abc", youtubeVideoId("https://www.youtube.com/embed/abc"))
        assertNull(youtubeVideoId("https://example.com/page?other_v=abc"))
        assertNull(youtubeVideoId("nope"))
    }

    @Test
    fun testBucketsAtWrapsOutOfRangeHours() {
        assertEquals(ModelChannel.bucketsAt(5), ModelChannel.bucketsAt(29))
        assertEquals(ModelChannel.bucketsAt(23), ModelChannel.bucketsAt(-1))
    }

    @Test
    fun testSameIdInTwoCollectionsKeepsBothMixes() {
        ModelRepository.clear()
        val apero = ModelData.Video("same", "https://h/a", "a", "apero", "mp4", 2024)
        val club = ModelData.Video("same", "https://h/c", "c", "club", "mp4", 2024)
        ModelRepository.setMixes(listOf(Pair(null, apero), Pair(null, club)))
        assertEquals(2, ModelRepository.ITEMS.filterIsInstance<ModelData.Video>().size)
    }

    @Test
    fun testSetMixesPrunesEntriesTheNewBundleDropped() {
        ModelRepository.clear()
        val one = ModelData.Video("one", null, "one", "apero", "mp4", 2024)
        val two = ModelData.Video("two", null, "two", "apero", "mp4", 2024)
        ModelRepository.setMixes(listOf(Pair(null, one), Pair(null, two)))
        ModelRepository.setMixes(listOf(Pair(null, two)))
        assertEquals(listOf("two"), ModelRepository.ITEMS.filterIsInstance<ModelData.Video>().map { it.id })
    }

    @Test
    fun testPosterUpdateIsPublishedToObservers() {
        ModelRepository.clear()
        val video = ModelData.Video("p1", null, "poster", "club", "mp4", 2024)
        ModelRepository.setMixes(listOf(Pair(null, video)))
        val before = ModelRepository.LIVE.value
        ModelRepository.add(null, video, "https://img/poster.jpg")
        assertTrue(before != ModelRepository.LIVE.value)
    }

    @Test
    fun testActiveSongsSwapIsWholeAndClearRepublishes() {
        ModelRepository.clear()
        val song = ModelData.Song(id = "s1", artist = "A", name = "N")
        ModelRepository.setActiveSongs(listOf(song), "club")
        assertEquals(listOf(song), ModelRepository.ACTIVE_SONGS)
        assertEquals("club", ModelRepository.ACTIVE_CHANNEL.value)
        ModelRepository.clear()
        assertTrue(ModelRepository.ACTIVE_SONGS.isEmpty())
        assertNull(ModelRepository.ACTIVE_CHANNEL.value)
    }

    @Test
    fun testFailureNeverUndoesALoadedSource() {
        ModelRepository.clear()
        ModelRepository.setSongs(emptyList())
        ModelRepository.reportSongs(ModelStatus.FAILED)
        assertEquals(ModelStatus.LOADED, ModelRepository.SONGS_STATUS.value)
        ModelRepository.clear()
        ModelRepository.reportChannels(ModelStatus.FAILED)
        assertEquals(ModelStatus.FAILED, ModelRepository.CHANNELS_STATUS.value)
    }
}

package com.tregz.tremenz.data

import com.tregz.tremenz.io.model.ModelData
import org.junit.Assert.assertEquals
import org.junit.Test

class ModelDataTest {

    @Test
    fun testTrackModelInitializationAndFormatting() {
        val track = ModelData.Track(
            id = "track_1",
            artist = "Artist Name",
            cut = "Video Cut",
            edition = "Deluxe",
            featuring = "Guest Star",
            mix = "Original Mix",
            title = "Track Title"
        )

        assertEquals("track_1", track.id)
        assertEquals("Artist Name", track.artist)
        assertEquals("Artist Name ft Guest Star", track.author)
        assertEquals("Track Title (Original Mix  Deluxe) (Video Cut)", track.name)
        assertEquals("track_1 Artist Name ft Guest Star - Track Title (Original Mix  Deluxe) (Video Cut)", track.toString())
    }

    @Test
    fun testTrackModelMinimalInitialization() {
        val track = ModelData.Track(
            id = "track_2",
            artist = "Solo Artist",
            cut = null,
            edition = null,
            featuring = null,
            mix = null,
            title = "Simple Track"
        )

        assertEquals("track_2", track.id)
        assertEquals("Solo Artist", track.artist)
        assertEquals("Solo Artist", track.author)
        assertEquals("Simple Track", track.name)
        assertEquals("track_2 Solo Artist - Simple Track", track.toString())
    }

    @Test
    fun testSectionModelProperties() {
        val section = ModelData.Section(genre = "Apero", icon = 101)
        assertEquals("Apero", section.genre)
        assertEquals("Apero", section.name)
        assertEquals(101, section.icon)
        assertEquals(false, section.isSelected)

        section.isSelected = true
        assertEquals(true, section.isSelected)
    }

    @Test
    fun testSongModelInitializationAndFormatting() {
        val song = ModelData.Song(
            id = "3C8meRrrSDg",
            artist = "Major Lazer",
            featuring = "Amber Coffman",
            mixedBy = "Willy William",
            name = "Get Free",
            genre = "Mashup",
            year = 2012L
        )

        assertEquals("3C8meRrrSDg", song.id)
        assertEquals("Major Lazer", song.artist)
        assertEquals("Amber Coffman", song.featuring)
        assertEquals("Willy William", song.mixedBy)
        assertEquals("Major Lazer ft Amber Coffman", song.author)
        assertEquals("Get Free", song.name)
        assertEquals("Major Lazer ft Amber Coffman - Get Free", song.toString())
        assertEquals("https://img.youtube.com/vi/3C8meRrrSDg/hqdefault.jpg", song.posterUrl)
        assertEquals("https://www.youtube.com/watch?v=3C8meRrrSDg", song.mediaUrl)
        assertEquals(2012L, song.year)
    }

    @Test
    fun testSongModelMinimalInitialization() {
        val song = ModelData.Song(
            id = "5-q3meXJ6W4",
            artist = "Jennifer Lopez",
            name = "I'm Real"
        )

        assertEquals("5-q3meXJ6W4", song.id)
        assertEquals("Jennifer Lopez", song.author)
        assertEquals("Jennifer Lopez - I'm Real", song.toString())
        assertEquals("https://img.youtube.com/vi/5-q3meXJ6W4/hqdefault.jpg", song.posterUrl)
        assertEquals("https://www.youtube.com/watch?v=5-q3meXJ6W4", song.mediaUrl)
    }
}

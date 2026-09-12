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
}

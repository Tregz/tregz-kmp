# Channels Tab Implementation

## Context
The user wants to rename the "Radio" tab to "Channels", and "Playlists" tab to "Edits".
In the newly renamed "Channels" tab, they want three items: "Apero", "Bistro", "Club". Each item will have a play button.
When clicking play, it will start playing videos continuously (similar to the Edits/Tracks tab). 
The videos should be sourced from `music_videos.json`, specifically from the JSON group corresponding to the channel name (e.g., `apero`).
Inside the group, there are a-z arrays. The array to pick from depends on the current local hour:
- 5 or 6 -> a
- 7 or 8 -> b
- 9 or 10 -> c
- 11 -> d
- 12 -> e
- 13 -> f
- 14 -> g
- 15 -> h
- 16 -> i
- 17 -> j
- 18 -> k
- 19 -> l
- 20 -> m
- 21 -> n
- 22 -> o
- 23 -> p
- 0 -> q
- 1 -> r
- 2 -> s
- 3 -> t
- 4 -> u, v, w, x, y, z (merge these arrays if they exist)

## Files to modify
1. `shared/src/commonMain/kotlin/com/tregz/tremenz/ui/label/LabelKey.kt`
2. `shared/src/androidMain/res/values/strings.xml`
3. `shared/src/androidMain/kotlin/com/tregz/tremenz/ui/label/LabelText.kt`
4. `shared/src/jsMain/kotlin/com/tregz/tremenz/ui/label/LabelText.kt`
   - Update labels to reflect the renaming of "Radio" -> "Channels" and "Playlists" -> "Edits" (You can keep the RouteKey enums as they are and just change the string values/labels to minimize structural impact).
5. `shared/src/commonMain/kotlin/com/tregz/tremenz/io/model/ModelRepository.kt`
   - Add a map to hold the parsed `music_videos.json` data: `val CHANNELS_DATA = mutableMapOf<String, Map<String, List<ModelData.Song>>>()`
   - Add an `ACTIVE_SONGS` mutable list. This should be used for playback continuity instead of the raw `SONGS` list (or just update `playNextSong` logic in `MainActivity` & `Main` to look at an `activePlaylist` state).
6. `shared/src/commonMain/kotlin/com/tregz/tremenz/io/model/ModelParser.kt` (Expect class)
   - Define `expect fun parseMusicVideosJson(jsonString: String): Map<String, Map<String, List<ModelData.Song>>>`
7. `shared/src/androidMain/kotlin/com/tregz/tremenz/io/model/ModelParser.kt` (Android implementation)
   - Implement `parseMusicVideosJson` using `JSONObject`. Extract `id` from `youtube_url` via substring between `v=` and `&`.
   - Update `loadSongs(context)` to also load and parse `music_videos.json`.
8. `shared/src/jsMain/kotlin/com/tregz/tremenz/io/model/ModelParser.kt` (JS implementation)
   - Implement `parseMusicVideosJson` using `JSON.parse<Json>`.
   - Update `loadSongs()` to also fetch and parse `music_videos.json`.
9. Create `shared/src/commonMain/kotlin/com/tregz/tremenz/ui/screen/ScreenChannels.kt`
   - Create a Composable UI for the Channels tab with 3 items: Apero, Bistro, Club.
   - Add a Play button for each.
   - When Play is clicked, compute the current hour.
   - Retrieve the appropriate list of `ModelData.Song` from `ModelRepository.CHANNELS_DATA`.
   - Start continuous playback of this list.
10. `shared/src/commonMain/kotlin/com/tregz/tremenz/App.kt`
   - Replace the placeholder `RouteKey.RADIO -> Box(...)` with `ScreenChannels(...)`.

## Verification
- Verify the project builds via `./gradlew :tremenz:assembleDebug` and `./gradlew :quiz:shared:compileKotlinJs`
- Do not run the tests, just ensure it builds cleanly.

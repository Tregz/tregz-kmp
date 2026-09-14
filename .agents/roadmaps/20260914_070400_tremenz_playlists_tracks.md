# Roadmap: Tremenz Playlists & Tracks Navigation Redesign

- **Date**: 2026-09-14
- **Target**: `tremenz/`
- **Execution**: Direct in Gemini (Claude Code CLI is not logged in: `Not logged in · Please run /login`).

## Execution Steps

1. Copy `tremenz/miksing-export.json` to `tremenz/src/main/assets/miksing-export.json`.
2. Update `ModelData.kt` to define `ModelData.Song`.
3. Update `ModelRepository.kt` to load songs from `assets/miksing-export.json` and post to LiveData.
4. Update `WebExtension.kt` with `WebView.playYouTube(id: String)`.
5. Update `ContainerPlayer.kt` to render `WebView` for `ModelData.Song`.
6. Update `MainActivity.kt` to load songs and handle playback dispatch.
7. Update `ScreenApp.kt` to implement the Playlists & Tracks tab UI, collapsible categories, audio-only switch, and miksing tracks listing.
8. Verify build and functionality.

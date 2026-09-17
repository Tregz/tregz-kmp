# Roadmap: Tremenz Continuous Mixing Dual-Deck Implementation

- **Date**: 2026-09-14
- **Target**: `tremenz/`
- **Status**: Planning & Architecture Design

## 1. Problem Definition & Root Cause
In `/Users/Jerome/Code/Web/miksing/code/youtube.js`, continuous mixing utilized a dual-deck architecture (`player_1` and `player_2`) with cross-fading volume (`fader_In`, `faderOut`) and opacity.
Currently in Tremenz:
1. **Android (`WebExtension.kt`)**: Implemented with only a single `YT.Player`. When `onEnding()` fires 10 seconds before the end, calling `loadYouTubeVideo(nextId)` immediately unloads and terminates the current playing track instead of playing both concurrently. Additionally, `isPreparingSongState = true` covers the screen with an opaque loading overlay.
2. **Web (`jsMain/MediaEmbed.kt` & `Main.kt`)**: Implemented with a single `iframe` keyed by `remember(videoId)` which unmounts on track change. `Main.kt` also does not wire `onSongEnding` or playlist auto-advancing.

## 2. Architecture & Solution
- **Dual-Deck Engine**:
  - `player_1` (Deck 1) and `player_2` (Deck 2) stacked on top of each other.
  - Active deck countdown checks `vLength - present < 10`.
  - When transition triggers, the standby deck loads and plays the next video at volume 0.
  - Volume faders smoothly cross-fade over 200ms intervals (incoming: 0 → 100, outgoing: 100 → 0).
  - Opacity faders transition visually.
  - Once outgoing deck completes fade-out, it stops and yields active deck status to the new track.
- **Compose State Coordination**:
  - `MainActivity.kt` and `Main.kt` advance `currentMedia` to the next song when `onSongEnding` triggers.
  - Suppress `isPreparingSong` scrim during auto-advance so the outgoing video stays visible during cross-fade.
  - Expose `setContinuousMix(enabled)` across the bridge.

## 3. Implementation Steps
1. Refactor `WebExtension.kt` with dual-deck HTML/JS engine.
2. Update `MediaEmbed.kt` (`androidMain`) to handle dual-deck updates.
3. Refactor `MediaEmbed.kt` (`jsMain`) to support dual iframe decks with volume/opacity cross-fades.
4. Update `Main.kt` (`jsMain`) to wire `onSongEnding` and `playNextSong`.
5. Update `MainActivity.kt` to avoid showing the preparing overlay during continuous mix auto-advancement.
6. Update and run `WebExtensionTest.kt` and compile Android + Web targets.

# Dual-Deck Continuous Mixing Architecture

## Goal
Implement a robust, isolated dual-deck mixing component (`MediaEmbedVideo`) that supports continuous crossfading between YouTube tracks. The component must gracefully handle multiple instances across different application tabs (e.g., Mixes vs. Playlists) without state pollution or event interference.

## State Machine & Rules

1. **Instance Isolation**
   - Each `MediaEmbedVideo` instance must generate a unique `instanceId`.
   - The embedded iframes must be assigned unique widget IDs derived from this `instanceId` (e.g., `${instanceId}1` and `${instanceId}2`).
   - Global `window.addEventListener("message")` handlers must filter incoming YouTube `postMessage` payloads by matching the `widgetid` explicitly to prevent cross-tab event bleeding.
   - Iframes must have unique DOM IDs per instance (e.g., `yt_deck_${instanceId}1`).

2. **Visual Layering (Z-Index)**
   - The active playing video is placed on the top layer (`z-index: 4`).
   - The incoming/standby video is loaded invisibly on the bottom layer (`z-index: 3`).
   - During a transition, the top deck's `opacity` is manually animated from `1.0` to `0.0` using JavaScript step-intervals, revealing the bottom deck which is already at `1.0` opacity.

3. **Audio Crossfading**
   - The `fadeTimer` acts as a mutual exclusion lock (`mutex`).
   - The audio volume is inversely manipulated over 2000ms: the top deck fades out to 0%, while the bottom deck fades in to 100%.

4. **Event Race Conditions**
   - **Premature `onEnding` prevention:** The `infoDelivery` event polls the `activeDeck` duration. It triggers `onEnding()` when `< 10s` remain. If a crossfade is currently active (`fadeTimer != null`), `onEnding()` must be suppressed to prevent the parent UI from queueing a third video mid-transition when the user manually advances the track.

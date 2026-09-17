# MediaEmbed Continuous Mix Roadmap

## What We've Tried So Far

1. **CSS Transitions (Original State)**
   - **Approach**: Used CSS `transition: opacity 2s` combined with volume crossfading.
   - **Result**: JS interval and CSS transitions often fell out of sync or failed to trigger reliably due to iframe isolation and render blocking, leading to race conditions.

2. **2-Deck System with JS Animation**
   - **Approach**: Animated `style.opacity` manually inside a `setInterval` loop over 2000ms.
   - **Result**: Worked partially but lacked a dedicated staging deck, causing loading delays and abrupt cuts if the buffer was slow.

3. **3-Deck System with 700ms Hard-Cut Visual Swap**
   - **Approach**: Implemented a rotating 3-deck system (`active`, `testing`, `stopped`). Instantly swapped `z-index` (incoming to `4`, outgoing to `3`) while fading volume over 700ms.
   - **Result**: The newly started video is playing, but the first played video remains visually on top.

4. **Direct `style.zIndex` + instant `opacity = 0` (previous attempt)**
   - **Approach**: Followed the hypotheses below — replaced `setProperty("z-index", …)` with
     `style.zIndex`, forced the outgoing frame to `opacity = "0"` at swap start, reset the idle
     deck to `zIndex = "2"` on rotation.
   - **Result**: No change. This is the evidence that disproves the z-index hypotheses: the
     assignments were never the problem, because **the block that contains them never ran**.

## Superseded Hypotheses (disproved)

The three theories below were investigated and rejected:

1. ~~`style.setProperty("z-index", "4")` fails silently / does not repaint iframe compositor layers.~~
   The swap block assigns `zIndex` correctly and the computed ordering (`4 / 3 / 2`) is sound on
   paper. Attempt 4 switched to direct property assignment with no behavioural change.
2. ~~Kotlin JS bindings require `style.zIndex` over `setProperty`.~~ Both compile to the same CSSOM
   write; neither is reached in the failing path.
3. ~~The outgoing video bleeds through because it stays at `opacity = 1` for 700ms.~~ Attempt 4
   forced `opacity = "0"` instantly and the old video still stayed on screen — proof that the
   outgoing frame's style is never being touched at all.

## Actual Root Cause

The visual swap lives inside `if (eventDeck == testingDeck && state == 1)`. **That branch never
executes**, so z-index/opacity are irrelevant. Two independent defects keep it from running:

### RC1 — The ending trigger re-fires once per second and restarts the staging deck

`LaunchedEffect(videoId)` resets `hasTriggeredEnding = false` as soon as the next song is staged,
while the **outgoing** deck is still `activeDeck` and still streaming `infoDelivery` for its final
10 seconds. The 1-second countdown poll therefore sees `duration - currentTime < 10` again on the
very next tick, with `hasTriggeredEnding` back to `false` and `fadeTimer` still `null`, and calls
`onEnding()` again.

`playNextSong` in `Main.kt` only guards against re-advancing from the *same* song id, and
`currentMedia` has already moved on — so each re-trigger advances the queue again and assigns a new
`src` to the staging iframe. The staging deck is reloaded roughly once per second for the whole
10-second lead-in and never survives long enough to reach `state == 1`.

Net effect, exactly matching the report: the last-assigned iframe autoplays (audible — `autoplay=1`
needs no API handshake), while the original deck keeps `z-index: 4; opacity: 1` and stays on top.

**Confirmable in the browser console:** a burst of repeated
`playNextSong (web): advancing to (n/N)…` lines, one per second, after a single ending trigger.

### RC2 — The staging deck's `listening` handshake is sent once, too early

The YouTube player drops `postMessage` traffic received before it has initialised. The handshake is
sent from the iframe `load` event, which fires before the player is ready, so it is frequently lost.
Only the **active** deck was re-pinged (in the 1s poll) — and that ping omitted the `id` field, so
any response it did provoke came back unroutable (`eventDeck == 0`). A staging deck that never
registers never emits `onStateChange`, so the swap has no trigger even without RC1.

### RC3 — The incoming deck's playing state is never forwarded upstream

The incoming deck's `state == 1` is consumed by the crossfade branch and never passed to
`onStateChange`, so `isPreparingSong` in `Main.kt` is never cleared and the poster artwork + scrim
stay drawn over the player after a transition.

### RC4 — Secondary correctness issues

- Natural end (`state == 0`) called **both** `onStateChange(0)` (→ `playNextSong("ended")`) and
  `onEnding()` → the queue skipped a track.
- `currentDuration` / `currentVideoTime` were not cleared on rotation, so the stale "last 10
  seconds" reading from the outgoing deck immediately re-armed the trigger for the new song.
- Rotation only reset the idle deck's z-index, letting two decks tie at `2` and fall back to DOM
  order.

## Implemented Fix

1. **Transition gate that spans the whole handover** — `isTransitionPending` is set when the next
   song is requested *and* when the staging deck is loaded, and is cleared **only** when the
   crossfade has fully rotated the decks. `LaunchedEffect(videoId)` no longer clears it. (RC1)
2. **Handshake on every poll, for every deck, always with its `id`** — guarantees the staging deck
   registers regardless of when its player finishes booting. (RC2)
3. **Two swap triggers plus a safety net** — the swap accepts the playing state from either
   `onStateChange` or `infoDelivery.playerState`, and if the staging deck never reports at all the
   poll forces the swap after ~6s rather than leaving the outgoing video on top. (RC2)
4. **Deterministic stacking** — a single `applyStacking()` helper assigns all three decks
   (`active 4 / staging 3 / idle 2`) at init and after every rotation; no ties, no stale layers.
5. **Forward the takeover upstream** — the swap reports `onStateChange(1)` so the preparing poster
   is dismissed when the incoming deck takes the top layer. (RC3)
6. **One advance per song** — `state == 0` forwards the state only and arms the gate; playback
   position is reset on rotation. (RC4)

## Verification Status

`./gradlew :tremenz:shared:compileKotlinJs` could not be executed in the session that applied this
fix (Gradle was not permitted). Compile and run the web dev server before trusting the change:

```bash
./gradlew :tremenz:shared:compileKotlinJs
./gradlew :tremenz:shared:jsBrowserDevelopmentRun
```

Expected console trace for a healthy transition:

```
Continuous mix transition requested (web): 214.3 / 223.0   <- exactly once
playNextSong (web): advancing to (5/37): … (reason: ending) <- exactly once
Continuous mix swap: deck 1 -> deck 2                        <- the visual takeover
```

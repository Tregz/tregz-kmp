# Miksing — On-Device Vocal and Instrumental Separation

`miksing` is a standalone Android app inside `Tregz` (application ID `com.miksing.app`, Kotlin package `com.miksing`). It splits a 16-bit stereo WAV file into a vocals stem and an instrumental stem on the device, then plays the original mix or either stem. Separation is done with time-domain phase cancellation, without a server or a machine learning model. The separation code sits behind an `AudioSeparator` interface, which also has a remote implementation for an HTTP separation service.

---

## 1. Contents

| Package | File | Provides |
|---|---|---|
| `com.miksing` | `AudioSeparator.kt` | `AudioSeparator`: `separate()` returns a `SeparationResult`; `separateWithProgress()` returns a `Flow<SeparationProgress>`. |
| `com.miksing` | `SeparationMode.kt` | `SeparationMode`: `VOCALS` or `INSTRUMENTAL`. |
| `com.miksing` | `SeparationResult.kt` | `SeparationResult` (`Success` with stems, sample rate and channel count, or `Failure`) and `SeparationProgress` (`Working`, `Done`, `Error`). |
| `com.miksing.dsp` | `DspWavReader.kt` | `DspWavReader` and `DspWavLayout`: a RIFF chunk walker that locates the `fmt ` and `data` chunks. `parseStereo16()` also requires uncompressed 16-bit stereo PCM. |
| `com.miksing.dsp` | `LocalDspSeparator.kt` | `LocalDspSeparator`: the on-device `AudioSeparator` used by the app. |
| `com.miksing.remote` | `RemoteApiSeparator.kt` | `RemoteApiSeparator`: an `AudioSeparator` that uploads the audio to a separation service with Ktor. |
| `com.miksing.remote` | `RemoteResponse.kt` | `RemoteResponse`: the JSON body the service may return instead of raw audio. |
| `com.miksing.app` | `MainActivity.kt`, `MainViewModel.kt` | The app: file import, separation job, `MediaPlayer` playback and audio focus. |
| `com.miksing.app` | `AudioGenerator.kt` | `AudioGenerator.generateDemoWav()`: writes a 5 second synthetic demo track. |
| `com.miksing.app.ui` | `MainScreen.kt`, `theme/` | The Compose screen and `MiksingTheme`, a dark-only Material 3 theme. |

---

## 2. How Separation Works

`LocalDspSeparator` reads each stereo frame and writes the same value to both output channels:

| Mode | Formula | Keeps |
|---|---|---|
| `VOCALS` | `(L + R) / 2` | What is panned to the center, where vocals are usually mixed. |
| `INSTRUMENTAL` | `(L - R) / 2` | What differs between the channels. Anything panned dead center cancels out. |

This is an approximation. It works best on mixes with centered vocals and wide instruments. Input that is not 16-bit stereo PCM, including mono, is rejected by `DspWavReader.parseStereo16()`.

The demo track from `AudioGenerator` is built to show the effect: a 440 Hz sine in both channels stands in for the voice, and a 220 Hz triangle wave added to the left channel and subtracted from the right stands in for the instruments.

---

## 3. Design Decisions

1. **One interface, two engines**: the app depends on `AudioSeparator`, so `LocalDspSeparator` and `RemoteApiSeparator` can be swapped. The manifest declares no `INTERNET` permission, so only the local engine runs in the app today.
2. **Defensive WAV parsing**: `DspWavReader` is shared by the import check and the separator.
   - Chunk sizes are read as unsigned 32-bit values, so a hostile size cannot move the cursor backwards.
   - Odd-sized chunks skip their pad byte.
   - The walk stops after `MAX_CHUNKS` (256) chunks.
   - A `data` chunk that declares more bytes than the file holds is clamped to what is present.
3. **Hardened remote client** (`RemoteApiSeparator`):
   - `apiUrl` must use https, and so must any stem download link.
   - The bearer key is sent only to the exact origin (scheme, host, port) of `apiUrl`. Links on other origins are fetched without it.
   - Upload and download each have a wall-clock timeout (10 and 5 minutes).
   - Responses are capped in size (256 MB for a stem, 1 MB for JSON), must start with a `RIFF`/`WAVE` header, and error bodies are cut to 200 characters.
4. **Cancellation and memory safety**:
   - Both separators rethrow `CancellationException` and turn `OutOfMemoryError` into a readable failure.
   - `LocalDspSeparator` calls `ensureActive()` at each progress step, about 50 times per track, so a cancelled job stops mid-track.
   - The app limits imported files to 100 MB and copies them in 64 KB blocks, checking for cancellation on each block.
5. **No partial files**: imports, the demo track and the stems are written to a temporary file and then renamed into place. Leftover `.tmp` files and old imports are deleted at startup.
6. **Playback lifecycle**:
   - `MediaPlayer` is prepared with `prepareAsync()`, so file I/O never blocks the main thread.
   - Playback requests audio focus and pauses when focus is lost.
   - `MainActivity` pauses playback in `onStop()`, except during a configuration change such as a rotation.
   - `MainViewModel.onCleared()` cancels the separation job and releases the player.
7. **Adaptive layout**: from 840 dp wide, the source controls and the playback dashboard sit side by side; below that they stack in one column.

---

## 4. Usage

The app runs the local engine like this (`MainViewModel.runSourceSeparation()`):

```kotlin
val separator: AudioSeparator = LocalDspSeparator()

separator.separateWithProgress(wavBytes, SeparationMode.VOCALS).collect { progress ->
    when (progress) {
        is SeparationProgress.Working -> showProgress(progress.percentage) // 0 to 100
        is SeparationProgress.Done -> (progress.result as? SeparationResult.Success)?.vocals?.let(::save)
        is SeparationProgress.Error -> showError(progress.throwable)
    }
}
```

The remote engine takes a Ktor `HttpClient`, an https endpoint and an optional API key:

```kotlin
val separator = RemoteApiSeparator(client, apiUrl = "https://example.com/separate", apiKey = key)
val result = separator.separate(wavBytes, SeparationMode.INSTRUMENTAL)
```

It posts a multipart form with a `mode` field (`vocals` or `instrumental`) and a `file` part. The service can answer with the WAV bytes directly, or with JSON:

```json
{ "success": true, "vocalUrl": "https://...", "instrumentalUrl": "https://...", "error": null }
```

Unknown JSON keys are ignored. To use this engine in the app, add the `INTERNET` permission to the manifest.

---

## 5. Requirements

- **Target**: Android only (`compileSdk = 37.1`, `minSdk = 26`, `targetSdk = 37`), JVM toolchain 17.
- **Input**: uncompressed 16-bit stereo PCM WAV.
- **Dependencies**: Jetpack Compose with Material 3, AndroidX Lifecycle, `kotlinx-coroutines`, `kotlinx-serialization-json` and the Ktor client.
- **Module links**: no other module in the repository depends on `:miksing`, and it depends on none of them.

---

## 6. Testing

JVM unit tests live in `src/test`. `LocalDspSeparatorTest` checks both formulas sample by sample, `DspWavReaderTest` covers malformed and hostile WAV headers, and `RemoteApiSeparatorTest` drives `RemoteApiSeparator` against a Ktor `MockEngine`:

```bash
./gradlew :miksing:testDebugUnitTest
```

# Implementation Plan - Fix CastContext Initialization Error

The application crashes on startup with a `java.lang.IllegalStateException: Failed to initialize CastContext with manifest options.` This occurs because the `OptionsProvider` class name specified in `AndroidManifest.xml` does not match the actual fully qualified name of the `CastProvider` class.

## Proposed Changes

### Android Manifest

#### [MODIFY] [AndroidManifest.xml](file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/src/main/AndroidManifest.xml)
- Correct the `com.google.android.gms.cast.framework.OPTIONS_PROVIDER_CLASS_NAME` metadata value from `com.tregz.tremenz.cast.CastProvider` to `com.tregz.tremenz.io.cast.CastProvider`.

## Verification Plan

### Manual Verification
- Deploy the application to a device or emulator.
- Verify that `MainActivity` starts without the `FATAL EXCEPTION: main` crash.
- Verify that the Cast icon (if present in the UI) correctly initializes.

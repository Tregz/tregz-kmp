# Run JS Dev Server & Update Web Bundles

When completing any task that edits website or web project code, you must always ensure the changes are compiled and served to localhost:

1. **If a dev server is already running** (e.g. webpack dev server on port 8080):
   Run the compile/sync task for the modified module so the running dev server hot-reloads the changes:
   - **Tremenz**: `./gradlew :tremenz:shared:jsDevelopmentExecutableCompileSync`
   - **Quiz**: `./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync`
   - **Robbins**: `./gradlew :robbins:jsDevelopmentExecutableCompileSync`

2. **If starting a new dev server**:
   Use the corresponding module task from the repository root:
   - **Tremenz**: `./gradlew :tremenz:shared:jsBrowserDevelopmentRun`
   - **Quiz**: `./gradlew :quiz:shared:jsBrowserDevelopmentRun` (or `wasmJsBrowserDevelopmentRun`)
   - **Robbins**: `./gradlew :robbins:jsBrowserDevelopmentRun`

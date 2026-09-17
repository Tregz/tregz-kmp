# Implementation Roadmap: Tremenz KMP Migration Phase 5

## 1. Overview & Context
- **Objective**: Execute Phase 5 of the Tremenz KMP migration (Web Entry Point & Static Asset Integration).
- **Root Cause / Motivation**: The web target needs to be connected to the static assets (HTML/CSS) to render the UI on the web.
- **Blast Radius**: `tremenz/shared` web resources and configuration. Low risk to Android.

## 2. Invariants & Repository Rules
- [ ] No inline fully-qualified class names (all imports top-level).
- [ ] UI loading states use `Modifier.shimmerSkeleton()` inside `LoadingProvider`.
- [ ] Threading / Coroutines: Dispatcher injection via Koin (no hardcoded `Dispatchers.IO`).

## 3. Step-by-Step Implementation Recipes

### Step 3.1: Add firebase.json
- **Target File**: `file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/shared/firebase.json`
- **Action**: Create file.
- **Code Change**:
```json
{
  "hosting": {
    "public": "build/kotlin-webpack/js/productionExecutable",
    "ignore": [
      "firebase.json",
      "**/*.php",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

### Step 3.2: Remove PHP files
- **Action**: Delete these files if they exist:
  - `tremenz/shared/src/jsMain/resources/booking.php`
  - `tremenz/shared/src/jsMain/resources/en/booking.php`
  - `tremenz/shared/src/jsMain/resources/fr/booking.php`
  - `tremenz/shared/src/jsMain/resources/order-fr.php`

### Step 3.3: Modify index.html
- **Target File**: `file:///Users/Jerome/Code/Kotlin/Tregz/tremenz/shared/src/jsMain/resources/index.html`
- **Code Change**:
  - Replace `<script type="module" defer src="index.js?v=0.58"></script>` with `<script type="application/javascript" src="/shared.js"></script>` in `<head>`.
  - Empty the `<body>...</body>` block. Replace the entire content inside `<body>` with a simple loading SVG (or empty body) to let Compose Web render.
  - E.g.
```html
<body style="text-align: center; align-content: center">
<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 50 50" role="presentation">
    <circle cx="25" cy="25" r="20" stroke="#ccc" stroke-width="4" fill="none"/>
    <circle cx="25" cy="25" r="20" stroke="#333" stroke-width="4" fill="none" stroke-linecap="round"
            stroke-dasharray="90 125">
        <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="1s"
                          repeatCount="indefinite"/>
    </circle>
</svg>
</body>
```

## 4. Verification & Testing Matrix
- **Unit Test Files**: N/A for static assets.
- **Gradle Tasks**:
  ```bash
  ./gradlew :tremenz:shared:jsBrowserDevelopmentRun
  ```
- **Expected Outcome**: Task succeeds, and web app serves via webpack dev server without PHP errors.

## 5. Claude Code Execution Directives
- Read all target files before modifying.
- Apply step 3.1 through 3.3 in strict sequential order.
- Verify using `./gradlew :tremenz:shared:jsBrowserDevelopmentRun --dry-run` or similar build command.

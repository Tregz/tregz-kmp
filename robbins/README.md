# Robbins — Compose for Web Family Site on Firebase Hosting

`robbins` (`com.tregz.robbins`) is the source of [robbins.ca](https://robbins.ca), a small site for two people: Jerome Robbins, a mobile developer, and Terrence Robbins, a leather carver. The landing page and the two personal pages are drawn by Compose Multiplatform on a canvas, compiled to Kotlin/JS. Plain HTML pages sit next to the app for content that must work without the canvas: crawlable page text, a printable résumé, a privacy policy and a 404 page. The build output is served by Firebase Hosting.

---

## 1. Contents

### Compose screens (`src/commonMain`)

| Path | Screen | What it shows |
|---|---|---|
| `/` | `Main` | The landing page: a logo, one button per person, and an animated `Forest` of growing trees drawn on a `Canvas`. |
| `/jerome` | `Jerome` | A one-page portfolio in French, built from `JeromeNav`, `JeromeHero`, `JeromeSkills`, `JeromeAbout` and `JeromeContact`. The nav bar scrolls to each section. |
| `/terrence` | `Terrence` | A page in English for a leather carving studio, with an eight-image slideshow and contact details. |

`App.kt` holds the `Screen` enum and two `App` overloads: one keeps its own screen with `rememberSaveable`, the other lets the host own the screen. `ui/Theme.kt` builds a light Material 3 scheme from a `ThemeBrand`. Fonts (Geist, Geist Mono, Instrument Serif) and images live in `src/commonMain/composeResources`.

### Static files (`src/webMain/resources`)

| File | Purpose |
|---|---|
| `index.html`, `jerome/index.html`, `terrence/index.html` | Entry pages for the three Compose screens. Each one loads the same `robbins.js` bundle and carries its own title, description, canonical link, Open Graph tags, Schema.org JSON-LD and visually hidden text. |
| `jerome/cv/` | Bilingual (French and English) résumé in plain HTML and CSS. `cv.js` switches between FR + EN, FR and EN views, keeps the choice in a `?lang=` query parameter, and opens the print dialog. `cv.css` lays the page out at US Letter size for print and PDF. |
| `jerome/resume/index.html` | English-only, one-page version of the résumé. It reuses `cv.css` and `cv.js`. This page is new and not yet committed. |
| `shell.js`, `shell.css` | The loading spinner and its guard (see section 2). |
| `privacy.html`, `404.html` | Privacy policy and the not-found page (`noindex`). |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Crawler files (see section 4). |

---

## 2. How It Works

1. **One bundle, three entry pages**: every Compose page loads the same `robbins.js`. `main.kt` reads `window.location.pathname` and picks the `Screen`. Firebase Hosting serves `jerome/index.html` for `/jerome`, so each path gets its own static `<head>` before any script runs.
2. **URL sync without reloads**: navigation inside the app calls `history.pushState`. A `popstate` listener, registered in a `DisposableEffect`, follows the browser's back and forward buttons. A back button inside the app pops the entry the app pushed instead of adding a new one. On each screen change the app also updates `document.title`, the `<html lang>` attribute (`fr` on `/jerome`, `en` elsewhere) and the canonical link. If the History API is blocked, navigation keeps working in memory.
3. **Static text for crawlers and screen readers**: the canvas has no readable text, so each entry page puts its description in a `visually-hidden` `<main>`, plus a footer of real links between the pages.
4. **Loading guard (`shell.js`)**:
   - It removes the spinner once a canvas exists or the spinner has left the document.
   - It shows a "Reload" message if `robbins.js` fails to load or nothing appears after 30 seconds. The message is in French when the page language is French.
   - Safari can drop the canvas's WebGL context, and Compose does not recover. `shell.js` wraps `HTMLCanvasElement.prototype.getContext` and shows the same message on `webglcontextlost`, because the canvas sits in a closed shadow root.
5. **The forest stays light on the GPU**: `Forest` redraws a bitmap while the trees grow. It caps the bitmap at 2 megapixels and debounces window resizes by 300 ms, which keeps Safari from losing the WebGL context.
6. **Analytics are optional**: `main.kt` initializes the Firebase JS SDK inside a `try` block, so a blocked or failing init only logs a warning and the UI still starts. The Firebase web config in `main.kt` is a public client identifier, not a secret.

### Shared `design` module

`robbins` depends on `:design` and uses:

- `ThemeColor.light(ThemeBrand(...))` and `TregzShapes` in `ui/Theme.kt`.
- `isReducedMotion()` in `Forest` and `JeromeHero`. When the user asks for less motion, the hero has no infinite animations and the marquee does not scroll.

### Targets

`build.gradle.kts` declares Android, `iosArm64`, `iosSimulatorArm64` (framework `RobbinsKit`) and `js` (browser) targets. Only the `js` target has an entry point (`src/webMain/kotlin/com/tregz/robbins/main.kt`); no other module in the repository consumes the Android or iOS outputs.

---

## 3. Running & Deploying

Run the webpack dev server:

```bash
./gradlew :robbins:jsBrowserDevelopmentRun
```

After editing code while the server runs, rebuild the development bundle so the server picks it up:

```bash
./gradlew :robbins:jsDevelopmentExecutableCompileSync
```

Build the production site:

```bash
./gradlew :robbins:jsBrowserDistribution
```

`jsBrowserProductionWebpack` writes the bundle to `build/kotlin-webpack/js/productionExecutable`. A `copyWebpackResources` task then copies the processed resources (HTML, CSS, `composeResources`, Skiko) into the same folder, and `jsBrowserDistribution` waits for that copy.

Deploy with the Firebase CLI from the `robbins/` folder. `.firebaserc` sets the default project to `robbins-bb140`:

```bash
cd robbins
firebase deploy --only hosting
```

`firebase.json` serves `build/kotlin-webpack/js/productionExecutable`, without trailing slashes. It skips source maps, `skikod8.mjs` and `*.LICENSE.txt` files, and sets these headers:

- **Security**: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `X-Frame-Options: DENY`, and a `Content-Security-Policy-Report-Only` policy.
- **Caching**: `no-cache` on `/`, HTML files, `/jerome`, `/terrence`, `/jerome/cv` and on scripts, Wasm and fonts. Images are cached for one day.

Because scripts and styles are revalidated, the three Compose entry pages, `jerome/cv/index.html` and `jerome/resume/index.html` also add a version query (for example `robbins.js?v=20261125-2`) to their script and stylesheet links. Change the version in each page when a release must bypass a cache in front of Firebase.

---

## 4. SEO & Crawlers

- **`robots.txt`** allows all crawlers, AI crawlers included, and points to the sitemap.
- **`sitemap.xml`** lists `/`, `/jerome`, `/jerome/cv`, `/jerome/resume`, `/terrence` and `/privacy.html`, each with a `lastmod` date.
- **`llms.txt`** describes the site and each page in plain text for language models. It states that the pages are drawn on a canvas, so this file and the hidden page text are the crawlable description.
- **JSON-LD**: the landing page publishes a `WebSite` and two `Person` nodes. `/jerome` adds a `ProfilePage` and a `BreadcrumbList`.

---

## 5. Testing

The module has no test sources. To check that it builds, run the production build:

```bash
./gradlew :robbins:jsBrowserDistribution
```

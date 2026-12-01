# Shared — Tregz Web Shell & Static Pages

`shared` holds the static files of the [tregz.com](https://tregz.com) website: the HTML page that loads the Tregz Quiz web app, the legal pages, the curated quiz pages and the files for search engines and AI crawlers.

It is not a Gradle module and has no code of its own. The quiz web app adds `shared/src/webMain/resources` to its `jsMain` resources (`quiz/shared/build.gradle.kts`). Everything here is therefore bundled with the app and deployed by `quiz/shared/firebase.json`.

---

## 1. Contents

| Path | Purpose |
|---|---|
| `index.html` | The web app's HTML page: meta tags, Open Graph, JSON-LD structured data and a loading spinner. |
| `boot.js` | Loads `shared.js`, the compiled Kotlin/JS app. It shows an error message if the bundle fails to load or hasn't drawn after 30 seconds. It is a separate file so it still works under a strict Content Security Policy. |
| `styles.css` | Styles for `index.html` (the spinner and the loading error message). |
| `404.html` | The "page not found" page. |
| `privacy.html` | Privacy policy (required by Google Play and the App Store). |
| `delete-account.html` | How to delete your account and data (required by Google Play). |
| `quiz/`, `fr/quiz/` | Hand-written quiz pages in English and French, plus a quiz directory (`index.html`). |
| `robots.txt`, `sitemap.xml` | Crawl rules and the sitemap for search engines. |
| `llms.txt` | A plain-text summary of the site and its pages for AI assistants. |
| `og-image.jpg` | The preview image shown when the site is shared. |
| `coding` | A symlink to `coding/src/webMain/resources`, which publishes the Café Coding site at `/coding/` (see [coding/README.md](../coding/README.md)). |

The quiz app draws itself on a canvas, which crawlers cannot read. The static quiz pages, `llms.txt` and the sitemaps give search engines and AI assistants real HTML to index.

---

## 2. Working With It

- **Cache busting**: when you deploy a new app bundle, bump the `?v=` version of `shared.js` in two places that must stay in step:
  - the preload link in `index.html`
  - the script URL in `boot.js`
- **Generated pages**: `functions/scripts/export-static-html.js` writes the ~4,600 generated quiz pages to `quiz/shared/src/jsMain/resources/`, not here. Only hand-written pages belong in `shared/`.
- **Preview**: run the quiz web dev server. These files are served from its root.

  ```bash
  ./gradlew :quiz:shared:jsBrowserDevelopmentRun
  ```

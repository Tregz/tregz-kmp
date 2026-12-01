# Coding — Café Coding Meetup Site

`coding` is the static website of **Café Coding**, a French-language meetup for developers and tech enthusiasts in Trois-Rivières, Québec. It is published at [tregz.com/coding/](https://tregz.com/coding/) and holds the meetup's landing page, the slides of its talks and a browser coding challenge.

It is plain HTML, CSS and JavaScript, with no Gradle module and no build step.

---

## 1. Layout

| Path | Contents |
|---|---|
| `src/webMain/resources/` | The published site (see below). |
| `docs/` | Standalone copies of the talk slides, kept apart from the site. They are not published. |
| `resources/` | Source images (Café logo, event banner). The site doesn't reference them and they are not published. |

### Published pages

| Page | Purpose |
|---|---|
| `index.html` | Landing page: about, upcoming events (Eventbrite), FAQ and contact. |
| `ia.html` | Talk: how apps talk to AI (Apple Intelligence App Intents, the OpenAI Responses API, Anthropic MCP, Google Gemini). |
| `claude.html` | Talk: getting good with Claude Code, fast. |
| `plugins.html` | Talk: plugins and extensions for Gemini and Claude. |
| `kata.html` | Challenge: write a Q-Learning agent for the multi-armed bandit problem, test it in the browser and submit a solution. |

`cafe.css` styles the talk pages and `index.css` the landing page. `app.js` runs the kata:
- it validates an agent against test cases in the browser
- it switches the page between French and English
- it reads and saves the shared solutions in Firestore (`coding/multi-armed-bandit`)

---

## 2. How It Is Served

The site has no hosting configuration of its own and is published by the quiz web app:

1. `shared/src/webMain/resources/coding` is a symlink to `coding/src/webMain/resources`.
2. `quiz/shared/build.gradle.kts` adds `shared/src/webMain/resources` to its `jsMain` resources, so the pages are bundled under `/coding/`.
3. `quiz/shared/firebase.json` deploys the bundle to Firebase Hosting, with a report-only Content Security Policy for `/coding/**`.

To preview it locally, run the quiz web dev server and open `http://localhost:<port>/coding/`:

```bash
./gradlew :quiz:shared:jsBrowserDevelopmentRun
```

---

## 3. Notes

- **Firebase config**: the `firebaseConfig` object in `app.js` holds public client identifiers, not secrets (see [environment/README.md](../environment/README.md)). `quiz/shared/firestore.rules` protects the kata document: only signed-in users can read it or write to it, only its `solutions` and `users` lists can be written, and their sizes are capped.
- **Without Firebase**: if the Firebase SDK is unavailable, `app.js` skips Firestore. The kata still runs, but the shared solutions are not shown or saved.

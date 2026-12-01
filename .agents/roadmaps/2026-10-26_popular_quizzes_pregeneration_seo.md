# Architectural Plan: Pre-Generating Popular Quizzes, Category Browsing & SEO Web Discovery

**Date**: 2026-10-26  
**Module**: `quiz` (`functions/`, `quiz/shared/`, `quiz/compose/`, Firestore `quizzes`)  
**Status**: Proposal / Ready for Review  

---

## 1. Objectives & Motivation

1. **Eliminate On-Demand Latency & API Quota Usage**:
   Instead of generating popular subjects on-demand when a user queries them in the app, pre-generate high-quality 100-question sets offline and seed them directly into Firestore.
2. **Browse Quizzes by Category (Client & Web)**:
   Organize quizzes into structured categories (e.g. Geography, Science, History, Pop Culture, Music, Cinema) so players can easily discover and browse topics rather than relying on search or an unorganized flat list.
3. **Instant Bilingual Support (EN & FR)**:
   Pre-generate French localizations (`strings.fr`) and French category labels alongside English source content so that language switching has zero delay.
4. **Crawlable Category & Quiz Pages for SEO**:
   Create a structured SEO hierarchy for web search engines:
   - Root Directories: `/quiz/` & `/fr/quiz/`
   - Category Hub Pages: `/quiz/category/{category-slug}.html` & `/fr/quiz/categorie/{category-slug}.html`
   - Individual Quizzes: `/quiz/{quiz-slug}.html` & `/fr/quiz/{quiz-slug}.html`
   - Rich breadcrumbs linking quizzes back to their category hubs.
5. **Data Layer Readiness for Settings / Quick Access**:
   Add `popular: true` and `category: String` to the data layer with optimized Firestore querying, allowing the Compose UI to display category filter chips and quick-launch cards.

---

## 2. Category Taxonomy (EN & FR)

A lean, standard taxonomy covering core trivia domains:

| Category ID (`slug`) | English Label (`name.en`) | French Label (`name.fr`) | Icon / Emoji | Example Pre-Generated Topics |
|---|---|---|---|---|
| `geography` | Geography & Travel | Géographie & Voyages | 🌍 | World Capitals, Countries & Flags, World Wonders |
| `science` | Science & Nature | Sciences & Nature | 🔬 | Solar System, Human Anatomy, Animals & Wildlife |
| `history` | History & Civilizations | Histoire & Civilisations | 🏛️ | World War II, Ancient Egypt, Roman Empire |
| `music` | Music & Artists | Musique & Artistes | 🎵 | The Beatles, 80s Rock Anthems, Classical Composers |
| `cinema` | Cinema & TV Shows | Cinéma & Séries | 🎬 | French Cinema Classics, Academy Award Winners, Sci-Fi Movies |
| `literature` | Arts & Literature | Arts & Littérature | 📚 | Classic Literature, Famous Painters, World Mythology |
| `pop-culture` | Pop Culture & Gaming | Culture Pop & Jeux | 🎮 | 90s Nostalgia, Video Game History, Superhero Lore |

---

## 3. System Architecture

```mermaid
flowchart TD
    subgraph Offline / Seed Generation
        A["Curated Catalog by Category (popular-topics.json)"] --> B["Node.js Batch Task (seed-popular.js)"]
        B -->|Gemini API| C["Generate 100 Questions (EN)"]
        B -->|Gemini API| D["Translate Questions (FR)"]
        C & D --> E["Assign Category & Slug Metadata"]
        E -->|Firebase Admin SDK| F[("Firestore: collection('quizzes')")]
    end

    subgraph Search Engines & Web Crawlers (SSR via Firebase Functions)
        G["Search Engines (Googlebot)"] -->|GET /quiz/ & /fr/quiz/| H["Directory Hub (All Categories)"]
        G -->|GET /quiz/category/:slug.html| I["Category Hub (Quizzes in Category)"]
        G -->|GET /quiz/:slug.html| J["Quiz Detail Page (with Category Breadcrumbs)"]
        G -->|GET /sitemap-quizzes.xml| K["XML Sitemap (Quizzes & Category Hubs)"]
        H & I & J & K -->|Reads| F
    end

    subgraph Client Apps (Mobile & Web via Compose)
        L["Quiz Compose Settings Screen"] -->|Query by Category| F
        L --> M["Category Filter Chips (Geography, Music, ...)"]
        M --> N["Instant Quiz Start (No Gemini generation lag)"]
    end
```

---

## 4. Detailed Workstreams

### Workstream A: Category Data Model in Firestore
Each document in `quizzes` will include:
```json
{
  "name": "World Capitals",
  "slug": "world-capitals",
  "popular": true,
  "category": "geography",
  "category_name": {
    "en": "Geography & Travel",
    "fr": "Géographie & Voyages"
  },
  "created_at": "2026-10-26T12:00:00Z",
  "questions": [
    {
      "inquiry": "What is the capital of Australia?",
      "options": ["Canberra", "Sydney", "Melbourne", "Brisbane"],
      "score": 0,
      "total": 0
    }
  ],
  "strings": {
    "fr": [
      {
        "inquiry": "Quelle est la capitale de l'Australie ?",
        "options": ["Canberra", "Sydney", "Melbourne", "Brisbane"]
      }
    ]
  }
}
```

Firestore index:
- Single-field index on `category` (Ascending) for fast querying by category.
- Compound index on `category` (Ascending) + `popular` (Ascending) if filtered simultaneously.

---

### Workstream B: Crawlable Category & Quiz Web Pages (SEO in EN & FR)

Enhance [functions/index.js](file:///Users/Jerome/Code/Kotlin/Tregz/functions/index.js) and `firebase.json`:

1. **Routing Hierarchy**:
   - `/quiz/` and `/fr/quiz/`: Main Quiz Directory listing all categories with top popular quizzes.
   - `/quiz/category/:categorySlug.html` and `/fr/quiz/categorie/:categorySlug.html`: Category landing pages containing all quizzes in that category, with descriptions and direct links.
   - `/quiz/:quizSlug.html` and `/fr/quiz/:quizSlug.html`: Quiz page with 20 preview questions, answers revealable via `<details>`, and direct CTA to play in the app.
2. **Internal Linking & SEO Breadcrumbs**:
   - Breadcrumb navigation:
     - EN: `Home` > `Quizzes` > `Geography & Travel` > `World Capitals Quiz`
     - FR: `Accueil` > `Quiz` > `Géographie & Voyages` > `Quiz Capitales du Monde`
   - Both visual HTML breadcrumbs and `BreadcrumbList` JSON-LD schema linking back to the category URL.
3. **XML Sitemap (`/sitemap-quizzes.xml`)**:
   - Dynamic sitemap updated to emit URLs for:
     - Every category hub (`/quiz/category/...` and `/fr/quiz/categorie/...`)
     - Every quiz page (`/quiz/...` and `/fr/quiz/...`)
     - Priority `0.8` for categories, `0.6` for individual quizzes.

---

### Workstream C: Offline Pre-Generation Task (`functions/scripts/`)

A script (`functions/scripts/seed-popular.js`) with structured input catalog:
1. `popular-topics.json`: Grouped by category, containing 3–5 initial high-traffic subjects per category.
2. Idempotent execution:
   - Check if `quizzes` already has a quiz with matching `slug` or `name`.
   - If not, invoke Gemini Flash to generate 100 questions.
   - Invoke Gemini Flash to localize into French.
   - Insert document with `category` and `popular: true`.
3. CLI flags:
   - `node scripts/seed-popular.js --category=geography` (generate only one category)
   - `node scripts/seed-popular.js --dry-run` (inspect without writing to Firestore)

---

### Workstream D: Client App Category Browsing (Settings & Quick Access)

1. **`CloudExam` Interface Extension**:
   ```kotlin
   // In quiz/compose/.../CloudExam.kt
   suspend fun categories(): List<Category>
   suspend fun byCategory(category: String): List<Trivia>
   suspend fun popular(): List<Trivia>
   ```
2. **Settings Screen UX**:
   - In [Settings.kt](file:///Users/Jerome/Code/Kotlin/Tregz/quiz/compose/src/commonMain/kotlin/com/tregz/quiz/compose/ui/Settings.kt), augment the subject selection dialog:
     - Horizontal `FilterChip` row for categories (All, Geography, Science, Music, etc.).
     - Clicking a chip filters the visible popular quizzes.
     - Tapping a quiz immediately selects it and switches to the quiz page without AI latency.

---

## 5. Implementation Roadmap & Steps

| Step | Component | Description |
|---|---|---|
| **1** | `functions/scripts/categories.json` & `popular-topics.json` | Define category taxonomy and initial popular topic catalog. |
| **2** | `functions/scripts/seed-popular.js` | Create idempotent batch generator (Gemini Flash + translation + Firestore Admin). |
| **3** | `functions/index.js` (SSR Web) | Add category hub renderer (`/quiz/category/...`), root directory (`/quiz/`), and category breadcrumbs. |
| **4** | `quiz/shared/firebase.json` | Update hosting rewrites for category routes if needed. |
| **5** | Verification & Dry Run | Seed 2 categories (e.g. Geography & Music), verify Firestore documents, test SSR web pages and XML sitemap. |
| **6** | `quiz/compose` & `quiz/shared` | Extend `CloudExam` and add category filter chips in `Settings.kt`. |


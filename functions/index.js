const { onCall, onRequest, HttpsError } = require('firebase-functions/v2/https');
const { initializeApp, getApps } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const youtubedl = require('youtube-dl-exec');

if (getApps().length === 0) {
    initializeApp();
}
const db = getFirestore();

const YTDLP_TIMEOUT_MS = 45 * 1000;
const CATALOG_TTL_MS = 60 * 1000;

/**
 * Maps a yt-dlp audio codec / URL extension to a playable MIME type.
 */
function audioMimeType(output) {
    const ext = String(output.ext || '').toLowerCase();
    const byExt = {
        m4a: 'audio/mp4',
        mp4: 'audio/mp4',
        webm: 'audio/webm',
        opus: 'audio/ogg',
        ogg: 'audio/ogg',
        mp3: 'audio/mpeg',
        aac: 'audio/aac',
        wav: 'audio/wav',
    };
    return byExt[ext] || 'application/octet-stream';
}

/**
 * Classifies a yt-dlp failure into a callable error code.
 */
function classifyYtDlpError(error) {
    if (error && (error.timedOut || error.killed)) {
        return new HttpsError('deadline-exceeded', 'Audio extraction timed out');
    }
    const text = `${error && error.stderr ? error.stderr : ''} ${error && error.message ? error.message : ''}`.toLowerCase();
    if (text.includes('video unavailable') || text.includes('private video') || text.includes('has been removed')) {
        return new HttpsError('not-found', 'Video is unavailable');
    }
    if (text.includes('sign in') || text.includes('age-restricted') || text.includes('not available in your country')) {
        return new HttpsError('failed-precondition', 'Video cannot be accessed');
    }
    if (text.includes('429') || text.includes('too many requests')) {
        return new HttpsError('resource-exhausted', 'Upstream rate limit reached, retry later');
    }
    return new HttpsError('internal', 'Failed to extract audio url');
}

// App Check is enforced and the caller must be signed in. No client currently calls this
// function; any client must enable App Check and Firebase Auth before this is deployed.
exports.extractAudioUrl = onCall({
    enforceAppCheck: true,
    maxInstances: 5,
    concurrency: 1,
    timeoutSeconds: 60,
    memory: '512MiB',
}, async (request) => {
    if (!request.auth) {
        throw new HttpsError('unauthenticated', 'Sign-in is required');
    }
    const videoId = request.data?.videoId;
    if (!videoId || typeof videoId !== 'string' || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        throw new HttpsError('invalid-argument', 'The function must be called with a valid 11-character YouTube videoId');
    }

    let output;
    try {
        const url = `https://www.youtube.com/watch?v=${videoId}`;
        output = await youtubedl(url, {
            dumpJson: true,
            noWarnings: true,
            preferFreeFormats: true,
            format: 'bestaudio/best',
        }, { timeout: YTDLP_TIMEOUT_MS });
    } catch (error) {
        console.error("Error extracting audio:", error);
        throw classifyYtDlpError(error);
    }

    let parsed = null;
    try {
        parsed = new URL(output && output.url);
    } catch (_) {
        parsed = null;
    }
    if (!parsed || parsed.protocol !== 'https:') {
        console.error('yt-dlp returned no usable https url for', videoId);
        throw new HttpsError('not-found', 'No playable audio stream found');
    }

    return {
        url: parsed.toString(),
        mimeType: audioMimeType(output)
    };
});

function slugify(text) {
    return String(text == null ? '' : text).toLowerCase().trim()
        .normalize('NFD').replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Slug for a quiz document: the name slug, or the document id when the name has no Latin
 * characters (so the route, canonical and sitemap never collapse to an empty slug).
 */
function quizSlug(doc) {
    return slugify(doc.name) || slugify(doc.id) || String(doc.id);
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/**
 * Serialises a value for a JSON-LD script block. Escapes characters that could close the
 * script element or break JavaScript parsers (<, >, &, U+2028, U+2029).
 */
function jsonLd(value) {
    return JSON.stringify(value, null, 2)
        .replace(/</g, '\\u003c')
        .replace(/>/g, '\\u003e')
        .replace(/&/g, '\\u0026')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');
}

const categoriesCatalog = require('./scripts/categories.json');
const categoryMap = new Map(categoriesCatalog.map(c => [c.id, c]));

const fs = require('fs');
const path = require('path');
const detailedCatalogPath = path.join(__dirname, 'scripts/catalog-detailed.json');
let localCatalogSeeds = null;

function getLocalCatalogSeeds() {
    if (localCatalogSeeds) return localCatalogSeeds;
    if (fs.existsSync(detailedCatalogPath)) {
        try {
            const raw = JSON.parse(fs.readFileSync(detailedCatalogPath, 'utf8'));
            const list = [];
            for (const [catId, topics] of Object.entries(raw)) {
                for (const t of topics) {
                    list.push({
                        id: t.slug,
                        name: t.name,
                        nameFr: t.nameFr,
                        slug: t.slug,
                        category: catId,
                        popular: true
                    });
                }
            }
            localCatalogSeeds = list;
            return localCatalogSeeds;
        } catch (_) {}
    }
    return [];
}

let catalogCache = { at: 0, quizzes: null };

/** The only fields the sitemap and list pages read; questions stay out of the catalog. */
const CATALOG_FIELDS = ['name', 'slug', 'category', 'questionCount'];

/**
 * Loads the quiz catalog with a short in-memory TTL (per instance) and skips documents
 * whose name is missing or not a string. Falls back to pre-generated seeds catalog.
 * Projected to CATALOG_FIELDS: a full document carries 100 questions and their translations,
 * so reading them all for a list of links cost tens of MB per refresh.
 */
async function loadCatalog() {
    const now = Date.now();
    if (catalogCache.quizzes && now - catalogCache.at < CATALOG_TTL_MS) {
        return catalogCache.quizzes;
    }
    let quizzes = [];
    try {
        const snapshot = await db.collection('quizzes').select(...CATALOG_FIELDS).get();
        quizzes = snapshot.docs
            .map(d => ({ id: d.id, ...d.data() }))
            .filter(d => typeof d.name === 'string' && d.name.trim().length > 0);
    } catch (err) {
        console.warn('Could not load quizzes from Firestore:', err && err.message);
    }

    if (quizzes.length === 0) {
        quizzes = getLocalCatalogSeeds();
    } else {
        const existingSlugs = new Set(quizzes.map(q => quizSlug(q)));
        for (const local of getLocalCatalogSeeds()) {
            if (!existingSlugs.has(local.slug)) {
                quizzes.push(local);
            }
        }
    }

    catalogCache = { at: now, quizzes };
    return quizzes;
}

/**
 * Finds a single quiz by slug: indexed query on the stored slug field first, then a scan
 * of the cached catalog with seed hydration fallback.
 */
async function findQuiz(slug) {
    const wanted = slugify(slug);
    if (wanted) {
        try {
            const hit = await db.collection('quizzes').where('slug', '==', wanted).limit(1).get();
            if (!hit.empty) {
                const d = hit.docs[0];
                const data = { id: d.id, ...d.data() };
                if (typeof data.name === 'string' && data.name.trim().length > 0) return data;
            }
        } catch (err) {
            console.warn('Firestore query failed in findQuiz:', err && err.message);
        }
    }
    const all = await loadCatalog();
    const lower = slug.toLowerCase();
    const listed = all.find(d => d.name.toLowerCase() === lower || quizSlug(d) === wanted || d.id === slug);
    // The catalog is projected, so the page needs the full document behind the match. Local
    // seed entries (popular, id = slug) have no document and are hydrated from their file below.
    let matched = listed;
    if (listed && !listed.popular) {
        try {
            const full = await db.collection('quizzes').doc(listed.id).get();
            if (full.exists) matched = { id: full.id, ...full.data() };
        } catch (err) {
            console.warn('Firestore read failed in findQuiz:', err && err.message);
        }
    }
    if (matched && (!matched.questions || matched.questions.length === 0)) {
        const seedPath = path.join(__dirname, 'scripts/seeds', matched.category || '', `${matched.slug}.json`);
        if (fs.existsSync(seedPath)) {
            try {
                return JSON.parse(fs.readFileSync(seedPath, 'utf8'));
            } catch (_) {}
        }
    }
    return matched || null;
}

/**
 * On-demand Server-Side Rendering for quizzes and category hubs (EN and FR).
 * Served by Firebase Hosting via /quiz/** and /fr/quiz/** rewrites.
 */
exports.renderQuiz = onRequest(async (req, res) => {
    try {
        const isFr = req.path.startsWith('/fr/quiz');
        const lang = isFr ? 'fr' : 'en';
        const rawPath = req.path.replace(/^\/(?:fr\/)?quiz\/?/, '').replace(/\.html$/, '');
        let slug;
        try {
            slug = decodeURIComponent(rawPath).trim();
        } catch (_) {
            res.set('Cache-Control', 'public, max-age=60');
            return res.status(404).send('Not Found');
        }

        // 1. Root directory listing: /quiz/ or /fr/quiz/
        if (!slug || slug === 'index') {
            return renderDirectoryPage(res, isFr, await loadCatalog());
        }

        // 2. Category hub: /quiz/category/{id} or /fr/quiz/categorie/{id}
        if (slug.startsWith('category/') || slug.startsWith('categorie/')) {
            const catId = slug.replace(/^(?:category|categorie)\//, '').trim().toLowerCase();
            return renderCategoryPage(res, isFr, catId, await loadCatalog());
        }

        // 3. Individual quiz page
        const matchedDoc = await findQuiz(slug);
        const matchedName = matchedDoc ? matchedDoc.name : '';
        const matchedSlug = matchedDoc ? quizSlug(matchedDoc) : '';

        if (!matchedDoc) {
            res.set('Cache-Control', 'public, max-age=60');
            const notFoundTitle = isFr ? 'Quiz introuvable – Tregz Quiz' : 'Quiz Not Found – Tregz Quiz';
            const notFoundMsg = isFr 
                ? `Ce quiz n'existe pas encore. Vous pouvez le créer instantanément dans l'<a href="/?quiz=${encodeURIComponent(slug)}">application Tregz Quiz</a>.`
                : `The requested quiz does not exist yet. You can create it instantly in the <a href="/?quiz=${encodeURIComponent(slug)}">Tregz Quiz app</a>.`;
            const backLink = isFr ? '<a href="/fr/quiz/">&larr; Répertoire des quiz</a>' : '<a href="/quiz/">&larr; Back to Quiz Directory</a>';

            return res.status(404).send(`<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8"><title>${notFoundTitle}</title>
  <meta name="robots" content="noindex">
  <link rel="icon" type="image/png" href="/favicon.png">
  <style>body{font-family:system-ui;max-width:600px;margin:3rem auto;padding:1rem;color:#333;background:#0f1117;color:#f0f3fa;}</style>
</head>
<body>
  <h1>${notFoundTitle}</h1>
  <p>${notFoundMsg}</p>
  <p>${backLink}</p>
</body>
</html>`);
        }

        // Use localized questions if requesting French and available
        let questions = Array.isArray(matchedDoc.questions) ? matchedDoc.questions : [];
        const frStrings = matchedDoc.strings && matchedDoc.strings.fr;
        if (isFr && Array.isArray(frStrings) && frStrings.length > 0) {
            questions = frStrings;
        }
        questions = questions.filter(q => q && typeof q === 'object');

        const safeName = escapeHtml(matchedName);
        const enUrl = `https://tregz.com/quiz/${matchedSlug}.html`;
        const frUrl = `https://tregz.com/fr/quiz/${matchedSlug}.html`;
        const canonicalUrl = isFr ? frUrl : enUrl;
        const altUrl = isFr ? enUrl : frUrl;
        const altLang = isFr ? 'en' : 'fr';
        const altLabel = isFr ? 'Switch to English (EN)' : 'Passer au français (FR)';
        const playUrl = `https://tregz.com/?quiz=${encodeURIComponent(matchedName)}`;

        // Category resolution for breadcrumb
        const catId = matchedDoc.category;
        const catInfo = catId ? categoryMap.get(catId) : null;
        const catName = catInfo ? (isFr ? catInfo.name.fr : catInfo.name.en) : null;
        const catUrl = catId ? (isFr ? `https://tregz.com/fr/quiz/categorie/${catId}.html` : `https://tregz.com/quiz/category/${catId}.html`) : null;

        const pageTitle = isFr 
            ? `Quiz ${safeName} – ${questions.length} Questions &amp; Réponses Trivia`
            : `${safeName} Quiz – ${questions.length} Trivia Questions &amp; Answers`;
        const metaDesc = isFr
            ? `Testez vos connaissances avec ${questions.length} questions vérifiées sur ${safeName}. Réponses masquées pour l'entraînement et mode direct dans l'app Tregz Quiz.`
            : `Test your knowledge with ${questions.length} verified trivia questions about ${safeName}. Practice self-paced answers and play live in Tregz Quiz.`;

        const schemaQuestions = questions.slice(0, 20).map(q => {
            const options = Array.isArray(q.options) ? q.options : [];
            const correct = options[0] ? options[0] : '';
            const distractors = options.filter(o => o !== correct);
            return {
                "@type": "Question",
                "name": q.inquiry,
                "acceptedAnswer": { "@type": "Answer", "text": correct },
                "suggestedAnswer": distractors.map(d => ({ "@type": "Answer", "text": d }))
            };
        });

        const quizSchema = {
            "@context": "https://schema.org",
            "@type": "Quiz",
            "name": isFr ? `Quiz ${matchedName}` : `${matchedName} Quiz`,
            "description": metaDesc,
            "inLanguage": isFr ? "fr-CA" : "en-US",
            "learningResourceType": "Quiz",
            "hasPart": schemaQuestions
        };

        const breadcrumbElements = [
            { "@type": "ListItem", "position": 1, "name": "Tregz Quiz", "item": isFr ? "https://tregz.com/fr/" : "https://tregz.com/" },
            { "@type": "ListItem", "position": 2, "name": isFr ? "Quiz" : "Quizzes", "item": isFr ? "https://tregz.com/fr/quiz/" : "https://tregz.com/quiz/" }
        ];

        if (catInfo && catUrl) {
            breadcrumbElements.push({
                "@type": "ListItem",
                "position": 3,
                "name": catName,
                "item": catUrl
            });
            breadcrumbElements.push({
                "@type": "ListItem",
                "position": 4,
                "name": matchedName,
                "item": canonicalUrl
            });
        } else {
            breadcrumbElements.push({
                "@type": "ListItem",
                "position": 3,
                "name": matchedName,
                "item": canonicalUrl
            });
        }

        const breadcrumbSchema = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": breadcrumbElements
        };

        let questionsHtml = '';
        const revealText = isFr ? "Voir la réponse" : "Reveal Answer";
        const answerLabel = isFr ? "Réponse correcte :" : "Correct Answer:";

        questions.forEach((q, idx) => {
            const options = Array.isArray(q.options) ? q.options : [];
            const correct = options[0] ? options[0] : '';
            const opts = options.map(opt => `<li style="font-size:0.92rem;padding:0.5rem 0.75rem;background:#222634;border-radius:6px;">${escapeHtml(opt)}</li>`).join('');
            questionsHtml += `
            <li style="background:#181b24;border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:1.25rem 1.5rem;margin-bottom:1.25rem;list-style:none;">
              <h3 style="font-size:1.1rem;margin-bottom:0.85rem;">${idx + 1}. ${escapeHtml(q.inquiry)}</h3>
              <ul style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0.5rem;margin-bottom:0.85rem;list-style:none;padding:0;">${opts}</ul>
              <details style="margin-top:0.5rem;">
                <summary style="cursor:pointer;color:#4f8bf9;font-weight:600;">${revealText}</summary>
                <div style="margin-top:0.5rem;padding:0.65rem 0.85rem;background:rgba(16,185,129,0.1);border-left:3px solid #10b981;border-radius:0 6px 6px 0;">
                  <strong>${answerLabel}</strong> ${escapeHtml(correct)}
                </div>
              </details>
            </li>`;
        });

        const homeText = isFr ? "Accueil" : "Home";
        const quizzesText = isFr ? "Quiz" : "Quizzes";
        const bannerTitle = isFr ? "Pratiquez avec minuteur et score en direct" : "Practice with Live Timer &amp; Scoring";
        const bannerDesc = isFr ? "Jouez ce quiz directement dans l'application web interactive Tregz." : "Play this quiz directly inside the interactive Tregz web app.";
        const playBtnText = isFr ? "Lancer le quiz en direct &rarr;" : "Play in Tregz App &rarr;";

        let breadcrumbNavHtml = `<a href="${isFr ? '/fr/' : '/'}">${homeText}</a> / <a href="${isFr ? '/fr/quiz/' : '/quiz/'}">${quizzesText}</a>`;
        if (catInfo && catUrl) {
            breadcrumbNavHtml += ` / <a href="${isFr ? `/fr/quiz/categorie/${catId}.html` : `/quiz/category/${catId}.html`}">${escapeHtml(catName)}</a>`;
        }
        breadcrumbNavHtml += ` / <span>${safeName}</span>`;

        const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <title>${pageTitle}</title>
  <meta name="description" content="${metaDesc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="fr" href="${frUrl}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
  <link rel="icon" type="image/png" href="/favicon.png">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Tregz Quiz">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${pageTitle}">
  <meta property="og:description" content="${metaDesc}">
  <meta property="og:image" content="https://tregz.com/og-image.jpg">
  <meta property="og:locale" content="${isFr ? "fr_CA" : "en_US"}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${pageTitle}">
  <meta name="twitter:description" content="${metaDesc}">
  <meta name="twitter:image" content="https://tregz.com/og-image.jpg">

  <script type="application/ld+json">
${jsonLd(quizSchema)}
  </script>
  <script type="application/ld+json">
${jsonLd(breadcrumbSchema)}
  </script>

  <style>
    body { background: #0f1117; color: #f0f3fa; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; padding: 1.5rem 1rem; margin: 0; }
    .container { max-width: 820px; margin: 0 auto; }
    a { color: #4f8bf9; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .header-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    .lang-toggle { font-size: 0.82rem; font-weight: 600; padding: 0.25rem 0.65rem; background: #181b24; border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; color: #f0f3fa; }
    .cta-banner { background: #181b24; border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; padding: 1.25rem 1.5rem; margin-bottom: 2.5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
    .play-btn { background: #4f8bf9; color: #fff !important; padding: 0.75rem 1.25rem; border-radius: 8px; font-weight: 600; }
  </style>
</head>
<body>
<div class="container">
  <header>
    <div class="header-top">
      <nav style="font-size:0.875rem;color:#9aa4b8;" aria-label="Breadcrumb">
        ${breadcrumbNavHtml}
      </nav>
      <a href="${altUrl}" class="lang-toggle" hreflang="${altLang}">${altLabel}</a>
    </div>
    <h1 style="font-size:2.1rem;margin-bottom:1rem;">${safeName} Quiz</h1>
    <p style="font-size:1.05rem;color:#9aa4b8;margin-bottom:1.5rem;">${isFr ? `Explorez ${questions.length} questions et réponses sur ${safeName}.` : `Explore ${questions.length} trivia questions and answers on ${safeName}.`}</p>
    <div class="cta-banner">
      <div>
        <h2 style="font-size:1.15rem;margin:0 0 0.25rem 0;">${bannerTitle}</h2>
        <p style="font-size:0.9rem;color:#9aa4b8;margin:0;">${bannerDesc}</p>
      </div>
      <a href="${playUrl}" class="play-btn">${playBtnText}</a>
    </div>
  </header>

  <main>
    <ol style="padding:0;">
      ${questionsHtml}
    </ol>
  </main>

  <footer style="border-top:1px solid rgba(255,255,255,0.12);padding-top:1.5rem;margin-top:3rem;font-size:0.875rem;color:#9aa4b8;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
    <p>&copy; 2026 Tregz Quiz. All rights reserved.</p>
    <nav style="display:flex;gap:1rem;">
      <a href="/">Tregz Quiz Home</a>
      <a href="${isFr ? '/fr/quiz/' : '/quiz/'}">${isFr ? 'Répertoire' : 'Directory'}</a>
      <a href="/coding/">Café Coding</a>
      <a href="/privacy.html">Privacy</a>
    </nav>
  </footer>
</div>
</body>
</html>`;

        res.set('Content-Type', 'text/html; charset=utf-8');
        res.set('Cache-Control', 'public, max-age=3600, s-maxage=86400');
        return res.status(200).send(html);
    } catch (err) {
        console.error('Error rendering dynamic quiz page:', err);
        return res.status(500).send('Internal Server Error');
    }
});

/**
 * Renders the Main Quiz Directory Hub (/quiz/ and /fr/quiz/)
 */
function renderDirectoryPage(res, isFr, allQuizzes) {
    const lang = isFr ? 'fr' : 'en';
    const canonicalUrl = isFr ? 'https://tregz.com/fr/quiz/' : 'https://tregz.com/quiz/';
    const altUrl = isFr ? 'https://tregz.com/quiz/' : 'https://tregz.com/fr/quiz/';
    const altLang = isFr ? 'en' : 'fr';
    const altLabel = isFr ? 'Switch to English (EN)' : 'Passer au français (FR)';

    const title = isFr ? 'Répertoire des Quiz – Explorez par Catégorie' : 'Quiz Directory – Explore by Category';
    const metaDesc = isFr 
        ? 'Parcourez notre collection complète de quiz trivia par catégorie : Géographie, Sciences, Histoire, Musique, Cinéma et plus encore.'
        : 'Browse our comprehensive trivia quiz directory by category: Geography, Science, History, Music, Cinema, and more.';

    let categoriesHtml = '';
    for (const cat of categoriesCatalog) {
        const catName = isFr ? cat.name.fr : cat.name.en;
        const catDesc = isFr ? cat.description.fr : cat.description.en;
        const catHref = isFr ? `/fr/quiz/categorie/${cat.id}.html` : `/quiz/category/${cat.id}.html`;

        const catQuizzes = allQuizzes.filter(q => q.category === cat.id);
        const quizCountLabel = isFr ? `${catQuizzes.length} quiz` : `${catQuizzes.length} quizzes`;

        let sampleLinks = '';
        if (catQuizzes.length > 0) {
            sampleLinks = '<ul style="list-style:none;padding:0;margin:0.75rem 0 0 0;font-size:0.9rem;display:flex;flex-wrap:wrap;gap:0.5rem;">' +
                catQuizzes.slice(0, 4).map(q => {
                    const qSlug = quizSlug(q);
                    const qUrl = isFr ? `/fr/quiz/${qSlug}.html` : `/quiz/${qSlug}.html`;
                    return `<li style="background:#222634;padding:0.25rem 0.6rem;border-radius:6px;"><a href="${qUrl}">${escapeHtml(q.name)}</a></li>`;
                }).join('') +
            '</ul>';
        }

        categoriesHtml += `
        <div style="background:#181b24;border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:1.25rem 1.5rem;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem;">
              <h2 style="font-size:1.25rem;margin:0;"><a href="${catHref}">${escapeHtml(cat.icon)} ${escapeHtml(catName)}</a></h2>
              <span style="font-size:0.8rem;background:rgba(79,139,249,0.15);color:#4f8bf9;padding:0.2rem 0.5rem;border-radius:999px;">${quizCountLabel}</span>
            </div>
            <p style="font-size:0.9rem;color:#9aa4b8;margin:0 0 0.5rem 0;">${escapeHtml(catDesc)}</p>
          </div>
          <div>
            ${sampleLinks}
            <div style="margin-top:1rem;text-align:right;">
              <a href="${catHref}" style="font-size:0.875rem;font-weight:600;">${isFr ? 'Voir tous les quiz &rarr;' : 'Browse all quizzes &rarr;'}</a>
            </div>
          </div>
        </div>`;
    }

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${metaDesc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="en" href="https://tregz.com/quiz/">
  <link rel="alternate" hreflang="fr" href="https://tregz.com/fr/quiz/">
  <link rel="alternate" hreflang="x-default" href="https://tregz.com/quiz/">
  <link rel="icon" type="image/png" href="/favicon.png">
  <style>
    body { background: #0f1117; color: #f0f3fa; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; padding: 1.5rem 1rem; margin: 0; }
    .container { max-width: 900px; margin: 0 auto; }
    a { color: #4f8bf9; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .header-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .lang-toggle { font-size: 0.82rem; font-weight: 600; padding: 0.25rem 0.65rem; background: #181b24; border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; color: #f0f3fa; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.25rem; margin-top: 1.5rem; }
  </style>
</head>
<body>
<div class="container">
  <header>
    <div class="header-top">
      <nav style="font-size:0.875rem;color:#9aa4b8;" aria-label="Breadcrumb">
        <a href="${isFr ? '/fr/' : '/'}">${isFr ? 'Accueil' : 'Home'}</a> / <span>${isFr ? 'Répertoire' : 'Directory'}</span>
      </nav>
      <a href="${altUrl}" class="lang-toggle" hreflang="${altLang}">${altLabel}</a>
    </div>
    <h1 style="font-size:2.2rem;margin-bottom:0.5rem;">${title}</h1>
    <p style="font-size:1.05rem;color:#9aa4b8;margin-bottom:2rem;">${metaDesc}</p>
  </header>

  <main>
    <div class="grid">
      ${categoriesHtml}
    </div>
  </main>

  <footer style="border-top:1px solid rgba(255,255,255,0.12);padding-top:1.5rem;margin-top:3rem;font-size:0.875rem;color:#9aa4b8;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
    <p>&copy; 2026 Tregz Quiz. All rights reserved.</p>
    <nav style="display:flex;gap:1rem;">
      <a href="/">Tregz Quiz Home</a>
      <a href="/coding/">Café Coding</a>
      <a href="/privacy.html">Privacy</a>
    </nav>
  </footer>
</div>
</body>
</html>`;

    res.set('Content-Type', 'text/html; charset=utf-8');
    res.set('Cache-Control', 'public, max-age=3600, s-maxage=86400');
    return res.status(200).send(html);
}

/**
 * Renders Category Hub Landing Page (/quiz/category/:catId.html & /fr/quiz/categorie/:catId.html)
 */
function renderCategoryPage(res, isFr, catId, allQuizzes) {
    const lang = isFr ? 'fr' : 'en';
    const cat = categoryMap.get(catId);

    if (!cat) {
        res.set('Cache-Control', 'public, max-age=60');
        const notFoundTitle = isFr ? 'Catégorie introuvable – Tregz Quiz' : 'Category Not Found – Tregz Quiz';
        return res.status(404).send(`<!DOCTYPE html>
<html><head><title>${notFoundTitle}</title><meta name="robots" content="noindex"></head>
<body style="background:#0f1117;color:#f0f3fa;font-family:system-ui;max-width:600px;margin:3rem auto;padding:1rem;">
  <h1>${notFoundTitle}</h1>
  <p><a href="${isFr ? '/fr/quiz/' : '/quiz/'}">&larr; ${isFr ? 'Retour au répertoire' : 'Back to Directory'}</a></p>
</body></html>`);
    }

    const catName = isFr ? cat.name.fr : cat.name.en;
    const catDesc = isFr ? cat.description.fr : cat.description.en;
    const enUrl = `https://tregz.com/quiz/category/${cat.id}.html`;
    const frUrl = `https://tregz.com/fr/quiz/categorie/${cat.id}.html`;
    const canonicalUrl = isFr ? frUrl : enUrl;
    const altUrl = isFr ? enUrl : frUrl;
    const altLang = isFr ? 'en' : 'fr';
    const altLabel = isFr ? 'Switch to English (EN)' : 'Passer au français (FR)';

    const matchingQuizzes = allQuizzes.filter(q => q.category === cat.id);

    const title = isFr 
        ? `${cat.icon} Quiz ${catName} – Questions Trivia & Pratique`
        : `${cat.icon} ${catName} Quizzes – Trivia Questions & Practice`;
    const metaDesc = isFr
        ? `Découvrez tous nos quiz sur ${catName}. Entraînez-vous avec des questions vérifiées et jouez en direct dans l'application Tregz Quiz.`
        : `Discover all our trivia quizzes in ${catName}. Practice with verified questions and play live in the Tregz Quiz app.`;

    let quizzesHtml = '';
    if (matchingQuizzes.length === 0) {
        quizzesHtml = `<p style="color:#9aa4b8;font-style:italic;">${isFr ? 'Aucun quiz disponible dans cette catégorie pour le moment.' : 'No quizzes currently available in this category.'}</p>`;
    } else {
        quizzesHtml = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.25rem;">';
        matchingQuizzes.forEach(q => {
            const qSlug = quizSlug(q);
            const qUrl = isFr ? `/fr/quiz/${qSlug}.html` : `/quiz/${qSlug}.html`;
            const playUrl = `https://tregz.com/?quiz=${encodeURIComponent(q.name)}`;
            const qCount = Number.isInteger(q.questionCount) ? q.questionCount : 0;
            const qCountLabel = qCount > 0 ? `${qCount} questions` : '';

            quizzesHtml += `
            <div style="background:#181b24;border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:1.25rem;display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <h3 style="font-size:1.15rem;margin:0 0 0.5rem 0;"><a href="${qUrl}">${escapeHtml(q.name)}</a></h3>
                <span style="font-size:0.8rem;color:#9aa4b8;">${qCountLabel}</span>
              </div>
              <div style="margin-top:1.25rem;display:flex;justify-content:space-between;align-items:center;">
                <a href="${qUrl}" style="font-size:0.875rem;">${isFr ? 'Aperçu &rarr;' : 'Preview &rarr;'}</a>
                <a href="${playUrl}" style="background:#4f8bf9;color:#fff!important;padding:0.4rem 0.85rem;border-radius:6px;font-size:0.85rem;font-weight:600;">${isFr ? 'Jouer' : 'Play'}</a>
              </div>
            </div>`;
        });
        quizzesHtml += '</div>';
    }

    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": title,
        "description": metaDesc,
        "url": canonicalUrl,
        "hasPart": matchingQuizzes.map((q, idx) => ({
            "@type": "Quiz",
            "name": q.name,
            "url": isFr ? `https://tregz.com/fr/quiz/${quizSlug(q)}.html` : `https://tregz.com/quiz/${quizSlug(q)}.html`,
            "position": idx + 1
        }))
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Tregz Quiz", "item": isFr ? "https://tregz.com/fr/" : "https://tregz.com/" },
            { "@type": "ListItem", "position": 2, "name": isFr ? "Quiz" : "Quizzes", "item": isFr ? "https://tregz.com/fr/quiz/" : "https://tregz.com/quiz/" },
            { "@type": "ListItem", "position": 3, "name": catName, "item": canonicalUrl }
        ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${metaDesc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="fr" href="${frUrl}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
  <link rel="icon" type="image/png" href="/favicon.png">

  <script type="application/ld+json">
${jsonLd(itemListSchema)}
  </script>
  <script type="application/ld+json">
${jsonLd(breadcrumbSchema)}
  </script>

  <style>
    body { background: #0f1117; color: #f0f3fa; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; padding: 1.5rem 1rem; margin: 0; }
    .container { max-width: 900px; margin: 0 auto; }
    a { color: #4f8bf9; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .header-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .lang-toggle { font-size: 0.82rem; font-weight: 600; padding: 0.25rem 0.65rem; background: #181b24; border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; color: #f0f3fa; }
  </style>
</head>
<body>
<div class="container">
  <header>
    <div class="header-top">
      <nav style="font-size:0.875rem;color:#9aa4b8;" aria-label="Breadcrumb">
        <a href="${isFr ? '/fr/' : '/'}">${isFr ? 'Accueil' : 'Home'}</a> / <a href="${isFr ? '/fr/quiz/' : '/quiz/'}">${isFr ? 'Quiz' : 'Quizzes'}</a> / <span>${escapeHtml(catName)}</span>
      </nav>
      <a href="${altUrl}" class="lang-toggle" hreflang="${altLang}">${altLabel}</a>
    </div>
    <h1 style="font-size:2.2rem;margin-bottom:0.5rem;">${escapeHtml(cat.icon)} ${escapeHtml(catName)}</h1>
    <p style="font-size:1.05rem;color:#9aa4b8;margin-bottom:2rem;">${escapeHtml(catDesc)}</p>
  </header>

  <main>
    ${quizzesHtml}
  </main>

  <footer style="border-top:1px solid rgba(255,255,255,0.12);padding-top:1.5rem;margin-top:3rem;font-size:0.875rem;color:#9aa4b8;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
    <p>&copy; 2026 Tregz Quiz. All rights reserved.</p>
    <nav style="display:flex;gap:1rem;">
      <a href="/">Tregz Quiz Home</a>
      <a href="${isFr ? '/fr/quiz/' : '/quiz/'}">${isFr ? 'Répertoire' : 'Directory'}</a>
      <a href="/coding/">Café Coding</a>
      <a href="/privacy.html">Privacy</a>
    </nav>
  </footer>
</div>
</body>
</html>`;

    res.set('Content-Type', 'text/html; charset=utf-8');
    res.set('Cache-Control', 'public, max-age=3600, s-maxage=86400');
    return res.status(200).send(html);
}

/**
 * Dynamic XML sitemap listing category hubs and quizzes (both EN and FR).
 */
exports.renderQuizSitemap = onRequest(async (req, res) => {
    try {
        const quizzes = await loadCatalog();
        const today = new Date().toISOString().split('T')[0];
        let urls = '';

        // Add Root directories
        urls += `  <url><loc>https://tregz.com/quiz/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n`;
        urls += `  <url><loc>https://tregz.com/fr/quiz/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n`;

        // Add Category Hubs
        for (const cat of categoriesCatalog) {
            urls += `  <url><loc>https://tregz.com/quiz/category/${cat.id}.html</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n`;
            urls += `  <url><loc>https://tregz.com/fr/quiz/categorie/${cat.id}.html</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n`;
        }

        // Add Individual Quizzes
        for (const doc of quizzes) {
            const slug = quizSlug(doc);
            urls += `  <url><loc>https://tregz.com/quiz/${slug}.html</loc><lastmod>${today}</lastmod><priority>0.6</priority></url>\n`;
            urls += `  <url><loc>https://tregz.com/fr/quiz/${slug}.html</loc><lastmod>${today}</lastmod><priority>0.6</priority></url>\n`;
        }

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}</urlset>`;

        res.set('Content-Type', 'application/xml; charset=utf-8');
        res.set('Cache-Control', 'public, max-age=3600, s-maxage=86400');
        return res.status(200).send(xml);
    } catch (err) {
        console.error('Error generating dynamic sitemap:', err);
        return res.status(500).send('Internal Server Error');
    }
});

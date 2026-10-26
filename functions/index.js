const functions = require('firebase-functions/v2');
const { onRequest } = require('firebase-functions/v2/https');
const { initializeApp, getApps } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const youtubedl = require('youtube-dl-exec');

if (getApps().length === 0) {
    initializeApp();
}
const db = getFirestore();

exports.extractAudioUrl = functions.https.onCall(async (request) => {
    const videoId = request.data?.videoId;
    if (!videoId || typeof videoId !== 'string' || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        throw new functions.https.HttpsError('invalid-argument', 'The function must be called with a valid 11-character YouTube videoId');
    }

    try {
        const url = `https://www.youtube.com/watch?v=${videoId}`;
        const output = await youtubedl(url, {
            dumpJson: true,
            noCheckCertificates: true,
            noWarnings: true,
            preferFreeFormats: true,
            format: 'bestaudio/best',
        });
        
        return {
            url: output.url,
            mimeType: output.acodec
        };
    } catch (error) {
        console.error("Error extracting audio:", error);
        throw new functions.https.HttpsError('internal', 'Failed to extract audio url');
    }
});

function slugify(text) {
    return text.toString().toLowerCase().trim()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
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
 * On-demand Server-Side Rendering for any user-created quiz.
 * Served by Firebase Hosting via /quiz/** rewrite and cached on CDN edge.
 */
exports.renderQuiz = onRequest(async (req, res) => {
    try {
        const rawPath = req.path.replace(/^\/quiz\/?/, '').replace(/\.html$/, '');
        const slug = decodeURIComponent(rawPath).trim();

        if (!slug || slug === 'index') {
            return res.redirect(301, '/quiz/');
        }

        const snapshot = await db.collection('quizzes').get();
        let matchedDoc = null;
        let matchedName = '';

        for (const doc of snapshot.docs) {
            const name = doc.data().name;
            if (!name) continue;
            if (name.toLowerCase() === slug.toLowerCase() || slugify(name) === slugify(slug)) {
                matchedDoc = doc.data();
                matchedName = name;
                break;
            }
        }

        if (!matchedDoc) {
            res.set('Cache-Control', 'public, max-age=60');
            return res.status(404).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><title>Quiz Not Found – Tregz Quiz</title>
  <meta name="robots" content="noindex">
  <link rel="icon" type="image/png" href="/favicon.png">
  <style>body{font-family:system-ui;max-width:600px;margin:3rem auto;padding:1rem;color:#333;}</style>
</head>
<body>
  <h1>Quiz not found</h1>
  <p>The requested quiz does not exist yet. You can create it instantly in the <a href="/?quiz=${encodeURIComponent(slug)}">Tregz Quiz app</a>.</p>
  <p><a href="/quiz/">&larr; Back to Quiz Directory</a></p>
</body>
</html>`);
        }

        const questions = matchedDoc.questions || [];
        const safeName = escapeHtml(matchedName);
        const canonicalUrl = `https://tregz.com/quiz/${slugify(matchedName)}.html`;
        const playUrl = `https://tregz.com/?quiz=${encodeURIComponent(matchedName)}`;
        const pageTitle = `${safeName} Quiz – ${questions.length} Trivia Questions &amp; Answers`;
        const metaDesc = `Test your knowledge with ${questions.length} verified trivia questions about ${safeName}. Practice self-paced answers and play live in Tregz Quiz.`;

        const schemaQuestions = questions.slice(0, 20).map(q => {
            const correct = q.options && q.options[0] ? q.options[0] : '';
            const distractors = (q.options || []).filter(o => o !== correct);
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
            "name": `${matchedName} Quiz`,
            "description": metaDesc,
            "learningResourceType": "Quiz",
            "hasPart": schemaQuestions
        };

        const breadcrumbSchema = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Tregz Quiz", "item": "https://tregz.com/" },
                { "@type": "ListItem", "position": 2, "name": "Quizzes", "item": "https://tregz.com/quiz/" },
                { "@type": "ListItem", "position": 3, "name": matchedName, "item": canonicalUrl }
            ]
        };

        let questionsHtml = '';
        questions.forEach((q, idx) => {
            const correct = q.options && q.options[0] ? q.options[0] : '';
            const opts = (q.options || []).map(opt => `<li style="font-size:0.92rem;padding:0.5rem 0.75rem;background:#222634;border-radius:6px;">${escapeHtml(opt)}</li>`).join('');
            questionsHtml += `
            <li style="background:#181b24;border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:1.25rem 1.5rem;margin-bottom:1.25rem;list-style:none;">
              <h3 style="font-size:1.1rem;margin-bottom:0.85rem;">${idx + 1}. ${escapeHtml(q.inquiry)}</h3>
              <ul style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0.5rem;margin-bottom:0.85rem;list-style:none;padding:0;">${opts}</ul>
              <details style="margin-top:0.5rem;">
                <summary style="cursor:pointer;color:#4f8bf9;font-weight:600;">Reveal Answer</summary>
                <div style="margin-top:0.5rem;padding:0.65rem 0.85rem;background:rgba(16,185,129,0.1);border-left:3px solid #10b981;border-radius:0 6px 6px 0;">
                  <strong>Correct Answer:</strong> ${escapeHtml(correct)}
                </div>
              </details>
            </li>`;
        });

        const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <title>${pageTitle}</title>
  <meta name="description" content="${metaDesc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="icon" type="image/png" href="/favicon.png">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Tregz Quiz">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${pageTitle}">
  <meta property="og:description" content="${metaDesc}">
  <meta property="og:image" content="https://tregz.com/og-image.jpg">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${pageTitle}">
  <meta name="twitter:description" content="${metaDesc}">
  <meta name="twitter:image" content="https://tregz.com/og-image.jpg">

  <script type="application/ld+json">
${JSON.stringify(quizSchema, null, 2)}
  </script>
  <script type="application/ld+json">
${JSON.stringify(breadcrumbSchema, null, 2)}
  </script>

  <style>
    body { background: #0f1117; color: #f0f3fa; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; padding: 1.5rem 1rem; margin: 0; }
    .container { max-width: 820px; margin: 0 auto; }
    a { color: #4f8bf9; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .cta-banner { background: #181b24; border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; padding: 1.25rem 1.5rem; margin-bottom: 2.5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
    .play-btn { background: #4f8bf9; color: #fff !important; padding: 0.75rem 1.25rem; border-radius: 8px; font-weight: 600; }
  </style>
</head>
<body>
<div class="container">
  <header>
    <nav style="font-size:0.875rem;color:#9aa4b8;margin-bottom:1rem;" aria-label="Breadcrumb">
      <a href="/">Home</a> / <a href="/quiz/">Quizzes</a> / <span>${safeName}</span>
    </nav>
    <h1 style="font-size:2.1rem;margin-bottom:1rem;">${safeName} Quiz</h1>
    <p style="font-size:1.05rem;color:#9aa4b8;margin-bottom:1.5rem;">Explore ${questions.length} trivia questions and answers on ${safeName}. Review questions below or play interactively in the Tregz Quiz app.</p>
    <div class="cta-banner">
      <div>
        <h2 style="font-size:1.15rem;margin:0 0 0.25rem 0;">Practice with Live Timer &amp; Scoring</h2>
        <p style="font-size:0.9rem;color:#9aa4b8;margin:0;">Play this quiz directly inside the interactive Tregz web app.</p>
      </div>
      <a href="${playUrl}" class="play-btn">Play in Tregz App &rarr;</a>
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
      <a href="/quiz/">Quiz Directory</a>
      <a href="/coding/">Café Coding</a>
      <a href="/privacy.html">Privacy Policy</a>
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
 * Dynamic XML sitemap listing all user-created quizzes in Firestore.
 */
exports.renderQuizSitemap = onRequest(async (req, res) => {
    try {
        const snapshot = await db.collection('quizzes').get();
        const today = new Date().toISOString().split('T')[0];
        let urls = '';

        for (const doc of snapshot.docs) {
            const name = doc.data().name;
            if (!name) continue;
            urls += `  <url><loc>https://tregz.com/quiz/${slugify(name)}.html</loc><lastmod>${today}</lastmod></url>\n`;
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

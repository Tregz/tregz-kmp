#!/usr/bin/env node

/**
 * export-static-html.js
 *
 * Pre-renders and exports physical static HTML files for all 700 popular quizzes,
 * 14 category hubs, directory hubs, and the XML sitemap directly into the static
 * web packaging directory (quiz/shared/src/jsMain/resources/).
 *
 * This provides 100% zero-cold-start static CDN hosting for search engine indexing.
 */

const fs = require('fs');
const path = require('path');

const SEEDS_DIR = path.resolve(__dirname, 'seeds');
const TARGET_WEB_DIR = path.resolve(__dirname, '../../quiz/shared/src/jsMain/resources');
// Hand-written pages in shared/ are bundled into the same web root; never generate a page that would collide with one.
const HAND_WRITTEN_DIR = path.resolve(__dirname, '../../shared/src/webMain/resources');
const CATEGORIES_CATALOG = require('./categories.json');
const categoryMap = new Map(CATEGORIES_CATALOG.map(c => [c.id, c]));
const TOPIC_CATALOG = require('./catalog-detailed.json');
const catalogNameFr = new Map(Object.values(TOPIC_CATALOG).flat().map(t => [t.slug, t.nameFr]));

// French display name: the seed's own nameFr (accented, hand-checked), else the catalog's, else the English name.
function displayName(quiz, isFr) {
    if (!isFr) return quiz.name;
    return quiz.nameFr || catalogNameFr.get(quiz.slug) || quiz.name;
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function jsonLd(value) {
    return JSON.stringify(value, null, 2)
        .replace(/</g, '\\u003c')
        .replace(/>/g, '\\u003e')
        .replace(/&/g, '\\u0026')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');
}

function renderQuizHtml(quiz, isFr) {
    const lang = isFr ? 'fr' : 'en';
    const slug = quiz.slug;
    const name = displayName(quiz, isFr);
    const safeName = escapeHtml(name);

    const enUrl = `https://tregz.com/quiz/${slug}.html`;
    const frUrl = `https://tregz.com/fr/quiz/${slug}.html`;
    const canonicalUrl = isFr ? frUrl : enUrl;

    const catId = quiz.category;
    const catInfo = catId ? categoryMap.get(catId) : null;
    const catName = catInfo ? (isFr ? catInfo.name.fr : catInfo.name.en) : null;
    const catUrl = catId ? (isFr ? `https://tregz.com/fr/quiz/categorie/${catId}.html` : `https://tregz.com/quiz/category/${catId}.html`) : null;

    let questions = quiz.questions || [];
    if (isFr && quiz.strings?.fr && Array.isArray(quiz.strings.fr) && quiz.strings.fr.length > 0) {
        questions = quiz.strings.fr;
    }

    const pageTitle = isFr 
        ? `Quiz ${safeName} – ${questions.length} Questions &amp; Réponses Trivia`
        : `${safeName} Quiz – ${questions.length} Trivia Questions &amp; Answers`;
    const metaDesc = isFr
        ? `Testez vos connaissances avec ${questions.length} questions vérifiées sur ${safeName}. Mode entraînement avec réponses et jeu en direct dans l'app Tregz Quiz.`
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
        "name": isFr ? `Quiz ${name}` : `${name} Quiz`,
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
        breadcrumbElements.push({ "@type": "ListItem", "position": 3, "name": catName, "item": catUrl });
        breadcrumbElements.push({ "@type": "ListItem", "position": 4, "name": name, "item": canonicalUrl });
    } else {
        breadcrumbElements.push({ "@type": "ListItem", "position": 3, "name": name, "item": canonicalUrl });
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
    const altUrl = isFr ? enUrl : frUrl;
    const altLabel = isFr ? 'Switch to English (EN)' : 'Passer au français (FR)';

    let breadcrumbNavHtml = `<a href="${isFr ? '/fr/' : '/'}">${homeText}</a> / <a href="${isFr ? '/fr/quiz/' : '/quiz/'}">${quizzesText}</a>`;
    if (catInfo && catUrl) {
        breadcrumbNavHtml += ` / <a href="${isFr ? `/fr/quiz/categorie/${catId}.html` : `/quiz/category/${catId}.html`}">${escapeHtml(catName)}</a>`;
    }
    breadcrumbNavHtml += ` / <span>${safeName}</span>`;

    return `<!DOCTYPE html>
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
    a { color: #ce9720; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .nav { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; font-size: 0.9rem; color: #9aa4b8; }
    .hero { background: #181b24; border: 1px solid rgba(206,151,32,0.3); border-radius: 14px; padding: 1.75rem; margin-bottom: 2rem; text-align: center; }
    .play-btn { display: inline-block; background: #ce9720; color: #0f1117; font-weight: 700; padding: 0.75rem 1.5rem; border-radius: 8px; margin-top: 1rem; transition: transform 0.1s ease; }
    .play-btn:hover { text-decoration: none; transform: scale(1.02); }
  </style>
</head>
<body>
<div class="container">
  <div class="nav">
    <div>${breadcrumbNavHtml}</div>
    <div><a href="${altUrl}">${altLabel}</a></div>
  </div>

  <div class="hero">
    <h1 style="margin: 0 0 0.5rem 0; font-size: 1.85rem;">${safeName}</h1>
    <p style="margin: 0; color: #9aa4b8;">${bannerTitle}</p>
    <a href="https://tregz.com/?quiz=${encodeURIComponent(quiz.name)}" class="play-btn">${playBtnText}</a>
  </div>

  <h2 style="font-size: 1.3rem; margin-bottom: 1rem;">${isFr ? "Questions du Quiz" : "Quiz Questions"} (${questions.length})</h2>
  <ul style="padding: 0; margin: 0;">
    ${questionsHtml}
  </ul>

  <div style="margin-top: 3rem; text-align: center; color: #6b7280; font-size: 0.85rem;">
    &copy; 2026 Tregz Quiz &bull; <a href="${isFr ? '/fr/quiz/' : '/quiz/'}">${isFr ? "Tous les Quiz" : "All Quizzes"}</a>
  </div>
</div>
</body>
</html>`;
}

function renderCategoryHubHtml(catInfo, quizzesInCategory, isFr) {
    const lang = isFr ? 'fr' : 'en';
    const catId = catInfo.id;
    const catTitle = isFr ? catInfo.name.fr : catInfo.name.en;
    const catDesc = isFr ? catInfo.description.fr : catInfo.description.en;

    const enUrl = `https://tregz.com/quiz/category/${catId}.html`;
    const frUrl = `https://tregz.com/fr/quiz/categorie/${catId}.html`;
    const canonicalUrl = isFr ? frUrl : enUrl;
    const altUrl = isFr ? enUrl : frUrl;
    const altLabel = isFr ? 'Switch to English (EN)' : 'Passer au français (FR)';

    const pageTitle = isFr 
        ? `${catTitle} – Quiz et Trivia | Tregz Quiz`
        : `${catTitle} Trivia Quizzes – Explore Topics | Tregz Quiz`;

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Tregz Quiz", "item": isFr ? "https://tregz.com/fr/" : "https://tregz.com/" },
            { "@type": "ListItem", "position": 2, "name": isFr ? "Quiz" : "Quizzes", "item": isFr ? "https://tregz.com/fr/quiz/" : "https://tregz.com/quiz/" },
            { "@type": "ListItem", "position": 3, "name": catTitle, "item": canonicalUrl }
        ]
    };

    let quizListHtml = '';
    quizzesInCategory.forEach(q => {
        const link = isFr ? `/fr/quiz/${q.slug}.html` : `/quiz/${q.slug}.html`;
        quizListHtml += `
        <li style="background:#181b24;border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:1rem 1.25rem;list-style:none;">
          <h3 style="margin:0 0 0.35rem 0;font-size:1.15rem;"><a href="${link}" style="color:#ce9720;text-decoration:none;">${escapeHtml(displayName(q, isFr))}</a></h3>
          <p style="margin:0;font-size:0.85rem;color:#9aa4b8;">100 ${isFr ? "questions vérifiées" : "verified questions"} &bull; <a href="https://tregz.com/?quiz=${encodeURIComponent(q.name)}" style="color:#4f8bf9;">${isFr ? "Jouer en direct &rarr;" : "Play live &rarr;"}</a></p>
        </li>`;
    });

    const homeText = isFr ? "Accueil" : "Home";
    const quizzesText = isFr ? "Quiz" : "Quizzes";

    return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${pageTitle}</title>
  <meta name="description" content="${escapeHtml(catDesc)}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="fr" href="${frUrl}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
  <link rel="icon" type="image/png" href="/favicon.png">

  <script type="application/ld+json">
${jsonLd(breadcrumbSchema)}
  </script>

  <style>
    body { background: #0f1117; color: #f0f3fa; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; padding: 1.5rem 1rem; margin: 0; }
    .container { max-width: 820px; margin: 0 auto; }
    a { color: #ce9720; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1rem; padding: 0; margin-top: 1.5rem; }
  </style>
</head>
<body>
<div class="container">
  <div style="display:flex;justify-content:space-between;margin-bottom:1.5rem;font-size:0.9rem;color:#9aa4b8;">
    <div><a href="${isFr ? '/fr/' : '/'}">${homeText}</a> / <a href="${isFr ? '/fr/quiz/' : '/quiz/'}">${quizzesText}</a> / <span>${escapeHtml(catTitle)}</span></div>
    <div><a href="${altUrl}">${altLabel}</a></div>
  </div>

  <div style="text-align:center;margin-bottom:2rem;">
    <div style="font-size:3rem;margin-bottom:0.5rem;">${catInfo.icon}</div>
    <h1 style="margin:0 0 0.5rem 0;">${escapeHtml(catTitle)}</h1>
    <p style="color:#9aa4b8;max-width:600px;margin:0 auto;">${escapeHtml(catDesc)}</p>
  </div>

  <h2 style="font-size:1.3rem;">${isFr ? "Quiz Populaires dans cette Catégorie" : "Popular Quizzes in this Category"} (${quizzesInCategory.length})</h2>
  <ul class="grid">
    ${quizListHtml}
  </ul>
</div>
</body>
</html>`;
}

function main() {
    console.log('===============================================================');
    console.log(' Pre-rendering 2,800+ Static HTML Pages for Tregz Quiz Ranking');
    console.log('===============================================================\n');

    const categories = ['geography', 'science', 'history', 'music', 'cinema', 'literature', 'pop-culture'];
    const allQuizzes = [];

    // 1. Load all 1,400 seed quizzes
    for (const cat of categories) {
        const catDir = path.join(SEEDS_DIR, cat);
        const files = fs.readdirSync(catDir).filter(f => f.endsWith('.json') && !f.startsWith('.'));
        for (const file of files) {
            const data = JSON.parse(fs.readFileSync(path.join(catDir, file), 'utf8'));
            allQuizzes.push(data);
        }
    }

    console.log(`Loaded ${allQuizzes.length} seed quizzes for static compilation.\n`);

    // Ensure output directories exist
    const enQuizDir = path.join(TARGET_WEB_DIR, 'quiz');
    const frQuizDir = path.join(TARGET_WEB_DIR, 'fr/quiz');
    const enCategoryDir = path.join(enQuizDir, 'category');
    const frCategoryDir = path.join(frQuizDir, 'categorie');

    [enQuizDir, frQuizDir, enCategoryDir, frCategoryDir].forEach(d => {
        if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
    });

    let renderedQuizzes = 0;

    // 2. Render individual quizzes (EN & FR)
    console.log('Writing physical HTML pages for 1,400 quizzes (EN & FR)...');
    for (const quiz of allQuizzes) {
        const pages = [
            [path.join(enQuizDir, `${quiz.slug}.html`), `quiz/${quiz.slug}.html`, false],
            [path.join(frQuizDir, `${quiz.slug}.html`), `fr/quiz/${quiz.slug}.html`, true]
        ];
        for (const [target, webPath, isFrench] of pages) {
            if (fs.existsSync(path.join(HAND_WRITTEN_DIR, webPath))) {
                if (fs.existsSync(target)) fs.unlinkSync(target);
                console.log(`Skipped ${webPath}: a hand-written page in shared/ takes its place.`);
                continue;
            }
            fs.writeFileSync(target, renderQuizHtml(quiz, isFrench), 'utf8');
            renderedQuizzes += 1;
        }
    }
    console.log(`Rendered ${renderedQuizzes} individual quiz HTML files.`);

    // 3. Render Category Hubs (EN & FR)
    console.log('Writing Category Hub pages...');
    for (const catInfo of CATEGORIES_CATALOG) {
        const quizzesInCat = allQuizzes.filter(q => q.category === catInfo.id);
        const enCatHtml = renderCategoryHubHtml(catInfo, quizzesInCat, false);
        const frCatHtml = renderCategoryHubHtml(catInfo, quizzesInCat, true);

        fs.writeFileSync(path.join(enCategoryDir, `${catInfo.id}.html`), enCatHtml, 'utf8');
        fs.writeFileSync(path.join(frCategoryDir, `${catInfo.id}.html`), frCatHtml, 'utf8');
    }
    console.log(`Rendered 14 Category Hub HTML files.`);

    // 4. Generate physical sitemap-quizzes.xml
    console.log('Writing physical sitemap-quizzes.xml...');
    const today = new Date().toISOString().split('T')[0];
    let urls = '';
    urls += `  <url><loc>https://tregz.com/quiz/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n`;
    urls += `  <url><loc>https://tregz.com/fr/quiz/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n`;

    for (const cat of CATEGORIES_CATALOG) {
        urls += `  <url><loc>https://tregz.com/quiz/category/${cat.id}.html</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n`;
        urls += `  <url><loc>https://tregz.com/fr/quiz/categorie/${cat.id}.html</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n`;
    }

    for (const quiz of allQuizzes) {
        urls += `  <url><loc>https://tregz.com/quiz/${quiz.slug}.html</loc><lastmod>${today}</lastmod><priority>0.6</priority></url>\n`;
        urls += `  <url><loc>https://tregz.com/fr/quiz/${quiz.slug}.html</loc><lastmod>${today}</lastmod><priority>0.6</priority></url>\n`;
    }

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}</urlset>`;
    fs.writeFileSync(path.join(TARGET_WEB_DIR, 'sitemap-quizzes.xml'), sitemapXml, 'utf8');

    console.log('\n===============================================================');
    console.log(' Static Pre-Rendering Summary:');
    console.log(` - Quizzes rendered (EN & FR): ${renderedQuizzes} files`);
    console.log(` - Category Hubs rendered: 14 files`);
    console.log(` - Physical XML Sitemap: 1 file (${2 + CATEGORIES_CATALOG.length * 2 + allQuizzes.length * 2} URLs)`);
    console.log(` - Output location: ${TARGET_WEB_DIR}`);
    console.log('===============================================================\n');
}

main();

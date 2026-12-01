#!/usr/bin/env node

/**
 * seed-popular.js
 *
 * Pre-generates popular quizzes in English and French and inserts them into Firestore.
 * Prevents on-demand AI latency and provides instant crawlable web pages for SEO.
 *
 * Usage:
 *   GEMINI_API_KEY=... node functions/scripts/seed-popular.js [--dry-run] [--category=geography] [--limit=10] [--force] [--project=<firebase-project-id>]
 *
 * The Gemini key is read from the GEMINI_API_KEY environment variable only (never from the
 * command line, which would leak it into shell history and process listings).
 * Exits non-zero when any topic fails to seed.
 */

const fs = require('fs');
const path = require('path');
const { initializeApp, cert, getApps } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

// Load categories & topics
const categoriesPath = path.join(__dirname, 'categories.json');
const topicsPath = path.join(__dirname, 'popular-topics.json');

const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
const topics = JSON.parse(fs.readFileSync(topicsPath, 'utf8'));

const categoryMap = new Map(categories.map(c => [c.id, c]));

// CLI Arguments parsing
const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const isForce = args.includes('--force');
const categoryFilter = (args.find(a => a.startsWith('--category=')) || '').replace('--category=', '');
const MIN_QUESTIONS = 1;
const MAX_QUESTIONS = 200;
const requestedLimit = parseInt((args.find(a => a.startsWith('--limit=')) || '').replace('--limit=', ''), 10);
const questionsCount = Number.isFinite(requestedLimit)
    ? Math.min(MAX_QUESTIONS, Math.max(MIN_QUESTIONS, requestedLimit))
    : 100;
const geminiApiKey = process.env.GEMINI_API_KEY || '';
const credsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || (args.find(a => a.startsWith('--credentials=')) || '').replace('--credentials=', '');

const GEMINI_TIMEOUT_MS = 90 * 1000;
const GEMINI_MAX_ATTEMPTS = 4;

if (args.some(a => a.startsWith('--api-key='))) {
    console.error('The --api-key argument is no longer supported; set GEMINI_API_KEY in the environment instead.');
    process.exit(2);
}

if (categoryFilter && !categoryMap.has(categoryFilter)) {
    console.error(`Unknown category "${categoryFilter}". Valid categories: ${[...categoryMap.keys()].join(', ')}`);
    process.exit(2);
}

// Initialize Firebase Admin. Writing to a non-default project must be explicit.
const DEFAULT_PROJECT_ID = 'tregz-web';
const projectArg = (args.find(a => a.startsWith('--project=')) || '').replace('--project=', '');
const projectId = projectArg || process.env.GCLOUD_PROJECT || process.env.FIREBASE_PROJECT || DEFAULT_PROJECT_ID;
if (!isDryRun && !projectArg) {
    console.error(`Refusing to write without an explicit --project=<id> (would target "${projectId}").`);
    process.exit(2);
}
if (getApps().length === 0) {
    if (credsPath && fs.existsSync(credsPath)) {
        const serviceAccount = JSON.parse(fs.readFileSync(credsPath, 'utf8'));
        initializeApp({ credential: cert(serviceAccount), projectId });
    } else {
        initializeApp({ projectId });
    }
}
const db = getFirestore();

function slugify(text) {
    return text.toString().toLowerCase().trim()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function sleep(ms) {
    return new Promise(r => setTimeout(r, ms));
}

/**
 * Validates one generated question: non-empty string inquiry and 2+ non-empty string options.
 */
function isValidQuestion(q) {
    return q && typeof q === 'object'
        && typeof q.inquiry === 'string' && q.inquiry.trim().length > 0
        && Array.isArray(q.options) && q.options.length >= 2
        && q.options.every(o => typeof o === 'string' && o.trim().length > 0);
}

/**
 * Posts to Gemini with a per-attempt timeout and exponential backoff on 429 / 5xx / network errors.
 */
async function callGemini(prompt) {
    if (!geminiApiKey) {
        throw new Error('GEMINI_API_KEY environment variable is required');
    }

    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent';
    const payload = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            temperature: 0.7,
            responseMimeType: 'application/json'
        }
    };

    let lastError;
    for (let attempt = 1; attempt <= GEMINI_MAX_ATTEMPTS; attempt++) {
        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-goog-api-key': geminiApiKey },
                body: JSON.stringify(payload),
                signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS)
            });

            if (!res.ok) {
                const errorText = (await res.text()).slice(0, 300);
                const error = new Error(`Gemini API error [${res.status}]: ${errorText}`);
                error.retryable = res.status === 429 || res.status >= 500;
                throw error;
            }

            const json = await res.json();
            const candidate = json.candidates?.[0];
            const candidateText = candidate?.content?.parts?.[0]?.text;
            if (!candidateText) {
                throw new Error('No candidate content received from Gemini');
            }
            if (candidate.finishReason && candidate.finishReason !== 'STOP') {
                throw new Error(`Gemini response incomplete (finishReason=${candidate.finishReason})`);
            }

            return JSON.parse(candidateText);
        } catch (err) {
            lastError = err;
            const transient = err.retryable === true || err.name === 'TimeoutError' || err.name === 'AbortError' || err instanceof TypeError;
            if (!transient || attempt === GEMINI_MAX_ATTEMPTS) break;
            const delay = 1000 * 2 ** (attempt - 1);
            console.warn(`  [RETRY] Gemini attempt ${attempt} failed (${err.message}); retrying in ${delay}ms`);
            await sleep(delay);
        }
    }
    throw lastError;
}

async function generateQuizContent(topic, totalCount) {
    console.log(`  -> Generating ${totalCount} English questions for "${topic.name}"...`);
    const enPrompt = `Generate a high-quality trivia quiz of ${totalCount} questions about ${topic.promptEn || topic.name}.
Each question must have:
- "inquiry": A clear, engaging question.
- "options": An array of 4 choices, where the FIRST element (index 0) is the CORRECT answer and the remaining 3 are realistic plausible distractors.
When an answer is a proper noun or name, do not end it with a period.
Return a valid JSON array of objects with keys "inquiry" and "options".`;

    const rawQuestions = await callGemini(enPrompt);
    if (!Array.isArray(rawQuestions)) {
        throw new Error(`Failed to generate valid question array for ${topic.name}`);
    }
    const enQuestions = rawQuestions.filter(isValidQuestion);
    if (enQuestions.length === 0) {
        throw new Error(`No valid questions generated for ${topic.name}`);
    }
    if (enQuestions.length < rawQuestions.length) {
        console.warn(`  [WARN] Dropped ${rawQuestions.length - enQuestions.length} malformed questions for "${topic.name}".`);
    }

    // Attach score and total fields matching Ask model
    const questionsWithStats = enQuestions.map(q => ({
        inquiry: q.inquiry,
        options: q.options,
        score: 0,
        total: 0
    }));

    console.log(`  -> Translating questions to French for "${topic.name}"...`);
    const frPrompt = `Translate the following quiz questions and their options into natural, idiomatic French.
Maintain the exact same array order.
For each item:
- "inquiry": French translation of inquiry.
- "options": French translation of options (preserving the exact same order so correct answer remains first).

Input JSON:
${JSON.stringify(enQuestions.map(q => ({ inquiry: q.inquiry, options: q.options })))}

Return a valid JSON array matching the structure.`;

    const frQuestions = await callGemini(frPrompt);
    if (!Array.isArray(frQuestions) || frQuestions.length !== enQuestions.length || !frQuestions.every(isValidQuestion)) {
        throw new Error(`Failed to translate questions into French for ${topic.name} (invalid or mismatched response)`);
    }

    return {
        questions: questionsWithStats,
        strings: {
            fr: frQuestions.map(q => ({
                inquiry: q.inquiry,
                options: q.options
            }))
        }
    };
}

async function run() {
    console.log(`=== Tregz Quiz Popular Topics Seeder ===`);
    console.log(`Configuration: Dry-run=${isDryRun}, Force=${isForce}, Questions=${questionsCount}, FilterCategory=${categoryFilter || 'ALL'}`);

    const filteredTopics = topics.filter(t => !categoryFilter || t.category === categoryFilter);
    console.log(`Found ${filteredTopics.length} topics to evaluate.\n`);

    const existingMap = new Map();
    try {
        const existingDocsSnapshot = await db.collection('quizzes').get();
        for (const doc of existingDocsSnapshot.docs) {
            const data = doc.data();
            if (typeof data.name === 'string' && data.name) {
                existingMap.set(data.name.toLowerCase(), doc);
                existingMap.set(slugify(data.name), doc);
            }
        }
    } catch (err) {
        if (isDryRun) {
            console.warn(`[WARN] Firestore read skipped in dry run mode (Authentication not configured locally): ${err.message}`);
        } else {
            throw err;
        }
    }

    let createdCount = 0;
    let skippedCount = 0;
    let failedCount = 0;
    let backfilledCount = 0;

    for (const topic of filteredTopics) {
        const slug = slugify(topic.name);
        const existing = existingMap.get(topic.name.toLowerCase()) || existingMap.get(slug);

        const cat = categoryMap.get(topic.category) || {
            name: { en: topic.category, fr: topic.category }
        };

        if (existing && !isForce) {
            console.log(`[SKIP] "${topic.name}" (slug: ${slug}) already exists in Firestore.`);
            const data = existing.data();
            // Metadata is rewritten only when it is missing, as before; a missing or stale
            // questionCount on its own touches nothing else (slugs are public URLs).
            const update = {};
            if (!data.category || data.popular !== true) {
                Object.assign(update, { category: topic.category, category_name: cat.name, popular: true, slug: slug });
            }
            const questionCount = Array.isArray(data.questions) ? data.questions.length : 0;
            if (data.questionCount !== questionCount) update.questionCount = questionCount;
            if (Object.keys(update).length > 0) {
                console.log(`  -> ${isDryRun ? 'Would backfill' : 'Backfilling'} ${Object.keys(update).join(', ')} on existing doc ${existing.id}...`);
                if (!isDryRun) {
                    try {
                        await existing.ref.update(update);
                        backfilledCount++;
                    } catch (err) {
                        failedCount++;
                        console.error(`  [ERROR] Failed to backfill "${topic.name}":`, err.message);
                    }
                } else {
                    backfilledCount++;
                }
            }
            skippedCount++;
            continue;
        }

        console.log(`[PROCESS] Seeding "${topic.name}" (Category: ${cat.name.en})...`);

        if (isDryRun && !geminiApiKey) {
            console.log(`  -> Dry run (without API key): Would generate ${questionsCount} EN/FR questions and insert document.`);
            createdCount++;
            continue;
        }

        try {
            const { questions, strings } = await generateQuizContent(topic, questionsCount);

            const docData = {
                name: topic.name,
                slug: slug,
                popular: true,
                category: topic.category,
                category_name: cat.name,
                created_at: new Date().toISOString(),
                questions: questions,
                questionCount: questions.length,
                strings: strings
            };

            if (isDryRun) {
                console.log(`  -> Dry run: Successfully generated ${questions.length} questions. Skipping Firestore write.`);
            } else {
                if (existing) {
                    await existing.ref.set(docData, { merge: true });
                    console.log(`  -> Updated existing Firestore document ID: ${existing.id}`);
                } else {
                    const docRef = await db.collection('quizzes').add(docData);
                    console.log(`  -> Created new Firestore document ID: ${docRef.id}`);
                }
            }
            createdCount++;
        } catch (err) {
            failedCount++;
            console.error(`  [ERROR] Failed to seed "${topic.name}":`, err.message);
        }

        // Modest delay between batches to respect rate limits
        await new Promise(r => setTimeout(r, 1200));
    }

    console.log(`\n=== Seeding Summary ===`);
    console.log(`Processed: ${filteredTopics.length} topics`);
    console.log(`Created/Updated: ${createdCount}`);
    console.log(`Skipped: ${skippedCount}`);
    console.log(`Backfilled: ${backfilledCount}`);
    console.log(`Failed: ${failedCount}`);
    if (failedCount > 0) {
        process.exitCode = 1;
    }
}

run().catch(err => {
    console.error('Fatal error during seeding:', err);
    process.exit(1);
});

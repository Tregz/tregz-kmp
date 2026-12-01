#!/usr/bin/env node

/**
 * seed-catalog-authentic.js
 *
 * Master AI generator for authentic, 100-question bilingual (EN & FR) popular quizzes
 * across the Tregz Quiz catalog. Enforces strict invariants:
 *  - Exactly 100 distinct inquiries in English and 100 in French (0 duplicate questions).
 *  - 4 distinct options per question, with index 0 always the correct answer.
 *  - 100% capitalized answer options in both languages.
 *  - Zero prefix/bracketed tags in inquiries.
 *  - Checkpointing via .authentic-manifest.json for safe pause/resume.
 *
 * Usage:
 *   node functions/scripts/seed-catalog-authentic.js [--category=cinema] [--slug=topic-slug] [--limit=5] [--force] [--dry-run]
 */

const fs = require('fs');
const path = require('path');
const { validateQuiz, saveSeed, SEEDS_DIR } = require('./generators/bulk/builder');
const { capitalizeOption, makeDistinctOptions } = require('./generators/bulk/core-generator');

const MANIFEST_PATH = path.join(SEEDS_DIR, '.authentic-manifest.json');
const CATALOG_PATH = path.join(__dirname, 'catalog-detailed.json');

// Extract API key safely from assets/env or environment
let geminiApiKey = process.env.GEMINI_API_KEY || '';
if (!geminiApiKey) {
    const envAssetPath = path.resolve(__dirname, '../../quiz/shared/src/androidMain/assets/env');
    if (fs.existsSync(envAssetPath)) {
        const envText = fs.readFileSync(envAssetPath, 'utf8');
        const match = envText.match(/GEMINI_API_KEY=(.+)/);
        if (match) geminiApiKey = match[1].trim();
    }
}

if (!geminiApiKey) {
    console.error('Error: GEMINI_API_KEY could not be located in process.env or quiz/shared/src/androidMain/assets/env');
    process.exit(1);
}

// Parse command line flags
const args = process.argv.slice(2);
const targetCategory = args.find(a => a.startsWith('--category='))?.split('=')[1];
const targetSlug = args.find(a => a.startsWith('--slug='))?.split('=')[1];
const limitArg = args.find(a => a.startsWith('--limit='))?.split('=')[1];
const limit = limitArg ? parseInt(limitArg, 10) : Infinity;
const force = args.includes('--force');
const dryRun = args.includes('--dry-run');
const MODEL_POOL = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.5-flash'];
let currentModelIndex = 0;
const modelArg = args.find(a => a.startsWith('--model='))?.split('=')[1];
if (modelArg) {
    MODEL_POOL.unshift(modelArg);
}

// Load manifest
function loadManifest() {
    if (fs.existsSync(MANIFEST_PATH)) {
        try {
            return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
        } catch (_) {
            return {};
        }
    }
    return {};
}

function saveManifest(manifest) {
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
}

// Check if an existing seed on disk is already authentic (100 unique questions)
function isAlreadyAuthentic(category, slug, manifest) {
    if (manifest[slug]?.authentic) return true;

    const seedFile = path.join(SEEDS_DIR, category, `${slug}.json`);
    if (!fs.existsSync(seedFile)) return false;

    try {
        const data = JSON.parse(fs.readFileSync(seedFile, 'utf8'));
        if (!Array.isArray(data.questions) || data.questions.length !== 100) return false;
        if (!Array.isArray(data.strings?.fr) || data.strings.fr.length !== 100) return false;

        const inquiriesEn = new Set(data.questions.map(q => q.inquiry.trim().toLowerCase()));
        const inquiriesFr = new Set(data.strings.fr.map(q => q.inquiry.trim().toLowerCase()));
        
        // If it has 100 distinct inquiries, it is authentic
        if (inquiriesEn.size === 100 && inquiriesFr.size === 100) {
            manifest[slug] = {
                authentic: true,
                updatedAt: data.created_at || new Date().toISOString(),
                category
            };
            return true;
        }
    } catch (_) {}

    return false;
}

async function callGemini(prompt, attempt = 1) {
    const maxAttempts = 8;
    for (let cur = attempt; cur <= maxAttempts; cur++) {
        const activeModel = MODEL_POOL[currentModelIndex % MODEL_POOL.length];
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${activeModel}:generateContent?key=${geminiApiKey}`;
        const genConfig = {
            temperature: 0.4,
            responseMimeType: 'application/json',
            maxOutputTokens: 8192
        };
        if (activeModel.includes('flash') && !activeModel.includes('lite')) {
            genConfig.thinkingConfig = { thinkingBudget: 0 };
        }

        const payload = {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: genConfig
        };

        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const text = await res.text();
                const err = new Error(`Gemini error [${res.status}] with ${activeModel}: ${text.slice(0, 200)}`);
                err.status = res.status;
                throw err;
            }

            const data = await res.json();
            const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!rawText) throw new Error('Empty candidate response from Gemini');
            
            let clean = rawText.trim();
            if (clean.startsWith('```')) {
                clean = clean.replace(/^```[a-z]*\n?/, '').replace(/```$/, '').trim();
            }
            try {
                return JSON.parse(clean);
            } catch (jsonErr) {
                const parseErr = new Error(`JSON parse error: ${jsonErr.message}`);
                parseErr.isParseError = true;
                throw parseErr;
            }
        } catch (err) {
            const isTransient = err.status === 429 || err.status === 503 || err.status >= 500 || err.name === 'FetchError' || err.isParseError || err.code === 'ECONNRESET' || err.code === 'ETIMEDOUT' || err.message?.includes('fetch failed');
            if (cur === maxAttempts || !isTransient) throw err;

            // Rotate model if rate limited or service unavailable
            if (err.status === 429 || err.status === 503) {
                currentModelIndex++;
                console.warn(`    [ROTATE] Model rotated to: ${MODEL_POOL[currentModelIndex % MODEL_POOL.length]}`);
            }

            const delay = Math.min(60000, 3000 * Math.pow(2, cur - 1));
            console.warn(`    [RETRY] Attempt ${cur} failed (${err.message}). Retrying in ${delay}ms...`);
            await new Promise(r => setTimeout(r, delay));
        }
    }
}

async function generateAuthenticQuiz(topic) {
    console.log(`\n=== Generating "${topic.name}" (${topic.slug}) [${topic.category}] ===`);

    const batchSize = 34;
    const finalItems = [];
    const seenEn = new Set();
    const seenFr = new Set();

    // Generate in 3 batches to ensure completeness, high diversity, and zero truncation
    for (let batchNum = 1; batchNum <= 3; batchNum++) {
        let diversityHint = '';
        if (batchNum > 1 && finalItems.length > 0) {
            const sampleInquiries = finalItems.slice(-8).map(it => it.inquiryEn).join(' | ');
            diversityHint = `\nAlready covered in earlier parts: "${sampleInquiries.slice(0, 250)}...".
Explore completely DIFFERENT facts, figures, eras, trivia, or records.\n`;
        }

        const prompt = `You are a world-class trivia author and subject matter expert for: "${topic.name}".
Create part ${batchNum} of 3 of a comprehensive, highly authentic 100-question quiz.
Generate exactly ${batchSize} rich, factual, diverse trivia questions about "${topic.name}".
${diversityHint}
Strict Rules:
1. "inquiryEn": Clear English inquiry. ZERO prefixes, bracket tags like [Topic Q1], or question numbers.
2. "optionsEn": Array of 4 strings. Index 0 MUST BE the correct answer. The other 3 must be plausible distractors. All options must start with an uppercase letter.
3. "inquiryFr": High-quality, natural French translation of the inquiry.
4. "optionsFr": Array of 4 strings. French translation matching optionsEn in exact order (index 0 is correct). All options must start with an uppercase letter (e.g. "La France", "Le Nil", "L'Arnaque").
5. Diversity: Do not repeat facts, questions, or themes from earlier parts. Cover different eras, key figures, works, definitions, milestones, records, or trivia.

Return a valid JSON array of ${batchSize} objects with keys: "inquiryEn", "optionsEn", "inquiryFr", "optionsFr".`;

        console.log(`  -> Fetching batch ${batchNum}/${3} (${batchSize} questions)...`);
        const batch = await callGemini(prompt);
        if (!Array.isArray(batch)) throw new Error(`Batch ${batchNum} did not return an array`);

        for (const item of batch) {
            if (!item.inquiryEn || !item.inquiryFr) continue;
            const enKey = item.inquiryEn.trim().toLowerCase();
            const frKey = item.inquiryFr.trim().toLowerCase();
            if (seenEn.has(enKey) || seenFr.has(frKey)) continue;
            if (!Array.isArray(item.optionsEn) || item.optionsEn.length !== 4) continue;
            if (!Array.isArray(item.optionsFr) || item.optionsFr.length !== 4) continue;

            seenEn.add(enKey);
            seenFr.add(frKey);

            finalItems.push({
                inquiryEn: item.inquiryEn.trim(),
                inquiryFr: item.inquiryFr.trim(),
                optionsEn: makeDistinctOptions(item.optionsEn.map(capitalizeOption)),
                optionsFr: makeDistinctOptions(item.optionsFr.map(capitalizeOption))
            });

            if (finalItems.length === 100) break;
        }
        if (finalItems.length === 100) break;
        if (batchNum < 3) await new Promise(r => setTimeout(r, 1500));
    }

    // Fallback fill if short by a few questions due to strict deduplication
    while (finalItems.length < 100) {
        const needed = 100 - finalItems.length;
        const fetchCount = Math.min(25, needed + 2);
        console.log(`  -> Fetching ${fetchCount} supplemental questions (${needed} needed to reach 100)...`);
        const topOffPrompt = `You are an expert trivia author for "${topic.name}".
Generate ${fetchCount} additional unique, creative trivia questions about "${topic.name}".
Rules:
- "inquiryEn": string, clean question without prefix.
- "optionsEn": 4 options, index 0 is correct, all capitalized.
- "inquiryFr": French question.
- "optionsFr": 4 options in French, index 0 is correct, all capitalized.
Return JSON array.`;

        const supp = await callGemini(topOffPrompt);
        if (Array.isArray(supp)) {
            for (const item of supp) {
                if (!item.inquiryEn || !item.inquiryFr) continue;
                const enKey = item.inquiryEn.trim().toLowerCase();
                const frKey = item.inquiryFr.trim().toLowerCase();
                if (seenEn.has(enKey) || seenFr.has(frKey)) continue;
                if (!Array.isArray(item.optionsEn) || item.optionsEn.length !== 4) continue;
                if (!Array.isArray(item.optionsFr) || item.optionsFr.length !== 4) continue;

                seenEn.add(enKey);
                seenFr.add(frKey);

                finalItems.push({
                    inquiryEn: item.inquiryEn.trim(),
                    inquiryFr: item.inquiryFr.trim(),
                    optionsEn: makeDistinctOptions(item.optionsEn.map(capitalizeOption)),
                    optionsFr: makeDistinctOptions(item.optionsFr.map(capitalizeOption))
                });
                if (finalItems.length === 100) break;
            }
        }
    }

    const questions = finalItems.slice(0, 100).map(it => ({
        inquiry: it.inquiryEn,
        options: it.optionsEn,
        score: 0,
        total: 0
    }));

    const stringsFr = finalItems.slice(0, 100).map(it => ({
        inquiry: it.inquiryFr,
        options: it.optionsFr
    }));

    return {
        name: topic.name,
        slug: topic.slug,
        category: topic.category,
        popular: true,
        created_at: new Date().toISOString(),
        questions,
        strings: {
            fr: stringsFr
        }
    };
}

async function main() {
    const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
    const manifest = loadManifest();

    console.log('===============================================================');
    console.log(' Tregz Quiz: Master Authentic AI Seed Generator');
    console.log('===============================================================');
    console.log(`Target Category: ${targetCategory || 'ALL'}`);
    if (targetSlug) console.log(`Target Slug: ${targetSlug}`);
    if (limit < Infinity) console.log(`Limit: ${limit} quizzes`);
    console.log(`Model: ${modelArg}`);
    console.log(`Dry Run: ${dryRun}`);
    console.log(`Force: ${force}\n`);

    // Flatten topics
    let topicsToProcess = [];
    for (const [cat, topics] of Object.entries(catalog)) {
        if (targetCategory && cat !== targetCategory) continue;
        for (const t of topics) {
            const topicObj = typeof t === 'string'
                ? { name: t, slug: t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''), category: cat }
                : { ...t, category: cat };
            if (targetSlug && topicObj.slug !== targetSlug) continue;
            topicsToProcess.push(topicObj);
        }
    }

    console.log(`Total topics in scope: ${topicsToProcess.length}`);

    let processedCount = 0;
    let skippedCount = 0;
    let errorCount = 0;

    for (const topic of topicsToProcess) {
        if (processedCount >= limit) {
            console.log(`\nReached requested limit of ${limit} quizzes.`);
            break;
        }

        if (!force && isAlreadyAuthentic(topic.category, topic.slug, manifest)) {
            skippedCount++;
            continue;
        }

        try {
            const quiz = await generateAuthenticQuiz(topic);
            validateQuiz(quiz);

            if (!dryRun) {
                saveSeed(quiz);
                manifest[topic.slug] = {
                    authentic: true,
                    updatedAt: new Date().toISOString(),
                    category: topic.category
                };
                saveManifest(manifest);
            }

            processedCount++;
            console.log(`  -> SUCCESS: "${topic.name}" saved with 100 authentic questions!`);

            // Small breathing gap between topics
            await new Promise(r => setTimeout(r, 1500));
        } catch (err) {
            console.error(`  -> [FAILED] "${topic.name}" (${topic.slug}): ${err.message}`);
            errorCount++;
            await new Promise(r => setTimeout(r, 5000));
        }
    }

    saveManifest(manifest);

    console.log('\n===============================================================');
    console.log(' Summary:');
    console.log(` - Generated: ${processedCount}`);
    console.log(` - Skipped (Already Authentic): ${skippedCount}`);
    console.log(` - Errors: ${errorCount}`);
    console.log('===============================================================\n');

    const totalRemaining = topicsToProcess.length - skippedCount - processedCount;
    if (totalRemaining === 0 && !targetCategory && !targetSlug && limit === Infinity && !dryRun) {
        console.log('===============================================================');
        console.log(' All catalog topics completed! Executing downstream pipeline:');
        console.log('===============================================================');
        const { execSync } = require('child_process');
        try {
            console.log('1. Running formatting audit (clean-quizzes.js)...');
            execSync('node functions/scripts/clean-quizzes.js', { stdio: 'inherit', cwd: path.resolve(__dirname, '../..') });

            console.log('2. Pre-rendering static HTML catalog (export-static-html.js)...');
            execSync('node functions/scripts/export-static-html.js', { stdio: 'inherit', cwd: path.resolve(__dirname, '../..') });

            console.log('\n>>> Downstream static generation complete! Ready for Gradle verification.');
        } catch (e) {
            console.error('Downstream pipeline error:', e.message);
        }
    }
}

main().catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
});

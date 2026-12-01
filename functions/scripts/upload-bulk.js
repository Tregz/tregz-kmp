#!/usr/bin/env node

/**
 * upload-bulk.js
 *
 * Bulk uploader for 700 popular quizzes into Firestore (project: tregz-web).
 * Features:
 * - Checkpoint persistence (.upload-manifest.json).
 * - Rate limiting and concurrency controls.
 * - Exponential backoff with jitter on HTTP 429/503.
 * - Idempotency: checks Firestore for existing documents to avoid duplicates.
 */

const fs = require('fs');
const path = require('path');
const { toQuizFields } = require('./convert-to-firestore');
const authenticCatalog = require('./build-authentic-catalog');

const CONFIG_PATH = path.join(process.env.HOME || '', '.config/configstore/firebase-tools.json');
const PROJECT_ID = process.env.GCP_PROJECT || 'tregz-web';
const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/quizzes`;
const SEEDS_DIR = path.resolve(__dirname, 'seeds');
const MANIFEST_PATH = path.join(SEEDS_DIR, '.upload-manifest.json');

const CONCURRENCY_LIMIT = 3;
const MAX_RETRIES = 5;
const BASE_BACKOFF_MS = 1000;

async function getAccessToken() {
    if (process.env.FIREBASE_TOKEN) {
        return process.env.FIREBASE_TOKEN;
    }
    if (!fs.existsSync(CONFIG_PATH)) {
        throw new Error(`Firebase credentials not found at ${CONFIG_PATH}. Please run 'firebase login'.`);
    }
    const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    const token = config.tokens?.access_token;
    if (!token) {
        throw new Error('No valid tokens found in firebase-tools.json. Please run "firebase login".');
    }
    return token;
}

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

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function requestWithBackoff(url, options, retries = 0) {
    try {
        const res = await fetch(url, options);
        if (res.status === 429 || res.status === 503 || res.status >= 500) {
            if (retries < MAX_RETRIES) {
                const delay = BASE_BACKOFF_MS * Math.pow(2, retries) + Math.floor(Math.random() * 500);
                console.warn(`[RETRY ${retries + 1}/${MAX_RETRIES}] HTTP ${res.status}. Backing off for ${delay}ms...`);
                await sleep(delay);
                return requestWithBackoff(url, options, retries + 1);
            }
        }
        return res;
    } catch (err) {
        if (retries < MAX_RETRIES) {
            const delay = BASE_BACKOFF_MS * Math.pow(2, retries) + Math.floor(Math.random() * 500);
            console.warn(`[RETRY ${retries + 1}/${MAX_RETRIES}] Network error: ${err.message}. Backing off for ${delay}ms...`);
            await sleep(delay);
            return requestWithBackoff(url, options, retries + 1);
        }
        throw err;
    }
}

async function fetchExistingQuizzes(token) {
    console.log(`Checking existing documents in Firestore (${PROJECT_ID})...`);
    const existing = new Map();
    let pageToken = null;

    do {
        const url = new URL(FIRESTORE_BASE);
        url.searchParams.set('pageSize', '300');
        if (pageToken) url.searchParams.set('pageToken', pageToken);

        const res = await requestWithBackoff(url.toString(), {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!res.ok) {
            console.warn(`Warning: Could not list existing quizzes: ${res.status} ${await res.text()}`);
            break;
        }

        const data = await res.json();
        for (const doc of data.documents || []) {
            const docId = doc.name.split('/').pop();
            const name = doc.fields?.name?.stringValue;
            const slug = doc.fields?.slug?.stringValue;
            if (name) existing.set(name.toLowerCase(), docId);
            if (slug) existing.set(slug.toLowerCase(), docId);
        }

        pageToken = data.nextPageToken;
    } while (pageToken);

    console.log(`Discovered ${existing.size} existing index entries in Firestore.\n`);
    return existing;
}

async function uploadSingleQuiz(token, quiz, existingMap, manifest, dryRun, updateMode) {
    const key = quiz.slug;
    const existingDocId = manifest[key]?.docId || existingMap.get(quiz.slug.toLowerCase()) || existingMap.get(quiz.name.toLowerCase());

    if (existingDocId && updateMode) {
        if (dryRun) {
            return { status: 'dry-run-update', docId: existingDocId };
        }

        const fields = toQuizFields(quiz);

        const patchUrl = `${FIRESTORE_BASE}/${existingDocId}`;
        const patchRes = await requestWithBackoff(patchUrl, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ fields })
        });

        if (!patchRes.ok) {
            const errorText = await patchRes.text();
            throw new Error(`Failed to update ${quiz.name}: ${patchRes.status} ${errorText}`);
        }

        manifest[key] = { uploadedAt: new Date().toISOString(), docId: existingDocId, status: 'updated' };
        return { status: 'updated', docId: existingDocId };
    }

    if (existingDocId) {
        manifest[key] = { uploadedAt: new Date().toISOString(), docId: existingDocId, status: 'existing' };
        return { status: 'skipped', docId: existingDocId, reason: 'Already in Firestore' };
    }

    if (manifest[key] && manifest[key].docId) {
        return { status: 'skipped', docId: manifest[key].docId, reason: 'Already in manifest' };
    }

    if (dryRun) {
        return { status: 'dry-run', docId: 'dry-run-id' };
    }

    // Convert to Firestore Fields
    const fields = toQuizFields(quiz);

    const postRes = await requestWithBackoff(FIRESTORE_BASE, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ fields })
    });

    if (!postRes.ok) {
        const errorText = await postRes.text();
        throw new Error(`Failed to upload ${quiz.name}: ${postRes.status} ${errorText}`);
    }

    const result = await postRes.json();
    const docId = result.name.split('/').pop();
    manifest[key] = { uploadedAt: new Date().toISOString(), docId, status: 'uploaded' };
    existingMap.set(quiz.slug.toLowerCase(), docId);
    existingMap.set(quiz.name.toLowerCase(), docId);

    return { status: 'uploaded', docId };
}

async function main() {
    const args = process.argv.slice(2);
    const dryRun = args.includes('--dry-run');
    const updateMode = args.includes('--update');
    const targetCategory = args.find(a => a.startsWith('--category='))?.split('=')[1];
    const limitArg = args.find(a => a.startsWith('--limit='))?.split('=')[1];
    const limit = limitArg ? parseInt(limitArg, 10) : Infinity;

    console.log('===============================================================');
    console.log(` Tregz Quiz: Bulk Firestore Uploader (${PROJECT_ID})           `);
    console.log('===============================================================\n');
    if (dryRun) console.log('Mode: --dry-run (no remote writes)');
    if (updateMode) console.log('Mode: --update (patching existing documents with updated seeds)');
    if (targetCategory) console.log(`Filter Category: ${targetCategory}`);
    if (limitArg) console.log(`Upload Limit: ${limit}`);

    let token = null;
    if (!dryRun) {
        token = await getAccessToken();
    }

    const manifest = loadManifest();
    const existingMap = (dryRun && !updateMode) ? new Map() : await fetchExistingQuizzes(token);

    // Collect all seed files
    const categories = targetCategory 
        ? [targetCategory] 
        : ['geography', 'science', 'history', 'music', 'cinema', 'literature', 'pop-culture'];

    const queue = [];
    for (const cat of categories) {
        const catDir = path.join(SEEDS_DIR, cat);
        if (!fs.existsSync(catDir)) continue;
        const files = fs.readdirSync(catDir).filter(f => f.endsWith('.json') && !f.startsWith('.'));
        for (const file of files) {
            queue.push({ category: cat, filePath: path.join(catDir, file) });
        }
    }

    console.log(`Found ${queue.length} seed quiz files to review.`);

    let uploadedCount = 0;
    let updatedCount = 0;
    let skippedCount = 0;
    let errorCount = 0;

    for (let i = 0; i < queue.length && (uploadedCount + updatedCount) < limit; i++) {
        const item = queue[i];
        const quiz = JSON.parse(fs.readFileSync(item.filePath, 'utf8'));

        try {
            const res = await uploadSingleQuiz(token, quiz, existingMap, manifest, dryRun, updateMode);
            if (res.status === 'uploaded') {
                console.log(`[UPLOADED] (${i + 1}/${queue.length}) "${quiz.name}" [${quiz.category}] -> docId: ${res.docId}`);
                uploadedCount++;
                saveManifest(manifest);
                await sleep(150);
            } else if (res.status === 'updated') {
                console.log(`[UPDATED] (${i + 1}/${queue.length}) "${quiz.name}" [${quiz.category}] -> docId: ${res.docId}`);
                updatedCount++;
                saveManifest(manifest);
                await sleep(150);
            } else if (res.status === 'dry-run-update') {
                console.log(`[DRY-RUN-UPDATE] (${i + 1}/${queue.length}) "${quiz.name}" [${quiz.category}] would patch ${res.docId}`);
                updatedCount++;
            } else if (res.status === 'dry-run') {
                console.log(`[DRY-RUN] (${i + 1}/${queue.length}) "${quiz.name}" [${quiz.category}] would upload`);
                uploadedCount++;
            } else {
                skippedCount++;
            }
        } catch (err) {
            console.error(`[ERROR] (${i + 1}/${queue.length}) "${quiz.name}": ${err.message}`);
            errorCount++;
        }
    }

    saveManifest(manifest);

    console.log('\n===============================================================');
    console.log(' Upload Summary:');
    console.log(` - Total reviewed: ${queue.length}`);
    console.log(` - Newly Uploaded: ${uploadedCount}`);
    console.log(` - Updated (Patched): ${updatedCount}`);
    console.log(` - Skipped / Existing: ${skippedCount}`);
    console.log(` - Errors: ${errorCount}`);
    console.log('===============================================================\n');

    // The app only lists authentic quizzes: reveal the ones whose seeds just reached Firestore.
    if (!dryRun) {
        const { total } = authenticCatalog.write({ quiet: true });
        console.log(`App allow-list refreshed: ${total} authentic quizzes (rebuild the app to ship it).`);
    }
}

main().catch(err => {
    console.error('Fatal upload error:', err);
    process.exit(1);
});

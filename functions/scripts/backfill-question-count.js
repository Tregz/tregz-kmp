#!/usr/bin/env node

/**
 * backfill-question-count.js
 *
 * Sets questionCount on every quiz document whose stored count is missing or differs from
 * its questions, so the sitemap and list pages (functions/index.js loadCatalog) can read the
 * catalog without the questions. Only that field is written: counters, translations, slugs
 * and categories are left as they are. Safe to run again.
 *
 * Usage:
 *   node functions/scripts/backfill-question-count.js [--dry-run] --project=<firebase-project-id> [--credentials=<service-account key or user login file>]
 *
 * Credentials come from --credentials or GOOGLE_APPLICATION_CREDENTIALS (a service-account key
 * or a user login file from `gcloud auth application-default login`), else the application
 * default credentials, and need write access to Firestore in the target project.
 */

const fs = require('fs');
const { initializeApp, applicationDefault, cert, getApps } = require('firebase-admin/app');
const { getFirestore, FieldPath } = require('firebase-admin/firestore');

const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const projectId = (args.find(a => a.startsWith('--project=')) || '').replace('--project=', '');
const credsPath = (args.find(a => a.startsWith('--credentials=')) || '').replace('--credentials=', '')
    || process.env.GOOGLE_APPLICATION_CREDENTIALS || '';

const PAGE_SIZE = 200;
const BATCH_SIZE = 400;

if (!projectId) {
    console.error('Refusing to run without an explicit --project=<id>.');
    process.exit(2);
}
if (getApps().length === 0) {
    if (credsPath && !fs.existsSync(credsPath)) {
        console.error(`Credentials file not found: ${credsPath}`);
        process.exit(2);
    }
    const creds = credsPath ? JSON.parse(fs.readFileSync(credsPath, 'utf8')) : null;
    if (creds && creds.type === 'service_account') {
        initializeApp({ credential: cert(creds), projectId });
    } else {
        // A user login file is read through the application default chain.
        if (credsPath) process.env.GOOGLE_APPLICATION_CREDENTIALS = credsPath;
        initializeApp({ credential: applicationDefault(), projectId });
    }
}
const db = getFirestore();

async function run() {
    console.log(`=== questionCount backfill (${projectId}${isDryRun ? ', dry run' : ''}) ===`);
    let scanned = 0;
    let updated = 0;
    let last = null;
    let batch = db.batch();
    let pending = 0;

    // Paged by document id, so a large collection never sits in memory at once.
    for (;;) {
        let query = db.collection('quizzes').orderBy(FieldPath.documentId()).limit(PAGE_SIZE);
        if (last) query = query.startAfter(last);
        const page = await query.get();
        if (page.empty) break;

        for (const doc of page.docs) {
            scanned++;
            if (doc.id === '_catalog') continue;
            const data = doc.data();
            const count = Array.isArray(data.questions) ? data.questions.length : 0;
            if (data.questionCount === count) continue;
            updated++;
            if (isDryRun) continue;
            batch.update(doc.ref, { questionCount: count });
            if (++pending === BATCH_SIZE) {
                await batch.commit();
                batch = db.batch();
                pending = 0;
            }
        }
        last = page.docs[page.docs.length - 1];
        console.log(`  scanned ${scanned}, ${isDryRun ? 'would update' : 'updated'} ${updated}`);
    }
    if (pending > 0) await batch.commit();

    console.log(`\nScanned: ${scanned}`);
    console.log(`${isDryRun ? 'Would update' : 'Updated'}: ${updated}`);
}

run().catch(err => {
    console.error('Backfill failed:', err.message);
    process.exit(1);
});

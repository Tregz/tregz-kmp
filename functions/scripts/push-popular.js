#!/usr/bin/env node

/**
 * push-popular.js
 *
 * Pushes pre-generated popular quizzes to Firestore using the local Firebase CLI credentials.
 * Zero external Generative AI API calls required (generations are crafted in-session).
 */

const fs = require('fs');
const path = require('path');
const { toFirestoreValue } = require('./convert-to-firestore');

const CONFIG_PATH = path.join(process.env.HOME || '', '.config/configstore/firebase-tools.json');
const PROJECT_ID = 'tregz-web';
const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/quizzes`;

async function getAccessToken() {
    if (!fs.existsSync(CONFIG_PATH)) {
        throw new Error(`Firebase tools configstore not found at ${CONFIG_PATH}. Please run 'firebase login'.`);
    }
    const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    const tokens = config.tokens;
    if (!tokens || !tokens.access_token) {
        throw new Error('No valid tokens found in firebase-tools.json. Please run "firebase login".');
    }
    return tokens.access_token;
}

async function run() {
    console.log(`=== Pushing Pre-Generated Popular Quizzes to Firestore (${PROJECT_ID}) ===\n`);
    const token = await getAccessToken();

    // 1. Get existing documents
    const listRes = await fetch(FIRESTORE_BASE, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!listRes.ok) {
        throw new Error(`Failed to list quizzes: ${listRes.status} ${await listRes.text()}`);
    }
    const listData = await listRes.json();
    const existing = new Set((listData.documents || []).map(d => d.fields?.name?.stringValue?.toLowerCase()));

    const seedsDir = path.join(__dirname, 'seeds');
    const seedFiles = fs.readdirSync(seedsDir).filter(f => f.endsWith('.json'));

    let addedCount = 0;
    let skippedCount = 0;

    for (const file of seedFiles) {
        const filePath = path.join(seedsDir, file);
        const quiz = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        if (existing.has(quiz.name.toLowerCase())) {
            console.log(`[SKIP] "${quiz.name}" already exists in Firestore.`);
            skippedCount++;
            continue;
        }

        console.log(`[PUSH] Adding "${quiz.name}" (${quiz.category}, ${quiz.questions.length} questions)...`);
        
        // Convert plain JSON to Firestore Value map
        const fields = {};
        for (const [k, v] of Object.entries(quiz)) {
            fields[k] = toFirestoreValue(v);
        }

        const postRes = await fetch(FIRESTORE_BASE, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ fields })
        });

        if (!postRes.ok) {
            console.error(`  [ERROR] Failed to insert ${quiz.name}:`, await postRes.text());
        } else {
            const result = await postRes.json();
            const docId = result.name.split('/').pop();
            console.log(`  -> Successfully created document ID: ${docId}`);
            addedCount++;
        }
    }

    console.log(`\n=== Push Summary ===`);
    console.log(`Total seed files: ${seedFiles.length}`);
    console.log(`Added: ${addedCount}`);
    console.log(`Skipped: ${skippedCount}`);
}

run().catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
});

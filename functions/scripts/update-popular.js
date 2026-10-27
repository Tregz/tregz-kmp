#!/usr/bin/env node

/**
 * update-popular.js
 *
 * Updates the 5 popular quizzes in Firestore with their full 100-question banks.
 */

const fs = require('fs');
const path = require('path');
const { toFirestoreValue, toQuizFields } = require('./convert-to-firestore');

const CONFIG_PATH = path.join(process.env.HOME || '', '.config/configstore/firebase-tools.json');
const PROJECT_ID = 'tregz-web';
const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/quizzes`;

async function getAccessToken() {
    const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    return config.tokens.access_token;
}

async function run() {
    console.log(`=== Updating Popular Quizzes to 100 Questions in Firestore (${PROJECT_ID}) ===\n`);
    const token = await getAccessToken();

    // 1. List existing documents to map name -> docId
    const listRes = await fetch(FIRESTORE_BASE, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!listRes.ok) {
        throw new Error(`Failed to list quizzes: ${listRes.status} ${await listRes.text()}`);
    }
    const listData = await listRes.json();
    const docByName = new Map();
    for (const doc of listData.documents || []) {
        const docId = doc.name.split('/').pop();
        const name = doc.fields?.name?.stringValue;
        if (name) {
            docByName.set(name.toLowerCase(), { docId, doc });
        }
    }

    const seedsDir = path.join(__dirname, 'seeds');
    const seedFiles = [
        'world-capitals.json',
        'solar-system.json',
        'ancient-egypt.json',
        'french-cinema.json',
        'classic-literature.json'
    ];

    for (const file of seedFiles) {
        const filePath = path.join(seedsDir, file);
        const quiz = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        const existing = docByName.get(quiz.name.toLowerCase());

        if (!existing) {
            console.log(`[CREATE] "${quiz.name}" not found, creating new...`);
            const fields = toQuizFields(quiz);
            const postRes = await fetch(FIRESTORE_BASE, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ fields })
            });
            const resData = await postRes.json();
            console.log(`  -> Created ${resData.name}`);
        } else {
            const docId = existing.docId;
            console.log(`[UPDATE] Updating "${quiz.name}" (${docId}) with ${quiz.questions.length} questions...`);

            const patchUrl = `${FIRESTORE_BASE}/${docId}?updateMask.fieldPaths=questions&updateMask.fieldPaths=questionCount&updateMask.fieldPaths=strings&updateMask.fieldPaths=popular&updateMask.fieldPaths=category`;
            const fields = {
                questions: toFirestoreValue(quiz.questions),
                questionCount: toFirestoreValue(quiz.questions.length),
                strings: toFirestoreValue(quiz.strings),
                popular: toFirestoreValue(quiz.popular),
                category: toFirestoreValue(quiz.category)
            };

            const patchRes = await fetch(patchUrl, {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ fields })
            });

            if (!patchRes.ok) {
                console.error(`  [ERROR] Failed to update ${quiz.name}:`, await patchRes.text());
            } else {
                const patchData = await patchRes.json();
                const qCount = patchData.fields?.questions?.arrayValue?.values?.length;
                console.log(`  -> Success! Questions in Firestore now: ${qCount}`);
            }
        }
    }

    console.log(`\n=== Update Complete ===`);
}

run().catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
});

#!/usr/bin/env node

/**
 * check-firestore-names.js
 *
 * Read-only check: every catalog subject must have a Firestore quiz whose `name` is
 * exactly the catalog name, because the app looks quizzes up with `name == subject`
 * (case-sensitive). A missing match makes the app ask the AI for a whole new quiz,
 * which can time out and silently keep the previous quiz.
 *
 * Reports:
 * - catalog names with no exact match, with the document they probably renamed from
 *   (same slug, same name ignoring case, or same seed's manifest docId);
 * - Firestore names that are not in the catalog (orphans after a rename).
 *
 * Usage: node check-firestore-names.js [--json]
 * Credentials: FIREBASE_TOKEN, or the firebase-tools login (as upload-bulk.js).
 */

const fs = require('fs');
const path = require('path');

const CONFIG_PATH = path.join(process.env.HOME || '', '.config/configstore/firebase-tools.json');
const PROJECT_ID = process.env.GCP_PROJECT || 'tregz-web';
const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/quizzes`;
const CATALOG_PATH = path.resolve(__dirname, 'catalog-detailed.json');
const MANIFEST_PATH = path.resolve(__dirname, 'seeds', '.upload-manifest.json');
const CATALOG_DOC = '_catalog';

function getAccessToken() {
    if (process.env.FIREBASE_TOKEN) return process.env.FIREBASE_TOKEN;
    if (!fs.existsSync(CONFIG_PATH)) {
        throw new Error(`Firebase credentials not found at ${CONFIG_PATH}. Please run 'firebase login'.`);
    }
    const token = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8')).tokens?.access_token;
    if (!token) throw new Error('No valid tokens found in firebase-tools.json. Please run "firebase login".');
    return token;
}

function loadCatalog() {
    const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
    return Object.values(catalog).flat().filter(t => t && t.name && t.slug);
}

function loadManifest() {
    try {
        return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    } catch (_) {
        return {};
    }
}

async function fetchQuizzes(token) {
    const docs = [];
    let pageToken;
    do {
        const url = new URL(FIRESTORE_BASE);
        url.searchParams.set('pageSize', '300');
        url.searchParams.append('mask.fieldPaths', 'name');
        url.searchParams.append('mask.fieldPaths', 'slug');
        if (pageToken) url.searchParams.set('pageToken', pageToken);
        const res = await fetch(url.toString(), { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error(`Could not list quizzes: ${res.status} ${await res.text()}`);
        const data = await res.json();
        for (const doc of data.documents || []) {
            const id = doc.name.split('/').pop();
            if (id === CATALOG_DOC) continue;
            docs.push({ id, name: doc.fields?.name?.stringValue, slug: doc.fields?.slug?.stringValue });
        }
        pageToken = data.nextPageToken;
    } while (pageToken);
    return docs;
}

function compare(topics, docs, manifest) {
    const byName = new Map(docs.filter(d => d.name).map(d => [d.name, d]));
    const byLower = new Map(docs.filter(d => d.name).map(d => [d.name.toLowerCase(), d]));
    const bySlug = new Map(docs.filter(d => d.slug).map(d => [d.slug, d]));
    const byId = new Map(docs.map(d => [d.id, d]));
    const catalogNames = new Set(topics.map(t => t.name));
    const orphans = docs.filter(d => d.name && !catalogNames.has(d.name));
    // A renamed topic usually keeps its title before the colon ("Breaking Bad: ...").
    const title = name => name.split(':')[0].trim().toLowerCase();

    const missing = topics
        .filter(t => !byName.has(t.name))
        .map(t => {
            const candidate = bySlug.get(t.slug)
                || byLower.get(t.name.toLowerCase())
                || byId.get(manifest[t.slug]?.docId)
                || (t.name.includes(':') ? orphans.find(o => o.name.includes(':') && title(o.name) === title(t.name)) : undefined);
            return {
                category: t.category,
                slug: t.slug,
                name: t.name,
                candidate: candidate ? { id: candidate.id, name: candidate.name } : null,
            };
        });
    return { missing, orphans };
}

async function main() {
    const asJson = process.argv.includes('--json');
    const topics = loadCatalog();
    const docs = await fetchQuizzes(getAccessToken());
    const { missing, orphans } = compare(topics, docs, loadManifest());

    if (asJson) {
        console.log(JSON.stringify({ catalog: topics.length, firestore: docs.length, missing, orphans }, null, 2));
        return;
    }
    console.log(`Catalog: ${topics.length} subjects. Firestore: ${docs.length} quizzes.\n`);
    console.log(`Catalog names with no exact Firestore match: ${missing.length}`);
    for (const m of missing) {
        const hint = m.candidate ? `  (probably ${m.candidate.id}: "${m.candidate.name}")` : '  (no candidate: never uploaded?)';
        console.log(`- [${m.category}] ${m.name}${hint}`);
    }
    console.log(`\nFirestore names not in the catalog: ${orphans.length}`);
    for (const o of orphans) console.log(`- ${o.id}: ${o.name}`);
    process.exitCode = missing.length > 0 ? 1 : 0;
}

if (require.main === module) {
    main().catch(err => {
        console.error(err.message);
        process.exit(2);
    });
}

module.exports = { compare };

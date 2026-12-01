#!/usr/bin/env node

/**
 * build-authentic-catalog.js
 *
 * Writes the app's allow-list of authentic quizzes (category -> names), from the authentic
 * manifest and the detailed catalog. The app hides every other catalog topic, since those are
 * still template placeholders. Run after each authentic batch is manifested.
 *
 * upload-bulk.js runs it after every live upload, so a quiz is revealed once its authentic
 * seed is in Firestore. --check only verifies that the allow-list is current (exit 1 if stale).
 *
 * Usage: node build-authentic-catalog.js [--check]
 */

const fs = require('fs');
const path = require('path');

const MANIFEST_PATH = path.resolve(__dirname, 'seeds', '.authentic-manifest.json');
const CATALOG_PATH = path.resolve(__dirname, 'catalog-detailed.json');
const OUTPUT_PATH = path.resolve(__dirname, '../../quiz/compose/src/commonMain/composeResources/files/authentic.json');

function build() {
    const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
    const result = {};
    const unknown = [];
    // Catalog order is kept, so the picker lists authentic topics as the full catalog did.
    for (const [category, topics] of Object.entries(catalog)) {
        result[category] = topics.filter(t => manifest[t.slug]?.authentic).map(t => t.name);
    }
    const known = new Set(Object.values(catalog).flat().map(t => t.slug));
    for (const [slug, entry] of Object.entries(manifest)) {
        if (entry.authentic && !known.has(slug)) unknown.push(slug);
    }
    return { result, unknown };
}

function render(result) {
    return JSON.stringify(result, null, 2) + '\n';
}

/** Rewrites the allow-list and returns the number of authentic quizzes listed. */
function write({ quiet = false } = {}) {
    const { result, unknown } = build();
    fs.writeFileSync(OUTPUT_PATH, render(result), 'utf8');
    const total = Object.values(result).reduce((n, list) => n + list.length, 0);
    if (!quiet) {
        console.log(`Wrote ${total} authentic quizzes to ${OUTPUT_PATH}`);
        for (const [category, list] of Object.entries(result)) console.log(`- ${category}: ${list.length}`);
    }
    if (unknown.length) {
        console.warn(`Manifested slugs missing from the catalog (not listed): ${unknown.join(', ')}`);
    }
    return { total, unknown };
}

/** True when the allow-list on disk matches the authentic manifest. */
function isCurrent() {
    const { result } = build();
    return fs.existsSync(OUTPUT_PATH) && fs.readFileSync(OUTPUT_PATH, 'utf8') === render(result);
}

function main() {
    if (process.argv.includes('--check')) {
        if (isCurrent()) {
            console.log('authentic.json is current.');
        } else {
            console.error('authentic.json is stale: run node functions/scripts/build-authentic-catalog.js');
            process.exitCode = 1;
        }
        return;
    }
    const { unknown } = write();
    if (unknown.length) process.exitCode = 1;
}

if (require.main === module) main();

module.exports = { build, write, isCurrent };

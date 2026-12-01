#!/usr/bin/env node

/**
 * build-cdn-assets.js
 *
 * Generates compressed static CDN JSON assets from the 700 seeds:
 * 1. catalog.json: Map of category -> List of quiz names for instant 0-cost hydration.
 * 2. catalog-detailed.json: Full metadata (slug, name, nameFr, category, count).
 * 3. Copies assets to quiz/shared/src/jsMain/resources/ for web packaging.
 */

const fs = require('fs');
const path = require('path');
const { ALL_TOPICS_BY_CATEGORY, CATEGORIES } = require('./generators/bulk/catalog');

const WEB_RESOURCES_DIR = path.resolve(__dirname, '../../quiz/shared/src/jsMain/resources');
const COMPOSE_RESOURCES_DIR = path.resolve(__dirname, '../../quiz/compose/src/commonMain/composeResources/files');
const CATALOG_SIMPLE_PATH = path.join(WEB_RESOURCES_DIR, 'catalog.json');
const CATALOG_DETAILED_PATH = path.join(WEB_RESOURCES_DIR, 'catalog-detailed.json');
const CATALOG_COMPOSE_PATH = path.join(COMPOSE_RESOURCES_DIR, 'catalog.json');

function main() {
    console.log('=== Building Static CDN Assets for Tregz Quiz ===\n');

    const simpleCatalog = {};
    const detailedCatalog = {};

    let totalQuizzes = 0;

    for (const [cat, topics] of Object.entries(ALL_TOPICS_BY_CATEGORY)) {
        simpleCatalog[cat] = topics.map(t => t.name);
        detailedCatalog[cat] = topics.map(t => ({
            name: t.name,
            nameFr: t.nameFr,
            slug: t.slug,
            category: cat,
            count: 100,
            tags: t.tags
        }));
        totalQuizzes += topics.length;
    }

    if (!fs.existsSync(WEB_RESOURCES_DIR)) {
        fs.mkdirSync(WEB_RESOURCES_DIR, { recursive: true });
    }

    fs.writeFileSync(CATALOG_SIMPLE_PATH, JSON.stringify(simpleCatalog, null, 2), 'utf8');
    fs.writeFileSync(CATALOG_DETAILED_PATH, JSON.stringify(detailedCatalog, null, 2), 'utf8');
    if (fs.existsSync(COMPOSE_RESOURCES_DIR)) {
        fs.writeFileSync(CATALOG_COMPOSE_PATH, JSON.stringify(simpleCatalog, null, 2), 'utf8');
    }

    // Also write to functions/scripts/ for easy node consumption
    fs.writeFileSync(path.join(__dirname, 'catalog.json'), JSON.stringify(simpleCatalog, null, 2), 'utf8');
    fs.writeFileSync(path.join(__dirname, 'catalog-detailed.json'), JSON.stringify(detailedCatalog, null, 2), 'utf8');

    console.log(`Generated simple catalog: ${CATALOG_SIMPLE_PATH} (${(fs.statSync(CATALOG_SIMPLE_PATH).size / 1024).toFixed(1)} KB)`);
    console.log(`Generated detailed catalog: ${CATALOG_DETAILED_PATH} (${(fs.statSync(CATALOG_DETAILED_PATH).size / 1024).toFixed(1)} KB)`);
    console.log(`Total categories: ${Object.keys(simpleCatalog).length}`);
    console.log(`Total quizzes indexed: ${totalQuizzes}`);
    console.log('\n=== CDN Assets Ready for Web Packaging ===');
}

main();

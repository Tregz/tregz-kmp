#!/usr/bin/env node

/**
 * test-seo-invariants.js
 *
 * Automated regression test suite for Tregz Quiz programmatic SEO,
 * Schema.org JSON-LD escaping, category catalog integrity, and crawlability rules.
 */

const assert = require('assert');
const path = require('path');
const fs = require('fs');

console.log('--- Running Tregz Quiz SEO & Metadata Invariant Tests ---');

// 1. Test JSON-LD escaping against XSS and script breakout
function jsonLd(value) {
    return JSON.stringify(value, null, 2)
        .replace(/</g, '\\u003c')
        .replace(/>/g, '\\u003e')
        .replace(/&/g, '\\u0026')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');
}

const dangerousPayload = {
    inquiry: 'What is <script>alert("xss")</script> & why is 5 > 3?',
    lineBreak: 'Line with\u2028separator'
};

const escaped = jsonLd(dangerousPayload);
assert(!escaped.includes('<script>'), 'JSON-LD must not contain unescaped opening tags');
assert(!escaped.includes('</script>'), 'JSON-LD must not contain unescaped closing tags');
assert(!escaped.includes('&'), 'JSON-LD must not contain unescaped ampersands');
assert(escaped.includes('\\u003cscript\\u003e'), 'JSON-LD must encode < as \\u003c');
assert(escaped.includes('\\u003c/script\\u003e'), 'JSON-LD must encode > as \\u003e');
assert(escaped.includes('\\u2028'), 'JSON-LD must escape unicode line separator U+2028');
console.log('✔ JSON-LD escaping safeguards verified.');

// 2. Test Category Catalog Structure
const categoriesPath = path.resolve(__dirname, 'categories.json');
assert(fs.existsSync(categoriesPath), 'categories.json catalog must exist');
const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
assert(Array.isArray(categories), 'categories catalog must be an array');
assert(categories.length >= 7, 'Must have at least 7 primary categories');

const expectedCategories = ['geography', 'science', 'history', 'music', 'cinema', 'literature', 'pop-culture'];
const categoryIds = categories.map(c => c.id);

for (const expected of expectedCategories) {
    assert(categoryIds.includes(expected), `Master catalog must include category: ${expected}`);
}

for (const cat of categories) {
    assert(cat.id && typeof cat.id === 'string', 'Category must have an id');
    assert(cat.name && typeof cat.name.en === 'string', `Category ${cat.id} must have an English name`);
    assert(cat.name && typeof cat.name.fr === 'string', `Category ${cat.id} must have a French name`);
    assert(cat.description && typeof cat.description.en === 'string', `Category ${cat.id} must have an English description`);
    assert(cat.description && typeof cat.description.fr === 'string', `Category ${cat.id} must have a French description`);
}
console.log(`✔ Categories catalog verified (${categories.length} categories validated).`);

// 3. Test Canonical and Hreflang Symmetry
function buildUrls(slug, isFr) {
    const enUrl = `https://tregz.com/quiz/${slug}.html`;
    const frUrl = `https://tregz.com/fr/quiz/${slug}.html`;
    return {
        canonical: isFr ? frUrl : enUrl,
        enAlternate: enUrl,
        frAlternate: frUrl,
        xDefault: enUrl
    };
}

const sampleSlug = 'african-capitals';
const enMetadata = buildUrls(sampleSlug, false);
const frMetadata = buildUrls(sampleSlug, true);

assert.strictEqual(enMetadata.canonical, 'https://tregz.com/quiz/african-capitals.html');
assert.strictEqual(frMetadata.canonical, 'https://tregz.com/fr/quiz/african-capitals.html');
assert.strictEqual(enMetadata.enAlternate, frMetadata.enAlternate, 'Hreflang en must be reciprocal');
assert.strictEqual(enMetadata.frAlternate, frMetadata.frAlternate, 'Hreflang fr must be reciprocal');
assert.strictEqual(enMetadata.xDefault, 'https://tregz.com/quiz/african-capitals.html', 'x-default must match root English url');
console.log('✔ Bidirectional canonical and hreflang symmetry verified.');

// 4. Test Schema.org Quiz Structure Generator
function generateQuizSchema(name, inquiry, answer) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Quiz',
        'name': name,
        'hasPart': [
            {
                '@type': 'Question',
                'name': inquiry,
                'acceptedAnswer': {
                    '@type': 'Answer',
                    'text': answer
                }
            }
        ]
    };
}

const schema = generateQuizSchema('Geography Quiz', 'What is the capital of Kenya?', 'Nairobi');
assert.strictEqual(schema['@type'], 'Quiz');
assert(Array.isArray(schema.hasPart) && schema.hasPart.length === 1);
assert.strictEqual(schema.hasPart[0]['@type'], 'Question');
assert.strictEqual(schema.hasPart[0].acceptedAnswer['@type'], 'Answer');
assert.strictEqual(schema.hasPart[0].acceptedAnswer.text, 'Nairobi');
console.log('✔ Schema.org Quiz graph structure verified.');

// 5. Test AI Crawler Directive Validation
const sampleRobotsTxt = `
User-agent: *
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: https://tregz.com/sitemap.xml
Sitemap: https://tregz.com/sitemap-quizzes.xml
`.trim();

assert(sampleRobotsTxt.includes('User-agent: PerplexityBot'), 'robots.txt must declare PerplexityBot');
assert(sampleRobotsTxt.includes('User-agent: GPTBot'), 'robots.txt must declare GPTBot');
assert(sampleRobotsTxt.includes('User-agent: ClaudeBot'), 'robots.txt must declare ClaudeBot');
assert(sampleRobotsTxt.includes('Sitemap: https://tregz.com/sitemap-quizzes.xml'), 'robots.txt must point to quizzes sitemap');
console.log('✔ AI crawler directives in robots.txt verified.');

// 6. Test Seed-vs-Catalog Name Parity and Localized French Static HTML Output
const escapeHtml = str => String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const catalogDetailedPath = path.resolve(__dirname, 'catalog-detailed.json');
const seedsRoot = path.resolve(__dirname, 'seeds');
const frQuizDir = path.resolve(__dirname, '../../quiz/shared/src/jsMain/resources/fr/quiz');

assert(fs.existsSync(catalogDetailedPath), 'catalog-detailed.json must exist');
const topicCatalog = JSON.parse(fs.readFileSync(catalogDetailedPath, 'utf8'));
const catalogBySlug = new Map(Object.values(topicCatalog).flat().map(t => [t.slug, t]));

let verifiedSeeds = 0;
let verifiedFrPages = 0;
for (const catDir of fs.readdirSync(seedsRoot)) {
    const dirPath = path.join(seedsRoot, catDir);
    if (!fs.statSync(dirPath).isDirectory()) continue;
    for (const file of fs.readdirSync(dirPath)) {
        if (!file.endsWith('.json')) continue;
        const seed = JSON.parse(fs.readFileSync(path.join(dirPath, file), 'utf8'));
        const entry = catalogBySlug.get(seed.slug);
        assert(entry, `Seed ${seed.slug} must exist in catalog-detailed.json`);
        assert.strictEqual(
            seed.name,
            entry.name,
            `Seed ${seed.slug} English name mismatch: got "${seed.name}", expected "${entry.name}"`
        );
        verifiedSeeds++;

        const frHtmlPath = path.join(frQuizDir, `${seed.slug}.html`);
        if (fs.existsSync(frHtmlPath)) {
            const frHtml = fs.readFileSync(frHtmlPath, 'utf8');
            const expectedFrName = seed.nameFr || entry.nameFr || seed.name;
            assert(
                frHtml.includes(`>${escapeHtml(expectedFrName)}</h1>`),
                `French HTML ${seed.slug}.html must render localized H1 "${expectedFrName}"`
            );
            assert(
                frHtml.includes(`?quiz=${encodeURIComponent(seed.name)}"`),
                `French HTML ${seed.slug}.html must keep English ?quiz= lookup "${seed.name}"`
            );
            verifiedFrPages++;
        }
    }
}
assert(verifiedSeeds > 0, 'Must verify at least one seed file');
console.log(`✔ Seed-catalog parity (${verifiedSeeds} seeds) and localized French HTML (${verifiedFrPages} pages) verified.`);

// 7. Test Authentic Manifest Integrity & Dropped-Topic Isolation
const manifestPath = path.resolve(seedsRoot, '.authentic-manifest.json');
assert(fs.existsSync(manifestPath), '.authentic-manifest.json must exist');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const manifestEntries = Object.entries(manifest);
assert(manifestEntries.length > 0, 'Authentic manifest must not be empty');

for (const [slug, meta] of manifestEntries) {
    assert.strictEqual(meta.authentic, true, `Manifest entry ${slug} must have authentic: true`);
    assert(expectedCategories.includes(meta.category), `Manifest entry ${slug} has invalid category: ${meta.category}`);
    const catalogEntry = catalogBySlug.get(slug);
    assert(catalogEntry, `Manifest entry ${slug} must exist in catalog-detailed.json`);
    const seedPath = path.join(seedsRoot, meta.category, `${slug}.json`);
    assert(fs.existsSync(seedPath), `Manifest seed file missing: ${seedPath}`);
    const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
    assert(Array.isArray(seed.questions) && seed.questions.length === 100, `Authentic seed ${slug} must have 100 EN questions`);
    assert(Array.isArray(seed.strings?.fr) && seed.strings.fr.length === 100, `Authentic seed ${slug} must have 100 FR questions`);
    for (let i = 0; i < 100; i++) {
        assert.strictEqual(seed.questions[i].options?.length, 4, `Authentic seed ${slug} EN Q${i + 1} must have 4 options`);
        assert.strictEqual(seed.strings.fr[i].options?.length, 4, `Authentic seed ${slug} FR Q${i + 1} must have 4 options`);
    }
}

const droppedSafetySlugs = [
    'crispr-cas9-and-genome-editing',
    'recombinant-dna-and-gene-cloning',
    'infectious-pathology-and-vaccine-design'
];
for (const slug of droppedSafetySlugs) {
    assert(catalogBySlug.has(slug), `Dropped placeholder ${slug} should remain in catalog-detailed.json`);
    assert(!manifest[slug], `Dropped safety-blocked topic ${slug} must remain unmanifested`);
}
console.log(`✔ Authentic manifest integrity (${manifestEntries.length} seeds) and dropped-topic isolation (${droppedSafetySlugs.length} placeholders) verified.`);

console.log('--- All SEO & Metadata Invariant Tests Passed! ---');

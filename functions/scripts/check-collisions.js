#!/usr/bin/env node

/**
 * check-collisions.js
 *
 * Verifies that no two quizzes in the catalog share the same core subject entity
 * (e.g. prevents having one quiz on a band and another on their album, or multiple
 * quizzes on the same author, franchise, or mythos).
 */

const { ALL_TOPICS_BY_CATEGORY } = require('./generators/bulk/catalog');

// Normalizes a topic name to its core subject entity
function extractEntityKey(name) {
    if (!name || typeof name !== 'string') return '';
    let key = name.trim().toLowerCase();

    // Strip common subtitles after colon, spaced dash, em-dash, slash, or parentheses
    key = key.split(/[:\—\(\/]|(\s+-\s+)/)[0].trim();

    // Strip leading articles
    key = key.replace(/^(the|a|an|le|la|les|l'|un|une)\s+/i, '');

    // Common franchise / entity aliases
    key = key.replace(/^(harry potter|lord of the rings|star wars|james bond|marvel|spider-man).*/i, '$1');

    return key.replace(/[^a-z0-9]/g, '');
}

function findCollisions(topicsList) {
    const entityMap = new Map();
    const collisions = [];

    for (const t of topicsList) {
        const key = extractEntityKey(t.name);
        if (!key) continue;

        if (!entityMap.has(key)) {
            entityMap.set(key, []);
        }
        entityMap.get(key).push(t);
    }

    for (const [key, items] of entityMap.entries()) {
        if (items.length > 1) {
            collisions.push({
                key,
                count: items.length,
                topics: items.map(i => `[${i.category || 'all'}] ${i.name} (${i.slug})`)
            });
        }
    }

    return collisions;
}

function main() {
    console.log('=== Checking Quiz Subject Collision & Redundancy ===\n');

    const allTopics = [];
    for (const [cat, topics] of Object.entries(ALL_TOPICS_BY_CATEGORY)) {
        for (const t of topics) {
            allTopics.push({ ...t, category: cat });
        }
    }

    console.log(`Inspecting ${allTopics.length} catalog topics for subject collisions...`);
    const collisions = findCollisions(allTopics);

    if (collisions.length === 0) {
        console.log('✓ Clean catalog: Zero duplicate or overlapping entities found!');
        process.exit(0);
    } else {
        console.log(`\n⚠ Detected ${collisions.length} overlapping subject entities:\n`);
        for (const c of collisions) {
            console.log(`- Entity "${c.key}" (${c.count} quizzes):`);
            for (const t of c.topics) {
                console.log(`    • ${t}`);
            }
        }
        console.log(`\nTotal colliding groups: ${collisions.length}`);
        // Exit with 1 if run in CI or strict mode
        if (process.argv.includes('--strict')) {
            process.exit(1);
        }
    }
}

if (require.main === module) {
    main();
}

module.exports = {
    extractEntityKey,
    findCollisions
};

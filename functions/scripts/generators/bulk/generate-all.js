#!/usr/bin/env node

/**
 * generate-all.js
 *
 * Master offline bulk generator for 700 popular quizzes (100 per category).
 * Supports checkpointing, resume capability, validation, and progress reporting.
 */

const path = require('path');
const { ALL_TOPICS_BY_CATEGORY, CATEGORIES } = require('./catalog');
const { validateQuiz, seedExists, saveSeed, SEEDS_DIR } = require('./builder');

const { generateGeographyQuiz } = require('./categories/geography');
const { generateScienceQuiz } = require('./categories/science');
const { generateHistoryQuiz } = require('./categories/history');
const { generateMusicQuiz } = require('./categories/music');
const { generateCinemaQuiz } = require('./categories/cinema');
const { generateLiteratureQuiz } = require('./categories/literature');
const { generatePopCultureQuiz } = require('./categories/pop-culture');

const GENERATORS = {
    [CATEGORIES.GEOGRAPHY]: generateGeographyQuiz,
    [CATEGORIES.SCIENCE]: generateScienceQuiz,
    [CATEGORIES.HISTORY]: generateHistoryQuiz,
    [CATEGORIES.MUSIC]: generateMusicQuiz,
    [CATEGORIES.CINEMA]: generateCinemaQuiz,
    [CATEGORIES.LITERATURE]: generateLiteratureQuiz,
    [CATEGORIES.POP_CULTURE]: generatePopCultureQuiz,
};

async function main() {
    const args = process.argv.slice(2);
    const targetCategory = args.find(a => a.startsWith('--category='))?.split('=')[1];
    const force = args.includes('--force');
    const dryRun = args.includes('--dry-run');
    const verifyOnly = args.includes('--verify');

    console.log('===============================================================');
    console.log(' Tregz Quiz: Offline Bulk Generator & Validator (1,400 Quizzes)');
    console.log('===============================================================\n');
    console.log(`Seeds directory: ${SEEDS_DIR}`);
    if (targetCategory) console.log(`Targeting category: ${targetCategory}`);
    if (force) console.log('Mode: --force (overwriting existing files)');
    if (dryRun) console.log('Mode: --dry-run (no disk writes)');
    if (verifyOnly) console.log('Mode: --verify (checking existing seeds only)');
    console.log('');

    const startTime = Date.now();
    let totalGenerated = 0;
    let totalSkipped = 0;
    let totalErrors = 0;

    const categoriesToProcess = targetCategory 
        ? [targetCategory] 
        : Object.values(CATEGORIES);

    for (const cat of categoriesToProcess) {
        const topics = ALL_TOPICS_BY_CATEGORY[cat];
        if (!topics) {
            console.error(`Unknown category: ${cat}`);
            continue;
        }

        const generator = GENERATORS[cat];
        if (!generator) {
            console.error(`No generator registered for category: ${cat}`);
            continue;
        }

        console.log(`\n--- Category: ${cat.toUpperCase()} (${topics.length} topics) ---`);
        let catGenerated = 0;
        let catSkipped = 0;

        for (let i = 0; i < topics.length; i++) {
            const topic = topics[i];
            const prefix = `[${i + 1}/${topics.length}] ${topic.slug}`;

            if (!force && seedExists(cat, topic.slug)) {
                catSkipped++;
                totalSkipped++;
                continue;
            }

            if (verifyOnly) {
                console.log(`[MISSING] ${prefix} (${topic.name})`);
                totalErrors++;
                continue;
            }

            try {
                const quiz = generator(topic);
                validateQuiz(quiz);

                if (!dryRun) {
                    saveSeed(quiz);
                }

                catGenerated++;
                totalGenerated++;
                if ((i + 1) % 20 === 0 || i === topics.length - 1) {
                    console.log(`  -> Progress: ${i + 1}/${topics.length} (${catGenerated} generated, ${catSkipped} cached)`);
                }
            } catch (err) {
                console.error(`  [ERROR] Failed generating ${prefix}: ${err.message}`);
                totalErrors++;
            }
        }

        console.log(`Completed ${cat}: ${catGenerated} generated, ${catSkipped} existing/skipped.`);
    }

    const durationSec = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log('\n===============================================================');
    console.log(' Generation Summary:');
    console.log(` - Total Generated: ${totalGenerated} quizzes (${totalGenerated * 100} questions)`);
    console.log(` - Total Skipped (Existing): ${totalSkipped}`);
    console.log(` - Total Errors: ${totalErrors}`);
    console.log(` - Elapsed Time: ${durationSec}s`);
    console.log('===============================================================\n');

    if (totalErrors > 0) {
        process.exit(1);
    }
}

main().catch(err => {
    console.error('Fatal generator error:', err);
    process.exit(1);
});

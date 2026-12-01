#!/usr/bin/env node

/**
 * run-claude-pipeline.js
 *
 * Autonomous Claude Code CLI pipeline runner for authentic 100-question bilingual quizzes.
 * Zero external Gemini API keys consumed (uses local Claude Code CLI with Max/Pro subscription).
 *
 * Features:
 *  - Checkpoints via .authentic-manifest.json (safe pause/resume)
 *  - Enforces all 6 core invariants (100 Qs, 4 options, index 0 correct, 100% capitalized, 0 duplicates)
 *  - Automated batch pre-rendering and Gradle verification
 *
 * Usage:
 *   node functions/scripts/run-claude-pipeline.js [--category=geography] [--limit=5] [--batch-verify=5]
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { ALL_TOPICS_BY_CATEGORY, CATEGORIES } = require('./generators/bulk/catalog');
const { validateQuiz, SEEDS_DIR } = require('./generators/bulk/builder');

const MANIFEST_PATH = path.join(SEEDS_DIR, '.authentic-manifest.json');
const CLAUDE_BIN = process.env.CLAUDE_BIN || 'claude';
const ROOT_DIR = path.resolve(__dirname, '../..');

// CLI Arguments
const args = process.argv.slice(2);
const targetCategory = args.find(a => a.startsWith('--category='))?.split('=')[1];
const targetSlug = args.find(a => a.startsWith('--slug='))?.split('=')[1];
const limitArg = args.find(a => a.startsWith('--limit='))?.split('=')[1];
const limit = limitArg ? parseInt(limitArg, 10) : Infinity;
const batchVerifyArg = args.find(a => a.startsWith('--batch-verify='))?.split('=')[1];
const batchVerifyCount = batchVerifyArg ? parseInt(batchVerifyArg, 10) : 5;

function loadManifest() {
    if (fs.existsSync(MANIFEST_PATH)) {
        try {
            return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
        } catch (_) {}
    }
    return {};
}

function getUncompletedTopics() {
    const manifest = loadManifest();
    const categoriesToScan = targetCategory ? [targetCategory] : Object.values(CATEGORIES);
    const queue = [];

    for (const cat of categoriesToScan) {
        const topics = ALL_TOPICS_BY_CATEGORY[cat] || [];
        for (const t of topics) {
            if (targetSlug && t.slug !== targetSlug) continue;
            if (!manifest[t.slug]?.authentic) {
                queue.push({ ...t, category: cat });
            }
        }
    }
    return queue;
}

function authorQuizWithClaude(topic, index, total) {
    console.log(`\n🔄 [${index + 1}/${total}] Authoring Authentic Quiz: "${topic.name}" (${topic.slug}) [${topic.category}]...`);

    const targetJsonPath = path.join(SEEDS_DIR, topic.category, `${topic.slug}.json`);
    const prompt = `You are an expert bilingual quiz author for Tregz Quiz.
Author authentic 100-question quiz:
- Topic Name: "${topic.name}"
- French Topic Name: "${topic.nameFr || topic.name}"
- Slug: "${topic.slug}"
- Category: "${topic.category}"
- Tags: ${JSON.stringify(topic.tags || [])}

STRICT INVARIANTS:
1. Exactly 100 questions in "questions" and 100 parallel items in "strings.fr".
2. Exactly 4 distinct options per question.
3. Index 0 of options is STRICTLY the correct answer in both EN and FR.
4. 100% of options in both languages must start with an uppercase letter.
5. Zero question numbering, bracket prefixes (like [Topic Q1]) in inquiry text.
6. 100 distinct inquiries in EN and 100 in FR (no duplicates).
7. Depth & Authenticity: All 100 questions must be deeply specific, educational, and accurate to this topic.

Write and execute a Node.js script that:
1. Constructs the 100 questions and strings.fr items.
2. Validates via require('./functions/scripts/generators/bulk/builder').validateQuiz(quiz).
3. Saves to "${targetJsonPath}".
4. Marks "${topic.slug}" as authentic in "${MANIFEST_PATH}".
Execute the script and ensure it exits with code 0.`;

    const maxRetries = 3;
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            if (attempt > 1) {
                console.log(`⚠️ Retry attempt ${attempt}/${maxRetries} for "${topic.name}"...`);
            }
            const cmd = `${CLAUDE_BIN} --model sonnet --strict-mcp-config -p ${JSON.stringify(prompt)} --dangerously-skip-permissions`;
            execSync(cmd, { cwd: ROOT_DIR, stdio: 'inherit', timeout: 600000 });

            // Verify result file exists and passes validation
            if (!fs.existsSync(targetJsonPath)) {
                throw new Error(`Target file ${targetJsonPath} was not created`);
            }

            const data = JSON.parse(fs.readFileSync(targetJsonPath, 'utf8'));
            validateQuiz(data);

            // Verify manifest updated
            const manifest = loadManifest();
            if (!manifest[topic.slug]?.authentic) {
                manifest[topic.slug] = {
                    authentic: true,
                    updatedAt: new Date().toISOString(),
                    category: topic.category
                };
                fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
            }

            console.log(`✅ [${index + 1}/${total}] Successfully authored & validated "${topic.name}"!`);
            return true;
        } catch (err) {
            console.error(`⚠️ Attempt ${attempt}/${maxRetries} failed for "${topic.name}":`, err.message);
            if (attempt < maxRetries) {
                console.log(`Waiting 5s before retrying...`);
                execSync('sleep 5');
            } else {
                console.error(`❌ [${index + 1}/${total}] All ${maxRetries} attempts failed for "${topic.name}".`);
                return false;
            }
        }
    }
}

function runVerificationSuite() {
    console.log('\n===============================================================');
    console.log(' 📡 Running Batch Verification (Static Pre-render & Gradle Tests)');
    console.log('===============================================================');
    try {
        execSync('node functions/scripts/export-static-html.js', { cwd: ROOT_DIR, stdio: 'inherit' });
        execSync('./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync', { cwd: ROOT_DIR, stdio: 'inherit' });
        execSync('./gradlew :quiz:compose:allTests', { cwd: ROOT_DIR, stdio: 'inherit' });
        console.log('✅ Batch verification completed successfully!\n');
    } catch (err) {
        console.error('⚠️ Batch verification encountered an issue:', err.message);
    }
}

async function main() {
    console.log('===============================================================');
    console.log(' Tregz Quiz: Autonomous Claude Code Pipeline Runner');
    console.log('===============================================================');

    const manifest = loadManifest();
    console.log(`Currently authenticated quizzes: ${Object.keys(manifest).length} / 1,610`);

    const queue = getUncompletedTopics();
    console.log(`Topics in queue to process: ${queue.length}`);

    const topicsToRun = queue.slice(0, limit);
    console.log(`Executing batch of: ${topicsToRun.length} topics (category: ${targetCategory || 'all'})\n`);

    let completedInRun = 0;
    for (let i = 0; i < topicsToRun.length; i++) {
        const topic = topicsToRun[i];
        const success = authorQuizWithClaude(topic, i, topicsToRun.length);
        if (success) {
            completedInRun++;
            if (completedInRun % batchVerifyCount === 0) {
                runVerificationSuite();
            }
        }
    }

    if (completedInRun > 0 && completedInRun % batchVerifyCount !== 0) {
        runVerificationSuite();
    }

    console.log('\n===============================================================');
    console.log(` Pipeline execution finished! Completed: ${completedInRun} topics`);
    console.log(` Total Authentic Quizzes: ${Object.keys(loadManifest()).length} / 1,610`);
    console.log('===============================================================');
}

main().catch(err => {
    console.error('Fatal pipeline error:', err);
    process.exit(1);
});

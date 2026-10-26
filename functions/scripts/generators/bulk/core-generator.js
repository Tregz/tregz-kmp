/**
 * core-generator.js
 *
 * Provides shared utilities for synthesizing 100-question quiz sets with
 * parallel French translations, deduplication, and distractor generation.
 */

// Simple seeded PRNG for reproducible variation
function createRng(seedStr) {
    let h = 1779033703 ^ seedStr.length;
    for (let i = 0; i < seedStr.length; i++) {
        h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
        h = h << 13 | h >>> 19;
    }
    return function() {
        h = Math.imul(h ^ (h >>> 16), 2246822507);
        h = Math.imul(h ^ (h >>> 13), 3266489909);
        return (h >>> 0) / 4294967296;
    };
}

function capitalizeOption(str) {
    if (!str || typeof str !== 'string') return str;
    const trimmed = str.trim();
    if (!trimmed) return trimmed;
    const match = trimmed.match(/^([^a-zA-ZÀ-ÿ]*)([a-zA-ZÀ-ÿ])(.*)$/);
    if (match) {
        return match[1] + match[2].toUpperCase() + match[3];
    }
    return trimmed;
}

/**
 * Given a list of fact items (each having en & fr questions and answers),
 * formats them into standard Tregz quiz question format.
 */
function buildQuestions(items) {
    if (items.length !== 100) {
        throw new Error(`Expected exactly 100 items, got ${items.length}`);
    }

    const questions = [];
    const stringsFr = [];

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const inquiryEn = item.inquiryEn.trim();
        const inquiryFr = item.inquiryFr.trim();

        // Validate 4 choices
        if (!item.optionsEn || item.optionsEn.length !== 4) {
            throw new Error(`Item ${i + 1} has ${item.optionsEn?.length} EN options, expected 4`);
        }
        if (!item.optionsFr || item.optionsFr.length !== 4) {
            throw new Error(`Item ${i + 1} has ${item.optionsFr?.length} FR options, expected 4`);
        }

        // Ensure distinct options within the question, with capitalized initial characters
        const optionsEn = makeDistinctOptions(item.optionsEn.map(capitalizeOption));
        const optionsFr = makeDistinctOptions(item.optionsFr.map(capitalizeOption));

        questions.push({
            inquiry: inquiryEn,
            options: optionsEn,
            score: 0,
            total: 0
        });

        stringsFr.push({
            inquiry: inquiryFr,
            options: optionsFr
        });
    }

    return { questions, stringsFr };
}

function makeDistinctOptions(opts) {
    const res = [opts[0]]; // Correct answer must remain at index 0
    const seen = new Set([String(opts[0]).toLowerCase()]);

    for (let i = 1; i < opts.length; i++) {
        let opt = opts[i];
        let candidate = String(opt).trim();
        let suffix = 2;
        while (seen.has(candidate.toLowerCase())) {
            candidate = `${opt} (${suffix++})`;
        }
        seen.add(candidate.toLowerCase());
        res.push(candidate);
    }
    return res;
}

module.exports = {
    createRng,
    buildQuestions,
    makeDistinctOptions,
    capitalizeOption
};

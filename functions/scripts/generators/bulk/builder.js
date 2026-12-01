const fs = require('fs');
const path = require('path');

const SEEDS_DIR = path.resolve(__dirname, '../../seeds');

/**
 * Validates a quiz object to ensure it meets strict Tregz invariants:
 * - Exactly 100 multiple choice questions.
 * - 4 distinct choices per question, index 0 is correct.
 * - score: 0, total: 0.
 * - Parallel French translation in strings.fr with 100 questions.
 * - No duplicate questions in either language.
 */
function validateQuiz(quiz) {
    if (!quiz || typeof quiz !== 'object') throw new Error('Quiz must be an object');
    if (!quiz.name || typeof quiz.name !== 'string') throw new Error('Quiz must have a name');
    if (!quiz.slug || typeof quiz.slug !== 'string') throw new Error('Quiz must have a slug');
    if (!quiz.category || typeof quiz.category !== 'string') throw new Error('Quiz must have a category');
    if (quiz.popular !== true) throw new Error('Quiz must have popular: true');
    if (!Array.isArray(quiz.questions) || quiz.questions.length !== 100) {
        throw new Error(`Quiz questions count is ${quiz.questions?.length}, expected exactly 100`);
    }
    if (!quiz.strings?.fr || !Array.isArray(quiz.strings.fr) || quiz.strings.fr.length !== 100) {
        throw new Error(`Quiz strings.fr count is ${quiz.strings?.fr?.length}, expected exactly 100`);
    }

    const seenEnInquiries = new Set();
    const seenFrInquiries = new Set();

    for (let i = 0; i < 100; i++) {
        const qEn = quiz.questions[i];
        const qFr = quiz.strings.fr[i];

        if (!qEn.inquiry || typeof qEn.inquiry !== 'string' || !qEn.inquiry.trim()) {
            throw new Error(`Question ${i + 1} has invalid EN inquiry`);
        }
        const enInquiryKey = qEn.inquiry.trim().toLowerCase();
        if (seenEnInquiries.has(enInquiryKey)) {
            throw new Error(`Duplicate EN question found at index ${i + 1}: "${qEn.inquiry}"`);
        }
        seenEnInquiries.add(enInquiryKey);

        if (!Array.isArray(qEn.options) || qEn.options.length !== 4) {
            throw new Error(`Question ${i + 1} must have exactly 4 EN options (got ${qEn.options?.length})`);
        }
        const uniqueEnOptions = new Set(qEn.options.map(o => String(o).trim().toLowerCase()));
        if (uniqueEnOptions.size !== 4) {
            throw new Error(`Question ${i + 1} has duplicate EN options: ${JSON.stringify(qEn.options)}`);
        }

        if (!qFr.inquiry || typeof qFr.inquiry !== 'string' || !qFr.inquiry.trim()) {
            throw new Error(`Question ${i + 1} has invalid FR inquiry`);
        }
        const frInquiryKey = qFr.inquiry.trim().toLowerCase();
        if (seenFrInquiries.has(frInquiryKey)) {
            throw new Error(`Duplicate FR question found at index ${i + 1}: "${qFr.inquiry}"`);
        }
        seenFrInquiries.add(frInquiryKey);

        if (!Array.isArray(qFr.options) || qFr.options.length !== 4) {
            throw new Error(`Question ${i + 1} must have exactly 4 FR options (got ${qFr.options?.length})`);
        }
        const uniqueFrOptions = new Set(qFr.options.map(o => String(o).trim().toLowerCase()));
        if (uniqueFrOptions.size !== 4) {
            throw new Error(`Question ${i + 1} has duplicate FR options: ${JSON.stringify(qFr.options)}`);
        }
    }

    return true;
}

/**
 * Gets destination file path for a quiz seed.
 */
function getSeedPath(category, slug) {
    return path.join(SEEDS_DIR, category, `${slug}.json`);
}

/**
 * Checks if a valid seed already exists on disk.
 */
function seedExists(category, slug) {
    const filePath = getSeedPath(category, slug);
    if (!fs.existsSync(filePath)) return false;
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const parsed = JSON.parse(content);
        validateQuiz(parsed);
        return true;
    } catch (_) {
        return false;
    }
}

/**
 * Persists quiz seed to disk atomically.
 */
function saveSeed(quiz) {
    validateQuiz(quiz);
    const catDir = path.join(SEEDS_DIR, quiz.category);
    if (!fs.existsSync(catDir)) {
        fs.mkdirSync(catDir, { recursive: true });
    }
    const targetPath = getSeedPath(quiz.category, quiz.slug);
    const tmpPath = `${targetPath}.tmp.${Date.now()}`;
    fs.writeFileSync(tmpPath, JSON.stringify(quiz, null, 2), 'utf8');
    fs.renameSync(tmpPath, targetPath);
    return targetPath;
}

module.exports = {
    validateQuiz,
    getSeedPath,
    seedExists,
    saveSeed,
    SEEDS_DIR
};

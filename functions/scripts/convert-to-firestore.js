const fs = require('fs');

function toFirestoreValue(val) {
    if (val === null || val === undefined) return { nullValue: "NULL_VALUE" };
    if (typeof val === 'boolean') return { booleanValue: val };
    if (typeof val === 'number') {
        if (Number.isInteger(val)) return { integerValue: String(val) };
        return { doubleValue: val };
    }
    if (typeof val === 'string') return { stringValue: val };
    if (Array.isArray(val)) {
        return { arrayValue: { values: val.map(toFirestoreValue) } };
    }
    if (typeof val === 'object') {
        const fields = {};
        for (const [k, v] of Object.entries(val)) {
            fields[k] = toFirestoreValue(v);
        }
        return { mapValue: { fields } };
    }
    return { stringValue: String(val) };
}

/**
 * Firestore fields for a quiz document, with the questionCount the list pages and sitemap
 * read instead of the questions (functions/index.js loadCatalog).
 */
function toQuizFields(quiz) {
    const data = Array.isArray(quiz.questions) ? { ...quiz, questionCount: quiz.questions.length } : quiz;
    const fields = {};
    for (const [k, v] of Object.entries(data)) {
        fields[k] = toFirestoreValue(v);
    }
    return fields;
}

function convertFile(filePath) {
    return { fields: toQuizFields(JSON.parse(fs.readFileSync(filePath, 'utf8'))) };
}

if (require.main === module && process.argv[2]) {
    const converted = convertFile(process.argv[2]);
    console.log(JSON.stringify(converted));
}

module.exports = { toFirestoreValue, toQuizFields, convertFile };

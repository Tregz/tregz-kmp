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

function convertFile(filePath) {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const fields = {};
    for (const [k, v] of Object.entries(data)) {
        fields[k] = toFirestoreValue(v);
    }
    return { fields };
}

if (require.main === module && process.argv[2]) {
    const converted = convertFile(process.argv[2]);
    console.log(JSON.stringify(converted));
}

module.exports = { toFirestoreValue, convertFile };

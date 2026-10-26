const fs = require('fs');
const path = require('path');

const { CATEGORIES, GEOGRAPHY_TOPICS } = require('./topics.js');
const { SCIENCE_TOPICS, HISTORY_TOPICS } = require('./build-history.js');
const { MUSIC_TOPICS } = require('./build-music.js');
const { CINEMA_TOPICS } = require('./build-cinema.js');
const { LITERATURE_TOPICS } = require('./build-literature.js');
const { POP_CULTURE_TOPICS } = require('./build-pop-culture.js');

const ALL_TOPICS_BY_CATEGORY = {
    [CATEGORIES.GEOGRAPHY]: GEOGRAPHY_TOPICS,
    [CATEGORIES.SCIENCE]: SCIENCE_TOPICS,
    [CATEGORIES.HISTORY]: HISTORY_TOPICS,
    [CATEGORIES.MUSIC]: MUSIC_TOPICS,
    [CATEGORIES.CINEMA]: CINEMA_TOPICS,
    [CATEGORIES.LITERATURE]: LITERATURE_TOPICS,
    [CATEGORIES.POP_CULTURE]: POP_CULTURE_TOPICS,
};

// Validate counts and uniqueness
const allSlugs = new Set();
const allNames = new Set();
let totalCount = 0;

for (const [cat, topics] of Object.entries(ALL_TOPICS_BY_CATEGORY)) {
    if (topics.length !== 100) {
        throw new Error(`Category ${cat} has ${topics.length} topics (expected 100)`);
    }
    const catSlugs = new Set();
    for (const t of topics) {
        if (catSlugs.has(t.slug)) {
            throw new Error(`Duplicate slug in category ${cat}: ${t.slug}`);
        }
        catSlugs.add(t.slug);

        if (allSlugs.has(t.slug)) {
            throw new Error(`Global duplicate slug: ${t.slug}`);
        }
        allSlugs.add(t.slug);

        if (allNames.has(t.name.toLowerCase())) {
            throw new Error(`Global duplicate topic name: ${t.name}`);
        }
        allNames.add(t.name.toLowerCase());
        totalCount++;
    }
}

console.log(`Successfully validated ${totalCount} topics across all 7 categories (100 each).`);

module.exports = {
    CATEGORIES,
    ALL_TOPICS_BY_CATEGORY,
    totalCount
};

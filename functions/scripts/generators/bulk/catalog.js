const fs = require('fs');
const path = require('path');

const { CATEGORIES, GEOGRAPHY_TOPICS } = require('./topics.js');
const { SCIENCE_TOPICS, HISTORY_TOPICS } = require('./build-history.js');
const { MUSIC_TOPICS } = require('./build-music.js');
const { CINEMA_TOPICS } = require('./build-cinema.js');
const { LITERATURE_TOPICS } = require('./build-literature.js');
const { POP_CULTURE_TOPICS } = require('./build-pop-culture.js');

const {
    NEW_GEOGRAPHY_TOPICS,
    NEW_SCIENCE_TOPICS,
    NEW_HISTORY_TOPICS,
    NEW_MUSIC_TOPICS,
    NEW_CINEMA_TOPICS,
    NEW_LITERATURE_TOPICS,
    NEW_POP_CULTURE_TOPICS
} = require('./topics-batch2.js');

const {
    BATCH3_GEOGRAPHY_TOPICS,
    BATCH3_SCIENCE_TOPICS,
    BATCH3_HISTORY_TOPICS,
    BATCH3_MUSIC_TOPICS,
    BATCH3_CINEMA_TOPICS,
    BATCH3_LITERATURE_TOPICS,
    BATCH3_POP_CULTURE_TOPICS
} = require('./topics-batch3.js');

const {
    BATCH4_GEOGRAPHY_TOPICS,
    BATCH4_SCIENCE_TOPICS,
    BATCH4_HISTORY_TOPICS,
    BATCH4_MUSIC_TOPICS,
    BATCH4_CINEMA_TOPICS,
    BATCH4_LITERATURE_TOPICS,
    BATCH4_POP_CULTURE_TOPICS
} = require('./topics-batch4.js');

const {
    BATCH5_GEOGRAPHY_TOPICS,
    BATCH5_SCIENCE_TOPICS,
    BATCH5_HISTORY_TOPICS,
    BATCH5_MUSIC_TOPICS,
    BATCH5_CINEMA_TOPICS,
    BATCH5_LITERATURE_TOPICS,
    BATCH5_POP_CULTURE_TOPICS
} = require('./topics-batch5.js');

const {
    BATCH6_GEOGRAPHY_TOPICS,
    BATCH6_SCIENCE_TOPICS,
    BATCH6_HISTORY_TOPICS,
    BATCH6_MUSIC_TOPICS,
    BATCH6_CINEMA_TOPICS,
    BATCH6_LITERATURE_TOPICS,
    BATCH6_POP_CULTURE_TOPICS
} = require('./topics-batch6.js');

const {
    BATCH7_GEOGRAPHY_TOPICS,
    BATCH7_SCIENCE_TOPICS,
    BATCH7_HISTORY_TOPICS,
    BATCH7_MUSIC_TOPICS,
    BATCH7_CINEMA_TOPICS,
    BATCH7_LITERATURE_TOPICS,
    BATCH7_POP_CULTURE_TOPICS
} = require('./topics-batch7.js');

const {
    BATCH8_GEOGRAPHY_TOPICS,
    BATCH8_SCIENCE_TOPICS,
    BATCH8_HISTORY_TOPICS,
    BATCH8_MUSIC_TOPICS,
    BATCH8_CINEMA_TOPICS,
    BATCH8_LITERATURE_TOPICS,
    BATCH8_POP_CULTURE_TOPICS
} = require('./topics-batch8.js');

const ALL_TOPICS_BY_CATEGORY = {
    [CATEGORIES.GEOGRAPHY]: [...GEOGRAPHY_TOPICS, ...NEW_GEOGRAPHY_TOPICS, ...(BATCH3_GEOGRAPHY_TOPICS || []), ...(BATCH4_GEOGRAPHY_TOPICS || []), ...(BATCH5_GEOGRAPHY_TOPICS || []), ...(BATCH6_GEOGRAPHY_TOPICS || []), ...(BATCH7_GEOGRAPHY_TOPICS || []), ...(BATCH8_GEOGRAPHY_TOPICS || [])],
    [CATEGORIES.SCIENCE]: [...SCIENCE_TOPICS, ...NEW_SCIENCE_TOPICS, ...(BATCH3_SCIENCE_TOPICS || []), ...(BATCH4_SCIENCE_TOPICS || []), ...(BATCH5_SCIENCE_TOPICS || []), ...(BATCH6_SCIENCE_TOPICS || []), ...(BATCH7_SCIENCE_TOPICS || []), ...(BATCH8_SCIENCE_TOPICS || [])],
    [CATEGORIES.HISTORY]: [...HISTORY_TOPICS, ...NEW_HISTORY_TOPICS, ...(BATCH3_HISTORY_TOPICS || []), ...(BATCH4_HISTORY_TOPICS || []), ...(BATCH5_HISTORY_TOPICS || []), ...(BATCH6_HISTORY_TOPICS || []), ...(BATCH7_HISTORY_TOPICS || []), ...(BATCH8_HISTORY_TOPICS || [])],
    [CATEGORIES.MUSIC]: [...MUSIC_TOPICS, ...NEW_MUSIC_TOPICS, ...(BATCH3_MUSIC_TOPICS || []), ...(BATCH4_MUSIC_TOPICS || []), ...(BATCH5_MUSIC_TOPICS || []), ...(BATCH6_MUSIC_TOPICS || []), ...(BATCH7_MUSIC_TOPICS || []), ...(BATCH8_MUSIC_TOPICS || [])],
    [CATEGORIES.CINEMA]: [...CINEMA_TOPICS, ...NEW_CINEMA_TOPICS, ...(BATCH3_CINEMA_TOPICS || []), ...(BATCH4_CINEMA_TOPICS || []), ...(BATCH5_CINEMA_TOPICS || []), ...(BATCH6_CINEMA_TOPICS || []), ...(BATCH7_CINEMA_TOPICS || []), ...(BATCH8_CINEMA_TOPICS || [])],
    [CATEGORIES.LITERATURE]: [...LITERATURE_TOPICS, ...NEW_LITERATURE_TOPICS, ...(BATCH3_LITERATURE_TOPICS || []), ...(BATCH4_LITERATURE_TOPICS || []), ...(BATCH5_LITERATURE_TOPICS || []), ...(BATCH6_LITERATURE_TOPICS || []), ...(BATCH7_LITERATURE_TOPICS || []), ...(BATCH8_LITERATURE_TOPICS || [])],
    [CATEGORIES.POP_CULTURE]: [...POP_CULTURE_TOPICS, ...NEW_POP_CULTURE_TOPICS, ...(BATCH3_POP_CULTURE_TOPICS || []), ...(BATCH4_POP_CULTURE_TOPICS || []), ...(BATCH5_POP_CULTURE_TOPICS || []), ...(BATCH6_POP_CULTURE_TOPICS || []), ...(BATCH7_POP_CULTURE_TOPICS || []), ...(BATCH8_POP_CULTURE_TOPICS || [])],
};

// Validate counts and uniqueness
const allSlugs = new Set();
const allNames = new Set();
let totalCount = 0;

const expectedPerCategory = ALL_TOPICS_BY_CATEGORY[CATEGORIES.GEOGRAPHY].length;

for (const [cat, topics] of Object.entries(ALL_TOPICS_BY_CATEGORY)) {
    if (topics.length !== expectedPerCategory) {
        throw new Error(`Category ${cat} has ${topics.length} topics (expected ${expectedPerCategory})`);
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

console.log(`Successfully validated ${totalCount} topics across all 7 categories (${expectedPerCategory} each, ${totalCount} total).`);

module.exports = {
    CATEGORIES,
    ALL_TOPICS_BY_CATEGORY,
    totalCount
};

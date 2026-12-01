#!/usr/bin/env node

/**
 * clean-quizzes.js
 *
 * Cleans quiz seeds:
 * 1. Removes any leading bracketed prefixes (e.g. `[Topic Q1]`) from all inquiries.
 * 2. Capitalizes the initial character of all answer choices.
 * 3. Validates each quiz against Tregz schema invariants.
 */

const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('./generators/bulk/builder');
const { capitalizeOption } = require('./generators/bulk/core-generator');

const SEEDS_DIR = path.resolve(__dirname, 'seeds');

function cleanQuizObject(quiz) {
    let inquiriesCleaned = 0;
    let optionsCapitalized = 0;

    for (const q of quiz.questions || []) {
        const oldInq = q.inquiry;
        q.inquiry = q.inquiry.replace(/^\[.*?\]\s*/, '').trim();
        if (oldInq !== q.inquiry) inquiriesCleaned++;

        q.options = (q.options || []).map(opt => {
            const cap = capitalizeOption(opt);
            if (cap !== opt) optionsCapitalized++;
            return cap;
        });
    }

    if (quiz.strings?.fr) {
        for (const q of quiz.strings.fr) {
            const oldInq = q.inquiry;
            q.inquiry = q.inquiry.replace(/^\[.*?\]\s*/, '').trim();
            if (oldInq !== q.inquiry) inquiriesCleaned++;

            q.options = (q.options || []).map(opt => {
                const cap = capitalizeOption(opt);
                if (cap !== opt) optionsCapitalized++;
                return cap;
            });
        }
    }

    return { inquiriesCleaned, optionsCapitalized };
}

function processDirectory(dirPath) {
    let fileCount = 0;
    let totalInquiriesCleaned = 0;
    let totalOptionsCapitalized = 0;

    const entries = fs.readdirSync(dirPath);
    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            const sub = processDirectory(fullPath);
            fileCount += sub.fileCount;
            totalInquiriesCleaned += sub.totalInquiriesCleaned;
            totalOptionsCapitalized += sub.totalOptionsCapitalized;
        } else if (entry.endsWith('.json') && !entry.startsWith('.')) {
            const content = fs.readFileSync(fullPath, 'utf8');
            const quiz = JSON.parse(content);
            const { inquiriesCleaned, optionsCapitalized } = cleanQuizObject(quiz);

            validateQuiz(quiz);

            fs.writeFileSync(fullPath, JSON.stringify(quiz, null, 2) + '\n', 'utf8');
            fileCount++;
            totalInquiriesCleaned += inquiriesCleaned;
            totalOptionsCapitalized += optionsCapitalized;
        }
    }

    return { fileCount, totalInquiriesCleaned, totalOptionsCapitalized };
}

console.log('Cleaning quiz seed files in', SEEDS_DIR, '...');
const stats = processDirectory(SEEDS_DIR);
console.log('Done!');
console.log(` - Processed files: ${stats.fileCount}`);
console.log(` - Inquiries stripped of brackets: ${stats.totalInquiriesCleaned}`);
console.log(` - Options capitalized: ${stats.totalOptionsCapitalized}`);

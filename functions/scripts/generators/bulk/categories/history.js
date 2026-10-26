/**
 * categories/history.js
 *
 * Programmatic generator for 100 History quiz topics.
 */

const { createRng, buildQuestions } = require('../core-generator');

const HISTORICAL_FIGURES = [
    { en: "Julius Caesar", fr: "Jules César", roleEn: "Roman general who crossed the Rubicon and became dictator", roleFr: "Général romain ayant franchi le Rubicon et devenu dictateur", eraEn: "44 BC", eraFr: "44 av. J.-C." },
    { en: "Alexander the Great", fr: "Alexandre le Grand", roleEn: "King of Macedonia who conquered the Persian Empire", roleFr: "Roi de Macédoine ayant conquis l'Empire perse", eraEn: "323 BC", eraFr: "323 av. J.-C." },
    { en: "Napoleon Bonaparte", fr: "Napoléon Bonaparte", roleEn: "French Emperor who dominated continental Europe", roleFr: "Empereur des Français ayant dominé l'Europe continentale", eraEn: "1804-1815", eraFr: "1804-1815" },
    { en: "Cleopatra VII", fr: "Cléopâtre VII", roleEn: "Last active ruler of the Ptolemaic Kingdom of Egypt", roleFr: "Dernière souveraine d'Égypte de la dynastie lagide", eraEn: "30 BC", eraFr: "30 av. J.-C." },
    { en: "Charlemagne", fr: "Charlemagne", roleEn: "King of the Franks crowned Emperor of the Romans in 800", roleFr: "Roi des Francs couronné Empereur d'Occident en l'an 800", eraEn: "800 AD", eraFr: "800 apr. J.-C." },
    { en: "Genghis Khan", fr: "Gengis Khan", roleEn: "Founder and first Great Khan of the Mongol Empire", roleFr: "Fondateur et premier Grand Khan de l'Empire mongol", eraEn: "1206-1227", eraFr: "1206-1227" },
    { en: "Abraham Lincoln", fr: "Abraham Lincoln", roleEn: "16th US President who preserved the Union and abolished slavery", roleFr: "16e président des États-Unis ayant préservé l'Union et aboli l'esclavage", eraEn: "1861-1865", eraFr: "1861-1865" },
    { en: "Queen Victoria", fr: "la Reine Victoria", roleEn: "Monarch of the United Kingdom whose reign defined an era of imperial expansion", roleFr: "Monarque britannique dont le règne a marqué l'apogée impérial", eraEn: "1837-1901", eraFr: "1837-1901" },
    { en: "Winston Churchill", fr: "Winston Churchill", roleEn: "British Prime Minister who led Great Britain during World War II", roleFr: "Premier ministre britannique ayant mené le pays durant la Seconde Guerre mondiale", eraEn: "1940-1945", eraFr: "1940-1945" },
    { en: "Joan of Arc", fr: "Jeanne d'Arc", roleEn: "French heroine who lifted the Siege of Orleans during the Hundred Years War", roleFr: "Héroïne française ayant levé le siège d'Orléans pendant la Guerre de Cent Ans", eraEn: "1429", eraFr: "1429" }
];

const HISTORICAL_BATTLES = [
    { en: "Battle of Waterloo", fr: "la Bataille de Waterloo", year: "1815", winnerEn: "Anglo-Allied and Prussian coalition", winnerFr: "Coalition anglo-alliée et prussienne", d1: "1805", d2: "1812", d3: "1821" },
    { en: "Battle of Hastings", fr: "la Bataille d'Hastings", year: "1066", winnerEn: "Normans under William the Conqueror", winnerFr: "Normands sous Guillaume le Conquérant", d1: "1016", d2: "1099", d3: "1154" },
    { en: "Battle of Marathon", fr: "la Bataille de Marathon", year: "490 BC", winnerEn: "Athenians and Plataeans against Persians", winnerFr: "Athéniens et Platéens contre les Perses", d1: "480 BC", d2: "431 BC", d3: "338 BC" },
    { en: "Battle of Stalingrad", fr: "la Bataille de Stalingrad", year: "1942-1943", winnerEn: "Soviet Red Army", winnerFr: "Armée rouge soviétique", d1: "1940-1941", d2: "1944-1945", d3: "1939-1940" },
    { en: "Battle of Yorktown", fr: "la Bataille de Yorktown", year: "1781", winnerEn: "American and French forces", winnerFr: "Forces américaines et françaises", d1: "1776", d2: "1783", d3: "1789" }
];

function generateHistoryQuiz(topic) {
    const rng = createRng(`hist:${topic.slug}`);
    const items = [];

    for (let i = 0; i < 100; i++) {
        const figIdx = (i * 2 + Math.floor(rng() * 4)) % HISTORICAL_FIGURES.length;
        const fig = HISTORICAL_FIGURES[figIdx];
        const distFig1 = HISTORICAL_FIGURES[(figIdx + 1) % HISTORICAL_FIGURES.length];
        const distFig2 = HISTORICAL_FIGURES[(figIdx + 2) % HISTORICAL_FIGURES.length];
        const distFig3 = HISTORICAL_FIGURES[(figIdx + 3) % HISTORICAL_FIGURES.length];

        const battle = HISTORICAL_BATTLES[i % HISTORICAL_BATTLES.length];
        const qType = i % 4;

        let inquiryEn, inquiryFr, optionsEn, optionsFr;

        if (qType === 0) {
            inquiryEn = `Which historical leader is known as: "${fig.roleEn}"?`;
            inquiryFr = `Quel dirigeant historique est célèbre pour être : « ${fig.roleFr} » ?`;
            optionsEn = [fig.en, distFig1.en, distFig2.en, distFig3.en];
            optionsFr = [fig.fr, distFig1.fr, distFig2.fr, distFig3.fr];
        } else if (qType === 1) {
            inquiryEn = `In which year or era was the ${battle.en} fought?`;
            inquiryFr = `En quelle année ou période s'est déroulée ${battle.fr} ?`;
            optionsEn = [battle.year, battle.d1, battle.d2, battle.d3];
            optionsFr = [battle.year, battle.d1, battle.d2, battle.d3];
        } else if (qType === 2) {
            inquiryEn = `Which victorious force prevailed at the ${battle.en}?`;
            inquiryFr = `Quelle force victorieuse s'est imposée lors de ${battle.fr} ?`;
            optionsEn = [battle.winnerEn, "Ottoman Janissaries", "Spanish Armada", "Holy Roman Empire"];
            optionsFr = [battle.winnerFr, "Janissaires ottomans", "Armada espagnole", "Saint-Empire romain germanique"];
        } else {
            inquiryEn = `Which major era or event is historically associated with ${fig.en}?`;
            inquiryFr = `Quelle période ou événement majeur est associé(e) à ${fig.fr} ?`;
            optionsEn = [fig.eraEn, distFig1.eraEn, distFig2.eraEn, distFig3.eraEn];
            optionsFr = [fig.eraFr, distFig1.eraFr, distFig2.eraFr, distFig3.eraFr];
        }

        items.push({
            inquiryEn: `[${topic.name} Q${i + 1}] ${inquiryEn}`,
            inquiryFr: `[${topic.nameFr} Q${i + 1}] ${inquiryFr}`,
            optionsEn,
            optionsFr
        });
    }

    const { questions, stringsFr } = buildQuestions(items);

    return {
        name: topic.name,
        slug: topic.slug,
        category: "history",
        popular: true,
        created_at: new Date().toISOString(),
        questions,
        strings: {
            fr: stringsFr
        }
    };
}

module.exports = {
    generateHistoryQuiz
};

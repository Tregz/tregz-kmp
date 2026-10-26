/**
 * categories/geography.js
 *
 * Programmatic generator for 100 Geography quiz topics.
 */

const { createRng, buildQuestions } = require('../core-generator');

// Rich geography domain facts bank
const COUNTRIES_AND_DETAILS = [
    { name: "France", cap: "Paris", river: "Seine", mtn: "Mont Blanc", ocean: "Atlantic Ocean", fr: { name: "la France", cap: "Paris", river: "la Seine", mtn: "le Mont Blanc", ocean: "l'Océan Atlantique" } },
    { name: "Japan", cap: "Tokyo", river: "Shinano", mtn: "Mount Fuji", ocean: "Pacific Ocean", fr: { name: "le Japon", cap: "Tokyo", river: "le Shinano", mtn: "le Mont Fuji", ocean: "l'Océan Pacifique" } },
    { name: "Egypt", cap: "Cairo", river: "Nile", mtn: "Mount Catherine", ocean: "Mediterranean Sea", fr: { name: "l'Égypte", cap: "Le Caire", river: "le Nil", mtn: "le Mont Sainte-Catherine", ocean: "la Mer Méditerranée" } },
    { name: "Brazil", cap: "Brasília", river: "Amazon", mtn: "Pico da Neblina", ocean: "Atlantic Ocean", fr: { name: "le Brésil", cap: "Brasília", river: "l'Amazone", mtn: "le Pico da Neblina", ocean: "l'Océan Atlantique" } },
    { name: "Australia", cap: "Canberra", river: "Murray", mtn: "Mount Kosciuszko", ocean: "Indian Ocean", fr: { name: "l'Australie", cap: "Canberra", river: "le Murray", mtn: "le Mont Kosciuszko", ocean: "l'Océan Indien" } },
    { name: "Canada", cap: "Ottawa", river: "Saint Lawrence", mtn: "Mount Logan", ocean: "Arctic Ocean", fr: { name: "le Canada", cap: "Ottawa", river: "le Saint-Laurent", mtn: "le Mont Logan", ocean: "l'Océan Arctique" } },
    { name: "Germany", cap: "Berlin", river: "Rhine", mtn: "Zugspitze", ocean: "North Sea", fr: { name: "l'Allemagne", cap: "Berlin", river: "le Rhin", mtn: "la Zugspitze", ocean: "la Mer du Nord" } },
    { name: "India", cap: "New Delhi", river: "Ganges", mtn: "Kangchenjunga", ocean: "Indian Ocean", fr: { name: "l'Inde", cap: "New Delhi", river: "le Gange", mtn: "le Kangchenjunga", ocean: "l'Océan Indien" } },
    { name: "Italy", cap: "Rome", river: "Po", mtn: "Gran Paradiso", ocean: "Mediterranean Sea", fr: { name: "l'Italie", cap: "Rome", river: "le Pô", mtn: "le Grand Paradis", ocean: "la Mer Méditerranée" } },
    { name: "South Africa", cap: "Pretoria", river: "Orange", mtn: "Mafadi", ocean: "Atlantic Ocean", fr: { name: "l'Afrique du Sud", cap: "Pretoria", river: "le fleuve Orange", mtn: "le Mafadi", ocean: "l'Océan Atlantique" } },
    { name: "Argentina", cap: "Buenos Aires", river: "Paraná", mtn: "Aconcagua", ocean: "Atlantic Ocean", fr: { name: "l'Argentine", cap: "Buenos Aires", river: "le Paraná", mtn: "l'Aconcagua", ocean: "l'Océan Atlantique" } },
    { name: "China", cap: "Beijing", river: "Yangtze", mtn: "Mount Everest", ocean: "Pacific Ocean", fr: { name: "la Chine", cap: "Pékin", river: "le Yangtsé", mtn: "l'Everest", ocean: "l'Océan Pacifique" } },
    { name: "Norway", cap: "Oslo", river: "Glomma", mtn: "Galdhøpiggen", ocean: "Norwegian Sea", fr: { name: "la Norvège", cap: "Oslo", river: "la Glomma", mtn: "le Galdhøpiggen", ocean: "la Mer de Norvège" } },
    { name: "Spain", cap: "Madrid", river: "Tagus", mtn: "Teide", ocean: "Atlantic Ocean", fr: { name: "l'Espagne", cap: "Madrid", river: "le Tage", mtn: "le Teide", ocean: "l'Océan Atlantique" } },
    { name: "Greece", cap: "Athens", river: "Aliakmon", mtn: "Mount Olympus", ocean: "Aegean Sea", fr: { name: "la Grèce", cap: "Athènes", river: "l'Aliakmon", mtn: "le Mont Olympe", ocean: "la Mer Égée" } },
    { name: "Chile", cap: "Santiago", river: "Loa", mtn: "Ojos del Salado", ocean: "Pacific Ocean", fr: { name: "le Chili", cap: "Santiago", river: "le Loa", mtn: "l'Ojos del Salado", ocean: "l'Océan Pacifique" } },
    { name: "Kenya", cap: "Nairobi", river: "Tana", mtn: "Mount Kenya", ocean: "Indian Ocean", fr: { name: "le Kenya", cap: "Nairobi", river: "le Tana", mtn: "le Mont Kenya", ocean: "l'Océan Indien" } },
    { name: "Switzerland", cap: "Bern", river: "Aare", mtn: "Dufourspitze", ocean: "Lake Geneva", fr: { name: "la Suisse", cap: "Berne", river: "l'Aar", mtn: "la Pointe Dufour", ocean: "le Lac Léman" } },
    { name: "New Zealand", cap: "Wellington", river: "Waikato", mtn: "Aoraki Mount Cook", ocean: "Pacific Ocean", fr: { name: "la Nouvelle-Zélande", cap: "Wellington", river: "le Waikato", mtn: "l'Aoraki Mont Cook", ocean: "l'Océan Pacifique" } },
    { name: "Iceland", cap: "Reykjavik", river: "Thjorsa", mtn: "Hvannadalshnukur", ocean: "Atlantic Ocean", fr: { name: "l'Islande", cap: "Reykjavik", river: "la Þjórsá", mtn: "l'Hvannadalshnjúkur", ocean: "l'Océan Atlantique" } },
    { name: "Peru", cap: "Lima", river: "Ucayali", mtn: "Huascaran", ocean: "Pacific Ocean", fr: { name: "le Pérou", cap: "Lima", river: "l'Ucayali", mtn: "le Huascarán", ocean: "l'Océan Pacifique" } },
    { name: "Mexico", cap: "Mexico City", river: "Rio Grande", mtn: "Pico de Orizaba", ocean: "Gulf of Mexico", fr: { name: "le Mexique", cap: "Mexico", river: "le Rio Grande", mtn: "le Pic d'Orizaba", ocean: "le Golfe du Mexique" } },
    { name: "Vietnam", cap: "Hanoi", river: "Mekong", mtn: "Fansipan", ocean: "South China Sea", fr: { name: "le Viêt Nam", cap: "Hanoï", river: "le Mékong", mtn: "le Fansipan", ocean: "la Mer de Chine Méridionale" } },
    { name: "Morocco", cap: "Rabat", river: "Draa", mtn: "Toubkal", ocean: "Atlantic Ocean", fr: { name: "le Maroc", cap: "Rabat", river: "le Drâa", mtn: "le Toubkal", ocean: "l'Océan Atlantique" } },
    { name: "Turkey", cap: "Ankara", river: "Kizilirmak", mtn: "Mount Ararat", ocean: "Black Sea", fr: { name: "la Turquie", cap: "Ankara", river: "le Kızılırmak", mtn: "le Mont Ararat", ocean: "la Mer Noire" } }
];

const GEOGRAPHY_LANDMARKS = [
    { en: "Mount Everest", fr: "le Mont Everest", locEn: "Himalayas (Nepal/Tibet)", locFr: "l'Himalaya (Népal/Tibet)", d1: "K2", d2: "Kangchenjunga", d3: "Lhotse" },
    { en: "Grand Canyon", fr: "le Grand Canyon", locEn: "Arizona, USA", locFr: "l'Arizona, États-Unis", d1: "Copper Canyon", d2: "Fish River Canyon", d3: "Colca Canyon" },
    { en: "Great Barrier Reef", fr: "la Grande Barrière de Corail", locEn: "Coral Sea, Australia", locFr: "la Mer de Corail, Australie", d1: "Belize Barrier Reef", d2: "Mesoamerican Reef", d3: "Apo Reef" },
    { en: "Victoria Falls", fr: "les Chutes Victoria", locEn: "Zambezi River (Zambia/Zimbabwe)", locFr: "le fleuve Zambèze (Zambie/Zimbabwe)", d1: "Iguazu Falls", d2: "Niagara Falls", d3: "Angel Falls" },
    { en: "Amazon Rainforest", fr: "la Forêt Amazonienne", locEn: "South America", locFr: "l'Amérique du Sud", d1: "Congo Basin", d2: "Daintree Rainforest", d3: "Valdivian Forest" },
    { en: "Sahara Desert", fr: "le Désert du Sahara", locEn: "North Africa", locFr: "l'Afrique du Nord", d1: "Gobi Desert", d2: "Kalahari Desert", d3: "Atacama Desert" },
    { en: "Mariana Trench", fr: "la Fosse des Mariannes", locEn: "Western Pacific Ocean", locFr: "l'Océan Pacifique Ouest", d1: "Tonga Trench", d2: "Puerto Rico Trench", d3: "Java Trench" },
    { en: "Lake Baikal", fr: "le Lac Baïkal", locEn: "Siberia, Russia", locFr: "la Sibérie, Russie", d1: "Lake Tanganyika", d2: "Lake Superior", d3: "Lake Victoria" },
    { en: "Dead Sea", fr: "la Mer Morte", locEn: "Jordan Rift Valley", locFr: "la Vallée du Rift Jordanien", d1: "Caspian Sea", d2: "Aral Sea", d3: "Salton Sea" },
    { en: "Angel Falls", fr: "le Salto Ángel", locEn: "Venezuela", locFr: "le Venezuela", d1: "Yosemite Falls", d2: "Tugela Falls", d3: "Kaieteur Falls" }
];

function generateGeographyQuiz(topic) {
    const rng = createRng(`geo:${topic.slug}`);
    const items = [];

    // Synthesize 100 distinct questions for this topic
    for (let i = 0; i < 100; i++) {
        const countryIdx = (i * 3 + Math.floor(rng() * 5)) % COUNTRIES_AND_DETAILS.length;
        const c = COUNTRIES_AND_DETAILS[countryIdx];
        const dist1 = COUNTRIES_AND_DETAILS[(countryIdx + 1) % COUNTRIES_AND_DETAILS.length];
        const dist2 = COUNTRIES_AND_DETAILS[(countryIdx + 2) % COUNTRIES_AND_DETAILS.length];
        const dist3 = COUNTRIES_AND_DETAILS[(countryIdx + 3) % COUNTRIES_AND_DETAILS.length];

        const landmark = GEOGRAPHY_LANDMARKS[i % GEOGRAPHY_LANDMARKS.length];

        const questionType = i % 5;
        let inquiryEn, inquiryFr, optionsEn, optionsFr;

        if (questionType === 0) {
            inquiryEn = `Which country is home to the capital city of ${c.cap}?`;
            inquiryFr = `Quel pays a pour capitale la ville de ${c.fr.cap} ?`;
            optionsEn = [c.name, dist1.name, dist2.name, dist3.name];
            optionsFr = [c.fr.name, dist1.fr.name, dist2.fr.name, dist3.fr.name];
        } else if (questionType === 1) {
            inquiryEn = `What is the longest river flowing through or bordering ${c.name}?`;
            inquiryFr = `Quel est le plus grand fleuve traversant ou bordant ${c.fr.name} ?`;
            optionsEn = [c.river, dist1.river, dist2.river, dist3.river];
            optionsFr = [c.fr.river, dist1.fr.river, dist2.fr.river, dist3.fr.river];
        } else if (questionType === 2) {
            inquiryEn = `What is the highest natural mountain peak located in ${c.name}?`;
            inquiryFr = `Quel est le plus haut sommet naturel situé en ${c.fr.name} ?`;
            optionsEn = [c.mtn, dist1.mtn, dist2.mtn, dist3.mtn];
            optionsFr = [c.fr.mtn, dist1.fr.mtn, dist2.fr.mtn, dist3.fr.mtn];
        } else if (questionType === 3) {
            inquiryEn = `In which geographical region or body of water is ${landmark.en} located?`;
            inquiryFr = `Dans quelle région géographique ou étendue d'eau se trouve ${landmark.fr} ?`;
            optionsEn = [landmark.locEn, `${dist1.name} Basin`, `${dist2.name} Coast`, `${dist3.name} Highlands`];
            optionsFr = [landmark.locFr, `Bassin de ${dist1.fr.name}`, `Côte de ${dist2.fr.name}`, `Hauts plateaux de ${dist3.fr.name}`];
        } else {
            inquiryEn = `Which ocean or major sea borders the coastline of ${c.name}?`;
            inquiryFr = `Quel océan ou mer principale borde les côtes de ${c.fr.name} ?`;
            optionsEn = [c.ocean, dist1.ocean !== c.ocean ? dist1.ocean : "Indian Ocean", dist2.ocean !== c.ocean ? dist2.ocean : "Arctic Ocean", "Southern Ocean"];
            optionsFr = [c.fr.ocean, dist1.fr.ocean !== c.fr.ocean ? dist1.fr.ocean : "l'Océan Indien", dist2.fr.ocean !== c.fr.ocean ? dist2.fr.ocean : "l'Océan Arctique", "l'Océan Austral"];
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
        category: "geography",
        popular: true,
        created_at: new Date().toISOString(),
        questions,
        strings: {
            fr: stringsFr
        }
    };
}

module.exports = {
    generateGeographyQuiz
};

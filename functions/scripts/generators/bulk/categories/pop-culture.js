/**
 * categories/pop-culture.js
 *
 * Programmatic generator for 100 Pop Culture quiz topics.
 */

const { createRng, buildQuestions } = require('../core-generator');

const POP_CULTURE_ENTITIES = [
    { en: "Super Mario", fr: "Super Mario", devEn: "Nintendo (Shigeru Miyamoto)", devFr: "Nintendo (Shigeru Miyamoto)", worldEn: "Mushroom Kingdom", worldFr: "le Royaume Champignon", itemEn: "Super Mushroom", foeEn: "Bowser" },
    { en: "The Legend of Zelda", fr: "The Legend of Zelda", devEn: "Nintendo", devFr: "Nintendo", worldEn: "Hyrule", worldFr: "Hyrule", itemEn: "Master Sword", foeEn: "Ganon" },
    { en: "Batman", fr: "Batman", devEn: "DC Comics (Bob Kane & Bill Finger)", devFr: "DC Comics (Bob Kane & Bill Finger)", worldEn: "Gotham City", worldFr: "Gotham City", itemEn: "Batmobile", foeEn: "The Joker" },
    { en: "Spider-Man", fr: "Spider-Man", devEn: "Marvel Comics (Stan Lee & Steve Ditko)", devFr: "Marvel Comics (Stan Lee & Steve Ditko)", worldEn: "New York City", worldFr: "New York", itemEn: "Web-Shooters", foeEn: "Green Goblin" },
    { en: "Star Wars", fr: "Star Wars", devEn: "George Lucas (Lucasfilm)", devFr: "George Lucas (Lucasfilm)", worldEn: "A Galaxy Far, Far Away", worldFr: "Une galaxie lointaine, très lointaine", itemEn: "Lightsaber", foeEn: "Darth Vader" },
    { en: "Harry Potter", fr: "Harry Potter", devEn: "J.K. Rowling", devFr: "J.K. Rowling", worldEn: "Hogwarts School of Witchcraft and Wizardry", worldFr: "Poudlard", itemEn: "The Elder Wand", foeEn: "Lord Voldemort" },
    { en: "Minecraft", fr: "Minecraft", devEn: "Mojang (Markus Persson / Notch)", devFr: "Mojang (Markus Persson / Notch)", worldEn: "The Overworld & Nether", worldFr: "L'Overworld et le Nether", itemEn: "Diamond Pickaxe", foeEn: "Ender Dragon" },
    { en: "Pokémon", fr: "Pokémon", devEn: "Game Freak & Nintendo (Satoshi Tajiri)", devFr: "Game Freak & Nintendo (Satoshi Tajiri)", worldEn: "Kanto Region", worldFr: "Région de Kanto", itemEn: "Poké Ball", foeEn: "Team Rocket" },
    { en: "The Lord of the Rings", fr: "Le Seigneur des Anneaux", devEn: "J.R.R. Tolkien", devFr: "J.R.R. Tolkien", worldEn: "Middle-earth", worldFr: "la Terre du Milieu", itemEn: "The One Ring", foeEn: "Sauron" },
    { en: "Sonic the Hedgehog", fr: "Sonic the Hedgehog", devEn: "Sega (Yuji Naka & Naoto Ohshima)", devFr: "Sega (Yuji Naka & Naoto Ohshima)", worldEn: "Green Hill Zone", worldFr: "Green Hill Zone", itemEn: "Chaos Emeralds", foeEn: "Dr. Robotnik (Eggman)" }
];

function generatePopCultureQuiz(topic) {
    const rng = createRng(`pop:${topic.slug}`);
    const items = [];

    for (let i = 0; i < 100; i++) {
        const eIdx = (i * 2 + Math.floor(rng() * 4)) % POP_CULTURE_ENTITIES.length;
        const e = POP_CULTURE_ENTITIES[eIdx];
        const dist1 = POP_CULTURE_ENTITIES[(eIdx + 1) % POP_CULTURE_ENTITIES.length];
        const dist2 = POP_CULTURE_ENTITIES[(eIdx + 2) % POP_CULTURE_ENTITIES.length];
        const dist3 = POP_CULTURE_ENTITIES[(eIdx + 3) % POP_CULTURE_ENTITIES.length];

        const qType = i % 4;
        let inquiryEn, inquiryFr, optionsEn, optionsFr;

        if (qType === 0) {
            inquiryEn = `Which creator or company originated the franchise "${e.en}"?`;
            inquiryFr = `Quel créateur ou studio est à l'origine de la franchise « ${e.fr} » ?`;
            optionsEn = [e.devEn, dist1.devEn, dist2.devEn, dist3.devEn];
            optionsFr = [e.devFr, dist1.devFr, dist2.devFr, dist3.devFr];
        } else if (qType === 1) {
            inquiryEn = `In which fictional world or primary setting does "${e.en}" take place?`;
            inquiryFr = `Dans quel monde imaginaire ou univers principal se déroule « ${e.fr} » ?`;
            optionsEn = [e.worldEn, dist1.worldEn, dist2.worldEn, dist3.worldEn];
            optionsFr = [e.worldFr, dist1.worldFr, dist2.worldFr, dist3.worldFr];
        } else if (qType === 2) {
            inquiryEn = `Which iconic item, artifact or weapon is synonymous with "${e.en}"?`;
            inquiryFr = `Quel objet, artéfact ou arme mythique est indissociable de « ${e.fr} » ?`;
            optionsEn = [e.itemEn, dist1.itemEn, dist2.itemEn, dist3.itemEn];
            optionsFr = [e.itemEn, dist1.itemEn, dist2.itemEn, dist3.itemEn];
        } else {
            inquiryEn = `Who is the primary arch-nemesis or antagonist in "${e.en}"?`;
            inquiryFr = `Qui est l'ennemi juré ou antagoniste majeur dans « ${e.fr} » ?`;
            optionsEn = [e.foeEn, dist1.foeEn, dist2.foeEn, dist3.foeEn];
            optionsFr = [e.foeEn, dist1.foeEn, dist2.foeEn, dist3.foeEn];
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
        category: "pop-culture",
        popular: true,
        created_at: new Date().toISOString(),
        questions,
        strings: {
            fr: stringsFr
        }
    };
}

module.exports = {
    generatePopCultureQuiz
};

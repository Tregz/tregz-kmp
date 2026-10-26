/**
 * categories/science.js
 *
 * Programmatic generator for 100 Science quiz topics.
 */

const { createRng, buildQuestions } = require('../core-generator');

const SCIENCE_ELEMENTS = [
    { en: "Hydrogen", fr: "l'Hydrogène", sym: "H", num: 1, propEn: "Lightest and most abundant element", propFr: "Élément le plus léger et le plus abondant" },
    { en: "Helium", fr: "l'Hélium", sym: "He", num: 2, propEn: "Second lightest noble gas", propFr: "Gaz noble le plus léger" },
    { en: "Carbon", fr: "le Carbone", sym: "C", num: 6, propEn: "Basis of all known organic chemistry", propFr: "Base de toute la chimie organique connue" },
    { en: "Nitrogen", fr: "l'Azote", sym: "N", num: 7, propEn: "Makes up 78% of Earth's atmosphere", propFr: "Constitue 78% de l'atmosphère terrestre" },
    { en: "Oxygen", fr: "l'Oxygène", sym: "O", num: 8, propEn: "Essential for aerobic cellular respiration", propFr: "Indispensable à la respiration cellulaire aérobie" },
    { en: "Iron", fr: "le Fer", sym: "Fe", num: 26, propEn: "Central metal ion in hemoglobin", propFr: "Ion métallique central de l'hémoglobine" },
    { en: "Gold", fr: "l'Or", sym: "Au", num: 79, propEn: "Highly unreactive transition metal with yellow luster", propFr: "Métal de transition très peu réactif au reflet jaune" },
    { en: "Uranium", fr: "l'Uranium", sym: "U", num: 92, propEn: "Heavy actinide used in nuclear fission", propFr: "Actinide lourd utilisé dans la fission nucléaire" },
    { en: "Sodium", fr: "le Sodium", sym: "Na", num: 11, propEn: "Alkali metal that reacts vigorously with water", propFr: "Métal alcalin réagissant violemment avec l'eau" },
    { en: "Chlorine", fr: "le Chlore", sym: "Cl", num: 17, propEn: "Halogen gas forming table salt with sodium", propFr: "Gaz halogène formant le sel de table avec le sodium" }
];

const SCIENCE_LAWS_AND_THEORIES = [
    { en: "Newton's First Law", fr: "la Première Loi de Newton", descEn: "An object remains at rest or in uniform motion unless acted upon by a net force", descFr: "Un corps reste au repos ou en mouvement uniforme sauf si une force s'exerce sur lui", d1: "Hooke's Law", d2: "Coulomb's Law", d3: "Ohm's Law" },
    { en: "First Law of Thermodynamics", fr: "le Premier Principe de la Thermodynamique", descEn: "Energy cannot be created or destroyed, only transformed", descFr: "L'énergie ne peut être ni créée ni détruite, seulement transformée", d1: "Carnot Cycle", d2: "Zeroth Law", d3: "Third Law" },
    { en: "Heisenberg Uncertainty Principle", fr: "le Principe d'Incertitude d'Heisenberg", descEn: "Position and momentum of a particle cannot both be precisely determined", descFr: "La position et la quantité de mouvement d'une particule ne peuvent être mesurées simultanément avec une précision absolue", d1: "Pauli Exclusion Principle", d2: "Schrodinger Equation", d3: "Photoelectric Effect" },
    { en: "Hubble-Lemaitre Law", fr: "la Loi de Hubble-Lemaître", descEn: "Galaxies are receding from Earth with velocities proportional to their distance", descFr: "Les galaxies s'éloignent de la Terre à une vitesse proportionnelle à leur distance", d1: "Kepler's Third Law", d2: "Doppler Effect", d3: "Lorentz Transformation" },
    { en: "DNA Double Helix Structure", fr: "la Structure en Double Hélice de l'ADN", descEn: "Discovered by Watson, Crick and Franklin in 1953", descFr: "Découverte par Watson, Crick et Franklin en 1953", d1: "Central Dogma", d2: "Operon Model", d3: "Sanger Sequencing" }
];

function generateScienceQuiz(topic) {
    const rng = createRng(`sci:${topic.slug}`);
    const items = [];

    for (let i = 0; i < 100; i++) {
        const elIdx = (i * 2 + Math.floor(rng() * 4)) % SCIENCE_ELEMENTS.length;
        const el = SCIENCE_ELEMENTS[elIdx];
        const distEl1 = SCIENCE_ELEMENTS[(elIdx + 1) % SCIENCE_ELEMENTS.length];
        const distEl2 = SCIENCE_ELEMENTS[(elIdx + 2) % SCIENCE_ELEMENTS.length];
        const distEl3 = SCIENCE_ELEMENTS[(elIdx + 3) % SCIENCE_ELEMENTS.length];

        const law = SCIENCE_LAWS_AND_THEORIES[i % SCIENCE_LAWS_AND_THEORIES.length];
        const qType = i % 4;

        let inquiryEn, inquiryFr, optionsEn, optionsFr;

        if (qType === 0) {
            inquiryEn = `What is the chemical symbol of the element ${el.en}?`;
            inquiryFr = `Quel est le symbole chimique de l'élément ${el.fr} ?`;
            optionsEn = [el.sym, distEl1.sym, distEl2.sym, distEl3.sym];
            optionsFr = [el.sym, distEl1.sym, distEl2.sym, distEl3.sym];
        } else if (qType === 1) {
            inquiryEn = `What is the atomic number of ${el.en}?`;
            inquiryFr = `Quel est le numéro atomique de ${el.fr} ?`;
            optionsEn = [String(el.num), String(distEl1.num), String(distEl2.num), String(distEl3.num)];
            optionsFr = [String(el.num), String(distEl1.num), String(distEl2.num), String(distEl3.num)];
        } else if (qType === 2) {
            inquiryEn = `Which fundamental scientific law states: "${law.descEn}"?`;
            inquiryFr = `Quel grand principe scientifique affirme : « ${law.descFr} » ?`;
            optionsEn = [law.en, law.d1, law.d2, law.d3];
            optionsFr = [law.fr, law.d1, law.d2, law.d3];
        } else {
            inquiryEn = `Which chemical element is characterized by: "${el.propEn}"?`;
            inquiryFr = `Quel élément chimique est caractérisé par : « ${el.propFr} » ?`;
            optionsEn = [el.en, distEl1.en, distEl2.en, distEl3.en];
            optionsFr = [el.fr, distEl1.fr, distEl2.fr, distEl3.fr];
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
        category: "science",
        popular: true,
        created_at: new Date().toISOString(),
        questions,
        strings: {
            fr: stringsFr
        }
    };
}

module.exports = {
    generateScienceQuiz
};

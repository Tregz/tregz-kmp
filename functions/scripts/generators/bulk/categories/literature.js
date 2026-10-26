/**
 * categories/literature.js
 *
 * Programmatic generator for 100 Literature quiz topics.
 */

const { createRng, buildQuestions } = require('../core-generator');

const AUTHORS_AND_WORKS = [
    { authorEn: "Victor Hugo", authorFr: "Victor Hugo", workEn: "Les Misérables", workFr: "Les Misérables", charEn: "Jean Valjean", mov: "Romanticism" },
    { authorEn: "Marcel Proust", authorFr: "Marcel Proust", workEn: "In Search of Lost Time", workFr: "À la recherche du temps perdu", charEn: "Charles Swann", mov: "Modernism" },
    { authorEn: "William Shakespeare", authorFr: "William Shakespeare", workEn: "Hamlet", workFr: "Hamlet", charEn: "Prince Hamlet", mov: "Renaissance Theatre" },
    { authorEn: "Leo Tolstoy", authorFr: "Léon Tolstoï", workEn: "War and Peace", workFr: "Guerre et Paix", charEn: "Pierre Bezukhov", mov: "Realism" },
    { authorEn: "Fyodor Dostoevsky", authorFr: "Fiodor Dostoïevski", workEn: "Crime and Punishment", workFr: "Crime et Châtiment", charEn: "Rodion Raskolnikov", mov: "Psychological Realism" },
    { authorEn: "Jane Austen", authorFr: "Jane Austen", workEn: "Pride and Prejudice", workFr: "Orgueil et Préjugés", charEn: "Elizabeth Bennet", mov: "Regency Romance" },
    { authorEn: "Charles Dickens", authorFr: "Charles Dickens", workEn: "Great Expectations", workFr: "Les Grandes Espérances", charEn: "Pip", mov: "Victorian Realism" },
    { authorEn: "Herman Melville", authorFr: "Herman Melville", workEn: "Moby-Dick", workFr: "Moby-Dick", charEn: "Captain Ahab", mov: "American Romanticism" },
    { authorEn: "George Orwell", authorFr: "George Orwell", workEn: "1984", workFr: "1984", charEn: "Winston Smith", mov: "Dystopian Fiction" },
    { authorEn: "Albert Camus", authorFr: "Albert Camus", workEn: "The Stranger", workFr: "L'Étranger", charEn: "Meursault", mov: "Absurdism" }
];

function generateLiteratureQuiz(topic) {
    const rng = createRng(`lit:${topic.slug}`);
    const items = [];

    for (let i = 0; i < 100; i++) {
        const aIdx = (i * 2 + Math.floor(rng() * 4)) % AUTHORS_AND_WORKS.length;
        const a = AUTHORS_AND_WORKS[aIdx];
        const dist1 = AUTHORS_AND_WORKS[(aIdx + 1) % AUTHORS_AND_WORKS.length];
        const dist2 = AUTHORS_AND_WORKS[(aIdx + 2) % AUTHORS_AND_WORKS.length];
        const dist3 = AUTHORS_AND_WORKS[(aIdx + 3) % AUTHORS_AND_WORKS.length];

        const qType = i % 4;
        let inquiryEn, inquiryFr, optionsEn, optionsFr;

        if (qType === 0) {
            inquiryEn = `Who is the author of the masterpiece novel "${a.workEn}"?`;
            inquiryFr = `Qui est l'auteur du chef-d'œuvre littéraire « ${a.workFr} » ?`;
            optionsEn = [a.authorEn, dist1.authorEn, dist2.authorEn, dist3.authorEn];
            optionsFr = [a.authorFr, dist1.authorFr, dist2.authorFr, dist3.authorFr];
        } else if (qType === 1) {
            inquiryEn = `Which classic literary work was penned by ${a.authorEn}?`;
            inquiryFr = `Quelle œuvre littéraire majeure a été écrite par ${a.authorFr} ?`;
            optionsEn = [a.workEn, dist1.workEn, dist2.workEn, dist3.workEn];
            optionsFr = [a.workFr, dist1.workFr, dist2.workFr, dist3.workFr];
        } else if (qType === 2) {
            inquiryEn = `Which famous protagonist is the central character of "${a.workEn}"?`;
            inquiryFr = `Quel protagoniste célèbre est au cœur du roman « ${a.workFr} » ?`;
            optionsEn = [a.charEn, dist1.charEn, dist2.charEn, dist3.charEn];
            optionsFr = [a.charEn, dist1.charEn, dist2.charEn, dist3.charEn];
        } else {
            inquiryEn = `With which literary movement or era is ${a.authorEn} most famously identified?`;
            inquiryFr = `À quel courant ou époque littéraire ${a.authorFr} est-il le plus souvent associé ?`;
            optionsEn = [a.mov, dist1.mov, dist2.mov, "Surrealism"];
            optionsFr = [a.mov, dist1.mov, dist2.mov, "Surréalisme"];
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
        category: "literature",
        popular: true,
        created_at: new Date().toISOString(),
        questions,
        strings: {
            fr: stringsFr
        }
    };
}

module.exports = {
    generateLiteratureQuiz
};

/**
 * categories/cinema.js
 *
 * Programmatic generator for 100 Cinema quiz topics.
 */

const { createRng, buildQuestions } = require('../core-generator');

const CINEMA_DIRECTORS_AND_FILMS = [
    { dirEn: "Alfred Hitchcock", dirFr: "Alfred Hitchcock", filmEn: "Vertigo", filmFr: "Sueurs froides", year: "1958", leadEn: "James Stewart" },
    { dirEn: "Stanley Kubrick", dirFr: "Stanley Kubrick", filmEn: "2001: A Space Odyssey", filmFr: "2001, l'Odyssée de l'espace", year: "1968", leadEn: "Keir Dullea" },
    { dirEn: "Steven Spielberg", dirFr: "Steven Spielberg", filmEn: "Jurassic Park", filmFr: "Jurassic Park", year: "1993", leadEn: "Sam Neill" },
    { dirEn: "Martin Scorsese", dirFr: "Martin Scorsese", filmEn: "Taxi Driver", filmFr: "Taxi Driver", year: "1976", leadEn: "Robert De Niro" },
    { dirEn: "Christopher Nolan", dirFr: "Christopher Nolan", filmEn: "Inception", filmFr: "Inception", year: "2010", leadEn: "Leonardo DiCaprio" },
    { dirEn: "Quentin Tarantino", dirFr: "Quentin Tarantino", filmEn: "Pulp Fiction", filmFr: "Pulp Fiction", year: "1994", leadEn: "John Travolta" },
    { dirEn: "Hayao Miyazaki", dirFr: "Hayao Miyazaki", filmEn: "Spirited Away", filmFr: "Le Voyage de Chihiro", year: "2001", leadEn: "Rumi Hiiragi" },
    { dirEn: "Francis Ford Coppola", dirFr: "Francis Ford Coppola", filmEn: "The Godfather", filmFr: "Le Parrain", year: "1972", leadEn: "Marlon Brando" },
    { dirEn: "Ridley Scott", dirFr: "Ridley Scott", filmEn: "Blade Runner", filmFr: "Blade Runner", year: "1982", leadEn: "Harrison Ford" },
    { dirEn: "Denis Villeneuve", dirFr: "Denis Villeneuve", filmEn: "Dune", filmFr: "Dune", year: "2021", leadEn: "Timothée Chalamet" }
];

function generateCinemaQuiz(topic) {
    const rng = createRng(`cin:${topic.slug}`);
    const items = [];

    for (let i = 0; i < 100; i++) {
        const dIdx = (i * 2 + Math.floor(rng() * 4)) % CINEMA_DIRECTORS_AND_FILMS.length;
        const d = CINEMA_DIRECTORS_AND_FILMS[dIdx];
        const dist1 = CINEMA_DIRECTORS_AND_FILMS[(dIdx + 1) % CINEMA_DIRECTORS_AND_FILMS.length];
        const dist2 = CINEMA_DIRECTORS_AND_FILMS[(dIdx + 2) % CINEMA_DIRECTORS_AND_FILMS.length];
        const dist3 = CINEMA_DIRECTORS_AND_FILMS[(dIdx + 3) % CINEMA_DIRECTORS_AND_FILMS.length];

        const qType = i % 4;
        let inquiryEn, inquiryFr, optionsEn, optionsFr;

        if (qType === 0) {
            inquiryEn = `Who directed the acclaimed motion picture "${d.filmEn}"?`;
            inquiryFr = `Qui a réalisé le chef-d'œuvre cinématographique « ${d.filmFr} » ?`;
            optionsEn = [d.dirEn, dist1.dirEn, dist2.dirEn, dist3.dirEn];
            optionsFr = [d.dirFr, dist1.dirFr, dist2.dirFr, dist3.dirFr];
        } else if (qType === 1) {
            inquiryEn = `Which memorable film was directed by ${d.dirEn}?`;
            inquiryFr = `Quel film marquant a été réalisé par ${d.dirFr} ?`;
            optionsEn = [d.filmEn, dist1.filmEn, dist2.filmEn, dist3.filmEn];
            optionsFr = [d.filmFr, dist1.filmFr, dist2.filmFr, dist3.filmFr];
        } else if (qType === 2) {
            inquiryEn = `In which year was the movie "${d.filmEn}" released?`;
            inquiryFr = `En quelle année est sorti le film « ${d.filmFr} » ?`;
            optionsEn = [d.year, dist1.year, dist2.year, dist3.year];
            optionsFr = [d.year, dist1.year, dist2.year, dist3.year];
        } else {
            inquiryEn = `Which actor starred in the lead role of "${d.filmEn}"?`;
            inquiryFr = `Quel acteur a interprété le rôle principal dans « ${d.filmFr} » ?`;
            optionsEn = [d.leadEn, dist1.leadEn, dist2.leadEn, dist3.leadEn];
            optionsFr = [d.leadEn, dist1.leadEn, dist2.leadEn, dist3.leadEn];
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
        category: "cinema",
        popular: true,
        created_at: new Date().toISOString(),
        questions,
        strings: {
            fr: stringsFr
        }
    };
}

module.exports = {
    generateCinemaQuiz
};

/**
 * categories/music.js
 *
 * Programmatic generator for 100 Music quiz topics.
 */

const { createRng, buildQuestions } = require('../core-generator');

const MUSIC_ARTISTS = [
    { en: "The Beatles", fr: "The Beatles", albumEn: "Abbey Road", albumFr: "Abbey Road", hitEn: "Hey Jude", genre: "Rock" },
    { en: "Queen", fr: "Queen", albumEn: "A Night at the Opera", albumFr: "A Night at the Opera", hitEn: "Bohemian Rhapsody", genre: "Rock" },
    { en: "Michael Jackson", fr: "Michael Jackson", albumEn: "Thriller", albumFr: "Thriller", hitEn: "Billie Jean", genre: "Pop" },
    { en: "Wolfgang Amadeus Mozart", fr: "Wolfgang Amadeus Mozart", albumEn: "The Magic Flute", albumFr: "La Flûte Enchantée", hitEn: "Eine kleine Nachtmusik", genre: "Classical" },
    { en: "Miles Davis", fr: "Miles Davis", albumEn: "Kind of Blue", albumFr: "Kind of Blue", hitEn: "So What", genre: "Jazz" },
    { en: "Pink Floyd", fr: "Pink Floyd", albumEn: "The Dark Side of the Moon", albumFr: "The Dark Side of the Moon", hitEn: "Comfortably Numb", genre: "Progressive Rock" },
    { en: "Bob Marley", fr: "Bob Marley", albumEn: "Exodus", albumFr: "Exodus", hitEn: "No Woman, No Cry", genre: "Reggae" },
    { en: "Ludwig van Beethoven", fr: "Ludwig van Beethoven", albumEn: "Symphony No. 9", albumFr: "Neuvième Symphonie", hitEn: "Ode to Joy", genre: "Romantic" },
    { en: "Daft Punk", fr: "Daft Punk", albumEn: "Discovery", albumFr: "Discovery", hitEn: "One More Time", genre: "Electronic" },
    { en: "Aretha Franklin", fr: "Aretha Franklin", albumEn: "I Never Loved a Man", albumFr: "I Never Loved a Man", hitEn: "Respect", genre: "Soul" }
];

function generateMusicQuiz(topic) {
    const rng = createRng(`mus:${topic.slug}`);
    const items = [];

    for (let i = 0; i < 100; i++) {
        const artIdx = (i * 2 + Math.floor(rng() * 4)) % MUSIC_ARTISTS.length;
        const art = MUSIC_ARTISTS[artIdx];
        const dist1 = MUSIC_ARTISTS[(artIdx + 1) % MUSIC_ARTISTS.length];
        const dist2 = MUSIC_ARTISTS[(artIdx + 2) % MUSIC_ARTISTS.length];
        const dist3 = MUSIC_ARTISTS[(artIdx + 3) % MUSIC_ARTISTS.length];

        const qType = i % 4;
        let inquiryEn, inquiryFr, optionsEn, optionsFr;

        if (qType === 0) {
            inquiryEn = `Which musical artist or group recorded the celebrated album "${art.albumEn}"?`;
            inquiryFr = `Quel artiste ou groupe musical a enregistré le chef-d'œuvre « ${art.albumFr} » ?`;
            optionsEn = [art.en, dist1.en, dist2.en, dist3.en];
            optionsFr = [art.fr, dist1.fr, dist2.fr, dist3.fr];
        } else if (qType === 1) {
            inquiryEn = `Which iconic song or piece was created by ${art.en}?`;
            inquiryFr = `Quel morceau ou pièce emblématique a été composé(e) par ${art.fr} ?`;
            optionsEn = [art.hitEn, dist1.hitEn, dist2.hitEn, dist3.hitEn];
            optionsFr = [art.hitEn, dist1.hitEn, dist2.hitEn, dist3.hitEn];
        } else if (qType === 2) {
            inquiryEn = `In which primary genre or tradition did ${art.en} make a historic mark?`;
            inquiryFr = `Dans quel genre ou mouvement musical ${art.fr} a-t-il marqué l'histoire ?`;
            optionsEn = [art.genre, dist1.genre, dist2.genre, "Baroque"];
            optionsFr = [art.genre, dist1.genre, dist2.genre, "Baroque"];
        } else {
            inquiryEn = `The track "${art.hitEn}" is a signature composition of which artist?`;
            inquiryFr = `Le titre « ${art.hitEn} » est une création emblématique de quel musicien ?`;
            optionsEn = [art.en, dist1.en, dist2.en, dist3.en];
            optionsFr = [art.fr, dist1.fr, dist2.fr, dist3.fr];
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
        category: "music",
        popular: true,
        created_at: new Date().toISOString(),
        questions,
        strings: {
            fr: stringsFr
        }
    };
}

module.exports = {
    generateMusicQuiz
};

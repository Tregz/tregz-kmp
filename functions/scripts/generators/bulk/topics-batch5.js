/**
 * topics-batch5.js
 *
 * 35 Distinctive, Globally Diverse Quiz Topics (5 per category) for Tregz Quiz Catalog.
 * Curated for extreme planetary environments, specialized scientific branches, foundational
 * ancient civilizations, world spiritual/folk music, visionary auteur cinema, diverse Nobel/classic
 * literature, and pioneering gaming franchises.
 */

const BATCH5_GEOGRAPHY_TOPICS = [
    {
        name: "Dallol Hydrothermal Area: Acid Pools, Sulfur Springs & Afar Depression",
        nameFr: "Zone Hydrothermale de Dallol : Bassins Acides et Dépression de l'Afar",
        slug: "dallol-hydrothermal-area-acid-pools-sulfur-springs-and-afar-depression",
        category: "geography",
        tags: ["geology", "ethiopia", "extremes"]
    },
    {
        name: "Lencois Maranhenses: White Sand Dunes & Rainwater Lagoons",
        nameFr: "Lençóis Maranhenses : Dunes Blanches et Lagunes d'Eau de Pluie",
        slug: "lencois-maranhenses-white-sand-dunes-and-rainwater-lagoons",
        category: "geography",
        tags: ["brazil", "dunes", "lagoons"]
    },
    {
        name: "Lake Titicaca: Andean Sacred Waters, Uros Islands & Tiwanaku",
        nameFr: "Lac Titicaca : Eaux Sacrées des Andes, Îles Uros et Tiwanaku",
        slug: "lake-titicaca-andean-sacred-waters-uros-islands-and-tiwanaku",
        category: "geography",
        tags: ["lakes", "andes", "peru", "bolivia"]
    },
    {
        name: "Wadi Rum: Mars Landscapes, Red Sandstone & Bedouin Wilderness",
        nameFr: "Wadi Rum : Paysages Martiens, Grès Rouge et Désert Bédouin",
        slug: "wadi-rum-mars-landscapes-red-sandstone-and-bedouin-wilderness",
        category: "geography",
        tags: ["jordan", "deserts", "landforms"]
    },
    {
        name: "Milford Sound: Fiordland Waterfalls, Mitre Peak & Glacial Valleys",
        nameFr: "Milford Sound : Cascades du Fiordland, Mitre Peak et Vallées Glaciaires",
        slug: "milford-sound-fiordland-waterfalls-mitre-peak-and-glacial-valleys",
        category: "geography",
        tags: ["fjords", "new-zealand", "glaciers"]
    }
];

const BATCH5_SCIENCE_TOPICS = [
    {
        name: "Virology: Viral Capsids, Reverse Transcription & Bacteriophages",
        nameFr: "Virologie : Capsides Virales, Transcription Inverse et Bactériophages",
        slug: "virology-viral-capsids-reverse-transcription-and-bacteriophages",
        category: "science",
        tags: ["biology", "viruses", "medicine"]
    },
    {
        name: "Petrology: Igneous Basalts, Sedimentary Strata & Metamorphism",
        nameFr: "Pétrologie : Basaltes Magmatiques, Strates Sédimentaires et Métamorphisme",
        slug: "petrology-igneous-basalts-sedimentary-strata-and-metamorphism",
        category: "science",
        tags: ["geology", "rocks", "earth-science"]
    },
    {
        name: "Myrmecology: Ant Colonies, Pheromone Trails & Castes",
        nameFr: "Myrmécologie : Colonies de Fourmis, Pistes de Phéromones et Castes",
        slug: "myrmecology-ant-colonies-pheromone-trails-and-castes",
        category: "science",
        tags: ["entomology", "ants", "biology"]
    },
    {
        name: "Spectroscopy: Absorption Lines, Prism Dispersion & Stellar Doppler",
        nameFr: "Spectroscopie : Raies d'Absorption, Dispersion et Effet Doppler Stellaire",
        slug: "spectroscopy-absorption-lines-prism-dispersion-and-stellar-doppler",
        category: "science",
        tags: ["physics", "astrophysics", "optics"]
    },
    {
        name: "Topology: Homeomorphisms, Moebius Strips & Manifolds",
        nameFr: "Topologie : Homéomorphismes, Rubans de Möbius et Variétés",
        slug: "topology-homeomorphisms-moebius-strips-and-manifolds",
        category: "science",
        tags: ["mathematics", "geometry", "manifolds"]
    }
];

const BATCH5_HISTORY_TOPICS = [
    {
        name: "Songhai Empire: Askia Muhammad, Gao Capital & Trans-Saharan Trade",
        nameFr: "Empire Songhaï : Askia Mohammed, Gao et Commerce Transsaharien",
        slug: "songhai-empire-askia-muhammad-gao-capital-and-trans-saharan-trade",
        category: "history",
        tags: ["africa", "middle-ages", "trade"]
    },
    {
        name: "Khmer Empire: Angkor Wat, Jayavarman VII & Hydraulic Cities",
        nameFr: "Empire Khmer : Angkor Vat, Jayavarman VII et Cités Hydrauliques",
        slug: "khmer-empire-angkor-wat-jayavarman-vii-and-hydraulic-cities",
        category: "history",
        tags: ["asia", "cambodia", "angkor"]
    },
    {
        name: "Nabataean Kingdom: Petra Rock-Cut Tombs, Frankincense & Water Harvesting",
        nameFr: "Royaume Nabatéen : Tombeaux Rupestres de Pétra, Encens et Hydraulique",
        slug: "nabataean-kingdom-petra-rock-cut-tombs-frankincense-and-water-harvesting",
        category: "history",
        tags: ["middle-east", "antiquity", "petra"]
    },
    {
        name: "Majapahit Empire: Gajah Mada, Palapa Oath & Indonesian Archipelago",
        nameFr: "Empire Majapahit : Gajah Mada, Serment de Palapa et Archipel Indonésien",
        slug: "majapahit-empire-gajah-mada-palapa-oath-and-indonesian-archipelago",
        category: "history",
        tags: ["indonesia", "maritime", "empires"]
    },
    {
        name: "Carthaginian Empire: Hannibal Barca, Punic Wars & Carthage Harbors",
        nameFr: "Empire Carthaginois : Hannibal Barca, Guerres Puniques et Ports de Carthage",
        slug: "carthaginian-empire-hannibal-barca-punic-wars-and-carthage-harbors",
        category: "history",
        tags: ["carthage", "mediterranean", "antiquity"]
    }
];

const BATCH5_MUSIC_TOPICS = [
    {
        name: "Gnawa: Moroccan Guembri, Krakebs & Spiritual Lila Trance",
        nameFr: "Gnawa : Guembri Marocain, Krakebs et Transe Spirituelle de la Lila",
        slug: "gnawa-moroccan-guembri-krakebs-and-spiritual-lila-trance",
        category: "music",
        tags: ["morocco", "spiritual", "trance"]
    },
    {
        name: "Choro: Brazilian Mandolin, Flute & Rio de Janeiro Serenades",
        nameFr: "Choro : Mandoline Brésilienne, Flûte et Sérénades de Rio",
        slug: "choro-brazilian-mandolin-flute-and-rio-de-janeiro-serenades",
        category: "music",
        tags: ["brazil", "instrumental", "rio"]
    },
    {
        name: "Cajun & Zydeco: Louisiana Accordions, Frottoir & Bayou Waltzes",
        nameFr: "Cajun et Zydeco : Accordéons de Louisiane, Frottoir et Valses du Bayou",
        slug: "cajun-and-zydeco-louisiana-accordions-frottoir-and-bayou-waltzes",
        category: "music",
        tags: ["louisiana", "creole", "accordion"]
    },
    {
        name: "Raga: Indian Classical Sitar, Tala Cycles & Ravi Shankar",
        nameFr: "Raga : Sitar Classique Indien, Cycles de Tala et Ravi Shankar",
        slug: "raga-indian-classical-sitar-tala-cycles-and-ravi-shankar",
        category: "music",
        tags: ["india", "classical", "sitar"]
    },
    {
        name: "Calypso & Soca: Trinidad Steelpan, Lord Kitchener & Carnival",
        nameFr: "Calypso et Soca : Steelpan de Trinité, Lord Kitchener et Carnaval",
        slug: "calypso-and-soca-trinidad-steelpan-lord-kitchener-and-carnival",
        category: "music",
        tags: ["trinidad", "caribbean", "steelpan"]
    }
];

const BATCH5_CINEMA_TOPICS = [
    {
        name: "Kenji Mizoguchi: Ugetsu, The Life of Oharu & Plan-Sequence Mastery",
        nameFr: "Kenji Mizoguchi : Les Contes de la Lune Vague et Maîtrise du Plan-Séquence",
        slug: "kenji-mizoguchi-ugetsu-the-life-of-oharu-and-plan-sequence-mastery",
        category: "cinema",
        tags: ["japan", "directors", "classics"]
    },
    {
        name: "Luis Bunuel: Un Chien Andalou, The Discreet Charm & Surrealist Wit",
        nameFr: "Luis Buñuel : Un Chien Andalou, Le Charme Discret et Verve Surréaliste",
        slug: "luis-bunuel-un-chien-andalou-the-discreet-charm-and-surrealist-wit",
        category: "cinema",
        tags: ["surrealism", "directors", "satire"]
    },
    {
        name: "Carl Theodor Dreyer: The Passion of Joan of Arc, Ordet & Sacred Light",
        nameFr: "Carl Theodor Dreyer : La Passion de Jeanne d'Arc, Ordet et Lumière Sacrée",
        slug: "carl-theodor-dreyer-the-passion-of-joan-of-arc-ordet-and-sacred-light",
        category: "cinema",
        tags: ["denmark", "silent-film", "directors"]
    },
    {
        name: "Jacques Tati: Monsieur Hulot, Playtime & Architectural Comedy",
        nameFr: "Jacques Tati : Monsieur Hulot, Playtime et Comédie Architecturale",
        slug: "jacques-tati-monsieur-hulot-playtime-and-architectural-comedy",
        category: "cinema",
        tags: ["france", "comedy", "directors"]
    },
    {
        name: "Bela Tarr: Satantango, Werckmeister Harmonies & Long Takes",
        nameFr: "Béla Tarr : Satantango, Les Harmonies Werckmeister et Plans-Séquences",
        slug: "bela-tarr-satantango-werckmeister-harmonies-and-long-takes",
        category: "cinema",
        tags: ["hungary", "slow-cinema", "directors"]
    }
];

const BATCH5_LITERATURE_TOPICS = [
    {
        name: "Matsuo Basho: The Narrow Road to the Deep North & Haiku Zen",
        nameFr: "Matsuo Bashō : La Sente Étroite du Bout du Monde et Haïku Zen",
        slug: "matsuo-basho-the-narrow-road-to-the-deep-north-and-haiku-zen",
        category: "literature",
        tags: ["japan", "haiku", "zen"]
    },
    {
        name: "Kenzaburo Oe: A Personal Matter, The Silent Cry & Nobel Allegory",
        nameFr: "Kenzaburō Ōe : Une Affaire Personnelle, Le Cri Silencieux et Paraboles",
        slug: "kenzaburo-oe-a-personal-matter-the-silent-cry-and-nobel-allegory",
        category: "literature",
        tags: ["japan", "nobel", "post-war"]
    },
    {
        name: "Rabindranath Tagore: Gitanjali, Bengal Renaissance & Nobel Lyrics",
        nameFr: "Rabindranath Tagore : Gitanjali, Renaissance du Bengale et Poèmes Nobel",
        slug: "rabindranath-tagore-gitanjali-bengal-renaissance-and-nobel-lyrics",
        category: "literature",
        tags: ["india", "poetry", "nobel"]
    },
    {
        name: "Czeslaw Milosz: The Captive Mind, Native Realm & Polish Verse",
        nameFr: "Czesław Miłosz : La Pensée Captive, Une Autre Europe et Poésie Polonaise",
        slug: "czeslaw-milosz-the-captive-mind-native-realm-and-polish-verse",
        category: "literature",
        tags: ["poland", "poetry", "nobel"]
    },
    {
        name: "Jose Saramago: Blindness, The Gospel According to Jesus & Punctuation",
        nameFr: "José Saramago : L'Aveuglement, L'Évangile selon Jésus-Christ et Prose",
        slug: "jose-saramago-blindness-the-gospel-according-to-jesus-and-punctuation",
        category: "literature",
        tags: ["portugal", "nobel", "parable"]
    }
];

const BATCH5_POP_CULTURE_TOPICS = [
    {
        name: "Deus Ex: Cyberpunk Conspiracy, JC Denton & Nano-Augmentations",
        nameFr: "Deus Ex : Complot Cyberpunk, JC Denton et Nano-Augmentations",
        slug: "deus-ex-cyberpunk-conspiracy-jc-denton-and-nano-augmentations",
        category: "pop-culture",
        tags: ["immersive-sim", "rpg", "cyberpunk"]
    },
    {
        name: "Portal Franchise: Aperture Science, GLaDOS & Companion Cubes",
        nameFr: "Franchise Portal : Aperture Science, GLaDOS et Cubes de Voyage",
        slug: "portal-franchise-aperture-science-glados-and-companion-cubes",
        category: "pop-culture",
        tags: ["valve", "puzzle", "sci-fi"]
    },
    {
        name: "Dark Souls: Hidetaka Miyazaki, Lordran Bonfires & Estus Flasks",
        nameFr: "Dark Souls : Hidetaka Miyazaki, Feux de Lordran et Fioles d'Estus",
        slug: "dark-souls-hidetaka-miyazaki-lordran-bonfires-and-estus-flasks",
        category: "pop-culture",
        tags: ["action-rpg", "fromsoftware", "souls"]
    },
    {
        name: "Mass Effect: Commander Shepard, Normandy Starship & Reapers",
        nameFr: "Mass Effect : Commandant Shepard, Vaisseau Normandy et Moissonneurs",
        slug: "mass-effect-commander-shepard-normandy-starship-and-reapers",
        category: "pop-culture",
        tags: ["bioware", "space-opera", "rpg"]
    },
    {
        name: "Donkey Kong: Rareware, Country SNES Cartridges & Banana Hoards",
        nameFr: "Donkey Kong : Rareware, Cartouches SNES Country et Réserves de Bananes",
        slug: "donkey-kong-rareware-country-snes-cartridges-and-banana-hoards",
        category: "pop-culture",
        tags: ["nintendo", "rare", "platformer"]
    }
];

module.exports = {
    BATCH5_GEOGRAPHY_TOPICS,
    BATCH5_SCIENCE_TOPICS,
    BATCH5_HISTORY_TOPICS,
    BATCH5_MUSIC_TOPICS,
    BATCH5_CINEMA_TOPICS,
    BATCH5_LITERATURE_TOPICS,
    BATCH5_POP_CULTURE_TOPICS
};

/**
 * topics-batch3.js
 *
 * 35 Distinctive, Globally Diverse Quiz Topics (5 per category) for Tregz Quiz Catalog.
 * Curated for unexplored world cultures, diverse historical civilizations, distinct scientific
 * disciplines, global music movements, auteur cinema, and varied literary traditions.
 */

const BATCH3_GEOGRAPHY_TOPICS = [
    {
        name: "Socotra Island: Dragon Blood Trees, Bottle Trees & Arabian Sea",
        nameFr: "Île de Socotra : Arbres Sang-Dragon et Mer d'Arabie",
        slug: "socotra-island-dragon-blood-trees-bottle-trees-and-arabian-sea",
        category: "geography",
        tags: ["islands", "yemen", "nature"]
    },
    {
        name: "Patagonia: Glaciers, Fjords & Andean Steppe",
        nameFr: "Patagonie : Glaciers, Fjords et Steppe Andine",
        slug: "patagonia-glaciers-fjords-and-andean-steppe",
        category: "geography",
        tags: ["landscapes", "argentina", "chile"]
    },
    {
        name: "Okavango Delta: Kalahari Oasis & Safari Wetlands",
        nameFr: "Delta de l'Okavango : Oasis du Kalahari et Zones Humides",
        slug: "okavango-delta-kalahari-oasis-and-safari-wetlands",
        category: "geography",
        tags: ["wetlands", "botswana", "wildlife"]
    },
    {
        name: "Kamchatka Peninsula: Volcanoes, Geysers & Pacific Ring",
        nameFr: "Péninsule du Kamtchatka : Volcans, Geysers et Anneau du Pacifique",
        slug: "kamchatka-peninsula-volcanoes-geysers-and-pacific-ring",
        category: "geography",
        tags: ["volcanoes", "russia", "wilderness"]
    },
    {
        name: "Danakil Depression: Hydrothermal Fields, Lava Lakes & Salt Caravans",
        nameFr: "Dépression de Danakil : Champs Hydrothermaux, Lacs de Lave et Caravanes de Sel",
        slug: "danakil-depression-hydrothermal-fields-lava-lakes-and-salt-caravans",
        category: "geography",
        tags: ["geology", "ethiopia", "extremes"]
    }
];

const BATCH3_SCIENCE_TOPICS = [
    {
        name: "Mycology: Fungal Kingdoms, Mycelium Networks & Spores",
        nameFr: "Mycologie : Règne Fongique, Réseaux Mycéliens et Spores",
        slug: "mycology-fungal-kingdoms-mycelium-networks-and-spores",
        category: "science",
        tags: ["biology", "fungi", "ecology"]
    },
    {
        name: "Volcanology: Magma Chambers, Calderas & Pyroclastic Flows",
        nameFr: "Volcanologie : Chambres Magmatiques, Caldeiras et Nuées Ardentes",
        slug: "volcanology-magma-chambers-calderas-and-pyroclastic-flows",
        category: "science",
        tags: ["geology", "volcanoes", "earth-science"]
    },
    {
        name: "Crystallography: Lattice Structures, Diffraction & Minerals",
        nameFr: "Cristallographie : Réseaux Cristallins, Diffraction et Minéraux",
        slug: "crystallography-lattice-structures-diffraction-and-minerals",
        category: "science",
        tags: ["chemistry", "physics", "crystals"]
    },
    {
        name: "Paleoclimatology: Ice Cores, Tree Rings & Past Climates",
        nameFr: "Paléoclimatologie : Carottes de Glace, Cernes d'Arbres et Climats Passés",
        slug: "paleoclimatology-ice-cores-tree-rings-and-past-climates",
        category: "science",
        tags: ["climate", "earth-science", "geology"]
    },
    {
        name: "Ethology: Animal Behavior, Imprinting & Social Structures",
        nameFr: "Éthologie : Comportement Animal, Empreinte et Structures Sociales",
        slug: "ethology-animal-behavior-imprinting-and-social-structures",
        category: "science",
        tags: ["biology", "animals", "zoology"]
    }
];

const BATCH3_HISTORY_TOPICS = [
    {
        name: "Kingdom of Aksum: Ancient Ethiopian Trade & Ge'ez Stelae",
        nameFr: "Royaume d'Aksoum : Commerce de l'Éthiopie Antique et Stèles Guèzes",
        slug: "kingdom-of-aksum-ancient-ethiopian-trade-and-geez-stelae",
        category: "history",
        tags: ["africa", "antiquity", "trade"]
    },
    {
        name: "Mali Empire: Mansa Musa, Timbuktu & Gold Trade",
        nameFr: "Empire du Mali : Kankou Moussa, Tombouctou et Commerce de l'Or",
        slug: "mali-empire-mansa-musa-timbuktu-and-gold-trade",
        category: "history",
        tags: ["africa", "middle-ages", "empires"]
    },
    {
        name: "Srivijaya Empire: Maritime Silk Route of Southeast Asia",
        nameFr: "Empire de Sriwijaya : Route Maritime de la Soie en Asie du Sud-Est",
        slug: "srivijaya-empire-maritime-silk-route-of-southeast-asia",
        category: "history",
        tags: ["asia", "maritime", "trade"]
    },
    {
        name: "Toltec Civilization: Tula, Feathered Serpents & Mesoamerica",
        nameFr: "Civilisation Toltèque : Tula, Serpents à Plumes et Mésoamérique",
        slug: "toltec-civilization-tula-feathered-serpents-and-mesoamerica",
        category: "history",
        tags: ["mesoamerica", "pre-columbian", "civilizations"]
    },
    {
        name: "Hittite Empire: Bronze Age Anatolia & Iron Metallurgy",
        nameFr: "Empire Hittite : Anatolie de l'Âge du Bronze et Métallurgie du Fer",
        slug: "hittite-empire-bronze-age-anatolia-and-iron-metallurgy",
        category: "history",
        tags: ["anatolia", "bronze-age", "antiquity"]
    }
];

const BATCH3_MUSIC_TOPICS = [
    {
        name: "Fado: Lisbon Saudade, Portuguese Guitar & Amalia Rodrigues",
        nameFr: "Fado : Saudade de Lisbonne, Guitare Portugaise et Amalia Rodrigues",
        slug: "fado-lisbon-saudade-portuguese-guitar-and-amalia-rodrigues",
        category: "music",
        tags: ["portugal", "folk", "vocal"]
    },
    {
        name: "Qawwali: Nusrat Fateh Ali Khan & Sufi Devotional Ecstasy",
        nameFr: "Qawwali : Nusrat Fateh Ali Khan et Extase Dévotionnelle Soufie",
        slug: "qawwali-nusrat-fateh-ali-khan-and-sufi-devotional-ecstasy",
        category: "music",
        tags: ["sufi", "pakistan", "india", "devotional"]
    },
    {
        name: "Afrobeat: Fela Kuti, Africa 70 & Polyrhythmic Resistance",
        nameFr: "Afrobeat : Fela Kuti, Africa 70 et Résistance Polyrythmique",
        slug: "afrobeat-fela-kuti-africa-70-and-polyrhythmic-resistance",
        category: "music",
        tags: ["nigeria", "funk", "jazz"]
    },
    {
        name: "Flamenco: Cante Jondo, Andalusian Guitar & Compas Rhythms",
        nameFr: "Flamenco : Cante Jondo, Guitare Andalouse et Rythmes Compas",
        slug: "flamenco-cante-jondo-andalusian-guitar-and-compas-rhythms",
        category: "music",
        tags: ["spain", "andalusia", "guitar"]
    },
    {
        name: "Klezmer: Ashkenazi Clarinet, Wedding Freylekhs & Jewish Folk",
        nameFr: "Klezmer : Clarinette Ashkénaze, Freylekhs de Mariage et Folk Juif",
        slug: "klezmer-ashkenazi-clarinet-wedding-freylekhs-and-jewish-folk",
        category: "music",
        tags: ["jewish", "eastern-europe", "folk"]
    }
];

const BATCH3_CINEMA_TOPICS = [
    {
        name: "Abbas Kiarostami: Iranian Cinema, Poetic Realism & Landscape",
        nameFr: "Abbas Kiarostami : Cinéma Iranien, Réalisme Poétique et Paysages",
        slug: "abbas-kiarostami-iranian-cinema-poetic-realism-and-landscape",
        category: "cinema",
        tags: ["iran", "auteur", "directors"]
    },
    {
        name: "Wong Kar-wai: Hong Kong Neon, In the Mood for Love & Melancholy",
        nameFr: "Wong Kar-wai : Néons de Hong Kong, In the Mood for Love et Mélancolie",
        slug: "wong-kar-wai-hong-kong-neon-in-the-mood-for-love-and-melancholy",
        category: "cinema",
        tags: ["hong-kong", "romance", "directors"]
    },
    {
        name: "Andrei Tarkovsky: Solaris, Stalker & Sculpting in Time",
        nameFr: "Andreï Tarkovski : Solaris, Stalker et Le Temps Scellé",
        slug: "andrei-tarkovsky-solaris-stalker-and-sculpting-in-time",
        category: "cinema",
        tags: ["soviet", "sci-fi", "directors"]
    },
    {
        name: "Agnès Varda: French New Wave, Cleo from 5 to 7 & Documentaries",
        nameFr: "Agnès Varda : Nouvelle Vague, Cléo de 5 à 7 et Documentaires",
        slug: "agnes-varda-french-new-wave-cleo-from-5-to-7-and-documentaries",
        category: "cinema",
        tags: ["france", "nouvelle-vague", "directors"]
    },
    {
        name: "Bong Joon-ho: Parasite, Memories of Murder & Social Satire",
        nameFr: "Bong Joon-ho : Parasite, Memories of Murder et Satire Sociale",
        slug: "bong-joon-ho-parasite-memories-of-murder-and-social-satire",
        category: "cinema",
        tags: ["korea", "thriller", "directors"]
    }
];

const BATCH3_LITERATURE_TOPICS = [
    {
        name: "Murasaki Shikibu: The Tale of Genji & Heian Court Poetics",
        nameFr: "Murasaki Shikibu : Le Dit du Genji et Poétique de la Cour de Heian",
        slug: "murasaki-shikibu-the-tale-of-genji-and-heian-court-poetics",
        category: "literature",
        tags: ["japan", "classics", "heian"]
    },
    {
        name: "Wole Soyinka: Death and the King's Horseman & Yoruba Nobel Drama",
        nameFr: "Wole Soyinka : La Mort et l'Écuyer du Roi et Théâtre Nobel Yoruba",
        slug: "wole-soyinka-death-and-the-kings-horseman-and-yoruba-nobel-drama",
        category: "literature",
        tags: ["nigeria", "nobel", "drama"]
    },
    {
        name: "Naguib Mahfouz: Cairo Trilogy, Alleyways & Nobel Arabic Letters",
        nameFr: "Naguib Mahfouz : Trilogie du Caire, Ruelles et Prix Nobel Arabe",
        slug: "naguib-mahfouz-cairo-trilogy-alleyways-and-nobel-arabic-letters",
        category: "literature",
        tags: ["egypt", "nobel", "arabic"]
    },
    {
        name: "Stanisław Lem: Solaris, The Cyberiad & Philosophical Sci-Fi",
        nameFr: "Stanisław Lem : Solaris, La Cybériade et Science-Fiction Philosophique",
        slug: "stanislaw-lem-solaris-the-cyberiad-and-philosophical-sci-fi",
        category: "literature",
        tags: ["poland", "sci-fi", "classics"]
    },
    {
        name: "Chinua Achebe: Things Fall Apart & African Post-Colonial Fiction",
        nameFr: "Chinua Achebe : Le Monde s'effondre et Littérature Africaine Post-Coloniale",
        slug: "chinua-achebe-things-fall-apart-and-african-post-colonial-fiction",
        category: "literature",
        tags: ["nigeria", "post-colonial", "classics"]
    }
];

const BATCH3_POP_CULTURE_TOPICS = [
    {
        name: "Chrono Trigger: Time Travel, Akira Toriyama Art & Super Nintendo RPG",
        nameFr: "Chrono Trigger : Voyage dans le Temps, Art d'Akira Toriyama et RPG Super Nintendo",
        slug: "chrono-trigger-time-travel-akira-toriyama-art-and-super-nintendo-rpg",
        category: "pop-culture",
        tags: ["video-games", "snes", "rpg"]
    },
    {
        name: "Studio Gainax & Evangelion: Mecha Deconstruction & Shinji Ikari",
        nameFr: "Studio Gainax et Evangelion : Déconstruction du Mecha et Shinji Ikari",
        slug: "studio-gainax-and-evangelion-mecha-deconstruction-and-shinji-ikari",
        category: "pop-culture",
        tags: ["anime", "mecha", "japan"]
    },
    {
        name: "Monkey Island & LucasArts: Guybrush Threepwood & Point-and-Click Adventures",
        nameFr: "Monkey Island et LucasArts : Guybrush Threepwood et Aventures Point-and-Click",
        slug: "monkey-island-and-lucasarts-guybrush-threepwood-and-point-and-click-adventures",
        category: "pop-culture",
        tags: ["video-games", "lucasarts", "adventure"]
    },
    {
        name: "Warhammer 40000: Space Marines, Chaos Gods & The Grim Darkness",
        nameFr: "Warhammer 40000 : Space Marines, Dieux du Chaos et Sombre Millénaire",
        slug: "warhammer-40000-space-marines-chaos-gods-and-the-grim-darkness",
        category: "pop-culture",
        tags: ["tabletop", "sci-fi", "lore"]
    },
    {
        name: "Cyberpunk Genre: William Gibson Neuromancer & Cyberware Tropes",
        nameFr: "Genre Cyberpunk : Neuromancien de William Gibson et Tropes Cybernétiques",
        slug: "cyberpunk-genre-william-gibson-neuromancer-and-cyberware-tropes",
        category: "pop-culture",
        tags: ["cyberpunk", "sci-fi", "culture"]
    }
];

module.exports = {
    BATCH3_GEOGRAPHY_TOPICS,
    BATCH3_SCIENCE_TOPICS,
    BATCH3_HISTORY_TOPICS,
    BATCH3_MUSIC_TOPICS,
    BATCH3_CINEMA_TOPICS,
    BATCH3_LITERATURE_TOPICS,
    BATCH3_POP_CULTURE_TOPICS
};

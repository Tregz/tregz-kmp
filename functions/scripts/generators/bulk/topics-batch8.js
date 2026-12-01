/**
 * topics-batch8.js
 *
 * 35 Distinctive, Globally Diverse Quiz Topics (5 per category) for Tregz Quiz Catalog.
 * Curated for arctic archipelagos, ancient limnology, biomimicry, Baltic trade leagues,
 * Tuvan overtone traditions, cinematic humanist masters, Nordic playwrights, and iconic RPG sagas.
 */

const BATCH8_GEOGRAPHY_TOPICS = [
    {
        name: "Svalbard Archipelago: Arctic Glaciers, Seed Vault & Spitsbergen Permafrost",
        nameFr: "Archipel du Svalbard : Glaciers Arctiques, Réserve de Graines et Pergélisol",
        slug: "svalbard-archipelago-arctic-glaciers-seed-vault-and-spitsbergen-permafrost",
        category: "geography",
        tags: ["norway", "arctic", "glaciers"]
    },
    {
        name: "Lake Baikal: Ancient Rift Limnology, Olkhon Island & Freshwater Seals",
        nameFr: "Lac Baïkal : Limnologie du Rift Ancien, Île d'Olkhon et Phoques d'Eau Douce",
        slug: "lake-baikal-ancient-rift-limnology-olkhon-island-and-freshwater-seals",
        category: "geography",
        tags: ["russia", "siberia", "limnology"]
    },
    {
        name: "Atacama Desert: Hyperarid Salt Flats, ALMA Observatories & Geoglyphs",
        nameFr: "Désert d'Atacama : Salars Hyperarides, Observatoires ALMA et Géoglyphes",
        slug: "atacama-desert-hyperarid-salt-flats-alma-observatories-and-geoglyphs",
        category: "geography",
        tags: ["chile", "deserts", "astronomy"]
    },
    {
        name: "Drakensberg Escarpment: Amphitheatre Basalt Wall, Tugela Falls & San Rock Art",
        nameFr: "Escarpement du Drakensberg : Mur de Basalte de l'Amphithéâtre et Chutes de Tugela",
        slug: "drakensberg-escarpment-amphitheatre-basalt-wall-tugela-falls-and-san-rock-art",
        category: "geography",
        tags: ["south-africa", "mountains", "waterfalls"]
    },
    {
        name: "Torres del Paine: Patagonian Granite Horns, Glacial Lakes & Guanacos",
        nameFr: "Torres del Paine : Cornes de Granit Patagoniennes, Lacs Glaciaires et Guanacos",
        slug: "torres-del-paine-patagonian-granite-horns-glacial-lakes-and-guanacos",
        category: "geography",
        tags: ["chile", "patagonia", "glaciers"]
    }
];

const BATCH8_SCIENCE_TOPICS = [
    {
        name: "Prion Diseases: Protein Misfolding, Kuru, Scrapie & BSE Encephalopathy",
        nameFr: "Maladies à Prions : Repliement des Protéines, Kuru, Tremblante et ESB",
        slug: "prion-diseases-protein-misfolding-kuru-scrapie-and-bse-encephalopathy",
        category: "science",
        tags: ["neurology", "proteins", "pathology"]
    },
    {
        name: "Optogenetics: Microbial Opsins, Neural Circuit Stimulation & Channelrhodopsin",
        nameFr: "Optogénétique : Opsines Microbiennes, Stimulation Neuronale et Channelrhodopsine",
        slug: "optogenetics-microbial-opsins-neural-circuit-stimulation-and-channelrhodopsin",
        category: "science",
        tags: ["neuroscience", "biotechnology", "genetics"]
    },
    {
        name: "Pharmacognosy: Medicinal Plants, Secondary Metabolites & Bioactive Alkaloids",
        nameFr: "Pharmacognosie : Plantes Médicinales, Métabolites Secondaires et Alcaloïdes",
        slug: "pharmacognosy-medicinal-plants-secondary-metabolites-and-bioactive-alkaloids",
        category: "science",
        tags: ["pharmacology", "botany", "chemistry"]
    },
    {
        name: "Biomimicry & Bioinspired Engineering: Geckos, Lotus Effects & Shinkansen",
        nameFr: "Biomimétisme et Ingénierie Bio-inspirée : Geckos, Effet Lotus et Shinkansen",
        slug: "biomimicry-and-bioinspired-engineering-geckos-lotus-effects-and-shinkansen",
        category: "science",
        tags: ["engineering", "biology", "innovation"]
    },
    {
        name: "Toxicology: Xenobiotics, Dose-Response Relationships & Antidote Mechanisms",
        nameFr: "Toxicologie : Xénobiotiques, Relations Dose-Réponse et Mécanismes d'Antidotes",
        slug: "toxicology-xenobiotics-dose-response-relationships-and-antidote-mechanisms",
        category: "science",
        tags: ["pharmacology", "toxicology", "medicine"]
    }
];

const BATCH8_HISTORY_TOPICS = [
    {
        name: "Hanseatic League: Baltic Maritime Trade Guilds, Cogs & Kontors",
        nameFr: "Ligue Hanséatique : Guildes Marchandes Baltiques, Cogues et Comptoirs",
        slug: "hanseatic-league-baltic-maritime-trade-guilds-cogs-and-kontors",
        category: "history",
        tags: ["medieval", "baltic", "commerce"]
    },
    {
        name: "Taiping Rebellion: Hong Xiuquan, Heavenly Kingdom & Qing Civil War",
        nameFr: "Révolte des Taiping : Hong Xiuquan, Royaume Céleste et Guerre Civile Qing",
        slug: "taiping-rebellion-hong-xiuquan-heavenly-kingdom-and-qing-civil-war",
        category: "history",
        tags: ["china", "qing-dynasty", "nineteenth-century"]
    },
    {
        name: "Ashanti Empire: Golden Stool, Osei Tutu & Anglo-Ashanti Wars",
        nameFr: "Empire Ashanti : Siège d'Or, Osei Tutu et Guerres Anglo-Ashanti",
        slug: "ashanti-empire-golden-stool-osei-tutu-and-anglo-ashanti-wars",
        category: "history",
        tags: ["west-africa", "ghana", "empires"]
    },
    {
        name: "Ayutthaya Kingdom: Siamese Golden Age, Chao Phraya Trade & Burmese Wars",
        nameFr: "Royaume d'Ayutthaya : Âge d'Or Siamois, Commerce du Chao Phraya et Guerres Birmanes",
        slug: "ayutthaya-kingdom-siamese-golden-age-chao-phraya-trade-and-burmese-wars",
        category: "history",
        tags: ["thailand", "southeast-asia", "kingdoms"]
    },
    {
        name: "Etruscan Civilization: Necropolises of Cerveteri, Divination & Tarquin Kings",
        nameFr: "Civilisation Étrusque : Nécropoles de Cerveteri, Divination et Rois Tarquins",
        slug: "etruscan-civilization-necropolises-of-cerveteri-divination-and-tarquin-kings",
        category: "history",
        tags: ["italy", "antiquity", "archaeology"]
    }
];

const BATCH8_MUSIC_TOPICS = [
    {
        name: "Gypsy Jazz: Django Reinhardt, Stephane Grappelli & Quintette du Hot Club",
        nameFr: "Jazz Manouche : Django Reinhardt, Stéphane Grappelli et Quintette du Hot Club",
        slug: "gypsy-jazz-django-reinhardt-stephane-grappelli-and-quintette-du-hot-club",
        category: "music",
        tags: ["jazz", "france", "acoustic-guitar"]
    },
    {
        name: "Tuvan Throat Singing: Khoomei, Sygyt, Kargyraa & Altai Steppe Harmonics",
        nameFr: "Chant Diphonique Touvain : Khoomei, Sygyt, Kargyraa et Harmoniques de la Steppe",
        slug: "tuvan-throat-singing-khoomei-sygyt-kargyraa-and-altai-steppe-harmonics",
        category: "music",
        tags: ["siberia", "throat-singing", "world-folk"]
    },
    {
        name: "Cumbia Colombiana: Gaita Flutes, Tambor Alegre & Caribbean Rhythms",
        nameFr: "Cumbia Colombienne : Flûtes Gaita, Tambor Alegre et Rythmes Caribéens",
        slug: "cumbia-colombiana-gaita-flutes-tambor-alegre-and-caribbean-rhythms",
        category: "music",
        tags: ["colombia", "latin-music", "percussion"]
    },
    {
        name: "Rebetiko: Greek Underground Rembetika, Bouzouki & Piraeus Hashish Dens",
        nameFr: "Rebetiko : Rembetika Souterrain Grec, Bouzouki et Cafés du Pirée",
        slug: "rebetiko-greek-underground-rembetika-bouzouki-and-piraeus-hashish-dens",
        category: "music",
        tags: ["greece", "urban-folk", "bouzouki"]
    },
    {
        name: "Hindustani Classical Music: Ragas, Talas, Sitar, Sarod & Gharanas",
        nameFr: "Musique Classique Hindoustanie : Ragas, Talas, Sitar, Sarod et Gharanas",
        slug: "hindustani-classical-music-ragas-talas-sitar-sarod-and-gharanas",
        category: "music",
        tags: ["india", "classical-music", "ragas"]
    }
];

const BATCH8_CINEMA_TOPICS = [
    {
        name: "Satyajit Ray: The Apu Trilogy, The Music Room & Humanist Realism",
        nameFr: "Satyajit Ray : La Trilogie d'Apu, Le Salon de Musique et Réalisme Humaniste",
        slug: "satyajit-ray-the-apu-trilogy-the-music-room-and-humanist-realism",
        category: "cinema",
        tags: ["india", "bengali-cinema", "directors"]
    },
    {
        name: "Fritz Lang: Metropolis, M, Dr. Mabuse & German Expressionist Visions",
        nameFr: "Fritz Lang : Metropolis, M le Maudit, Dr. Mabuse et Expressionnisme Allemand",
        slug: "fritz-lang-metropolis-m-dr-mabuse-and-german-expressionist-visions",
        category: "cinema",
        tags: ["expressionism", "germany", "silent-cinema"]
    },
    {
        name: "Jean Luc Godard: Breathless, Pierrot le Fou & Jump Cut Revolution",
        nameFr: "Jean-Luc Godard : À Bout de Souffle, Pierrot le Fou et Révolution du Faux Raccord",
        slug: "jean-luc-godard-breathless-pierrot-le-fou-and-jump-cut-revolution",
        category: "cinema",
        tags: ["french-new-wave", "auteur", "nouvelle-vague"]
    },
    {
        name: "Wim Wenders: Wings of Desire, Paris Texas & Cinematic Wanderlust",
        nameFr: "Wim Wenders : Les Ailes du Désir, Paris Texas et Errances Cinématographiques",
        slug: "wim-wenders-wings-of-desire-paris-texas-and-cinematic-wanderlust",
        category: "cinema",
        tags: ["new-german-cinema", "road-movie", "directors"]
    },
    {
        name: "Robert Bresson: Pickpocket, Au Hasard Balthazar & Cinematographic Purity",
        nameFr: "Robert Bresson : Pickpocket, Au Hasard Balthazar et Pureté Cinématographique",
        slug: "robert-bresson-pickpocket-au-hasard-balthazar-and-cinematographic-purity",
        category: "cinema",
        tags: ["french-cinema", "spiritual-realism", "minimalism"]
    }
];

const BATCH8_LITERATURE_TOPICS = [
    {
        name: "Milan Kundera: The Unbearable Lightness of Being, Kitsch & Czech Dissidence",
        nameFr: "Milan Kundera : L'Insoutenable Légèreté de l'Être, Kitsch et Dissidence Tchèque",
        slug: "milan-kundera-the-unbearable-lightness-of-being-kitsch-and-czech-dissidence",
        category: "literature",
        tags: ["czech-literature", "philosophy", "novel"]
    },
    {
        name: "Mikhail Bulgakov: The Master and Margarita, Woland, Behemoth & Soviet Satire",
        nameFr: "Mikhaïl Boulgakov : Le Maître et Marguerite, Woland, Béhémoth et Satire Soviétique",
        slug: "mikhail-bulgakov-the-master-and-margarita-woland-behemoth-and-soviet-satire",
        category: "literature",
        tags: ["russian-literature", "magical-realism", "satire"]
    },
    {
        name: "Thomas Mann: The Magic Mountain, Buddenbrooks & Death in Venice",
        nameFr: "Thomas Mann : La Montagne Magique, Les Buddenbrook et Mort à Venise",
        slug: "thomas-mann-the-magic-mountain-buddenbrooks-and-death-in-venice",
        category: "literature",
        tags: ["german-literature", "modernism", "nobel-laureates"]
    },
    {
        name: "Henrik Ibsen: A Doll House, Hedda Gabler, Peer Gynt & Modern Realist Drama",
        nameFr: "Henrik Ibsen : Une Maison de Poupée, Hedda Gabler, Peer Gynt et Drame Réaliste",
        slug: "henrik-ibsen-a-doll-house-hedda-gabler-peer-gynt-and-modern-realist-drama",
        category: "literature",
        tags: ["norwegian-literature", "theatre", "realism"]
    },
    {
        name: "Lu Xun: The True Story of Ah Q, Diary of a Madman & Modern Chinese Prose",
        nameFr: "Lu Xun : La Véritable Histoire d'Ah Q, Le Journal d'un Fou et Prose Chinoise",
        slug: "lu-xun-the-true-story-of-ah-q-diary-of-a-madman-and-modern-chinese-prose",
        category: "literature",
        tags: ["chinese-literature", "may-fourth", "modern-letters"]
    }
];

const BATCH8_POP_CULTURE_TOPICS = [
    {
        name: "Monster Hunter: Rathalos, Palicoes, Wyverns & Elder Dragon Ecology",
        nameFr: "Monster Hunter : Rathalos, Felynes Palicos, Wyvernes et Écologie des Dragons Anciens",
        slug: "monster-hunter-rathalos-palicoes-wyverns-and-elder-dragon-ecology",
        category: "pop-culture",
        tags: ["capcom", "action-rpg", "hunting"]
    },
    {
        name: "The Sims Franchise: Will Wright, Simlish, Plumbobs & Life Simulation",
        nameFr: "La Franchise Les Sims : Will Wright, Simlish, Plumbob et Simulation de Vie",
        slug: "the-sims-franchise-will-wright-simlish-plumbobs-and-life-simulation",
        category: "pop-culture",
        tags: ["ea", "maxis", "simulation"]
    },
    {
        name: "Persona 5: Phantom Thieves of Hearts, Joker, Morgana & Metaverse Heists",
        nameFr: "Persona 5 : Voleurs Fantômes de Cœurs, Joker, Morgana et Braquages du Métavers",
        slug: "persona-5-phantom-thieves-of-hearts-joker-morgana-and-metaverse-heists",
        category: "pop-culture",
        tags: ["atlus", "jrpg", "turn-based"]
    },
    {
        name: "Dragon Quest: Yuji Horii, Akira Toriyama Slimes & JRPG Origins",
        nameFr: "Dragon Quest : Yuji Horii, Gluants d'Akira Toriyama et Origines du JRPG",
        slug: "dragon-quest-yuji-horii-akira-toriyama-slimes-and-jrpg-origins",
        category: "pop-culture",
        tags: ["square-enix", "jrpg", "classics"]
    },
    {
        name: "Fire Emblem: Marth, Tactical Grid Battles, Permadeath & Weapon Triangle",
        nameFr: "Fire Emblem : Marth, Batailles Tactiques sur Grille, Mort Définitive et Triangle des Armes",
        slug: "fire-emblem-marth-tactical-grid-battles-permadeath-and-weapon-triangle",
        category: "pop-culture",
        tags: ["nintendo", "intelligent-systems", "tactical-rpg"]
    }
];

module.exports = {
    BATCH8_GEOGRAPHY_TOPICS,
    BATCH8_SCIENCE_TOPICS,
    BATCH8_HISTORY_TOPICS,
    BATCH8_MUSIC_TOPICS,
    BATCH8_CINEMA_TOPICS,
    BATCH8_LITERATURE_TOPICS,
    BATCH8_POP_CULTURE_TOPICS
};

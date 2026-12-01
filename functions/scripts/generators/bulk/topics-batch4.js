/**
 * topics-batch4.js
 *
 * 35 Distinctive, Globally Diverse Quiz Topics (5 per category) for Tregz Quiz Catalog.
 * Curated for unexplored natural landscapes, scientific specializations, ancient/medieval
 * empires, world folk/roots music traditions, landmark international cinema, foundational
 * world authors, and legendary gaming/pop-culture pantheons.
 */

const BATCH4_GEOGRAPHY_TOPICS = [
    {
        name: "Gal Oya National Park: Elephant Swims & Vedda Indigenous Heritage",
        nameFr: "Parc National de Gal Oya : Éléphants Nageurs et Patrimoine Vedda",
        slug: "gal-oya-national-park-elephant-swims-and-vedda-indigenous-heritage",
        category: "geography",
        tags: ["wildlife", "sri-lanka", "national-parks"]
    },
    {
        name: "Tsingy de Bemaraha: Stone Forests & Limestone Pinnacles",
        nameFr: "Tsingy de Bemaraha : Forêts de Pierre et Aiguilles Calcaires",
        slug: "tsingy-de-bemaraha-stone-forests-and-limestone-pinnacles",
        category: "geography",
        tags: ["geology", "karst", "madagascar"]
    },
    {
        name: "Skeleton Coast: Shipwrecks, Dunes & Atlantic Desert Roar",
        nameFr: "Côte des Squelettes : Épaves, Dunes et Désert de l'Atlantique",
        slug: "skeleton-coast-shipwrecks-dunes-and-atlantic-desert-roar",
        category: "geography",
        tags: ["namibia", "deserts", "coastal"]
    },
    {
        name: "Altiplano Plateau: Andean Puna, Salt Flats & Flamingo Lagoons",
        nameFr: "Plateau de l'Altiplano : Puna Andine, Salares et Lagunes de Flamants",
        slug: "altiplano-plateau-andean-puna-salt-flats-and-flamingo-lagoons",
        category: "geography",
        tags: ["plateau", "andes", "bolivia"]
    },
    {
        name: "Roraima Tepui: Tabletop Mountains, Endemic Flora & Lost Worlds",
        nameFr: "Tepuy Roraima : Montagnes Tabulaires, Flore Endémique et Mondes Perdus",
        slug: "roraima-tepui-tabletop-mountains-endemic-flora-and-lost-worlds",
        category: "geography",
        tags: ["tepui", "venezuela", "guyana"]
    }
];

const BATCH4_SCIENCE_TOPICS = [
    {
        name: "Lichenology: Symbiotic Dual Organisms, Mycobionts & Photobionts",
        nameFr: "Lichénologie : Organismes Symbiotiques Doubles, Mycobiontes et Photobiontes",
        slug: "lichenology-symbiotic-dual-organisms-mycobionts-and-photobionts",
        category: "science",
        tags: ["biology", "symbiosis", "ecology"]
    },
    {
        name: "Seismology: Tectonic Plates, Seismic Waves & Fault Dynamics",
        nameFr: "Sismologie : Plaques Tectoniques, Ondes Sismiques et Failles",
        slug: "seismology-tectonic-plates-seismic-waves-and-fault-dynamics",
        category: "science",
        tags: ["geology", "earthquakes", "geophysics"]
    },
    {
        name: "Entomology: Insect Metamorphosis, Exoskeletons & Pheromones",
        nameFr: "Entomologie : Métamorphose des Insectes, Exosquelettes et Phéromones",
        slug: "entomology-insect-metamorphosis-exoskeletons-and-pheromones",
        category: "science",
        tags: ["zoology", "insects", "biology"]
    },
    {
        name: "Oceanography: Thermohaline Circulation, Abyssal Trenches & Marine Carbon",
        nameFr: "Océanographie : Circulation Thermohaline, Fosses Abyssales et Carbone Marin",
        slug: "oceanography-thermohaline-circulation-abyssal-trenches-and-marine-carbon",
        category: "science",
        tags: ["oceans", "climate", "marine-science"]
    },
    {
        name: "Astrodynamics: Orbital Mechanics, Lagrange Points & Hohmann Transfers",
        nameFr: "Astrodynamique : Mécanique Orbitale, Points de Lagrange et Transferts de Hohmann",
        slug: "astrodynamics-orbital-mechanics-lagrange-points-and-hohmann-transfers",
        category: "science",
        tags: ["physics", "spaceflight", "orbital-mechanics"]
    }
];

const BATCH4_HISTORY_TOPICS = [
    {
        name: "Kingdom of Kush: Nubian Black Pharaohs, Meroe Pyramids & Iron",
        nameFr: "Royaume de Koush : Pharaons Noirs Nubiens, Pyramides de Méroé et Fer",
        slug: "kingdom-of-kush-nubian-black-pharaohs-meroe-pyramids-and-iron",
        category: "history",
        tags: ["nubia", "africa", "antiquity"]
    },
    {
        name: "Safavid Dynasty: Isfahan Architecture, Persian Silk & Shiite State",
        nameFr: "Dynastie Safavide : Architecture d'Ispahan, Soie Perse et État Chiite",
        slug: "safavid-dynasty-isfahan-architecture-persian-silk-and-shiite-state",
        category: "history",
        tags: ["persia", "islamic-world", "early-modern"]
    },
    {
        name: "Chola Dynasty: Tamil Naval Power, Brihadisvara & Indian Ocean Trade",
        nameFr: "Dynastie Chola : Puissance Navale Tamoule, Brihadisvara et Océan Indien",
        slug: "chola-dynasty-tamil-naval-power-brihadisvara-and-indian-ocean-trade",
        category: "history",
        tags: ["india", "tamil", "naval-history"]
    },
    {
        name: "Kievan Rus: Rurik Dynasty, Christianization & Eastern Slavs",
        nameFr: "Rous de Kiev : Dynastie Riourikide, Christianisation et Slaves Orientaux",
        slug: "kievan-rus-rurik-dynasty-christianization-and-eastern-slavs",
        category: "history",
        tags: ["eastern-europe", "medieval", "slavs"]
    },
    {
        name: "Phoenician Seafarers: Tyre Purple Dye, Biremes & Alphabet Origins",
        nameFr: "Navigateurs Phéniciens : Pourpre de Tyr, Birèmes et Origines de l'Alphabet",
        slug: "phoenician-seafarers-tyre-purple-dye-biremes-and-alphabet-origins",
        category: "history",
        tags: ["mediterranean", "antiquity", "maritime"]
    }
];

const BATCH4_MUSIC_TOPICS = [
    {
        name: "Gamelan: Javanese Metallophones, Slendro Tuning & Court Orchestras",
        nameFr: "Gamelan : Métallophones Javanais, Gammes Slendro et Orchestres Royaux",
        slug: "gamelan-javanese-metallophones-slendro-tuning-and-court-orchestras",
        category: "music",
        tags: ["indonesia", "percussion", "traditional"]
    },
    {
        name: "Tango Argentino: Astor Piazzolla, Bandoneon & Buenos Aires Milongas",
        nameFr: "Tango Argentin : Astor Piazzolla, Bandonéon et Milongas de Buenos Aires",
        slug: "tango-argentino-astor-piazzolla-bandoneon-and-buenos-aires-milongas",
        category: "music",
        tags: ["argentina", "tango", "latin"]
    },
    {
        name: "Bluegrass: Bill Monroe, Scruggs Banjo & Appalachian Harmonies",
        nameFr: "Bluegrass : Bill Monroe, Banjo de Scruggs et Harmonies des Appalaches",
        slug: "bluegrass-bill-monroe-scruggs-banjo-and-appalachian-harmonies",
        category: "music",
        tags: ["americana", "banjo", "folk"]
    },
    {
        name: "Soukous: Congolese Rumba, Franco Luambo & Sebene Guitars",
        nameFr: "Soukous : Rumba Congolaise, Franco Luambo et Guitares Sebene",
        slug: "soukous-congolese-rumba-franco-luambo-and-sebene-guitars",
        category: "music",
        tags: ["congo", "africa", "guitar"]
    },
    {
        name: "Balkan Brass: Goran Bregovic, Trubaci Trumpets & Guce Rhythms",
        nameFr: "Fanfare Balkanique : Goran Bregovic, Trompettes Trubaci et Rythmes de Guca",
        slug: "balkan-brass-goran-bregovic-trubaci-trumpets-and-guce-rhythms",
        category: "music",
        tags: ["balkans", "brass", "folk"]
    }
];

const BATCH4_CINEMA_TOPICS = [
    {
        name: "Yasujiro Ozu: Tokyo Story, Tatami Shots & Transience of Family",
        nameFr: "Yasujirō Ozu : Voyage à Tokyo, Plans Tatami et Éphémère Familial",
        slug: "yasujiro-ozu-tokyo-story-tatami-shots-and-transience-of-family",
        category: "cinema",
        tags: ["japan", "directors", "classics"]
    },
    {
        name: "Federico Fellini: 8 1/2, La Dolce Vita & Carnivalesque Dreamscapes",
        nameFr: "Federico Fellini : Huit et Demi, La Dolce Vita et Songes Carnavalesques",
        slug: "federico-fellini-8-1-2-la-dolce-vita-and-carnivalesque-dreamscapes",
        category: "cinema",
        tags: ["italy", "directors", "surrealism"]
    },
    {
        name: "Krzysztof Kieslowski: Three Colours Trilogy, The Decalogue & Ethics",
        nameFr: "Krzysztof Kieślowski : Trilogie Trois Couleurs, Le Décalogue et Éthique",
        slug: "krzysztof-kieslowski-three-colours-trilogy-the-decalogue-and-ethics",
        category: "cinema",
        tags: ["poland", "directors", "art-house"]
    },
    {
        name: "Werner Herzog: Fitzcarraldo, Aguirre & Ecstatic Truths",
        nameFr: "Werner Herzog : Fitzcarraldo, Aguirre et Vérités Extatiques",
        slug: "werner-herzog-fitzcarraldo-aguirre-and-ecstatic-truths",
        category: "cinema",
        tags: ["germany", "directors", "adventures"]
    },
    {
        name: "Michelangelo Antonioni: L'Avventura, Blow-Up & Modern Alienation",
        nameFr: "Michelangelo Antonioni : L'Avventura, Blow-Up et Aliénation Moderne",
        slug: "michelangelo-antonioni-lavventura-blow-up-and-modern-alienation",
        category: "cinema",
        tags: ["italy", "directors", "modernism"]
    }
];

const BATCH4_LITERATURE_TOPICS = [
    {
        name: "Yukio Mishima: The Temple of the Golden Pavilion & Sea of Fertility",
        nameFr: "Yukio Mishima : Le Pavillon d'Or et La Mer de la Fertilité",
        slug: "yukio-mishima-the-temple-of-the-golden-pavilion-and-sea-of-fertility",
        category: "literature",
        tags: ["japan", "novels", "post-war"]
    },
    {
        name: "Fernando Pessoa: The Book of Disquiet, Heteronyms & Lisbon Flânerie",
        nameFr: "Fernando Pessoa : Le Livre de l'Intranquillité, Hétéronymes et Flâneries de Lisbonne",
        slug: "fernando-pessoa-the-book-of-disquiet-heteronyms-and-lisbon-flanerie",
        category: "literature",
        tags: ["portugal", "poetry", "modernism"]
    },
    {
        name: "Clarice Lispector: The Passion According to G.H. & Brazilian Interior Monologues",
        nameFr: "Clarice Lispector : La Passion selon G.H. et Monologues Intérieurs Brésiliens",
        slug: "clarice-lispector-the-passion-according-to-gh-and-brazilian-interior-monologues",
        category: "literature",
        tags: ["brazil", "stream-of-consciousness", "modernism"]
    },
    {
        name: "Ismail Kadare: The General of the Dead Army & Balkan Allegory",
        nameFr: "Ismail Kadare : Le Général de l'Armée Morte et Allégories Balkaniques",
        slug: "ismail-kadare-the-general-of-the-dead-army-and-balkan-allegory",
        category: "literature",
        tags: ["albania", "balkans", "allegory"]
    },
    {
        name: "Italo Svevo: Zeno's Conscience, Psychoanalysis & Trieste Irony",
        nameFr: "Italo Svevo : La Conscience de Zeno, Psychanalyse et Ironie Triestine",
        slug: "italo-svevo-zenos-conscience-psychoanalysis-and-trieste-irony",
        category: "literature",
        tags: ["italy", "psychological", "modernism"]
    }
];

const BATCH4_POP_CULTURE_TOPICS = [
    {
        name: "Castlevania: Belmont Clan, Vampire Killer & Dracula Castle",
        nameFr: "Castlevania : Clan Belmont, Vampire Killer et Château de Dracula",
        slug: "castlevania-belmont-clan-vampire-killer-and-dracula-castle",
        category: "pop-culture",
        tags: ["video-games", "konami", "metroidvania"]
    },
    {
        name: "Metroid Franchise: Samus Aran, Chozo Ruins & Zebes Space Pirates",
        nameFr: "Franchise Metroid : Samus Aran, Ruines Chozo et Pirates de Zebes",
        slug: "metroid-franchise-samus-aran-chozo-ruins-and-zebes-space-pirates",
        category: "pop-culture",
        tags: ["video-games", "nintendo", "sci-fi"]
    },
    {
        name: "Mega Man & Capcom: Blue Bomber, Robot Masters & Dr. Wily",
        nameFr: "Mega Man et Capcom : Le Robot Bleu, Robot Masters et Dr. Wily",
        slug: "mega-man-and-capcom-blue-bomber-robot-masters-and-dr-wily",
        category: "pop-culture",
        tags: ["video-games", "capcom", "platformer"]
    },
    {
        name: "Street Fighter: Hadouken, Ryu, Ken & World Warrior Tournaments",
        nameFr: "Street Fighter : Hadouken, Ryu, Ken et Tournois World Warrior",
        slug: "street-fighter-hadouken-ryu-ken-and-world-warrior-tournaments",
        category: "pop-culture",
        tags: ["fighting-games", "capcom", "arcade"]
    },
    {
        name: "Silent Hill: Foggy Streets, Pyramid Head & Psychological Horror",
        nameFr: "Silent Hill : Rues Brumeuses, Pyramid Head et Horreur Psychologique",
        slug: "silent-hill-foggy-streets-pyramid-head-and-psychological-horror",
        category: "pop-culture",
        tags: ["survival-horror", "konami", "cult"]
    }
];

module.exports = {
    BATCH4_GEOGRAPHY_TOPICS,
    BATCH4_SCIENCE_TOPICS,
    BATCH4_HISTORY_TOPICS,
    BATCH4_MUSIC_TOPICS,
    BATCH4_CINEMA_TOPICS,
    BATCH4_LITERATURE_TOPICS,
    BATCH4_POP_CULTURE_TOPICS
};

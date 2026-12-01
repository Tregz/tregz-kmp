/**
 * topics-batch6.js
 *
 * 35 Distinctive, Globally Diverse Quiz Topics (5 per category) for Tregz Quiz Catalog.
 * Curated for geological extremes, specialized biological disciplines, ancient non-Western empires,
 * global folk traditions, international auteur cinema, varied Nobel literature, and classic gaming icons.
 */

const BATCH6_GEOGRAPHY_TOPICS = [
    {
        name: "Pamir Mountains: Roof of the World, High Passes & Glacial Valleys",
        nameFr: "Monts Pamir : Toit du Monde, Cols d'Altitude et Vallées Glaciaires",
        slug: "pamir-mountains-roof-of-the-world-high-passes-and-glacial-valleys",
        category: "geography",
        tags: ["central-asia", "mountains", "glaciers"]
    },
    {
        name: "Bungle Bungles: Purnululu Beehive Sandstone Domes & Gorges",
        nameFr: "Bungle Bungles : Cônes de Grès en Ruches de Purnululu et Gorges",
        slug: "bungle-bungles-purnululu-beehive-sandstone-domes-and-gorges",
        category: "geography",
        tags: ["australia", "landforms", "geology"]
    },
    {
        name: "Apostle Islands: Lake Superior Sea Caves, Lighthouses & Sandspits",
        nameFr: "Îles des Apôtres : Grottes Marines du Lac Supérieur et Phares",
        slug: "apostle-islands-lake-superior-sea-caves-lighthouses-and-sandspits",
        category: "geography",
        tags: ["great-lakes", "islands", "caves"]
    },
    {
        name: "Bardenas Reales: Navarre Badlands, Clay Plateaus & Desert Chimneys",
        nameFr: "Bardenas Reales : Badlands de Navarre, Plateaux d'Argile et Cheminées",
        slug: "bardenas-reales-navarre-badlands-clay-plateaus-and-desert-chimneys",
        category: "geography",
        tags: ["spain", "badlands", "deserts"]
    },
    {
        name: "Deception Island: Antarctic Caldera, Black Ash Beaches & Geothermal Bays",
        nameFr: "Île de la Déception : Caldeira Antarctique, Cendres Noires et Baies Thermales",
        slug: "deception-island-antarctic-caldera-black-ash-beaches-and-geothermal-bays",
        category: "geography",
        tags: ["antarctica", "volcanoes", "caldera"]
    }
];

const BATCH6_SCIENCE_TOPICS = [
    {
        name: "Ornithology: Avian Flight Mechanics, Plumage & Migration Navigation",
        nameFr: "Ornithologie : Mécanique du Vol Aviaire, Plumage et Migration",
        slug: "ornithology-avian-flight-mechanics-plumage-and-migration-navigation",
        category: "science",
        tags: ["zoology", "birds", "biology"]
    },
    {
        name: "Speleology: Karst Cave Systems, Stalactites & Subterranean Hydrology",
        nameFr: "Spéléologie : Systèmes Karstiques, Stalactites et Hydrologie Souterraine",
        slug: "speleology-karst-cave-systems-stalactites-and-subterranean-hydrology",
        category: "science",
        tags: ["geology", "caves", "hydrology"]
    },
    {
        name: "Dendrochronology: Tree Rings, Crossdating & Paleoclimate Reconstruction",
        nameFr: "Dendrochronologie : Cernes d'Arbres, Interdatation et Climats Passés",
        slug: "dendrochronology-tree-rings-crossdating-and-paleoclimate-reconstruction",
        category: "science",
        tags: ["botany", "climate", "dating"]
    },
    {
        name: "Fluid Dynamics: Navier-Stokes Equations, Turbulence & Boundary Layers",
        nameFr: "Dynamique des Fluides : Équations de Navier-Stokes, Turbulence et Couches Limites",
        slug: "fluid-dynamics-navier-stokes-equations-turbulence-and-boundary-layers",
        category: "science",
        tags: ["physics", "fluids", "mathematics"]
    },
    {
        name: "Microbiology: Extremophile Archaea, Biofilms & Gram Staining",
        nameFr: "Microbiologie : Archées Extrémophiles, Biofilms et Coloration de Gram",
        slug: "microbiology-extremophile-archaea-biofilms-and-gram-staining",
        category: "science",
        tags: ["microbiology", "bacteria", "cells"]
    }
];

const BATCH6_HISTORY_TOPICS = [
    {
        name: "Kingdom of Zimbabwe: Great Enclosure Stone Walls & Monomotapa",
        nameFr: "Royaume du Zimbabwe : Murailles du Grand Zimbabwe et Monomotapa",
        slug: "kingdom-of-zimbabwe-great-enclosure-stone-walls-and-monomotapa",
        category: "history",
        tags: ["africa", "medieval", "architecture"]
    },
    {
        name: "Elamite Civilization: Susa, Ziggurat of Chogha Zanbil & Cuneiform",
        nameFr: "Civilisation Élamite : Suse, Ziggurat de Chogha Zanbil et Cunéiforme",
        slug: "elamite-civilization-susa-ziggurat-of-chogha-zanbil-and-cuneiform",
        category: "history",
        tags: ["ancient-near-east", "antiquity", "ziggurat"]
    },
    {
        name: "Delhi Sultanate: Qutb Minar, Razia Sultana & Indo-Islamic Rule",
        nameFr: "Sultanat de Delhi : Qûtb Minâr, Razia Sultana et Pouvoir Indo-Islamique",
        slug: "delhi-sultanate-qutb-minar-razia-sultana-and-indo-islamic-rule",
        category: "history",
        tags: ["india", "middle-ages", "sultanate"]
    },
    {
        name: "Fatimid Caliphate: Al-Azhar University, Cairo Foundations & Ismailism",
        nameFr: "Califat Fatimide : Université Al-Azhar, Fondation du Caire et Ismaélisme",
        slug: "fatimid-caliphate-al-azhar-university-cairo-foundations-and-ismailism",
        category: "history",
        tags: ["islamic-world", "middle-ages", "egypt"]
    },
    {
        name: "Olmec Civilization: Colossal Basalt Heads, San Lorenzo & Jade Were-Jaguars",
        nameFr: "Civilisation Olmèque : Têtes Colossales de Basalte, San Lorenzo et Jaguars de Jade",
        slug: "olmec-civilization-colossal-basalt-heads-san-lorenzo-and-jade-were-jaguars",
        category: "history",
        tags: ["mesoamerica", "pre-columbian", "olmec"]
    }
];

const BATCH6_MUSIC_TOPICS = [
    {
        name: "Polynesian Chants: Tahitian Toere Drumming, Himene & Cook Island Hura",
        nameFr: "Chants Polynésiens : Tambours Toere de Tahiti, Himene et Danses Hura",
        slug: "polynesian-chants-tahitian-toere-drumming-himene-and-cook-island-hura",
        category: "music",
        tags: ["pacific", "percussion", "vocal"]
    },
    {
        name: "Bluebeat & Rocksteady: Jamaican Sound Systems, Studio One & Alton Ellis",
        nameFr: "Bluebeat et Rocksteady : Sound Systems Jamaïcains, Studio One et Alton Ellis",
        slug: "bluebeat-and-rocksteady-jamaican-sound-systems-studio-one-and-alton-ellis",
        category: "music",
        tags: ["jamaica", "ska", "roots"]
    },
    {
        name: "Irish Traditional Music: Uilleann Pipes, Bodhran Rhythms & Session Reels",
        nameFr: "Musique Traditionnelle Irlandaise : Uilleann Pipes, Bodhrán et Reels",
        slug: "irish-traditional-music-uilleann-pipes-bodhran-rhythms-and-session-reels",
        category: "music",
        tags: ["ireland", "celtic", "folk"]
    },
    {
        name: "Highlife: Ghanaian Brass Bands, E.T. Mensah & Palm-Wine Guitars",
        nameFr: "Highlife : Fanfares Ghanéennes, E.T. Mensah et Guitares Palm-Wine",
        slug: "highlife-ghanaian-brass-bands-et-mensah-and-palm-wine-guitars",
        category: "music",
        tags: ["ghana", "west-africa", "brass"]
    },
    {
        name: "Gagaku: Japanese Imperial Court Orchestras, Sho Mouth Organs & Bugaku",
        nameFr: "Gagaku : Orchestres de la Cour Impériale du Japon, Orgues Sho et Bugaku",
        slug: "gagaku-japanese-imperial-court-orchestras-sho-mouth-organs-and-bugaku",
        category: "music",
        tags: ["japan", "court-music", "traditional"]
    }
];

const BATCH6_CINEMA_TOPICS = [
    {
        name: "Abderrahmane Sissako: Timbuktu, Waiting for Happiness & Mauritanian Poetics",
        nameFr: "Abderrahmane Sissako : Timbuktu, En attendant le bonheur et Poésie",
        slug: "abderrahmane-sissako-timbuktu-waiting-for-happiness-and-mauritanian-poetics",
        category: "cinema",
        tags: ["africa", "directors", "auteur"]
    },
    {
        name: "Edward Yang: Yi Yi, A Brighter Summer Day & Taiwan New Cinema",
        nameFr: "Edward Yang : Yi Yi, A Brighter Summer Day et Nouvelle Vague Taïwanaise",
        slug: "edward-yang-yi-yi-a-brighter-summer-day-and-taiwan-new-cinema",
        category: "cinema",
        tags: ["taiwan", "directors", "new-wave"]
    },
    {
        name: "Chantal Akerman: Jeanne Dielman, Domestic Rituals & Feminist Cinema",
        nameFr: "Chantal Akerman : Jeanne Dielman, Rituels Domestiques et Cinéma Féministe",
        slug: "chantal-akerman-jeanne-dielman-domestic-rituals-and-feminist-cinema",
        category: "cinema",
        tags: ["belgium", "feminist-film", "directors"]
    },
    {
        name: "Max Ophuls: The Earrings of Madame de, Tracking Shots & Vienna Romance",
        nameFr: "Max Ophüls : Madame de..., Mouvements d'Appareil et Romantisme Viennois",
        slug: "max-ophuls-the-earrings-of-madame-de-tracking-shots-and-vienna-romance",
        category: "cinema",
        tags: ["french-cinema", "directors", "mise-en-scene"]
    },
    {
        name: "Shohei Imamura: The Ballad of Narayama, Vengeance is Mine & Palme d'Or",
        nameFr: "Shōhei Imamura : La Ballade de Narayama, La Vengeance est à moi et Palmes",
        slug: "shohei-imamura-the-ballad-of-narayama-vengeance-is-mine-and-palme-dor",
        category: "cinema",
        tags: ["japan", "directors", "palme-dor"]
    }
];

const BATCH6_LITERATURE_TOPICS = [
    {
        name: "Seamus Heaney: Death of a Naturalist, Bog Poems & Nobel Irish Verse",
        nameFr: "Seamus Heaney : Mort d'un Naturaliste, Poèmes des Tourbières et Nobel",
        slug: "seamus-heaney-death-of-a-naturalist-bog-poems-and-nobel-irish-verse",
        category: "literature",
        tags: ["ireland", "poetry", "nobel"]
    },
    {
        name: "Nadine Gordimer: July's People, Burger's Daughter & Apartheid Conscience",
        nameFr: "Nadine Gordimer : Le Peuple de Juillet, La Fille de Burger et Conscience",
        slug: "nadine-gordimer-julys-people-burgers-daughter-and-apartheid-conscience",
        category: "literature",
        tags: ["south-africa", "nobel", "novels"]
    },
    {
        name: "Halldor Laxness: Independent People, Salka Valka & Icelandic Epics",
        nameFr: "Halldór Laxness : Gens Indépendants, Salka Valka et Épopées Islandaises",
        slug: "halldor-laxness-independent-people-salka-valka-and-icelandic-epics",
        category: "literature",
        tags: ["iceland", "nobel", "sagas"]
    },
    {
        name: "Patrick White: Voss, Riders in the Chariot & Australian Desert Mysticism",
        nameFr: "Patrick White : Voss, Le Char des Élus et Mysticisme Australien",
        slug: "patrick-white-voss-riders-in-the-chariot-and-australian-desert-mysticism",
        category: "literature",
        tags: ["australia", "nobel", "modernism"]
    },
    {
        name: "Alejo Carpentier: The Kingdom of This World & The Marvelous Real",
        nameFr: "Alejo Carpentier : Le Royaume de ce Monde et Le Réel Merveilleux",
        slug: "alejo-carpentier-the-kingdom-of-this-world-and-the-marvelous-real",
        category: "literature",
        tags: ["cuba", "magic-realism", "caribbean"]
    }
];

const BATCH6_POP_CULTURE_TOPICS = [
    {
        name: "Gears of War: Marcus Fenix, Lancer Chainsaws & Locust Horde",
        nameFr: "Gears of War : Marcus Fenix, Tronçonneuses Lanzor et Horde Locuste",
        slug: "gears-of-war-marcus-fenix-lancer-chainsaws-and-locust-horde",
        category: "pop-culture",
        tags: ["xbox", "epic-games", "shooter"]
    },
    {
        name: "Crash Bandicoot: Naughty Dog, Wumpa Fruit & Dr. Neo Cortex",
        nameFr: "Crash Bandicoot : Naughty Dog, Fruits Wumpa et Dr Neo Cortex",
        slug: "crash-bandicoot-naughty-dog-wumpa-fruit-and-dr-neo-cortex",
        category: "pop-culture",
        tags: ["playstation", "naughty-dog", "platformer"]
    },
    {
        name: "Civilization Series: Sid Meier, Turn-Based Strategy & Hexagonal Maps",
        nameFr: "Série Civilization : Sid Meier, Stratégie au Tour par Tour et Cartes",
        slug: "civilization-series-sid-meier-turn-based-strategy-and-hexagonal-maps",
        category: "pop-culture",
        tags: ["strategy", "4x", "pc-gaming"]
    },
    {
        name: "Banjo-Kazooie: Rareware N64 Duo, Jiggies & Gruntilda Castle",
        nameFr: "Banjo-Kazooie : Duo N64 de Rareware, Pièces de Puzzle et Gruntilda",
        slug: "banjo-kazooie-rareware-n64-duo-jiggies-and-gruntilda-castle",
        category: "pop-culture",
        tags: ["n64", "rare", "platformer"]
    },
    {
        name: "SimCity & Maxis: Will Wright, Urban Zoning & RCI Grid Simulators",
        nameFr: "SimCity et Maxis : Will Wright, Zonage Urbain et Simulateurs RCI",
        slug: "simcity-and-maxis-will-wright-urban-zoning-and-rci-grid-simulators",
        category: "pop-culture",
        tags: ["simulation", "maxis", "pc-gaming"]
    }
];

module.exports = {
    BATCH6_GEOGRAPHY_TOPICS,
    BATCH6_SCIENCE_TOPICS,
    BATCH6_HISTORY_TOPICS,
    BATCH6_MUSIC_TOPICS,
    BATCH6_CINEMA_TOPICS,
    BATCH6_LITERATURE_TOPICS,
    BATCH6_POP_CULTURE_TOPICS
};

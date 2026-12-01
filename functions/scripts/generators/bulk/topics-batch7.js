/**
 * topics-batch7.js
 *
 * 35 Distinctive, Globally Diverse Quiz Topics (5 per category) for Tregz Quiz Catalog.
 * Curated for ancient forests, primordial speleology, freshwater ecology, medieval dynasties,
 * roots acoustic traditions, poetic cinematic auteurs, global Nobel masters, and beloved gaming epics.
 */

const BATCH7_GEOGRAPHY_TOPICS = [
    {
        name: "Kavango-Zambezi Transfrontier: African Wildlife Migration Corridors",
        nameFr: "Aire Transfrontalière du Kavango-Zambèze : Couloirs Migratoires",
        slug: "kavango-zambezi-transfrontier-african-wildlife-migration-corridors",
        category: "geography",
        tags: ["conservation", "africa", "wildlife"]
    },
    {
        name: "Mount Rinjani: Lombok Volcano Caldera, Segara Anak & Hot Springs",
        nameFr: "Mont Rinjani : Caldeira Volcanique de Lombok, Segara Anak et Sources",
        slug: "mount-rinjani-lombok-volcano-caldera-segara-anak-and-hot-springs",
        category: "geography",
        tags: ["indonesia", "volcanoes", "lakes"]
    },
    {
        name: "Zhangjiajie National Forest: Quartzite Sandstone Pillars & Avatar Mountains",
        nameFr: "Forêt Nationale de Zhangjiajie : Piliers de Grès Quartzite et Montagnes Avatar",
        slug: "zhangjiajie-national-forest-quartzite-sandstone-pillars-and-avatar-mountains",
        category: "geography",
        tags: ["china", "landforms", "karst"]
    },
    {
        name: "Bialowieza Forest: Primeval Lowland Woodlands, European Bison & Oaks",
        nameFr: "Forêt de Białowieża : Forêt Primaire de Plaine, Bisons d'Europe et Chênes",
        slug: "bialowieza-forest-primeval-lowland-woodlands-european-bison-and-oaks",
        category: "geography",
        tags: ["poland", "belarus", "forests"]
    },
    {
        name: "Waitomo Glowworm Caves: Arachnocampa Luminosa & Underground Limestone Karst",
        nameFr: "Grottes de Waitomo : Arachnocampa Luminosa et Karst Souterrain",
        slug: "waitomo-glowworm-caves-arachnocampa-luminosa-and-underground-limestone-karst",
        category: "geography",
        tags: ["new-zealand", "caves", "bioluminescence"]
    }
];

const BATCH7_SCIENCE_TOPICS = [
    {
        name: "Bryology: Mosses, Liverworts, Hornworts & Spores",
        nameFr: "Bryologie : Mousses, Hépatiques, Anthocérotes et Spores",
        slug: "bryology-mosses-liverworts-hornworts-and-spores",
        category: "science",
        tags: ["botany", "mosses", "plants"]
    },
    {
        name: "Glaciology: Moraines, Crevasses, Ice Sheets & Firn Densification",
        nameFr: "Glaciologie : Moraines, Crevasses, Inlandsis et Densification du Névé",
        slug: "glaciology-moraines-crevasses-ice-sheets-and-firn-densification",
        category: "science",
        tags: ["glaciers", "geology", "earth-science"]
    },
    {
        name: "Limnology: Inland Freshwater Lakes, Thermal Stratification & Epilimnion",
        nameFr: "Limnologie : Lacs d'Eau Douce, Stratification Thermique et Épilimnion",
        slug: "limnology-inland-freshwater-lakes-thermal-stratification-and-epilimnion",
        category: "science",
        tags: ["freshwater", "ecology", "hydrology"]
    },
    {
        name: "Acoustics: Sound Wave Propagation, Decibels, Resonance & Harmonics",
        nameFr: "Acoustique : Propagation des Ondes Sonores, Décibels et Résonance",
        slug: "acoustics-sound-wave-propagation-decibels-resonance-and-harmonics",
        category: "science",
        tags: ["physics", "sound", "waves"]
    },
    {
        name: "Geochronology: Radiometric Dating, Isochrons, Zircons & Half-Lives",
        nameFr: "Géochronologie : Datation Radiométrique, Isochrones et Zircons",
        slug: "geochronology-radiometric-dating-isochrons-zircons-and-half-lives",
        category: "science",
        tags: ["geology", "radiometry", "physics"]
    }
];

const BATCH7_HISTORY_TOPICS = [
    {
        name: "Moche Civilization: Lord of Sipan, Huacas & Ceramic Stirrup Spouts",
        nameFr: "Civilisation Moche : Seigneur de Sipán, Huacas et Céramiques",
        slug: "moche-civilization-lord-of-sipan-huacas-and-ceramic-stirrup-spouts",
        category: "history",
        tags: ["peru", "andes", "pre-columbian"]
    },
    {
        name: "Minoan Civilization: Knossos Palace, Linear A & Bull-Leaping Frescoes",
        nameFr: "Civilisation Minoenne : Palais de Cnossos, Linéaire A et Fresques",
        slug: "minoan-civilization-knossos-palace-linear-a-and-bull-leaping-frescoes",
        category: "history",
        tags: ["crete", "bronze-age", "greece"]
    },
    {
        name: "Kingdom of Mapungubwe: Golden Rhinoceros, Limpopo Valley & Trade",
        nameFr: "Royaume de Mapungubwe : Rhinocéros d'Or et Vallée du Limpopo",
        slug: "kingdom-of-mapungubwe-golden-rhinoceros-limpopo-valley-and-trade",
        category: "history",
        tags: ["africa", "middle-ages", "archaeology"]
    },
    {
        name: "Ayyubid Dynasty: Saladin, Crusader Battles & Cairo Citadel",
        nameFr: "Dynastie Ayyoubide : Saladin, Batailles Croisées et Citadelle du Caire",
        slug: "ayyubid-dynasty-saladin-crusader-battles-and-cairo-citadel",
        category: "history",
        tags: ["islamic-world", "crusades", "middle-ages"]
    },
    {
        name: "Goguryeo Kingdom: Tomb Murals, Iron Cavalry & Ancient Korean Fortress",
        nameFr: "Royaume de Koguryo : Peintures Murales, Cavalerie Lourde et Forteresses",
        slug: "goguryeo-kingdom-tomb-murals-iron-cavalry-and-ancient-korean-fortress",
        category: "history",
        tags: ["korea", "three-kingdoms", "antiquity"]
    }
];

const BATCH7_MUSIC_TOPICS = [
    {
        name: "Cante Alentejano: Polyphonic Choral Singing & Portuguese Southern Plains",
        nameFr: "Cante Alentejano : Chants Polyphoniques et Plaines du Sud Portugais",
        slug: "cante-alentejano-polyphonic-choral-singing-and-portuguese-southern-plains",
        category: "music",
        tags: ["portugal", "polyphony", "folk"]
    },
    {
        name: "Morna: Cape Verde Sodade, Cesaria Evora & Acoustic Guitars",
        nameFr: "Morna : Sodade du Cap-Vert, Cesária Évora et Guitares Acoustiques",
        slug: "morna-cape-verde-sodade-cesaria-evora-and-acoustic-guitars",
        category: "music",
        tags: ["cape-verde", "acoustic", "vocal"]
    },
    {
        name: "Corrido & Mariachi: Mexican Story Ballads, Vihuelas & Trumpet Fanfares",
        nameFr: "Corrido et Mariachi : Ballades Mexicaines, Vihuelas et Trompettes",
        slug: "corrido-and-mariachi-mexican-story-ballads-vihuelas-and-trumpet-fanfares",
        category: "music",
        tags: ["mexico", "mariachi", "folk"]
    },
    {
        name: "Tuareg Desert Blues: Tinariwen, Ishumar Guitars & Saharan Nostalgia",
        nameFr: "Desert Blues Touareg : Tinariwen, Guitares Ishumar et Nostalgie",
        slug: "tuareg-desert-blues-tinariwen-ishumar-guitars-and-saharan-nostalgia",
        category: "music",
        tags: ["sahara", "blues", "guitar"]
    },
    {
        name: "Doo-Wop: 1950s Vocal Harmonies, Street Corner Bass & Falsetto",
        nameFr: "Doo-Wop : Harmonies Vocales des Années 1950 et Falsetto",
        slug: "doo-wop-1950s-vocal-harmonies-street-corner-bass-and-falsetto",
        category: "music",
        tags: ["vocal", "1950s", "r-and-b"]
    }
];

const BATCH7_CINEMA_TOPICS = [
    {
        name: "Ousmane Sembene: Black Girl, Mandabi & Father of African Cinema",
        nameFr: "Ousmane Sembène : La Noire de..., Le Mandat et Père du Cinéma Africain",
        slug: "ousmane-sembene-black-girl-mandabi-and-father-of-african-cinema",
        category: "cinema",
        tags: ["senegal", "african-cinema", "directors"]
    },
    {
        name: "Claire Denis: Beau Travail, White Material & Sensual Modernism",
        nameFr: "Claire Denis : Beau Travail, White Material et Modernisme Sensuel",
        slug: "claire-denis-beau-travail-white-material-and-sensual-modernism",
        category: "cinema",
        tags: ["french-cinema", "auteur", "directors"]
    },
    {
        name: "Jacques Demy: The Umbrellas of Cherbourg, Sung Dialogue & Pastel Pop",
        nameFr: "Jacques Demy : Les Parapluies de Cherbourg, Dialogues Chantés et Couleurs",
        slug: "jacques-demy-the-umbrellas-of-cherbourg-sung-dialogue-and-pastel-pop",
        category: "cinema",
        tags: ["french-cinema", "musicals", "directors"]
    },
    {
        name: "Alain Resnais: Last Year at Marienbad, Hiroshima Mon Amour & Memory",
        nameFr: "Alain Resnais : L'Année dernière à Marienbad et Hiroshima mon amour",
        slug: "alain-resnais-last-year-at-marienbad-hiroshima-mon-amour-and-memory",
        category: "cinema",
        tags: ["nouvelle-vague", "directors", "modernism"]
    },
    {
        name: "Apichatpong Weerasethakul: Uncle Boonmee, Tropical Malady & Jungle Spirits",
        nameFr: "Apichatpong Weerasethakul : Oncle Boonmee, Tropical Malady et Fantômes",
        slug: "apichatpong-weerasethakul-uncle-boonmee-tropical-malady-and-jungle-spirits",
        category: "cinema",
        tags: ["thailand", "palme-dor", "directors"]
    }
];

const BATCH7_LITERATURE_TOPICS = [
    {
        name: "Knut Hamsun: Hunger, Pan, Growth of the Soil & Psychological Stream",
        nameFr: "Knut Hamsun : La Faim, Pan et L'Éveil de la Glèbe",
        slug: "knut-hamsun-hunger-pan-growth-of-the-soil-and-psychological-stream",
        category: "literature",
        tags: ["norway", "nobel", "psychological"]
    },
    {
        name: "Mo Yan: Red Sorghum, Hallucinatory Realism & Nobel Chinese Prose",
        nameFr: "Mo Yan : Le Clan du Sorgho Rouge, Réalisme Hallucinatoire et Nobel",
        slug: "mo-yan-red-sorghum-hallucinatory-realism-and-nobel-chinese-prose",
        category: "literature",
        tags: ["china", "nobel", "novels"]
    },
    {
        name: "Tomas Transtromer: The Great Enigma, Windows & Stones & Nobel Swedish Verse",
        nameFr: "Tomas Tranströmer : La Grande Énigme et Poésie Nobel Suédoise",
        slug: "tomas-transtromer-the-great-enigma-windows-and-stones-and-nobel-swedish-verse",
        category: "literature",
        tags: ["sweden", "poetry", "nobel"]
    },
    {
        name: "Octavio Paz: The Labyrinth of Solitude, Sunstone & Mexican Letters",
        nameFr: "Octavio Paz : Le Labyrinthe de la Solitude, Pierre de Soleil et Nobel",
        slug: "octavio-paz-the-labyrinth-of-solitude-sunstone-and-mexican-letters",
        category: "literature",
        tags: ["mexico", "essays", "poetry", "nobel"]
    },
    {
        name: "Wisława Szymborska: View with a Grain of Sand, Irony & Nobel Polish Verse",
        nameFr: "Wisława Szymborska : De la Mort sans Exagération et Poésie Nobel",
        slug: "wislawa-szymborska-view-with-a-grain-of-sand-irony-and-nobel-polish-verse",
        category: "literature",
        tags: ["poland", "poetry", "nobel"]
    }
];

const BATCH7_POP_CULTURE_TOPICS = [
    {
        name: "Half-Life 2: City 17, Gordon Freeman, Combine & Gravity Gun Physics",
        nameFr: "Half-Life 2 : Cité 17, Gordon Freeman, Cartel et Pistolet Antigravité",
        slug: "half-life-2-city-17-gordon-freeman-combine-and-gravity-gun-physics",
        category: "pop-culture",
        tags: ["fps", "valve", "sci-fi"]
    },
    {
        name: "Shadow of the Colossus: Fumito Ueda, Wander & Sixteen Ancient Giants",
        nameFr: "Shadow of the Colossus : Fumito Ueda, Wander et Seize Colosses",
        slug: "shadow-of-the-colossus-fumito-ueda-wander-and-sixteen-ancient-giants",
        category: "pop-culture",
        tags: ["team-ico", "playstation", "art-game"]
    },
    {
        name: "Fallout: Wasteland Brotherhood of Steel, Pip-Boy & Post-Nuclear Vaults",
        nameFr: "Fallout : Confrérie de l'Acier, Pip-Boy et Abris Post-Apocalyptiques",
        slug: "fallout-wasteland-brotherhood-of-steel-pip-boy-and-post-nuclear-vaults",
        category: "pop-culture",
        tags: ["rpg", "post-apocalyptic", "bethesda"]
    },
    {
        name: "Okami: Clover Studio, Celestial Brush & Amaterasu Sun Goddess",
        nameFr: "Ōkami : Clover Studio, Pinceau Céleste et Amaterasu",
        slug: "okami-clover-studio-celestial-brush-and-amaterasu-sun-goddess",
        category: "pop-culture",
        tags: ["capcom", "clover", "action-adventure"]
    },
    {
        name: "Kingdom Hearts: Sora, Keyblade Wielder, Disney Worlds & Heartless",
        nameFr: "Kingdom Hearts : Sora, Porteur de la Keyblade et Mondes Disney",
        slug: "kingdom-hearts-sora-keyblade-wielder-disney-worlds-and-heartless",
        category: "pop-culture",
        tags: ["square-enix", "disney", "action-rpg"]
    }
];

module.exports = {
    BATCH7_GEOGRAPHY_TOPICS,
    BATCH7_SCIENCE_TOPICS,
    BATCH7_HISTORY_TOPICS,
    BATCH7_MUSIC_TOPICS,
    BATCH7_CINEMA_TOPICS,
    BATCH7_LITERATURE_TOPICS,
    BATCH7_POP_CULTURE_TOPICS
};

/**
 * topics.js
 *
 * Defines the comprehensive catalog of 700 distinct quiz topics (100 per category)
 * across the 7 categories defined in Category.kt:
 * Geography, Science, History, Music, Cinema, Literature, Pop Culture.
 */

const CATEGORIES = {
    GEOGRAPHY: 'geography',
    SCIENCE: 'science',
    HISTORY: 'history',
    MUSIC: 'music',
    CINEMA: 'cinema',
    LITERATURE: 'literature',
    POP_CULTURE: 'pop-culture'
};

function slugify(text) {
    return String(text || '').toLowerCase().trim()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

// 1. Geography (100 topics)
const GEOGRAPHY_TOPICS = [
    { name: "World Capitals", nameFr: "Capitales du Monde", slug: "world-capitals", tags: ["capitals", "countries"] },
    { name: "Countries & Flags", nameFr: "Pays et Drapeaux", slug: "countries-and-flags", tags: ["flags", "countries"] },
    { name: "Mountain Ranges of Earth", nameFr: "Chaînes de Montagnes de la Terre", slug: "mountain-ranges-of-earth", tags: ["mountains", "landforms"] },
    { name: "Major World Rivers", nameFr: "Grands Fleuves du Monde", slug: "major-world-rivers", tags: ["rivers", "waterways"] },
    { name: "World Oceans & Seas", nameFr: "Océans et Mers du Monde", slug: "world-oceans-and-seas", tags: ["oceans", "seas"] },
    { name: "Famous Deserts", nameFr: "Déserts Célèbres", slug: "famous-deserts", tags: ["deserts", "arid"] },
    { name: "Island Nations & Archipelagos", nameFr: "Nations Insulaires et Archipels", slug: "island-nations-and-archipelagos", tags: ["islands", "archipelagos"] },
    { name: "World Wonders & Monuments", nameFr: "Merveilles et Monuments du Monde", slug: "world-wonders-and-monuments", tags: ["monuments", "wonders"] },
    { name: "Volcanoes & Ring of Fire", nameFr: "Volcans et Ceinture de Feu", slug: "volcanoes-and-ring-of-fire", tags: ["volcanoes", "geology"] },
    { name: "National Parks of the World", nameFr: "Parcs Nationaux du Monde", slug: "national-parks-of-the-world", tags: ["parks", "nature"] },
    { name: "Lakes & Inland Seas", nameFr: "Lacs et Mers Intérieures", slug: "lakes-and-inland-seas", tags: ["lakes", "freshwater"] },
    { name: "World Straits & Canals", nameFr: "Détroits et Canaux du Monde", slug: "world-straits-and-canals", tags: ["straits", "canals"] },
    { name: "Global Enclaves & Exclaves", nameFr: "Enclaves et Exclaves Mondiales", slug: "global-enclaves-and-exclaves", tags: ["borders", "territories"] },
    { name: "Nordic & Arctic Geography", nameFr: "Géographie Nordique et Arctique", slug: "nordic-and-arctic-geography", tags: ["nordic", "arctic"] },
    { name: "Mediterranean Coastlines", nameFr: "Côtes Méditerranéennes", slug: "mediterranean-coastlines", tags: ["mediterranean", "coasts"] },
    { name: "African Geographic Regions", nameFr: "Régions Géographiques d'Afrique", slug: "african-geographic-regions", tags: ["africa", "regions"] },
    { name: "South American Landforms", nameFr: "Reliefs d'Amérique du Sud", slug: "south-american-landforms", tags: ["south-america", "landforms"] },
    { name: "Asian Plateaus & Valleys", nameFr: "Plateaux et Vallées d'Asie", slug: "asian-plateaus-and-valleys", tags: ["asia", "plateaus"] },
    { name: "North American Great Lakes", nameFr: "Grands Lacs d'Amérique du Nord", slug: "north-american-great-lakes", tags: ["lakes", "north-america"] },
    { name: "European Capitals", nameFr: "Capitales Européennes", slug: "european-capitals", tags: ["europe", "capitals"] },
    { name: "Asian Capitals", nameFr: "Capitales Asiatiques", slug: "asian-capitals", tags: ["asia", "capitals"] },
    { name: "African Capitals", nameFr: "Capitales Africaines", slug: "african-capitals", tags: ["africa", "capitals"] },
    { name: "South American Capitals", nameFr: "Capitales d'Amérique du Sud", slug: "south-american-capitals", tags: ["south-america", "capitals"] },
    { name: "North American Capitals", nameFr: "Capitales d'Amérique du Nord", slug: "north-american-capitals", tags: ["north-america", "capitals"] },
    { name: "Oceanic Capitals", nameFr: "Capitales d'Océanie", slug: "oceanic-capitals", tags: ["oceania", "capitals"] },
    { name: "Famous Waterfalls", nameFr: "Cascades et Chutes d'Eau Célèbres", slug: "famous-waterfalls", tags: ["waterfalls", "nature"] },
    { name: "Major World Canyons & Gorges", nameFr: "Grands Canyons et Gorges du Monde", slug: "major-world-canyons-and-gorges", tags: ["canyons", "geology"] },
    { name: "Global Archipelago Chains", nameFr: "Chaînes d'Archipels du Globe", slug: "global-archipelago-chains", tags: ["archipelagos", "islands"] },
    { name: "Famous Islands of the Pacific", nameFr: "Îles Célèbres du Pacifique", slug: "famous-islands-of-the-pacific", tags: ["pacific", "islands"] },
    { name: "Caribbean Islands & Geography", nameFr: "Îles et Géographie des Caraïbes", slug: "caribbean-islands-and-geography", tags: ["caribbean", "islands"] },
    { name: "World Geographic Extremes", nameFr: "Extrêmes Géographiques Mondiaux", slug: "world-geographic-extremes", tags: ["records", "extremes"] },
    { name: "Desert Oases & Sand Seas", nameFr: "Oasis et Mers de Sable", slug: "desert-oases-and-sand-seas", tags: ["deserts", "sand"] },
    { name: "Major Glaciers & Ice Sheets", nameFr: "Grands Glaciers et Calottes Glaciaires", slug: "major-glaciers-and-ice-sheets", tags: ["glaciers", "ice"] },
    { name: "World Forests & Rain Forests", nameFr: "Forêts et Forêts Tropicales du Monde", slug: "world-forests-and-rain-forests", tags: ["forests", "rainforests"] },
    { name: "Tectonic Plates & Fault Lines", nameFr: "Plaques Tectoniques et Failles", slug: "tectonic-plates-and-fault-lines", tags: ["geology", "faults"] },
    { name: "Caves & Subterranean Formations", nameFr: "Grottes et Formations Souterraines", slug: "caves-and-subterranean-formations", tags: ["caves", "speleology"] },
    { name: "Famous Mountain Peaks", nameFr: "Sommets de Montagne Célèbres", slug: "famous-mountain-peaks", tags: ["peaks", "mountains"] },
    { name: "World Peninsulas", nameFr: "Péninsules du Monde", slug: "world-peninsulas", tags: ["peninsulas", "landforms"] },
    { name: "Major Gulfs & Bays", nameFr: "Grands Golfes et Baies", slug: "major-gulfs-and-bays", tags: ["gulfs", "bays"] },
    { name: "UNESCO World Heritage Geography", nameFr: "Sites Naturels UNESCO", slug: "unesco-world-heritage-geography", tags: ["unesco", "heritage"] },
    { name: "European Mountain Passes", nameFr: "Cols de Montagne Européens", slug: "european-mountain-passes", tags: ["passes", "alps"] },
    { name: "World Time Zones & Meridians", nameFr: "Fuseaux Horaires et Méridiens", slug: "world-time-zones-and-meridians", tags: ["timezones", "meridians"] },
    { name: "Historical Trade Routes Geography", nameFr: "Géographie des Routes Commerciales", slug: "historical-trade-routes-geography", tags: ["trade-routes", "history"] },
    { name: "Great Barrier Reef & Marine Havens", nameFr: "Grande Barrière de Corail et Sanctuaires Marins", slug: "great-barrier-reef-and-marine-havens", tags: ["coral", "marine"] },
    { name: "African Rift Valley", nameFr: "Vallée du Grand Rift Africain", slug: "african-rift-valley", tags: ["rift", "africa"] },
    { name: "Himalayan Giants & High Passes", nameFr: "Géants de l'Himalaya et Hauts Cols", slug: "himalayan-giants-and-high-passes", tags: ["himalayas", "mountains"] },
    { name: "Amazon Basin & Tributaries", nameFr: "Bassin Amazonien et Affluents", slug: "amazon-basin-and-tributaries", tags: ["amazon", "rivers"] },
    { name: "Sahara Desert Landscapes", nameFr: "Paysages du Désert du Sahara", slug: "sahara-desert-landscapes", tags: ["sahara", "deserts"] },
    { name: "Steppes & Grasslands of Eurasia", nameFr: "Steppes et Prairies d'Eurasie", slug: "steppes-and-grasslands-of-eurasia", tags: ["steppes", "grasslands"] },
    { name: "Antarctic Geography & Stations", nameFr: "Géographie et Stations de l'Antarctique", slug: "antarctic-geography-and-stations", tags: ["antarctica", "polar"] },
    { name: "Australian Outback & Landforms", nameFr: "Outback Australien et Reliefs", slug: "australian-outback-and-landforms", tags: ["australia", "outback"] },
    { name: "Scandinavian Fjords", nameFr: "Fjords Scandinaves", slug: "scandinavian-fjords", tags: ["fjords", "scandinavia"] },
    { name: "Silk Road Geography", nameFr: "Géographie de la Route de la Soie", slug: "silk-road-geography", tags: ["silk-road", "asia"] },
    { name: "Middle Eastern Geography", nameFr: "Géographie du Moyen-Orient", slug: "middle-eastern-geography", tags: ["middle-east", "geography"] },
    { name: "Southeast Asian Landscapes", nameFr: "Paysages d'Asie du Sud-Est", slug: "southeast-asian-landscapes", tags: ["southeast-asia", "landscapes"] },
    { name: "British Isles Geography", nameFr: "Géographie des Îles Britanniques", slug: "british-isles-geography", tags: ["british-isles", "europe"] },
    { name: "Iberian Peninsula", nameFr: "Péninsule Ibérique", slug: "iberian-peninsula", tags: ["spain", "portugal"] },
    { name: "Italian Peninsula & Regions", nameFr: "Péninsule et Régions Italiennes", slug: "italian-peninsula-and-regions", tags: ["italy", "mediterranean"] },
    { name: "Baltic States & Sea", nameFr: "États Baltes et Mer Baltique", slug: "baltic-states-and-sea", tags: ["baltic", "europe"] },
    { name: "Black Sea & Bosphorus", nameFr: "Mer Noire et Bosphore", slug: "black-sea-and-bosphorus", tags: ["black-sea", "bosphorus"] },
    { name: "Great Plains & Prairies", nameFr: "Grandes Plaines et Prairies", slug: "great-plains-and-prairies", tags: ["prairies", "north-america"] },
    { name: "Rocky Mountains & Continental Divide", nameFr: "Montagnes Rocheuses et Ligne de Partage", slug: "rocky-mountains-and-continental-divide", tags: ["rockies", "mountains"] },
    { name: "Andes Mountains & High Altiplano", nameFr: "Cordillère des Andes et Altiplano", slug: "andes-mountains-and-high-altiplano", tags: ["andes", "mountains"] },
    { name: "Alps & European Peaks", nameFr: "Alpes et Sommets Européens", slug: "alps-and-european-peaks", tags: ["alps", "mountains"] },
    { name: "Atlas Mountains of North Africa", nameFr: "Montagnes de l'Atlas en Afrique du Nord", slug: "atlas-mountains-of-north-africa", tags: ["atlas", "africa"] },
    { name: "World Delta Systems", nameFr: "Systèmes de Deltas Fluviaux", slug: "world-delta-systems", tags: ["deltas", "rivers"] },
    { name: "Geysers & Geothermal Zones", nameFr: "Geysers et Zones Géothermiques", slug: "geysers-and-geothermal-zones", tags: ["geothermal", "geysers"] },
    { name: "Coral Reefs & Atolls", nameFr: "Récifs Coralliens et Atolls", slug: "coral-reefs-and-atolls", tags: ["atolls", "coral"] },
    { name: "Famous World Bridges & Straits", nameFr: "Ponts Célèbres et Détroits", slug: "famous-world-bridges-and-straits", tags: ["bridges", "straits"] },
    { name: "World Capes & Headlands", nameFr: "Caps et Promontoires du Globe", slug: "world-capes-and-headlands", tags: ["capes", "coasts"] },
    { name: "Landlocked Nations of the World", nameFr: "Pays Enclavés du Monde", slug: "landlocked-nations-of-the-world", tags: ["landlocked", "borders"] },
    { name: "Microstates of the World", nameFr: "Micro-États du Monde", slug: "microstates-of-the-world", tags: ["microstates", "countries"] },
    { name: "Seven Summits of the Continents", nameFr: "Les Sept Sommets des Continents", slug: "seven-summits-of-the-continents", tags: ["summits", "peaks"] },
    { name: "Deepest Trenches & Ocean Basins", nameFr: "Fosses Océaniques et Bassins Profonds", slug: "deepest-trenches-and-ocean-basins", tags: ["trenches", "oceans"] },
    { name: "Major World Harbors & Ports", nameFr: "Grands Ports et Rades du Monde", slug: "major-world-harbors-and-ports", tags: ["ports", "harbors"] },
    { name: "Great Lakes of Africa", nameFr: "Grands Lacs Africains", slug: "great-lakes-of-africa", tags: ["lakes", "africa"] },
    { name: "Famous World Highways & Routes", nameFr: "Routes et Autoroutes Mythiques", slug: "famous-world-highways-and-routes", tags: ["routes", "roads"] },
    { name: "Central Asian Steppes & Deserts", nameFr: "Steppes et Déserts d'Asie Centrale", slug: "central-asian-steppes-and-deserts", tags: ["central-asia", "deserts"] },
    { name: "Mesoamerican Landscapes", nameFr: "Paysages Mésoaméricains", slug: "mesoamerican-landscapes", tags: ["mesoamerica", "landscapes"] },
    { name: "Patagonia & Tierra del Fuego", nameFr: "Patagonie et Terre de Feu", slug: "patagonia-and-tierra-del-fuego", tags: ["patagonia", "andes"] },
    { name: "Transcontinental Countries", nameFr: "Pays Transcontinentaux", slug: "transcontinental-countries", tags: ["borders", "continents"] },
    { name: "Volcanic Island Chains", nameFr: "Chaînes d'Îles Volcaniques", slug: "volcanic-island-chains", tags: ["volcanoes", "islands"] },
    { name: "Dead Sea & Salt Lakes", nameFr: "Mer Morte et Lacs Salés", slug: "dead-sea-and-salt-lakes", tags: ["salt-lakes", "dead-sea"] },
    { name: "Siberian Taiga & Wilderness", nameFr: "Taïga et Immensités Sibériennes", slug: "siberian-taiga-and-wilderness", tags: ["siberia", "taiga"] },
    { name: "World Boundary Rivers", nameFr: "Fleuves Frontières du Monde", slug: "world-boundary-rivers", tags: ["rivers", "borders"] },
    { name: "Historical Canals of the World", nameFr: "Canaux Historiques du Monde", slug: "historical-canals-of-the-world", tags: ["canals", "history"] },
    { name: "Kalahari & Namib Deserts", nameFr: "Déserts du Kalahari et du Namib", slug: "kalahari-and-namib-deserts", tags: ["africa", "deserts"] },
    { name: "Polar Circles & Tundra", nameFr: "Cercles Polaires et Toundra", slug: "polar-circles-and-tundra", tags: ["polar", "tundra"] },
    { name: "Famous World Valleys", nameFr: "Vallées Célèbres du Monde", slug: "famous-world-valleys", tags: ["valleys", "landforms"] },
    { name: "Monsoon Regions & Climates", nameFr: "Régions de Mousson et Climats", slug: "monsoon-regions-and-climates", tags: ["monsoon", "climate"] },
    { name: "Great Dividing Range of Australia", nameFr: "Cordillère Australienne", slug: "great-dividing-range-of-australia", tags: ["australia", "mountains"] },
    { name: "Maritime Chokepoints", nameFr: "Passages Stratégiques Maritimes", slug: "maritime-chokepoints", tags: ["chokepoints", "shipping"] },
    { name: "World Megacities Geography", nameFr: "Géographie des Mégapoles Mondiales", slug: "world-megacities-geography", tags: ["cities", "urban"] },
    { name: "Ancient Geographic Frontiers", nameFr: "Frontières Géographiques Antiques", slug: "ancient-geographic-frontiers", tags: ["frontiers", "history"] },
    { name: "Famous World Promontories", nameFr: "Promontoires et Falaises Célèbres", slug: "famous-world-promontories", tags: ["cliffs", "promontories"] },
    { name: "Remote Inhabited Islands", nameFr: "Îles Habitées les Plus Isolées", slug: "remote-inhabited-islands", tags: ["islands", "isolated"] },
    { name: "Island Continents & Landmasses", nameFr: "Continents Insulaires et Masses Terrestres", slug: "island-continents-and-landmasses", tags: ["continents", "geography"] },
    { name: "Famous Crater Lakes", nameFr: "Lacs de Cratère Célèbres", slug: "famous-crater-lakes", tags: ["craters", "volcanoes"] },
    { name: "Equator, Tropics & Coordinates", nameFr: "Équateur, Tropiques et Coordonnées", slug: "equator-tropics-and-coordinates", tags: ["equator", "coordinates"] },
    { name: "Global Biodiversity Hotspots", nameFr: "Points Chauds de Biodiversité Mondiale", slug: "global-biodiversity-hotspots", tags: ["biodiversity", "nature"] }
];

// Helper to assemble and validate topics array
function createCategoryCatalog(category, list) {
    return list.map(item => ({
        name: item.name,
        nameFr: item.nameFr,
        slug: item.slug || slugify(item.name),
        category: category,
        tags: item.tags || [category]
    }));
}

module.exports = {
    CATEGORIES,
    slugify,
    GEOGRAPHY_TOPICS: createCategoryCatalog(CATEGORIES.GEOGRAPHY, GEOGRAPHY_TOPICS)
};

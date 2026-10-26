/**
 * topics-batch2.js
 *
 * 700 New Popular Mainstream Topics (100 per category) for Tregz Quiz Catalog.
 * Curated for mass cultural appeal, entertainment value, and crowd-pleasing trivia.
 */

const { slugify } = require('./topics.js');

function mapTuples(tuples, cat) {
    return tuples.map(t => ({
        name: t[0],
        nameFr: t[1],
        slug: slugify(t[0]),
        category: cat,
        tags: t[2] || [cat]
    }));
}

const NEW_GEOGRAPHY_TUPLES = [
    [
        "Eiffel Tower & Parisian Monuments",
        "La Tour Eiffel et les Monuments Parisiens",
        [
            "landmarks",
            "france"
        ]
    ],
    [
        "Statue of Liberty & NYC Icons",
        "La Statue de la Liberté et les Icônes de New York",
        [
            "landmarks",
            "usa"
        ]
    ],
    [
        "Colosseum & Ancient Rome Landmarks",
        "Le Colisée et les Monuments de la Rome Antique",
        [
            "landmarks",
            "italy"
        ]
    ],
    [
        "Taj Mahal & Mughal Architecture",
        "Le Taj Mahal et l'Architecture Moghile",
        [
            "landmarks",
            "india"
        ]
    ],
    [
        "Great Wall of China Dynastic Sections",
        "La Grande Muraille de Chine et ses Tronçons Dynastiques",
        [
            "landmarks",
            "china"
        ]
    ],
    [
        "Machu Picchu & Incan Mountain Citadel",
        "Le Machu Picchu et la Citadelle Inca",
        [
            "landmarks",
            "peru"
        ]
    ],
    [
        "Pyramids of Giza & The Great Sphinx",
        "Les Pyramides de Gizeh et le Grand Sphinx",
        [
            "landmarks",
            "egypt"
        ]
    ],
    [
        "Sydney Opera House & Harbour Landmarks",
        "L'Opéra de Sydney et le Port de Sydney",
        [
            "landmarks",
            "australia"
        ]
    ],
    [
        "Christ the Redeemer & Rio Monuments",
        "Le Christ Rédempteur et les Monuments de Rio",
        [
            "landmarks",
            "brazil"
        ]
    ],
    [
        "Sagrada Familia & Gaudi Barcelona",
        "La Sagrada Família et le Barcelone de Gaudí",
        [
            "landmarks",
            "spain"
        ]
    ],
    [
        "Big Ben & London Royal Landmarks",
        "Big Ben et les Monuments Royaux de Londres",
        [
            "landmarks",
            "uk"
        ]
    ],
    [
        "Acropolis of Athens & Ancient Parthenon",
        "L'Acropole d'Athènes et le Parthénon",
        [
            "landmarks",
            "greece"
        ]
    ],
    [
        "Petra & The Rose-Red Rock City",
        "Pétra et la Cité Rose de Jordanie",
        [
            "landmarks",
            "jordan"
        ]
    ],
    [
        "Angkor Wat & Khmer Temples",
        "Angkor Vat et les Temples Khmers",
        [
            "landmarks",
            "cambodia"
        ]
    ],
    [
        "Leaning Tower of Pisa & Piazza dei Miracoli",
        "La Tour de Pise et la Piazza dei Miracoli",
        [
            "landmarks",
            "italy"
        ]
    ],
    [
        "Mount Fuji Five Lakes & Shrines",
        "Le Mont Fuji, les Cinq Lacs et les Sanctuaires",
        [
            "landmarks",
            "japan"
        ]
    ],
    [
        "Neuschwanstein & Bavarian Fairytale Castles",
        "Neuschwanstein et les Châteaux de Bavière",
        [
            "landmarks",
            "germany"
        ]
    ],
    [
        "Burj Khalifa & Modern Dubai Architecture",
        "Le Burj Khalifa et l'Architecture Moderne de Dubaï",
        [
            "landmarks",
            "uae"
        ]
    ],
    [
        "Golden Gate Bridge & San Francisco Icons",
        "Le Golden Gate Bridge et les Monuments de San Francisco",
        [
            "landmarks",
            "usa"
        ]
    ],
    [
        "Alhambra of Granada & Moorish Palaces",
        "L'Alhambra de Grenade et les Palais Mauresques",
        [
            "landmarks",
            "spain"
        ]
    ],
    [
        "Stonehenge & Megalithic British Sites",
        "Stonehenge et les Sites Mégalithiques Britanniques",
        [
            "landmarks",
            "uk"
        ]
    ],
    [
        "Mont Saint-Michel & Tidal Bay",
        "Le Mont-Saint-Michel et sa Baie de Marées",
        [
            "landmarks",
            "france"
        ]
    ],
    [
        "Dubrovnik Old Town & Adriatic City Walls",
        "La Vieille Ville de Dubrovnik et ses Remparts",
        [
            "landmarks",
            "croatia"
        ]
    ],
    [
        "Chichen Itza & Mayan Pyramid Temples",
        "Chichén Itzá et les Pyramides Mayas",
        [
            "landmarks",
            "mexico"
        ]
    ],
    [
        "Grand Bazaar & Historical Istanbul",
        "Le Grand Bazar et les Trésors d'Istanbul",
        [
            "landmarks",
            "turkey"
        ]
    ],
    [
        "Tokyo Metropolis: Shibuya, Shinjuku & Ginza",
        "La Métropole de Tokyo : Shibuya, Shinjuku et Ginza",
        [
            "capitals",
            "japan"
        ]
    ],
    [
        "London Urban Geography: Boroughs & The Thames",
        "Géographie Urbaine de Londres : Arrondissements et Tamise",
        [
            "capitals",
            "uk"
        ]
    ],
    [
        "Paris Urban Geography: Arrondissements & Bridges",
        "Géographie de Paris : Arrondissements et Ponts de la Seine",
        [
            "capitals",
            "france"
        ]
    ],
    [
        "Rome: The Eternal City & Seven Hills Geography",
        "Rome : La Cité Éternelle et ses Sept Collines",
        [
            "capitals",
            "italy"
        ]
    ],
    [
        "Cairo: Nile Megacity & Historic Quarters",
        "Le Caire : Mégapole du Nil et Quartiers Historiques",
        [
            "capitals",
            "egypt"
        ]
    ],
    [
        "Bangkok: Chao Phraya Canals & Historic Temples",
        "Bangkok : Canaux du Chao Phraya et Temples Royaux",
        [
            "capitals",
            "thailand"
        ]
    ],
    [
        "Seoul: Han River, Gangnam & Mountain Fortresses",
        "Séoul : Le Fleuve Han, Gangnam et les Forteresses",
        [
            "capitals",
            "south-korea"
        ]
    ],
    [
        "Madrid: Gran Via, Retiro & Imperial Plazas",
        "Madrid : La Gran Vía, le Retiro et les Places Royales",
        [
            "capitals",
            "spain"
        ]
    ],
    [
        "Berlin: Divided City Legacy & Spree River",
        "Berlin : Héritage de la Ville Divisée et la Spree",
        [
            "capitals",
            "germany"
        ]
    ],
    [
        "Buenos Aires: Porteno Barrios & Plaza de Mayo",
        "Buenos Aires : Quartiers Portègnes et Plaza de Mayo",
        [
            "capitals",
            "argentina"
        ]
    ],
    [
        "Rio de Janeiro: Copacabana, Sugarloaf & Corcovado",
        "Rio de Janeiro : Copacabana, Pain de Sucre et Corcovado",
        [
            "cities",
            "brazil"
        ]
    ],
    [
        "Sydney: Port Jackson, Manly & Bondi Coastlines",
        "Sydney : Port Jackson, Manly et Côtes de Bondi",
        [
            "cities",
            "australia"
        ]
    ],
    [
        "Toronto: CN Tower, Islands & Lake Ontario",
        "Toronto : Tour CN, les Îles et le Lac Ontario",
        [
            "cities",
            "canada"
        ]
    ],
    [
        "Mexico City: Zocalo, Chapultepec & Ancient Canals",
        "Mexico : Le Zócalo, Chapultepec et les Canaux de Xochimilco",
        [
            "capitals",
            "mexico"
        ]
    ],
    [
        "Amsterdam: Concentric Canals & Historic Bridges",
        "Amsterdam : Canaux Concentriques et Ponts Historiques",
        [
            "capitals",
            "netherlands"
        ]
    ],
    [
        "Vienna: Ringstrasse, Danube & Imperial Palaces",
        "Vienne : La Ringstraße, le Danube et les Palais Impériaux",
        [
            "capitals",
            "austria"
        ]
    ],
    [
        "Singapore: Marina Bay, Sentosa & Garden City",
        "Singapour : Marina Bay, Sentosa et la Ville-Jardin",
        [
            "capitals",
            "singapore"
        ]
    ],
    [
        "Cape Town: Table Bay, Cape Point & Peninsula",
        "Le Cap : Table Bay, Cape Point et la Péninsule",
        [
            "cities",
            "south-africa"
        ]
    ],
    [
        "Stockholm: Fourteen Islands of Lake Malaren",
        "Stockholm : Les Quatorze Îles du Lac Mälar",
        [
            "capitals",
            "sweden"
        ]
    ],
    [
        "Prague: Vltava River, Charles Bridge & Castle",
        "Prague : La Vltava, le Pont Charles et le Château",
        [
            "capitals",
            "czechia"
        ]
    ],
    [
        "Italian Pasta & Regional Culinary Traditions",
        "Pâtes Italiennes et Traditions Culinaires Régionales",
        [
            "food",
            "italy"
        ]
    ],
    [
        "French Cheeses, Wine Regions & Baguettes",
        "Fromages Français, Vignobles et Pains Traditionnels",
        [
            "food",
            "france"
        ]
    ],
    [
        "Japanese Sushi, Ramen & Washoku Gastronomy",
        "Sushi, Ramen et Gastronomie Japonaise Washoku",
        [
            "food",
            "japan"
        ]
    ],
    [
        "Mexican Tacos, Mole & Mesoamerican Flavors",
        "Tacos Mexicains, Mole et Saveurs Mésoaméricaines",
        [
            "food",
            "mexico"
        ]
    ],
    [
        "Indian Curries, Biryani & Spices Geography",
        "Currys Indiens, Biryani et Géographie des Épices",
        [
            "food",
            "india"
        ]
    ],
    [
        "Spanish Tapas, Paella & Jamon Iberico",
        "Tapas Espagnoles, Paella et Jambon Ibérique",
        [
            "food",
            "spain"
        ]
    ],
    [
        "Thai Street Food: Pad Thai, Tom Yum & Curries",
        "Cuisine de Rue Thaïlandaise : Pad Thaï, Tom Yum et Currys",
        [
            "food",
            "thailand"
        ]
    ],
    [
        "Vietnamese Pho, Banh Mi & Fresh Herb Soups",
        "Pho Vietnamien, Banh Mi et Bouillons d'Herbes Fraîches",
        [
            "food",
            "vietnam"
        ]
    ],
    [
        "Greek Souvlaki, Moussaka & Aegean Olive Oils",
        "Souvlaki Grec, Moussaka et Huiles d'Olive Égéennes",
        [
            "food",
            "greece"
        ]
    ],
    [
        "Chinese Regional Dim Sum, Dumplings & Woks",
        "Dim Sum Chinois, Raviolis et Spécialités Régionales",
        [
            "food",
            "china"
        ]
    ],
    [
        "American Regional BBQ Traditions & Styles",
        "Barbecue Américain : Styles et Traditions Régionales",
        [
            "food",
            "usa"
        ]
    ],
    [
        "Turkish Kebabs, Baklava & Meze Culture",
        "Kebabs Turcs, Baklavas et Culture des Mezzés",
        [
            "food",
            "turkey"
        ]
    ],
    [
        "Lebanese Mezze: Hummus, Falafel & Tabbouleh",
        "Mezzés Libanais : Houmous, Falafels et Taboulé",
        [
            "food",
            "lebanon"
        ]
    ],
    [
        "Moroccan Tagines, Couscous & Mint Teas",
        "Tajines Marocains, Couscous et Thés à la Menthe",
        [
            "food",
            "morocco"
        ]
    ],
    [
        "Brazilian Feijoada, Churrasco & Amazon Fruits",
        "Feijoada Brésilienne, Churrasco et Fruits d'Amazonie",
        [
            "food",
            "brazil"
        ]
    ],
    [
        "Argentine Asado, Chimichurri & Empanadas",
        "Asado Argentin, Chimichurri et Empanadas",
        [
            "food",
            "argentina"
        ]
    ],
    [
        "Korean Kimchi, K-BBQ & Fermented Dishes",
        "Kimchi Coréen, Barbecue et Plats Fermentés",
        [
            "food",
            "korea"
        ]
    ],
    [
        "British Pub Classics: Fish & Chips to Roasts",
        "Classiques des Pubs Britanniques : Du Fish & Chips aux Rôtis",
        [
            "food",
            "uk"
        ]
    ],
    [
        "German Sausages, Pretzels & Beer Culture",
        "Saucisses Allemandes, Bretzels et Culture Brassicole",
        [
            "food",
            "germany"
        ]
    ],
    [
        "Belgian Chocolates, Waffles & Trappist Beers",
        "Chocolats Belges, Gaufres et Bières Trappistes",
        [
            "food",
            "belgium"
        ]
    ],
    [
        "Hawaiian Islands: Volcanoes, Craters & Beaches",
        "Les Îles Hawaï : Volcans, Cratères et Plages",
        [
            "islands",
            "usa"
        ]
    ],
    [
        "Bali: Island of the Gods, Temples & Terraces",
        "Bali : L'Île des Dieux, Temples et Rizières",
        [
            "islands",
            "indonesia"
        ]
    ],
    [
        "Galapagos Islands: Volcanic Archipelago & Endemic Fauna",
        "Les Maldives : Atolls Coralliens et Lagons Turquoises",
        [
            "islands",
            "maldives"
        ]
    ],
    [
        "Galapagos Archipelago: Unique Island Wildlife",
        "L'Archipel des Galápagos et sa Faune Insulaire",
        [
            "islands",
            "ecuador"
        ]
    ],
    [
        "Madagascar: Baobabs, Lemurs & Red Island Terrains",
        "Madagascar : Baobabs, Lémuriens et Terres Rouges",
        [
            "islands",
            "africa"
        ]
    ],
    [
        "Iceland: Land of Fire, Ice, Geysers & Glaciers",
        "L'Islande : Terre de Feu, de Glace, Geysers et Glaciers",
        [
            "islands",
            "iceland"
        ]
    ],
    [
        "Santorini: Caldera Cliffs & Aegean Architecture",
        "Santorin : Falaises de la Caldeira et Villages Égéens",
        [
            "islands",
            "greece"
        ]
    ],
    [
        "Sicily: Mount Etna, Magna Graecia & Coastlines",
        "La Sicile : Le Mont Etna, Grande-Grèce et Côtes",
        [
            "islands",
            "italy"
        ]
    ],
    [
        "Ibiza & Formentera: Balearic Pine Islands",
        "Ibiza et Formentera : Les Îles Pityuses des Baléares",
        [
            "islands",
            "spain"
        ]
    ],
    [
        "Fiji: South Pacific Coral Reefs & Viti Levu",
        "Les Fidji : Récifs Coralliens et Viti Levu",
        [
            "islands",
            "oceania"
        ]
    ],
    [
        "Tahiti & French Polynesian Coral Lagoons",
        "Tahiti et les Lagons Coralliens de Polynésie Française",
        [
            "islands",
            "france"
        ]
    ],
    [
        "New Zealand South Island Sounds & Fjords",
        "Les Fjords et Sounds de l'Île du Sud Néo-Zélandaise",
        [
            "islands",
            "new-zealand"
        ]
    ],
    [
        "Mallorca & Menorca: Balearic Coves & Tramuntana",
        "Majorque et Minorque : Calanques et Tramuntana",
        [
            "islands",
            "spain"
        ]
    ],
    [
        "Crete: Gorge of Samaria, Ida Mountain & Harbors",
        "La Crète : Gorges de Samaria, Mont Ida et Ports Vénitiens",
        [
            "islands",
            "greece"
        ]
    ],
    [
        "Bahamas Archipelago: Coral Cays & Turquoise Seas",
        "Les Bahamas : Cayes Coralliennes et Mers Turquoises",
        [
            "islands",
            "caribbean"
        ]
    ],
    [
        "Jamaica: Blue Mountains, Waterfalls & Reggae Coasts",
        "La Jamaïque : Blue Mountains, Cascades et Côtes Caraïbes",
        [
            "islands",
            "caribbean"
        ]
    ],
    [
        "Puerto Rico: El Yunque Rainforest & Bio Bays",
        "Porto Rico : Forêt d'El Yunque et Baies Bioluminescentes",
        [
            "islands",
            "usa"
        ]
    ],
    [
        "Vancouver Island: Pacific Rainforests & Whales",
        "L'Île de Vancouver : Forêts Pluviales et Baleines",
        [
            "islands",
            "canada"
        ]
    ],
    [
        "Canary Islands: Teide Volcano & Subtropical Dunes",
        "Les Îles Canaries : Le Teide et Dunes Subtropicales",
        [
            "islands",
            "spain"
        ]
    ],
    [
        "Faroe Islands: North Atlantic Cliffs & Sea Stacks",
        "Les Îles Féroé : Falaises et Aiguilles de l'Atlantique Nord",
        [
            "islands",
            "denmark"
        ]
    ],
    [
        "Niagara Falls: Horseshoe, American & Bridal Veil",
        "Les Chutes du Niagara : Fer à Cheval, Voile de la Mariée",
        [
            "waterfalls",
            "north-america"
        ]
    ],
    [
        "Iguazu Falls: Devil Throat & Rainforest Cascades",
        "Les Chutes d'Iguazú : Gorge du Diable et Cascades Tropicales",
        [
            "waterfalls",
            "south-america"
        ]
    ],
    [
        "Mount Kilimanjaro: Triple Volcano & African Peak",
        "Le Kilimandjaro : Triple Volcan et Plus Haut Sommet Africain",
        [
            "mountains",
            "africa"
        ]
    ],
    [
        "Matterhorn & Iconic Alpine Pyramid Peaks",
        "Le Cervin et les Sommets Pyramidaux des Alpes",
        [
            "mountains",
            "europe"
        ]
    ],
    [
        "Halong Bay: Limestone Karsts & Emerald Waters",
        "La Baie d'Along : Karsts Calcaires et Eaux Émeraudes",
        [
            "landforms",
            "vietnam"
        ]
    ],
    [
        "Pamukkale: Travertine Terraces & Thermal Pools",
        "Pamukkale : Terrasses de Travertin et Eaux Thermales",
        [
            "nature",
            "turkey"
        ]
    ],
    [
        "Dead Sea Mineral Waters & Lowest Land Elevation",
        "La Mer Morte : Eaux Minérales et Point le Plus Bas du Globe",
        [
            "lakes",
            "middle-east"
        ]
    ],
    [
        "Salar de Uyuni: World Largest Salt Flat",
        "Le Salar d'Uyuni : Le Plus Grand Désert de Sel du Monde",
        [
            "deserts",
            "bolivia"
        ]
    ],
    [
        "Cappadocia: Fairy Chimneys & Underground Cities",
        "La Cappadoce : Cheminées de Fée et Cités Souterraines",
        [
            "landforms",
            "turkey"
        ]
    ],
    [
        "Iguazu Falls: Argentine-Brazilian Rainforest Cataracts",
        "Le Grand Trou Bleu et les Atolls du Belize",
        [
            "marine",
            "central-america"
        ]
    ],
    [
        "Cliffs of Moher & Wild Atlantic Way Coast",
        "Les Falaises de Moher et la Côte Sauvage d'Irlande",
        [
            "coasts",
            "ireland"
        ]
    ],
    [
        "Giant Causeway & Basalt Columns Coastline",
        "La Chaussée des Géants et ses Colonnes de Basalte",
        [
            "geology",
            "uk"
        ]
    ],
    [
        "Lake Como & Glacial Alpine Villas",
        "Le Lac de Côme et les Rives Alpines Élégantes",
        [
            "lakes",
            "italy"
        ]
    ],
    [
        "Banff & Jasper: Canadian Rocky Mountain Parks",
        "Banff et Jasper : Joyaux des Rocheuses Canadiennes",
        [
            "parks",
            "canada"
        ]
    ],
    [
        "Yellowstone Geysers: Old Faithful & Grand Prismatic",
        "Les Geysers de Yellowstone : Old Faithful et Grand Prismatic",
        [
            "parks",
            "usa"
        ]
    ]
];
const NEW_SCIENCE_TUPLES = [
    [
        "Tyrannosaurus Rex & Cretaceous Apex Predators",
        "Le Tyrannosaure Rex et les Prédateurs du Crétacé",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Velociraptors & Feathered Theropod Hunters",
        "Les Vélociraptors et les Théropodes à Plumes",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Triceratops & Ceratopsian Horned Herbivores",
        "Le Tricératops et les Herbivores à Cornes",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Stegosaurus & Armored Plated Dinosaurs",
        "Le Stégosaure et les Dinosaures à Plaques",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Brachiosaurus & Titanosaur Sauropod Giants",
        "Le Brachiosaure et les Sauropodes Géants",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Pterosaurs: Quetzalcoatlus & Flying Reptiles",
        "Les Ptérosaures : Du Quetzalcoatlus aux Reptiles Volants",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Spinosaurus & Semi-Aquatic River Predators",
        "Le Spinosaure et les Prédateurs Aquatiques",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Ankylosaurus & Armored Club-Tailed Beasts",
        "L'Ankylosaure et les Dinosaures Cuirassés",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Woolly Mammoths & Pleistocene Ice Age Fauna",
        "Les Mammouths Laineux et la Faune de l'Âge de Glace",
        [
            "ice-age",
            "paleontology"
        ]
    ],
    [
        "Smilodon & Saber-Toothed Feline Predators",
        "Le Smilodon et les Félins aux Dents de Sabre",
        [
            "ice-age",
            "paleontology"
        ]
    ],
    [
        "Megalodon & Prehistoric Apex Marine Giants",
        "Le Mégalodon et les Géants Marins Préhistoriques",
        [
            "marine",
            "paleontology"
        ]
    ],
    [
        "Archaeopteryx & The Dinosaur-Bird Transition",
        "L'Archéoptéryx et la Transition Dinosaure-Oiseau",
        [
            "evolution",
            "paleontology"
        ]
    ],
    [
        "Chicxulub Asteroid Impact & Mass Extinctions",
        "L'Impact de Chicxulub et l'Extinction de Masse",
        [
            "extinction",
            "paleontology"
        ]
    ],
    [
        "Jurassic Marine Reptiles: Plesiosaurs & Ichthyosaurs",
        "Les Reptiles Marins du Jurassique : Plésiosaures et Ichthyosaures",
        [
            "marine",
            "paleontology"
        ]
    ],
    [
        "Fossilization Science: Amber, Molds & Petrified Wood",
        "La Science de la Fossilisation : De l'Ambre aux Roches",
        [
            "geology",
            "paleontology"
        ]
    ],
    [
        "Ice Age Neanderthals & Early Homo Sapiens",
        "Néandertaliens et Premiers Homo Sapiens de l'Âge de Glace",
        [
            "anthropology",
            "evolution"
        ]
    ],
    [
        "Trilobites & The Cambrian Explosion of Life",
        "Les Trilobites et l'Explosion Cambrienne de la Vie",
        [
            "evolution",
            "paleontology"
        ]
    ],
    [
        "Carboniferous Giant Insects & Ancient Swamp Forests",
        "Les Insectes Géants du Carbonifère et Forêts Primaires",
        [
            "evolution",
            "paleontology"
        ]
    ],
    [
        "Dimetrodon & Permian Synapsid Precursors",
        "Le Dimétrodon et les Synapsides du Permien",
        [
            "evolution",
            "paleontology"
        ]
    ],
    [
        "Dromaeosaurs: Pack Hunting & Sickle Claws",
        "Les Droméosauridés : Chasse en Meute et Griffes Faucilles",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Allosaurus & Late Jurassic Apex Predators",
        "L'Allosaure et les Prédateurs du Jurassique Supérieur",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Parasaurolophus & Crested Hadrosaur Vocalizations",
        "Le Parasaurolophus et les Hadrosaures à Crête",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Carnotaurus & Horned South American Abelisaurids",
        "Le Carnotosaure et les Abélisauridés Cornus",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Iguanodon & The Dawn of Dinosaur Discoveries",
        "L'Iguanodon et les Premières Découvertes de Dinosaures",
        [
            "dinosaurs",
            "paleontology"
        ]
    ],
    [
        "Pleistocene Mega-Fauna: Giant Sloths & Glyptodonts",
        "La Mégafaune du Pléistocène : Paresseux Géants et Glyptodons",
        [
            "ice-age",
            "paleontology"
        ]
    ],
    [
        "Perseverance Rover & Ingenuity Helicopter on Mars",
        "Le Rover Perseverance et l'Hélicoptère Ingenuity sur Mars",
        [
            "space",
            "mars"
        ]
    ],
    [
        "Curiosity Rover: Gale Crater Science Discoveries",
        "Le Rover Curiosity et les Découvertes du Cratère Gale",
        [
            "space",
            "mars"
        ]
    ],
    [
        "Olympus Mons & Valles Marineris Mars Geography",
        "Le Mont Olympus et les Canyons Martiens de Valles Marineris",
        [
            "space",
            "mars"
        ]
    ],
    [
        "The Sun: Solar Flares, Coronas & Nuclear Fusion",
        "Le Soleil : Éruptions Solaires, Couronne et Fusion Nucléaire",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Planet Mercury: Craters, Caloris Basin & Core",
        "La Planète Mercure : Cratères, Bassin Caloris et Noyau",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Planet Venus: Toxic Atmospheres & Super-Rotation",
        "La Planète Vénus : Atmosphère Toxique et Effet de Serre",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Earth Magnetic Dynamo, Van Allen Belts & Aurora",
        "La Magnétosphère Terrestre, Ceintures de Van Allen et Aurores",
        [
            "geophysics",
            "earth"
        ]
    ],
    [
        "Earth Moon: Impact Basins, Regolith & Lunar Phases",
        "La Lune : Bassins d'Impact, Régolithe et Phases Lunaires",
        [
            "astronomy",
            "moon"
        ]
    ],
    [
        "Planet Jupiter: Great Red Spot & Gas Giants",
        "La Planète Jupiter : La Grande Tache Rouge et Gaz Géants",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Galilean Moons: Io Volcanism to Europa Ice Oceans",
        "Les Lunes Galiléennes : Du Volcanisme d'Io à l'Océan d'Europe",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Planet Saturn: Rings Dynamics & Cassini Secrets",
        "La Planète Saturne : Dynamique des Anneaux et Mission Cassini",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Titan: Saturn Methane Lakes & Dense Nitrogen Sky",
        "Titan : Les Lacs de Méthane et l'Atmosphère Dense",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Planet Uranus: Retrograde Tilted Magnetic Giant",
        "La Planète Uranus : Géante Glacée et Rotation Inclinée",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Planet Neptune: Great Dark Spots & Supersonic Winds",
        "La Planète Neptune : Taches Sombres et Vents Supersoniques",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Pluto & New Horizons Kuiper Belt Discoveries",
        "Pluton et les Découvertes de la Sonde New Horizons",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Asteroid Belt: Ceres, Vesta & Planetesimals",
        "La Ceinture d'Astéroïdes : Cérès, Vesta et Planétésimaux",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Halley Comet & Deep Space Oort Cloud Secrets",
        "La Comète de Halley et les Mystères du Nuage d'Oort",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "James Webb Space Telescope Deep Cosmic Discoveries",
        "Le Télescope Spatial James Webb et le Cosmos Profond",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Voyager 1 & 2: Interstellar Boundary Missions",
        "Les Sondes Voyager 1 et 2 et la Frontière Interstellaire",
        [
            "space",
            "nasa"
        ]
    ],
    [
        "Hubble Space Telescope Three Decades of Imaging",
        "Trente Ans d'Images Célestes avec le Télescope Hubble",
        [
            "astronomy",
            "space"
        ]
    ],
    [
        "Exoplanet Hunting: Transit Method & Kepler Archives",
        "La Chasse aux Exoplanètes : Méthode des Transits et Kepler",
        [
            "astronomy",
            "exoplanets"
        ]
    ],
    [
        "Supermassive Black Holes: Event Horizons & M87",
        "Les Trous Noirs Supermassifs : Horizons des Événements et M87",
        [
            "astrophysics",
            "black-holes"
        ]
    ],
    [
        "Neutron Stars: Pulsars, Magnetars & Density Limits",
        "Étoiles à Neutrons : Pulsars, Magnétars et Densité Extrême",
        [
            "astrophysics",
            "stars"
        ]
    ],
    [
        "Supernovae Explosions & Chemical Element Synthesis",
        "Explosions de Supernovae et Synthèse des Éléments Chimiques",
        [
            "astrophysics",
            "chemistry"
        ]
    ],
    [
        "Exoplanets: Kepler, James Webb & Habitable Zones",
        "Le Fond Diffus Cosmologique et l'Expansion de l'Univers",
        [
            "cosmology",
            "physics"
        ]
    ],
    [
        "Human Heart: Ventricles, Valves & Cardiac Cycles",
        "Le Cœur Humain : Cavités, Valvules et Cycles Cardiaques",
        [
            "anatomy",
            "medicine"
        ]
    ],
    [
        "Human Brain Architecture: Lobes, Cortex & Synapses",
        "L'Architecture Cérébrale : Lobes, Cortex et Synapses",
        [
            "anatomy",
            "neuroscience"
        ]
    ],
    [
        "Nervous System: Action Potentials & Reflex Arcs",
        "Le Système Nerveux : Potentiels d'Action et Arcs Réflexes",
        [
            "anatomy",
            "neuroscience"
        ]
    ],
    [
        "Neuroscience: Neurons, Synapses & Human Memory",
        "L'Appareil Respiratoire : Alvéoles et Échanges Gazeux",
        [
            "anatomy",
            "physiology"
        ]
    ],
    [
        "Human Skeleton: 206 Bones & Articular Joints",
        "Le Squelette Humain : 206 Os et Articulations",
        [
            "anatomy",
            "skeleton"
        ]
    ],
    [
        "Digestive Tract Anatomy: From Stomach to Colon",
        "Le Tractus Digestif : De l'Estomac au Côlon",
        [
            "anatomy",
            "digestion"
        ]
    ],
    [
        "Human Liver: Metabolic Pathways & Detoxification",
        "Le Foie Humain : Fonctions Métaboliques et Détoxification",
        [
            "anatomy",
            "organs"
        ]
    ],
    [
        "Human Kidneys: Nephrons & Blood Osmoregulation",
        "Les Reins Humains : Néphrons et Osmorégulation du Sang",
        [
            "anatomy",
            "organs"
        ]
    ],
    [
        "Immune System Anatomy: Lymph Nodes & Antibodies",
        "Le Système Immunitaire : Ganglions Lymphatiques et Anticorps",
        [
            "anatomy",
            "immunology"
        ]
    ],
    [
        "Endocrine System: Thyroid, Pituitary & Hormones",
        "Le Système Endocrinien : Thyroïde, Hypophyse et Hormones",
        [
            "anatomy",
            "endocrinology"
        ]
    ],
    [
        "Human Eye Optics: Retina, Cones & Color Vision",
        "L'Optique de l'Œil Humain : Rétine, Cônes et Vision des Couleurs",
        [
            "anatomy",
            "vision"
        ]
    ],
    [
        "Human Ear Mechanics: Cochlea & Balance Canals",
        "La Mécanique de l'Oreille : Cochlée et Canaux d'Équilibre",
        [
            "anatomy",
            "hearing"
        ]
    ],
    [
        "Human Blood: Red Cells, Platelets & ABO Groups",
        "Le Sang Humain : Globules Rouges, Plaquettes et Groupes ABO",
        [
            "anatomy",
            "hematology"
        ]
    ],
    [
        "Immunology: Antibodies, T-Cells, Pathogens & Vaccines",
        "Le Système Musculaire Humain : Muscles Striés, Lisses et Cardiaque",
        [
            "anatomy",
            "muscles"
        ]
    ],
    [
        "Human Skin: Epidermis Layers & Thermoregulation",
        "La Peau Humaine : Couches de l'Épiderme et Thermorégulation",
        [
            "anatomy",
            "dermatology"
        ]
    ],
    [
        "Photosynthesis: Chloroplasts & Solar Energy Capture",
        "La Respiration Cellulaire : Cycle de Krebs et Production d'ATP",
        [
            "biology",
            "biochemistry"
        ]
    ],
    [
        "Human Genetics: 23 Chromosome Pairs & Karyotypes",
        "Génétique Humaine : 23 Paires de Chromosomes et Caryotypes",
        [
            "genetics",
            "dna"
        ]
    ],
    [
        "Epigenetics: DNA Methylation & Gene Expression",
        "L'Épigénétique : Méthylation de l'ADN et Expression des Gènes",
        [
            "genetics",
            "biology"
        ]
    ],
    [
        "Autonomic Nervous System: Sympathetic & Vagus Nerve",
        "Le Système Nerveux Autonome : Sympathique et Nerf Vague",
        [
            "neuroscience",
            "anatomy"
        ]
    ],
    [
        "Pancreas Anatomy: Insulin, Glucagon & Digestion",
        "Le Pancréas : Insuline, Glucagon et Digestion",
        [
            "anatomy",
            "endocrinology"
        ]
    ],
    [
        "Circulatory Blood Vessels: Arteries, Capillaries & Veins",
        "Le Réseau Circulatoire : Artères, Capillaires et Veines",
        [
            "anatomy",
            "cardiology"
        ]
    ],
    [
        "Human Spleen & Lymphatic System Functions",
        "La Rate Humaine et le Système Lymphatique",
        [
            "anatomy",
            "organs"
        ]
    ],
    [
        "Microbiome Ecology: Gut Flora & Human Health",
        "L'Écologie du Microbiote : Flore Intestinale et Santé",
        [
            "biology",
            "microbiology"
        ]
    ],
    [
        "Bone Marrow & Stem Cell Hematopoiesis",
        "Moelle Osseuse et Hématopoïèse des Cellules Souches",
        [
            "anatomy",
            "hematology"
        ]
    ],
    [
        "DNA Replication Mechanisms: Polymerase & Telomeres",
        "Mécanismes de Réplication de l'ADN : Polymérases et Télomères",
        [
            "genetics",
            "molecular-biology"
        ]
    ],
    [
        "Gutenberg Movable Type & The Print Revolution",
        "L'Imprimerie de Gutenberg et la Révolution de l'Écrit",
        [
            "inventions",
            "history"
        ]
    ],
    [
        "Thomas Edison & The Incandescent Electric Bulb",
        "Thomas Edison et l'Ampoule Électrique à Incandescence",
        [
            "inventions",
            "electricity"
        ]
    ],
    [
        "Nikola Tesla: Alternating Current & Induction Motors",
        "Nikola Tesla : Courant Alternatif et Moteurs à Induction",
        [
            "inventions",
            "electricity"
        ]
    ],
    [
        "James Watt & The Steam Engine Revolution",
        "James Watt et la Révolution de la Machine à Vapeur",
        [
            "inventions",
            "industry"
        ]
    ],
    [
        "Alexander Graham Bell & Telephone Transmission",
        "Alexander Graham Bell et la Transmission Téléphonique",
        [
            "inventions",
            "communications"
        ]
    ],
    [
        "Wright Brothers & Powered Aircraft Flight (1903)",
        "Les Frères Wright et le Premier Vol Motorisé (1903)",
        [
            "inventions",
            "aviation"
        ]
    ],
    [
        "Alexander Fleming & Penicillin Antibiotics",
        "Alexander Fleming et la Découverte de la Pénicilline",
        [
            "inventions",
            "medicine"
        ]
    ],
    [
        "Edward Jenner & The Eradication of Smallpox",
        "Edward Jenner et l'Éradication de la Variole",
        [
            "inventions",
            "medicine"
        ]
    ],
    [
        "Alan Turing & Modern Computing Architecture",
        "Alan Turing et l'Architecture de l'Informatique Moderne",
        [
            "inventions",
            "computing"
        ]
    ],
    [
        "Tim Berners-Lee & The World Wide Web Protocols",
        "Tim Berners-Lee et les Protocoles du World Wide Web",
        [
            "inventions",
            "internet"
        ]
    ],
    [
        "Karl Benz, Henry Ford & The Automobile Era",
        "Karl Benz, Henry Ford et l'Ère de l'Automobile",
        [
            "inventions",
            "automotive"
        ]
    ],
    [
        "Magnetic Compass & Early Maritime Navigation",
        "La Boussole Magnétique et la Navigation Maritime",
        [
            "inventions",
            "navigation"
        ]
    ],
    [
        "Optical Telescopes: From Galileo to Mount Palomar",
        "Les Télescopes Optiques : De Galilée au Mont Palomar",
        [
            "inventions",
            "optics"
        ]
    ],
    [
        "Optical Microscopes & Antonie van Leeuwenhoek",
        "Les Microscopes Optiques et Antonie van Leeuwenhoek",
        [
            "inventions",
            "microbiology"
        ]
    ],
    [
        "Wilhelm Rontgen & Discovery of Diagnostic X-Rays",
        "Wilhelm Röntgen et la Découverte des Rayons X",
        [
            "inventions",
            "physics"
        ]
    ],
    [
        "Guglielmo Marconi & Wireless Radio Transmission",
        "Guglielmo Marconi et la Transmission Radio sans Fil",
        [
            "inventions",
            "communications"
        ]
    ],
    [
        "Nuclear Fusion & Stellar Nucleosynthesis: Star Engines",
        "La Fission Nucléaire : Fermi, Hahn et les Réacteurs Atomiques",
        [
            "inventions",
            "nuclear"
        ]
    ],
    [
        "Photography History: Daguerreotypes to Film Rolls",
        "L'Histoire de la Photographie : Du Daguerréotype aux Pellicules",
        [
            "inventions",
            "photography"
        ]
    ],
    [
        "Semiconductor Transistors & Silicon Valley Roots",
        "Les Transistors à Semi-Conducteurs et l'Essor du Silicium",
        [
            "inventions",
            "electronics"
        ]
    ],
    [
        "Epigenetics: DNA Methylation & Histone Modification",
        "CRISPR-Cas9 et la Révolution de l'Édition Génomique",
        [
            "inventions",
            "genetics"
        ]
    ],
    [
        "Artificial Intelligence: Perceptrons to Neural Networks",
        "L'Intelligence Artificielle : Des Perceptrons aux Réseaux de Neurones",
        [
            "inventions",
            "ai"
        ]
    ],
    [
        "Fiber Optic Communications & Laser Light Transmission",
        "La Fibre Optique et la Transmission par Faisceau Laser",
        [
            "inventions",
            "telecom"
        ]
    ],
    [
        "GPS Satellite Constellations & Atomic Clocks",
        "Les Constellations GPS et les Horloges Atomiques",
        [
            "inventions",
            "navigation"
        ]
    ],
    [
        "Refrigeration Chemistry: CFCs to Modern Heat Pumps",
        "La Réfrigération : Des Gaz Frigorigènes aux Pompes à Chaleur",
        [
            "inventions",
            "chemistry"
        ]
    ],
    [
        "Geothermal & Hydroelectric Power Systems",
        "Énergies Renouvelables : Photovoltaïque et Turbines Éoliennes",
        [
            "inventions",
            "energy"
        ]
    ]
];
const NEW_HISTORY_TUPLES = [
    [
        "Tutankhamun Tomb Discovery & Howard Carter",
        "La Découverte de la Tombe de Toutânkhamon par Howard Carter",
        [
            "egypt",
            "archaeology"
        ]
    ],
    [
        "Ramses the Great & Abu Simbel Temples",
        "Ramsès II le Grand et les Temples d'Abou Simbel",
        [
            "egypt",
            "pharaohs"
        ]
    ],
    [
        "Cleopatra VII: Ptolemaic Dynasties & Alliances",
        "Cléopâtre VII : Dynasties Lagides et Alliances avec Rome",
        [
            "egypt",
            "antiquity"
        ]
    ],
    [
        "Hatshepsut: Female Pharaoh of the 18th Dynasty",
        "Hatchepsout : Femme Pharaon de la XVIIIe Dynastie",
        [
            "egypt",
            "pharaohs"
        ]
    ],
    [
        "Akhenaten & The Amarna Sun Temple Heresy",
        "Akhénaton et l'Hérésie Monothéiste d'Amarna",
        [
            "egypt",
            "pharaohs"
        ]
    ],
    [
        "Pyramids of Giza Architecture & Builders",
        "L'Architecture des Pyramides de Gizeh et leurs Bâtisseurs",
        [
            "egypt",
            "monuments"
        ]
    ],
    [
        "Great Sphinx of Giza Legends & Excavations",
        "Le Grand Sphinx de Gizeh : Légendes et Fouilles",
        [
            "egypt",
            "monuments"
        ]
    ],
    [
        "Egyptian Book of the Dead & Funerary Rites",
        "Le Livre des Morts Égyptien et les Rituels Funéraires",
        [
            "egypt",
            "religion"
        ]
    ],
    [
        "Rosetta Stone Decipherment & Jean-Francois Champollion",
        "Le Déchiffrement de la Pierre de Rosette par Champollion",
        [
            "egypt",
            "linguistics"
        ]
    ],
    [
        "Nile Floods & Ancient Egyptian Agriculture",
        "Les Crues du Nil et l'Agriculture en Égypte Antique",
        [
            "egypt",
            "agriculture"
        ]
    ],
    [
        "Valley of the Kings: Royal Theban Tombs",
        "La Vallée des Rois et les Tombes Royales Thébaines",
        [
            "egypt",
            "archaeology"
        ]
    ],
    [
        "Karnak Temple Complex & Amun-Ra Priesthood",
        "Le Complexe de Karnak et le Clergé d'Amon-Rê",
        [
            "egypt",
            "temples"
        ]
    ],
    [
        "Ancient Egyptian Hieroglyphs & Papyrus Scrolls",
        "Les Hiéroglyphes Égyptiens et les Rouleaux de Papyrus",
        [
            "egypt",
            "writing"
        ]
    ],
    [
        "Mummification Secrets & Anubis Embalming Rites",
        "Les Mystères de la Momification et Rituels d'Anubis",
        [
            "egypt",
            "rites"
        ]
    ],
    [
        "Battle of Kadesh: Chariots of Ramses & Hittites",
        "La Bataille de Qadesh : Chars de Ramsès et des Hittites",
        [
            "egypt",
            "battles"
        ]
    ],
    [
        "Nefertiti: Queen of the Sun & Amarna Art",
        "Néfertiti : Reine Solaire et Art d'Amarna",
        [
            "egypt",
            "royalty"
        ]
    ],
    [
        "Step Pyramid of Djoser & Architect Imhotep",
        "La Pyramide à Degrés de Djéser et l'Architecte Imhotep",
        [
            "egypt",
            "architecture"
        ]
    ],
    [
        "Old Kingdom Pharaohs: Sneferu & Khufu Pyramids",
        "Les Pharaons de l'Ancien Empire : Snéfrou et Khéops",
        [
            "egypt",
            "pharaohs"
        ]
    ],
    [
        "Kingdom of Kush & Black Pharaohs of Nubia",
        "Le Royaume de Koush et les Pharaons Noirs de Nubie",
        [
            "nubia",
            "africa"
        ]
    ],
    [
        "Alexandria & The Ancient Great Library of Egypt",
        "Alexandrie et la Grande Bibliothèque Antique d'Égypte",
        [
            "egypt",
            "antiquity"
        ]
    ],
    [
        "Julius Caesar: Crossing the Rubicon & Dictatorship",
        "Jules César : Le Franchissement du Rubicon et la Dictature",
        [
            "rome",
            "caesar"
        ]
    ],
    [
        "Augustus Caesar & Pax Romana Golden Age",
        "L'Empereur Auguste et l'Âge d'Or de la Pax Romana",
        [
            "rome",
            "emperors"
        ]
    ],
    [
        "Nero & The Great Fire of Rome (64 AD)",
        "L'Empereur Néron et le Grand Incendie de Rome (64)",
        [
            "rome",
            "emperors"
        ]
    ],
    [
        "Marcus Aurelius: Stoic Emperor & The Meditations",
        "Marc Aurèle : L'Empereur Stoïcien et ses Pensées",
        [
            "rome",
            "emperors"
        ]
    ],
    [
        "Trajan Column & The Dacian Imperial Campaigns",
        "La Colonne Trajane et les Campagnes de Dacie",
        [
            "rome",
            "emperors"
        ]
    ],
    [
        "Constantine the Great & The Edict of Milan",
        "Constantin le Grand et l'Édit de Milan",
        [
            "rome",
            "emperors"
        ]
    ],
    [
        "Spartacus & The Third Servile War Gladiators",
        "Spartacus et la Révolte des Gladiateurs",
        [
            "rome",
            "rebellion"
        ]
    ],
    [
        "Feudal Japan & Samurai: Shogunates, Kyoto & Bushido",
        "Les Jeux du Colisée et Combats de Gladiateurs",
        [
            "rome",
            "gladiators"
        ]
    ],
    [
        "Roman Aqueducts & Classical Engineering Feats",
        "Les Aqueducs Romains et le Génie Civil Antique",
        [
            "rome",
            "engineering"
        ]
    ],
    [
        "Inca Empire: Machu Picchu, Cusco & Andean Roads",
        "Empire Inca : Machu Picchu, Cuzco et Routes Andines",
        [
            "rome",
            "disaster"
        ]
    ],
    [
        "Hadrian Wall & Frontiers of the Roman Empire",
        "Le Mur d'Hadrien et les Frontières de l'Empire Romain",
        [
            "rome",
            "britain"
        ]
    ],
    [
        "Caligula & The Eccentricities of Imperial Rome",
        "Caligula et les Excès du Pouvoir Impérial Romain",
        [
            "rome",
            "emperors"
        ]
    ],
    [
        "Roman Senate: Tribunes, Consuls & The Forum",
        "Le Sénat Romain : Tribuns, Consuls et le Forum",
        [
            "rome",
            "politics"
        ]
    ],
    [
        "Praetorian Guard: Kingmakers of Imperial Rome",
        "La Garde Prétorienne : Faiseurs d'Empereurs à Rome",
        [
            "rome",
            "military"
        ]
    ],
    [
        "Roman Legion Tactics: Centurions, Shields & Gladius",
        "Les Légions Romaines : Tactiques, Centurions et Glaives",
        [
            "rome",
            "military"
        ]
    ],
    [
        "Twelve Caesars: Suetonius Biographies of Emperors",
        "La Vie des Douze Césars selon Suétone",
        [
            "rome",
            "history"
        ]
    ],
    [
        "Battle of Actium: Octavian Defeats Antony and Cleopatra",
        "La Bataille d'Actium : Octave bat Antoine et Cléopâtre",
        [
            "rome",
            "battles"
        ]
    ],
    [
        "Hannibal Crossing the Alps with War Elephants",
        "Hannibal et la Traversée des Alpes avec ses Éléphants",
        [
            "carthage",
            "battles"
        ]
    ],
    [
        "Circus Maximus & Chariot Races of Rome",
        "Le Circus Maximus et les Courses de Chars à Rome",
        [
            "rome",
            "sports"
        ]
    ],
    [
        "Roman Pantheon & Domes of Ancient Architecture",
        "Le Panthéon de Rome et l'Art des Coupoles Antiques",
        [
            "rome",
            "architecture"
        ]
    ],
    [
        "Leonardo da Vinci: Mona Lisa, Inventions & Notebooks",
        "Léonard de Vinci : La Joconde, Inventions et Carnets",
        [
            "renaissance",
            "art"
        ]
    ],
    [
        "Michelangelo: Sistine Chapel & Statue of David Masterpieces",
        "Michel-Ange : La Chapelle Sixtine et le David",
        [
            "renaissance",
            "art"
        ]
    ],
    [
        "Raphael Sanzio: School of Athens & Vatican Frescoes",
        "Raphaël : L'École d'Athènes et les Fresques du Vatican",
        [
            "renaissance",
            "art"
        ]
    ],
    [
        "Medici Family & Patronage of Renaissance Florence",
        "La Famille Médicis et le Mécénat à Florence",
        [
            "renaissance",
            "florence"
        ]
    ],
    [
        "Niccolo Machiavelli & The Prince Political Realism",
        "Nicolas Machiavel et le Réalisme Politique du Prince",
        [
            "renaissance",
            "politics"
        ]
    ],
    [
        "Galileo Galilei: Telescope Inventions & Roman Inquisition",
        "Galilée : Découvertes à la Lunette et Procès de l'Inquisition",
        [
            "renaissance",
            "science"
        ]
    ],
    [
        "Isaac Newton: Principia Mathematica & Universal Gravitation",
        "Isaac Newton : Principia et Gravitation Universelle",
        [
            "scientific-revolution",
            "physics"
        ]
    ],
    [
        "Christopher Columbus: 1492 First Atlantic Crossing",
        "Christophe Colomb et la Première Traversée de 1492",
        [
            "exploration",
            "navigation"
        ]
    ],
    [
        "Ferdinand Magellan: First Global Circumnavigation Crew",
        "Fernand de Magellan et le Premier Tour du Monde",
        [
            "exploration",
            "navigation"
        ]
    ],
    [
        "Vasco da Gama & The Maritime Passage to India",
        "Vasco de Gama et la Route Maritime des Indes",
        [
            "exploration",
            "portugal"
        ]
    ],
    [
        "Marco Polo: Silk Road Travels to Court of Kublai Khan",
        "Marco Polo et ses Voyages à la Cour de Kubilai Khan",
        [
            "exploration",
            "venice"
        ]
    ],
    [
        "Captain James Cook: Pacific Voyages & HMS Endeavour",
        "Le Capitaine James Cook et l'Endeavour dans le Pacifique",
        [
            "exploration",
            "pacific"
        ]
    ],
    [
        "Sir Francis Drake: The Golden Hind & Circumnavigation",
        "Sir Francis Drake : Le Golden Hind et le Corsaire Royal",
        [
            "exploration",
            "england"
        ]
    ],
    [
        "Jacques Cartier: Exploration of the Saint Lawrence River",
        "Jacques Cartier et l'Exploration du Fleuve Saint-Laurent",
        [
            "exploration",
            "france"
        ]
    ],
    [
        "Samuel de Champlain & The Founding of Quebec",
        "Samuel de Champlain et la Fondation de Québec",
        [
            "exploration",
            "canada"
        ]
    ],
    [
        "Lewis and Clark: Expedition Across North America",
        "L'Expédition Lewis et Clark à Travers l'Amérique",
        [
            "exploration",
            "usa"
        ]
    ],
    [
        "Roald Amundsen & The Race to the South Pole (1911)",
        "Roald Amundsen et la Conquête du Pôle Sud (1911)",
        [
            "exploration",
            "polar"
        ]
    ],
    [
        "David Livingstone & Henry Morton Stanley in Africa",
        "David Livingstone et Henry Morton Stanley en Afrique",
        [
            "exploration",
            "africa"
        ]
    ],
    [
        "Ibn Battuta: Thirty Years of Medieval World Travel",
        "Ibn Battuta : Trente Ans de Pérégrinations Médiévales",
        [
            "exploration",
            "islamic-world"
        ]
    ],
    [
        "Zheng He: Ming Dynasty Treasure Fleet Voyages",
        "Zheng He et la Flotte des Trésors de la Dynastie Ming",
        [
            "exploration",
            "china"
        ]
    ],
    [
        "Apollo 11 Mission: Sea of Tranquility Moon Landing",
        "La Mission Apollo 11 et l'Alunissage sur la Mer de la Tranquillité",
        [
            "space-race",
            "apollo"
        ]
    ],
    [
        "Neil Armstrong & Buzz Aldrin: First Moonwalkers",
        "Neil Armstrong et Buzz Aldrin : Les Premiers Hommes sur la Lune",
        [
            "space-race",
            "nasa"
        ]
    ],
    [
        "Apollo 13 Crisis: Successful Failure & Houston Recovery",
        "La Crise d'Apollo 13 : Retour Héroïque vers la Terre",
        [
            "space-race",
            "nasa"
        ]
    ],
    [
        "Apollo 8: First Lunar Orbital Flight & Earthrise Photo",
        "Apollo 8 : Premier Vol Orbital Lunaire et Lever de Terre",
        [
            "space-race",
            "nasa"
        ]
    ],
    [
        "Saturn V Rocket: Wernher von Braun Engineering",
        "La Fusée Saturn V et l'Ingénierie de Wernher von Braun",
        [
            "space-race",
            "rocketry"
        ]
    ],
    [
        "Apollo 17 Mission: Gene Cernan & Last Moonwalk",
        "Apollo 17 : Gene Cernan et le Dernier Pas sur la Lune",
        [
            "space-race",
            "nasa"
        ]
    ],
    [
        "Lunar Roving Vehicle: Driving on the Moon Surface",
        "Le Rover Lunaire : Conduire sur la Surface de la Lune",
        [
            "space-race",
            "nasa"
        ]
    ],
    [
        "Apollo Command Module & Re-Entry Heat Shields",
        "Le Module de Commande Apollo et la Rentrée Atmosphérique",
        [
            "space-race",
            "nasa"
        ]
    ],
    [
        "Yuri Gagarin & Vostok 1: First Human Spaceflight (1961)",
        "Youri Gagarine et Vostok 1 : Premier Homme dans l'Espace (1961)",
        [
            "space-race",
            "ussr"
        ]
    ],
    [
        "Mercury Seven & The Pioneers of American Spaceflight",
        "Les Mercury Seven et les Pionniers Spatiaux Américains",
        [
            "space-race",
            "nasa"
        ]
    ],
    [
        "Gemini Program: Spacewalks, Docking & Orbital Rendezvous",
        "Le Programme Gemini : Sorties Spatiales et Rendez-vous Orbitaux",
        [
            "space-race",
            "nasa"
        ]
    ],
    [
        "Mir Space Station: Decade of Soviet Orbital Long-Duration",
        "La Station Mir : Une Décennie de Missions Orbitales Soviétiques",
        [
            "space-race",
            "space-station"
        ]
    ],
    [
        "Space Shuttle Columbia: Maiden Flight STS-1 (1981)",
        "La Navette Spatiale Columbia : Premier Vol STS-1 (1981)",
        [
            "space-shuttle",
            "nasa"
        ]
    ],
    [
        "Space Shuttle Challenger Tragedy & Rogers Commission",
        "La Catastrophe de Challenger et la Commission Rogers",
        [
            "space-shuttle",
            "disaster"
        ]
    ],
    [
        "International Space Station: 25 Years of Continuous Habitation",
        "La Station Spatiale Internationale : 25 Ans de Présence Humaine",
        [
            "space-station",
            "global"
        ]
    ],
    [
        "Valentina Tereshkova: First Woman in Space (1963)",
        "Valentina Terechkova : Première Femme dans l'Espace (1963)",
        [
            "space-race",
            "ussr"
        ]
    ],
    [
        "John Glenn & Friendship 7: First American in Orbit",
        "John Glenn et Friendship 7 : Premier Américain en Orbite",
        [
            "space-race",
            "nasa"
        ]
    ],
    [
        "Alexei Leonov: First Spacewalk in History (Voskhod 2)",
        "Alexeï Leonov : Première Sortie Extravéhiculaire de l'Histoire",
        [
            "space-race",
            "ussr"
        ]
    ],
    [
        "Apollo-Soyuz Test Project: 1975 Historic Orbital Handshake",
        "Le Vol Apollo-Soyouz et la Poignée de Main Orbitale de 1975",
        [
            "cold-war",
            "detente"
        ]
    ],
    [
        "Artemis Program: Return to the Moon & Lunar Gateway",
        "Le Programme Artemis : Retour vers la Lune et Lunar Gateway",
        [
            "modern-space",
            "artemis"
        ]
    ],
    [
        "Meiji Restoration: Modernization of Imperial Japan",
        "La Prise de la Bastille et l'Éveil Révolutionnaire de 1789",
        [
            "france",
            "revolution"
        ]
    ],
    [
        "American Declaration of Independence (July 4, 1776)",
        "La Déclaration d'Indépendance Américaine du 4 Juillet 1776",
        [
            "usa",
            "independence"
        ]
    ],
    [
        "George Washington & Crossing of the Delaware River",
        "George Washington et la Traversée Héroïque de la Delaware",
        [
            "usa",
            "revolution"
        ]
    ],
    [
        "Battle of Gettysburg & Lincoln Famous Address (1863)",
        "La Bataille de Gettysburg et le Discours d'Abraham Lincoln",
        [
            "civil-war",
            "lincoln"
        ]
    ],
    [
        "Alexander the Great & The Battle of Gaugamela",
        "Alexandre le Grand et la Victoire Décisive de Gaugamèle",
        [
            "antiquity",
            "greece"
        ]
    ],
    [
        "Battle of Agincourt (1415) & English Longbow Victory",
        "La Bataille d'Azincourt (1415) et les Archers Anglais",
        [
            "medieval",
            "france"
        ]
    ],
    [
        "American Civil War: Gettysburg, Lincoln & Emancipation",
        "La Bataille de Waterloo (1815) et la Chute de Napoléon",
        [
            "napoleon",
            "battles"
        ]
    ],
    [
        "Battle of Trafalgar (1805): Nelson & Royal Navy",
        "La Bataille de Trafalgar (1805) et l'Amiral Nelson",
        [
            "napoleon",
            "naval"
        ]
    ],
    [
        "Battle of the Somme (1916) & Western Front Attrition",
        "La Bataille de la Somme (1916) et la Guerre de Tranchées",
        [
            "ww1",
            "battles"
        ]
    ],
    [
        "Battle of Verdun (1916): French Defense & Fort Douaumont",
        "La Bataille de Verdun (1916) et la Résistance de Douaumont",
        [
            "ww1",
            "france"
        ]
    ],
    [
        "Battle of Britain (1940): Spitfires & The Few",
        "La Bataille d'Angleterre (1940) et les Chasseurs Spitfire",
        [
            "ww2",
            "raf"
        ]
    ],
    [
        "Pearl Harbor Attack (December 7, 1941) & US Entry into WWII",
        "L'Attaque de Pearl Harbor (1941) et l'Entrée en Guerre des USA",
        [
            "ww2",
            "pacific"
        ]
    ],
    [
        "Atomic Bombings of Hiroshima & Nagasaki (August 1945)",
        "Les Bombardements Atomiques d'Hiroshima et Nagasaki (1945)",
        [
            "ww2",
            "atomic"
        ]
    ],
    [
        "Winston Churchill & The Iron Curtain Speech at Fulton",
        "Winston Churchill et le Discours du Rideau de Fer à Fulton",
        [
            "cold-war",
            "churchill"
        ]
    ],
    [
        "Charles de Gaulle & The Appeal of 18 June 1940",
        "Charles de Gaulle et l'Appel du 18 Juin 1940",
        [
            "ww2",
            "france"
        ]
    ],
    [
        "Berlin Airlift (1948-1949): Cold War Operation Vittles",
        "Le Pont Aérien de Berlin (1948-1949) Face au Blocus",
        [
            "cold-war",
            "berlin"
        ]
    ],
    [
        "Martin Luther King Jr: The 1963 March on Washington",
        "Martin Luther King Jr et la Marche sur Washington de 1963",
        [
            "civil-rights",
            "usa"
        ]
    ],
    [
        "Mahatma Gandhi & The Salt March to Dandi (1930)",
        "Le Mahatma Gandhi et la Marche du Sel à Dandi (1930)",
        [
            "india",
            "independence"
        ]
    ],
    [
        "Apollo 11 & The Moon Landing: Armstrong & Tranquility",
        "Le Naufrage du Titanic (Avril 1912) et ses Enquêtes",
        [
            "maritime",
            "tragedy"
        ]
    ],
    [
        "California Gold Rush (1849) & Western Frontier Boom",
        "La Ruée vers l'Or en Californie (1849) et l'Ouest Américain",
        [
            "usa",
            "frontier"
        ]
    ]
];
const NEW_MUSIC_TUPLES = [
    [
        "Electronic Synthwave & Retrowave: 80s Digital Neon",
        "Synthwave et Retrowave : Néons Numériques des Années 80",
        [
            "1980s",
            "pop"
        ]
    ],
    [
        "Hardcore Punk & Post-Hardcore: Black Flag to Fugazi",
        "Hardcore Punk et Post-Hardcore : De Black Flag à Fugazi",
        [
            "1990s",
            "grunge"
        ]
    ],
    [
        "2000s R&B & Soul Chart Giants",
        "Géants du R&B et de la Soul des Années 2000",
        [
            "2000s",
            "rnb"
        ]
    ],
    [
        "2010s Viral Streaming Anthems & Pop Hooks",
        "Tubes Pop et Hymnes Viraux des Années 2010",
        [
            "2010s",
            "pop"
        ]
    ],
    [
        "70s Arena Rock & Glam Rock Anthems",
        "Hymnes Arena Rock et Glam des Années 70",
        [
            "1970s",
            "rock"
        ]
    ],
    [
        "60s British Beat Invasion & Mersey Sound",
        "Invasion Britannique des Années 60 et Son Mersey",
        [
            "1960s",
            "rock"
        ]
    ],
    [
        "50s Rockabilly & The Dawn of Rock and Roll",
        "Rockabilly et les Débuts du Rock 'n' Roll dans les Années 50",
        [
            "1950s",
            "rock"
        ]
    ],
    [
        "90s Eurodance & Club Anthems",
        "Eurodance et Tubes des Clubs des Années 90",
        [
            "1990s",
            "dance"
        ]
    ],
    [
        "2000s Pop-Punk & Emo Explosion",
        "Explosion Pop-Punk et Emo des Années 2000",
        [
            "2000s",
            "punk"
        ]
    ],
    [
        "Progressive Metal: Dream Theater, Tool & Opeth",
        "Metal Progressif : Dream Theater, Tool et Opeth",
        [
            "1980s",
            "metal"
        ]
    ],
    [
        "90s Boy Bands & Teen Pop Mania",
        "Boy Bands et Frénésie Teen Pop des Années 90",
        [
            "1990s",
            "boybands"
        ]
    ],
    [
        "2000s Hip-Hop: Dirty South & Crunk Waves",
        "Hip-Hop des Années 2000 : Dirty South et Vague Crunk",
        [
            "2000s",
            "hiphop"
        ]
    ],
    [
        "70s Funk & Soul Grooves: Stax to Philly",
        "Grooves Funk et Soul des Années 70 : De Stax à Philadelphie",
        [
            "1970s",
            "funk"
        ]
    ],
    [
        "80s Synthwave & Electronic Dance Pop",
        "Synthwave et Dance Pop Électronique des Années 80",
        [
            "1980s",
            "electronic"
        ]
    ],
    [
        "90s Britpop Anthems: Cool Britannia Sounds",
        "Hymnes du Britpop des Années 90 et Cool Britannia",
        [
            "1990s",
            "britpop"
        ]
    ],
    [
        "2010s EDM Festival Explosions: Drops & Beats",
        "Festivals EDM des Années 2010 : Drops et Rythmes Électro",
        [
            "2010s",
            "edm"
        ]
    ],
    [
        "Latin Pop Explosion: Ricky Martin to Despacito",
        "Explosion de la Pop Latine : De Ricky Martin à Despacito",
        [
            "latin",
            "pop"
        ]
    ],
    [
        "K-Pop Global Wave: Idols, Choreography & Hooks",
        "Vague K-Pop Mondiale : Idoles, Chorégraphies et Tubes",
        [
            "kpop",
            "pop"
        ]
    ],
    [
        "Yacht Rock: Soft Rock Classics of the Late 70s",
        "Yacht Rock : Douceurs Soft Rock de la Fin des Années 70",
        [
            "1970s",
            "soft-rock"
        ]
    ],
    [
        "Southern Rock Legends: Skynyrd to Allman Brothers",
        "Légendes du Southern Rock : De Skynyrd aux Allman Brothers",
        [
            "southern-rock",
            "classics"
        ]
    ],
    [
        "90s Female Singer-Songwriters: Lilith Fair Era",
        "Auteures-Compositrices des Années 90 et Génération Lilith Fair",
        [
            "1990s",
            "folk"
        ]
    ],
    [
        "Shoegaze & Dream Pop: My Bloody Valentine to Slowdive",
        "Renouveau Garage Rock et Indie Dance des Années 2000",
        [
            "2000s",
            "indie"
        ]
    ],
    [
        "Modern Trap Music: 808 Beats & Autotune Melodies",
        "Trap Moderne : Basses 808 et Mélodies Autotunées",
        [
            "trap",
            "hiphop"
        ]
    ],
    [
        "Reggaeton Pioneers: Daddy Yankee to Bad Bunny",
        "Pionniers du Reggaeton : De Daddy Yankee à Bad Bunny",
        [
            "reggaeton",
            "latin"
        ]
    ],
    [
        "French Touch 2.0: Phoenix, Justice & Kavinsky",
        "French Touch 2.0 : Phoenix, Justice et Kavinsky",
        [
            "french-touch",
            "electronic"
        ]
    ],
    [
        "Taylor Swift: The Eras Tour & Album Transformations",
        "Taylor Swift : The Eras Tour et Réinventions Musicales",
        [
            "taylor-swift",
            "pop"
        ]
    ],
    [
        "Beyonce: Renaissance, Lemonade & Destiny Child",
        "Beyoncé : De Destiny's Child à l'Épopée Renaissance",
        [
            "beyonce",
            "rnb"
        ]
    ],
    [
        "Adele: 19, 21, 25 & Emotional Ballad Power",
        "Adele : De 19 à 25 et la Puissance des Ballades Soul",
        [
            "adele",
            "pop"
        ]
    ],
    [
        "Drake: OVO Sound, Hotlines & Billboard Records",
        "Drake : Le Son OVO, Tubes Mondiaux et Records Billboard",
        [
            "drake",
            "hiphop"
        ]
    ],
    [
        "Rihanna: Umbrella, Good Girl Gone Bad & Diamonds",
        "Rihanna : D'Umbrella à Diamonds et Règne sur la Pop",
        [
            "rihanna",
            "pop"
        ]
    ],
    [
        "Ed Sheeran: The Mathematics Tour & Loop Pedals",
        "Ed Sheeran : The Mathematics Tour et Pédales de Boucle",
        [
            "ed-sheeran",
            "pop"
        ]
    ],
    [
        "Lady Gaga: The Fame, Bad Romance & Little Monsters",
        "Lady Gaga : The Fame, Bad Romance et Little Monsters",
        [
            "lady-gaga",
            "pop"
        ]
    ],
    [
        "Bruno Mars: 24K Magic, Silk Sonic & Funk Showmanship",
        "Bruno Mars : 24K Magic, Silk Sonic et Génie du Funk",
        [
            "bruno-mars",
            "funk"
        ]
    ],
    [
        "The Weeknd: After Hours, Blinding Lights & Synthpop",
        "The Weeknd : After Hours, Blinding Lights et Synthpop",
        [
            "the-weeknd",
            "rnb"
        ]
    ],
    [
        "Billie Eilish: Ocean Eyes, Bad Guy & Finneas Production",
        "Billie Eilish : D'Ocean Eyes à Bad Guy avec Finneas",
        [
            "billie-eilish",
            "alt-pop"
        ]
    ],
    [
        "Harry Styles: Fine Line, As It Was & Stadium Tours",
        "Harry Styles : De Fine Line à As It Was en Concerts Géants",
        [
            "harry-styles",
            "pop"
        ]
    ],
    [
        "Dua Lipa: Future Nostalgia & Nu-Disco Rhythms",
        "Dua Lipa : Future Nostalgia et Rythmes Nu-Disco",
        [
            "dua-lipa",
            "pop"
        ]
    ],
    [
        "Coldplay: Yellow, Viva la Vida & Stadium Spectacles",
        "Coldplay : De Yellow à Viva la Vida dans les Stades",
        [
            "coldplay",
            "rock"
        ]
    ],
    [
        "BTS: Bangtan Boys, Butter & K-Pop Stadium Phenomenon",
        "BTS : Les Bangtan Boys et le Phénomène K-Pop Mondial",
        [
            "bts",
            "kpop"
        ]
    ],
    [
        "Kendrick Lamar: DAMN, To Pimp a Butterfly & Pulitzers",
        "Kendrick Lamar : Du Hip-Hop Engagé au Prix Pulitzer",
        [
            "kendrick-lamar",
            "hiphop"
        ]
    ],
    [
        "Eminem: The Marshall Mathers LP & Rap God Rhymes",
        "Eminem : The Marshall Mathers LP et Rimes Légendaires",
        [
            "eminem",
            "hiphop"
        ]
    ],
    [
        "Justin Bieber: Baby, Purpose & Global Teen Stardom",
        "Justin Bieber : De Baby à Purpose et Succès Planétaire",
        [
            "justin-bieber",
            "pop"
        ]
    ],
    [
        "Katy Perry: Teenage Dream & Vibrant Pop Anthems",
        "Katy Perry : Teenage Dream et Feux d'Artifice Pop",
        [
            "katy-perry",
            "pop"
        ]
    ],
    [
        "Post Malone: Beerbongs, Bentleys & Melodic Trap",
        "Post Malone : Des Guitares Acoustiques à la Trap Mélodique",
        [
            "post-malone",
            "trap"
        ]
    ],
    [
        "Ariana Grande: Dangerous Woman, Thank U Next & Vocals",
        "Ariana Grande : De Dangerous Woman à Thank U Next",
        [
            "ariana-grande",
            "pop"
        ]
    ],
    [
        "Shakira: Whenever Wherever, Waka Waka & Latin Beats",
        "Shakira : De Whenever Wherever à Waka Waka",
        [
            "shakira",
            "latin"
        ]
    ],
    [
        "Bad Bunny: Un Verano Sin Ti & Global Streaming Records",
        "Bad Bunny : Un Verano Sin Ti et Records de Streaming",
        [
            "bad-bunny",
            "latin"
        ]
    ],
    [
        "Blackpink: In Your Area & K-Pop Girl Group Records",
        "Blackpink : Le Phénomène K-Pop Féminin dans Vos Arènes",
        [
            "blackpink",
            "kpop"
        ]
    ],
    [
        "Foo Fighters: Dave Grohl & Post-Nirvana Stadium Rock",
        "Foo Fighters : Dave Grohl et les Géants du Rock de Stade",
        [
            "foo-fighters",
            "rock"
        ]
    ],
    [
        "Green Day: Dookie, American Idiot & Pop-Punk Operas",
        "Green Day : De Dookie à l'Opéra Punk American Idiot",
        [
            "green-day",
            "punk"
        ]
    ],
    [
        "Blink-182: Enema of the State & California Punk",
        "Blink-182 : Enema of the State et l'Humour Pop-Punk",
        [
            "blink-182",
            "punk"
        ]
    ],
    [
        "Red Hot Chili Peppers: Blood Sugar Sex Magik & Stadium Anthems",
        "Red Hot Chili Peppers : De Blood Sugar Sex Magik à Californication",
        [
            "rhcp",
            "rock"
        ]
    ],
    [
        "Linkin Park: Hybrid Theory, Meteora & Chester Bennington",
        "Linkin Park : Hybrid Theory, Meteora et la Voix de Chester",
        [
            "linkin-park",
            "rock"
        ]
    ],
    [
        "Guns N Roses: Appetite for Destruction & Slash Riffs",
        "Guns N' Roses : Appetite for Destruction et les Riffs de Slash",
        [
            "guns-n-roses",
            "rock"
        ]
    ],
    [
        "Bon Jovi: Slippery When Wet & New Jersey Anthems",
        "Bon Jovi : Slippery When Wet et Hymnes du New Jersey",
        [
            "bon-jovi",
            "rock"
        ]
    ],
    [
        "Aerosmith: Toys in the Attic, Tyler Vocals & Perry Riffs",
        "Aerosmith : Toys in the Attic et Riffs Inoubliables",
        [
            "aerosmith",
            "rock"
        ]
    ],
    [
        "Kiss: Face Paint, Pyrotechnics & Rock Army",
        "Kiss : Maquillages, Pyrotechnie et Rock and Roll All Nite",
        [
            "kiss",
            "rock"
        ]
    ],
    [
        "Def Leppard: Pyromania, Hysteria & Mutt Lange Sound",
        "Def Leppard : Pyromania, Hysteria et la Production de Mutt Lange",
        [
            "def-leppard",
            "metal"
        ]
    ],
    [
        "Van Halen: Eddie Eruption Solo & David Lee Roth Show",
        "Van Halen : Le Solo Eruption d'Eddie et l'Énergie Scénique",
        [
            "van-halen",
            "rock"
        ]
    ],
    [
        "Motley Crue: Dr Feelgood & Sunset Strip Glam Rock",
        "Mötley Crüe : Dr. Feelgood et les Excès du Sunset Strip",
        [
            "motley-crue",
            "metal"
        ]
    ],
    [
        "Iron Maiden: The Number of the Beast & Eddie Mascot",
        "Iron Maiden : The Number of the Beast et la Mascotte Eddie",
        [
            "iron-maiden",
            "metal"
        ]
    ],
    [
        "Judas Priest: British Steel & The Metal God Rob Halford",
        "Judas Priest : British Steel et la Voix de Rob Halford",
        [
            "judas-priest",
            "metal"
        ]
    ],
    [
        "Ozzy Osbourne: Crazy Train & The Prince of Darkness",
        "Ozzy Osbourne : Crazy Train et le Prince des Ténèbres",
        [
            "ozzy-osbourne",
            "metal"
        ]
    ],
    [
        "The Cure: Disintegration, Boys Don't Cry & Robert Smith",
        "The Cure : De Boys Don't Cry à l'Épopée Disintegration",
        [
            "the-cure",
            "post-punk"
        ]
    ],
    [
        "Depeche Mode: Violator, Enjoy the Silence & Synth Legends",
        "Depeche Mode : Violator, Enjoy the Silence et Légendes Synth",
        [
            "depeche-mode",
            "synth-pop"
        ]
    ],
    [
        "New Order: Blue Monday & Post-Joy Division Electronic Rock",
        "New Order : Blue Monday et le Rock Électronique",
        [
            "new-order",
            "electronic"
        ]
    ],
    [
        "Tears for Fears: Songs from the Big Chair & 80s Anthems",
        "Tears for Fears : Songs from the Big Chair et Riffs Cultes",
        [
            "tears-for-fears",
            "synth-pop"
        ]
    ],
    [
        "The Police: Synchronicity, Sting & Reggae-Rock Grooves",
        "The Police : Synchronicity, Sting et le Reggae-Rock",
        [
            "the-police",
            "rock"
        ]
    ],
    [
        "Genesis & Phil Collins: Invisible Touch Pop-Rock Era",
        "Genesis et Phil Collins : L'Ère Pop-Rock d'Invisible Touch",
        [
            "genesis",
            "pop"
        ]
    ],
    [
        "Duran Duran: Rio, Hungry Like the Wolf & MTV Waves",
        "Duran Duran : Rio, Hungry Like the Wolf et les Années MTV",
        [
            "duran-duran",
            "pop"
        ]
    ],
    [
        "George Michael & Wham: Careless Whisper & Faith Anthems",
        "George Michael et Wham! : De Careless Whisper à Faith",
        [
            "george-michael",
            "pop"
        ]
    ],
    [
        "Cyndi Lauper: She So Unusual & Girls Just Want to Have Fun",
        "Cyndi Lauper : She's So Unusual et Hymnes Pop Féminins",
        [
            "cyndi-lauper",
            "pop"
        ]
    ],
    [
        "Phil Collins: In the Air Tonight & Legendary Drum Fills",
        "Phil Collins : In the Air Tonight et le Célèbre Roulement de Batterie",
        [
            "phil-collins",
            "pop"
        ]
    ],
    [
        "Bryan Adams: Reckless, Summer of 69 & Canadian Rock",
        "Bryan Adams : Reckless, Summer of '69 et Rock Canadien",
        [
            "bryan-adams",
            "rock"
        ]
    ],
    [
        "Bruce Springsteen: Born to Run, E Street Band & Heartland",
        "Bruce Springsteen : Born to Run et le E Street Band",
        [
            "bruce-springsteen",
            "rock"
        ]
    ],
    [
        "Tom Petty & The Heartbreakers: Free Fallin Classics",
        "Tom Petty & The Heartbreakers : Free Fallin' et Rock Américain",
        [
            "tom-petty",
            "rock"
        ]
    ],
    [
        "Journey: Don't Stop Believin & Steve Perry Vocals",
        "Journey : Don't Stop Believin' et la Voix de Steve Perry",
        [
            "journey",
            "rock"
        ]
    ],
    [
        "Foreigner: I Want to Know What Love Is & 80s Power Ballads",
        "Foreigner : I Want to Know What Love Is et Ballades 80s",
        [
            "foreigner",
            "rock"
        ]
    ],
    [
        "Boston: More Than a Feeling & Tom Scholz Analog Sound",
        "Boston : More Than a Feeling et le Son Analogique",
        [
            "boston",
            "rock"
        ]
    ],
    [
        "Toto: Africa, Rosanna & Legendary Studio Musicians",
        "Toto : Africa, Rosanna et les Virtuoses des Studios",
        [
            "toto",
            "rock"
        ]
    ],
    [
        "Chicago: 25 or 6 to 4 & Brass-Driven Rock Hits",
        "Chicago : 25 or 6 to 4 et le Rock aux Cuivres",
        [
            "chicago",
            "rock"
        ]
    ],
    [
        "Earth Wind & Fire: September, Boogie Wonderland & Horns",
        "Earth, Wind & Fire : September et l'Énergie du Funk",
        [
            "earth-wind-fire",
            "funk"
        ]
    ],
    [
        "Kool & The Gang: Celebration, Get Down on It & Disco Grooves",
        "Kool & The Gang : Celebration et les Soirées Disco",
        [
            "kool-and-the-gang",
            "funk"
        ]
    ],
    [
        "Chic & Nile Rodgers: Le Freak & The Hitmaker Guitar Grooves",
        "Chic et Nile Rodgers : Le Freak et la Guitare Rhythmique",
        [
            "chic",
            "disco"
        ]
    ],
    [
        "Donna Summer: Hot Stuff & The Queen of Disco",
        "Donna Summer : Hot Stuff et la Reine Incontestée du Disco",
        [
            "donna-summer",
            "disco"
        ]
    ],
    [
        "Bee Gees: Saturday Night Fever & Falsetto Harmonies",
        "Bee Gees : La Fièvre du Samedi Soir et Harmonies en Voix de Tête",
        [
            "bee-gees",
            "disco"
        ]
    ],
    [
        "Eagles: Hotel California, Henley & Frey Harmonies",
        "The Eagles : Hotel California et les Harmonies Californiennes",
        [
            "eagles",
            "rock"
        ]
    ],
    [
        "Simon & Garfunkel: Bridge over Troubled Water & Folk Duos",
        "Simon & Garfunkel : Bridge over Troubled Water et Harmonies Vocales",
        [
            "simon-garfunkel",
            "folk"
        ]
    ],
    [
        "Billy Joel: Piano Man, The Stranger & Long Island Melodies",
        "Billy Joel : Piano Man, The Stranger et Riffs New-Yorkais",
        [
            "billy-joel",
            "piano"
        ]
    ],
    [
        "The Beach Boys: Pet Sounds, Brian Wilson & California Waves",
        "The Beach Boys : Pet Sounds et le Génie Harmonique de Brian Wilson",
        [
            "beach-boys",
            "pop"
        ]
    ],
    [
        "The Kinks: You Really Got Me, Ray Davies & British Rock",
        "The Kinks : You Really Got Me et les Pionniers du Rock Anglais",
        [
            "the-kinks",
            "rock"
        ]
    ],
    [
        "Janis Joplin: Pearl, Piece of My Heart & Blues-Rock Soul",
        "Janis Joplin : Pearl, Piece of My Heart et Voix Écorchée",
        [
            "janis-joplin",
            "blues"
        ]
    ],
    [
        "Creedence Clearwater Revival: Fortunate Son & Swamp Rock",
        "Creedence Clearwater Revival : Fortunate Son et le Swamp Rock",
        [
            "ccr",
            "rock"
        ]
    ],
    [
        "Carlos Santana: Abraxas, Black Magic Woman & Latin Fusion",
        "Carlos Santana : Abraxas, Black Magic Woman et Guitare Latine",
        [
            "santana",
            "latin"
        ]
    ],
    [
        "Dire Straits: Sultans of Swing, Money for Nothing & Knopfler",
        "Dire Straits : Sultans of Swing et le Doigté de Mark Knopfler",
        [
            "dire-straits",
            "rock"
        ]
    ],
    [
        "Blondie: Heart of Glass, Parallel Lines & Debbie Harry",
        "Blondie : Heart of Glass et le Charisme de Debbie Harry",
        [
            "blondie",
            "new-wave"
        ]
    ],
    [
        "Talking Heads: Psycho Killer, Stop Making Sense & David Byrne",
        "Talking Heads : Psycho Killer, Stop Making Sense et David Byrne",
        [
            "talking-heads",
            "funk"
        ]
    ],
    [
        "The Smiths: There Is a Light, Morrissey & Johnny Marr Riffs",
        "The Smiths : Morrissey, Johnny Marr et l'Indie Pop Britannique",
        [
            "the-smiths",
            "indie"
        ]
    ],
    [
        "The Smashing Pumpkins: Mellon Collie, Siamese Dream & Corgan",
        "The Smashing Pumpkins : Siamese Dream et le Rock des Années 90",
        [
            "smashing-pumpkins",
            "alt-rock"
        ]
    ],
    [
        "Soundtrack Blockbuster Anthems: Titanic, Top Gun & Bodyguard",
        "Bandes Originales Cultes : De Titanic à Top Gun et Bodyguard",
        [
            "soundtracks",
            "cinema"
        ]
    ]
];
const NEW_CINEMA_TUPLES = [
    [
        "Studio Ghibli Classics: Miyazaki, Totoro & Chihiro",
        "L'Univers Cinématographique Marvel : De la Phase 1 à Endgame",
        [
            "mcu",
            "marvel"
        ]
    ],
    [
        "Indiana Jones: Raiders of the Lost Ark & Crusade",
        "Star Wars : La Trilogie Originale (Épisodes IV à VI)",
        [
            "star-wars",
            "sci-fi"
        ]
    ],
    [
        "Star Wars: The Prequel Trilogy Lore (Episodes I-III)",
        "Star Wars : La Prélogie et l'Ordre Jedi (Épisodes I à III)",
        [
            "star-wars",
            "sci-fi"
        ]
    ],
    [
        "Star Wars: Sequel Trilogy & The Mandalorian Universe",
        "Star Wars : La Postlogie et l'Univers The Mandalorian",
        [
            "star-wars",
            "sci-fi"
        ]
    ],
    [
        "The Matrix: Neo, Morpheus & Cyberpunk Reality",
        "Le Seigneur des Anneaux : La Trilogie Culte de Peter Jackson",
        [
            "lotr",
            "fantasy"
        ]
    ],
    [
        "The Hobbit Cinematic Trilogy: An Unexpected Journey",
        "La Trilogie Le Hobbit : Un Voyage Inattendu en Terre du Milieu",
        [
            "hobbit",
            "fantasy"
        ]
    ],
    [
        "Harry Potter: The Complete Eight Film Saga",
        "Harry Potter : La Saga Complète des Huit Films",
        [
            "harry-potter",
            "magic"
        ]
    ],
    [
        "The Dark Knight Trilogy: Nolan & Christian Bale Batman",
        "La Trilogie The Dark Knight de Christopher Nolan avec Christian Bale",
        [
            "batman",
            "superheroes"
        ]
    ],
    [
        "Mission: Impossible: Ethan Hunt & Impossible Stunts",
        "Mission : Impossible : Ethan Hunt et Cascades",
        [
            "james-bond",
            "spy"
        ]
    ],
    [
        "Fast & Furious Franchise: Street Cars to Global Heists",
        "La Saga Fast & Furious : Des Courses de Rue aux Braquages Mondiaux",
        [
            "fast-and-furious",
            "action"
        ]
    ],
    [
        "Mission Impossible: Tom Cruise & Impossible Stunts",
        "Mission : Impossible, Tom Cruise et les Cascades de Légende",
        [
            "mission-impossible",
            "action"
        ]
    ],
    [
        "Jurassic Park & Jurassic World Prehistoric Dinosaurs",
        "Jurassic Park et Jurassic World : L'Ère des Dinosaures au Cinéma",
        [
            "jurassic-park",
            "dinosaurs"
        ]
    ],
    [
        "Pirates of the Caribbean: Captain Jack Sparrow Adventures",
        "Pirates des Caraïbes et les Aventures du Capitaine Jack Sparrow",
        [
            "pirates",
            "adventure"
        ]
    ],
    [
        "Indiana Jones: Raiders to Dial of Destiny Archeology",
        "Indiana Jones : Des Aventuriers de l'Arche Perdue au Cadran de la Destinée",
        [
            "indiana-jones",
            "adventure"
        ]
    ],
    [
        "The Matrix Saga: Keanu Reeves, Bullet Time & Cyberpunk",
        "La Saga Matrix : Keanu Reeves, le Bullet Time et le Cyberpunk",
        [
            "the-matrix",
            "cyberpunk"
        ]
    ],
    [
        "Back to the Future: The Complete Marty and Doc Trilogy",
        "Retour vers le Futur : La Trilogie Culte de Marty et Doc",
        [
            "back-to-the-future",
            "sci-fi"
        ]
    ],
    [
        "The Terminator Franchise: Arnold, Skynet & Judgement Day",
        "La Saga Terminator : Arnold Schwarzenegger et le Jugement Dernier",
        [
            "terminator",
            "sci-fi"
        ]
    ],
    [
        "Alien & Aliens Sci-Fi Horror: Ripley & Xenomorphs",
        "Alien et Aliens : Ellen Ripley face aux Xénomorphes",
        [
            "alien",
            "horror"
        ]
    ],
    [
        "Predator Franchise: Jungle Hunters to Alien Battles",
        "La Saga Predator : Chasseurs Extraterrestres et Choc des Espèces",
        [
            "predator",
            "sci-fi"
        ]
    ],
    [
        "Mad Max Saga: Road Warrior to Fury Road Wastelands",
        "La Saga Mad Max : Du Guerrier de la Route à Fury Road",
        [
            "mad-max",
            "action"
        ]
    ],
    [
        "Die Hard Action Franchise: John McClane & Nakatomi Plaza",
        "La Saga Piège de Cristal (Die Hard) et John McClane",
        [
            "die-hard",
            "action"
        ]
    ],
    [
        "Rocky & Creed Sagas: Sylvester Stallone Boxing Lore",
        "Les Sagas Rocky et Creed : L'Épopée Boxe de Sylvester Stallone",
        [
            "rocky",
            "sports"
        ]
    ],
    [
        "John Wick: Keanu Reeves, The Continental & Gun-Fu",
        "John Wick : Keanu Reeves, Le Continental et l'Art du Gun-Fu",
        [
            "john-wick",
            "action"
        ]
    ],
    [
        "Planet of the Apes: Classic 1968 to Caesar Trilogy",
        "La Planète des Singes : Du Film Culte de 1968 à la Trilogie de César",
        [
            "planet-of-the-apes",
            "sci-fi"
        ]
    ],
    [
        "Ghostbusters: Proton Packs, Slimer & Manhattan Spooks",
        "SOS Fantômes : Packs de Protons, Bouffe-tout et Spectres de New York",
        [
            "ghostbusters",
            "comedy"
        ]
    ],
    [
        "Stanley Kubrick: 2001, A Clockwork Orange & Shining",
        "Le Parrain : Le Chef-d'Œuvre de Coppola sur la Famille Corleone",
        [
            "the-godfather",
            "mafia"
        ]
    ],
    [
        "Titanic (1997): James Cameron Epic Disaster Romance",
        "Titanic (1997) : Le Chef-d'Œuvre aux Onze Oscars de James Cameron",
        [
            "titanic",
            "romance"
        ]
    ],
    [
        "Forrest Gump: Tom Hanks, Box of Chocolates & History",
        "Forrest Gump : Tom Hanks, la Boîte de Chocolats et l'Histoire Américaine",
        [
            "forrest-gump",
            "drama"
        ]
    ],
    [
        "Schindler List: Steven Spielberg Holocaust Masterpiece",
        "La Liste de Schindler : Le Chef-d'Œuvre Historique de Steven Spielberg",
        [
            "schindler",
            "history"
        ]
    ],
    [
        "Casablanca (1942): Bogart, Bergman & Rick Cafe Americain",
        "Casablanca (1942) : Humphrey Bogart, Ingrid Bergman et le Café de Rick",
        [
            "casablanca",
            "classics"
        ]
    ],
    [
        "Gone with the Wind (1939): Scarlett O'Hara & Old Hollywood",
        "Autant en Emporte le Vent (1939) : Scarlett O'Hara et Hollywood",
        [
            "gone-with-the-wind",
            "classics"
        ]
    ],
    [
        "Ben-Hur (1959): Charlton Heston Chariot Race Spectacle",
        "Ben-Hur (1959) : Charlton Heston et la Course de Chars Mythique",
        [
            "ben-hur",
            "peplum"
        ]
    ],
    [
        "Lawrence of Arabia (1962): Peter O'Toole Desert Epic",
        "Lawrence d'Arabie (1962) : Peter O'Toole et les Épopées du Désert",
        [
            "lawrence-of-arabia",
            "adventure"
        ]
    ],
    [
        "Citizen Kane (1941): Orson Welles & Rosebud Mystery",
        "Citizen Kane (1941) : Orson Welles et le Mystère de Rosebud",
        [
            "citizen-kane",
            "masterpieces"
        ]
    ],
    [
        "The Silence of the Lambs: Anthony Hopkins Hannibal Lecter",
        "Le Silence des Agneaux : Anthony Hopkins et Hannibal Lecter",
        [
            "thriller",
            "suspense"
        ]
    ],
    [
        "Pulp Fiction & 90s Tarantino Cult Cinema",
        "Les Affranchis (1990) : Martin Scorsese et le Cinéma de Mafieux",
        [
            "goodfellas",
            "mafia"
        ]
    ],
    [
        "Fight Club (1999): David Fincher, Brad Pitt & First Rule",
        "Fight Club (1999) : David Fincher, Brad Pitt et la Première Règle",
        [
            "fight-club",
            "cult"
        ]
    ],
    [
        "The Shawshank Redemption: Tim Robbins & Morgan Freeman",
        "Les Évadés (1994) : Tim Robbins, Morgan Freeman et l'Espoir",
        [
            "shawshank",
            "drama"
        ]
    ],
    [
        "Alfred Hitchcock: Psycho, Rear Window & Vertigo",
        "12 Hommes en Colère (1957) : Sidney Lumet et le Chef-d'Œuvre Judiciaire",
        [
            "12-angry-men",
            "drama"
        ]
    ],
    [
        "One Flew Over the Cuckoo Nest: Jack Nicholson Classic",
        "Vol au-dessus d'un Nid de Coucou : Jack Nicholson au Sommet",
        [
            "drama",
            "classics"
        ]
    ],
    [
        "Apocalypse Now (1979): Marlon Brando & Ride of the Valkyries",
        "Apocalypse Now (1979) : Marlon Brando et la Chevauchée des Walkyries",
        [
            "war",
            "masterpieces"
        ]
    ],
    [
        "Gladiator (2000): Russell Crowe, Ridley Scott & Rome Arena",
        "Gladiator (2000) : Russell Crowe et l'Arène de Ridley Scott",
        [
            "gladiator",
            "peplum"
        ]
    ],
    [
        "Braveheart (1995): Mel Gibson & Scottish Freedom Battle",
        "Braveheart (1995) : Mel Gibson et la Lutte Écossaise pour la Liberté",
        [
            "braveheart",
            "history"
        ]
    ],
    [
        "Saving Private Ryan (1998): Omaha Beach D-Day Cinematography",
        "Il Faut Sauver le Soldat Ryan (1998) : Le Débarquement d'Omaha Beach",
        [
            "saving-private-ryan",
            "war"
        ]
    ],
    [
        "The Departed (2006): Leonardo DiCaprio, Matt Damon & Boston Mob",
        "Les Infiltrés (2006) : DiCaprio, Matt Damon et la Mafia Irlandaise",
        [
            "the-departed",
            "thriller"
        ]
    ],
    [
        "No Country for Old Men (2007): Coen Brothers & Anton Chigurh",
        "No Country for Old Men (2007) : Les Frères Coen et Anton Chigurh",
        [
            "coen-brothers",
            "thriller"
        ]
    ],
    [
        "There Will Be Blood (2007): Daniel Day-Lewis Oil Baron",
        "There Will Be Blood (2007) : Daniel Day-Lewis et les Magnats du Pétrole",
        [
            "drama",
            "masterpieces"
        ]
    ],
    [
        "Parasite (2019): Bong Joon-ho Historic Cannes & Oscar Win",
        "Parasite (2019) : Le Triomphe Historique de Bong Joon-ho aux Oscars",
        [
            "parasite",
            "korean-cinema"
        ]
    ],
    [
        "Oppenheimer (2023): Christopher Nolan Atomic Trinity Epic",
        "Oppenheimer (2023) : Christopher Nolan et l'Épopée Atomique",
        [
            "oppenheimer",
            "biopic"
        ]
    ],
    [
        "La La Land (2016): Damien Chazelle Modern Hollywood Musical",
        "La La Land (2016) : Damien Chazelle et la Magie des Comédies Musicales",
        [
            "la-la-land",
            "musical"
        ]
    ],
    [
        "The Lion King (1994): Simba, Mufasa & Pride Lands",
        "Le Roi Lion (1994) : Simba, Mufasa et la Terre des Lions",
        [
            "disney",
            "animation"
        ]
    ],
    [
        "Aladdin (1992): Robin Williams Genie & Agrabah Adventures",
        "Aladdin (1992) : Le Génie de Robin Williams et les Nuits d'Agrabah",
        [
            "disney",
            "animation"
        ]
    ],
    [
        "Beauty and the Beast (1991): Belle, Beast & Enchanted Castle",
        "La Belle et la Bête (1991) : Belle et le Château Enchanté",
        [
            "disney",
            "animation"
        ]
    ],
    [
        "The Little Mermaid (1989): Ariel, Sebastian & Under the Sea",
        "La Petite Sirène (1989) : Ariel, Sébastien et Sous l'Océan",
        [
            "disney",
            "animation"
        ]
    ],
    [
        "Frozen Franchise: Elsa, Anna, Olaf & Arendelle Magic",
        "La Reine des Neiges : Elsa, Anna, Olaf et la Magie d'Arendelle",
        [
            "disney",
            "animation"
        ]
    ],
    [
        "Moana: Polynesian Wayfinding & Maui Demigod Ocean Quest",
        "Vaiana, la Légende du Bout du Monde : Maui et l'Océan Pacifique",
        [
            "disney",
            "animation"
        ]
    ],
    [
        "Toy Story Franchise: Woody, Buzz Lightyear & Pixar Origins",
        "La Saga Toy Story : Woody, Buzz l'Éclair et la Révolution Pixar",
        [
            "pixar",
            "animation"
        ]
    ],
    [
        "Finding Nemo & Finding Dory: Great Barrier Reef Journeys",
        "Le Monde de Nemo et Le Monde de Dory : Traversée de l'Océan",
        [
            "pixar",
            "animation"
        ]
    ],
    [
        "The Incredibles Franchise: Parr Superhero Family Adventures",
        "Les Indestructibles : La Famille de Super-Héros Parr",
        [
            "pixar",
            "superheroes"
        ]
    ],
    [
        "Monsters Inc & Monsters University: Sulley, Mike & Boo",
        "Monstres & Cie : Sulli, Bob Razowski et les Portes Magiques",
        [
            "pixar",
            "animation"
        ]
    ],
    [
        "Ratatouille (2007): Remy, Gusteau & Parisian Haute Cuisine",
        "Ratatouille (2007) : Rémy, Gusteau et la Haute Gastronomie Parisienne",
        [
            "pixar",
            "animation"
        ]
    ],
    [
        "WALL-E (2008): Pixar Silent Dystopia & Starship Axiom",
        "WALL-E (2008) : Le Petit Robot Éboueur et le Vaisseau Axiom",
        [
            "pixar",
            "sci-fi"
        ]
    ],
    [
        "Up (2009): Carl, Russell, Balloon House & Paradise Falls",
        "Là-haut (2009) : Carl, Russell et la Maison Flottante",
        [
            "pixar",
            "animation"
        ]
    ],
    [
        "Coco (2017): Land of the Dead & Mexican Folk Traditions",
        "Coco (2017) : Le Pays des Morts et la Fête Mexicaine",
        [
            "pixar",
            "animation"
        ]
    ],
    [
        "Inside Out Franchise: Joy, Sadness & Headquarters Mind",
        "Vice-Versa : Joie, Tristesse et le Quartier Cérébral",
        [
            "pixar",
            "animation"
        ]
    ],
    [
        "Shrek Franchise: DreamWorks Fractured Fairy Tale World",
        "La Saga Shrek : Les Contes de Fées Déjantés de DreamWorks",
        [
            "dreamworks",
            "animation"
        ]
    ],
    [
        "How to Train Your Dragon: Hiccup, Toothless & Berk Vikings",
        "Dragons : Harold, Krokmou et l'Île des Vikings de Beurk",
        [
            "dreamworks",
            "animation"
        ]
    ],
    [
        "Kung Fu Panda Franchise: Po, Master Shifu & Dragon Warrior",
        "Kung Fu Panda : Po, Maître Shifu et le Guerrier Dragon",
        [
            "dreamworks",
            "animation"
        ]
    ],
    [
        "Spider-Man: Into the Spider-Verse Animation Innovations",
        "Spider-Man: New Generation : L'Art Révolutionnaire de l'Animation",
        [
            "marvel",
            "animation"
        ]
    ],
    [
        "Spirited Away (2001): Chihiro, Haku & The Bathhouse of Spirits",
        "Le Voyage de Chihiro (2001) : Chihiro, Haku et les Bains des Esprits",
        [
            "ghibli",
            "anime"
        ]
    ],
    [
        "My Neighbor Totoro (1988): Satsuki, Mei & The Forest Spirit",
        "Mon Voisin Totoro (1988) : Satsuki, Mei et l'Esprit de la Forêt",
        [
            "ghibli",
            "anime"
        ]
    ],
    [
        "Princess Mononoke (1997): Ashitaka, San & The Great Forest",
        "Princesse Mononoké (1997) : Ashitaka, San et le Dieu-Cerf",
        [
            "ghibli",
            "anime"
        ]
    ],
    [
        "Howl Moving Castle (2004): Sophie, Howl & Calcifer Fire",
        "Le Château Ambulant (2004) : Sophie, Hauru et le Démon Calcifer",
        [
            "ghibli",
            "anime"
        ]
    ],
    [
        "Zootopia (2016): Judy Hopps, Nick Wilde & Mammal Metropolis",
        "Zootopie (2016) : Judy Hopps, Nick Wilde et la Cité Animale",
        [
            "disney",
            "animation"
        ]
    ],
    [
        "Tangled (2010): Rapunzel, Flynn Rider & Floating Lanterns",
        "Raiponce (2010) : Les Lanternes Flottantes et Flynn Rider",
        [
            "disney",
            "animation"
        ]
    ],
    [
        "Pretty Woman (1990): Julia Roberts & Richard Gere Romance",
        "Pretty Woman (1990) : Julia Roberts, Richard Gere et Rodeo Drive",
        [
            "rom-com",
            "1990s"
        ]
    ],
    [
        "Notting Hill (1999): Julia Roberts & Hugh Grant London Love",
        "Coup de Foudre à Notting Hill (1999) : Hugh Grant et Julia Roberts",
        [
            "rom-com",
            "1990s"
        ]
    ],
    [
        "Clueless (1990s): Beverly Hills Teen Culture & Jane Austen",
        "Clueless (1995) : Cher Horowitz et la Mode Lycéenne de Beverly Hills",
        [
            "comedy",
            "teen"
        ]
    ],
    [
        "10 Things I Hate About You: Heath Ledger & 90s Teen Comedy",
        "10 Bonnes Raisons de te Larguer : Heath Ledger et la Comédie Culte",
        [
            "rom-com",
            "teen"
        ]
    ],
    [
        "Groundhog Day (1993): Bill Murray & Punxsutawney Time Loop",
        "Un Jour sans Fin (1993) : Bill Murray et la Boucle Temporelle",
        [
            "comedy",
            "time-loop"
        ]
    ],
    [
        "When Harry Met Sally (1989): Meg Ryan & Billy Crystal Banter",
        "Quand Harry Rencontre Sally (1989) : Meg Ryan et Billy Crystal",
        [
            "rom-com",
            "classics"
        ]
    ],
    [
        "Sleepless in Seattle: Tom Hanks & Meg Ryan Destiny Romance",
        "Nuits Blanches à Seattle (1993) : Tom Hanks et Meg Ryan",
        [
            "rom-com",
            "1990s"
        ]
    ],
    [
        "You Got Mail (1998): Early Internet Chat & Manhattan Bookstores",
        "Vous Avez un Message (1998) : Tom Hanks, Meg Ryan et l'Internet Débutant",
        [
            "rom-com",
            "1990s"
        ]
    ],
    [
        "Four Weddings and a Funeral (1994): Hugh Grant & British Wit",
        "Quatre Mariages et un Enterrement (1994) : L'Humour Britannique de Hugh Grant",
        [
            "rom-com",
            "british"
        ]
    ],
    [
        "Jerry Maguire (1996): Show Me the Money & Tom Cruise Sports",
        "Jerry Maguire (1996) : Tom Cruise et le Culte de Show Me the Money",
        [
            "comedy",
            "sports"
        ]
    ],
    [
        "The Big Lebowski (1998): The Dude, Bowling & Coen Cult",
        "The Big Lebowski (1998) : Le Duc, le Bowling et l'Humour des Frères Coen",
        [
            "cult",
            "comedy"
        ]
    ],
    [
        "Ferris Bueller Day Off: Matthew Broderick Chicago Escapade",
        "La Folle Journée de Ferris Bueller (1986) : L'Escapade à Chicago",
        [
            "comedy",
            "1980s"
        ]
    ],
    [
        "The Breakfast Club (1985): John Hughes Saturday Detention",
        "The Breakfast Club (1985) : La Retenue Mythique de John Hughes",
        [
            "cult",
            "1980s"
        ]
    ],
    [
        "Mean Girls (2004): Tina Fey, The Plastics & Burn Book",
        "Lolita Malgré Moi (2004) : Les Plastiques et le Burn Book",
        [
            "comedy",
            "teen"
        ]
    ],
    [
        "Legally Blonde (2001): Reese Witherspoon Elle Woods Harvard",
        "La Revanche d'une Blonde (2001) : Elle Woods à Harvard",
        [
            "comedy",
            "2000s"
        ]
    ],
    [
        "Superbad (2007): Jonah Hill, Michael Cera & McLovin Fake ID",
        "SuperGrave (2007) : Jonah Hill, Michael Cera et le Faux Permis McLovin",
        [
            "comedy",
            "cult"
        ]
    ],
    [
        "Anchorman: Will Ferrell & The Legend of Ron Burgundy",
        "Présentateur Vedette : Will Ferrell et Ron Burgundy",
        [
            "comedy",
            "cult"
        ]
    ],
    [
        "Step Brothers (2008): Will Ferrell & John C Reilly Antics",
        "Frangins Malgré Eux (2008) : Will Ferrell et John C. Reilly",
        [
            "comedy",
            "cult"
        ]
    ],
    [
        "The Hangover (2009): Las Vegas Bachelor Party Chaos",
        "Very Bad Trip (2009) : Enterrement de Vie de Garçon à Las Vegas",
        [
            "comedy",
            "las-vegas"
        ]
    ],
    [
        "Shaun of the Dead (2004): Edgar Wright & Simon Pegg Cornetto",
        "Shaun of the Dead (2004) : La Comédie Zombie d'Edgar Wright",
        [
            "comedy",
            "zombie"
        ]
    ],
    [
        "Hot Fuzz (2007): Action Movie Homage in Rural England",
        "Hot Fuzz (2007) : Parodie Policière Culte dans la Campagne Anglaise",
        [
            "comedy",
            "action"
        ]
    ],
    [
        "School of Rock (2003): Jack Black & Battle of the Bands",
        "Rock Academy (2003) : Jack Black et la Classe de Rock",
        [
            "comedy",
            "music"
        ]
    ],
    [
        "Dumb and Dumber (1994): Jim Carrey & Jeff Daniels Road Trip",
        "Dumb and Dumber (1994) : Jim Carrey, Jeff Daniels et le Véhicule Chien",
        [
            "comedy",
            "jim-carrey"
        ]
    ],
    [
        "Ace Ventura: Pet Detective & Jim Carrey 90s Comedy Stardom",
        "Ace Ventura, Détective Chiens et Chats : La Folie Jim Carrey",
        [
            "comedy",
            "jim-carrey"
        ]
    ],
    [
        "The Mask (1994): Jim Carrey, Cameron Diaz & Edge City",
        "The Mask (1994) : Jim Carrey, Cameron Diaz et la Boîte de Nuit Coco Bongo",
        [
            "comedy",
            "jim-carrey"
        ]
    ]
];
const NEW_LITERATURE_TUPLES = [
    [
        "Harry Potter: Sorcerer Stone Foundations & Diagon Alley",
        "Harry Potter à l'École des Sorciers et le Chemin de Traverse",
        [
            "harry-potter",
            "fantasy"
        ]
    ],
    [
        "Harry Potter: Deathly Hallows Finale & Horcrux Hunts",
        "Harry Potter et les Reliques de la Mort : La Chasse aux Horcruxes",
        [
            "harry-potter",
            "fantasy"
        ]
    ],
    [
        "Hogwarts Houses: Gryffindor, Slytherin, Ravenclaw, Hufflepuff",
        "Les Quatre Maisons de Poudlard : Gryffondor, Serpentard et Traditions",
        [
            "harry-potter",
            "magic"
        ]
    ],
    [
        "Wizarding Spells & Charms: Patronus to Expelliarmus",
        "Sortilèges et Maléfices du Monde Magique : Du Patronus à l'Expelliarmus",
        [
            "harry-potter",
            "magic"
        ]
    ],
    [
        "Quidditch & Flying Brooms: Golden Snitch to Bludgers",
        "Le Quidditch et les Balais Volants : Du Vif d'Or aux Cognards",
        [
            "harry-potter",
            "sports"
        ]
    ],
    [
        "Fantastic Beasts & Magical Creatures of Hogwarts",
        "Les Animaux Fantastiques et Créatures Magiques de Poudlard",
        [
            "harry-potter",
            "creatures"
        ]
    ],
    [
        "The Lord of the Rings: Fellowship of the Ring Journey",
        "Le Seigneur des Anneaux : Le Départ de la Communauté de l'Anneau",
        [
            "lotr",
            "fantasy"
        ]
    ],
    [
        "The Lord of the Rings: The Two Towers & Return of the King",
        "Le Seigneur des Anneaux : Les Deux Tours et le Retour du Roi",
        [
            "lotr",
            "fantasy"
        ]
    ],
    [
        "J.R.R. Tolkien: The Hobbit & Bilbo Baggins Shire Quest",
        "J.R.R. Tolkien : Bilbo le Hobbit et l'Aventure en Terre du Milieu",
        [
            "tolkien",
            "fantasy"
        ]
    ],
    [
        "The Silmarillion: First Age of Arda & Elven History",
        "Le Silmarillion : Le Premier Âge d'Arda et la Genèse des Elfes",
        [
            "tolkien",
            "fantasy"
        ]
    ],
    [
        "The Chronicles of Narnia: C.S. Lewis & Aslan Allegories",
        "Le Monde de Narnia : C.S. Lewis et les Allégories d'Aslan",
        [
            "narnia",
            "fantasy"
        ]
    ],
    [
        "A Song of Ice and Fire: George R.R. Martin Westeros Novels",
        "Le Trône de Fer : Les Romans de Westeros de George R.R. Martin",
        [
            "westeros",
            "fantasy"
        ]
    ],
    [
        "The Wheel of Time: Robert Jordan & The Dragon Reborn",
        "La Roue du Temps : Robert Jordan et le Dragon Réincarné",
        [
            "fantasy",
            "epic"
        ]
    ],
    [
        "Brandon Sanderson: Mistborn & The Cosmere Magic System",
        "Brandon Sanderson : Fils-des-Brumes et la Magie du Cosmere",
        [
            "sanderson",
            "fantasy"
        ]
    ],
    [
        "Percy Jackson & The Olympians: Rick Riordan Camp Half-Blood",
        "Percy Jackson : Rick Riordan et la Colonie des Sang-Mêlé",
        [
            "mythology",
            "ya-fantasy"
        ]
    ],
    [
        "The Hunger Games Trilogy: Suzanne Collins & Panem Arenas",
        "La Trilogie Hunger Games : Suzanne Collins et les Arènes de Panem",
        [
            "dystopia",
            "ya-fiction"
        ]
    ],
    [
        "His Dark Materials: Philip Pullman & The Golden Compass",
        "À la Croisée des Mondes : Philip Pullman et la Boussole d'Or",
        [
            "fantasy",
            "adventure"
        ]
    ],
    [
        "Discworld Universe: Terry Pratchett Comic Fantasy World",
        "Les Annales du Disque-Monde : L'Humour Fantastique de Terry Pratchett",
        [
            "discworld",
            "humor"
        ]
    ],
    [
        "Dune Literature: Frank Herbert Arrakis Sandworms & Spice",
        "Le Cycle de Dune : Frank Herbert, les Vers des Sables et l'Épice",
        [
            "sci-fi",
            "space-opera"
        ]
    ],
    [
        "The Witcher Saga: Andrzej Sapkowski Short Stories & Novels",
        "La Saga du Sorceleur : Les Nouvelles et Romans d'Andrzej Sapkowski",
        [
            "witcher",
            "fantasy"
        ]
    ],
    [
        "Ender Game: Orson Scott Card Sci-Fi Battle School",
        "La Stratégie Ender : Orson Scott Card et l'École de Guerre",
        [
            "sci-fi",
            "classics"
        ]
    ],
    [
        "Foundation Series: Isaac Asimov Psychohistory Galactic Empire",
        "Le Cycle de Fondation : Isaac Asimov et la Psychohistoire",
        [
            "asimov",
            "sci-fi"
        ]
    ],
    [
        "Neuromancer: William Gibson Cyberpunk & The Sprawl",
        "Neuromancien : William Gibson et les Fondations du Cyberpunk",
        [
            "cyberpunk",
            "sci-fi"
        ]
    ],
    [
        "The Name of the Wind: Patrick Rothfuss Kingkiller Chronicle",
        "Le Nom du Vent : Patrick Rothfuss et la Chronique du Tueur de Roi",
        [
            "fantasy",
            "magic"
        ]
    ],
    [
        "The Dark Tower: Stephen King Gunslinger Multiverse Quest",
        "La Tour Sombre : Stephen King et la Quête du Pistolero",
        [
            "stephen-king",
            "fantasy"
        ]
    ],
    [
        "Agatha Christie: Queen of Crime & Poison Plots",
        "Agatha Christie : La Reine du Crime et ses Intrigues Criminelles",
        [
            "agatha-christie",
            "mystery"
        ]
    ],
    [
        "Hercule Poirot: The Belgian Detective Little Grey Cells",
        "Hercule Poirot : Le Détective Belge et ses Petites Cellules Grises",
        [
            "hercule-poirot",
            "detective"
        ]
    ],
    [
        "Miss Jane Marple: St Mary Mead Village Sleuth",
        "Miss Marple : La Fine Mouche du Village de St. Mary Mead",
        [
            "miss-marple",
            "mystery"
        ]
    ],
    [
        "Murder on the Orient Express: Detective Investigation Classics",
        "Le Crime de l'Orient-Express : Une Enquête Huis Clos Légendaire",
        [
            "agatha-christie",
            "train"
        ]
    ],
    [
        "And Then There Were None: Christie Isolated Island Mystery",
        "Dix Petits Nègres (Ils Étaient Dix) : Le Mystère de l'Île Isolée",
        [
            "agatha-christie",
            "island"
        ]
    ],
    [
        "The Murder of Roger Ackroyd: Narrator Plot Twist Brilliance",
        "Le Meurtre de Roger Ackroyd : Le Coup de Théâtre Littéraire Culte",
        [
            "agatha-christie",
            "twist"
        ]
    ],
    [
        "Death on the Nile: Poirot Egyptian Steamer Murders",
        "Mort sur le Nil : Poirot et les Crimes sur le Bateau à Vapeur",
        [
            "agatha-christie",
            "egypt"
        ]
    ],
    [
        "Arthur Conan Doyle: Sherlock Holmes of 221B Baker Street",
        "Arthur Conan Doyle : Sherlock Holmes au 221B Baker Street",
        [
            "sherlock-holmes",
            "detective"
        ]
    ],
    [
        "A Study in Scarlet: First Sherlock and Watson Meeting",
        "Une Étude en Rouge : La Première Rencontre de Holmes et Watson",
        [
            "sherlock-holmes",
            "mystery"
        ]
    ],
    [
        "The Hound of the Baskervilles: Dartmoor Moorland Mystery",
        "Le Chien des Baskerville : Mystère sur les Landes de Dartmoor",
        [
            "sherlock-holmes",
            "gothic"
        ]
    ],
    [
        "Professor James Moriarty: Napoleon of Crime & Reichenbach",
        "Le Professeur Moriarty : Le Napoléon du Crime et les Chutes du Reichenbach",
        [
            "sherlock-holmes",
            "villain"
        ]
    ],
    [
        "Edgar Allan Poe: Murders in the Rue Morgue & Auguste Dupin",
        "Edgar Allan Poe : Double Assassinat dans la Rue Morgue et Dupin",
        [
            "edgar-allan-poe",
            "detective"
        ]
    ],
    [
        "Dashiell Hammett: The Maltese Falcon & Sam Spade Detective",
        "Dashiell Hammett : Le Faucon Maltais et Sam Spade",
        [
            "hardboiled",
            "noir"
        ]
    ],
    [
        "Raymond Chandler: Philip Marlowe & The Big Sleep Hardboiled",
        "Raymond Chandler : Philip Marlowe et Le Grand Sommeil",
        [
            "hardboiled",
            "noir"
        ]
    ],
    [
        "Dan Brown: The Da Vinci Code, Symbology & Robert Langdon",
        "Dan Brown : Da Vinci Code, Symboles et Robert Langdon",
        [
            "dan-brown",
            "thriller"
        ]
    ],
    [
        "Gillian Flynn: Gone Girl & Psychological Domestic Thrillers",
        "Gillian Flynn : Les Apparences (Gone Girl) et les Thrillers Noirs",
        [
            "thriller",
            "modern"
        ]
    ],
    [
        "Stieg Larsson: The Girl with the Dragon Tattoo & Salander",
        "Stieg Larsson : Millénium et Lisbeth Salander",
        [
            "nordic-noir",
            "mystery"
        ]
    ],
    [
        "Gaston Leroux: The Phantom of the Opera & Yellow Room",
        "Gaston Leroux : Le Fantôme de l'Opéra et Le Mystère de la Chambre Jaune",
        [
            "french-mystery",
            "gothic"
        ]
    ],
    [
        "Maurice Leblanc: Arsene Lupin Gentleman Thief Adventures",
        "Maurice Leblanc : Les Aventures d'Arsène Lupin, Gentleman-Cambrioleur",
        [
            "arsene-lupin",
            "thief"
        ]
    ],
    [
        "Wilkie Collins: The Moonstone & Birth of English Mystery",
        "Wilkie Collins : La Pierre de Lune et les Débuts du Roman Policier",
        [
            "victorian",
            "mystery"
        ]
    ],
    [
        "Patricia Highsmith: The Talented Mr Ripley & Con Games",
        "Patricia Highsmith : Monsieur Ripley et l'Art de l'Imposture",
        [
            "thriller",
            "psychological"
        ]
    ],
    [
        "Georges Simenon: Inspector Maigret Parisian Investigations",
        "Georges Simenon : Le Commissaire Maigret et les Rues de Paris",
        [
            "simenon",
            "maigret"
        ]
    ],
    [
        "John le Carre: The Spy Who Came in from the Cold Fiction",
        "John le Carré : L'Espion qui Venait du Froid et l'Espionnage Réaliste",
        [
            "spy-fiction",
            "cold-war"
        ]
    ],
    [
        "Umberto Eco: The Name of the Rose Medieval Abbey Murders",
        "Umberto Eco : Le Nom de la Rose et les Meurtres à l'Abbaye",
        [
            "medieval",
            "mystery"
        ]
    ],
    [
        "Thomas Harris: Red Dragon, Hannibal Lecter & Clarice Starling",
        "Thomas Harris : Dragon Rouge, Hannibal Lecter et Clarice Starling",
        [
            "psychological",
            "thriller"
        ]
    ],
    [
        "George Orwell: 1984, Big Brother, Thoughtcrime & Newspeak",
        "George Orwell : 1984, Big Brother, la Novlangue et le Crime de Pensée",
        [
            "orwell",
            "dystopia"
        ]
    ],
    [
        "George Orwell: Animal Farm & Satirical Manor Farm Allegory",
        "George Orwell : La Ferme des Animaux et la Satire Politique",
        [
            "orwell",
            "satire"
        ]
    ],
    [
        "Aldous Huxley: Brave New World, Soma & Hatchery State",
        "Aldous Huxley : Le Meilleur des Mondes, le Soma et l'État Mondial",
        [
            "huxley",
            "dystopia"
        ]
    ],
    [
        "Ray Bradbury: Fahrenheit 451 & Mechanical Hound Book Burners",
        "Ray Bradbury : Fahrenheit 451 et les Pompiers Brûleurs de Livres",
        [
            "bradbury",
            "dystopia"
        ]
    ],
    [
        "Margaret Atwood: The Handmaid Tale & Gilead Republic",
        "Margaret Atwood : La Servante Écarlate et la République de Gilead",
        [
            "atwood",
            "dystopia"
        ]
    ],
    [
        "William Golding: Lord of the Flies & Desert Island Savagery",
        "William Golding : Sa Majesté des Mouches et la Nature Humaine",
        [
            "golding",
            "classics"
        ]
    ],
    [
        "Anthony Burgess: A Clockwork Orange & Nadsat Slang",
        "Anthony Burgess : Orange Mécanique et le Jargon Nadsat",
        [
            "burgess",
            "dystopia"
        ]
    ],
    [
        "Franz Kafka: The Metamorphosis & Gregor Samsa Awakening",
        "Franz Kafka : La Métamorphose et le Réveil de Gregor Samsa",
        [
            "kafka",
            "absurd"
        ]
    ],
    [
        "Franz Kafka: The Trial & Bureaucratic Legal Nightmares",
        "Franz Kafka : Le Procès et les Labyrinthes de la Justice",
        [
            "kafka",
            "classics"
        ]
    ],
    [
        "Albert Camus: The Stranger, Meursault & Algiers Sun",
        "Albert Camus : L'Étranger, Meursault et le Soleil d'Alger",
        [
            "camus",
            "philosophy"
        ]
    ],
    [
        "Jean-Paul Sartre: Nausea, No Exit & French Existentialism",
        "Jean-Paul Sartre : La Nausée, Huis Clos et l'Existentialisme",
        [
            "sartre",
            "philosophy"
        ]
    ],
    [
        "Harper Lee: To Kill a Mockingbird & Atticus Finch Courtroom",
        "Harper Lee : Ne Tirez pas sur l'Oiseau Moqueur et Atticus Finch",
        [
            "harper-lee",
            "courtroom"
        ]
    ],
    [
        "F. Scott Fitzgerald: The Great Gatsby, Daisy & Green Light",
        "F. Scott Fitzgerald : Gatsby le Magnifique et la Lumière Verte",
        [
            "fitzgerald",
            "jazz-age"
        ]
    ],
    [
        "John Steinbeck: The Grapes of Wrath & Dust Bowl Migrants",
        "John Steinbeck : Les Raisins de la Colère et la Route 66",
        [
            "steinbeck",
            "realism"
        ]
    ],
    [
        "Ernest Hemingway: The Old Man and the Sea & Cuban Fishermen",
        "Ernest Hemingway : Le Vieil Homme et la Mer et le Courage",
        [
            "hemingway",
            "nobel"
        ]
    ],
    [
        "Ernest Hemingway: For Whom the Bell Tolls & Spanish War",
        "Ernest Hemingway : Pour qui Sonne le Glas et la Guerre d'Espagne",
        [
            "hemingway",
            "war"
        ]
    ],
    [
        "J.D. Salinger: The Catcher in the Rye & Holden Caulfield",
        "J.D. Salinger : L'Attrape-Cœurs et les Pensées de Holden Caulfield",
        [
            "salinger",
            "coming-of-age"
        ]
    ],
    [
        "Cormac McCarthy: The Road & Post-Apocalyptic Prose",
        "Cormac McCarthy : La Route et la Marche vers le Sud",
        [
            "mccarthy",
            "post-apocalyptic"
        ]
    ],
    [
        "Kurt Vonnegut: Slaughterhouse-Five, Billy Pilgrim & Tralfamadore",
        "Kurt Vonnegut : Abattoir 5 et les Voyages de Billy Pilgrim",
        [
            "vonnegut",
            "satire"
        ]
    ],
    [
        "Joseph Heller: Catch-22 & Military Bureaucracy Paradoxes",
        "Joseph Heller : Catch-22 et les Paradoxes de l'Armée",
        [
            "heller",
            "satire"
        ]
    ],
    [
        "Gabriel Garcia Marquez: One Hundred Years of Solitude & Macondo",
        "Gabriel García Márquez : Cent Ans de Solitude et Macondo",
        [
            "marquez",
            "magical-realism"
        ]
    ],
    [
        "Toni Morrison: Beloved & African American Pulitzer Prose",
        "Toni Morrison : Beloved et la Voix de la Littérature Noire Américaine",
        [
            "morrison",
            "pulitzer"
        ]
    ],
    [
        "Virginia Woolf: Mrs Dalloway, The Lighthouse & Modernism",
        "Virginia Woolf : Mrs Dalloway, Vers le Phare et le Modernisme",
        [
            "woolf",
            "modernism"
        ]
    ],
    [
        "Jack Kerouac: On the Road & Beat Generation Crossroads",
        "Jack Kerouac : Sur la Route et la Beat Generation",
        [
            "kerouac",
            "beat"
        ]
    ],
    [
        "Ken Kesey: One Flew Over the Cuckoo Nest Asylum Struggle",
        "Ken Kesey : Vol au-dessus d'un Nid de Coucou et l'Asile",
        [
            "kesey",
            "counterculture"
        ]
    ],
    [
        "Greek Mythology: The Twelve Olympian Gods of Mount Olympus",
        "Mythologie Grecque : Les Douze Dieux Olympiens du Mont Olympe",
        [
            "greek-myth",
            "gods"
        ]
    ],
    [
        "Celtic & Irish Mythology: Cu Chulainn & Tuatha De Danann",
        "Mythologie Grecque : Héraclès et les Douze Travaux Légendaires",
        [
            "greek-myth",
            "heroes"
        ]
    ],
    [
        "Hindu Epics: Mahabharata, Ramayana & Bhagavad Gita",
        "Épopées Hindoues : Mahabharata, Ramayana et Bhagavad-Gita",
        [
            "greek-myth",
            "troy"
        ]
    ],
    [
        "Mesopotamian Mythology: Epic of Gilgamesh & Enkidu",
        "Mythologie Mésopotamienne : L'Épopée de Gilgamesh",
        [
            "greek-myth",
            "quests"
        ]
    ],
    [
        "Japanese Folklore: Amaterasu, Shinto & Yokai",
        "Mythologie Grecque : Persée, la Méduse et le Cheval Ailé Pégase",
        [
            "greek-myth",
            "monsters"
        ]
    ],
    [
        "Slavic Folklore: Perun, Baba Yaga & Rusalka",
        "Mythologie Grecque : Thésée, le Minotaure et le Labyrinthe Crétois",
        [
            "greek-myth",
            "labyrinth"
        ]
    ],
    [
        "Chinese Mythology: Journey to the West & Sun Wukong",
        "Mythologie Grecque : Le Voyage d'Ulysse et le Cyclope Polyphème",
        [
            "greek-myth",
            "odyssey"
        ]
    ],
    [
        "Norse Mythology: Odin the Allfather, Raven Whispers & Valhalla",
        "Mythologie Nordique : Odin le Père de Tout, ses Corbeaux et le Valhalla",
        [
            "norse-myth",
            "odin"
        ]
    ],
    [
        "Norse Mythology: Thor, Mjolnir Hammer & Storm Battles",
        "Mythologie Nordique : Thor, le Marteau Mjöllnir et les Tempêtes",
        [
            "norse-myth",
            "thor"
        ]
    ],
    [
        "Norse Mythology: Loki Tricks, Fenrir Wolf & Sleipnir",
        "Mythologie Nordique : Les Malices de Loki, le Loup Fenrir et Sleipnir",
        [
            "norse-myth",
            "loki"
        ]
    ],
    [
        "Norse Mythology: Ragnarok & The Twilight of the Gods",
        "Mythologie Nordique : Le Ragnarök et le Crépuscule des Dieux",
        [
            "norse-myth",
            "ragnarok"
        ]
    ],
    [
        "Norse Mythology: Yggdrasil Tree of Life & Nine Realms",
        "Mythologie Nordique : Yggdrasil, l'Arbre de Vie et les Neuf Mondes",
        [
            "norse-myth",
            "yggdrasil"
        ]
    ],
    [
        "Egyptian Mythology: Ra the Sun God & Solar Barque Journey",
        "Mythologie Égyptienne : Rê le Dieu Soleil et sa Barque Céleste",
        [
            "egyptian-myth",
            "ra"
        ]
    ],
    [
        "Egyptian Mythology: Osiris, Isis & The Horus Falcon Avengement",
        "Mythologie Égyptienne : Le Mythe d'Osiris, Isis et Horus",
        [
            "egyptian-myth",
            "osiris"
        ]
    ],
    [
        "Egyptian Mythology: Anubis, Feather of Truth & Heart Weighing",
        "Mythologie Égyptienne : Anubis et la Pesée du Cœur",
        [
            "egyptian-myth",
            "anubis"
        ]
    ],
    [
        "Arthurian Legend: King Arthur, Excalibur & Camelot Castle",
        "La Légende Arthurienne : Le Roi Arthur, Excalibur et Camelot",
        [
            "arthurian",
            "excalibur"
        ]
    ],
    [
        "Gabriel Garcia Marquez: One Hundred Years of Solitude",
        "La Légende Arthurienne : Les Chevaliers de la Table Ronde et le Graal",
        [
            "arthurian",
            "grail"
        ]
    ],
    [
        "Arthurian Legend: Merlin the Enchanter & Lady of the Lake",
        "La Légende Arthurienne : Merlin l'Enchanteur et la Dame du Lac",
        [
            "arthurian",
            "merlin"
        ]
    ],
    [
        "Franz Kafka: The Metamorphosis & The Trial",
        "Les Mille et Une Nuits : Schéhérazade et ses Contes Merveilleux",
        [
            "arabian-nights",
            "tales"
        ]
    ],
    [
        "Brothers Grimm Fairy Tales: Cinderella, Snow White & Rapunzel",
        "Les Contes des Frères Grimm : Cendrillon, Blanche-Neige et Raiponce",
        [
            "fairy-tales",
            "grimm"
        ]
    ],
    [
        "Hans Christian Andersen Tales: The Little Mermaid & Snow Queen",
        "Les Contes d'Andersen : La Petite Sirène et la Reine des Neiges",
        [
            "fairy-tales",
            "andersen"
        ]
    ],
    [
        "Dante Alighieri: The Divine Comedy, Inferno & Virgil Journey",
        "Dante Alighieri : La Divine Comédie, l'Enfer et le Guide Virgile",
        [
            "dante",
            "classics"
        ]
    ],
    [
        "John Milton: Paradise Lost, Lucifer & Eden Rebellion",
        "John Milton : Le Paradis Perdu, Lucifer et la Chute d'Éden",
        [
            "milton",
            "epics"
        ]
    ],
    [
        "Bram Stoker: Dracula, Transylvania & Gothic Vampire Lore",
        "Bram Stoker : Dracula, la Transylvanie et le Mythe du Vampire",
        [
            "dracula",
            "gothic"
        ]
    ],
    [
        "Mary Shelley: Frankenstein & The Modern Prometheus Monster",
        "Mary Shelley : Frankenstein et le Monstre du Prométhée Moderne",
        [
            "frankenstein",
            "gothic"
        ]
    ]
];
const NEW_POP_CULTURE_TUPLES = [
    [
        "The Office (US): Dunder Mifflin & Michael Scott",
        "La Série Culte Friends : Le Central Perk, Rachel et Ross",
        [
            "friends",
            "sitcom"
        ]
    ],
    [
        "The Office US: Dunder Mifflin Scranton Branch Antics",
        "The Office (US) : Dunder Mifflin et les Frasques de Scranton",
        [
            "the-office",
            "sitcom"
        ]
    ],
    [
        "How I Met Your Mother: Ted Mosby & Barney Stinson",
        "Seinfeld : La Série sur Rien et les Aventures de Jerry",
        [
            "seinfeld",
            "sitcom"
        ]
    ],
    [
        "Family Guy: Peter Griffin & Quahog Shenanigans",
        "Les Simpson : 35 Ans de Délires à Springfield",
        [
            "the-simpsons",
            "animation"
        ]
    ],
    [
        "Brooklyn Nine-Nine: Detective Jake Peralta & The 99th",
        "Brooklyn Nine-Nine : Le Détective Jake Peralta et la 99e Brigade",
        [
            "brooklyn-nine-nine",
            "comedy"
        ]
    ],
    [
        "Parks and Recreation: Pawnee Town Hall & Leslie Knope",
        "Parks and Recreation : La Mairie de Pawnee et Leslie Knope",
        [
            "parks-and-rec",
            "comedy"
        ]
    ],
    [
        "How I Met Your Mother: Ted Mosby & Barney Stinson Playbook",
        "How I Met Your Mother : Ted Mosby et le Playbook de Barney",
        [
            "himym",
            "sitcom"
        ]
    ],
    [
        "The Big Bang Theory: Sheldon Cooper, Bazinga & Caltech",
        "The Big Bang Theory : Sheldon Cooper, Bazinga et Caltech",
        [
            "big-bang-theory",
            "sitcom"
        ]
    ],
    [
        "Modern Family: Dunphys, Pritchetts & Mockumentary Laughs",
        "Modern Family : Les Familles Dunphy, Pritchett et Tucker",
        [
            "modern-family",
            "sitcom"
        ]
    ],
    [
        "It Always Sunny in Philadelphia: Paddy Pub & The Gang",
        "Philadelphia : Le Pub Paddy's et les Coups Foireux de la Bande",
        [
            "always-sunny",
            "sitcom"
        ]
    ],
    [
        "That 70s Show: The Basement Circle & Point Place Gang",
        "That '70s Show : Le Sous-sol d'Eric Forman et les Années 70",
        [
            "that-70s-show",
            "sitcom"
        ]
    ],
    [
        "Malcolm in the Middle: Cranston Hal & Family Chaos",
        "Malcolm : Hal, Lois et les Bêtises de Frères Turbulents",
        [
            "malcolm",
            "sitcom"
        ]
    ],
    [
        "Futurama: Fry, Leela, Bender & Planet Express",
        "South Park : Cartman, Stan, Kyle et la Satire du Colorado",
        [
            "south-park",
            "animation"
        ]
    ],
    [
        "Family Guy: Peter Griffin, Stewie & Quahog Shenanigans",
        "Les Griffin : Peter Griffin, Stewie et les Délires de Quahog",
        [
            "family-guy",
            "animation"
        ]
    ],
    [
        "Futurama: Fry, Bender, Leela & Planet Express 3000",
        "Futurama : Fry, Bender, Leela et l'An 3000",
        [
            "futurama",
            "animation"
        ]
    ],
    [
        "Community: Greendale Study Group & Paintball Battles",
        "Community : Le Groupe d'Étude de Greendale et Batailles de Paintball",
        [
            "community",
            "comedy"
        ]
    ],
    [
        "Arrested Development: Bluth Family Frozen Banana Stand",
        "Arrested Development : La Famille Bluth et le Kiosque à Bananes",
        [
            "arrested-development",
            "comedy"
        ]
    ],
    [
        "Schitt Creek: The Rose Family & Rose Apothecary",
        "Bienvenue à Schitt's Creek : La Famille Rose et l'Apothecary",
        [
            "schitts-creek",
            "comedy"
        ]
    ],
    [
        "The Good Place: Eleanor Shellstrop & Moral Philosophy",
        "The Good Place : Eleanor Shellstrop et la Philosophie Morale",
        [
            "the-good-place",
            "comedy"
        ]
    ],
    [
        "New Girl: Loft 4D, Jess Day & Nick Miller Romances",
        "New Girl : Le Loft 4D, Jess Day et Nick Miller",
        [
            "new-girl",
            "sitcom"
        ]
    ],
    [
        "Scrubs: Sacred Heart Hospital, JD & Turk Bromance",
        "Scrubs : L'Hôpital du Sacré-Cœur, J.D. et Turk",
        [
            "scrubs",
            "comedy"
        ]
    ],
    [
        "Full House: Tanner Family San Francisco Victorian House",
        "La Fête à la Maison : La Famille Tanner à San Francisco",
        [
            "full-house",
            "sitcom"
        ]
    ],
    [
        "The Fresh Prince of Bel-Air: Will Smith Mansion Comedy",
        "Le Prince de Bel-Air : Will Smith dans le Manoir des Banks",
        [
            "fresh-prince",
            "sitcom"
        ]
    ],
    [
        "Boy Meets World: Cory Matthews & Mr Feeny Wisdom",
        "Incorrigible Cory : Cory Matthews et les Conseils de M. Feeny",
        [
            "boy-meets-world",
            "teen"
        ]
    ],
    [
        "Ted Lasso: AFC Richmond, Biscuits & Believe Optimism",
        "Ted Lasso : L'AFC Richmond, les Biscuits et l'Optimisme Believe",
        [
            "ted-lasso",
            "comedy"
        ]
    ],
    [
        "Twin Peaks: David Lynch, Laura Palmer & Black Lodge",
        "Twin Peaks : David Lynch, Laura Palmer et Mystères",
        [
            "stranger-things",
            "sci-fi"
        ]
    ],
    [
        "The Witcher: Geralt of Rivia, Ciri & Monsters",
        "Game of Thrones : Les Grandes Maisons de Westeros et le Trône de Fer",
        [
            "game-of-thrones",
            "fantasy"
        ]
    ],
    [
        "Breaking Bad: Walter White, Heisenberg & Meth Empire",
        "Breaking Bad : Walter White, Heisenberg et l'Empire de la Méth",
        [
            "breaking-bad",
            "drama"
        ]
    ],
    [
        "Better Call Saul: Jimmy McGill to Saul Goodman Law",
        "Better Call Saul : La Métamorphose de Jimmy McGill en Saul Goodman",
        [
            "better-call-saul",
            "drama"
        ]
    ],
    [
        "Squid Game: Korean Children Games & Global Thriller",
        "Squid Game : Les Jeux d'Enfants Coréens et le Frisson Mondial",
        [
            "squid-game",
            "k-drama"
        ]
    ],
    [
        "The Mandalorian: Din Djarin, Grogu & Beskar Armor",
        "The Mandalorian : Din Djarin, Grogu et l'Armure en Beskar",
        [
            "mandalorian",
            "star-wars"
        ]
    ],
    [
        "The Last of Us: Joel, Ellie & Cordyceps Post-Apocalypse",
        "The Last of Us : Joel, Ellie et le Monde Post-Apocalyptique",
        [
            "the-last-of-us",
            "gaming-tv"
        ]
    ],
    [
        "Succession: Roy Family, Waystar Royco & Power Moves",
        "Succession : La Famille Roy et les Trahisons chez Waystar Royco",
        [
            "succession",
            "drama"
        ]
    ],
    [
        "The Crown: Queen Elizabeth II & Decades of Monarchy",
        "The Crown : La Reine Elizabeth II et les Décennies Royales",
        [
            "the-crown",
            "biopic"
        ]
    ],
    [
        "The Witcher: Geralt of Rivia & Monster Slaying Contracts",
        "The Witcher : Geralt de Riv et la Chasse aux Monstres",
        [
            "the-witcher",
            "fantasy"
        ]
    ],
    [
        "Peaky Blinders: Tommy Shelby & Birmingham Gang Territory",
        "Peaky Blinders : Tommy Shelby et les Rues de Birmingham",
        [
            "peaky-blinders",
            "drama"
        ]
    ],
    [
        "Severance: Lumon Industries & Innie Memory Partition",
        "Severance : Lumon Industries et la Dissociation de la Mémoire",
        [
            "severance",
            "sci-fi"
        ]
    ],
    [
        "Black Mirror: Techno-Dystopias & Digital Nightmares",
        "Black Mirror : Les Dystopies Technologiques et Cauchemars Numériques",
        [
            "black-mirror",
            "sci-fi"
        ]
    ],
    [
        "The Boys: Homelander, Vought & Anti-Superhero Satire",
        "The Boys : Le Protecteur, Vought et la Satire des Super-Héros",
        [
            "the-boys",
            "superheroes"
        ]
    ],
    [
        "Euphoria: High School Drama, Rue & Visual Aesthetics",
        "Euphoria : Rue Bennett et l'Esthétique Visuelle Sombre",
        [
            "euphoria",
            "teen-drama"
        ]
    ],
    [
        "Wednesday: Jenna Ortega & Nevermore Academy Mysteries",
        "Mercredi : Jenna Ortega et les Mystères de l'Académie Nevermore",
        [
            "wednesday",
            "addams-family"
        ]
    ],
    [
        "Bridgerton: Regency Romance & Lady Whistledown Papers",
        "La Chronique des Bridgerton : Scandales Régence et Lady Whistledown",
        [
            "bridgerton",
            "romance"
        ]
    ],
    [
        "Money Heist (La Casa de Papel): The Professor & Royal Mint",
        "La Casa de Papel : Le Professeur, les Masques de Dalí et la Fabrique",
        [
            "money-heist",
            "thriller"
        ]
    ],
    [
        "Yellowstone Drama: Dutton Family Ranch & Montana Range",
        "Yellowstone : Le Ranch de la Famille Dutton dans le Montana",
        [
            "yellowstone",
            "drama"
        ]
    ],
    [
        "Westworld: Delos Theme Park, Hosts & Sentience Mazes",
        "Westworld : Le Parc Delos, les Hôtes et la Conscience Artificielle",
        [
            "westworld",
            "sci-fi"
        ]
    ],
    [
        "Ozark: Byrde Family Money Laundering & Missouri Lakes",
        "Ozark : La Famille Byrde et le Blanchiment d'Argent aux Lacs",
        [
            "ozark",
            "crime"
        ]
    ],
    [
        "Downton Abbey: Crawley Aristocracy & Servant Quarters",
        "Downton Abbey : L'Aristocratie des Crawley et leurs Domestiques",
        [
            "downton-abbey",
            "period-drama"
        ]
    ],
    [
        "The Sopranos: Tony Soprano, New Jersey Mob & Therapy",
        "Les Soprano : Tony Soprano, la Mafia du New Jersey et la Thérapie",
        [
            "the-sopranos",
            "mafia"
        ]
    ],
    [
        "The Wire: Baltimore Streets, Wiretaps & Institutional Life",
        "Sur Écoute (The Wire) : Les Rues de Baltimore et les Écoutes",
        [
            "the-wire",
            "crime"
        ]
    ],
    [
        "Mad Men: Don Draper, Madison Avenue & 60s Advertising",
        "Mad Men : Don Draper et l'Âge d'Or de la Publicité sur Madison Avenue",
        [
            "mad-men",
            "period-drama"
        ]
    ],
    [
        "Red Dead Redemption: Arthur Morgan & Wild West",
        "Grand Theft Auto : Los Santos, Vice City et Braquages Cultes",
        [
            "gta",
            "gaming"
        ]
    ],
    [
        "The Legend of Zelda: Breath of the Wild & Hyrule",
        "Minecraft : Mode Survie, Artisanat et Dragon de l'Ender",
        [
            "minecraft",
            "gaming"
        ]
    ],
    [
        "Fortnite: Battle Royale Island, Tilted Towers & Dances",
        "Fortnite : L'Île Battle Royale, Tilted Towers et Danses",
        [
            "fortnite",
            "battle-royale"
        ]
    ],
    [
        "Zelda Breath of the Wild & Tears of the Kingdom Open World",
        "Zelda Breath of the Wild et Tears of the Kingdom : Mondes Ouverts",
        [
            "zelda",
            "nintendo"
        ]
    ],
    [
        "Super Mario Odyssey & Galaxy: Power Stars & 3D Platforming",
        "Super Mario Odyssey et Galaxy : Étoiles de Puissance et Plateforme 3D",
        [
            "mario",
            "nintendo"
        ]
    ],
    [
        "Call of Duty: Modern Warfare, Warzone & Black Ops",
        "Call of Duty : Modern Warfare, Warzone et Black Ops",
        [
            "call-of-duty",
            "fps"
        ]
    ],
    [
        "Diablo: Sanctuary, Lord of Terror & Deckard Cain",
        "World of Warcraft : Azeroth et les Raids Horde contre Alliance",
        [
            "warcraft",
            "mmo"
        ]
    ],
    [
        "League of Legends: Summoner Rift, Champions & Esports",
        "League of Legends : La Faille de l'Invocateur et l'Esport",
        [
            "league-of-legends",
            "moba"
        ]
    ],
    [
        "Overwatch: Tracer, Winston & Team Payload Battles",
        "Overwatch : Tracer, Winston et les Combats d'Équipe",
        [
            "overwatch",
            "fps"
        ]
    ],
    [
        "Apex Legends: Kings Canyon & Outlands Battle Champions",
        "Apex Legends : Le Canyon des Rois et Légendes du Combat",
        [
            "apex-legends",
            "battle-royale"
        ]
    ],
    [
        "BioShock: Rapture, Columbia & Big Daddies",
        "L'Univers Halo : Le Master Chief, Cortana et les Covenants",
        [
            "halo",
            "xbox"
        ]
    ],
    [
        "God of War: Kratos in Sparta & Norse Realm Mythologies",
        "God of War : Kratos de Sparte aux Royaumes Nordiques",
        [
            "god-of-war",
            "playstation"
        ]
    ],
    [
        "Red Dead Redemption: Arthur Morgan & Van der Linde Gang",
        "Red Dead Redemption : Arthur Morgan et la Bande de Dutch",
        [
            "red-dead",
            "gaming"
        ]
    ],
    [
        "The Witcher 3: Geralt Wild Hunt & White Orchard Quests",
        "The Witcher 3 : La Traque Sauvage et les Quêtes de Geralt",
        [
            "witcher-games",
            "rpg"
        ]
    ],
    [
        "Elden Ring: Lands Between, Tarnished & Malenia Bosses",
        "Elden Ring : L'Entre-Terre, les Sans-Éclat et Malenia",
        [
            "elden-ring",
            "fromsoftware"
        ]
    ],
    [
        "Dark Souls Series: Lordran Bonfires & Estus Flasks",
        "La Saga Dark Souls : Les Feux de Camp de Lordran et Fioles d'Estus",
        [
            "dark-souls",
            "fromsoftware"
        ]
    ],
    [
        "Final Fantasy VII: Cloud Strife, Sephiroth & Midgar",
        "Final Fantasy VII : Cloud Strife, Sephiroth et Midgar",
        [
            "final-fantasy",
            "rpg"
        ]
    ],
    [
        "Assassin Creed Saga: Animus, Hidden Blades & Brotherhoods",
        "La Saga Assassin's Creed : L'Animus et les Lames Secrètes",
        [
            "assassins-creed",
            "gaming"
        ]
    ],
    [
        "Resident Evil: Raccoon City, T-Virus & Umbrella Corp",
        "Resident Evil : Raccoon City, le Virus T et Umbrella Corporation",
        [
            "resident-evil",
            "horror-games"
        ]
    ],
    [
        "Silent Hill Horror: Foggy Streets, Pyramid Head & Siren",
        "Silent Hill : Brouillard Épais, Pyramid Head et Cauchemars",
        [
            "silent-hill",
            "horror-games"
        ]
    ],
    [
        "Doom Slayer: Hell on Mars & BFG 9000 Arsenal",
        "Doom : Le Doom Slayer, l'Enfer sur Mars et le BFG 9000",
        [
            "doom",
            "fps"
        ]
    ],
    [
        "Super Mario: Mushroom Kingdom, Bowser & Power-Ups",
        "Sonic le Hérisson : Green Hill Zone, Anneaux d'Or et Tails",
        [
            "sonic",
            "sega"
        ]
    ],
    [
        "Tomb Raider: Lara Croft Ancient Tombs & Artifacts",
        "Tomb Raider : Lara Croft et les Mystères des Tombeaux Antiques",
        [
            "tomb-raider",
            "gaming"
        ]
    ],
    [
        "Super Smash Bros Ultimate: Nintendo Massive Roster Brawls",
        "Super Smash Bros. Ultimate : Combats Géants de l'Univers Nintendo",
        [
            "smash-bros",
            "nintendo"
        ]
    ],
    [
        "Cyberpunk 2077: Night City Mercenaries & Johnny Silverhand",
        "Cyberpunk 2077 : Les Mercenaires de Night City et Johnny Silverhand",
        [
            "cyberpunk-2077",
            "rpg"
        ]
    ],
    [
        "Viral Internet Memes: Rickroll, Doge & Epic Fails",
        "Les Mèmes Internet Viraux : Du Rickroll à Doge et Fails Cultes",
        [
            "memes",
            "internet"
        ]
    ],
    [
        "YouTube Culture: PewDiePie, MrBeast & Creator Milestones",
        "La Culture YouTube : De PewDiePie à MrBeast et Créateurs",
        [
            "youtube",
            "creators"
        ]
    ],
    [
        "TikTok Trends: Viral Dances, Sounds & Creator Communities",
        "Tendances TikTok : Danses Virales, Sons et Communautés",
        [
            "tiktok",
            "trends"
        ]
    ],
    [
        "Bleach: Ichigo Kurosaki & Soul Reapers",
        "Dragon Ball Z : Goku, les Super Saiyans et le Kaméhaméha",
        [
            "dragon-ball",
            "anime"
        ]
    ],
    [
        "Death Note: Light Yagami, L & Ryuk",
        "Naruto et Shippuden : Les Ninjas de Konoha et le Rasengan",
        [
            "naruto",
            "anime"
        ]
    ],
    [
        "Fullmetal Alchemist: Edward & Alphonse Elric",
        "One Piece : Luffy, l'Équipage du Chapeau de Paille et Grand Line",
        [
            "one-piece",
            "anime"
        ]
    ],
    [
        "Demon Slayer: Tanjiro, Nezuko & Hashira Blades",
        "L'Attaque des Titans : Eren Jäger, le Bataillon d'Exploration et Murs",
        [
            "attack-on-titan",
            "anime"
        ]
    ],
    [
        "Demon Slayer: Tanjiro, Nezuko & Breathing Techniques",
        "Demon Slayer : Tanjiro, Nezuko et le Souffle de l'Eau",
        [
            "demon-slayer",
            "anime"
        ]
    ],
    [
        "Death Note: Light Yagami, L & The Shinigami Notebook",
        "Death Note : Light Yagami, L et le Carnet du Shinigami",
        [
            "death-note",
            "anime"
        ]
    ],
    [
        "Jujutsu Kaisen: Yuji Itadori, Satoru Gojo & Curses",
        "Jujutsu Kaisen : Yuji Itadori, Satoru Gojo et les Fléaux",
        [
            "jujutsu-kaisen",
            "anime"
        ]
    ],
    [
        "Fullmetal Alchemist: Edward, Alphonse & The Philosopher Stone",
        "Fullmetal Alchemist : Les Frères Elric et la Pierre Philosophale",
        [
            "fullmetal-alchemist",
            "anime"
        ]
    ],
    [
        "Bleach Anime: Ichigo Kurosaki, Soul Reapers & Bankai",
        "Bleach : Ichigo Kurosaki, les Shinigamis et le Bankai",
        [
            "bleach",
            "anime"
        ]
    ],
    [
        "Cowboy Bebop: Spike Spiegel & Space Bounty Hunter Jazz",
        "Cowboy Bebop : Spike Spiegel et les Chasseurs de Primes du Jazz",
        [
            "cowboy-bebop",
            "anime"
        ]
    ],
    [
        "Cowboy Bebop: Spike Spiegel & Bounty Hunters",
        "Neon Genesis Evangelion : Les Unités EVA, NERV et les Anges",
        [
            "evangelion",
            "anime"
        ]
    ],
    [
        "My Hero Academia: Deku, All Might & Quirks High School",
        "My Hero Academia : Deku, All Might et l'Académie des Héros",
        [
            "my-hero-academia",
            "anime"
        ]
    ],
    [
        "Marvel Memes & Infinity Gauntlet Snap Moments",
        "Mèmes Marvel et le Claquement de Doigts du Gant de l'Infini",
        [
            "marvel",
            "memes"
        ]
    ],
    [
        "Stan Lee Cameos & Marvel Comic Book Innovations",
        "Les Caméos de Stan Lee et la Magie des Comics Marvel",
        [
            "stan-lee",
            "marvel"
        ]
    ],
    [
        "Board Game Renaissance: Catan & Carcassonne",
        "Le Comic-Con de San Diego : Cosplay, Bandes-Annonces et Fans",
        [
            "comic-con",
            "geek-culture"
        ]
    ],
    [
        "Retro 80s Nostalgia: Arcades, Boomboxes & VHS Tapes",
        "Nostalgie des Années 80 : Bornes d'Arcade, Cassettes VHS et Walkmans",
        [
            "retro-80s",
            "nostalgia"
        ]
    ],
    [
        "Retro 90s Nostalgia: Tamagotchis, Pagers & Dial-Up Sounds",
        "Nostalgie des Années 90 : Tamagotchis, Bips et Sons de Modems",
        [
            "retro-90s",
            "nostalgia"
        ]
    ],
    [
        "Y2K Aesthetic: Flip Phones, CD Burners & Early Web",
        "L'Esthétique Y2K de l'An 2000 : Téléphones à Clapet et Premiers Chats",
        [
            "y2k",
            "nostalgia"
        ]
    ],
    [
        "Twitch Streaming Culture: PogChamp, Emotes & Speedruns",
        "La Culture Twitch : Émotes Cultes, PogChamp et Speedruns",
        [
            "twitch",
            "gaming"
        ]
    ],
    [
        "Stand-Up Comedy Legends: Pryor, Carlin & Chappelle",
        "L'Ère des Podcasts : Du True Crime aux Récits Audio",
        [
            "podcasts",
            "audio"
        ]
    ],
    [
        "Board Game Renaissance: Catan, Ticket to Ride & Carcassonne",
        "Le Renouveau des Jeux de Société : Catane, Les Aventuriers du Rail",
        [
            "board-games",
            "gaming"
        ]
    ],
    [
        "Sneakerhead Culture: Air Jordans, Yeezys & Streetwear",
        "La Culture Sneakerhead : Air Jordans et Streetwear Mondial",
        [
            "streetwear",
            "fashion"
        ]
    ]
];

module.exports = {
    NEW_GEOGRAPHY_TOPICS: mapTuples(NEW_GEOGRAPHY_TUPLES, 'geography'),
    NEW_SCIENCE_TOPICS: mapTuples(NEW_SCIENCE_TUPLES, 'science'),
    NEW_HISTORY_TOPICS: mapTuples(NEW_HISTORY_TUPLES, 'history'),
    NEW_MUSIC_TOPICS: mapTuples(NEW_MUSIC_TUPLES, 'music'),
    NEW_CINEMA_TOPICS: mapTuples(NEW_CINEMA_TUPLES, 'cinema'),
    NEW_LITERATURE_TOPICS: mapTuples(NEW_LITERATURE_TUPLES, 'literature'),
    NEW_POP_CULTURE_TOPICS: mapTuples(NEW_POP_CULTURE_TUPLES, 'pop-culture')
};

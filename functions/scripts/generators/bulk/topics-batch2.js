/**
 * topics-batch2.js
 *
 * 700 Broad Umbrella Quizzes (100 per category) for Tregz Quiz Catalog.
 * Curated for zero micro-focus collisions, comprehensive director filmographies,
 * author core canons, civilizational epochs, geological formations, and rich gameplay sagas.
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
        "Parana & Iguacu River Basins: Rainforest Cataracts & Hydroelectric Dams",
        "Bassins des Fleuves Parana et Iguazu : Cascades Tropicales et Barrages",
        ["rivers", "south-america"]
    ],
    [
        "Pantanal Wetlands: Worlds Largest Tropical Wetland & Biome",
        "Zone Humide du Pantanal : Plus Grande Zone Inondable Tropicale du Monde",
        ["wetlands", "brazil"]
    ],
    [
        "Galapagos Archipelago: Volcanic Bioregion & Marine Sanctuary",
        "Archipel des Galapagos : Bioregion Volcanique et Sanctuaire Marin",
        ["islands", "ecuador"]
    ],
    [
        "Melanesia & Coral Triangle: New Guinea to Fiji Marine Biodiversity",
        "Melanesie et Triangle de Corail : De la Nouvelle-Guinee aux Fidji",
        ["oceans", "pacific"]
    ],
    [
        "Ile-de-France & Seine River Basin: Topography, Forests & Urban Geography",
        "Ile-de-France et Bassin de la Seine : Topographie, Forets et Geographie",
        ["regions", "france"]
    ],
    [
        "Hudson River Valley & New York Harbor: Estuaries, Palisades & Watersheds",
        "Vallee de l'Hudson et Baie de New York : Estuaires et Bassins Versants",
        ["rivers", "usa"]
    ],
    [
        "Lazio & Tiber Valley: Volcanic Lakes, Apennines & Roman Campagna",
        "Latium et Vallee du Tibre : Lacs Volcaniques et Campagne Romaine",
        ["regions", "italy"]
    ],
    [
        "Indo-Gangetic Plain: Yamuna, Ganges & Northern Indian Fertile Basins",
        "Plaine Indo-Gangetique : Bassins Fertiles de l'Indus et du Gange",
        ["plains", "india"]
    ],
    [
        "Sydney Basin & Blue Mountains: Sandstone Plateaus & Pacific Coastal Bays",
        "Bassin de Sydney et Montagnes Bleues : Plateaux Greseux et Baies",
        ["landscapes", "australia"]
    ],
    [
        "Tuscany & Arno River Basin: Rolling Hills, Val d'Orcia & Chianti Landscapes",
        "Toscane et Vallee de l'Arno : Collines du Val d'Orcia et Chianti",
        ["regions", "italy"]
    ],
    [
        "Persian Gulf Coasts & Arabian Dune Fields: Rub' al Khali to Coastal Sabkhas",
        "Golfe Persique et Dunes d'Arabie : Du Rub al-Khali aux Sebkhas Cotieres",
        ["deserts", "middle-east"]
    ],
    [
        "San Francisco Bay Area & Coast Ranges: Estuaries, Redwoods & Marine Fog",
        "Baie de San Francisco : Estuaires, Forets de Sequioas et Brouillards",
        ["coasts", "usa"]
    ],
    [
        "Salisbury Plain & Chalk Downlands: Wiltshire Karst, White Horses & Barrows",
        "Plaine de Salisbury et Collines Crayeuses : Karst du Wiltshire",
        ["landscapes", "uk"]
    ],
    [
        "Antrim Plateau & Irish Coastal Glens: Basalt Traps, Rathlin & Sea Cliffs",
        "Plateau d'Antrim et Vallees Cotieres Irlandaises : Falaises de Basalte",
        ["coasts", "ireland"]
    ],
    [
        "The Burren & Atlantic Karst: Glaciated Limestone Pavements & Western Irish Terranes",
        "Le Burren et Karst Atlantique : Pavements Calcaires de l'Ouest Irlandais",
        ["geology", "ireland"]
    ],
    [
        "Niagara Escarpment & Great Lakes Basins: Paleozoic Cliffs, Gorges & Vineyards",
        "Escarpement du Niagara et Grands Lacs : Falaises Paleozoiques et Gorges",
        ["landscapes", "north-america"]
    ],
    [
        "Pennine Alps & Valais Valleys: Monte Rosa, Glacial Horns & High Passes",
        "Alpes Pennines et Valais : Mont Rose, Aiguilles Glaciaires et Cols",
        ["mountains", "alps"]
    ],
    [
        "Gulf of Tonkin & Red River Delta: Karstic Archipelagos, Mangroves & Annamite Ranges",
        "Golfe du Tonkin et Delta du Fleuve Rouge : Archipels Karstiques et Mangroves",
        ["bays", "asia"]
    ],
    [
        "Anatolian Travertine Basins & Thermal Rift Valleys: Buyuk Menderes & Geothermal Landscapes",
        "Bassins de Travertin d'Anatolie : Vallees de Rift et Sources Thermales",
        ["geology", "turkey"]
    ],
    [
        "Jordan Rift Valley: Dead Sea Depression, Sea of Galilee & Arabah Desert",
        "Vallee du Rift Jordanien : Depression de la Mer Morte et Desert d'Arabah",
        ["valleys", "middle-east"]
    ],
    [
        "Bolivian Altiplano & High Puna Salt Flats: Coipasa, Laguna Colorada & Lithium Basins",
        "Altiplano Bolivien et Salars de la Puna : Lagunes et Deserts de Sel",
        ["plains", "south-america"]
    ],
    [
        "Central Anatolian Volcanic Plateaus: Erciyes Ignimbrites, Tuff Valleys & Steppes",
        "Plateaux Volcaniques d'Anatolie Centrale : Vallees de Tuf et Steppes",
        ["geology", "turkey"]
    ],
    [
        "Eastern African Strato-Volcanoes: Kilimanjaro, Mount Kenya & Ngorongoro Highlands",
        "Strato-Volcans d'Afrique de l'Est : Kilimandjaro, Mont Kenya et Ngorongoro",
        ["volcanoes", "africa"]
    ],
    [
        "Subalpine Italian Glacial Lakes: Garda, Maggiore, Como & Prealpine Valleys",
        "Grands Lacs Glaciaires Subalpins : Garde, Majeur, Come et Prealpes",
        ["lakes", "italy"]
    ],
    [
        "Canadian Rockies & Continental Ranges: Columbia Icefield, Athabasca & Glacial Canyons",
        "Rocheuses Canadiennes : Champ de Glace Columbia et Canyons Glaciaires",
        ["mountains", "canada"]
    ],
    [
        "Greater Yellowstone Ecosystem: Caldera Supervolcano, Snake River Headwaters & Teton Faults",
        "Ecosysteme du Grand Yellowstone : Supervolcan, Geysers et Faille de Teton",
        ["geology", "usa"]
    ],
    [
        "Great Wall of China Dynastic Frontiers: Hexi Corridor, Yumen Pass & Northern Steppes",
        "Frontieres Dynastiques de la Grande Muraille : Corridor du Hexi et Steppes",
        ["borders", "china"]
    ],
    [
        "Sacred Valley & Peruvian Andes: Urubamba Canyon, Vilcabamba & Incan Terraces",
        "Vallee Sacree des Andes Peruviennes : Canyon de l'Urubamba et Terrasses",
        ["valleys", "peru"]
    ],
    [
        "Giza Plateau & Lower Nile Valley: Memphis Necropolis, Floodplains & Delta Margin",
        "Plateau de Gizeh et Basse-Vallee du Nil : Necropoles et Plaine Alluviale",
        ["valleys", "egypt"]
    ],
    [
        "Catalan Coastal Ranges & Montserrat: Conglomerate Needles, Llobregat & Pyrenean Foothills",
        "Cordilleres Cotieres Catalanes et Montserrat : Aiguilles de Conglomerat",
        ["mountains", "spain"]
    ],
    [
        "Thames Estuary & London Basin: Clay Basins, Tidal Floodplains & North Downs",
        "Estuaire de la Tamise et Bassin de Londres : Plaines Alluviales et Marais",
        ["rivers", "uk"]
    ],
    [
        "Attica Peninsula & Saronic Gulf: Parnitha Mountains, Olive Plains & Aegean Inlets",
        "Peninsule de l'Attique et Golfe Saronique : Monts Parnitha et Plaines",
        ["peninsulas", "greece"]
    ],
    [
        "Shara & Mount Seir Sandstone Canyons: Wadi Rum to Petra Rift Valley Formations",
        "Canyons Greseux du Mont Seir : Formations du Wadi Rum a Petra",
        ["canyons", "jordan"]
    ],
    [
        "Tonle Sap Basin & Angkor Plains: Floodplain Ecosystems, Cardamom Mountains & Siem Reap River",
        "Bassin du Tonle Sap et Plaines d'Angkor : Zones Inondables du Cambodge",
        ["wetlands", "asia"]
    ],
    [
        "Bavarian Alps & Allgau Foreland: Foehn Valleys, Glacial Tarns & Limestone Foothills",
        "Alpes Bavaroises et Piemont de l'Allgau : Vallees a Foehn et Lacs Alpins",
        ["mountains", "germany"]
    ],
    [
        "Andalusian Betic Cordillera & Genil Valley: Sierra Nevada, Vega of Granada & Olive Terraces",
        "Cordilleres Betiques et Vallee du Genil : Sierra Nevada et Vega Andalouse",
        ["mountains", "spain"]
    ],
    [
        "Normandy-Brittany Gulf & Tidal Estuaries: Couesnon River, Salt Marshes & Granite Islets",
        "Golfe Normand-Breton et Baies a Marees : Marais Salants et Ilots Granitiques",
        ["coasts", "france"]
    ],
    [
        "Dalmatian Coast & Dinaric Karst: Limestone Fjords, Adriatic Archipelagos & Poljes",
        "Cote Dalmate et Karst Dinarique : Fjords Mediterraneens et Ilots",
        ["coasts", "croatia"]
    ],
    [
        "Yucatan Peninsula Karst: Cenotes, Chicxulub Ring & Lowland Maya Rainforests",
        "Karst de la Peninsule du Yucatan : Cenotes et Forets Tropicales Basses",
        ["geology", "mexico"]
    ],
    [
        "Bosphorus Strait & Sea of Marmara: Thracian Peninsulas, Golden Horn & Dardanelles",
        "Detroit du Bosphore et Mer de Marmara : Corne d'Or et Dardanelles",
        ["straits", "turkey"]
    ],
    [
        "Kanto Plain & Tokyo Bay: Volcanic Ash Lowlands, Tama Hills & Pacific Watersheds",
        "Plaine du Kanto et Baie de Tokyo : Cendres Volcaniques et Collines de Tama",
        ["plains", "japan"]
    ],
    [
        "Greater London Urban Geography: Thames Drainage, Green Belt & Inner Boroughs",
        "Geographie Urbaine du Grand Londres : Bassin de Drainage et Ceinture Verte",
        ["urban", "uk"]
    ],
    [
        "Paris Basin & Ile-de-France Hydrography: Seine Meanders, Marne & Forest Relicts",
        "Bassin Parisien et Hydrographie d'Ile-de-France : Meandres et Forets",
        ["rivers", "france"]
    ],
    [
        "Seven Hills & Tiber Meanders: Volcanic Tuff Ridges & Roman River Terraces",
        "Sept Collines et Meandres du Tibre : Reliefs de Tuf et Terrasses",
        ["landscapes", "italy"]
    ],
    [
        "Nile Delta & Cairo Confluence: Alluvial Fans, Rosette Branch & Desert Margins",
        "Delta du Nil et Confluence du Caire : Plaines Alluviales et Bordures",
        ["deltas", "egypt"]
    ],
    [
        "Chao Phraya River Basin: Central Thai Floodplains, Canals & Gulf of Thailand",
        "Bassin du Fleuve Chao Phraya : Plaines d'Inondation et Golfe de Thailande",
        ["rivers", "thailand"]
    ],
    [
        "Han River Basin & Seoul Hills: Bukhansan Granites, Valley Gorges & Yellow Sea Coast",
        "Bassin du Fleuve Han et Reliefs de Seoul : Granites du Bukhansan",
        ["rivers", "korea"]
    ],
    [
        "Meseta Central & Tagus Basin: Spanish Tablelands, Guadarrama & Cereal Plains",
        "Meseta Centrale et Bassin du Tage : Hauts-Plateaux d'Espagne",
        ["plateaus", "spain"]
    ],
    [
        "Spree-Havel River System: Glacial Valley Sandlands, Brandenburg Lakes & Berlin Plain",
        "Reseau Spree-Havel : Vallees Glaciaires et Lacs du Brandebourg",
        ["rivers", "germany"]
    ],
    [
        "Rio de la Plata Estuary: Parana Delta, Pampas Grasslands & Porteno Waterfronts",
        "Estuaire du Rio de la Plata : Delta du Parana et Plaines de la Pampa",
        ["estuaries", "south-america"]
    ],
    [
        "Guanabara Bay & Rio Coastal Massifs: Sugarloaf Gneiss, Tijuca Forest & Atlantic Litoral",
        "Baie de Guanabara et Massifs de Rio : Gneiss du Pain de Sucre et Tijuca",
        ["bays", "brazil"]
    ],
    [
        "Port Jackson & Cumberland Plain: Drowned River Valleys, Botany Bay & Pacific Headlands",
        "Port Jackson et Plaine de Cumberland : Ria de Sydney et Caps Pacifiques",
        ["coasts", "australia"]
    ],
    [
        "Lake Ontario Basin & Golden Horseshoe: Niagara Peninsula, Escarpment & Toronto Shorelines",
        "Bassin du Lac Ontario et Fer a Cheval Dore : Peninsule du Niagara",
        ["lakes", "canada"]
    ],
    [
        "Valley of Mexico & Endorheic Basin: Texcoco Paleolakes, Anahuac Plateau & Volcanic Rings",
        "Vallee de Mexico et Bassin Endoreique : Paleolacs et Plateau de l'Anahuac",
        ["valleys", "mexico"]
    ],
    [
        "Amstel River & Dutch Polderlands: Reclaimed Peat bogs, IJ Bay & Concentric Dike Grids",
        "Fleuve Amstel et Polders Neerlandais : Tourbieres et Digues Reclamées",
        ["wetlands", "netherlands"]
    ],
    [
        "Vienna Basin & Danube Gate: Eastern Alps Foothills, Marchfeld Plain & Thermal Springs",
        "Bassin de Vienne et Porte du Danube : Piemont des Alpes et Marchfeld",
        ["valleys", "austria"]
    ],
    [
        "Straits of Johor & Singapore Maritime Crossroads: Keppel Harbour, Riau Archipelago & Mangrove Islands",
        "Detroit de Johor et Carrefour de Singapour : Ports et Mangroves",
        ["straits", "singapore"]
    ],
    [
        "Cape Peninsula & Table Mountain Massif: Fynbos Floral Biome, False Bay & Atlantic Ocean",
        "Peninsule du Cap et Montagne de la Table : Biome du Fynbos et Baies",
        ["peninsulas", "south-africa"]
    ],
    [
        "Lake Malaren Archipelagos & Baltic Outlets: Glacial Eskers, Skerries & Swedish Fjords",
        "Archipels du Lac Malaren et Baies Baltiques : Eskers et Skerries de Suede",
        ["lakes", "sweden"]
    ],
    [
        "Vltava Basin & Bohemian Massif: Prague Valley, Elbe Confluence & Rolling Uplands",
        "Bassin de la Vltava et Massif de Boheme : Confluence de l'Elbe",
        ["rivers", "czechia"]
    ],
    [
        "Po River Valley & Emilia-Romagna Lowlands: Alpine Alluvium, Apennine Watersheds & Adriatic Delta",
        "Plaine du Po et Bassin d'Emilie-Romagne : Alluvions et Delta Adriatique",
        ["rivers", "italy"]
    ],
    [
        "Aquitaine Basin & Garonne Valleys: Bordeaux Terraces, Landes Forest & Pyrenean Piedmont",
        "Bassin Aquitain et Vallees de la Garonne : Foret des Landes et Terrasses",
        ["plains", "france"]
    ],
    [
        "Japanese Inland Sea & Seto Coast: Maritime Islands, Tidal Whirlpools & Shikoku Ridges",
        "Mer Interieure de Seto : Iles Littorales et Tourbillons de Maree",
        ["seas", "japan"]
    ],
    [
        "Mexican Central Highlands & Trans-Mexican Volcanic Belt: Bajio Plains, Agave Valleys & Canyons",
        "Hauts-Plateaux du Mexique et Ceinture Neovolcanique : Plaines du Bajio",
        ["plateaus", "mexico"]
    ],
    [
        "Deccan Plateau & Western Ghats: Basalt Traps, Godavari Headwaters & Rainshadow Forests",
        "Plateau du Deccan et Ghats Occidentaux : Trapps Basaltiques et Forets",
        ["plateaus", "india"]
    ],
    [
        "Guadalquivir River Basin: Andalusian Lowlands, Donana Marshes & Sierra Morena",
        "Bassin du Guadalquivir : Basses Terres Andalouses et Marais de Donana",
        ["rivers", "spain"]
    ],
    [
        "Khorat Plateau & Isan Wetlands: Mun River Basin, Sandstone Ranges & Mekong Borderlands",
        "Plateau de Khorat et Zones Humides de l'Isan : Bassin de la Riviere Mun",
        ["plateaus", "thailand"]
    ],
    [
        "Annamite Range & Central Vietnamese Coasts: Truong Son Forests, Coastal Lagoons & Passes",
        "Chaine Annamitique et Littoral du Centre Vietnam : Forets du Truong Son",
        ["mountains", "vietnam"]
    ],
    [
        "Peloponnese Peninsula & Pindus Mountain Spine: Taygetus Ranges, Corinth Isthmus & Gulfs",
        "Peninsule du Peloponnese et Massif du Pinde : Monts Taygete et Isthme",
        ["peninsulas", "greece"]
    ],
    [
        "Sichuan Basin & Red Sandstone Valleys: Min River, Mount Emei & Dujiangyan Watershed",
        "Bassin du Sichuan et Vallees Rouges : Fleuve Min et Mont Emei",
        ["basins", "china"]
    ],
    [
        "Ozark Plateau & Ouachita Mountains: Karst Springs, Boston Mountains & Interior Highlands",
        "Plateau des Ozarks et Monts Ouachita : Karsts et Hautes Terres Interieures",
        ["plateaus", "usa"]
    ],
    [
        "Anatolian High Plateau & Taurus Ranges: Lake Tuz Endorheic Basin & Cilician Gates",
        "Hauts Plateaux d'Anatolie et Monts Taurus : Bassin du Lac Tuz",
        ["plateaus", "turkey"]
    ],
    [
        "Mount Lebanon Range & Beqaa Valley: Limestone Pinnacles, Litani River & Anti-Lebanon",
        "Chaine du Mont-Liban et Vallee de la Bekaa : Vallees du Litani",
        ["mountains", "lebanon"]
    ],
    [
        "Rif Mountains & Moroccan Atlantic Coastal Plains: Sebou River Basin, Cork Forests & Meseta",
        "Monts du Rif et Plaines Atlantiques du Maroc : Bassin du Sebou",
        ["mountains", "morocco"]
    ],
    [
        "Amazon River Basin & Tropical Rainforests: Solimoes, Rio Negro & Varzea Ecosystems",
        "Bassin Versant de l'Amazone : Fleuves Solimoes, Rio Negro et Varzeas",
        ["rainforests", "brazil"]
    ],
    [
        "Pampas Grasslands & Argentine Humid Plains: Ombu Savannas, Parana Lowlands & Fertile Soils",
        "Plaines de la Pampa et Terres Humides Argentines : Savanes Fertiles",
        ["grasslands", "argentina"]
    ],
    [
        "Korean Peninsula Geomorphology: Taebaek Mountain Spine, West Coast Mudflats & Yellow Sea",
        "Geomorphologie de la Peninsule Coreenne : Monts Taebaek et Vasières",
        ["peninsulas", "korea"]
    ],
    [
        "Pennines & Yorkshire Dales: Limestone Pavements, Gritstone Edges & Northern English Moors",
        "Chaine des Pennines et Yorkshire Dales : Pavements Calcaires du Nord",
        ["hills", "uk"]
    ],
    [
        "Black Forest & Upper Rhine Graben: Crystalline Massifs, Rift Valleys & Vosges Symmetry",
        "Foret-Noire et Fosse Rhenan : Massifs Cristallins et Fosses d'Effondrement",
        ["forests", "germany"]
    ],
    [
        "Ardennes Uplands & Meuse Gorge: Hercynian Schists, Dense Deciduous Forests & Belgian Karst",
        "Hauts Plateaux Ardennais et Gorge de la Meuse : Schistes Hercyniens",
        ["forests", "belgium"]
    ],
    [
        "Hawaiian Volcanic Chain: Shield Volcanoes, Kilauea Basalts & Coral Reef Ecology",
        "Archipel Volcanique d'Hawai : Volcans Boucliers et Laves Basaltiques",
        ["volcanoes", "islands"]
    ],
    [
        "Lesser Sunda Islands: Wallace Line Biogeography, Komodo Dragons & Volcanic Arcs",
        "Petites Iles de la Sonde : Ligne de Wallace et Arcs Volcaniques",
        ["islands", "indonesia"]
    ],
    [
        "Madagascar Island Bioregions: Spiny Forests, Tsingy Formations & Endemic Lemur Habitats",
        "Bioregions de Madagascar : Forets Epineuses et Habitats de Lemuriens",
        ["islands", "madagascar"]
    ],
    [
        "Icelandic Volcanic Plateau: Mid-Atlantic Rift, Vatnajokull Ice Cap & Basalt Columns",
        "Plateau Volcanique d'Islande : Rift Medio-Atlantique et Calotte Glaciaire",
        ["islands", "iceland"]
    ],
    [
        "Cyclades Archipelago: Aegean Volcanic Arcs, Caldera Cliffs & Submerged Terranes",
        "Archipel des Cyclades : Arcs Volcaniques Egeens et Falaises de Caldeira",
        ["islands", "greece"]
    ],
    [
        "Sicilian Apennines & Mount Etna Volcanology: Peloritani, Madonie & Mediterranean Littoral",
        "Apennins Siciliens et Volcanisme de l'Etna : Monts Madonies et Peloritains",
        ["islands", "italy"]
    ],
    [
        "Balearic Islands & Mallorca Tramuntana: Serres de Llevant, Pine Forests & Karst Coves",
        "Iles Baleares et Tramuntana de Majorque : Forets de Pins et Calanques",
        ["islands", "spain"]
    ],
    [
        "Fiji Archipelago & Melanesian Coral Platforms: Viti Levu Highlands, Sigatoka Dunes & Reefs",
        "Archipel des Fidji et Recifs Melanesiens : Hautes Terres de Viti Levu",
        ["islands", "pacific"]
    ],
    [
        "Society Islands & Tuamotu Atolls: Tahiti Volcanoes, Barrier Reef Lagoons & Polynesian Seamounts",
        "Iles de la Societe et Atolls des Tuamotu : Volcans de Tahiti et Lagons",
        ["islands", "polynesia"]
    ],
    [
        "Southern Alps & Fiordland of New Zealand: Milford Sound, Tasman Glaciers & Alpine Faults",
        "Alpes du Sud et Fiordland de Nouvelle-Zelande : Glaciers et Fjords",
        ["mountains", "new-zealand"]
    ],
    [
        "Cretan Highlands & White Mountains: Samaria Gorge, Lefka Ori & Libyan Sea Escarpments",
        "Montagnes Blanches de Crete : Gorge de Samaria et Escarpements Marins",
        ["mountains", "greece"]
    ],
    [
        "Bahama Carbonate Platform & Coral Cays: Great Bahama Bank, Blue Holes & Tongue of the Ocean",
        "Plateforme Carbonatee des Bahamas : Bancs de Corail et Trous Bleus",
        ["islands", "caribbean"]
    ],
    [
        "Blue Mountains of Jamaica: High Cloud Forests, Cockpit Country Karst & Caribbean Coastlines",
        "Montagnes Bleues de Jamaique : Forets de Brume et Karst du Cockpit Country",
        ["mountains", "caribbean"]
    ],
    [
        "Puerto Rico Cordillera Central & Karst Belt: El Yunque Rainforest, Tanama Caves & Bio Bays",
        "Cordillere Centrale de Porto Rico : Foret d'El Yunque et Baies Bioluminescentes",
        ["mountains", "caribbean"]
    ],
    [
        "Insular Mountains of Vancouver Island: Pacific Temperate Rainforests, Fjords & Georgia Strait",
        "Montagnes Insulaires de l'Ile de Vancouver : Forets Pluviales Pacifiques",
        ["islands", "canada"]
    ],
    [
        "Canary Islands Archipelago: Mount Teide, Caldera de Taburiente & Subtropical Trade Winds",
        "Archipel des Canaries : Pic du Teide et Caldeira de Taburiente",
        ["islands", "spain"]
    ],
    [
        "Faroe Islands Basalt Plateaus: Glacial Troughs, Atlantic Bird Cliffs & Sea Stacks",
        "Plateaux Basaltiques des Feroe : Vallees Glaciaires et Falaises Atlantiques",
        ["islands", "denmark"]
    ],
    [
        "Appalachian Mountain System: Blue Ridge, Great Smoky Mountains & Ridge-and-Valley Karst",
        "Systeme des Appalaches : Chaine Blue Ridge et Monts Great Smoky",
        ["mountains", "north-america"]
    ],
    [
        "Scandinavian Caledonides: Glaciated Fjords, Jotunheimen & Arctic Tundra",
        "Caledonides Scandinaves : Fjords Glaciaires, Jotunheimen et Toundra Arctique",
        ["mountains", "scandinavia"]
    ],
    [
        "Atlas Mountain System of the Maghreb: High Atlas, Anti-Atlas & Saharan Rainshadow Boundaries",
        "Systeme de l'Atlas au Maghreb : Haut Atlas, Anti-Atlas et Limites Sahariennes",
        ["mountains", "north-africa"]
    ]
];

const NEW_SCIENCE_TUPLES = [
    [
        "Triassic Period & Dawn of Dinosaurs: Pangea Climate, Archosaurs & First Theropods",
        "Periode du Trias et Origine des Dinosaures : Climat de la Pangee et Archosaures",
        ["paleontology", "fossils"]
    ],
    [
        "Jurassic Period & Giant Sauropods: Morrison Formation, Stegosaurs & Ancient Flora",
        "Periode du Jurassique et Grands Sauropodes : Formation de Morrison et Stegosaures",
        ["paleontology", "dinosaurs"]
    ],
    [
        "Cretaceous Apex Predators: Tyrannosaurids, Abelisaurids & Theropod Radiation",
        "Grands Predateurs du Cretace : Tyrannosaurides et Abelisaurides",
        ["paleontology", "predators"]
    ],
    [
        "Ceratopsians & Hadrosaurs: Horned Crests, Duckbills & Herbivore Herds",
        "Ceratopsiens et Hadrosaures : Herbivores a Cornes et a Bec de Canard",
        ["paleontology", "herbivores"]
    ],
    [
        "Pterosaurs & Prehistoric Flight: Quetzalcoatlus, Pterodactyls & Wing Anatomy",
        "Pterosaures et Vol Prehistorique : Quetzalcoatlus et Anatomie Alaire",
        ["paleontology", "flight"]
    ],
    [
        "Mesozoic Marine Reptiles: Ichthyosaurs, Plesiosaurs, Mosasaurs & Ancient Seas",
        "Reptiles Marins du Mesozoique : Ichthyosaures, Plesiosaures et Mosasaures",
        ["paleontology", "marine-life"]
    ],
    [
        "Cenozoic Megaherbivores: Mammoths, Mastodons, Giant Ground Sloths & Megafauna",
        "Megaherbivores du Cenozoique : Mammouths, Mastodontes et Paresseux Geants",
        ["paleontology", "ice-age"]
    ],
    [
        "Prehistoric Apex Carnivores: Smilodon, Dire Wolves, Megalodon & Terror Birds",
        "Carnivores Prehistoriques d'Elite : Smilodons, Loups Geants et Megalodons",
        ["paleontology", "carnivores"]
    ],
    [
        "Avian Evolution & Feathered Dinosaurs: Archaeopteryx, Enantiornithes & Origin of Birds",
        "Evolution Aviaire et Dinosaures a Plumes : Archaeopteryx et Origine des Oiseaux",
        ["evolution", "birds"]
    ],
    [
        "Mass Extinction Events: Big Five, Permian-Triassic Great Dying & K-Pg Impact",
        "Grandes Extinctions de Masse : Les Cinq Grandes Crises et l'Impact K-Pg",
        ["geology", "extinction"]
    ],
    [
        "Cambrian Explosion & Paleozoic Life: Burgess Shale, Trilobites & Early Marine Phyla",
        "Explosion Cambrienne et Faune Paleozoique : Schistes de Burgess et Trilobites",
        ["paleontology", "evolution"]
    ],
    [
        "Carboniferous Era & Giant Arthropods: Coal Forests, High Oxygen & Meganeura",
        "Ere Carbonifere et Arthropodes Geants : Forets Houilleres et Meganeura",
        ["paleontology", "insects"]
    ],
    [
        "Permian Period & Synapsids: Dimetrodon, Therapsids & Pre-Mesozoic Evolution",
        "Periode du Permien et Synapsides : Dimetrodons et Therapsides",
        ["paleontology", "synapsids"]
    ],
    [
        "Fossilization & Taphonomy: Amber Inclusions, Permineralization & Trace Fossils",
        "Fossilisation et Taphonomie : Inclusions d'Ambre et Traces Fossiles",
        ["geology", "fossils"]
    ],
    [
        "Human Evolution & Hominins: Australopithecus, Neanderthals & Homo Sapiens Roots",
        "Evolution Humaine et Hominines : Australopitheques, Neandertaliens et Origines",
        ["anthropology", "evolution"]
    ],
    [
        "Epigenetics & Chromatin Dynamics: DNA Methylation, Histone Codes & Gene Regulation",
        "Epigenetique et Dynamique de la Chromatine : Methylation de l'ADN et Histones",
        ["genetics", "biology"]
    ],
    [
        "Metabolomics & Cellular Metabolism: Glycolysis, Krebs Cycle & Lipid Pathways",
        "Metabolomique et Metabolisme Cellulaire : Glycolyse, Cycle de Krebs et Lipides",
        ["biochemistry", "metabolism"]
    ],
    [
        "CRISPR & Gene Editing Technologies: Cas9, Guide RNAs & Genomic Engineering",
        "CRISPR et Technologies d'Edition Genique : Cas9, ARN Guides et Ingenierie",
        ["biotechnology", "genetics"]
    ],
    [
        "Synthetic Biology & Bioengineering: Engineered Plasmids, Bio-Bricks & Gene Drives",
        "Biologie Synthetique et Bio-Ingenierie : Plasmides Artificiels et Bio-Briques",
        ["biotechnology", "engineering"]
    ],
    [
        "Stem Cell Biology & Regenerative Medicine: Pluripotency, Blastocysts & Organoids",
        "Cellules Souches et Medecine Regenerative : Pluripotence et Organoides",
        ["medicine", "cells"]
    ],
    [
        "Protein Folding & Structural Proteomics: Chaperones, Prions & Crystallography",
        "Repliement des Proteines et Proteomique : Chaperonnes et Cristallographie",
        ["biochemistry", "proteins"]
    ],
    [
        "Microbial Genomics & Metagenomics: Human Microbiome, 16S rRNA & Bacterial Flora",
        "Genomique Microbienne et Metagenomique : Microbiote Humain et Flore Bacterienne",
        ["microbiology", "genomics"]
    ],
    [
        "Immunology & Adaptive Immunity: T-Cells, B-Cells, Antibodies & Major Histocompatibility",
        "Immunologie et Immunite Adaptative : Lymphocytes T, B et Anticorps",
        ["immunology", "medicine"]
    ],
    [
        "Neurobiology & Synaptic Transmission: Action Potentials, Neurotransmitters & Ion Channels",
        "Neurobiologie et Transmission Synaptique : Potentiels d'Action et Canaux Ioniques",
        ["neuroscience", "biology"]
    ],
    [
        "Developmental Biology & Morphogenesis: Homeobox Genes, Embryogenesis & Cell Fate",
        "Biologie du Developpement et Morphogenese : Genes Hox et Embryogenese",
        ["biology", "development"]
    ],
    [
        "Polymer Chemistry & Macromolecules: Plastics, Synthetic Fibers & Polymerization Kinetics",
        "Chimie des Polymeres et Macromolecules : Plastiques et Polymerisation",
        ["chemistry", "materials"]
    ],
    [
        "Coordination Chemistry & Transition Metals: Crystal Field Theory, Ligands & Chelation",
        "Chimie de Coordination et Metaux de Transition : Theore du Champ Cristallin",
        ["chemistry", "inorganic"]
    ],
    [
        "Electrochemistry & Redox Reactions: Galvanic Cells, Battery Electrolytes & Corrosion",
        "Electrochimie et Reactions d'Oxydoreduction : Piles Galvaniques et Batteries",
        ["chemistry", "energy"]
    ],
    [
        "Thermodynamics & Statistical Mechanics: Entropy, Enthalpy & Free Energy Landscapes",
        "Thermodynamique et Mecanique Statistique : Entropie, Enthalpie et Energie Libre",
        ["physics", "thermodynamics"]
    ],
    [
        "Chemical Kinetics & Catalysis: Reaction Rates, Activation Energy & Enzyme Action",
        "Cinetique Chimique et Catalyse : Vitesse de Reaction et Energie d'Activation",
        ["chemistry", "kinetics"]
    ],
    [
        "Organic Synthesis & Reaction Mechanisms: Electrophiles, Nucleophiles & Carbon Skeletons",
        "Synthese Organique et Mecanismes : Electrophiles et Nucleophiles",
        ["chemistry", "organic"]
    ],
    [
        "Materials Science & Nanotechnology: Graphene, Carbon Nanotubes & Quantum Dots",
        "Science des Materiaux et Nanotechnologies : Graphene et Boites Quantiques",
        ["nanotechnology", "materials"]
    ],
    [
        "Superconductivity & Quantum Materials: Cooper Pairs, Meissner Effect & High-Tc Ceramics",
        "Supraconductivite et Materiaux Quantiques : Paires de Cooper et Effet Meissner",
        ["physics", "quantum"]
    ],
    [
        "Semiconductor Physics & Band Theory: Doping, P-N Junctions & Transistor Gates",
        "Physique des Semiconducteurs et Theorie des Bandes : Jonctions P-N et Transistors",
        ["physics", "electronics"]
    ],
    [
        "Colloid & Interface Science: Emulsions, Surfactants, Brownian Motion & Surface Tension",
        "Science des Colloides et Interfaces : Emulsions, Tensioactifs et Mouvement Brownien",
        ["chemistry", "interfaces"]
    ],
    [
        "General Relativity & Gravitation: Spacetime Curvature, Gravitational Lensing & Geodesics",
        "Relativite Generale et Gravitation : Courbure Spatiotemporelle et Ondes",
        ["physics", "relativity"]
    ],
    [
        "Quantum Mechanics Foundations: Wave-Particle Duality, Uncertainty Principle & Entanglement",
        "Fondements de la Mecanique Quantique : Dualite Onde-Corpuscule et Intrication",
        ["physics", "quantum"]
    ],
    [
        "Quantum Electrodynamics & Field Theory: Feynman Diagrams, Virtual Particles & Gauge Bosons",
        "Electrodynamique Quantique et Theorie des Champs : Diagrammes de Feynman",
        ["physics", "particles"]
    ],
    [
        "Nuclear Physics & Radioactivity: Alpha, Beta, Gamma Decay & Half-Life Kinetics",
        "Physique Nucleaire et Radioactivite : Desintegrations Alpha, Beta et Gamma",
        ["physics", "nuclear"]
    ],
    [
        "Astrophysics & Stellar Evolution: Main Sequence, Supernovae, White Dwarfs & Neutron Stars",
        "Astrophysique et Evolution Stellaire : Supernovae et Etoiles a Neutrons",
        ["astronomy", "astrophysics"]
    ],
    [
        "Black Holes & Gravitational Physics: Event Horizons, Hawking Radiation & Singularity Theorems",
        "Trous Noirs et Physique Gravitationnelle : Horizons des Evenements et Rayonnement",
        ["astronomy", "black-holes"]
    ],
    [
        "Observational Cosmology & The Big Bang: Cosmic Microwave Background, Dark Energy & Hubble Constant",
        "Cosmologie Observationnelle et Big Bang : Fond Diffus Cosmologique et Energie Noire",
        ["cosmology", "astronomy"]
    ],
    [
        "Exoplanets & Planetary Systems: Radial Velocity, Transit Photometry & Habitable Zones",
        "Exoplanetes et Systemes Planetaires : Vitesse Radiale et Zones Habitables",
        ["astronomy", "planets"]
    ],
    [
        "Solar Physics & Space Weather: Coronal Mass Ejections, Sunspots & Solar Wind Dynamics",
        "Physique Solaire et Meteorologie Spatiale : Taches Solaires et Vent Solaire",
        ["astronomy", "sun"]
    ],
    [
        "Orbital Mechanics & Astrodynamics: Keplerian Orbits, Hohmann Transfers & Escape Velocity",
        "Mecanique Orbitale et Astrodynamique : Orbites Kepleriennes et Transferts d'Hohmann",
        ["physics", "spaceflight"]
    ],
    [
        "Plasma Physics & Fusion Energy: Tokamaks, Magnetic Confinement & Stellarators",
        "Physique des Plasmas et Fusion Nucleaire : Tokamaks et Confinement Magnetique",
        ["physics", "energy"]
    ],
    [
        "Optics & Laser Physics: Coherence, Photonic Crystals, Fiber Transmission & Diffraction",
        "Optique et Physique des Lasers : Coherence, Cristaux Photoniques et Fibres",
        ["physics", "optics"]
    ],
    [
        "Acoustics & Wave Phenomena: Doppler Effect, Resonance, Sonar & Ultrasonic Waves",
        "Acoustique et Phenomenes Ondulatoires : Effet Doppler, Resonance et Ultrasons",
        ["physics", "acoustics"]
    ],
    [
        "Fluid Dynamics & Aerodynamics: Navier-Stokes, Bernoulli Principle & Boundary Layers",
        "Dynamique des Fluides et Aerodynamique : Equations de Navier-Stokes et Bernoulli",
        ["physics", "aerodynamics"]
    ],
    [
        "Chaos Theory & Complex Systems: Lorenz Attractor, Butterfly Effect & Fractals",
        "Theorie du Chaos et Systemes Complexes : Attracteur de Lorenz et Fractales",
        ["mathematics", "physics"]
    ],
    [
        "Plate Tectonics & Orogeny: Subduction Zones, Continental Drift & Mountain Building",
        "Tectonique des Plaques et Orogenese : Zones de Subduction et Derive des Continents",
        ["geology", "earth"]
    ],
    [
        "Hydrology & Hydrogeology: Aquifers, Watershed Dynamics & Groundwater Hydrology",
        "Hydrologie et Hydrogeologie : Aquiferes, Bassins Versants et Nappes Phreatiques",
        ["earth-science", "water"]
    ],
    [
        "Meteorology & Atmospheric Dynamics: Coriolis Effect, Jet Streams & Frontal Systems",
        "Meteorologie et Dynamique Atmospherique : Force de Coriolis et Courants-Jets",
        ["meteorology", "atmosphere"]
    ],
    [
        "Ocean Circulation & Marine Currents: Thermohaline Conveyor, Gyres & Upwelling",
        "Circulation Oceanique et Courants Marins : Boucle Thermohaline et Gyres",
        ["oceanography", "seas"]
    ],
    [
        "Glaciology & Cryospheric Science: Ice Caps, Moraines, Permafrost & Glacier Flow",
        "Glaciologie et Cryosphere : Calottes Glaciaires, Moraines et Permafrost",
        ["glaciology", "ice"]
    ],
    [
        "Climatology & Paleoclimate Probes: Ice Core Analysis, Dendrochronology & Milankovitch Cycles",
        "Climatologie et Paleoclimats : Carottes de Glace et Cycles de Milankovitch",
        ["climatology", "climate"]
    ],
    [
        "Geochemistry & Radiometric Dating: Carbon-14, Uranium-Lead & Isotope Geochemistry",
        "Geochimie et Datation Radiometrique : Carbone 14 et Geochimie Isotopique",
        ["geochemistry", "dating"]
    ],
    [
        "Soil Science & Pedology: Soil Horizons, Humus, Biogeochemical Cycling & Erosion",
        "Science du Sol et Pedologie : Horizons Pedologiques, Humus et Cycles",
        ["geology", "soil"]
    ],
    [
        "Forest Ecology & Dendrology: Canopy Layers, Forest Succession & Mycorrhizal Networks",
        "Ecologie Forestiere et Dendrologie : Canopee et Reseaux Mycorhiziens",
        ["ecology", "forests"]
    ],
    [
        "Marine Biology & Abyssal Ecosystems: Hydrothermal Vents, Bioluminescence & Benthos",
        "Biologie Marine et Abysses : Sources Hydrothermales et Bioluminescence",
        ["marine-biology", "oceans"]
    ],
    [
        "Conservation Biology & Biodiversity: Island Biogeography, Extinction Depths & Keystone Species",
        "Biologie de la Conservation et Biodiversite : Especes Clefs de Voute",
        ["ecology", "conservation"]
    ],
    [
        "Ecotoxicology & Environmental Chemistry: Bioaccumulation, Heavy Metals & Persistent Pollutants",
        "Ecotoxicologie et Chimie Environnementale : Bioaccumulation et Polluants",
        ["toxicology", "environment"]
    ],
    [
        "Speleology & Karst Hydrochemistry: Carbonate Dissolution, Speleothems & Subterranean Streams",
        "Speleologie et Hydrochimie Karstique : Dissolution Carbonatee et Stalactites",
        ["geology", "caves"]
    ],
    [
        "Biogeography & Biome Distributions: Wallace Line, Latitudinal Diversity Gradients & Endemism",
        "Biogeographie et Distribution des Biomes : Ligne de Wallace et Endemisme",
        ["biology", "biogeography"]
    ],
    [
        "Renewable Energy Technology: Photovoltaics, Wind Turbine Aerodynamics & Geothermal Enthalpy",
        "Technologies des Energies Renouvelables : Photovoltaique et Eolien",
        ["engineering", "energy"]
    ],
    [
        "Theoretical Computer Science: Turing Machines, NP-Completeness & Computability",
        "Informatique Theorique : Machines de Turing et NP-Completude",
        ["computer-science", "theory"]
    ],
    [
        "Data Structures & Algorithms: Binary Trees, Graph Traversal, Sorting & Dynamic Programming",
        "Structures de Donnees et Algorithmes : Arbres Binaires et Tri",
        ["computer-science", "algorithms"]
    ],
    [
        "Cryptography & Information Security: RSA Encryption, Diffie-Hellman, SHA & Zero-Knowledge",
        "Cryptographie et Securite de l'Information : Chiffrement RSA et Hashes",
        ["cryptography", "security"]
    ],
    [
        "Computer Architecture & Microprocessors: RISC, Instruction Pipelines, Cache Memory & Buses",
        "Architecture des Ordinateurs : Processeurs RISC et Memoires Cache",
        ["hardware", "computing"]
    ],
    [
        "Operating Systems & Concurrency: Process Scheduling, Mutexes, Memory Paging & Deadlocks",
        "Systemes d'Exploitation : Ordonnancement, Mutex et Memoire Virtuelle",
        ["software", "operating-systems"]
    ],
    [
        "Internet Architecture & Networking: TCP/IP Stack, BGP Routing, DNS & Packet Switching",
        "Architecture d'Internet et Reseaux : Protocoles TCP/IP et Routage BGP",
        ["networking", "internet"]
    ],
    [
        "Artificial Intelligence & Machine Learning: Backpropagation, Gradient Descent & Deep Neural Networks",
        "Intelligence Artificielle et Apprentissage Automatique : Reseaux de Neurones",
        ["ai", "machine-learning"]
    ],
    [
        "Natural Language Processing: Transformers, Attention Mechanisms & Language Models",
        "Traitement du Langage Naturel : Transformeurs et Modeles Linguistiques",
        ["ai", "nlp"]
    ],
    [
        "Computer Vision & Image Processing: Convolutional Networks, Edge Detection & Feature Extraction",
        "Vision par Ordinateur et Traitement d'Images : Reseaux Convolutifs",
        ["ai", "vision"]
    ],
    [
        "Robotics & Kinematics: Inverse Kinematics, SLAM Navigation & Actuator Systems",
        "Robotique et Cinematique : Cinematique Inverse et Navigation SLAM",
        ["robotics", "engineering"]
    ],
    [
        "Database Architecture: Relational Algebra, ACID Properties, B-Trees & NoSQL Models",
        "Architecture des Bases de Donnees : Algebre Relationnelle et ACID",
        ["databases", "software"]
    ],
    [
        "Cloud Computing Architecture: Distributed Systems, Containerization, Microservices & Raft Consensus",
        "Architecture Cloud et Systemes Distribues : Conteneurs et Consensus Raft",
        ["cloud", "computing"]
    ],
    [
        "Quantum Computing & Qubits: Quantum Gates, Shor Algorithm & Quantum Supremacy",
        "Informatique Quantique et Qubits : Portes Quantiques et Algorithme de Shor",
        ["quantum", "computing"]
    ],
    [
        "Information Theory & Coding: Shannon Entropy, Channel Capacity & Error-Correcting Codes",
        "Theorie de l'Information : Entropie de Shannon et Codes Correcteurs",
        ["mathematics", "information"]
    ],
    [
        "Number Theory & Prime Numbers: Riemann Hypothesis, Modular Arithmetic & Diophantine Equations",
        "Theorie des Nombres et Nombres Premiers : Arithmetique Modulaire",
        ["mathematics", "numbers"]
    ],
    [
        "Graph Theory & Network Science: Euler Paths, Small-World Networks & Graph Coloring",
        "Theorie des Graphes et Science des Reseaux : Chemins Euleriens",
        ["mathematics", "graphs"]
    ],
    [
        "Calculus & Real Analysis: Limits, Continuity, Integration & Fundamental Theorems",
        "Calcul Differentiel et Analyse Reelle : Limites, Integrales et Continuite",
        ["mathematics", "analysis"]
    ],
    [
        "Linear Algebra & Matrix Theory: Eigenvalues, Vector Spaces, Orthogonality & SVD Decomposition",
        "Algebre Lineaire et Theorie Matricielle : Valeurs Propres et Espaces Vectoriels",
        ["mathematics", "algebra"]
    ],
    [
        "Probability Theory & Stochastic Processes: Markov Chains, Central Limit Theorem & Poisson Distributions",
        "Theorie des Probabilites et Processus Stochastiques : Chaines de Markov",
        ["mathematics", "probability"]
    ],
    [
        "Topology & Geometric Analysis: Manifolds, Euler Characteristic & Poincare Conjecture",
        "Topologie et Analyse Geometrique : Varietes et Caracteristique d'Euler",
        ["mathematics", "topology"]
    ],
    [
        "Aviation Engineering History: Aerofoils, Jet Engines, Supersonic Flight & Avionics",
        "Histoire de l'Aviation et Ingenierie : Reacteurs et Vol Supersonique",
        ["history", "aviation"]
    ],
    [
        "Automotive Engineering Evolution: Internal Combustion, Hybrid Engines & Electric Drives",
        "Evolution de l'Ingenierie Automobile : Moteurs Thermiques et Electriques",
        ["engineering", "automotive"]
    ],
    [
        "History of Telecommunications: Telegraph, Telephone Exchanges & Cellular Networks",
        "Histoire des Telecommunications : Telegraphe, Telephone et Reseaux Mobiles",
        ["history", "telecom"]
    ],
    [
        "History of Computing Hardware: Vacuum Tubes, Transistors, Integrated Circuits & Microchips",
        "Histoire du Materiel Informatique : Tubes a Vide, Transistors et Puces",
        ["history", "computing"]
    ],
    [
        "History of Microscopy: Optical Scopes, Electron Microscopy & Atomic Force Scopes",
        "Histoire de la Microscopie : Microscopes Optiques et Electroniques",
        ["history", "microscopy"]
    ],
    [
        "History of Telescopes & Astronomical Instruments: Astrolabes, Refractors & Space Telescopes",
        "Histoire des Telescopes : Astrolabes, Lunettes et Observatoires Spatiaux",
        ["history", "astronomy"]
    ],
    [
        "History of Medicine & Surgery: Antiseptics, Anesthesia, Antibiotics & Organ Transplants",
        "Histoire de la Medecine et de la Chirurgie : Anesthesie et Antibiotiques",
        ["history", "medicine"]
    ],
    [
        "History of Vaccination: Variolation, Inactivated Viruses, Toxoids & mRNA Technologies",
        "Histoire de la Vaccination : Variolisation, Vaccins Inactives et ARN Messager",
        ["history", "vaccines"]
    ],
    [
        "History of Agriculture & Green Revolution: Selective Breeding, Nitrogen Fixation & Mechanization",
        "Histoire de l'Agriculture et Revolution Verte : Selection et Mecanisation",
        ["history", "agriculture"]
    ],
    [
        "History of Navigation: Astrolabes, Marine Chronometers, Sextants & Satellite Constellations",
        "Histoire de la Navigation : Chronometres Marins, Sextants et Satellites",
        ["history", "navigation"]
    ],
    [
        "History of Photography: Daguerreotypes, Wet Plates, Film Emulsions & Digital CCDs",
        "Histoire de la Photographie : Daguerreotypes, Plaques et Capteurs Numeriques",
        ["history", "photography"]
    ],
    [
        "History of Sound Recording: Phonograph Cylinders, Vinyl Records, Magnetic Tape & Digital Audio",
        "Histoire de l'Enregistrement Sonore : Cylindres, Vinyles et Bandes",
        ["history", "audio"]
    ],
    [
        "History of Printing & Typography: Movable Type, Printing Presses & Phototypesetting",
        "Histoire de l'Imprimerie et Typographie : Caracteres Mobiles et Presses",
        ["history", "printing"]
    ],
    [
        "History of Radiology: X-Rays, Computed Tomography, MRI & PET Scans",
        "Histoire de la Radiologie : Rayons X, Tomodensitometrie et IRM",
        ["history", "radiology"]
    ],
    [
        "Space Exploration Technology: Liquid-Fueled Rockets, Multi-Stage Launchers & Heat Shields",
        "Technologies de l'Exploration Spatiale : Lanceurs et Boucliers Thermiques",
        ["history", "space"]
    ]
];

const NEW_HISTORY_TUPLES = [
    [
        "Reconstruction Era of the United States: Radical Republicans, Black Codes & Jim Crow",
        "Ere de Reconstruction des Etats-Unis : Republicains Radicaux et Lois Jim Crow",
        ["usa", "19th-century"]
    ],
    [
        "Kingdom of Jerusalem & Crusader Outremer: Latin States, Antioch & Knights Hospitaller",
        "Royaume de Jerusalem et Etats Latins d'Orient : Antioche et Chevaliers Hospitaliers",
        ["middle-east", "crusades"]
    ],
    [
        "Abbasid Caliphate: Golden Age of Baghdad, House of Wisdom & Translation Movement",
        "Califat Abbasside : Age d'Or de Bagdad et Maison de la Sagesse",
        ["islamic-world", "middle-ages"]
    ],
    [
        "Umayyad Caliphate of Cordoba: Al-Andalus, Madinat al-Zahra & Iberian Convivencia",
        "Califat Omeyyade de Cordoue : Al-Andalus et Madinat al-Zahra",
        ["spain", "middle-ages"]
    ],
    [
        "Venetian Republic: Doges, Venetian Fleet, Serenissima & Mediterranean Maritime Empire",
        "Republique de Venise : Doges, Flotte Venitienne et la Serenissime",
        ["italy", "republic"]
    ],
    [
        "Achaemenid Persian Empire: Cyrus the Great, Persepolis & Royal Road Network",
        "Empire Perse Achemenide : Cyrus le Grand, Persepolis et la Voie Royale",
        ["persia", "ancient-world"]
    ],
    [
        "Sassanid Empire: Ctesiphon Arch, Zoroastrian State & Roman-Persian Conflicts",
        "Empire Sassanide : Voute de Ctesiphon et Conflits Romano-Perses",
        ["persia", "antiquity"]
    ],
    [
        "Hellenistic World: Diadochi Kingdoms, Alexandria Lighthouse & Seleucid Rule",
        "Monde Hellenistique : Royaumes des Diadoques et Phare d'Alexandrie",
        ["greece", "antiquity"]
    ],
    [
        "Greco-Persian Wars: Thermopylae, Salamis, Marathon & Persian Invasions",
        "Guerres Mediques : Thermopyles, Salamine, Marathon et Invasions Perses",
        ["greece", "war"]
    ],
    [
        "Crisis of the Third Century: Diocletian Tetrarchy, Barracks Emperors & Gallic Empire",
        "Crise du Troisieme Siecle : Tetrarchie de Diocletien et Empereurs Soldats",
        ["rome", "antiquity"]
    ],
    [
        "Gothic Wars & Justinian Reconquest: Belisarius, Ostrogoths, Ravenna & Rome Sieges",
        "Guerres Gothiques et Reconquete de Justinien : Belisaire, Ravenne et Ostrogoths",
        ["italy", "byzantium"]
    ],
    [
        "Kingdom of Kush & Nubian Dynasties: Meroitic Script, Iron Furnaces & Candaces",
        "Royaume de Kouch et Dynasties Nubiennes : Ecriture Meroitique et Candaces",
        ["africa", "ancient-world"]
    ],
    [
        "Tang Dynasty Golden Age: Chang'an Silk Road Cosmopolitanism, Woodblock & Tea Culture",
        "Age d'Or de la Dynastie Tang : Chang'an et Cosmopolitisme de la Route de la Soie",
        ["china", "middle-ages"]
    ],
    [
        "Song Dynasty Renaissance: Kaifeng Prosperity, Movable Type, Paper Money & Neo-Confucianism",
        "Renaissance de la Dynastie Song : Papier-Monnaie et Neo-Confucianisme",
        ["china", "middle-ages"]
    ],
    [
        "Ming Dynasty Era: Forbidden City, Zheng He Treasure Fleets & Great Wall Restoration",
        "Dynastie Ming : Cite Interdite et Flottes des Tresors de Zheng He",
        ["china", "early-modern"]
    ],
    [
        "Qing Dynasty Epoch: High Qing Prosperity, Eight Banners, Canton System & Opium Wars",
        "Epoque de la Dynastie Qing : Bourses des Huit Bannieres et Guerres de l'Opium",
        ["china", "imperial"]
    ],
    [
        "Tokugawa Shogunate: Edo Urbanity, Sakoku Isolation, Bushido Code & Floating World",
        "Shogunat Tokugawa : Isolement Sakoku, Bushido et Periode d'Edo",
        ["japan", "feudal"]
    ],
    [
        "Goryeo Dynasty of Korea: Tripitaka Koreana, Celadon Ceramics & Metal Movable Type",
        "Dynastie Goryeo de Coree : Tripitaka Koreana et Ceramiques Celadon",
        ["korea", "middle-ages"]
    ],
    [
        "Joseon Dynasty of Korea: King Sejong, Hangul Alphabet, Neo-Confucianism & Turtle Ships",
        "Dynastie Joseon de Coree : Roi Sejong, Alphabet Hangeul et Bateaux-Tortues",
        ["korea", "early-modern"]
    ],
    [
        "Vedic Period & Mahajanapadas: Upanishads, Sanskrit Epics & Iron Age Urbanization",
        "Periode Vedique et Mahajanapadas : Upanishads et Epopées Sanskrites",
        ["india", "ancient-world"]
    ],
    [
        "Maurya Empire: Chandragupta, Chanakya Arthashastra & Ashoka Edicts of Dharma",
        "Empire Maurya : Chandragupta, Chanakya et les Edits d'Ashoka",
        ["india", "antiquity"]
    ],
    [
        "Gupta Empire Golden Age: Classical Indian Arts, Aryabhata Astronomy & Sanskrit Drama",
        "Age d'Or de l'Empire Gupta : Arts Classiques et Astronomie d'Aryabhata",
        ["india", "classical"]
    ],
    [
        "Mughal Imperial Era: Akbar Religious Tolerance, Baburnama, Shah Jahan & Mansabdari",
        "Empire Moghol : Tolerance Religieuse d'Akbar et Regne de Shah Jahan",
        ["india", "early-modern"]
    ],
    [
        "Maratha Empire: Shivaji Bhonsle, Guerilla Warfare & Eighteenth-Century Confederacy",
        "Empire Marathe : Shivaji Bhonsle et Guerilla au XVIIIe Siecle",
        ["india", "early-modern"]
    ],
    [
        "Kingdom of Pagan: Burmese Buddhist Stupas, Irrawaddy Empire & Anawrahta",
        "Royaume de Pagan : Stupas Bouddhistes Birmans et Empire de l'Irrawaddy",
        ["myanmar", "buddhism"]
    ],
    [
        "Srivijaya & Majapahit: Maritime Thalassocracies, Spice Route & Southeast Asian Trade",
        "Srivijaya et Majapahit : Thalassocraties Maritimes et Route des Epices",
        ["indonesia", "middle-ages"]
    ],
    [
        "Ancient Mesopotamia: Sumerian City-States, Cuneiform Writing, Ziggurats & Ur III",
        "Mesopotamie Antique : Cites-Etats Sumeriennes et Ecriture Cuneiforme",
        ["mesopotamia", "ancient-world"]
    ],
    [
        "Babylonian Empire: Code of Hammurabi, Ishtar Gate & Nebuchadnezzar Astronomy",
        "Empire Babylonien : Code d'Hammurabi et Porte d'Ishtar",
        ["mesopotamia", "ancient-world"]
    ],
    [
        "Assyrian Empire: Ashurbanipal Library, Iron Chariots & Nineveh Palaces",
        "Empire Assyrien : Bibliotheque d'Assurbanipal et Palais de Ninive",
        ["mesopotamia", "ancient-world"]
    ],
    [
        "Lydian Kingdom: Invention of Coinage, King Croesus & Sardis Wealth",
        "Royaume de Lydie : Invention de la Monnaie et Richesse de Cresus",
        ["ancient-world", "middle-east"]
    ],
    [
        "Viking Age Expansion: Danelaw, Varangian Guard, Vinland Settlement & Longships",
        "Expansion de l'Ere Viking : Danelaw, Garde Varegue et Colonies du Vinland",
        ["scandinavia", "middle-ages"]
    ],
    [
        "Carolingian Renaissance: Charlemagne, Monastic Scriptoriums & Aachen Court",
        "Renaissance Carolingienne : Charlemagne et Scriptoriums Monastiques",
        ["france", "middle-ages"]
    ],
    [
        "Holy Roman Empire: Golden Bull of 1356, Prince-Electors, Diets & Imperial Circles",
        "Saint-Empire Romain Germanique : Bulle d'Or de 1356 et Princes-Electeurs",
        ["germany", "middle-ages"]
    ],
    [
        "Crusades: Outremer Latin States, Saladin, Knights Templar & Fall of Acre",
        "Croisades : Etats Latins d'Orient, Saladin et Ordre du Temple",
        ["middle-east", "middle-ages"]
    ],
    [
        "War of the Spanish Succession: Treaty of Utrecht, Marlborough & Bourbon Dynasties",
        "Guerre de Succession d'Espagne : Traite d'Utrecht et Dynasties Bourbon",
        ["europe", "18th-century"]
    ],
    [
        "English Restoration: Charles II, Great Fire of London & Glorious Revolution of 1688",
        "Restauration Anglaise : Charles II, Grand Incendie de Londres et 1688",
        ["uk", "17th-century"]
    ],
    [
        "Italian Renaissance City-States: Florence, Venice, Milan, Medici Banking & Diplomacy",
        "Cites-Etats de la Renaissance Italienne : Florence, Venise et Banques Medicis",
        ["italy", "renaissance"]
    ],
    [
        "Protestant Reformation: Martin Luther, John Calvin, Anabaptists & Peace of Augsburg",
        "Reforme Protestante : Martin Luther, Jean Calvin et Paix d'Augsbourg",
        ["europe", "reformation"]
    ],
    [
        "Catholic Counter-Reformation: Council of Trent, Jesuits, Baroque Art & Inquisition",
        "Contre-Reforme Catholique : Concile de Trente et Compagnie de Jesus",
        ["europe", "early-modern"]
    ],
    [
        "Thirty Years War: Defenestration of Prague, Gustavus Adolphus & Peace of Westphalia",
        "Guerre de Trente Ans : Defenestration de Prague et Paix de Westphalie",
        ["europe", "17th-century"]
    ],
    [
        "Mongol World Empire: Genghis Khan, Pax Mongolica, Postal Yam & Silk Trade",
        "Empire Mondial Mongol : Gengis Khan, Pax Mongolica et Reseau Postal Yam",
        ["mongolia", "middle-ages"]
    ],
    [
        "Mongol Successor States: Golden Horde, Ilkhanate, Chagatai & Yuan Dynasty",
        "Etats Successeurs Mongols : Horde d'Or, Ilkhanat et Dynastie Yuan",
        ["asia", "middle-ages"]
    ],
    [
        "Timurid Renaissance: Tamerlane, Samarkand Architecture, Ulugh Beg & Persianate Arts",
        "Renaissance Timouride : Tamerlan, Architecture de Samarcande et Ulugh Beg",
        ["central-asia", "middle-ages"]
    ],
    [
        "Mamluk Sultanate of Cairo: Defeat of Mongols, Cairo Architecture & Red Sea Trade",
        "Sultanat Mamelouk du Caire : Victoire sur les Mongols et Commerce de Mer Rouge",
        ["egypt", "middle-ages"]
    ],
    [
        "Safavid Persian Renaissance: Shah Abbas, Isfahan Square & Silk Monopolies",
        "Renaissance Safavide : Chah Abbas et Place Royale d'Ispahan",
        ["persia", "early-modern"]
    ],
    [
        "Age of Discovery: Portuguese Caravels, Prince Henry, Vasco da Gama & Spice Routes",
        "Grandes Decouvertes : Caravelles Portugaises et Route des Indes",
        ["portugal", "exploration"]
    ],
    [
        "Spanish Golden Age Empire: Silver Fleets, Philip II, Lepanto & Global Hegemony",
        "Siecle d'Or Espagnol : Flottes de l'Argent, Philippe II et Bataille de Lepante",
        ["spain", "empire"]
    ],
    [
        "Dutch Golden Age: VOC East India Company, Amsterdam Stock Exchange & Global Trade",
        "Siecle d'Or Neerlandais : Compagnie des Indes Orientales et Bourse d'Amsterdam",
        ["netherlands", "17th-century"]
    ],
    [
        "Tudor Dynasty of England: Henry VIII, Elizabeth I, Golden Age & Spanish Armada",
        "Dynastie Tudor : Henri VIII, Elisabeth Ire et l'Invincible Armada",
        ["uk", "early-modern"]
    ],
    [
        "Stuart Dynasty & English Civil War: Charles I, Oliver Cromwell, Restoration & Glorious Revolution",
        "Dynastie Stuart et Guerre Civile Anglaise : Cromwell et Glorieuse Revolution",
        ["uk", "17th-century"]
    ],
    [
        "Age of Absolutism: Louis XIV, Versailles Court, Colbertism & Divine Right of Kings",
        "Siecle de l'Absolutisme : Louis XIV, Cour de Versailles et Colbertisme",
        ["france", "17th-century"]
    ],
    [
        "Tsardom of Russia: Ivan the Terrible, Time of Troubles & Early Romanovs",
        "Tsarat de Russie : Ivan le Terrible, Temps des Troubles et Premiers Romanov",
        ["russia", "early-modern"]
    ],
    [
        "Russian Imperial Emergence: Peter the Great, St Petersburg Foundation & Great Northern War",
        "Naissance de l'Empire Russe : Pierre le Grand et Fondation de Saint-Petersbourg",
        ["russia", "18th-century"]
    ],
    [
        "Catherine the Great & Russian Enlightenment: Partitions of Poland, Crimea & Expansion",
        "Catherine II et les Lumieres Russes : Partages de la Pologne et Crimee",
        ["russia", "18th-century"]
    ],
    [
        "Kingdom of Poland-Lithuania: Commonwealth, Golden Liberty, Sejm & Winged Hussars",
        "Republique des Deux Nations : Pologne-Lituanie et Hussards Ailes",
        ["poland", "early-modern"]
    ],
    [
        "Kingdom of Benin & West African Civilizations: Bronze Guilds, Obas & Earthworks",
        "Royaume du Benin et Civilisations Ouest-Africaines : Bronzes et Obas",
        ["africa", "middle-ages"]
    ],
    [
        "Mali Empire Golden Age: Mansa Musa Hajj, Timbuktu University of Sankore & Gold",
        "Age d'Or de l'Empire du Mali : Pelerinage de Mansa Moussa et Tombouctou",
        ["africa", "middle-ages"]
    ],
    [
        "Oyo Empire: Yoruba Cavalry, Alaafins, Ife Bronzes & West African Trade",
        "Empire d'Oyo : Cavalerie Yoruba, Alaafins et Bronzes d'Ife",
        ["africa", "kingdoms"]
    ],
    [
        "Kingdom of Kongo: Manikongo Kings, Mbanza Kongo & Atlantic Portuguese Encounters",
        "Royaume du Kongo : Souverains Manikongo et Premiers Contacts Portugais",
        ["africa", "early-modern"]
    ],
    [
        "Swahili Coast Maritime Civilization: Kilwa Sultans, Dhow Trade & Coral City Architecture",
        "Civilisation Maritime Swahilie : Sultans de Kilwa et Commerce en Boutres",
        ["africa", "middle-ages"]
    ],
    [
        "Maya Classical Epoch: Palenque, Tikal, Hieroglyphic Codices & Astronomical Calendars",
        "Epoque Classique Maya : Palenque, Tikal et Calendriers Astronomiques",
        ["mesoamerica", "antiquity"]
    ],
    [
        "Aztec Imperial Civilization: Tenochtitlan Island Capital, Triple Alliance & Calmecac",
        "Civilisation Imperiale Azteque : Tenochtitlan et Triple Alliance",
        ["mesoamerica", "pre-columbian"]
    ],
    [
        "Inca Empire (Tawantinsuyu): Cusco Sacred Center, Qhapaq Nan Roads & Quipu Records",
        "Empire Inca (Tawantinsuyu) : Centre Sacre de Cusco et Routes du Qhapaq Nan",
        ["south-america", "pre-columbian"]
    ],
    [
        "Muisca & Chibcha Civilizations: Golden Raft of El Dorado, Zipas & Andean Metallurgy",
        "Civilisations Muiscas et Chibchas : Radeau d'El Dorado et Metallurgie",
        ["south-america", "pre-columbian"]
    ],
    [
        "Polynesian Maritime Navigation: Catamarans, Star Compasses, Moai & Pacific Settlement",
        "Navigation Maritime Polynesienne : Catamarans, Compas Stellaires et Moai",
        ["polynesia", "ancient-world"]
    ],
    [
        "Age of Enlightenment: Voltaire, Jean-Jacques Rousseau, Montesquieu & The Encyclopedie",
        "Siecle des Lumieres : Voltaire, Jean-Jacques Rousseau et l'Encyclopedie",
        ["europe", "18th-century"]
    ],
    [
        "American Revolutionary War: Continental Congress, Saratoga, Yorktown & Paris Treaty",
        "Guerre d'Independance Americaine : Congres Continental et Traite de Paris",
        ["usa", "18th-century"]
    ],
    [
        "French Revolution Epoch: Bastille Storming, Estates General, Reign of Terror & Directory",
        "Epoque de la Revolution Francaise : Prise de la Bastille et la Terreur",
        ["france", "revolution"]
    ],
    [
        "Napoleonic Era & Imperial Wars: Code Civil, Grande Armee, Austerlitz & Waterloo Campaign",
        "Epopée Napoleonienne : Code Civil, Grande Armee et Campagne de Waterloo",
        ["france", "19th-century"]
    ],
    [
        "Latin American Wars of Independence: Simon Bolivar, Jose de San Martin & Gran Colombia",
        "Guerres d'Independance d'Amerique Latine : Simon Bolivar et Jose de San Martin",
        ["south-america", "19th-century"]
    ],
    [
        "Haitian Revolution: Toussaint Louverture, Jean-Jacques Dessalines & Black Republic",
        "Revolution Haitienne : Toussaint Louverture et Premiere Republique Noire",
        ["caribbean", "revolution"]
    ],
    [
        "Industrial Revolution in Britain: Steam Engines, Textile Mills, Canals & Railway Boom",
        "Revolution Industrielle Britannique : Machines a Vapeur et Essor du Rail",
        ["uk", "19th-century"]
    ],
    [
        "Second Industrial Revolution: Bessemer Steel, Electrification, Assembly Lines & Chemicals",
        "Seconde Revolution Industrielle : Acier Bessemer, Electricite et Chimie",
        ["world", "industry"]
    ],
    [
        "Revolutions of 1848: Spring of Nations, Liberal Uprisings, Barricades & Manifestos",
        "Revolutions de 1848 : Printemps des Peuples et Barricades Europeennes",
        ["europe", "19th-century"]
    ],
    [
        "Unification of Italy (Risorgimento): Garibaldi Redshirts, Cavour, Mazzini & Victor Emmanuel",
        "Unite Italienne (Risorgimento) : Chemises Rouges de Garibaldi et Cavour",
        ["italy", "19th-century"]
    ],
    [
        "Unification of Germany: Otto von Bismarck, Realpolitik, Franco-Prussian War & 1871 Empire",
        "Unification Allemande : Bismarck, Realpolitik et Empire de 1871",
        ["germany", "19th-century"]
    ],
    [
        "Victorian Era British Empire: Pax Britannica, Industrial Dominance & Great Exhibition",
        "Ere Victorienne de l'Empire Britannique : Pax Britannica et Exposition Universelle",
        ["uk", "victorian"]
    ],
    [
        "Meiji Restoration in Japan: End of the Shogunate, Industrialization, Zaibatsu & Modern Army",
        "Restauration de Meiji au Japon : Fin du Shogunat et Industrialisation",
        ["japan", "19th-century"]
    ],
    [
        "Scramble for Africa & Colonial Resistance: Berlin Conference of 1884, Battle of Adwa & Treaties",
        "Partage de l'Afrique et Resistances : Conference de Berlin et Bataille d'Adoua",
        ["africa", "colonialism"]
    ],
    [
        "Mexican Revolution: Emiliano Zapata, Pancho Villa, Porfiriato & 1917 Constitution",
        "Revolution Mexicaine : Emiliano Zapata, Pancho Villa et Constitution de 1917",
        ["mexico", "20th-century"]
    ],
    [
        "Russian Revolution & Civil War: Bolsheviks, Vladimir Lenin, Soviets & Red October 1917",
        "Revolution Russe et Guerre Civile : Bolcheviks, Lenine et Octobre 1917",
        ["russia", "20th-century"]
    ],
    [
        "Weimar Republic & Interwar Crisis: Hyperinflation, Bauhaus, Treaties & Rise of Extremism",
        "Republique de Weimar et Crise d'Entre-Deux-Guerres : Hyperinflation et Bauhaus",
        ["germany", "interwar"]
    ],
    [
        "Greek War of Independence: Philhellenes, Lord Byron, Navarino & Modern Greece",
        "Guerre d'Independance Grecque : Philhellenes, Lord Byron et Bataille de Navarin",
        ["greece", "independence"]
    ],
    [
        "Interwar Great Depression: 1929 Wall Street Crash, Dust Bowl, New Deal & Global Slump",
        "Grande Depression de l'Entre-Deux-Guerres : Krach de 1929 et New Deal",
        ["world", "economy"]
    ],
    [
        "World War II European Theater: Battle of the Atlantic, Stalingrad, Normandy & V-E Day",
        "Front Europeen de la Seconde Guerre Mondiale : Stalingrad et Debarquement",
        ["world-war-ii", "europe"]
    ],
    [
        "World War II Pacific Theater: Midway, Island Hopping, Kamikazes, Atomic Bombs & V-J Day",
        "Front Pacifique de la Seconde Guerre Mondiale : Midway et Bombes Atomiques",
        ["world-war-ii", "pacific"]
    ],
    [
        "The Holocaust & Nazi Totalitarianism: Concentration Camps, Nuremberg Trials & Resistance",
        "La Shoah et Totalitarisme Nazi : Camps d'Extermination et Proces de Nuremberg",
        ["world-war-ii", "holocaust"]
    ],
    [
        "Founding of the United Nations: San Francisco Conference, Charter & Universal Declaration",
        "Fondation de l'Organisation des Nations Unies : Conference de San Francisco",
        ["international", "diplomacy"]
    ],
    [
        "Cold War Confrontation: Marshall Plan, Berlin Airlift, NATO, Warsaw Pact & Iron Curtain",
        "Affrontement de la Guerre Froide : Plan Marshall, OTAN et Rideau de Fer",
        ["cold-war", "geopolitics"]
    ],
    [
        "Chinese Civil War & People's Republic: Long March, Mao Zedong, Taiwan Retreat & 1949",
        "Guerre Civile Chinoise et Republique Populaire : Longue Marche et 1949",
        ["china", "20th-century"]
    ],
    [
        "Partition of India & Independence: Mahatma Gandhi, Jawaharlal Nehru, Jinnah & Decolonization",
        "Partition et Independance de l'Inde : Gandhi, Nehru et Decolonisation",
        ["india", "decolonization"]
    ],
    [
        "Korean War & Peninsula Division: Inchon Landing, 38th Parallel & 1953 Panmunjom Armistice",
        "Guerre de Coree et Division de la Peninsule : Debarquement d'Incheon et Armistice",
        ["korea", "cold-war"]
    ],
    [
        "Decolonization of Africa: Pan-Africanism, Kwame Nkrumah, Mau Mau & Algerian Independence",
        "Decolonisation de l'Afrique : Panafricanisme et Independance Algerienne",
        ["africa", "decolonization"]
    ],
    [
        "Cuban Revolution & Missile Crisis: Fidel Castro, Che Guevara, Bay of Pigs & 1962 Crisis",
        "Revolution Cubaine et Crise des Missiles : Fidel Castro et Che Guevara",
        ["caribbean", "cold-war"]
    ],
    [
        "American Civil Rights Movement: Brown v Board, Montgomery Bus Boycott, MLK & 1964 Act",
        "Mouvement des Droits Civiques Americain : Boycott de Montgomery et MLK",
        ["usa", "civil-rights"]
    ],
    [
        "Vietnam War & Indochina Conflicts: Dien Bien Phu, Gulf of Tonkin, Tet Offensive & Fall of Saigon",
        "Guerre du Vietnam et Conflits d'Indochine : Dien Bien Phu et Offensive du Tet",
        ["asia", "cold-war"]
    ],
    [
        "Space Race & Cold War Geopolitics: Sputnik, Yuri Gagarin, Apollo Program & Mir Station",
        "Course a l'Espace et Guerre Froide : Spoutnik, Gagarine et Programme Apollo",
        ["space", "cold-war"]
    ],
    [
        "Breakup of Yugoslavia & Balkan Wars: Dayton Accords, Sarajevo & Post-Cold War Conflicts",
        "Dislocation de la Yougoslavie et Guerres des Balkans : Accords de Dayton et Sarajevo",
        ["balkans", "modern-history"]
    ],
    [
        "End of Apartheid in South Africa: Nelson Mandela, ANC, Soweto Uprising & 1994 Elections",
        "Fin de l'Apartheid en Afrique du Sud : Nelson Mandela et Elections de 1994",
        ["south-africa", "human-rights"]
    ],
    [
        "European Integration & European Union: Schuman Declaration, Treaty of Rome & Maastricht",
        "Construction Europeenne et Union Europeenne : De Schuman au Traite de Maastricht",
        ["europe", "diplomacy"]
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
        "Luc Besson: Nikita, Leon, The Fifth Element & French Action Stylism",
        "Luc Besson : Nikita, Leon, Le Cinquieme Element et Cinema d'Action",
        ["directors", "french"]
    ],
    [
        "William Friedkin: The French Connection, The Exorcist, Sorcerer & Gritty Realism",
        "William Friedkin : French Connection, L'Exorciste et Le Convoi de la Peur",
        ["directors", "hollywood"]
    ],
    [
        "Terry Gilliam: Brazil, 12 Monkeys, Time Bandits & Surrealist Dystopias",
        "Terry Gilliam : Brazil, L'Armee des Douze Singes et Bandits Bandits",
        ["directors", "surrealism"]
    ],
    [
        "Robert Rodriguez: El Mariachi, Sin City, Desperado & Austin Rebel Cinema",
        "Robert Rodriguez : El Mariachi, Sin City, Desperado et Cinema Rebelle",
        ["directors", "cult"]
    ],
    [
        "James Cameron: The Terminator, Aliens, Titanic & Avatar Technological Epics",
        "James Cameron : Terminator, Aliens, Titanic et Avatar",
        ["directors", "blockbuster"]
    ],
    [
        "David Fincher: Se7en, Fight Club, Zodiac & The Social Network Dark Precision",
        "David Fincher : Seven, Fight Club, Zodiac et The Social Network",
        ["directors", "thriller"]
    ],
    [
        "Barry Levinson: Rain Man, Good Morning Vietnam, Bugsy & Baltimore Dramas",
        "Barry Levinson : Rain Man, Good Morning Vietnam et Bugsy",
        ["directors", "drama"]
    ],
    [
        "Paul Thomas Anderson: Boogie Nights, Magnolia, There Will Be Blood & American Odysseys",
        "Paul Thomas Anderson : Boogie Nights, Magnolia et There Will Be Blood",
        ["directors", "drama"]
    ],
    [
        "Tony Scott: Top Gun, True Romance, Crimson Tide & Kinetic Style",
        "Tony Scott : Top Gun, True Romance et Maree Rouge",
        ["directors", "action"]
    ],
    [
        "Jean-Pierre Jeunet: Amelie, The City of Lost Children, Delicatessen & French Whimsy",
        "Jean-Pierre Jeunet : Le Fabuleux Destin d'Amelie Poulain et Delicatessen",
        ["directors", "french"]
    ],
    [
        "Oliver Stone: Platoon, JFK, Wall Street, Born on the Fourth of July & Political Cinema",
        "Oliver Stone : Platoon, JFK, Wall Street et Cinema Politique",
        ["directors", "drama"]
    ],
    [
        "Hayao Miyazaki: Studio Ghibli, Spirited Away, Mononoke & Totoro Animation",
        "Hayao Miyazaki : Le Voyage de Chihiro, Princesse Mononoke et Totoro",
        ["animation", "japan"]
    ],
    [
        "Takeshi Kitano: Sonatine, Hana-Bi, Zatoichi & Deadpan Yakuza Cinema",
        "Takeshi Kitano : Sonatine, Hana-Bi et Zatoichi",
        ["directors", "japan"]
    ],
    [
        "Claude Chabrol: The Butcher, Madame Bovary & French Psychological Murder Mysteries",
        "Claude Chabrol : Le Boucher et Drames Psychologiques Francais",
        ["directors", "nouvelle-vague"]
    ],
    [
        "Francois Truffaut: The 400 Blows, Jules and Jim & Autodidact French Realism",
        "Francois Truffaut : Les Quatre Cents Coups et Jules et Jim",
        ["directors", "nouvelle-vague"]
    ],
    [
        "Luchino Visconti: The Leopard, Death in Venice, Rocco and His Brothers & Aristocratic Melodrama",
        "Luchino Visconti : Le Guepard, Mort a Venise et Rocco et ses Freres",
        ["directors", "italy"]
    ],
    [
        "Ingmar Bergman: The Seventh Seal, Wild Strawberries, Persona & Existential Doubts",
        "Ingmar Bergman : Le Septieme Sceau, Les Fraises Sauvages et Persona",
        ["directors", "sweden"]
    ],
    [
        "Orson Welles: Citizen Kane, Touch of Evil, The Magnificent Ambersons & Deep Focus",
        "Orson Welles : Citizen Kane et La Soif du Mal",
        ["directors", "classics"]
    ],
    [
        "John Ford: Stagecoach, The Searchers, The Grapes of Wrath & Monument Valley Westerns",
        "John Ford : La Chevauchee Fantastique et La Prisonniere du Desert",
        ["directors", "western"]
    ],
    [
        "Howard Hawks: Bringing Up Baby, Rio Bravo, His Girl Friday & Genre Versatility",
        "Howard Hawks : L'Impossible Monsieur Bebe et Rio Bravo",
        ["directors", "classics"]
    ],
    [
        "Ernst Lubitsch: To Be or Not to Be, The Shop Around the Corner & The Lubitsch Touch",
        "Ernst Lubitsch : Jeux Dangereux, Rendez-vous et la Lubitsch Touch",
        ["directors", "classics"]
    ],
    [
        "Frank Capra: It's a Wonderful Life, Mr. Smith Goes to Washington & Populist Heart",
        "Frank Capra : La Vie est Belle et Monsieur Smith au Senat",
        ["directors", "classics"]
    ],
    [
        "Nicolas Winding Refn: Drive, The Neon Demon, Pusher Trilogy & Neon-Drenched Noir",
        "Nicolas Winding Refn : Drive, The Neon Demon et Trilogie Pusher",
        ["directors", "neo-noir"]
    ],
    [
        "Michel Gondry: Eternal Sunshine of the Spotless Mind, The Science of Sleep & Visual Inventions",
        "Michel Gondry : Eternal Sunshine of the Spotless Mind et La Science des Reves",
        ["directors", "visuals"]
    ],
    [
        "Alejandro Gonzalez Inarritu: Amores Perros, Birdman, The Revenant & Visceral Cinema",
        "Alejandro Gonzalez Inarritu : Amours Chiennes, Birdman et The Revenant",
        ["directors", "mexico"]
    ],
    [
        "Pedro Almodovar: Women on the Verge, All About My Mother & Technicolor Melodrama",
        "Pedro Almodovar : Femmes au Bord de la Crise de Nerfs et Tout sur ma Mere",
        ["directors", "spain"]
    ],
    [
        "Michael Mann: Thief, Heat, Collateral & Neon-Lit Urban Crime Masterpieces",
        "Michael Mann : Le Solitaire, Heat et Collateral",
        ["directors", "neo-noir"]
    ],
    [
        "Terrence Malick: Badlands, Days of Heaven, The Thin Red Line & Poetic Transcendence",
        "Terrence Malick : La Balade Sauvage, Les Moissons du Ciel et La Ligne Rouge",
        ["directors", "poetic"]
    ],
    [
        "Brian De Palma: Carrie, Scarface, The Untouchables & Hitchcockian Suspense",
        "Brian De Palma : Carrie, Scarface et Les Incorruptibles",
        ["directors", "thriller"]
    ],
    [
        "George Miller: Mad Max Franchise, The Road Warrior & Fury Road Kinetic Action",
        "George Miller : Saga Mad Max, Le Defi et Fury Road",
        ["directors", "action"]
    ],
    [
        "John Carpenter: Halloween, The Thing, Escape from New York & Synth Horror",
        "John Carpenter : Halloween, The Thing et New York 1997",
        ["directors", "horror"]
    ],
    [
        "David Cronenberg: The Fly, Videodrome, Scanners & Body Horror Transformations",
        "David Cronenberg : La Mouche, Videodrome et Scanners",
        ["directors", "body-horror"]
    ],
    [
        "Sam Raimi: The Evil Dead Trilogy, Spider-Man Trilogy & Kinetic Camera Gags",
        "Sam Raimi : Trilogie Evil Dead et Trilogie Spider-Man",
        ["directors", "cult"]
    ],
    [
        "Edgar Wright: The Three Flavours Cornetto Trilogy, Scott Pilgrim & Rhythmic Editing",
        "Edgar Wright : Trilogie Cornetto et Scott Pilgrim",
        ["directors", "comedy"]
    ],
    [
        "John Hughes: The Breakfast Club, Ferris Bueller & 1980s Teen Canon Comedy",
        "John Hughes : Breakfast Club et La Folle Journee de Ferris Bueller",
        ["directors", "80s"]
    ],
    [
        "Spike Lee: Do the Right Thing, Malcolm X, BlacKkKlansman & Brooklyn Chronicles",
        "Spike Lee : Do the Right Thing, Malcolm X et BlacKkKlansman",
        ["directors", "drama"]
    ],
    [
        "Kim Jee-woon: A Tale of Two Sisters, I Saw the Devil & Korean Genre Cinema",
        "Kim Jee-woon : Deux Soeurs, J'ai Rencontre le Diable et Cinema Coreen",
        ["directors", "korea"]
    ],
    [
        "Park Chan-wook: The Vengeance Trilogy, Oldboy & The Handmaiden Visceral Style",
        "Park Chan-wook : Trilogie de la Vengeance, Oldboy et Mademoiselle",
        ["directors", "korea"]
    ],
    [
        "Johnnie To: The Mission, Election, PTU & Hong Kong Stylized Crime Thrillers",
        "Johnnie To : The Mission, Election et Polars Stylises de Hong Kong",
        ["directors", "hong-kong"]
    ],
    [
        "Mira Nair: Salaam Bombay, Monsoon Wedding & Cross-Cultural Independent Cinema",
        "Mira Nair : Salaam Bombay et Le Mariage des Moussons",
        ["directors", "india"]
    ],
    [
        "Asghar Farhadi: A Separation, The Salesman & Moral Dilemmas of Modern Iran",
        "Asghar Farhadi : Une Separation, Le Client et le Cinema Iranien",
        ["directors", "iran"]
    ],
    [
        "Lars von Trier: Breaking the Waves, Dancer in the Dark & Dogme 95 Extremes",
        "Lars von Trier : Breaking the Waves et Dancer in the Dark",
        ["directors", "europe"]
    ],
    [
        "Michael Haneke: Funny Games, Cache, The White Ribbon & Psychological Discomfort",
        "Michael Haneke : Funny Games, Cache et Le Ruban Blanc",
        ["directors", "austria"]
    ],
    [
        "Sergio Leone: The Dollars Trilogy, Once Upon a Time in the West & Epic Staredowns",
        "Sergio Leone : Trilogie du Dollar et Il Etait une Fois dans l'Ouest",
        ["directors", "spaghetti-western"]
    ],
    [
        "Richard Linklater: Dazed and Confused, Before Trilogy & Boyhood Temporal Cinema",
        "Richard Linklater : Generation Rebelle, Trilogie Before et Boyhood",
        ["directors", "indie"]
    ],
    [
        "Jim Jarmusch: Stranger Than Paradise, Down by Law & Dead Man Indie Cool",
        "Jim Jarmusch : Stranger Than Paradise et Dead Man",
        ["directors", "indie"]
    ],
    [
        "Sofia Coppola: The Virgin Suicides, Lost in Translation & Melancholic Luxury",
        "Sofia Coppola : Virgin Suicides et Lost in Translation",
        ["directors", "drama"]
    ],
    [
        "Greta Gerwig: Lady Bird, Little Women, Barbie & Modern Feminist Blockbusters",
        "Greta Gerwig : Lady Bird, Les Filles du Docteur March et Barbie",
        ["directors", "modern"]
    ],
    [
        "Jordan Peele: Get Out, Us, Nope & Social Thriller Allegories",
        "Jordan Peele : Get Out, Us et Nope",
        ["directors", "horror"]
    ],
    [
        "Danny Boyle: Trainspotting, 28 Days Later, Slumdog Millionaire & Kinetic British Energy",
        "Danny Boyle : Trainspotting, 28 Jours Plus Tard et Slumdog Millionaire",
        ["directors", "uk"]
    ],
    [
        "Scandinavian Silent Golden Age: Victor Sjostrom, Mauritz Stiller & The Phantom Carriage",
        "L'Age d'Or du Muet Scandinave : Victor Sjostrom, Mauritz Stiller et La Charrette Fantome",
        ["history", "silent-cinema"]
    ],
    [
        "Left Bank Cinema Movement: Chris Marker, Alain Robbe-Grillet & Literary Avant-Garde",
        "Le Mouvement Rive Gauche : Chris Marker, Alain Robbe-Grillet et l'Avant-Garde",
        ["movements", "france"]
    ],
    [
        "Cinema of the Soviet Montage: Sergei Eisenstein, Battleship Potemkin & Dziga Vertov",
        "Le Cinema du Montage Sovietique : Serguei Eisenstein et Le Cuirasse Potemkine",
        ["movements", "russia"]
    ],
    [
        "Pre-Code Hollywood (1929-1934): Censorship, Early Sound & Moral Ambiguity",
        "Hollywood Pre-Code (1929-1934) : Censure, Premiers Parlants et Liberte de Ton",
        ["history", "hollywood"]
    ],
    [
        "New Hollywood Era (1967-1980): Bonnie and Clyde, Easy Rider, The Graduate & Counterculture",
        "Le Nouvel Hollywood : Bonnie et Clyde, Easy Rider et Le Laureat",
        ["history", "usa"]
    ],
    [
        "American Independent Cinema Wave of the 1990s: Sundance, Miramax & Low-Budget Breakouts",
        "Cinema Independant Americain des Annees 90 : Sundance et Miramax",
        ["movements", "indie"]
    ],
    [
        "British Film Noir & Post-War Shadows: The Third Man, Brighton Rock & Odd Man Out",
        "Film Noir Britannique d'Apres-Guerre : Le Troisieme Homme et Gangsters Anglais",
        ["genres", "noir"]
    ],
    [
        "Neo-Noir Cinema: Chinatown, L.A. Confidential, Memento & Cynical Moral Decay",
        "Le Cinema Neo-Noir : Chinatown, L.A. Confidential et Memento",
        ["genres", "neo-noir"]
    ],
    [
        "French Poetic Realism: Jean Renoir, The Rules of the Game, Marcel Carne & Pre-War Despair",
        "Le Realisme Poetique Francais : La Regle du Jeu et Quai des Brumes",
        ["movements", "france"]
    ],
    [
        "Czech New Wave: Closely Watched Trains, Daisies, Milos Forman & Surrealist Irony",
        "La Nouvelle Vague Tcheque : Trains Etroitement Surveilles et Les Petites Marguerites",
        ["movements", "czechia"]
    ],
    [
        "British Kitchen Sink Realism & Free Cinema: Saturday Night and Sunday Morning to Ken Loach",
        "Realisme Social Britannique : Du Free Cinema a Ken Loach",
        ["movements", "uk"]
    ],
    [
        "Hong Kong Action Cinema: Shaw Brothers, Golden Harvest, John Woo & Gun-Fu Ballets",
        "Cinema d'Action de Hong Kong : Freres Shaw, Golden Harvest et John Woo",
        ["genres", "action"]
    ],
    [
        "Japanese Golden Age of Cinema: Ozu, Mizoguchi, Kurosawa & Post-War Humanism",
        "L'Age d'Or du Cinema Japonais : Ozu, Mizoguchi et Kurosawa",
        ["movements", "japan"]
    ],
    [
        "Latin American Cinema Revolution: Cinema Novo, Glauber Rocha & New Argentine Cinema",
        "Cinema Latino-Americain : Cinema Novo Bresilien et Nouveau Cinema Argentin",
        ["movements", "latin-america"]
    ],
    [
        "New Taiwanese Cinema: Hou Hsiao-hsien, Edward Yang & Long-Take Modernity",
        "Le Nouveau Cinema Taiwanais : Hou Hsiao-hsien et Edward Yang",
        ["movements", "taiwan"]
    ],
    [
        "Disney Golden Age & Silver Age: Snow White to The Jungle Book Classic Cel Animation",
        "L'Age d'Or et d'Argent de Disney : De Blanche-Neige au Livre de la Jungle",
        ["animation", "disney"]
    ],
    [
        "Disney Renaissance Era: 1989-1999 Broadway Musicals & Hand-Drawn Animated Classics",
        "L'Ere de la Renaissance Disney : Comedies Musicales de 1989 a 1999",
        ["animation", "disney"]
    ],
    [
        "Pixar Animation Studios Legacy: Toy Story, Finding Nemo, The Incredibles & CGI Milestones",
        "Les Studios d'Animation Pixar : Toy Story, Le Monde de Nemo et Les Indestructibles",
        ["animation", "pixar"]
    ],
    [
        "Studio Ghibli Feature Canon: Totoro, Mononoke, Spirited Away & Hand-Drawn Wonder",
        "Chefs-d'Oeuvre du Studio Ghibli : Totoro, Mononoke et Chihiro",
        ["animation", "ghibli"]
    ],
    [
        "Anime Feature Film Masterpieces: Akira, Ghost in the Shell, Satoshi Kon & Makoto Shinkai",
        "Grands Longs Metrages d'Animation Japonaise : Akira et Ghost in the Shell",
        ["animation", "anime"]
    ],
    [
        "DreamWorks Animation Studios: Shrek, How to Train Your Dragon & Kung Fu Panda Franchises",
        "Studios DreamWorks Animation : Shrek, Dragons et Kung Fu Panda",
        ["animation", "dreamworks"]
    ],
    [
        "Stop-Motion Animation Masterpieces: Ray Harryhausen, Aardman, Laika & Puppet Artistry",
        "L'Animation en Volume (Stop-Motion) : Ray Harryhausen, Aardman et Laika",
        ["animation", "stop-motion"]
    ],
    [
        "Courtroom Drama Classics: 12 Angry Men, Anatomy of a Murder & Legal Suspense",
        "Grands Drames Judiciaires : Douze Hommes en Colere et Autopsie d'un Meurtre",
        ["genres", "drama"]
    ],
    [
        "Prison Incarceration & Escape Cinema: The Shawshank Redemption, Alcatraz & Great Escapes",
        "Cinema Carceral et d'Evasion : Les Evades et L'Evade d'Alcatraz",
        ["genres", "drama"]
    ],
    [
        "Submarine Warfare Cinema: Das Boot, The Hunt for Red October & Crimson Tide",
        "Cinema de Guerre Sous-Marine : Das Boot, A la Poursuite d'Octobre Rouge",
        ["genres", "war"]
    ],
    [
        "Heist & Caper Cinema: The Killing, Rififi, Ocean's Eleven & The Perfect Safe Cracking",
        "Films de Casse et de Braquage : Du Rififi chez les Hommes et Ocean's Eleven",
        ["genres", "heist"]
    ],
    [
        "Romantic Comedy Golden Era: 1980s-1990s Meet-Cutes, Meg Ryan, Hugh Grant & Nora Ephron",
        "L'Age d'Or de la Comedie Romantique : Annees 80 et 90, Meg Ryan et Hugh Grant",
        ["genres", "romcom"]
    ],
    [
        "2000s Improvisational Comedy: Judd Apatow, The Frat Pack, Ferrell & R-Rated Laughs",
        "La Comedie Americaine des Annees 2000 : Judd Apatow et le Frat Pack",
        ["genres", "comedy"]
    ],
    [
        "Slapstick Comedy Pioneers: Charlie Chaplin, Buster Keaton, Harold Lloyd & Silent Stunts",
        "Les Pionniers du Burlesque : Charlie Chaplin, Buster Keaton et Harold Lloyd",
        ["history", "slapstick"]
    ],
    [
        "Jim Carrey 90s Comedy Stardom: Ace Ventura, The Mask, Liar Liar & Rubber-Faced Genius",
        "La Folie Comique de Jim Carrey : Ace Ventura, The Mask et Menteur Menteur",
        ["actors", "comedy"]
    ],
    [
        "Teen & Coming-of-Age Cinema: Fast Times, Clueless, Mean Girls & High School Rites",
        "Films pour Adolescents et Rites de Passage : Clueless et Lolita Malgre Moi",
        ["genres", "teen"]
    ],
    [
        "Sports Cinema Classics: Rocky, Raging Bull, Hoosiers & Underdog Championship Journeys",
        "Classiques du Cinema Sportif : Rocky, Raging Bull et Le Meilleur",
        ["genres", "sports"]
    ],
    [
        "Biographical Drama Cinema: Lawrence of Arabia, Gandhi, Amadeus & Historical Biopics",
        "Grands Biopics Historiques : Lawrence d'Arabie, Gandhi et Amadeus",
        ["genres", "biopic"]
    ],
    [
        "Disaster Movie Spectacles: The Towering Inferno, Titanic, Twister & Apocalyptic Cinema",
        "Films Catastrophes Spectaculaires : La Tour Infernale, Titanic et Twister",
        ["genres", "disaster"]
    ],
    [
        "Found Footage & Psychological Horror: The Blair Witch Project, Paranormal Activity & Dread",
        "Found Footage et Epouvante Psychologique : Le Projet Blair Witch",
        ["genres", "horror"]
    ],
    [
        "Slasher Film Franchises: Halloween, Friday the 13th, A Nightmare on Elm Street & Scream",
        "Grandes Sagas Slasher : Halloween, Vendredi 13 et Les Griffes de la Nuit",
        ["genres", "slasher"]
    ],
    [
        "Sci-Fi Creature Features & Monsters: King Kong, Godzilla, Jurassic Park & Kaiju Battles",
        "Creatures et Monstres de Science-Fiction : King Kong, Godzilla et Kaijus",
        ["genres", "monsters"]
    ],
    [
        "Space Odyssey & Interstellar Sci-Fi: 2001, Contact, Gravity & Cosmic Voyages",
        "Epopées Spatiales et Sci-Fi Interstellaire : 2001 l'Odyssee de l'Espace et Contact",
        ["genres", "sci-fi"]
    ],
    [
        "Martial Arts Cinema Traditions: Bruce Lee, Jackie Chan, Jet Li & Wuxia Choreography",
        "Arts Martiaux et Wuxia au Cinema : Bruce Lee, Jackie Chan et Jet Li",
        ["genres", "martial-arts"]
    ],
    [
        "Hollywood Musicals Golden Era: Singin' in the Rain, West Side Story & Broadway Adaptations",
        "Grandes Comedies Musicales d'Hollywood : Chantons sous la Pluie et West Side Story",
        ["genres", "musicals"]
    ],
    [
        "Planet of the Apes Franchise: Pierre Boulle, Charlton Heston & Caesar Reboot Trilogy",
        "La Saga de la Planete des Singes : Pierre Boulle, Charlton Heston et Cesar",
        ["franchises", "sci-fi"]
    ],
    [
        "The Matrix Saga: Wachowskis, Keanu Reeves, Bullet Time & Cyberpunk Philosophy",
        "La Saga Matrix : Soeurs Wachowski, Keanu Reeves et Cyberpunk",
        ["franchises", "cyberpunk"]
    ],
    [
        "The Dark Knight Trilogy: Christopher Nolan, Christian Bale & Gotham Realism",
        "La Trilogie Dark Knight : Christopher Nolan, Christian Bale et Gotham",
        ["franchises", "batman"]
    ],
    [
        "Mission: Impossible Franchise: Tom Cruise, Ethan Hunt & Death-Defying Stunts",
        "La Franchise Mission Impossible : Tom Cruise et Cascades Vertigineuses",
        ["franchises", "action"]
    ],
    [
        "Fast & Furious Saga: Street Racing Origins, Family Lore & Global Heists",
        "La Saga Fast and Furious : Des Courses de Rue aux Braquages Mondiaux",
        ["franchises", "action"]
    ],
    [
        "Jurassic Park & Jurassic World Sagas: Michael Crichton, InGen & Prehistoric Clones",
        "Sagas Jurassic Park et Jurassic World : Michael Crichton et Dinosaures Clones",
        ["franchises", "sci-fi"]
    ],
    [
        "Pirates of the Caribbean Saga: Captain Jack Sparrow, Black Pearl & High Seas Curses",
        "Saga Pirates des Caraibes : Capitaine Jack Sparrow et le Black Pearl",
        ["franchises", "adventure"]
    ],
    [
        "Back to the Future Trilogy: Robert Zemeckis, Marty McFly & DeLorean Time Travel",
        "La Trilogie Retour vers le Futur : Robert Zemeckis, Marty McFly et la DeLorean",
        ["franchises", "sci-fi"]
    ],
    [
        "Rocky & Creed Sagas: Sylvester Stallone, Balboa Boxing Legacy & Underdog Grit",
        "Sagas Rocky et Creed : Sylvester Stallone et la Boxe a Philadelphie",
        ["franchises", "boxing"]
    ],
    [
        "John Wick Franchise: Keanu Reeves, The Continental & High Table Gun-Fu Lore",
        "La Franchise John Wick : Keanu Reeves, L'Hotel Continental et Gun-Fu",
        ["franchises", "action"]
    ]
];

const NEW_LITERATURE_TUPLES = [
    [
        "Theodore Dreiser: Sister Carrie, An American Tragedy & Chicago Naturalism",
        "Theodore Dreiser : Sister Carrie, Une Tragedie Americaine et Naturalisme",
        ["authors", "american"]
    ],
    [
        "Willa Cather: O Pioneers, My Antonia & Great Plains Frontier Fiction",
        "Willa Cather : Pionniers, Mon Antonia et Romans de la Frontiere",
        ["authors", "american"]
    ],
    [
        "E.M. Forster: A Passage to India, A Room with a View & Edwardian Society",
        "E.M. Forster : Route des Indes et Avec Vue sur Chambre",
        ["authors", "british"]
    ],
    [
        "Clifford D. Simak: City, Way Station & Pastoral Science Fiction",
        "Clifford D. Simak : Demain les Chiens et Science-Fiction Pastorale",
        ["authors", "sci-fi"]
    ],
    [
        "Margaret Atwood: The Handmaid's Tale, Oryx and Crake & Speculative Dystopias",
        "Margaret Atwood : La Servante Ecarlate et Fictions Speculatives",
        ["authors", "canadian"]
    ],
    [
        "William Golding: Lord of the Flies, The Inheritors & Allegories of Human Darkness",
        "William Golding : Sa Majeste des Mouches et Allegories Humaines",
        ["authors", "british"]
    ],
    [
        "Anthony Burgess: A Clockwork Orange, Earthly Powers & Linguistic Satire",
        "Anthony Burgess : Orange Mecanique et Satires Linguistiques",
        ["authors", "british"]
    ],
    [
        "Andre Gide: The Immoralist, The Counterfeiters & French Moralist Literature",
        "Andre Gide : L'Immoraliste, Les Faux-Monnayeurs et Litterature Moraliste",
        ["authors", "french"]
    ],
    [
        "Eugene Ionesco: The Bald Soprano, Rhinoceros & Avant-Garde French Absurdism",
        "Eugene Ionesco : La Cantatrice Chauve, Rhinoceros et Theatre de l'Absurde",
        ["theatre", "absurdist"]
    ],
    [
        "Harper Lee: To Kill a Mockingbird, Go Set a Watchman & Southern Legal Drama",
        "Harper Lee : Ne Tirez pas sur l'Oiseau Moqueur et Drame du Sud",
        ["authors", "american"]
    ],
    [
        "Sinclair Lewis: Babbitt, Main Street & First American Nobel Laureate",
        "Sinclair Lewis : Babbitt, Main Street et Prix Nobel Americain",
        ["authors", "american"]
    ],
    [
        "J.D. Salinger: The Catcher in the Rye, Franny and Zooey & Nine Stories",
        "J.D. Salinger : L'Attrape-Coeurs et la Famille Glass",
        ["authors", "american"]
    ],
    [
        "Cormac McCarthy: Blood Meridian, The Border Trilogy, The Road & Southern Gothic",
        "Cormac McCarthy : Meriden de Sang, La Route et Gothique du Sud",
        ["authors", "american"]
    ],
    [
        "Kurt Vonnegut: Slaughterhouse-Five, Cat's Cradle, Sirens of Titan & Satire",
        "Kurt Vonnegut : Abattoir 5 et Le Berceau du Chat",
        ["authors", "american"]
    ],
    [
        "Joseph Heller: Catch-22, Something Happened & Anti-War Bureaucratic Paradoxes",
        "Joseph Heller : Catch 22 et Paradoxes Militaires",
        ["authors", "american"]
    ],
    [
        "Juan Rulfo: Pedro Paramo, The Burning Plain & Mexican Ghost Literature",
        "Juan Rulfo : Pedro Paramo, Le Llano en Flammes et Realisme Magique",
        ["authors", "mexican"]
    ],
    [
        "Toni Morrison: Beloved, Song of Solomon, The Bluest Eye & African American Canon",
        "Toni Morrison : Beloved, Le Chant de Salomon et Prix Nobel",
        ["authors", "american"]
    ],
    [
        "Jack Kerouac: On the Road, The Dharma Bums & Beat Generation Spontaneous Prose",
        "Jack Kerouac : Sur la Route et la Beat Generation",
        ["authors", "beat"]
    ],
    [
        "Ken Kesey: One Flew Over the Cuckoo's Nest, Sometimes a Great Notion & Counterculture",
        "Ken Kesey : Vol au-Dessus d'un Nid de Coucou et Contre-Culture",
        ["authors", "american"]
    ],
    [
        "Choderlos de Laclos: Les Liaisons Dangereuses & Epistolary French Seduction",
        "Choderlos de Laclos : Les Liaisons Dangereuses et Roman Epistolaire",
        ["authors", "french"]
    ],
    [
        "Edmond and Jules de Goncourt: Naturalist Journals, Germinie Lacerteux & The Goncourt Prize",
        "Edmond et Jules de Goncourt : Journal des Goncourt et Prix Goncourt",
        ["authors", "french"]
    ],
    [
        "Guy de Maupassant: Bel-Ami, Boule de Suif & Master of the French Short Story",
        "Guy de Maupassant : Bel-Ami, Boule de Suif et Contes Normands",
        ["authors", "french"]
    ],
    [
        "Stendhal: The Red and the Black, The Charterhouse of Parma & Psychological Realism",
        "Stendhal : Le Rouge et le Noir et La Chartreuse de Parme",
        ["authors", "french"]
    ],
    [
        "Boris Pasternak: Doctor Zhivago, Yuriatin & Nobel Russian Poetry",
        "Boris Pasternak : Le Docteur Jivago et Poesie Nobel Russe",
        ["authors", "russian"]
    ],
    [
        "Thomas Hardy: Tess of the d'Urbervilles, Jude the Obscure & Wessex Tragedies",
        "Thomas Hardy : Tess d'Urberville et Tragedies du Wessex",
        ["authors", "british"]
    ],
    [
        "George Eliot: Middlemarch, Silas Marner, The Mill on the Floss & Victorian Realism",
        "George Eliot : Middlemarch et Le Moulin sur la Floss",
        ["authors", "victorian"]
    ],
    [
        "Elizabeth Gaskell: North and South, Cranford & Victorian Industrial Realism",
        "Elizabeth Gaskell : Nord et Sud, Cranford et Realisme Industriel",
        ["authors", "victorian"]
    ],
    [
        "George Bernard Shaw: Pygmalion, Saint Joan & Fabian Social Drama",
        "George Bernard Shaw : Pygmalion, Sainte Jeanne et Drames Sociaux",
        ["theatre", "irish"]
    ],
    [
        "Maxim Gorky: The Lower Depths, Mother & Russian Proletarian Realism",
        "Maxime Gorki : Les Bas-Fonds, La Mere et Realisme Proletarien",
        ["authors", "russian"]
    ],
    [
        "Mikhail Lermontov: A Hero of Our Time & Caucasian Romantic Poetry",
        "Mikhail Lermontov : Un Heros de Notre Temps et Poesie Romantique",
        ["authors", "russian"]
    ],
    [
        "Nikolai Gogol: Dead Souls, The Overcoat, The Government Inspector & Petersburg Tales",
        "Nikolai Gogol : Les Ames Mortes, Le Manteau et Nouvelles de Petersbourg",
        ["authors", "russian"]
    ],
    [
        "Ivan Turgenev: Fathers and Sons, A Sportsman's Sketches & Russian Nihilism",
        "Ivan Tourgueniev : Peres et Fils et Memoires d'un Chasseur",
        ["authors", "russian"]
    ],
    [
        "Adolfo Bioy Casares: The Invention of Morel & Argentine Fantastic Literature",
        "Adolfo Bioy Casares : L'Invention de Morel et Litterature Fantastique",
        ["authors", "argentine"]
    ],
    [
        "Julio Cortazar: Hopscotch, Blow-Up, Bestiary & Argentine Fantastic Tales",
        "Julio Cortazar : Marelle et Nouvelles Fantastiques",
        ["authors", "argentine"]
    ],
    [
        "Mario Vargas Llosa: The Time of the Hero, The Feast of the Goat & Peruvian Realism",
        "Mario Vargas Llosa : La Ville et les Chiens et La Fete au Bouc",
        ["authors", "peruvian"]
    ],
    [
        "Isabel Allende: The House of the Spirits, Eva Luna & Latin American Family Sagas",
        "Isabel Allende : La Maison aux Esprits et Sagas Familiales",
        ["authors", "chilean"]
    ],
    [
        "Dino Buzzati: The Tartar Steppe, Surrealist Italian Parables & Short Stories",
        "Dino Buzzati : Le Desert des Tartares et Parables Surrealistes",
        ["authors", "italian"]
    ],
    [
        "Hermann Hesse: Steppenwolf, Siddhartha, The Glass Bead Game & Spiritual Quests",
        "Hermann Hesse : Le Loup des Steppes, Siddhartha et Le Jeu des Perles de Verre",
        ["authors", "german"]
    ],
    [
        "Stefan Zweig: The World of Yesterday, Chess Story, Letter from an Unknown Woman",
        "Stefan Zweig : Le Monde d'Hier et Le Joueur d'Echecs",
        ["authors", "austrian"]
    ],
    [
        "Robert Musil: The Man Without Qualities & Austro-Hungarian Modernist Irony",
        "Robert Musil : L'Homme sans Qualites et Modernisme Viennois",
        ["authors", "austrian"]
    ],
    [
        "Arthur Rimbaud: A Season in Hell, Illuminations & Symbolist Poetic Rebellion",
        "Arthur Rimbaud : Une Saison en Enfer, Les Illuminations et Symbolisme",
        ["poets", "french"]
    ],
    [
        "Gerard de Nerval: Aurelia, Les Chimeres & French Romantic Oneiric Verse",
        "Gerard de Nerval : Aurelia, Les Chimeres et Poesie Onirique",
        ["poets", "french"]
    ],
    [
        "Paul Verlaine & Stephane Mallarme: French Symbolism, Decadence & Pure Poetry",
        "Paul Verlaine et Stephane Mallarme : Symbolisme et Poesie Pure",
        ["poets", "french"]
    ],
    [
        "Rainer Maria Rilke: Letters to a Young Poet, Duino Elegies, Sonnets to Orpheus",
        "Rainer Maria Rilke : Lettres a un Jeune Poete et Elegies de Duino",
        ["poets", "german"]
    ],
    [
        "Pablo Neruda: Twenty Love Poems, Canto General, Elemental Odes & Chilean Verse",
        "Pablo Neruda : Vingt Poemes d'Amour et Chant General",
        ["poets", "chilean"]
    ],
    [
        "Federico Garcia Lorca: Gypsy Ballads, Blood Wedding, Poet in New York & Duende",
        "Federico Garcia Lorca : Romancero Gitan, Noces de Sang et Duende",
        ["poets", "spanish"]
    ],
    [
        "Lope de Vega: Fuenteovejuna, Golden Age Spanish Drama & Capa y Espada Plays",
        "Lope de Vega : Fuenteovejuna et le Theatre du Siecle d'Or Espagnol",
        ["theatre", "spanish"]
    ],
    [
        "Sir Gawain and the Green Knight & Alliterative Medieval English Romance",
        "Sire Gauvain et le Chevalier Vert : Epopées Alliteratives Medievales",
        ["medieval", "chivalry"]
    ],
    [
        "John Milton: Paradise Lost, Paradise Regained, Samson Agonistes & Epic Verse",
        "John Milton : Le Paradis Perdu et Poesie Epique",
        ["authors", "british"]
    ],
    [
        "William Blake: Songs of Innocence and of Experience, The Marriage of Heaven and Hell",
        "William Blake : Chants d'Innocence et d'Experience et Visions Mystiques",
        ["poets", "british"]
    ],
    [
        "Lord Byron & Percy Bysshe Shelley: Childe Harold, Prometheus Unbound & Romantic Revolt",
        "Lord Byron et Percy Bysshe Shelley : Romantisme et Revolte Poetique",
        ["poets", "romanticism"]
    ],
    [
        "John Keats: Odes to a Nightingale and on a Grecian Urn & Negative Capability",
        "John Keats : Odes Poétiques et Romantisme Britannique",
        ["poets", "romanticism"]
    ],
    [
        "Ralph Waldo Emerson: Nature, Self-Reliance & American Transcendentalism",
        "Ralph Waldo Emerson : Nature, Confiance en Soi et Transcendentalisme",
        ["philosophy", "american"]
    ],
    [
        "Henry David Thoreau: Walden, Civil Disobedience & Naturalist Solitude",
        "Henry David Thoreau : Walden ou la Vie dans les Bois et Desobeissance Civile",
        ["philosophy", "american"]
    ],
    [
        "Kazi Nazrul Islam: The Rebel Poet, Bidrohi & Bengali Revolutionary Verse",
        "Kazi Nazrul Islam : Le Poete Rebelle et Poesie Revolutionnaire Bengalaise",
        ["poets", "bengali"]
    ],
    [
        "Rumi & Hafez: Masnavi, The Divan of Hafez & Classical Persian Sufi Poetry",
        "Rumi et Hafez : Masnavi et Poesie Soufie Persane",
        ["poets", "persian"]
    ],
    [
        "The Arabian Nights: Scheherazade, One Thousand and One Nights & Middle Eastern Folktales",
        "Les Mille et Une Nuits : Scheherazade et Contes Orientaux",
        ["folklore", "middle-east"]
    ],
    [
        "Maya Angelou: I Know Why the Caged Bird Sings & Autobiographical Poetics",
        "Maya Angelou : Je Sais Pourquoi Chante l'Oiseau en Cage",
        ["authors", "civil-rights"]
    ],
    [
        "Langston Hughes & Zora Neale Hurston: Their Eyes Were Watching God & Harlem Renaissance",
        "Langston Hughes et Zora Neale Hurston : Renaissance de Harlem",
        ["authors", "harlem"]
    ],
    [
        "James Baldwin: Go Tell It on the Mountain, Giovanni's Room & Civil Rights Prose",
        "James Baldwin : La Conversion et La Chambre de Giovanni",
        ["authors", "american"]
    ],
    [
        "Robert A. Heinlein: Stranger in a Strange Land, Starship Troopers & Sci-Fi Golden Age",
        "Robert A. Heinlein : En Terre Etrangere et Etoiles, Garde a Vous",
        ["authors", "sci-fi"]
    ],
    [
        "Larry Niven: Ringworld, Known Space & Hard Science Fiction Concepts",
        "Larry Niven : L'Anneau-Monde et Hard Science-Fiction",
        ["authors", "sci-fi"]
    ],
    [
        "Mary Wollstonecraft: A Vindication of the Rights of Woman & Radical Enlightenment",
        "Mary Wollstonecraft : Defense des Droits de la Femme et les Lumieres",
        ["philosophy", "feminism"]
    ],
    [
        "Alexandre Dumas: The Count of Monte Cristo, The Three Musketeers & Swashbuckling Classics",
        "Alexandre Dumas : Le Comte de Monte-Cristo et Les Trois Mousquetaires",
        ["authors", "french"]
    ],
    [
        "Ursula K. Le Guin: The Left Hand of Darkness, The Dispossessed & Earthsea Cycle",
        "Ursula K. Le Guin : La Main Gauche de la Nuit et Cycle de Terremer",
        ["authors", "fantasy"]
    ],
    [
        "Octavia Butler: Kindred, Parable of the Sower, Xenogenesis & Afrofuturist Speculation",
        "Octavia Butler : La Parabole du Semeur et Liens de Sang",
        ["authors", "afrofuturism"]
    ],
    [
        "Jack London: The Call of the Wild, White Fang, The Sea-Wolf & Klondike Naturalism",
        "Jack London : L'Appel de la Foret, Croc-Blanc et le Klondike",
        ["authors", "adventure"]
    ],
    [
        "William Gibson: Neuromancer, Count Zero, Sprawl Trilogy & Cyberpunk Origins",
        "William Gibson : Neuromancien et Trilogie du Sprawl",
        ["authors", "cyberpunk"]
    ],
    [
        "Frank Herbert: Dune Chronicles, Arrakis Ecology, Spice & Kwisatz Haderach",
        "Frank Herbert : Le Cycle de Dune, Arrakis et l'Epice",
        ["authors", "sci-fi"]
    ],
    [
        "Stephen King: The Shining, It, The Stand, The Dark Tower & Modern Horror Canon",
        "Stephen King : Shining, Ca, Le Fleau et La Tour Sombre",
        ["authors", "horror"]
    ],
    [
        "H.P. Lovecraft: Cthulhu Mythos, The Shadow over Innsmouth & Cosmic Horror",
        "H.P. Lovecraft : Le Mythe de Cthulhu et l'Horreur Cosmique",
        ["authors", "horror"]
    ],
    [
        "Shirley Jackson: The Haunting of Hill House, We Have Always Lived in the Castle & Dread",
        "Shirley Jackson : La Maison Hantee et Nous Avons Toujours Vecu au Chateau",
        ["authors", "gothic"]
    ],
    [
        "Sheridan Le Fanu: Carmilla, Uncle Silas & Victorian Anglo-Irish Gothic Mystery",
        "Sheridan Le Fanu : Carmilla et Nouvelles Gothiques Anglo-Irlandaises",
        ["authors", "gothic"]
    ],
    [
        "Ann Radcliffe: The Mysteries of Udolpho & Gothic Romance Foundations",
        "Ann Radcliffe : Les Mysteres d'Udolphe et Roman Gothique",
        ["authors", "gothic"]
    ],
    [
        "Daphne du Maurier: Rebecca, The Birds, Jamaica Inn & Cornish Gothic Melodrama",
        "Daphne du Maurier : Rebecca, Les Oiseaux et l'Auberge de la Jamaique",
        ["authors", "british"]
    ],
    [
        "Dashiell Hammett & Raymond Chandler: Sam Spade, Philip Marlowe & Hardboiled Detective Noir",
        "Dashiell Hammett et Raymond Chandler : Romans Noirs et Detectives Prives",
        ["authors", "detective"]
    ],
    [
        "Georges Simenon: Inspector Maigret, Quai des Orfevres & French Police Procedural Realism",
        "Georges Simenon : Commissaire Maigret et Romans Policiers",
        ["authors", "belgian"]
    ],
    [
        "John le Carre: The Spy Who Came in from the Cold, George Smiley & Cold War Espionage",
        "John le Carre : L'Espion qui Venait du Froid et George Smiley",
        ["authors", "espionage"]
    ],
    [
        "Thomas Harris: The Silence of the Lambs, Red Dragon & Hannibal Lecter Psychological Thrillers",
        "Thomas Harris : Le Silence des Agneaux et Hannibal Lecter",
        ["authors", "thriller"]
    ],
    [
        "Patricia Highsmith: The Talented Mr. Ripley, Strangers on a Train & Psychological Guilt",
        "Patricia Highsmith : Monsieur Ripley et L'Inconnu du Nord-Express",
        ["authors", "thriller"]
    ],
    [
        "Wilkie Collins: The Woman in White, The Moonstone & Victorian Sensation Fiction",
        "Wilkie Collins : La Dame en Blanc et La Pierre de Lune",
        ["authors", "victorian"]
    ],
    [
        "Maurice Leblanc & Gaston Leroux: Arsene Lupin, The Phantom of the Opera & French Mystery",
        "Maurice Leblanc et Gaston Leroux : Arsene Lupin et Le Fantome de l'Opera",
        ["authors", "mystery"]
    ],
    [
        "George R.R. Martin: A Song of Ice and Fire, Westeros Dynasties & Iron Throne Feuds",
        "George R.R. Martin : Le Trone de Fer et Chroniques de Westeros",
        ["authors", "fantasy"]
    ],
    [
        "Robert Jordan: The Wheel of Time, Rand al'Thor & Epic High Fantasy Weaving",
        "Robert Jordan : La Roue du Temps et High Fantasy",
        ["authors", "fantasy"]
    ],
    [
        "Brandon Sanderson: Mistborn Series, The Stormlight Archive & Cosmere Magic Systems",
        "Brandon Sanderson : Fils-des-Brumes et Les Archives de Roshar",
        ["authors", "fantasy"]
    ],
    [
        "Terry Pratchett: Discworld Universe, Rincewind, The City Watch & Comic Fantasy Satire",
        "Terry Pratchett : Les Annales du Disque-Monde et Fantasy Burlesque",
        ["authors", "humor"]
    ],
    [
        "Philip Pullman: His Dark Materials, The Golden Compass, Daemons & Dust Multiverse",
        "Philip Pullman : A la Croisee des Mondes et Les Royaumes du Nord",
        ["authors", "fantasy"]
    ],
    [
        "George MacDonald: Phantastes, The Princess and the Goblin & Victorian Fairytales",
        "George MacDonald : Phantastes et Contes Fantastiques Victoriens",
        ["authors", "fantasy"]
    ],
    [
        "Suzanne Collins: The Hunger Games Trilogy, Katniss Everdeen & Panem Dystopian Arenas",
        "Suzanne Collins : La Trilogie Hunger Games et Katniss Everdeen",
        ["authors", "ya"]
    ],
    [
        "Rick Riordan: Percy Jackson, Camp Half-Blood & Greco-Roman YA Mythological Quests",
        "Rick Riordan : Percy Jackson et la Colonie des Sang-Mele",
        ["authors", "mythology"]
    ],
    [
        "Celtic & Irish Mythology: The Tuatha De Danann, Cu Chulainn, Ulster Cycle & Fenian Epics",
        "Mythologie Celtique et Irlandaise : Tuatha De Danann et Cycle d'Ulster",
        ["mythology", "celtic"]
    ],
    [
        "Hindu Epics: Mahabharata, Ramayana, Bhagavad Gita, Pandavas & Kurukshetra Dharma",
        "Grandes Epopées Hindoues : Mahabharata, Ramayana et Bhagavad-Gita",
        ["mythology", "india"]
    ],
    [
        "Mesopotamian Mythology: Epic of Gilgamesh, Enkidu, Ishtar & The Great Flood Tablet",
        "Mythologie Mesopotamienne : Epopée de Gilgamesh et Deesse Ishtar",
        ["mythology", "ancient-world"]
    ],
    [
        "Japanese Shinto & Folklore: Izanagi, Izanami, Amaterasu, Yokai & Kami Traditions",
        "Shintoisme et Folklore Japonais : Amaterasu, Yokais et Dieux Kamis",
        ["folklore", "japan"]
    ],
    [
        "Slavic Mythology: Perun, Veles, Baba Yaga, Rusalkas & East Slavic Pantheon",
        "Mythologie Slave : Perun, Veles et Contes de Baba Yaga",
        ["mythology", "slavic"]
    ],
    [
        "Chinese Mythological Epics: Journey to the West, Sun Wukong, Chang'e & Pangu Creation",
        "Epopées Mythologiques Chinoises : Le Roi Singe et Voyage vers l'Occident",
        ["mythology", "china"]
    ],
    [
        "Arthurian Romance Cycle: Holy Grail Quest, Sir Lancelot, Guinevere & Camelot Legends",
        "Cycle des Romans Arthuriens : Quete du Graal, Lancelot et Guenievre",
        ["medieval", "legends"]
    ],
    [
        "Grimm Brothers Fairy Tales: Folk Origins, Snow White, Hansel and Gretel & Black Forest Lore",
        "Contes des Freres Grimm : Origines Populaires et Blanche-Neige",
        ["folklore", "fairy-tales"]
    ],
    [
        "Hans Christian Andersen Fairy Tales: The Little Mermaid, The Ugly Duckling & Danish Fables",
        "Contes d'Andersen : La Petite Sirene et Le Vilain Petit Canard",
        ["folklore", "denmark"]
    ],
    [
        "Classical French Drama: Corneille, Racine, Moliere, Alexandrines & Three Unities",
        "Le Theatre Classique Francais : Corneille, Racine et Moliere",
        ["theatre", "french"]
    ]
];

const NEW_POP_CULTURE_TUPLES = [
    [
        "The Office (US): Dunder Mifflin, Michael Scott, Jim & Pam Scranton Antics",
        "The Office (US) : Dunder Mifflin, Michael Scott et les Employes de Scranton",
        ["tv", "sitcom"]
    ],
    [
        "How I Met Your Mother: Ted Mosby, Barney Stinson, The Playbook & Maclaren's Pub",
        "How I Met Your Mother : Ted Mosby, Barney Stinson et le Playbook",
        ["tv", "comedy"]
    ],
    [
        "Family Guy: Seth MacFarlane, Peter Griffin, Stewie & Quahog Satire",
        "Les Griffin (Family Guy) : Peter Griffin, Stewie et Satires de Quahog",
        ["tv", "animation"]
    ],
    [
        "Futurama: Matt Groening, Fry, Bender, Leela & Planet Express 3000 Sci-Fi",
        "Futurama : Fry, Bender, Leela et l'Equipe de Planet Express",
        ["tv", "animation"]
    ],
    [
        "The Big Bang Theory: Sheldon Cooper, Leonard, Penny & Caltech Geek Humor",
        "The Big Bang Theory : Sheldon Cooper, Leonard, Penny et Humour Geek",
        ["tv", "sitcom"]
    ],
    [
        "Parks and Recreation: Leslie Knope, Ron Swanson & Pawnee Indiana Town Hall",
        "Parks and Recreation : Leslie Knope, Ron Swanson et la Ville de Pawnee",
        ["tv", "comedy"]
    ],
    [
        "Brooklyn Nine-Nine: Jake Peralta, Captain Holt & 99th Precinct Detective Antics",
        "Brooklyn Nine-Nine : Jake Peralta, Capitaine Holt et le 99e Commissariat",
        ["tv", "comedy"]
    ],
    [
        "Modern Family: Dunphy and Pritchett Families, Phil Dunphy & Mockumentary Laughs",
        "Modern Family : Les Familles Dunphy et Pritchett, et Phil Dunphy",
        ["tv", "sitcom"]
    ],
    [
        "It's Always Sunny in Philadelphia: Paddy's Pub Gang, Dennis, Mac & Charlie Shenanigans",
        "It's Always Sunny in Philadelphia : Le Bar de Paddy et la Bande a Philadelphie",
        ["tv", "comedy"]
    ],
    [
        "Community: Dan Harmon, Greendale Community College, Jeff Winger & Meta Tropes",
        "Community : Greendale, Jeff Winger et References Pop-Culture",
        ["tv", "cult"]
    ],
    [
        "Arrested Development: Mitch Hurwitz, The Bluth Family, Frozen Banana Stand & Narrator",
        "Arrested Development : La Famille Bluth et le Kiosque a Bananes",
        ["tv", "comedy"]
    ],
    [
        "Schitt's Creek: Dan and Eugene Levy, The Rose Family & Rose Apothecary Small Town Charm",
        "Schitt's Creek : La Famille Rose et la Petite Ville de Schitt's Creek",
        ["tv", "comedy"]
    ],
    [
        "The Good Place: Michael Schur, Eleanor Shellstrop & Moral Philosophy afterlife Comedy",
        "The Good Place : Eleanor Shellstrop, Philosophie Morale et l'Au-Dela",
        ["tv", "comedy"]
    ],
    [
        "Scrubs: Bill Lawrence, J.D., Turk, Dr. Cox & Sacred Heart Hospital Medical Comedy",
        "Scrubs : J.D., Turk, Docteur Cox et l'Hopital du Sacre-Coeur",
        ["tv", "sitcom"]
    ],
    [
        "Curb Your Enthusiasm: Larry David, Social Ineptitude & Improvised Cringe Comedy",
        "Curb Your Enthusiasm : Larry David et Malaise Social Improvise",
        ["tv", "comedy"]
    ],
    [
        "Will and Grace: Will, Grace, Jack, Karen & Groundbreaking Primetime Sitcoms",
        "Will et Grace : Will, Grace, Jack, Karen et Sitcoms des Annees 2000",
        ["tv", "sitcom"]
    ],
    [
        "Beavis and Butt-Head: Mike Judge, 90s MTV Animation & Slacker Satire",
        "Beavis et Butt-Head : Mike Judge, Animation MTV des Annees 90 et Satires",
        ["tv", "animation"]
    ],
    [
        "Breaking Bad: Vince Gilligan, Walter White, Jesse Pinkman & Heisenberg Meth Empire",
        "Breaking Bad : Walter White, Jesse Pinkman et l'Empire Heisenberg",
        ["tv", "drama"]
    ],
    [
        "Better Call Saul: Jimmy McGill, Kim Wexler, Mike Ehrmantraut & Albuquerque Legal Noir",
        "Better Call Saul : Jimmy McGill, Saul Goodman et Drames Juridiques",
        ["tv", "drama"]
    ],
    [
        "The Sopranos: David Chase, Tony Soprano, New Jersey Mob & Psychiatry Drama",
        "Les Soprano : Tony Soprano, la Mafia du New Jersey et la Psychanalyse",
        ["tv", "mob"]
    ],
    [
        "The Wire: David Simon, Baltimore Police, Drug Corners, Port & Public Schools",
        "Sur Ecoute (The Wire) : Police de Baltimore, Trafics et Institutions",
        ["tv", "crime"]
    ],
    [
        "Mad Men: Matthew Weiner, Don Draper, Sterling Cooper & 1960s Madison Avenue Ad Agencies",
        "Mad Men : Don Draper, Publicite et Madison Avenue des Annees 60",
        ["tv", "drama"]
    ],
    [
        "Succession: Jesse Armstrong, The Roy Family, Waystar Royco & Media Dynasty Feuds",
        "Succession : La Famille Roy, Waystar Royco et Guerres d'Heritage",
        ["tv", "drama"]
    ],
    [
        "Peaky Blinders: Steven Knight, Tommy Shelby, Peaky Blinders & Birmingham Gangs",
        "Peaky Blinders : Tommy Shelby et les Gangs de Birmingham",
        ["tv", "drama"]
    ],
    [
        "Supernatural: Sam and Dean Winchester, Impala 67 & Demon Hunting Road Trips",
        "Supernatural : Sam et Dean Winchester, l'Impala 67 et Chasse aux Demons",
        ["tv", "supernatural"]
    ],
    [
        "The Crown: Peter Morgan, Queen Elizabeth II & Decades of British Royal History",
        "The Crown : La Reine Elisabeth II et la Monarchie Britannique",
        ["tv", "drama"]
    ],
    [
        "Black Mirror: Charlie Brooker, Dystopian Tech Parables & Near-Future Paranoia",
        "Black Mirror : Parables Technologiques et Cauchemars Futuristes",
        ["tv", "sci-fi"]
    ],
    [
        "The Boys: Eric Kripke, Homelander, Billy Butcher & Corrupt Corporate Superhero Satire",
        "The Boys : Le Protecteur, Billy Butcher et Super-Heros Corrompus",
        ["tv", "superheroes"]
    ],
    [
        "Vikings TV Series: Ragnar Lothbrok, Shieldmaidens, Kattegat & Norse Raids",
        "Serie Vikings : Ragnar Lothbrok, Guerrieres au Bouclier et Raids Nordiques",
        ["tv", "history"]
    ],
    [
        "Twin Peaks: David Lynch, Mark Frost, Agent Dale Cooper & Laura Palmer Murder Mystery",
        "Twin Peaks : Agent Dale Cooper et le Meurtre de Laura Palmer",
        ["tv", "mystery"]
    ],
    [
        "The Twilight Zone: Rod Serling, Anthologies, Irony & Speculative Mid-Century Sci-Fi",
        "La Quatrieme Dimension (The Twilight Zone) : Rod Serling et Fictions Etranges",
        ["tv", "sci-fi"]
    ],
    [
        "Buffy the Vampire Slayer: Joss Whedon, Sunnydale Hellmouth, Scooby Gang & Slayers",
        "Buffy contre les Vampires : La Bouche de l'Enfer et Sunnydale",
        ["tv", "supernatural"]
    ],
    [
        "Stargate SG-1: Stargate Command, Goa'uld, Daniel Jackson & Chevron Dialing",
        "Stargate SG-1 : Porte des Etoiles, Goa'ulds et Colonel O'Neill",
        ["tv", "sci-fi"]
    ],
    [
        "Star Trek Franchise: Enterprise, Spock, Captain Kirk, Picard & Starfleet Ideals",
        "Franchise Star Trek : L'Enterprise, Spock, Capitaine Kirk et Starfleet",
        ["tv", "sci-fi"]
    ],
    [
        "Battlestar Galactica: Ronald D. Moore, Cylons, Commander Adama & Twelve Colonies Fleet",
        "Battlestar Galactica : Cylons, Commandant Adama et la Flotte Coloniale",
        ["tv", "sci-fi"]
    ],
    [
        "The Mandalorian: Jon Favreau, Din Djarin, Grogu & Beskar Armor Bounty Hunting",
        "The Mandalorian : Din Djarin, Grogu et Chasseurs de Primes",
        ["tv", "star-wars"]
    ],
    [
        "The Last of Us: Neil Druckmann, Joel, Ellie & Cordyceps Post-Apocalyptic Survival",
        "The Last of Us : Joel, Ellie et Survie Post-Apocalyptique au Cordyceps",
        ["gaming", "survival"]
    ],
    [
        "Severance: Dan Erickson, Lumon Industries, Innies and Outies & Memory Partition",
        "Severance : Entreprise Lumon et Separation de la Memoire",
        ["tv", "thriller"]
    ],
    [
        "Ted Lasso: Jason Sudeikis, AFC Richmond, Biscuits & Optimistic Football Coaching",
        "Ted Lasso : AFC Richmond et Management Optimiste du Football",
        ["tv", "comedy"]
    ],
    [
        "Downton Abbey: Julian Fellowes, Crawley Family Aristocracy & British Manor Life",
        "Downton Abbey : Famille Crawley et Vie Aristocratique Anglaise",
        ["tv", "drama"]
    ],
    [
        "The Witcher Video Game Series: CD Projekt Red, Geralt of Rivia & Wild Hunt RPGs",
        "Jeux Video The Witcher : CD Projekt Red, Geralt de Riv et RPG",
        ["gaming", "rpg"]
    ],
    [
        "Red Dead Redemption Series: Rockstar Games, Arthur Morgan, John Marston & Wild West",
        "Serie Red Dead Redemption : Arthur Morgan, John Marston et Western",
        ["gaming", "open-world"]
    ],
    [
        "Grand Theft Auto Franchise: Rockstar Games, Liberty City, Vice City, San Andreas & Heists",
        "Franchise Grand Theft Auto : Liberty City, Vice City et Braquages",
        ["gaming", "open-world"]
    ],
    [
        "The Elder Scrolls Franchise: Bethesda, Skyrim, Morrowind, Oblivion & Tamriel Lore",
        "Franchise The Elder Scrolls : Skyrim, Morrowind et Terres de Tamriel",
        ["gaming", "rpg"]
    ],
    [
        "Fallout Video Game Series: Wasteland Vault-Tec, Pip-Boy, Brotherhood of Steel & Nuka-Cola",
        "Serie de Jeux Video Fallout : Abris Vault-Tec, Pip-Boy et Terres Devastees",
        ["gaming", "rpg"]
    ],
    [
        "BioShock Video Game Trilogy: Ken Levine, Rapture Underwater Objectivism & Columbia",
        "Trilogie BioShock : Ville Sous-Marine de Rapture et Cite Volante de Columbia",
        ["gaming", "fps"]
    ],
    [
        "Borderlands Franchise: Gearbox, Vault Hunters, Handsome Jack, Claptrap & Looter Shooters",
        "Franchise Borderlands : Chasseurs de l'Arche, Beau Jack et Claptrap",
        ["gaming", "fps"]
    ],
    [
        "Dragon Age Series: BioWare, Thedas, Grey Wardens & Darkspawn Blights",
        "Serie Dragon Age : Monde de Thedas et Gardes des Ombres",
        ["gaming", "rpg"]
    ],
    [
        "Dark Souls & FromSoftware Soulslike Canon: Hidetaka Miyazaki, Lordran Bonfires & Estus",
        "Dark Souls et Jeux Soulslike : Feux de Camp de Lordran et Fioles d'Estus",
        ["gaming", "action"]
    ],
    [
        "Elden Ring: FromSoftware, George R.R. Martin, The Lands Between & The Tarnished",
        "Elden Ring : L'Entre-Terre, Les Sans-Eclat et l'Ordre d'Or",
        ["gaming", "rpg"]
    ],
    [
        "Bloodborne: FromSoftware, Yharnam, Hunter Dream & Lovecraftian Gothic Nightmares",
        "Bloodborne : Ville de Yharnam et Cauchemars Gothiques Lovecraftiens",
        ["gaming", "horror"]
    ],
    [
        "Final Fantasy Franchise: Square Enix, Cloud Strife, Sephiroth, Chocobos & Moogles",
        "Franchise Final Fantasy : Cloud Strife, Sephiroth, Chocobos et Mogs",
        ["gaming", "jrpg"]
    ],
    [
        "Kingdom Hearts Series: Tetsuya Nomura, Sora, Keyblade Wielders, Disney & Square Enix",
        "Serie Kingdom Hearts : Sora, Porteurs de Keyblade et Mondes Disney",
        ["gaming", "action-rpg"]
    ],
    [
        "Persona Series: Atlus, Shin Megami Tensei, High School Life & Velvet Room Personas",
        "Serie Persona : Lyceens Japonais, Voleurs Fantomes et Chambre de Velours",
        ["gaming", "jrpg"]
    ],
    [
        "Dragon Quest Franchise: Yuji Horii, Akira Toriyama Slimes & Foundation of JRPGs",
        "Franchise Dragon Quest : Gluants d'Akira Toriyama et Origines du JRPG",
        ["gaming", "jrpg"]
    ],
    [
        "Chrono Trigger & Chrono Cross: Square Golden Age, Time Travel & Akira Toriyama Art",
        "Chrono Trigger et Chrono Cross : Voyages Temporels et Age d'Or du RPG",
        ["gaming", "jrpg"]
    ],
    [
        "Monster Hunter Series: Capcom, Wyverns, Rathalos, Palicoes & Gathering Hub Hunts",
        "Serie Monster Hunter : Chasse aux Wyvernes, Rathalos et Compagnons Felynes",
        ["gaming", "action"]
    ],
    [
        "Resident Evil Franchise: Capcom, Survival Horror, Raccoon City, T-Virus & Umbrella Corp",
        "Franchise Resident Evil : Raccoon City, Virus-T et Societe Umbrella",
        ["gaming", "horror"]
    ],
    [
        "Silent Hill Series: Konami, Psychological Fog, Pyramid Head & Siren Terrors",
        "Serie Silent Hill : Brouillard Psychologique, Pyramid Head et Frissons",
        ["gaming", "horror"]
    ],
    [
        "Metal Gear Solid Series: Hideo Kojima, Tactical Espionage Action, Solid Snake & Big Boss",
        "Serie Metal Gear Solid : Solid Snake, Big Boss et Infiltration Tactique",
        ["gaming", "stealth"]
    ],
    [
        "Deus Ex Series: Warren Spector, Cyberpunk Conspiracies, JC Denton & Nanotech Augments",
        "Serie Deus Ex : Conspirations Cyberpunk et Ameliorations Nanotechnologiques",
        ["gaming", "cyberpunk"]
    ],
    [
        "Cyberpunk 2077: CD Projekt Red, Mike Pondsmith, Night City & Johnny Silverhand",
        "Cyberpunk 2077 : Megalopole de Night City et Johnny Silverhand",
        ["gaming", "rpg"]
    ],
    [
        "Half-Life Series: Valve Software, Gordon Freeman, Black Mesa, City 17 & Gravity Guns",
        "Serie Half-Life : Gordon Freeman, Complexe de Black Mesa et Cite 17",
        ["gaming", "fps"]
    ],
    [
        "Portal Series: Valve Software, Chell, GLaDOS, Aperture Science & Portal Physics",
        "Serie Portal : Chell, Intelligence Artificielle GLaDOS et Aperture Science",
        ["gaming", "puzzle"]
    ],
    [
        "Doom & Quake Franchises: id Software, John Carmack, Doom Slayer & 90s FPS Pioneers",
        "Franchises Doom et Quake : Doom Slayer et Pionniers du Jeu de Tir 3D",
        ["gaming", "fps"]
    ],
    [
        "Halo Franchise: Bungie, 343 Industries, Master Chief, Cortana & Spartan Armor Lore",
        "Franchise Halo : Master Chief, Cortana et Armure Spartan",
        ["gaming", "fps"]
    ],
    [
        "Call of Duty Franchise: Infinity Ward, Modern Warfare, Black Ops & Warzone Military FPS",
        "Franchise Call of Duty : Modern Warfare, Black Ops et Jeux de Tir Guerriers",
        ["gaming", "fps"]
    ],
    [
        "Assassin's Creed Franchise: Ubisoft, The Animus, Hidden Blades, Assassins & Templars",
        "Franchise Assassin's Creed : L'Animus, Lame Secrete et Ordre des Templiers",
        ["gaming", "action"]
    ],
    [
        "Tomb Raider Franchise: Core Design, Lara Croft, Ancient Relics & Dual Pistols",
        "Franchise Tomb Raider : Lara Croft, Temples Anciens et Pistolets Jumeaux",
        ["gaming", "adventure"]
    ],
    [
        "God of War Franchise: Santa Monica Studio, Kratos, Blades of Chaos, Greek & Norse Sagas",
        "Franchise God of War : Kratos, Lames du Chaos et Mythologies Nordiques",
        ["gaming", "action"]
    ],
    [
        "Uncharted Series: Naughty Dog, Nathan Drake, Sully, El Dorado & Treasure Hunting",
        "Serie Uncharted : Nathan Drake, Chasses au Tresor et Cites Perdues",
        ["gaming", "adventure"]
    ],
    [
        "Street Fighter Franchise: Capcom, Ryu, Ken, Chun-Li, Hadoukens & Fighting Game History",
        "Franchise Street Fighter : Ryu, Ken, Chun-Li et Coups Hadouken",
        ["gaming", "fighting"]
    ],
    [
        "Mortal Kombat Franchise: Midway, NetherRealm, Fatalities, Scorpion & Sub-Zero",
        "Franchise Mortal Kombat : Coups Fatality, Scorpion et Sub-Zero",
        ["gaming", "fighting"]
    ],
    [
        "Tekken Franchise: Bandai Namco, The Mishima Bloodline, Heihachi & King of Iron Fist",
        "Franchise Tekken : Dynastie Mishima, Heihachi et Tournoi Iron Fist",
        ["gaming", "fighting"]
    ],
    [
        "Super Smash Bros Franchise: Masahiro Sakurai, Nintendo Crossover Brawlers & Arenas",
        "Franchise Super Smash Bros : Combats de Crossover Nintendo et Arenes",
        ["gaming", "fighting"]
    ],
    [
        "Sonic the Hedgehog Franchise: Sega, Sonic, Tails, Knuckles, Dr. Eggman & Green Hill Zone",
        "Franchise Sonic le Herisson : Tails, Knuckles et Docteur Robotnik",
        ["gaming", "platformer"]
    ],
    [
        "Mega Man Franchise: Capcom, The Blue Bomber, Robot Masters, Dr. Wily & Mega Man X",
        "Franchise Mega Man : Robot Masters, Docteur Wily et Mega Man X",
        ["gaming", "platformer"]
    ],
    [
        "Castlevania Franchise: Konami, The Belmont Clan, Vampire Killer Whip & Dracula's Castle",
        "Franchise Castlevania : Clan Belmont, Fouet Vampire Killer et Dracula",
        ["gaming", "metroidvania"]
    ],
    [
        "F-Zero Franchise: Captain Falcon, Blue Falcon, Mute City & High-Speed Sci-Fi Racers",
        "Franchise F-Zero : Captain Falcon, Blue Falcon et Courses Futuristes",
        ["gaming", "racing"]
    ],
    [
        "Terraria: Re-Logic, 2D Sandbox Mining, Boss Raids & Underground Exploration",
        "Terraria : Re-Logic, Minage Bac a Sable 2D et Raids Souterrains",
        ["gaming", "sandbox"]
    ],
    [
        "World of Warcraft & Warcraft Universe: Blizzard Entertainment, Azeroth, Horde & Alliance",
        "Univers de Warcraft : Terres d'Azeroth, Conflits de la Horde et de l'Alliance",
        ["gaming", "mmo"]
    ],
    [
        "Diablo Franchise: Blizzard Entertainment, Sanctuary, Deckard Cain & Lord of Terror",
        "Franchise Diablo : Monde de Sanctuaire et Seigneur de la Terreur",
        ["gaming", "action-rpg"]
    ],
    [
        "Overwatch Franchise: Blizzard Entertainment, Tracer, Winston & Team Objective Shooters",
        "Franchise Overwatch : Tracer, Winston et Combats d'Equipe Objectifs",
        ["gaming", "fps"]
    ],
    [
        "League of Legends & Runeterra Lore: Riot Games, Summoner's Rift & Champions",
        "League of Legends et Runeterra : Faille de l'Invocateur et Champions",
        ["gaming", "moba"]
    ],
    [
        "Fortnite: Epic Games, Battle Royale Island, Building Mechanics, Tilted Towers & Dances",
        "Fortnite : Ile de Battle Royale, Construction et Tilted Towers",
        ["gaming", "battle-royale"]
    ],
    [
        "Apex Legends: Respawn Entertainment, Titanfall Universe, Kings Canyon & Battle Champions",
        "Apex Legends : Univers de Titanfall et Champions du Canyon des Rois",
        ["gaming", "battle-royale"]
    ],
    [
        "Dragon Ball Franchise: Akira Toriyama, Goku, Super Saiyan & Seven Dragon Balls",
        "Franchise Dragon Ball : Akira Toriyama, Sangoku et les Sept Boules de Cristal",
        ["anime", "shonen"]
    ],
    [
        "Fairy Tail: Hiro Mashima, Natsu Dragneel, Lucy Heartfilia & Magic Guilds",
        "Fairy Tail : Hiro Mashima, Natsu Dragneel et Guildes de Mages",
        ["anime", "shonen"]
    ],
    [
        "Naruto & Shippuden: Masashi Kishimoto, Hidden Leaf Village, Rasengan & Hokages",
        "Naruto et Shippuden : Village Cache de Konoha, Rasengan et Ninjas",
        ["anime", "shonen"]
    ],
    [
        "Bleach: Tite Kubo, Ichigo Kurosaki, Soul Society, Zanpakuto & Bankai Battles",
        "Bleach : Ichigo Kurosaki, Soul Society, Zanpakuto et Bankai",
        ["anime", "shonen"]
    ],
    [
        "Death Note: Tsugumi Ohba, Takeshi Obata, Light Yagami, L & Shinigami Notebook",
        "Death Note : Light Yagami, L et le Cahier du Dieu de la Mort",
        ["anime", "thriller"]
    ],
    [
        "Fullmetal Alchemist: Hiromu Arakawa, Edward & Alphonse Elric, Amestris & Alchemy",
        "Fullmetal Alchemist : Freres Elric, Pays d'Amestris et Alchimie",
        ["anime", "shonen"]
    ],
    [
        "Demon Slayer (Kimetsu no Yaiba): Koyoharu Gotouge, Tanjiro, Nezuko & Hashira Blades",
        "Demon Slayer (Kimetsu no Yaiba) : Tanjiro, Nezuko et les Piliers Pourfendeurs",
        ["anime", "shonen"]
    ],
    [
        "Tokyo Ghoul: Sui Ishida, Ken Kaneki, Kagune & 20th Ward Ghoul Coffee",
        "Tokyo Ghoul : Sui Ishida, Ken Kaneki et Cafe de l'Antique",
        ["anime", "dark-fantasy"]
    ],
    [
        "Jujutsu Kaisen: Gege Akutami, Yuji Itadori, Satoru Gojo & Cursed Energy Sorcerers",
        "Jujutsu Kaisen : Yuji Itadori, Satoru Gojo et Exorcistes de l'Energie Occulte",
        ["anime", "shonen"]
    ],
    [
        "My Hero Academia: Kohei Horikoshi, Izuku Midoriya, All Might & Quirks Hero Academy",
        "My Hero Academia : Izuku Midoriya, All Might et l'Academie des Heros",
        ["anime", "superheroes"]
    ],
    [
        "Hunter x Hunter: Yoshihiro Togashi, Gon Freecss, Killua Zoldyck & Nen Combat Systems",
        "Hunter x Hunter : Gon Freecss, Killua Zoldik et le Systeme de Combat Nen",
        ["anime", "shonen"]
    ],
    [
        "JoJo's Bizarre Adventure: Hirohiko Araki, Joestar Bloodline, Hamon & Stand Powers",
        "JoJo's Bizarre Adventure : Lignee Joestar, Energie Hamon et Pouvoirs Stand",
        ["anime", "shonen"]
    ],
    [
        "Cowboy Bebop: Shinichiro Watanabe, Spike Spiegel, Faye Valentine & Bebop Space Jazz",
        "Cowboy Bebop : Spike Spiegel, Chasseurs de Primes et Jazz Spatial",
        ["anime", "sci-fi"]
    ],
    [
        "Gundam Wing: After Colony, Mobile Suits, Heero Yuy & Giant Mecha Battles",
        "Gundam Wing : Ere After Colony, Mechas Geants et Heero Yuy",
        ["anime", "mecha"]
    ]
];


const NEW_GEOGRAPHY_TOPICS = mapTuples(NEW_GEOGRAPHY_TUPLES, 'geography');
const NEW_SCIENCE_TOPICS = mapTuples(NEW_SCIENCE_TUPLES, 'science');
const NEW_HISTORY_TOPICS = mapTuples(NEW_HISTORY_TUPLES, 'history');
const NEW_MUSIC_TOPICS = mapTuples(NEW_MUSIC_TUPLES, 'music');
const NEW_CINEMA_TOPICS = mapTuples(NEW_CINEMA_TUPLES, 'cinema');
const NEW_LITERATURE_TOPICS = mapTuples(NEW_LITERATURE_TUPLES, 'literature');
const NEW_POP_CULTURE_TOPICS = mapTuples(NEW_POP_CULTURE_TUPLES, 'pop-culture');

module.exports = {
    NEW_GEOGRAPHY_TOPICS,
    NEW_SCIENCE_TOPICS,
    NEW_HISTORY_TOPICS,
    NEW_MUSIC_TOPICS,
    NEW_CINEMA_TOPICS,
    NEW_LITERATURE_TOPICS,
    NEW_POP_CULTURE_TOPICS
};

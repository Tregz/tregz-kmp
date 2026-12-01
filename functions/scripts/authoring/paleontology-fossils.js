const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'paleontology-and-fossil-records';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Cluster 1: Fossilization Processes & Taphonomy (Q1-Q10) ---
  [
    "Which fossilization process occurs when mineral-rich groundwater permeates porous organic tissues like bone and deposits minerals into the microscopic pore spaces?",
    ["Permineralization", "Recrystallization of shell calcite", "Bioimmuration overgrowth", "Sublimation of water ice"],
    "Quel processus de fossilisation se produit lorsque des eaux souterraines minéralisées pénètrent les tissus organiques poreux et déposent des minéraux dans leurs cavités ?",
    ["La perminéralisation", "La recristallisation de la calcite", "La bio-immuration superficielle", "La sublimation de la glace d'eau"]
  ],
  [
    "In petrified wood, which common mineral frequently replaces the plant cellular structure molecule by molecule while preserving microscopic growth rings?",
    ["Silica in the form of chalcedony or opal", "Calcium sulfate in the form of fibrous gypsum", "Sodium chloride in the form of bedded rock halite", "Iron sulfide in the form of sedimentary marcasite"],
    "Dans le bois pétrifié, quel minéral courant remplace fréquemment la structure cellulaire végétale molécule par molécule tout en préservant les cernes de croissance ?",
    ["La silice sous forme de calcédoine ou d'opale", "Le sulfate de calcium sous forme de gypse fibreux", "Le chlorure de sodium sous forme de halite sédimentaire", "Le sulfure de fer sous forme de marcassite diagénétique"]
  ],
  [
    "Which mode of preservation leaves behind a thin, flattened dark residue of elemental carbon representing soft organisms such as fossil leaves and graptolites?",
    ["Carbonization", "Permineralization", "Recrystallization", "Dissolution"],
    "Quel mode de préservation laisse un mince résidu aplati de carbone élémentaire représentant des organismes mous tels que des feuilles fossiles ou des graptolites ?",
    ["La carbonisation", "La perminéralisation", "La recristallisation", "La dissolution"]
  ],
  [
    "What term describes a fossil formed when sediment fills the internal cavity of an empty shell and hardens, recording the shell's interior morphology?",
    ["An internal mold or steinkern", "An external impression cast in sediment", "A microscopic trace boring inside bone", "An inorganic pseudofossil structure"],
    "Quel terme désigne un fossile formé lorsque le sédiment remplit la cavité interne d'une coquille vide et durcit, reproduisant la morphologie interne de celle-ci ?",
    ["Un moule interne ou steinkern", "Une empreinte de moule externe", "Une perforation ichnologique", "Un pseudofossile inorganique"]
  ],
  [
    "What is bioimmuration in invertebrate paleontology?",
    ["The overgrowth and preservation of a soft-bodied organism by a skeletal encruster", "The rapid entombment of dinosaur carcasses during catastrophic seasonal river floods", "The chemical replacement of original aragonite by stable low-magnesium calcite crystals", "The petrifaction of plant roots by silica-rich hydrothermal volcanic hot springs"]
    ,
    "Qu'est-ce que la bio-immuration en paléontologie des invertébrés ?",
    ["Le recouvrement et la préservation d'un organisme mou par un organisme encroûtant à squelette", "L'enfouissement rapide de squelettes de dinosaures lors de crues fluviatiles saisonnières majeures", "Le remplacement chimique de l'aragonite par de la calcite stable pauvre en magnésium diagénétique", "La pétrification complète de racines végétales par des sources hydrothermales riches en silice"]
  ],
  [
    "Why does fossil amber preserve delicate insects and flowers with exceptional three-dimensional fidelity?",
    ["Fossilized resin dehydrates tissues and creates a sterile, airtight barrier", "Resin turns into dense metamorphic quartzite that resists intense tectonic shearing", "Volcanic ash petrifies plant sap completely before bacterial putrefaction can begin", "Calcium carbonate crystals rapidly mineralize and reinforce the insect soft cuticle"],
    "Pourquoi l'ambre fossile préserve-t-il les insectes et les fleurs délicates avec une fidélité tridimensionnelle exceptionnelle ?",
    ["La résine fossilisée déshydrate les tissus et crée une barrière stérile hermétique", "La résine devient un quartzite métamorphique résistant aux contraintes tectoniques intenses", "Les cendres volcaniques pétrifient la sève avant toute putréfaction bactérienne destructive", "Des cristaux de carbonate de calcium minéralisent rapidement la cuticule souple de l'insecte"]
  ],
  [
    "What branch of paleontology is dedicated to studying trace fossils such as footprints, trackways, burrows, and borings?",
    ["Ichnology", "Taphonomy", "Palynology", "Biostratinomy"],
    "Quelle branche de la paléontologie est dédiée à l'étude des traces fossiles telles que les empreintes, pistes, terriers et perforations ?",
    ["L'ichnologie", "La taphonomie", "La palynologie", "La biostratinomie"]
  ],
  [
    "What can paleontologists deduce directly from studying fossilized feces known as coprolites?",
    ["Dietary composition, gut flora, and digestive physiology of prehistoric animals", "Exact adult body mass, physical stride length, and maximum running velocity of the animal", "The precise radiometric age of the enclosing sedimentary stratum and volcanic ash beds", "The exact taxonomic family of the predatory dinosaur solely from its calcium content"],
    "Que peuvent déduire directement les paléontologues de l'étude des excréments fossilisés appelés coprolithes ?",
    ["Le régime alimentaire, la flore intestinale et la digestion de l'animal préhistorique", "La masse corporelle adulte exacte, l'enjambée et la vitesse maximale de l'animal en course", "L'âge radiométrique absolu précis de la strate sédimentaire encaissante et des cendres", "La famille taxonomique exacte du prédateur uniquement d'après sa teneur minérale en calcium"]
  ],
  [
    "What are smooth, polished stones found inside the abdominal cavities of certain dinosaurs and marine reptiles called?",
    ["Gastroliths", "Bezoars", "Ooliths", "Concretions"],
    "Comment appelle-t-on les pierres lisses et polies trouvées dans la cavité abdominale de certains dinosaures et reptiles marins ?",
    ["Les gastrolithes", "Les calculs biliaires", "Les concrétions siliceuses", "Les concrétions oolithiques"]
  ],
  [
    "Which Soviet paleontologist coined the term 'taphonomy' in 1940 to designate the study of the transition of organic remains into the fossil record?",
    ["Ivan Efremov", "Alexander Kovalevsky", "Vladimir Vernadsky", "Alexei Borissiak"],
    "Quel paléontologue soviétique a forgé le terme « taphonomie » en 1940 pour désigner l'étude du passage des restes organiques dans le registre fossile ?",
    ["Ivan Efremov", "Alexandre Kovalevski", "Vladimir Vernadski", "Alexeï Borissiak"]
  ],

  // --- Cluster 2: Exceptional Preservation Lagerstätten (Q11-Q20) ---
  [
    "In paleontological classification, how does a Konservat-Lagerstätte differ from a Konzentrat-Lagerstätte?",
    ["Konservat-Lagerstätten preserve exceptional anatomical and soft-tissue details", "Konservat-Lagerstätten contain only pelagic microfossils like foraminifera", "Konservat-Lagerstätten are formed solely by rapid volcanic ash burials", "Konservat-Lagerstätten are dense bonebeds of disarticulated skeletal elements"],
    "Dans la classification paléontologique, en quoi un Konservat-Lagerstätte diffère-t-il d'un Konzentrat-Lagerstätte ?",
    ["Les Konservat-Lagerstätten préservent des détails anatomiques et des tissus mous exceptionnels", "Les Konservat-Lagerstätten ne contiennent que des microfossiles pélagiques comme les foraminifères", "Les Konservat-Lagerstätten sont formés uniquement par des retombées de cendres volcaniques", "Les Konservat-Lagerstätten sont des accumulations denses d'éléments squelettiques désarticulés"]
  ],
  [
    "In which Canadian national park did Charles Doolittle Walcott discover the Middle Cambrian Burgess Shale in 1909?",
    ["Yoho National Park in British Columbia", "Banff National Park in Alberta", "Jasper National Park in Alberta", "Gros Morne National Park in Newfoundland"],
    "Dans quel parc national canadien Charles Doolittle Walcott a-t-il découvert le schiste de Burgess du Cambrien moyen en 1909 ?",
    ["Le parc national Yoho en Colombie-Britannique", "Le parc national des Lacs-Waterton en Alberta méridionale", "Le parc national de Jasper dans les Rocheuses albertaines", "Le parc national du Gros-Morne sur l'île de Terre-Neuve"]
  ],
  [
    "Why is the Chengjiang biota from Yunnan, China, of extraordinary importance for understanding early animal evolution?",
    ["It predates the Burgess Shale and preserves delicate early Cambrian eyes and guts", "It contains the earliest known multi-chambered ammonite shells in the world", "It represents the only known fossil deposit containing soft-bodied terrestrial insects", "It documents the sudden evolutionary radiation of early flowering angiosperms"],
    "Pourquoi le biote de Chengjiang, dans le Yunnan en Chine, est-il d'une importance capitale pour comprendre l'évolution animale précoce ?",
    ["Il est antérieur au schiste de Burgess et préserve des yeux et intestins cambriens délicats", "Il contient les plus anciennes coquilles d'ammonites cloisonnées fossilisées au monde entier", "Il représente le seul gisement fossile contenant des insectes terrestres complets à corps mou", "Il documente la radiation évolutive soudaine des tout premiers angiospermes à fleurs d'Asie"]
  ],
  [
    "The Solnhofen Limestone in Bavaria, Germany, famous for yielding Archaeopteryx, was originally quarried for what commercial purpose?",
    ["Fine-grained stone plates for lithographic printing", "White ornamental marble for royal palace sculptures", "Raw limestone for industrial Portland cement production", "Porous filtration stones for brewing regional lagers"],
    "Le calcaire de Solnhofen en Bavière, célèbre pour avoir livré l'Archéoptéryx, était initialement extrait dans quel but commercial ?",
    ["Des plaques de pierre fine pour l'impression lithographique", "Du marbre ornemental blanc pour les sculptures de palais royaux", "Du calcaire brut pour la fabrication de ciment Portland industriel", "Des pierres poreuses de filtration pour le brassage de bières blondes"]
  ],
  [
    "Which 47-million-year-old adapiform primate skeleton with stomach contents and hair outlines was discovered in the Messel Pit of Germany?",
    ["Darwinius masillae, nicknamed Ida", "Saadanius hijazensis", "Australopithecus afarensis, nicknamed Lucy", "Proconsul africanus"],
    "Quel squelette de primate adapiforme vieux de 47 millions d'années, avec contenu stomacal et contour des poils, a été découvert à Messel en Allemagne ?",
    ["Darwinius masillae, surnommé Ida", "Saadanius hijazensis", "Australopithecus afarensis, surnommée Lucy", "Proconsul africanus"]
  ],
  [
    "What volcanic phenomenon is largely responsible for the exceptional preservation of feathered dinosaurs in the Yixian Formation of Liaoning?",
    ["Pyroclastic density currents and ash falls burying organisms in lake beds", "Slowly cooling basaltic lava flows encasing tree trunks without burning them", "Deep hydrothermal silica vents replacing tissues directly in ocean trenches", "Massive glacial mudflows transporting volcanic debris over vast distances"],
    "Quel phénomène volcanique est principalement responsable de la préservation des dinosaures à plumes dans la formation d'Yixian au Liaoning ?",
    ["Des coulées pyroclastiques et des cendres enfouissant les corps dans des lacs", "Des coulées de lave basaltique englobant les troncs d'arbres sans les consumer", "Des évents hydrothermaux remplaçant les tissus directement en fosse océanique", "Des coulées de boue glaciaires transportant des débris sur de vastes distances"]
  ],
  [
    "In which Australian mountain range did geologist Reginald Sprigg discover impressions of enigmatic Precambrian multicellular organisms in 1946?",
    ["The Flinders Ranges in South Australia", "The MacDonnell Ranges in Northern Territory", "The Snowy Mountains in New South Wales", "The Stirling Range in Western Australia"],
    "Dans quelle chaîne de montagnes australienne le géologue Reginald Sprigg a-t-il découvert des empreintes d'organismes multicellulaires précambriens en 1946 ?",
    ["La chaîne de Flinders en Australie-Méridionale", "Les monts MacDonnell dans le Territoire du Nord", "Les Snowy Mountains en Nouvelle-Galles du Sud", "La chaîne de Stirling en Australie-Occidentale"]
  ],
  [
    "Which naturally occurring petroleum substance trapped and preserved thousands of Ice Age predators at Rancho La Brea in California?",
    ["Natural asphalt or brea seeping upward from subterranean petroleum reservoirs", "Solidified fossilized amber formed from ancient resinous coniferous forest deposits", "Bituminous coal beds accumulating in subsiding tropical coastal deltaic floodplains", "Liquid elemental sulfur pooling in highly active geothermal volcanic calderas"],
    "Quelle substance pétrolière naturelle a piégé et préservé des milliers de prédateurs de l'ère glaciaire à Rancho La Brea en Californie ?",
    ["L'asphalte naturel suintant vers le haut depuis des réservoirs pétroliers souterrains", "L'ambre fossilisé solidifié issu d'anciennes forêts de conifères résineux pétrifiées", "Le charbon bitumineux s'accumulant dans des plaines deltaïques côtières affaissées", "Le soufre liquide s'accumulant dans des caldeiras géothermales volcaniques actives"]
  ],
  [
    "Which herring-like teleost fish is the most common vertebrate fossil found in the Eocene freshwater beds of the Green River Formation?",
    ["Knightia eocaena", "Diplomystus dentatus", "Priscacara serrata", "Mioplosus labracoides"],
    "Quel poisson téléostéen proche du hareng est le fossile de vertébré le plus commun dans les couches lacustres éocènes de la formation de Green River ?",
    ["Knightia eocaena", "Diplomystus dentatus", "Priscacara serrata", "Mioplosus labracoides"]
  ],
  [
    "What geological setting preserved early terrestrial plants and arthropods with pristine cellular detail in the Devonian Rhynie Chert of Scotland?",
    ["A hydrothermal hot spring depositing silica sinter around a terrestrial wetland", "A hypersaline marine lagoon covered by exceptionally thick beds of evaporating gypsum", "An abyssal black shale basin characterized by complete deep bottom-water anoxia", "A deep subterranean karst cave system completely sealed by collapsed speleothems"],
    "Quel environnement géologique a préservé les premières plantes et arthropodes avec un détail cellulaire intact dans le chert de Rhynie en Écosse ?",
    ["Une source chaude hydrothermale déposant du fritté de silice autour d'une zone humide", "Une lagune marine hypersaline recouverte d'épaisses couches de gypse évaporitique", "Un bassin abyssal de schistes noirs caractérisé par une anoxie complète des eaux de fond", "Un réseau de grottes calcaires profondes scellé par l'effondrement de spéléothèmes"]
  ],

  // --- Cluster 3: The Ediacaran Biota & Cambrian Explosion (Q21-Q30) ---
  [
    "During which geological period did the earliest diverse macroscopic multicellular soft-bodied ecosystems flourish before mineralized skeletons became widespread?",
    ["The Ediacaran Period", "The Cryogenian Period", "The Tonian Period", "The Ordovician Period"],
    "Durant quelle période géologique les premiers écosystèmes multicellulaires macroscopiques mous ont-ils prospéré avant la généralisation des squelettes minéralisés ?",
    ["L'Édiacarien", "Le Cryogénien", "Le Tonien", "L'Ordovicien"]
  ],
  [
    "Which quilted, oval Ediacaran organism was definitively confirmed to be an animal in 2018 through the extraction of preserved cholesteroid biomarkers?",
    ["Dickinsonia costata", "Spriggina floundersi", "Tribrachidium heraldicum", "Cloudina hartmannae"],
    "Quel organisme édiacarien ovale et matelassé a été confirmé comme animal en 2018 grâce à l'extraction de biomarqueurs de cholestérol fossiles ?",
    ["Dickinsonia costata", "Spriggina floundersi", "Tribrachidium heraldicum", "Cloudina hartmannae"]
  ],
  [
    "What characteristic growth architecture defines the rangeomorphs, an extinct group of sessile Ediacaran fronds such as Charnia?",
    ["Self-similar fractal branching repeated across multiple orders of scale", "Spiral calcium carbonate shell coiling controlled by golden ratio spirals", "Concentric growth rings added radially from a centralized feeding mouth", "Segmented bilateral cuticles shed periodically through ecdysis"],
    "Quelle architecture de croissance caractéristique définit les rangéomorphes, un groupe éteint de frondes sessiles édiacariennes comme Charnia ?",
    ["Une ramification fractale auto-similaire répétée à plusieurs ordres d'échelle", "Un enroulement spiralé de carbonate de calcium gouverné par le nombre d'or", "Des anneaux de croissance concentriques ajoutés radialement autour d'une bouche centrale", "Des cuticules bilatérales segmentées renouvelées périodiquement par mue"]
  ],
  [
    "Which slug-like Ediacaran organism is widely interpreted as an early bilaterian mollusc relative based on scratch marks left on ancient microbial mats?",
    ["Kimberella quadrata", "Dickinsonia costata", "Charniodiscus arboreus", "Ernietta plateauensis"],
    "Quel organisme édiacarien en forme de limace est interprété comme un proche bilatérien des mollusques d'après des traces de grattage sur des tapis microbiens ?",
    ["Kimberella quadrata", "Dickinsonia costata", "Charniodiscus arboreus", "Ernietta plateauensis"]
  ],
  [
    "What major macroevolutionary event around 541 million years ago marks the rapid diversification of most major animal phyla in the fossil record?",
    ["The Cambrian Explosion", "The Great Ordovician Radiation", "The Carboniferous Expansion", "The Mesozoic Revolution"],
    "Quel événement macroévolutif majeur survenu il y a environ 541 millions d'années marque la diversification rapide des grands phylums animaux dans le registre fossile ?",
    ["L'explosion cambrienne", "La grande radiation ordovicienne", "L'expansion carbonifère", "La révolution mésozoïque"]
  ],
  [
    "Which Cambrian animal, equipped with large compound eyes, grasping frontal appendages, and a circular mouth, was the top predator of the Burgess Shale seas?",
    ["Anomalocaris canadensis", "Opabinia regalis possessing five stalked eyes", "Hallucigenia sparsa walking on paired spines", "Marella splendens with curved cephalic spines"],
    "Quel animal cambrien, doté de grands yeux composés, d'appendices frontaux ravisseurs et d'une bouche circulaire, était le prédateur suprême des mers du schiste de Burgess ?",
    ["Anomalocaris canadensis", "Opabinia regalis pourvu de cinq yeux pédonculés", "Hallucigenia sparsa marchant sur des épines paires", "Marella splendens aux longues cornes céphaliques"]
  ],
  [
    "Which peculiar Burgess Shale creature bewildered paleontologists with its five stalked compound eyes and a flexible frontal nozzle terminating in claws?",
    ["Opabinia regalis", "Waptia fieldensis", "Canadia spinosa", "Dinomischus isolatus"],
    "Quelle créature singulière du schiste de Burgess a déconcerté les paléontologues avec ses cinq yeux pédonculés composés et une trompe frontale terminée par des pinces ?",
    ["Opabinia regalis", "Waptia fieldensis", "Canadia spinosa", "Dinomischus isolatus"]
  ],
  [
    "How did paleontologists discover they had initially reconstructed the spiny Cambrian lobopodian Hallucigenia completely upside down?",
    ["What were assumed to be walking legs were defensive dorsal spines, and its tentacle-like spines were walking paired limbs", "Its tail was mistaken for a feeding proboscis and its eyes were identified as excretory pores", "Its swimming fins were interpreted as digestive organs and its carapace as external gills", "Its mouthparts were mounted on its abdomen and its walking legs were pointed backwards"],
    "Comment les paléontologues ont-ils découvert qu'ils avaient initialement reconstitué le lobopodien cambrien Hallucigenia complètement à l'envers ?",
    ["Ses prétendues pattes marcheuses étaient des épines dorsales et ses 'épines' des membres marcheurs ventraux", "Sa queue avait été confondue avec une trompe et ses yeux avec des pores excréteurs", "Ses nageoires avaient été prises pour des organes digestifs et sa carapace pour des branchies", "Ses pièces buccales avaient été montées sur son abdomen et ses pattes vers l'arrière"]
  ],
  [
    "Which ribbon-shaped Burgess Shale animal is widely regarded as one of the earliest known stem chordates due to its notochord and zig-zag myomeres?",
    ["Pikaia gracilens", "Haikouichthys ercaicunensis", "Yunnanozoon lividum", "Metaspriggina walcotti"],
    "Quel animal rubané du schiste de Burgess est considéré comme l'un des plus anciens chordés souches connus grâce à sa notochorde et ses myomères en zig-zag ?",
    ["Pikaia gracilens", "Haikouichthys ercaicunensis", "Yunnanozoon lividum", "Metaspriggina walcotti"]
  ],
  [
    "What collective term refers to the assemblage of tiny mineralized tubes, spicules, and scale-like sclerites that heralds the start of the Cambrian Period?",
    ["Small Shelly Fauna", "Ediacaran biota", "Tommotian trilobites", "Conodont apparatuses"],
    "Quel terme collectif désigne l'assemblage de minuscules tubes minéralisés, spicules et sclérites marquant l'orée de la période cambrienne ?",
    ["La faune à petits fossiles coquilliers", "L'assemblage énigmatique de la faune d'Édiacara", "Les trilobites polymérides tommotiens", "Les appareils complexes de conodontes"]
  ],

  // --- Cluster 4: Paleozoic Colonization of Land & "Age of Fishes" (Q31-Q40) ---
  [
    "Which Ordovician event, occurring roughly 40 million years after the Cambrian Explosion, saw a major radiation in marine invertebrate families and genera?",
    ["The Great Ordovician Biodiversification Event", "The Silurian Nekton and Reef Radiation Episode", "The Devonian Marine Vertebrate Explosion Era", "The Carboniferous Terrestrial Expansion Period"],
    "Quel événement ordovicien, survenu environ 40 millions d'années après l'explosion cambrienne, a vu une radiation majeure des familles d'invertébrés marins ?",
    ["La grande biodiversification ordovicienne", "La radiation du necton et des récifs siluriens", "L'explosion des vertébrés marins au Dévonien", "L'expansion des forêts denses du Carbonifère"]
  ],
  [
    "Which late Silurian to early Devonian plant, featuring simple leafless dichotomous stems with terminal sporangia, is an early recognized vascular land plant?",
    ["Cooksonia pertoni", "Rhynia gwynne-vaughanii", "Aglaophyton major", "Archaeopteris hibernica"],
    "Quelle plante de la fin du Silurien au début du Dévonien, aux tiges nues ramifiées avec des sporanges terminaux, est une plante vasculaire terrestre pionnière ?",
    ["Cooksonia pertoni", "Rhynia gwynne-vaughanii", "Aglaophyton major", "Archaeopteris hibernica"]
  ],
  [
    "What was Prototaxites, a massive fossil organism from the Silurian and Devonian periods that reached up to eight metres in height?",
    ["A gigantic terrestrial fungus", "An early conifer-related tree", "A massive marine kelp stipe", "A colonial bryozoan spire"],
    "Qu'était Prototaxites, un organisme fossile imposant du Silurien et du Dévonien pouvant atteindre jusqu'à huit mètres de hauteur ?",
    ["Un champignon terrestre gigantesque", "Un arbre primitif apparenté aux conifères", "Un stipe de laminaire marine massive", "Une flèche formée de bryozoaires coloniaux"]
  ],
  [
    "What group of extinct heavily armored jawed fishes dominated Devonian seas and included the colossal apex predator Dunkleosteus?",
    ["Placoderms", "Acanthodians", "Ostracoderms", "Osteostracans"],
    "Quel groupe de poissons à mâchoires éteints et lourdement cuirassés dominait les mers dévoniennes et incluait le prédateur géant Dunkleosteus ?",
    ["Les placodermes", "Les acanthodiens", "Les ostracodermes", "Les ostéostracés"]
  ],
  [
    "How many digits did the limb of the Devonian stem tetrapod Acanthostega gunnari possess, disproving the idea that pentadactyly was primitive for limbed vertebrates?",
    ["Eight digits on each limb", "Five digits on each limb", "Three digits on each limb", "Six digits on each limb"],
    "Combien de doigts le membre du tétrapode souche dévonien Acanthostega gunnari possédait-il, réfutant l'idée que la pentadactylie était primitive chez les tétrapodes ?",
    ["Huit doigts à chaque membre", "Cinq doigts à chaque membre", "Trois doigts à chaque membre", "Six doigts à chaque membre"]
  ],
  [
    "Which transitional fossil discovered in 2004 in Arctic Canada exhibits fish-like scales and gills alongside a mobile neck and wrist-like joints?",
    ["Tiktaalik roseae", "Eusthenopteron foordi", "Panderichthys rhombolepis", "Ichthyostega stensioei"],
    "Quel fossile transitionnel découvert en 2004 dans l'Arctique canadien présente des écailles et branchies de poisson avec un cou mobile et des poignets ?",
    ["Tiktaalik roseae", "Eusthenopteron foordi", "Panderichthys rhombolepis", "Ichthyostega stensioei"]
  ],
  [
    "How did the anatomical structure of Ichthyostega's robust, overlapping ribs reflect its adaptation during the Devonian transition to land?",
    ["They formed a rigid cage supporting internal organs against gravity out of buoyant water", "They provided flexible expansion chambers for inhaling high-pressure volcanic gases", "They served as hydrofoils stabilizing rapid swimming through turbulent ocean surf", "They fused into a solid ventral turtle-like plastron protecting against predators"],
    "Comment la structure anatomique des côtes robustes et imbriquées d'Ichthyostega reflétait-elle son adaptation lors de la sortie des eaux au Dévonien ?",
    ["Elles formaient une cage rigide soutenant les viscères contre la gravité hors de l'eau", "Elles fournissaient des cavités souples pour inhaler des gaz volcaniques denses", "Elles servaient d'hydrofoils stabilisant la nage rapide dans les vagues turbulentes", "Elles fusionnaient en un plastron ventral continu semblable à celui des tortues"]
  ],
  [
    "What environmental condition during the Carboniferous period permitted massive accumulations of peat that later transformed into global coal seams?",
    ["Vast anoxic waterlogged coastal swamps coupled with slow evolution of lignin-degrading fungi", "Extreme global hyper-aridity preventing all bacterial decay of fallen timber", "Continuous deposition of alkaline volcanic ash neutralizing soil acidity across continents", "Subfreezing glacial permafrost locking organic matter across equatorial lowlands"],
    "Quelle condition environnementale durant le Carbonifère a permis l'accumulation massive de tourbe transformée plus tard en veines mondiales de charbon ?",
    ["De vastes marécages côtiers anoxiques et la lente évolution des champignons décomposeurs de lignine", "Une hyperaridité planétaire extrême empêchant toute décomposition bactérienne du bois", "Des dépôts constants de cendres volcaniques alcalines neutralisant l'acidité des sols", "Un pergélisol glaciaire permanent figeant la matière organique dans les plaines équatoriales"]
  ],
  [
    "What atmospheric factor enabled the gigantic wingspan of the Carboniferous griffin fly Meganeura, which approached 70 centimetres?",
    ["Atmospheric oxygen levels reaching roughly 30 to 35 percent", "Atmospheric carbon dioxide concentrations exceeding 5 percent", "Surface atmospheric pressure reaching three times modern values", "Extremely dense atmospheric moisture preventing insect wing desiccation"],
    "Quel facteur atmosphérique a permis l'envergure gigantesque de l'insecte carbonifère Meganeura, qui approchait les 70 centimètres ?",
    ["Une teneur en oxygène atmosphérique atteignant environ 30 à 35 pour cent", "Une concentration en dioxyde de carbone atmosphérique dépassant 5 pour cent", "Une pression atmosphérique au sol égale à trois fois les valeurs actuelles", "Une humidité atmosphérique très dense empêchant tout dessèchement des ailes"]
  ],
  [
    "What colossal myriapod of the Carboniferous reached over two metres in length, making it the largest known terrestrial arthropod of all time?",
    ["Arthropleura armata", "Jaekelopterus rhenaniae", "Pterygotus anglicus", "Pulmonoscorpius kirktonensis"],
    "Quel myriapode colossal du Carbonifère dépassait deux mètres de longueur, ce qui en fait le plus grand arthropode terrestre connu de tous les temps ?",
    ["Arthropleura armata", "Jaekelopterus rhenaniae", "Pterygotus anglicus", "Pulmonoscorpius kirktonensis"]
  ],

  // --- Cluster 5: The 'Big Five' Mass Extinctions & Boundary Markers (Q41-Q50) ---
  [
    "What climatic trigger caused the two distinct pulses of the End-Ordovician mass extinction roughly 444 million years ago?",
    ["Intense glaciation across Gondwana lowering sea levels, followed by rapid warming and anoxia", "A catastrophic asteroid collision leaving a worldwide crater field across equatorial shelves", "Massive flood basalt volcanism venting toxic halogens into the upper stratosphere", "A supernova gamma-ray burst stripping the ozone layer across the northern hemisphere"],
    "Quel déclencheur climatique a provoqué les deux impulsions d'extinction de la fin de l'Ordovicien il y a environ 444 millions d'années ?",
    ["Une glaciation intense sur le Gondwana abaissant le niveau marin, suivie d'un réchauffement et d'anoxie", "Une collision catastrophique d'astéroïdes géants laissant des cratères sur tous les plateaux équatoriaux", "Un volcanisme basaltique massif libérant des halogènes toxiques dans l'ensemble de la haute stratosphère", "Un sursaut gamma issu d'une supernova détruisant la couche protectrice d'ozone dans l'hémisphère nord"]
  ],
  [
    "Which marine reef-building ecosystem was devastated during the Late Devonian Kellwasser and Hangenberg extinction events?",
    ["Stromatoporoid-coral bioherms and tropical benthic communities", "Deep-sea hydrothermal vent tube-worm and chemosynthetic mollusc colonies", "Pelagic ammonoid nurseries in open ocean epipelagic zones", "Freshwater charophyte meadows in deltaic floodplains"],
    "Quel écosystème récifal marin a été dévasté lors des événements d'extinction de Kellwasser et de Hangenberg au Dévonien supérieur ?",
    ["Les biohermes à stromatopores et coraux ainsi que les communautés benthiques tropicales", "Les colonies de vers tubicoles et mollusques des évents hydrothermaux abyssaux profonds", "Les nurseries pélagiques d'ammonoïdes dans les zones épipélagiques de haute mer ouverte", "Les prairies de charophytes d'eau douce dans les plaines d'inondation alluviales humides"]
  ],
  [
    "Roughly what percentage of marine species vanished during the End-Permian extinction, appropriately nicknamed 'The Great Dying'?",
    ["About 80 to 90 percent of marine species", "About 30 to 40 percent of marine species", "About 50 to 55 percent of marine species", "Nearly 100 percent of all marine animals"],
    "Environ quel pourcentage d'espèces marines a disparu lors de l'extinction de la fin du Permien, surnommée à juste titre « la grande mort » ?",
    ["Environ 80 à 90 pour cent des espèces marines", "Environ 30 à 40 pour cent des espèces marines", "Environ 50 à 55 pour cent des espèces marines", "Près de 100 pour cent de tous les animaux marins"]
  ],
  [
    "What geological province witnessed catastrophic flood basalt volcanism that triggered greenhouse warming and ocean anoxia at the End-Permian boundary?",
    ["The Siberian Traps in modern Russia", "The Deccan Traps in modern India", "The Columbia River Basalts in the United States", "The Emeishan Traps in modern southwestern China"],
    "Quelle province géologique a connu un volcanisme basaltique de trapp colossal provoquant un réchauffement et une anoxie à la fin du Permien ?",
    ["Les trapps de Sibérie dans la Russie actuelle", "Les trapps du Deccan dans l'Inde actuelle", "Les basaltes du fleuve Columbia aux États-Unis", "Les trapps d'Emeishan dans le sud-ouest de la Chine"]
  ],
  [
    "Which ubiquitous Paleozoic marine arthropod lineage, having survived for nearly 300 million years, went completely extinct at the End-Permian boundary?",
    ["Trilobites", "Eurypterids", "Ammonites", "Graptolites"],
    "Quelle lignée d'arthropodes marins ubiquistes du Paléozoïque, ayant prospéré pendant près de 300 millions d'années, s'est définitivement éteinte à la fin du Permien ?",
    ["Les trilobites", "Les euryptérides", "Les ammonites", "Les graptolites"]
  ],
  [
    "What tectonic and volcanic province, associated with the initial breakup of Pangea, drove the End-Triassic extinction?",
    ["The Central Atlantic Magmatic Province", "The massive Karoo-Ferrar igneous continental eruptions", "The North Atlantic Igneous Province volcanic episode", "The Parana-Etendeka continental flood basalt province"],
    "Quelle province magmatique, associée à la dislocation initiale de la Pangée, a provoqué l'extinction de la fin du Trias ?",
    ["La province magmatique centre-atlantique", "Les éruptions ignées du Karoo-Ferrar", "La province ignée nord-atlantique", "La province volcanique du Paraná-Etendeka"]
  ],
  [
    "Which group of shelled cephalopods with complex suture lines went completely extinct alongside non-avian dinosaurs at the Cretaceous-Paleogene boundary?",
    ["Ammonites", "Nautiloids", "Belemnites", "Coleoids"],
    "Quel groupe de céphalopodes à coquille aux lignes de suture complexes s'est éteint aux côtés des dinosaures non aviens à la limite Crétacé-Paléogène ?",
    ["Les ammonites", "Les nautiloïdes", "Les bélemnites", "Les coléoïdes"]
  ],
  [
    "What chemical element, extremely rare in Earth's crust but abundant in chondritic asteroids, was found in high concentrations at the K-Pg boundary layer by Walter and Luis Alvarez?",
    ["Iridium", "Platinum", "Osmium", "Palladium"],
    "Quel élément chimique, rarissime dans la croûte terrestre mais abondant dans les astéroïdes chondritiques, a été découvert en forte concentration dans la couche K-Pg par Walter et Luis Alvarez ?",
    ["L'iridium", "Le platine", "L'osmium", "Le palladium"]
  ],
  [
    "What botanical marker observed in terrestrial sediment immediately above the K-Pg boundary layer indicates catastrophic forest destruction followed by opportunistic recolonization?",
    ["A dramatic spike in fossil fern spores", "A massive explosion of flowering angiosperm pollen", "A dominant layer of fossilized cycad cones", "A complete replacement by gymnosperm needle cuticles"],
    "Quel marqueur botanique observé dans les sédiments terrestres juste au-dessus de la limite K-Pg indique la destruction des forêts suivie d'une recolonisation opportuniste ?",
    ["Un pic spectaculaire de spores de fougères fossiles", "Une explosion massive de grains de pollen d'angiospermes à fleurs", "Une couche dominante de cônes de cycadales fossilisés", "Un remplacement total par des cuticules d'aiguilles de gymnospermes"]
  ],
  [
    "What is a Global Boundary Stratotype Section and Point (GSSP), marked symbolically by a golden spike in field geology?",
    ["An internationally recognized physical rock outcrop that defines the base of a geological stage", "A gold-plated marker placed at the geographic center of an ancient tectonic plate", "A monument commemorating the discovery site of a country's first national dinosaur skeleton", "A core drilling location where geothermal temperature reaches its theoretical maximum"],
    "Qu'est-ce qu'un point stratotypique mondial (PSM ou GSSP), matérialisé symboliquement par un clou d'or en géologie de terrain ?",
    ["Un affleurement rocheux physique de référence internationale définissant la base d'un étage géologique", "Un repère doré placé au centre géographique d'une ancienne plaque tectonique", "Un monument commémorant le lieu de découverte du premier dinosaure national d'un pays", "Un point de forage carotté où la température géothermique atteint son maximum théorique"]
  ],

  // --- Cluster 6: Biostratigraphy, Dating & Index Fossils (Q51-Q60) ---
  [
    "What key paleontological characteristic makes an index fossil useful for correlating the geological age of rock strata across different geographic regions?",
    ["A rapid evolutionary turnover rate combined with broad geographic distribution", "An ability to survive unchanged across hundreds of millions of years of earth history", "Exclusive restriction to a single localized mountain range or sedimentary basin", "A dense bone structure that resists all forms of tectonic crushing and metamorphism"],
    "Quelle caractéristique paléontologique essentielle rend un fossile stratigraphique utile pour corréler l'âge des strates géologiques entre différentes régions géographiques ?",
    ["Un taux de renouvellement évolutif rapide combiné à une large répartition géographique", "Une capacité à survivre sans altération pendant des centaines de millions d'années", "Une restriction exclusive à une seule chaîne de montagnes ou un seul bassin sédimentaire", "Une structure osseuse dense qui résiste à toutes les formes d'écrasement tectonique"]
  ],
  [
    "How did ammonoid septal suture lines evolve from the Devonian through the Jurassic and Cretaceous periods?",
    ["From simple smooth goniatitic folds to indented ceratitic lobes and complex fluted ammonitic patterns", "From intricate branching patterns back to completely smooth straight plates", "From thick calcified walls to thin flexible organic membranes", "From asymmetrical spiral ridges into perfectly circular radial rings"],
    "Comment les lignes de suture des cloisons d'ammonoïdes ont-elles évolué du Dévonien jusqu'au Jurassique et au Crétacé ?",
    ["De simples ondulations goniatitiques lisses à des lobes cératitiques dentelés puis des motifs ammonitiques ramifiés", "De motifs ramifiés complexes vers des cloisons droites et totalement lisses", "De parois épaisses calcifiées vers des membranes organiques minces et souples", "De crêtes spiralées asymétriques vers des anneaux radiaires parfaitement circulaires"]
  ],
  [
    "What microscopic tooth-like phosphatic fossils belonging to primitive jawless chordates are premier index fossils for the Paleozoic and Triassic?",
    ["Conodonts", "Scolecodonts", "Ostracods", "Acritarchs"],
    "Quels fossiles phosphatiques microscopiques en forme de dents, appartenant à des chordés agnathes primitifs, sont d'excellents fossiles stratigraphiques pour le Paléozoïque et le Trias ?",
    ["Les conodontes", "Les scolécodontes", "Les ostracodes", "Les acritarches"]
  ],
  [
    "How is the Conodont Alteration Index (CAI) utilized by economic geologists and paleontologists?",
    ["Color changes in organic matter within conodonts reveal the maximum temperature of the host rock", "Chemical decay of calcium reflects the precise atmospheric humidity when the animal died", "Microscopic scratch patterns quantify the salinity variations of ancient Paleozoic oceans", "Crystalline changes measure the intensity of prehistoric solar magnetic reversals"],
    "Comment l'indice d'altération des conodontes (CAI) est-il utilisé par les géologues pétroliers et les paléontologues ?",
    ["Les changements de couleur de la matière organique des conodontes révèlent la température maximale de la roche", "La dégradation chimique du calcium reflète l'humidité atmosphérique précise lors de la mort de l'animal", "Les micro-rayures quantifient les variations de salinité des anciens océans paléozoïques", "Les modifications cristallines mesurent l'intensité des inversions magnétiques solaires préhistoriques"]
  ],
  [
    "Which colonial marine hemichordates with saw-blade appearance on black shale slabs serve as primary index fossils for the Ordovician and Silurian?",
    ["Graptolites", "Tentaculitids", "Hyoliths", "Stromatoporoids"],
    "Quels hémichordés marins coloniaux en forme de lame de scie sur les plaques de schiste noir servent de fossiles stratigraphiques majeurs pour l'Ordovicien et le Silurien ?",
    ["Les graptolites", "Les tentaculitides", "Les hyolithes", "Les stromatopores"]
  ],
  [
    "Why are planktonic foraminifera among the most valuable microfossils for biostratigraphic dating and paleoclimate reconstruction of the Cenozoic Era?",
    ["Their calcitic shells are globally widespread, evolve quickly, and record ocean oxygen isotopes", "They produce thick silica carapaces that survive extreme volcanic melting events", "They lived exclusively in ancient freshwater lakes where sedimentary bedding was quiet", "They preserve intact ancient DNA sequences spanning over two hundred million years"],
    "Pourquoi les foraminifères planctoniques figurent-ils parmi les microfossiles les plus précieux pour la datation biostratigraphique et l'étude des paléoclimats du Cénozoïque ?",
    ["Leur test calcitique est planétaire, évolue vite et enregistre les isotopes de l'oxygène marin", "Ils produisent d'épaisses carapaces de silice qui survivent aux fusions volcaniques", "Ils vivaient exclusivement dans des lacs d'eau douce calmes à sédimentation régulière", "Ils préservent des séquences d'ADN ancien intactes sur plus de deux cents millions d'années"]
  ],
  [
    "Which English canal engineer formulated the Principle of Faunal Succession in the early nineteenth century and created the first nationwide geological map?",
    ["William Smith", "Roderick Murchison", "Adam Sedgwick", "James Hutton"],
    "Quel ingénieur de canaux anglais a formulé le principe de succession faunique au début du XIXe siècle et dressé la première carte géologique nationale ?",
    ["William Smith", "Roderick Murchison", "Adam Sedgwick", "James Hutton"]
  ],
  [
    "How do geochronologists obtain absolute numerical dates for fossil-bearing sedimentary strata that cannot be dated directly by radiometrics?",
    ["By dating interbedded volcanic ash layers such as bentonites using uranium-lead or argon-argon methods", "By measuring the thickness of mudstone layers and multiplying by an assumed annual sedimentation rate", "By calculating the exact weight of carbonized leaves recovered from the surrounding shale", "By measuring the remaining magnetic magnetism inside vertebrate tooth enamel directly"],
    "Comment les géochronologues obtiennent-ils des dates numériques absolues pour les strates sédimentaires fossilifères qui ne peuvent être datées directement par radiométrie ?",
    ["En datant les niveaux de cendres volcaniques intercalés comme les bentonites par uranium-plomb ou argon-argon", "En mesurant l'épaisseur des argilites et en la multipliant par un taux annuel théorique de dépôt", "En calculant le poids exact des feuilles carbonisées extraites des schistes encaissants", "En mesurant directement l'aimantation magnétique résiduelle dans l'émail des dents de vertébrés"]
  ],
  [
    "What is a biozone in biostratigraphy?",
    ["A fundamental interval of strata characterized by the presence of a distinctive fossil taxon or assemblage", "An ecological sanctuary where endangered prehistoric organisms survived mass extinction events", "A specialized laboratory cleanroom used exclusively for extracting microscopic pollen grains", "A geological layer rich in petroleum generated entirely from ancient marine photosynthetic dinoflagellates"],
    "Qu'est-ce qu'une biozone en biostratigraphie ?",
    ["Un intervalle fondamental de strates caractérisé par la présence d'un taxon ou d'un assemblage fossile distinctif", "Un sanctuaire écologique où des organismes marins et continentaux ont survécu aux extinctions de masse planétaires", "Une salle blanche spécialisée utilisée exclusivement pour l'extraction de grains de pollen fossilisés microscopiques", "Une couche géologique pétrolifère générée entièrement par d'anciens dinoflagellés photosynthétiques océaniques"]
  ],
  [
    "What is the Signor-Lipps effect in paleontology?",
    ["The sampling bias where rare species seem to vanish well before an abrupt mass extinction boundary", "The tendency for large predators to be fossilized more frequently than small herbivorous prey", "The overestimation of dinosaur species due to juvenile specimens being named as distinct taxa", "The artificial distortion of fossil skeletons caused by tectonic folding and shear stresses"],
    "Qu'est-ce que l'effet Signor-Lipps en paléontologie ?",
    ["Le biais d'échantillonnage où des espèces rares semblent disparaître bien avant une extinction brutale", "La tendance des grands prédateurs à être fossilisés plus souvent que les petits herbivores", "La surestimation des espèces de dinosaures due aux spécimens juvéniles nommés comme taxons distincts", "La déformation artificielle des squelettes fossiles provoquée par le plissement tectonique"]
  ],

  // --- Cluster 7: Paleontological Pioneers & Historical Debates (Q61-Q70) ---
  [
    "Which French naturalist and comparative anatomist established the reality of biological extinction in 1796 through his studies on fossil elephants and mastodons?",
    ["Georges Cuvier", "Jean-Baptiste Lamarck", "Étienne Geoffroy Saint-Hilaire", "Georges-Louis Leclerc, Comte de Buffon"],
    "Quel naturaliste et anatomiste comparateur français a établi la réalité de l'extinction biologique en 1796 grâce à ses études sur les éléphants fossiles et les mastodontes ?",
    ["Georges Cuvier", "Jean-Baptiste Lamarck", "Étienne Geoffroy Saint-Hilaire", "Georges-Louis Leclerc, comte de Buffon"]
  ],
  [
    "Which self-taught English fossil collector discovered the first recognized ichthyosaur skeleton and complete plesiosaurs along the Jurassic cliffs of Lyme Regis?",
    ["Mary Anning", "Mary Ann Mantell", "Etheldred Benett", "Dorothea Bate"],
    "Quelle collectionneuse de fossiles autodidacte anglaise a découvert le premier squelette reconnu d'ichtyosaure et des plésiosaures complets sur les falaises jurassiques de Lyme Regis ?",
    ["Mary Anning", "Mary Ann Mantell", "Etheldred Benett", "Dorothea Bate"]
  ],
  [
    "What nineteenth-century scientific conflict between Othniel Charles Marsh and Edward Drinker Cope drove the rapid discovery of dozens of dinosaur species in the American West?",
    ["The Bone Wars", "The Dinosaur Rush", "The Western Paleontology Feud", "The Great Fossil Race"],
    "Quel conflit scientifique du XIXe siècle entre Othniel Charles Marsh et Edward Drinker Cope a conduit à la découverte rapide de dizaines d'espèces de dinosaures dans l'Ouest américain ?",
    ["La guerre des os", "La ruée vers les dinosaures", "La querelle paléontologique de l'Ouest", "La grande course aux fossiles"]
  ],
  [
    "Which prominent American scientist and Secretary of the Smithsonian Institution discovered the Burgess Shale fossil quarry on Mount Field in 1909?",
    ["Charles Doolittle Walcott", "John Wesley Powell", "Ferdinand Vandeveer Hayden", "Joseph Leidy"],
    "Quel éminent scientifique américain et secrétaire de la Smithsonian Institution a découvert la carrière de fossiles du schiste de Burgess sur le mont Field en 1909 ?",
    ["Charles Doolittle Walcott", "John Wesley Powell", "Ferdinand Vandeveer Hayden", "Joseph Leidy"]
  ],
  [
    "What groundbreaking discovery did Roy Chapman Andrews and the American Museum of Natural History expeditions make at the Flaming Cliffs of the Gobi Desert in the 1920s?",
    ["The first confirmed dinosaur nests containing fossilized eggs", "The earliest known articulated bird skeletons of the Jurassic", "The earliest multicellular animal embryos preserved in phosphate", "The first intact amber deposits containing blood-sucking mosquitoes"],
    "Quelle découverte révolutionnaire Roy Chapman Andrews et les expéditions de l'American Museum of Natural History ont-ils faite aux Flaming Cliffs du désert de Gobi dans les années 1920 ?",
    ["Les premiers nids confirmés de dinosaures contenant des œufs fossilisés", "Les plus anciens squelettes d'oiseaux articulés connus du Jurassique", "Les premiers embryons animaux multicellulaires préservés dans le phosphate", "Les premiers gisements d'ambre intacts renfermant des moustiques gorgés de sang"]
  ],
  [
    "Which aristocratic Hungarian-born paleontologist formulated the theory of insular dwarfism to explain the miniature Cretaceous dinosaurs discovered on his Transylvanian estate?",
    ["Franz Nopcsa von Felső-Szilvás", "Lajos Lóczy the explorer of Central Asia", "Kálmán Lambrecht the paleo-ornithologist", "András Tasnádi Kubacska the stratigrapher"],
    "Quel paléontologue aristocrate d'origine hongroise a formulé la théorie du nanisme insulaire pour expliquer les dinosaures nains du Crétacé découverts sur son domaine en Transylvanie ?",
    ["Franz Nopcsa von Felső-Szilvás", "Lajos Lóczy l'explorateur d'Asie centrale", "Kálmán Lambrecht le paléo-ornithologue", "András Tasnádi Kubacska le stratigraphe"]
  ],
  [
    "Which English country physician and his wife Mary Ann discovered fossil teeth in Sussex that he described in 1825 under the name Iguanodon?",
    ["Gideon Mantell", "William Buckland", "Richard Owen", "James Parkinson"],
    "Quel médecin de campagne anglais et son épouse Mary Ann ont découvert dans le Sussex des dents fossiles qu'il a décrites en 1825 sous le nom d'Iguanodon ?",
    ["Gideon Mantell", "William Buckland", "Richard Owen", "James Parkinson"]
  ],
  [
    "Which British comparative anatomist coined the formal taxonomic name 'Dinosauria' in 1842 and oversaw the creation of the Crystal Palace dinosaur sculptures?",
    ["Richard Owen", "Thomas Henry Huxley", "William Buckland", "Roderick Murchison"],
    "Quel anatomiste comparateur britannique a forgé le nom taxonomique formel « Dinosauria » en 1842 et supervisé la création des sculptures de dinosaures du Crystal Palace ?",
    ["Richard Owen", "Thomas Henry Huxley", "William Buckland", "Roderick Murchison"]
  ],
  [
    "How did the geographic distribution of the fossil seed fern Glossopteris support Alfred Wegener's theory of continental drift?",
    ["Identical fossils were found across South America, Africa, India, Australia, and Antarctica", "Its heavy seeds could easily float across thousands of miles of open oceanic water without sinking", "It grew exclusively on volcanic island arcs that migrated across tectonic subduction zones", "Its fossilized leaves were restricted to cold polar glaciers in the northern hemisphere alone"],
    "Comment la répartition géographique de la fougère à graines fossile Glossopteris a-t-elle appuyé la théorie de la dérive des continents d'Alfred Wegener ?",
    ["Des fossiles identiques étaient présents en Amérique du Sud, Afrique, Inde, Australie et Antarctique", "Ses graines lourdes pouvaient flotter sur des milliers de kilomètres d'eaux océaniques sans couler au fond", "Elle poussait uniquement sur des arcs insulaires volcaniques migrant sur des zones de subduction actives", "Ses feuilles fossilisées étaient cantonnées aux seuls glaciers polaires rigoureux de l'hémisphère boréal"]
  ],
  [
    "Which Harvard paleontologist and evolutionary biologist wrote the influential 1989 book 'Wonderful Life', analyzing the Burgess Shale fauna and evolutionary contingency?",
    ["Stephen Jay Gould", "Ernst Mayr", "George Gaylord Simpson", "Theodosius Dobzhansky"],
    "Quel paléontologue et biologiste de l'évolution de Harvard a écrit le livre influent « La vie est belle » en 1989, analysant la faune du schiste de Burgess et la contingence évolutive ?",
    ["Stephen Jay Gould", "Ernst Mayr", "George Gaylord Simpson", "Theodosius Dobzhansky"]
  ],

  // --- Cluster 8: Dinosaur Paleobiology, Evolution & Birds (Q71-Q80) ---
  [
    "What anatomical feature did Harry Govier Seeley use in 1887 to divide all dinosaurs into the two primary orders Saurischia and Ornithischia?",
    ["The pelvic orientation, specifically the arrangement of the pubis relative to the ischium", "The number of digits on the manus and the presence of sharp retractable claws", "The presence or absence of hollow pneumatic chambers inside cervical vertebrae", "The structural morphology of the teeth and the development of a grinding palate"],
    "Quel trait anatomique Harry Govier Seeley a-t-il utilisé en 1887 pour séparer tous les dinosaures en deux grands ordres, les Saurischia et les Ornithischia ?",
    ["L'orientation du bassin, en particulier la disposition du pubis par rapport à l'ischium", "Le nombre de doigts sur la main et la présence de griffes rétractiles acérées", "La présence ou l'absence de cavités pneumatiques creuses dans les vertèbres cervicales", "La morphologie des dents et le développement d'un palais broyeur kératinisé"]
  ],
  [
    "From which primary dinosaurian group did modern birds anatomically evolve, presenting an ironic twist on historical dinosaur naming?",
    ["Saurischian theropods, commonly called lizard-hipped dinosaurs", "Ornithischian ornithopods, commonly called bird-hipped dinosaurs", "Plesiosaurs, the marine sauropterygian reptiles", "Pterosaurs, the flying archosaurs"],
    "De quel grand groupe de dinosaures les oiseaux modernes sont-ils issus sur le plan anatomique, illustrant une ironie historique de nomenclature ?",
    ["Des théropodes saurichiens, couramment appelés dinosaures à bassin de lézard", "Des ornithopodes ornithischiens, couramment appelés dinosaures à bassin d'oiseau", "Des plésiosaures, les reptiles marins sauroptérygiens", "Des ptérosaures, les archosaures volants"]
  ],
  [
    "Which Late Jurassic fossil from Germany demonstrated a classic mosaic of reptilian and avian traits, having teeth, a long bony tail, and asymmetric flight feathers?",
    ["Archaeopteryx lithographica", "Confuciusornis sanctus with paired tail plumes", "Hesperornis regalis the toothed diving seabird", "Ichthyornis dispar with keeled avian sternum"],
    "Quel fossile du Jurassique supérieur d'Allemagne présentait une mosaïque de caractères reptiliens et aviens, avec des dents, une longue queue osseuse et des rémiges asymétriques ?",
    ["Archaeopteryx lithographica", "Confuciusornis sanctus aux longues plumes caudales", "Hesperornis regalis l'oiseau plongeur à dents", "Ichthyornis dispar au bréchet caréné développé"]
  ],
  [
    "Discovered in 1996 in Liaoning, China, what was Sinosauropteryx prima famous for being the first non-avian dinosaur to possess?",
    ["Preserved filamentous protofeathers or stage-one integumentary structures", "A four-chambered calcified heart preserved inside its thoracic cavity", "Intact maternal egg clutches brooded directly under its feathered wings", "A complete keratinized beak replacing all ancestral premaxillary teeth"],
    "Découvert en 1996 dans le Liaoning en Chine, pour quel élément Sinosauropteryx prima est-il célèbre comme premier dinosaure non avien à en posséder ?",
    ["Des proto-plumes filamenteuses préservées ou structures tégumentaires de stade un", "Un cœur calcifié à quatre cavités préservé dans sa cage thoracique", "Des couvées de pontes maternelles couvees directement sous ses ailes", "Un bec kératinisé complet remplaçant toutes les dents prémaxillaires ancestrales"]
  ],
  [
    "How did skeletal pneumaticity help colossal sauropod dinosaurs grow to gigantic proportions without collapsing under their own weight?",
    ["Invasive air sacs lightened bones and powered an efficient unidirectional avian-like breathing system", "Internal air pockets acted as flotation bladders for swimming across open ocean currents", "Hollow bones stored liquid nitrogen that cooled their muscles during hot seasonal droughts", "Hollow skeletal chambers generated high-frequency sounds to communicate over vast distances"],
    "Comment la pneumatisation squelettique a-t-elle aidé les sauropodes géants à atteindre des tailles colossales sans s'effondrer sous leur propre poids ?",
    ["Des sacs aériens allégeaient le squelette et alimentaient une respiration unidirectionnelle efficace", "Des cavités d'air internes servaient de flotteurs pour nager à travers les courants marins", "Des os creux stockaient de l'azote liquide pour refroidir leurs muscles lors des sécheresses", "Des cavités osseuses creuses généraient des sons à haute fréquence pour communiquer au loin"]
  ],
  [
    "What dental adaptation allowed duck-billed hadrosaurs to process tough, fibrous vegetation more efficiently than most modern mammalian herbivores?",
    ["Continuously replenished dental batteries consisting of hundreds of interlocking teeth", "A single massive keratinous plate that sheared plant matter against the lower jaw", "Enamel-free teeth that wore down into sharp self-sharpening chisel points", "A row of serrated grasping fangs used exclusively to rip aquatic ferns from lake bottoms"],
    "Quelle adaptation dentaire a permis aux hadrosaures à bec de canard de broyer une végétation dure et fibreuse plus efficacement que la plupart des mammifères herbivores modernes ?",
    ["Des batteries dentaires renouvelées en continu formées de centaines de dents imbriquées", "Une unique plaque kératinique massive cisaillant les végétaux contre la mandibule", "Des dents dépourvues d'émail s'usant en pointes acérées auto-affûtantes", "Une rangée de crocs ravisseurs dentelés arrachant les fougères aquatiques au fond des lacs"]
  ],
  [
    "What was the primary physiological function of the hollow tubular cranial crest of the hadrosaur Parasaurolophus walkeri?",
    ["An acoustic resonance chamber that amplified low-frequency vocal calls for communication", "A snorkel tube used to inhale air while swimming completely submerged underwater", "A physical battering ram used during violent intraspecific head-butting contests", "A venom reservoir connected to specialized grooved canine teeth in the upper jaw"],
    "Quelle était la fonction physiologique principale de la crête crânienne tubulaire creuse de l'hadrosaure Parasaurolophus walkeri ?",
    ["Une chambre de résonance acoustique amplifiant des vocalisations à basse fréquence pour communiquer", "Un tuba respiratoire utilisé pour inhaler de l'air en nageant totalement sous l'eau", "Un bélier physique employé lors de combats intraspécifiques violents tête contre tête", "Un réservoir à venin relié à des dents caniniformes rainurées de la mâchoire supérieure"]
  ],
  [
    "What is now widely accepted by paleontologists as the primary function of the elaborate frills and horns of ceratopsian dinosaurs such as Triceratops?",
    ["Visual display, species recognition, and sexual courtship, alongside muscle attachment", "Exclusively physical armor designed to withstand heavy bites from adult tyrannosaurs", "Thermoregulatory solar panels designed to store heat during freezing winter nights", "Airfoil surfaces providing aerodynamic lift during high-speed running over open terrain"],
    "Quelle est aujourd'hui la fonction principale largement reconnue par les paléontologues pour la collerette et les cornes des cératopsiens comme Triceratops ?",
    ["La parade visuelle, la reconnaissance de l'espèce et la séduction, en plus de l'ancrage musculaire", "Une armure physique conçue pour résister aux redoutables morsures de grands tyrannosaures adultes prédateurs", "Des panneaux solaires thermorégulateurs captant la chaleur durant les nuits glaciales d'hiver continentales", "Des surfaces portantes fournissant une poussée aérodynamique stabilisatrice lors de la course rapide"]
  ],
  [
    "What microscopic cellular structures preserved in fossil feathers have allowed scientists to reconstruct the actual plumage colors of dinosaurs like Anchiornis?",
    ["Melanosomes containing melanin pigments", "Mitochondrial remnants containing cytochrome proteins", "Chloroplast bodies containing carotenoid pigments", "Ribosomal subunits preserved in amber inclusions"],
    "Quelles structures cellulaires microscopiques préservées dans les plumes fossiles ont permis aux scientifiques de reconstituer les couleurs du plumage de dinosaures comme Anchiornis ?",
    ["Les mélanosomes renfermant des pigments de mélanine", "Les résidus mitochondriaux contenant des protéines de cytochrome", "Les corps de chloroplastes contenant des pigments de caroténoïdes", "Les sous-unités ribosomiques préservées dans des inclusions d'ambre"]
  ],
  [
    "What startling aerodynamic feature characterizes the dromaeosaurid dinosaur Microraptor gui discovered in Liaoning, China?",
    ["Long, asymmetric flight feathers present on both its forelimbs and its hindlimbs", "A membranous skin patagium stretched between its elongated neck and its tail tip", "Feathered wings equipped with bat-like finger membranes attached to its ribcage", "Two pairs of membranous wings powered by vibrating thoracic indirect flight muscles"],
    "Quelle caractéristique aérodynamique surprenante caractérise le dinosaure dromaeosauridé Microraptor gui découvert dans le Liaoning en Chine ?",
    ["De longues plumes de vol asymétriques portées à la fois sur ses bras et sur ses jambes", "Un patagium cutané membraneux tendu entre son cou allongé et l'extrémité de sa queue", "Des ailes plumeuses munies de membranes digitales semblables à celles des chauves-souris", "Deux paires d'ailes membraneuses mues par des muscles thoraciques indirects oscillants"]
  ],

  // --- Cluster 9: Vertebrate Transitions & Fossil Breakthroughs (Q81-Q90) ---
  [
    "What anatomical diagnostic feature in the skull of the wolf-sized Eocene mammal Pakicetus proved its evolutionary affinity with modern cetaceans?",
    ["The thickened involucrum of the auditory bulla", "A fully formed blowhole on top of its skull", "Baleen plates hanging from its maxilla", "Complete loss of ancestral hindlimb pelvic bones"],
    "Quel trait diagnostique anatomique du crâne du mammifère éocène Pakicetus, de la taille d'un loup, a prouvé son affinité évolutive avec les cétacés modernes ?",
    ["L'involucrum épaissi de la bulle tympanique", "Un évent complètement formé au sommet de son crâne", "Des fanons suspendus à son os maxillaire", "La perte totale des os du bassin et des membres postérieurs"]
  ],
  [
    "What transitional amphibious habits are attributed to Ambulocetus natans, whose fossils were discovered in Eocene rocks of Pakistan?",
    ["It swam with undulating pelvic motion and could move clumsily on land, like an otter or sea lion", "It was fully marine and incapable of ever hauling its body onto dry land", "It lived exclusively in trees and glided between branches using skin membranes", "It was a fast cursorial grassland runner that hunted horses across semi-arid plains"],
    "Quel mode de vie amphibie transitionnel est attribué à Ambulocetus natans, dont les fossiles ont été découverts dans les roches éocènes du Pakistan ?",
    ["Il nageait par ondulations pelviennes et marchait lourdement à terre, comme une loutre ou une otarie", "Il était entièrement marin et incapable de hisser son corps sur la terre ferme", "Il vivait exclusivement dans les arbres et planait entre les branches grâce à un patagium", "Il était un coureur rapide de plaine qui chassait les petits chevaux primitifs"]
  ],
  [
    "What tiny, vestigial skeletal structures preserved in the serpentine Eocene whale Basilosaurus provide evidence of its land-mammal ancestry?",
    ["Complete but miniaturized hind limbs and feet unattached to the spinal column", "Ancestral gills preserved inside its thoracic ribcage alongside true lungs", "A pair of functional gripping hands equipped with opposable primate-like thumbs", "A reptilian gastralia system supporting its abdominal cavity"],
    "Quelles minuscules structures squelettiques vestigiales préservées chez la baleine serpentine éocène Basilosaurus prouvent son ascendance parmi les mammifères terrestres ?",
    ["Des membres postérieurs et pieds complets mais miniaturisés, détachés de la colonne", "Des branchies ancestrales préservées dans sa cage thoracique aux côtés de vrais poumons", "Une paire de mains préhensiles fonctionnelles munies de pouces opposables", "Un système de gastralia reptiliennes soutenant sa cavité abdominale"]
  ],
  [
    "During the evolution of mammals from cynodont ancestors, what happened to the reptilian articular and quadrate jaw bones?",
    ["They detached from the jaw to become the malleus and incus bones of the mammalian middle ear", "They fused together to form the massive single dentary bone of the lower jaw", "They degenerated completely and disappeared without leaving any anatomical trace", "They migrated into the larynx to support the vocal cords and thyroid cartilage"],
    "Lors de l'évolution des mammifères à partir d'ancêtres cynodontes, qu'est-il advenu des os articulaires et carrés de la mâchoire reptilienne ?",
    ["Ils se sont détachés de la mâchoire pour devenir le marteau et l'enclume de l'oreille moyenne", "Ils ont fusionné pour former l'unique os dentaire massif de la mandibule inférieure", "Ils ont totalement régressé et disparu sans laisser aucune trace anatomique", "Ils ont migré dans le larynx pour soutenir les cordes vocales et le cartilage thyroïde"]
  ],
  [
    "Which diminutive Early Jurassic mammaliaform exhibited both a transitional double jaw joint and modern diphyodont dentition with baby and adult teeth?",
    ["Morganucodon watsoni", "Thrinaxodon liorhinus", "Pelycosauria dimetrodon", "Gorgonops torvus"],
    "Quel mammaliaforme miniature du Jurassique inférieur présentait à la fois une double articulation de la mâchoire et une dentition diphyodonte à dents de lait et définitives ?",
    ["Morganucodon watsoni", "Thrinaxodon liorhinus", "Pelycosauria dimetrodon", "Gorgonops torvus"]
  ],
  [
    "What striking evolutionary phenomenon explains why Mesozoic ichthyosaurs and modern oceanic dolphins share nearly identical streamlined body contours and fins?",
    ["Convergent evolution in response to hydrodynamic demands of fast marine swimming", "Direct ancestral inheritance from a common swimming reptilian ancestor in the Permian", "Parallel genetic drift driven by identical viral horizontal gene transfers in the ocean", "Sexual selection driving both lineages toward identical aesthetic display contours"],
    "Quel phénomène évolutif frappant explique pourquoi les ichtyosaures du Mésozoïque et les dauphins océaniques modernes partagent une silhouette hydrodynamique quasi identique ?",
    ["Une convergence évolutive en réponse aux contraintes hydrodynamiques de la nage rapide en mer", "Un héritage direct transmis depuis un ancêtre reptilien nageur marin commun ayant vécu au Permien", "Une dérive génétique parallèle provoquée par des transferts horizontaux de gènes marins ancestraux", "Une sélection sexuelle poussant les deux lignées indépendantes vers des formes de parade identiques"]
  ],
  [
    "How was the membranous flight wing of Mesozoic pterosaurs supported along its leading edge?",
    ["By an enormously elongated fourth digit or ring finger", "By all five digits elongated equally like the ribs of an umbrella", "By the second and third digits fused into a solid avian carpometacarpus", "By an elongated wrist bone called the pteroid bone acting alone as the primary spar"],
    "Comment l'aile membraneuse de vol des ptérosaures du Mésozoïque était-elle soutenue le long de son bord d'attaque ?",
    ["Par un quatrième doigt extrêmement allongé, correspondant à l'annulaire", "Par les cinq doigts allongés uniformément comme les baleines d'un parapluie", "Par les deuxième et troisième doigts fusionnés en un carpométacarpe solide de type avien", "Par un os allongé du poignet appelé ptéroïde agissant seul comme longeron principal"]
  ],
  [
    "Why is the sail-backed predator Dimetrodon from the Early Permian classified as a synapsid rather than a true dinosaur?",
    ["It possessed a single temporal fenestra behind each eye orbit and is on the evolutionary stem to mammals", "It lacked lungs and possessed external fish-like gills on its neck", "Its sail was made of chitinous exoskeleton rather than living vascularized bone", "It possessed two temporal openings behind each eye like true diapsid reptiles"],
    "Pourquoi le prédateur à voile dorsale Dimetrodon du Permien inférieur est-il classé parmi les synapsides plutôt que parmi les vrais dinosaures ?",
    ["Il possédait une seule fosse temporale derrière chaque orbite et se situe sur la lignée des mammifères", "Il était dépourvu de poumons et possédait des branchies externes de poisson au cou", "Sa voile était formée d'un exosquelette de chitine et non d'os vivant vascularisé", "Il possédait deux fosses temporales derrière chaque orbite comme les vrais diapsides"]
  ],
  [
    "How did the saber-toothed cat Smilodon fatalis deploy its massive, elongated upper canines to dispatch large prey without fracturing them?",
    ["By using powerful head and neck depressor muscles to deliver a precision shearing bite to the throat", "By biting directly through thick pelvic bone to crush marrow like a modern spotted hyena", "By swinging its lower jaw like a hammer to chip away at the prey animal's ribs", "By stabbing downward from tall tree branches into the skulls of passing herbivores"],
    "Comment le félin à dents de sabre Smilodon fatalis utilisait-il ses canines supérieures massives et allongées pour achever ses proies sans les briser ?",
    ["En utilisant les puissants muscles du cou pour asséner une morsure cisaillante de précision à la gorge", "En mordant directement à travers les os épais du bassin pour broyer la moelle comme une hyène", "En agitant sa mâchoire inférieure comme un marteau pour briser les côtes de la proie", "En poignardant le crâne des herbivores depuis de hautes branches d'arbres en embuscade"]
  ],
  [
    "Why are teeth almost the only anatomical parts of the colossal Neogene lamniform shark Otodus megalodon commonly preserved in the fossil record?",
    ["Its skeleton was cartilaginous while its teeth were protected by durable fluoroapatite enameloid", "Its bones were entirely dissolved by powerful stomach acids immediately after death", "It lacked a vertebral column and relied entirely on a pressurized hydraulic fluid notochord", "Scavenging giant crabs crushed and consumed all skeletal elements except for the unpalatable teeth"],
    "Pourquoi les dents sont-elles presque les seules pièces anatomiques du requin géant Otodus megalodon préservées dans le registre fossile ?",
    ["Son squelette était cartilagineux alors que ses dents étaient protégées par un émail dur en fluoroapatite", "Ses os spongieux étaient dissous par ses sucs gastriques très acides aussitôt après la mort de l'animal", "Il était dépourvu de squelette osseux et reposait sur une notochorde hydraulique dense sous forte pression", "Des crabes géants nécrophages broyaient et dévoraient tous les tissus mous à l'exception des dents minérales"]
  ],

  // --- Cluster 10: Paleobotany, Invertebrates & Ancient Environments (Q91-Q100) ---
  [
    "What characteristic diamond-shaped pattern on the trunk bark identifies the Carboniferous fossil lycopsid tree Lepidodendron?",
    ["Diamond-shaped leaf scars arranged in tight spiral rows along the trunk", "Circular boring holes left by giant prehistoric wood-boring beetles", "Hexagonal calcified plates secreted to protect against wildfires", "Vertical parallel grooves containing resin-secreting secretory ducts"],
    "Quel motif caractéristique en forme de losange sur l'écorce du tronc permet d'identifier l'arbre lycophyte fossile Lepidodendron du Carbonifère ?",
    ["Des cicatrices foliaires en losange disposées en spirales serrées le long du tronc", "Des trous de perforation circulaires creusés par des coléoptères xylophages géants", "Des plaques hexagonales calcifiées sécrétées pour protéger le tronc contre les incendies", "Des rainures verticales parallèles renfermant des canaux sécréteurs de résine"]
  ],
  [
    "How does the trunk surface of the Carboniferous tree Sigillaria differ visually from that of Lepidodendron?",
    ["Its leaf cushions are arranged in distinct vertical parallel columns rather than spirals", "It completely lacked leaves and possessed a smooth glassy bark layer", "It was covered in large spherical fruit capsules resembling modern coconuts", "It was covered in sharp branching wooden spines up to thirty centimetres long"],
    "En quoi la surface du tronc de l'arbre carbonifère Sigillaria diffère-t-elle visuellement de celle de Lepidodendron ?",
    ["Ses coussinets foliaires sont disposés en colonnes verticales parallèles et non en spirales", "Il était totalement dépourvu de feuilles et présentait une écorce lisse et vitreuse", "Il était couvert de grosses capsules de fruits sphériques ressemblant à des noix de coco", "Il était garni d'épines de bois ramifiées acérées mesurant jusqu'à trente centimètres"]
  ],
  [
    "What name did paleobotanists assign to the fossilized underground rhizome and root systems of Carboniferous giant lycopsid trees?",
    ["Stigmaria", "Calamites", "Sphenophyllum", "Pecopteris"],
    "Quel nom les paléobotanistes ont-ils attribué aux systèmes souterrains fossilisés de rhizomes et de racines des arbres lycophytes géants du Carbonifère ?",
    ["Stigmaria", "Calamites", "Sphenophyllum", "Pecopteris"]
  ],
  [
    "What evolutionary enigma regarding the fossil record did Charles Darwin describe in 1879 as an 'abominable mystery'?",
    ["The sudden and rapid diversification of flowering plants in the Cretaceous", "The complete lack of any fossilized single-celled bacteria in Precambrian rocks", "The sudden extinction of mammoths at the end of the last Pleistocene glaciation", "The immense physical body mass attained by Jurassic sauropod dinosaurs"],
    "Quel casse-tête évolutif relatif au registre fossile Charles Darwin a-t-il qualifié d'« abominable mystère » en 1879 ?",
    ["L'apparition et la diversification soudaines des plantes à fleurs au Crétacé", "L'absence totale de bactéries unicellulaires fossilisées dans les roches précambriennes", "L'extinction subite des mammouths à la fin de la dernière glaciation du Pléistocène", "La masse corporelle démesurée atteinte par les dinosaures sauropodes du Jurassique"]
  ],
  [
    "Which Early Cretaceous fossil plant from China, featuring seeds in closed carpels but lacking true petals, is considered an early basal angiosperm?",
    ["Archaefructus liaoningensis", "Amborella trichopoda from New Caledonia", "Glossopteris browniana seed fern fronds", "Williamsonia gigas bennettitalean shrub"],
    "Quelle plante fossile du Crétacé inférieur de Chine, portant des graines dans des carpelles clos mais sans vrais pétales, est un angiosperme basal pionnier ?",
    ["Archaefructus liaoningensis", "Amborella trichopoda de Nouvelle-Calédonie", "Glossopteris browniana aux frondes caractéristiques", "Williamsonia gigas arbuste de bennettitales"]
  ],
  [
    "Which stalked echinoderms, known as sea lilies, left behind billions of disc-like calcitic stem columnals that form extensive Paleozoic limestones?",
    ["Crinoids", "Blastoids", "Ophiuroids", "Asteroids"],
    "Quels échinodermes pédonculés, connus sous le nom de lis de mer, ont laissé des milliards d'articles de tige calcitiques formant de vastes calcaires à entroques ?",
    ["Les crinoïdes", "Les blastoïdes", "Les ophiuroïdes", "Les astéroïdes"]
  ],
  [
    "What mineral composed the unique rigid lenses in the compound eyes of trilobites, enabling clear vision underwater without optical distortion?",
    ["Single crystals of optical-grade calcite", "Microcrystalline spheres of quartz silica", "Fossilized fluorite fluoride crystals", "Transparent layers of hardened aragonite"],
    "Quel minéral composait les lentilles rigides uniques des yeux composés des trilobites, permettant une vision nette sous l'eau sans distorsion optique ?",
    ["Des monocristaux de calcite de qualité optique", "Des sphères microcristallines de silice de quartz", "Des cristaux de fluorite fossilisée", "Des couches transparentes d'aragonite durcie"]
  ],
  [
    "What solid, bullet-shaped calcitic internal skeletal parts of extinct Mesozoic cephalopods are frequently preserved as fossils in marine shales?",
    ["Belemnite rostra or guards", "Ammonite aptychi plates", "Nautilus siphuncle rings", "Baculite phragmocones"],
    "Quelles pièces squelettiques internes calcitiques solides, en forme de balle de fusil, de céphalopodes éteints du Mésozoïque sont souvent préservées dans les schistes ?",
    ["Les rostres de bélemnites", "Les aptychus d'ammonites", "Les anneaux de siphons de nautiles", "Les phragmocônes de baculites"]
  ],
  [
    "How do paleontologists differentiate an authentic fossil burrow or trackway from an accidental sedimentary structure or inorganic concretion?",
    ["Trace fossils exhibit biological repetition, consistent orientation, and active sediment displacement", "Trace fossils always contain preserved tooth enamel and bone fragments inside the burrow lining", "Trace fossils are exclusively found inside igneous basalt flows and never in sedimentary shale", "Trace fossils are completely magnetic due to the presence of metallic iron secreted by ancient worms"],
    "Comment les paléontologues différencient-ils un terrier ou une piste fossile authentique d'une structure sédimentaire accidentelle ou d'une concrétion inorganique ?",
    ["Les ichnofossiles montrent une répétition biologique, une orientation constante et un remaniement actif", "Les ichnofossiles contiennent toujours de l'émail dentaire et des esquilles d'os dans leur paroi", "Les ichnofossiles se trouvent exclusivement dans des coulées de basalte et jamais dans les schistes", "Les ichnofossiles sont magnétiques en raison de fer métallique sécrété par d'anciens vers"]
  ],
  [
    "What ancient layered rock structures, dating back over 3.5 billion years, represent the oldest macroscopic evidence of life on Earth formed by photosynthetic microbial mats?",
    ["Stromatolites", "Oncolites", "Thrombolites", "Banded iron formations"],
    "Quelles structures rocheuses feuilletées anciennes, vieilles de plus de 3,5 milliards d'années, représentent la plus ancienne preuve macroscopique de vie formée par des tapis microbiens ?",
    ["Les stromatolites", "Les oncolithes", "Les thrombolithes", "Les formations ferrifères rubanées"]
  ]
];

if (Q.length !== 100) throw new Error(`Authored ${Q.length} questions, expected 100`);

const upper = /^\p{Lu}/u;
const seenEn = new Set();
const seenFr = new Set();
for (const [i, [en, eo, fr, fo]] of Q.entries()) {
  if (eo.length !== 4 || fo.length !== 4) throw new Error(`Q${i + 1}: expected 4 options in each language`);
  for (const opts of [eo, fo]) {
    if (new Set(opts.map((o) => o.trim().toLowerCase())).size !== 4) throw new Error(`Q${i + 1}: duplicate options ${JSON.stringify(opts)}`);
  }
  for (const opt of [...eo, ...fo]) {
    if (!upper.test(opt)) throw new Error(`Q${i + 1}: option not capitalized: "${opt}"`);
    if (/^\d/.test(opt)) throw new Error(`Q${i + 1}: option starts with a digit: "${opt}"`);
  }
  const enKey = en.trim().toLowerCase();
  const frKey = fr.trim().toLowerCase();
  if (seenEn.has(enKey)) throw new Error(`Q${i + 1}: duplicate EN inquiry`);
  if (seenFr.has(frKey)) throw new Error(`Q${i + 1}: duplicate FR inquiry`);
  seenEn.add(enKey);
  seenFr.add(frKey);
  if (/\[|\bQ\d+\b|^\d+[.)]/.test(en) || /\[|^\d+[.)]/.test(fr)) throw new Error(`Q${i + 1}: prefix/numbering found`);
  if (/[«»]/.test(en + eo.join(''))) throw new Error(`Q${i + 1}: French quotes in English text`);
  if (/"/.test(fr + fo.join(''))) throw new Error(`Q${i + 1}: straight quotes in French text`);
  const frText = fr + fo.join(' ');
  if (/«(?! )|(?<! )»/.test(frText)) throw new Error(`Q${i + 1}: guillemets need inner spaces`);
}

// Answer-length bias: share of questions where the correct option is strictly the longest.
const longestShare = (idx) => {
  const n = Q.filter((q) => {
    const opts = q[idx];
    const len = opts[0].length;
    return opts.slice(1).every((o) => o.length < len);
  }).length;
  return (n / Q.length) * 100;
};
const enPct = longestShare(1);
const frPct = longestShare(3);
console.log(`Correct option strictly longest: EN ${enPct.toFixed(0)}%, FR ${frPct.toFixed(0)}%`);
if (enPct > 35 || frPct > 35) throw new Error(`Answer-length bias exceeds 35% (EN: ${enPct}%, FR: ${frPct}%); rebalance distractors`);
if (enPct < 10 || frPct < 10) throw new Error(`Correct option almost never longest (EN: ${enPct}%, FR: ${frPct}%); vary lengths`);

const quiz = {
  name: 'Paleontology & Fossil Records',
  nameFr: 'Paléontologie et Registres Fossiles',
  slug: SLUG,
  category: 'science',
  tags: ['biology', 'paleontology', 'fossils', 'evolution'],
  popular: true,
  created_at: new Date().toISOString(),
  questions: Q.map(([inquiry, options]) => ({ inquiry, options, score: 0, total: 0 })),
  strings: {
    fr: Q.map(([, , inquiry, options]) => ({ inquiry, options }))
  }
};

validateQuiz(quiz);

fs.writeFileSync(SEED_PATH, JSON.stringify(quiz, null, 2), 'utf8');

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
manifest[SLUG] = { authentic: true, updatedAt: new Date().toISOString(), category: 'science' };
fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log(`Saved ${SEED_PATH}\nManifest updated for ${SLUG}`);

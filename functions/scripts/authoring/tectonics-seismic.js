const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'plate-tectonics-and-seismic-activity';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Continental Drift & Paleomagnetism
  ["Who proposed the scientific hypothesis of continental drift in 1912, positing the ancient supercontinent Pangaea?",
    ["Alfred Wegener", "Harry Hess, author of seafloor spreading theory", "Arthur Holmes", "Charles Lyell"],
    "Qui a formulé l'hypothèse scientifique de la dérive des continents en 1912 en proposant l'existence de la Pangée ?",
    ["Alfred Wegener", "Harry Hess, auteur de la théorie de l'expansion océanique", "Arthur Holmes", "Charles Lyell"]],

  ["Which fossil reptile found in matching Permian strata across eastern South America and southwestern Africa supported Wegener's drift theory?",
    ["Mesosaurus, a small freshwater aquatic reptile", "Tyrannosaurus, a large terrestrial apex carnivore", "Archaeopteryx, an early avian transition fossil", "Dimetrodon, a predatory carnivorous synapsid"],
    "Quel reptile fossile découvert dans les strates permiennes d'Amérique du Sud et d'Afrique a étayé la théorie de Wegener ?",
    ["Le mésosaure, un petit reptile d'eau douce", "Le tyrannosaure, un grand carnivore terrestre", "L'archéoptéryx, un fossile aviaire de transition", "Le dimétrodon, un prédateur synapside terrestre"]],

  ["Which distinctive fossil seed fern was found distributed across South America, Africa, Madagascar, India, Antarctica, and Australia?",
    ["Glossopteris, a broad-leaved temperate seed fern", "Lycopodium, a primitive clubmoss genus", "Equisetum, an ancient scouring rush species", "Ginkgo biloba, an unbranched deciduous gymnosperm"],
    "Quelle fougère à graines fossile caractéristique a été découverte en Amérique du Sud, Afrique, Inde, Antarctique et Australie ?",
    ["Glossopteris, une fougère à graines tempérée", "Lycopodium, un genre primitif de lycopodes", "Equisetum, une prêle arborescente ancienne", "Ginkgo biloba, un arbre gymnosperme caduc"]],

  ["What geological evidence on equatorial southern continents showed they were once clustered around the South Pole during the Late Paleozoic?",
    ["Glacial striations and tillite moraine deposits from Permo-Carboniferous ice sheets", "Ancient tropical coral reef atolls with fossilized tropical limestone reef platforms", "Extensive evaporite salt beds formed in hyperarid continental playas", "Volcanic cinder cones formed along active rift valleys"],
    "Quel indice géologique sur les continents austraux a prouvé leur regroupement au pôle Sud à la fin du Paléozoïque ?",
    ["Des stries glaciaires et dépôts de tillites datant de la glaciation permo-carbonifère", "D'anciens atolls coralliens tropicaux constitués de plates-formes carbonatées fossiles tropicales", "De vastes couches de sel évaporitique déposées en milieu désertique", "Des cônes volcaniques récents édifiés le long de rifts continentaux"]],

  ["Who formulated the landmark hypothesis of seafloor spreading in 1962, describing oceanic crust creation at mid-ocean ridges?",
    ["Harry Hess", "Inge Lehmann", "Beno Gutenberg", "Andrija Mohorovičić"],
    "Qui a formulé l'hypothèse majeure de l'expansion des fonds océaniques en 1962 aux dorsales médio-océaniques ?",
    ["Harry Hess", "Inge Lehmann", "Beno Gutenberg", "Andrija Mohorovičić"]],

  ["What discovery confirmed the Vine-Matthews-Morley hypothesis regarding the magnetic record preserved in the oceanic crust?",
    ["Symmetrical zebra-like stripes of normal and reversed magnetic polarity parallel to mid-ocean ridge axes", "Uniform magnetic inclination pointing strictly and immutably toward the geographic North Pole across all oceans", "A complete absence of remanent magnetization in newly solidified basaltic pillow lavas", "Random chaotic magnetic patches with no correlation to oceanic crust age"],
    "Quelle découverte a confirmé l'hypothèse de Vine-Matthews-Morley sur l'enregistrement magnétique des fonds océaniques ?",
    ["Des bandes magnétiques zébrées symétriques d'inversion de polarité de part et d'autre des dorsales", "Une inclinaison magnétique uniforme pointant immuablement vers le pôle Nord géographique dans l'ensemble des océans", "Une absence complète d'aimantation rémanente dans les laves basaltiques en coussins", "Des anomalies magnétiques chaotiques sans corrélation avec l'âge de la croûte"]],

  ["How does the radiometric age of oceanic crust vary with distance from a mid-ocean spreading ridge axis?",
    ["Oceanic crust becomes progressively older with increasing distance from the spreading ridge crest", "Oceanic crust becomes younger as distance from the ridge axis increases toward subduction trenches", "The age of the oceanic crust remains identical across entire ocean basins regardless of distance", "The oldest crust is situated directly along the spreading ridge axis while trenches contain newborn basalt"],
    "Comment l'âge radiométrique de la croûte océanique varie-t-il avec la distance par rapport à l'axe d'une dorsale ?",
    ["La croûte océanique devient de plus en plus âgée à mesure que l'on s'éloigne de la crête de la dorsale", "La croûte océanique rajeunit à mesure que l'on s'éloigne de la dorsale vers les fosses océaniques", "L'âge de la croûte océanique est strictement uniforme sur l'ensemble des bassins océaniques", "La croûte la plus ancienne se trouve sur l'axe de la dorsale et la plus jeune dans les fosses"]],

  ["Why is the oldest surviving in situ oceanic crust in modern ocean basins less than approximately 200 million years old (Jurassic)?",
    ["Older oceanic lithosphere becomes dense enough through cooling to be completely subducted and recycled into the mantle", "Seafloor basalt undergoes spontaneous regional radioactive transmutation into light continental granitic gneiss rock masses", "Ancient oceans evaporate completely and deposit oceanic crust as continental evaporite salts", "Oceanic crust melts continuously from bottom to top due to core geothermal conduction"],
    "Pourquoi la plus ancienne croûte océanique préservée dans les bassins actuels a-t-elle moins d'environ 200 millions d'années ?",
    ["La lithosphère océanique vieillie devient trop dense et se recycle entièrement dans le manteau par subduction", "Le basalte océanique subit une transmutation radioactive spontanée continue en gneiss granitique continental léger", "Les anciens océans se sont évaporés en déposant la croûte sous forme de sels continentaux", "La croûte océanique fond en continu de bas en haut par conduction thermique du noyau"]],

  ["What supercontinent, named by Eduard Suess, comprised South America, Africa, Antarctica, Australia, Madagascar, and the Indian subcontinent?",
    ["Gondwana", "Laurasia", "Rodinia", "Columbia"],
    "Quel supercontinent, nommé par Eduard Suess, regroupait l'Amérique du Sud, l'Afrique, l'Antarctique, l'Australie, Madagascar et l'Inde ?",
    ["Le Gondwana", "La Laurasie", "La Rodinia", "La Columbia"]],

  ["What northern supercontinental landmass split from Pangaea to form North America, Greenland, Europe, and Asia?",
    ["Laurasia", "Gondwana", "Vaalbara", "Kenorland"],
    "Quelle masse continentale septentrionale issue de la fracturation de la Pangée a formé l'Amérique du Nord, le Groenland et l'Eurasie ?",
    ["La Laurasie", "Le Gondwana", "Le Vaalbara", "Le Kenorland"]],

  // 11-20: Plate Boundaries: Divergent, Convergent & Transform
  ["What tectonic process occurs at divergent plate boundaries such as the Mid-Atlantic Ridge?",
    ["Plates pull apart, allowing upwelling asthenosphere to undergo decompression melting and form new oceanic crust", "Dense oceanic lithospheric slabs sink beneath buoyant continental margins to create extensive deep oceanic trenches", "Two buoyant continental plates collide head-on to build high orogenic mountain ranges", "Plates grind past each other horizontally without generating or consuming lithospheric crust"],
    "Quel processus tectonique se produit aux frontières de plaques divergentes comme la dorsale médio-atlantique ?",
    ["Les plaques s'écartent, provoquant la décompression du manteau ascendant et la création de croûte océanique", "Des plaques océaniques denses plongent sous les bordures continentales légères pour former de profondes fosses océaniques", "Deux plaques continentales entrent en collision frontale pour édifier des chaînes de montagnes", "Les plaques glissent horizontalement l'une contre l'autre sans créer ni détruire de croûte"]],

  ["Which classic geographic region exhibits active continental rifting where a continental landmass is currently breaking apart into three tectonic plates?",
    ["The Afar Triple Junction in the East African Rift system", "The San Andreas strike-slip fault system in California", "The Marianas oceanic trench system in the western Pacific", "The Himalayan collision zone between India and Eurasia"],
    "Quelle région illustre un rifting continental actif où un continent se fracture actuellement en trois plaques tectoniques ?",
    ["Le point triple de l'Afar dans le système de rift est-africain", "La faille décrochante de San Andreas en Californie", "La fosse océanique des Mariannes dans le Pacifique ouest", "La zone de collision himalayenne entre l'Inde et l'Eurasie"]],

  ["What volcanic feature, erupting black mineral-rich chimneys of iron, copper, and zinc sulfides, forms along active mid-ocean spreading ridges?",
    ["Hydrothermal black smokers", "Shield calderas with basalt fountains", "Kimberlite diamond pipes", "Carbonatite ash tuff volcanoes"],
    "Quelle structure volcanique, crachant des panaches de sulfures de fer, cuivre et zinc, se forme le long des dorsales océaniques ?",
    ["Les fumeurs noirs hydrothermaux", "Les caldeiras de bouclier à laves basaltiques", "Les cheminées diamantifères de kimberlite", "Les volcans carbonatitiques de cendres"],],

  ["What geological structure is created where an oceanic plate subducts beneath a buoyant continental plate, as observed along the Andes?",
    ["A continental volcanic arc and an offshore deep-sea trench", "A median rift valley bordered by normal detachment fault blocks", "A passive continental margin with broad continental shelves", "A pull-apart basin bounded by en-echelon strike-slip fractures"],
    "Quelle structure géologique se forme lorsqu'une plaque océanique subduit sous une plaque continentale, comme dans les Andes ?",
    ["Un arc volcanique continental associé à une fosse océanique profonde", "Une vallée de rift bordée de failles normales de détachement", "Une marge continentale passive dotée de larges plateaux continentaux", "Un bassin d'effondrement en pull-apart bordé de failles en échelon"]],

  ["What curved tectonic feature forms when two oceanic plates converge and one subducts beneath the other, as seen in the Aleutians and Marianas?",
    ["A volcanic island arc bordered by a deep oceanic subduction trench", "A broad continental craton bounded by elevated passive rift flanks", "A transform fracture zone marked by serpentine diapirism", "A basaltic flood plateau formed by continental flood basalts"],
    "Quel relief se forme lors de la convergence de deux plaques océaniques, comme dans les îles Aléoutiennes et les Mariannes ?",
    ["Un arc insulaire volcanique bordé d'une fosse océanique de subduction", "Un vaste craton continental bordé d'épaulements de rift surélevés", "Une zone de fracture transformante marquée par du diapirisme", "Un trapp basaltique formé par des épanchements magmatiques continentaux"]],

  ["What ocean trench contains the Challenger Deep, the deepest surveyed point in Earth's oceans at approximately 11,000 meters below sea level?",
    ["The Mariana Trench", "The Puerto Rico Trench", "The Java Trench", "The Kuril-Kamchatka Trench"],
    "Quelle fosse océanique abrite la fosse Challenger, le point le plus profond des océans terrestres à près de 11 000 mètres ?",
    ["La fosse des Mariannes", "La fosse de Porto Rico", "La fosse de Java", "La fosse des Kouriles et du Kamtchatka"]],

  ["What orogenic mountain range was formed by the ongoing continental collision between the Indian plate and the Eurasian plate?",
    ["The Himalayas and the Tibetan Plateau", "The Andes and the Altiplano basin", "The Rocky Mountains and Colorado Plateau", "The Ural Mountains and Siberian craton"],
    "Quelle chaîne orogénique est née de la collision continentale continue entre la plaque indienne et la plaque eurasienne ?",
    ["L'Himalaya et le plateau tibétain", "Les Andes et le bassin de l'Altiplano", "Les montagnes Rocheuses et le plateau du Colorado", "Les montagnes de l'Oural et le craton sibérien"]],

  ["What geological fragment consists of sliced oceanic crust and upper mantle obducted onto continental margins during collisional orogeny?",
    ["An ophiolite suite", "A batholith complex", "A turbidite sequence", "A kimberlite diatreme"],
    "Quel complexe géologique correspond à un fragment de croûte océanique et de manteau obducté sur une marge continentale lors d'une orogenèse ?",
    ["Une suite ophiolitique", "Un complexe batholitique", "Une séquence turbiditique", "Un diatrème de kimberlite"]],

  ["What famous transform fault system in California accommodates dextral (right-lateral) strike-slip motion between the Pacific and North American plates?",
    ["The San Andreas Fault", "The New Madrid Seismic Zone", "The Wasatch Fault Zone", "The Denali Fault System"],
    "Quelle célèbre faille transformante de Californie accommode le coulissage dextre entre la plaque Pacifique et la plaque nord-américaine ?",
    ["La faille de San Andreas", "La zone sismique de New Madrid", "La zone de faille de Wasatch", "Le système de faille de Denali"]],

  ["What horizontal motion characterizes a dextral strike-slip fault from the perspective of an observer standing on one side looking across the fault trace?",
    ["The opposite block moves to the right", "The opposite block moves to the left", "The opposite block drops downward vertically", "The opposite block thrusts upward vertically"],
    "Quel mouvement horizontal définit une faille décrochante dextre pour un observateur regardant le bloc d'en face ?",
    ["Le bloc opposé se déplace vers la droite", "Le bloc opposé se déplace vers la gauche", "Le bloc opposé s'affaisse verticalement vers le bas", "Le bloc opposé est chevauché verticalement vers le haut"]],

  // 21-30: Driving Forces & Mantle Convection
  ["Which physical mechanism provides the single dominant driving force for tectonic plate motion according to geodynamical modeling?",
    ["Slab pull, caused by the gravitational sinking of cold, dense, eclogitized subducting lithosphere into the asthenosphere", "Ridge push, caused by high magma pressure hydraulically wedging oceanic plates apart along volcanic spreading ridge crests", "Tidal friction, caused by lunar and solar gravitational attraction pulling westward on the crust", "Core-mantle shear drag, caused by rapid centrifugal rotation of the liquid iron outer core"],
    "Quel mécanisme physique constitue le moteur dominant du déplacement des plaques tectoniques selon les modèles géodynamiques ?",
    ["La traction du panneau plongeant (slab pull), due au plongement gravitaire de la lithosphère dense", "La poussée à la ride, due à la pression magmatique hydraulique écartant activement les plaques aux dorsales océaniques", "La friction des marées, causée par l'attraction lunaire entraînant la croûte vers l'ouest", "L'entraînement par le noyau, causé par la rotation rapide du fer liquide externe"]],

  ["What secondary driving force arises from the gravitational sliding of elevated, buoyant lithosphere away from mid-ocean ridge crests?",
    ["Ridge push", "Basal suction", "Trench roll-back", "Coriolis torque"],
    "Quelle force motrice secondaire résulte du glissement gravitaire de la lithosphère surélevée le long des flancs des dorsales ?",
    ["La poussée à la ride (ridge push)", "L'aspiration basale du manteau", "Le recul de la fosse (roll-back)", "Le couple inertiel de Coriolis"]],

  ["What metamorphic phase transition increases the density of subducting basaltic crust, enhancing the slab pull gravitational force?",
    ["The transition from hydrous blueschist facies into anhydrous, ultra-dense eclogite facies containing pyrope and omphacite", "The pervasive hydrothermal transformation of peridotite into low-density serpentine and talc within hydrated fault zones", "The thermal melting of continental felsic granite into volatile-rich rhyolitic magma pockets", "The recrystallization of limestone into high-temperature marble and wollastonite skarns"],
    "Quelle transition métamorphique accroît la densité de la croûte subduite et renforce la traction du panneau plongeant (slab pull) ?",
    ["La transition du faciès des schistes bleus vers l'éclogite très dense à pyrope et omphacite", "La transformation hydrothermale complète de la péridotite en serpentine et talc de basse densité dans les zones faillées", "La fusion thermique du granite continental en magmas rhyolitiques volatils", "La recristallisation du calcaire en marbre et skarns à wollastonite"]],

  ["What thermal structure, proposed by John Tuzo Wilson in 1963, brings hot buoyant mantle material from the core-mantle boundary to create intraplate volcanoes?",
    ["A mantle plume (hotspot)", "A Benioff subduction zone", "An accretionary prism wedge", "A mid-ocean fracture zone"],
    "Quelle structure thermique, proposée par John Tuzo Wilson en 1963, achemine de la matière chaude depuis la base du manteau pour former des volcans intraplaques ?",
    ["Un panache mantellique (point chaud)", "Une zone de subduction de Benioff", "Un prisme d'accrétion sédimentaire", "Une zone de fracture océanique"]],

  ["Which famous volcanic island chain displays a linear age progression that recorded the northwestward motion of the Pacific plate over a stationary mantle hotspot?",
    ["The Hawaiian-Emperor seamount chain", "The Mid-Atlantic Ridge volcanic archipelago", "The Lesser Antilles volcanic island arc", "The Sunda-Banda convergent trench arc"],
    "Quelle chaîne volcanique illustre une progression chronologique linéaire témoignant du mouvement de la plaque Pacifique sur un point chaud ?",
    ["La chaîne sous-marine Hawaï-Empereur", "L'archipel volcanique de la dorsale atlantique", "L'arc volcanique des Petites Antilles", "L'arc convergent des îles de la Sonde et Banda"]],

  ["What abrupt change in the geometry of the Hawaiian-Emperor seamount chain occurred approximately 47 to 50 million years ago?",
    ["A sharp 60-degree bend in the volcanic chain reflecting a major shift in Pacific plate motion direction", "A complete temporary cessation of hotspot plume volcanism that lasted for more than ten million consecutive years", "A reversal in volcanic age progression from oldest in the northwest to youngest in the south", "A sudden bifurcation of the volcanic plume into two parallel divergent volcanic lines"],
    "Quel changement marquant dans la géométrie de la chaîne Hawaï-Empereur s'est produit il y a environ 47 à 50 millions d'années ?",
    ["Un coude marqué à 60 degrés témoignant d'un changement de direction de la plaque Pacifique", "Un arrêt temporaire total du volcanisme de point chaud pendant plus de dix millions d'années consécutives", "Une inversion de la progression des âges qui s'est mise à rajeunir vers le nord-ouest", "Une séparation nette du panache volcanique en deux lignes divergentes parallèles"]],

  ["What seismological structures at the core-mantle boundary (the D'' layer) are interpreted as roots of major mantle upwelling plumes?",
    ["Large Low Shear Velocity Provinces (LLSVPs, such as the African and Pacific superplumes)", "Ultra-thin relic oceanic crustal lenses subducted and accumulated during the Archean and Hadean Eons", "Solid diamond crystalline layers produced by extreme core pressure", "Liquid iron convection vortex tubes escaping from the outer core"],
    "Quelles structures sismiques à la base du manteau (couche D'') sont interprétées comme les racines des panaches mantelliques majeurs ?",
    ["Les grandes provinces de faible vitesse des ondes de cisaillement (LLSVPs sous l'Afrique et le Pacifique)", "Des lentilles reliques ultra-fines de croûte océanique subduites et empilées au cours de l'Archéen et de l'Hadéen", "Des strates de diamant cristallin pur formées sous les pressions extrêmes", "Des tourbillons de fer liquide s'échappant de la surface du noyau externe"]],

  ["What boundary marks the seismic and mechanical transition between the rigid lithosphere and the partially ductile, convecting asthenosphere?",
    ["The Lithosphere-Asthenosphere Boundary (LAB)", "The Mohorovičić crust-mantle seismic discontinuity", "The Gutenberg core-mantle interface", "The Conrad intracrustal boundary"],
    "Quelle limite marque la transition mécanique entre la lithosphère rigide et l'asthénosphère ductile et déformable ?",
    ["La limite lithosphère-asthénosphère (LAB)", "La discontinuité sismique croûte-manteau de Mohorovičić", "L'interface noyau-manteau de Gutenberg", "La limite intracrustale de Conrad"]],

  ["What cyclical supercontinent process, recurring approximately every 300 to 500 million years, describes the assembly and breakup of global supercontinents?",
    ["The Wilson cycle", "The Milankovitch cycle", "The Coriolis cycle", "The Chapman cycle"],
    "Quel cycle géodynamique d'environ 300 à 500 millions d'années décrit l'assemblage et la dislocation récurrente des supercontinents ?",
    ["Le cycle de Wilson", "Le cycle de Milankovitch", "Le cycle de Coriolis", "Le cycle de Chapman"]],

  ["Which ancient supercontinent preceded Pangaea and broke apart roughly 750 million years ago during the Neoproterozoic Era?",
    ["Rodinia", "Pangaea Ultima", "Ur", "Pangea Proxima"],
    "Quel supercontinent ancien a précédé la Pangée et s'est disloqué il y a environ 750 millions d'années au Néoprotérozoïque ?",
    ["La Rodinia", "La Pangée ultime", "L'Ur", "La Pangée prochaine"]],

  // 31-40: Seismology & Earthquake Mechanics
  ["Which theory, formulated by Harry Fielding Reid following the 1906 San Francisco earthquake, explains earthquake occurrence along faults?",
    ["The elastic rebound theory, where slowly accumulated tectonic strain is abruptly released during frictional slip", "The magma chamber deflation theory, where emptied volcanic chambers trigger widespread brittle crustal rock collapse", "The gravitational tidal resonance theory, where planetary alignments trigger crustal faults", "The thermal mantle delamination theory, where crustal roots melt and trigger shockwaves"],
    "Quelle théorie formulée par Harry Fielding Reid après le séisme de 1906 à San Francisco explique le déclenchement des séismes ?",
    ["La théorie du rebond élastique, où la déformation accumulée est relâchée brutalement par glissement", "La théorie de la vidange magmatique, où des chambres magmatiques vidées provoquent des effondrements cassants de failles", "La théorie des résonances de marée, où les marées planétaires brisent la croûte", "La théorie de la délamination mantellique, où la fusion de racines crustales crée des chocs"]],

  ["What frictional mechanism governs the repetitive cycle of seismic quiescence and sudden slip along active fault planes?",
    ["Stick-slip behavior, governed by velocity-weakening rate-and-state friction", "Continuous ductile creep, where friction remains strictly zero throughout the seismic cycle", "Hydrostatic viscous lubrication, where pressurized steam eliminates shear stress permanently", "Granular dilatancy liquefaction, causing fault blocks to roll past each other like ball bearings"],
    "Quel mécanisme de frottement régit l'alternance de phases de blocage et de glissements brutaux le long des failles actives ?",
    ["Le comportement de stick-slip (armement-rupture) régi par le frottement dépendant de la vitesse", "Le fluage ductile continu, où le frottement demeure strictement nul tout au long du cycle", "La lubrification visqueuse hydrostatique, où de la vapeur élimine les contraintes de cisaillement", "La dilatance granulaire liquéfiée, faisant rouler les blocs comme des roulements à billes"]],

  ["What type of geological fault is formed under horizontal extensional tectonic stress, where the hanging wall moves downward relative to the footwall?",
    ["A normal fault", "A thrust fault", "A reverse fault", "A left-lateral strike-slip fault"],
    "Quel type de faille géologique se forme sous l'effet de contraintes tectoniques d'extension, le toit s'abaissant par rapport au mur ?",
    ["Une faille normale", "Une faille de chevauchement", "Une faille inverse", "Une faille décrochante sénestre"]],

  ["What type of geological fault is formed under horizontal compressional tectonic stress, where the hanging wall is pushed upward over the footwall?",
    ["A reverse or thrust fault", "A normal extensional fault", "A dextral strike-slip fault", "A transform detachment fault"],
    "Quel type de faille géologique se forme sous l'effet de contraintes tectoniques de compression, le toit montant sur le mur ?",
    ["Une faille inverse ou de chevauchement", "Une faille normale d'extension", "Une faille décrochante dextre", "Une faille de détachement transformante"]],

  ["What tectonic fault interface produces the largest earthquakes on Earth (megathrust earthquakes), such as the 1960 Chile and 2004 Sumatra events?",
    ["The shallow subduction zone megathrust boundary between a subducting oceanic slab and the overriding plate", "The mid-ocean ridge axial transform fracture zone separating and offsetting adjacent seafloor spreading ridge segments", "The continental intraplate rift boundary characterized by high heat flow and normal fault scarps", "The localized strike-slip restraining bend along an intracontinental shear zone"],
    "Quelle interface tectonique produit les séismes les plus puissants de la Terre (mégaséismes comme ceux de 1960 au Chili et 2004 à Sumatra) ?",
    ["Le plan de chevauchement majeur de subduction (mégathrust) entre la plaque plongeante et la plaque chevauchante", "La faille transformante axiale reliant et décalant deux segments distincts d'une dorsale médio-océanique sous-marine", "Le rift intra-continental d'effondrement caractérisé par un flux thermique élevé", "Le relais compressif localisé le long d'une faille décrochante continentale"]],

  ["What term designates the subsurface point where seismic rupture initiates on a fault plane?",
    ["The hypocenter or seismic focus", "The epicenter directly on the surface", "The seismic moment centroid", "The rupture wavefront asperities"],
    "Quel terme désigne le point précis en profondeur où s'amorce la rupture sismique sur le plan de faille ?",
    ["L'hypocentre ou foyer sismique", "L'épicentre situé à la surface", "Le centroïde du moment sismique", "L'aspérité de front de rupture"]],

  ["What term designates the geographical location on Earth's surface situated directly vertically above the subterranean hypocenter?",
    ["The epicenter", "The hypocenter", "The fault trace", "The nodal plane"],
    "Quel terme désigne le point à la surface de la Terre situé exactement à la verticale du foyer sismique souterrain ?",
    ["L'épicentre", "L'hypocentre", "La trace de faille", "Le plan nodal"]],

  ["What empirical law in seismology describes the power-law decay in the frequency of aftershocks over time following a mainshock?",
    ["Omori's law (or modified Omori's law)", "The Gutenberg-Richter relation", "Båth's law of maximum aftershock magnitude", "Hooke's law of elasticity"],
    "Quelle loi empirique de la sismologie décrit la diminution progressive de la fréquence des répliques dans le temps après un séisme ?",
    ["La loi d'Omori (ou loi d'Omori modifiée)", "La relation de Gutenberg-Richter", "La loi de Båth sur la magnitude maximale", "La loi d'élasticité linéaire de Hooke"]],

  ["What relationship expresses the universal power-law distribution of earthquake frequencies as a function of magnitude (log10 N = a - b * M)?",
    ["The Gutenberg-Richter law", "The Mohorovičić equation", "The Wadati-Benioff relation", "The Jeffreys-Bullen travel-time table"],
    "Quelle relation exprime la distribution universelle de la fréquence des séismes en fonction de leur magnitude (log10 N = a - b * M) ?",
    ["La loi de Gutenberg-Richter", "L'équation de Mohorovičić", "La relation de Wadati-Benioff", "Les tables de Jeffreys-Bullen"]],

  ["What value does the seismic b-value in the Gutenberg-Richter relation typically take in tectonic regions around the world?",
    ["Approximately 1.0, meaning a tenfold increase in earthquake frequency for every decrease of one magnitude unit", "Approximately 0.1, meaning that earthquake occurrence frequency is virtually independent of individual seismic event size", "Approximately 3.0, meaning small earthquakes rarely occur in active fault systems", "Approximately 0.0, indicating identical numbers of small and large ruptures"],
    "Quelle valeur le coefficient sismique b de la relation de Gutenberg-Richter prend-il typiquement dans les régions tectoniques ?",
    ["Environ 1,0, signifiant dix fois plus de séismes pour chaque baisse d'une unité de magnitude", "Environ 0,1, signifiant que la fréquence des séismes est virtuellement indépendante de leur magnitude respective", "Environ 3,0, signifiant que les petits séismes sont rarissimes sur les failles actives", "Environ 0,0, traduisant un nombre strictement identique de petits et gros séismes"]],

  // 41-50: Seismic Waves & Earth's Interior Discontinuities
  ["Which seismic body wave travels the fastest through Earth's interior and is the first to arrive at a seismometer station?",
    ["The P-wave (primary, compressional, or longitudinal wave)", "The S-wave (secondary, shear, or transverse wave)", "The Rayleigh surface wave with retrograde elliptical ground roll", "The Love surface wave with horizontal transverse ground shear"],
    "Quelle onde sismique de volume se propage le plus rapidement dans le globe et arrive la première aux sismomètres ?",
    ["L'onde P (onde primaire, compressive ou longitudinale)", "L'onde S (onde secondaire, de cisaillement ou transversale)", "L'onde de surface de Rayleigh au mouvement elliptique rétrograde", "L'onde de surface de Love au cisaillement horizontal transverse"]],

  ["Why can seismic S-waves (shear waves) propagate through solids but cannot travel through liquids or gases?",
    ["Liquids and gases have zero shear modulus (rigidity), meaning they cannot support transverse shear stress", "Liquids and gases completely dissipate and absorb acoustic shear energy through rapid molecular thermal conduction", "Shear wave wavelengths exceed the intermolecular spacing of liquid fluid states", "Fluid viscosity dampens compressional strain within fractions of a microsecond"],
    "Pourquoi les ondes S (ondes de cisaillement) se propagent-elles dans les solides mais ne peuvent traverser les liquides ni les gaz ?",
    ["Les fluides ont un module de cisaillement nul (rigidité nulle) et ne peuvent transmettre de contraintes transversales", "Les liquides et gaz dissipent et absorbent totalement l'énergie de cisaillement par conduction thermique moléculaire rapide", "La longueur d'onde des ondes S dépasse l'espacement intermoléculaire des fluides", "La viscosité des fluides amortit les déformations de compression en quelques fractions de seconde"]],

  ["What seismic surface wave causes purely horizontal transverse motion perpendicular to the wave propagation direction?",
    ["The Love surface shear wave", "The Rayleigh wave", "The compressional P-wave", "The acoustic Stoneley wave"],
    "Quelle onde sismique de surface provoque un déplacement purement horizontal et perpendiculaire à la direction de propagation ?",
    ["L'onde de cisaillement de surface de Love", "L'onde de Rayleigh", "L'onde compressive P", "L'onde acoustique de Stoneley"]],

  ["What seismic surface wave induces retrograde elliptical motion in the vertical plane along the ground surface, often causing severe structural damage?",
    ["The Rayleigh wave", "The Love wave", "The P-wave", "The SKS-wave"],
    "Quelle onde sismique de surface induit un mouvement elliptique rétrograde dans le plan vertical, causant de lourds dégâts ?",
    ["L'onde de Rayleigh", "L'onde de Love", "L'onde P", "L'onde SKS"]],

  ["Which seismic discontinuity, discovered in 1909 by a Croatian seismologist, marks the boundary between Earth's crust and the upper mantle?",
    ["The Mohorovičić discontinuity (Moho)", "The Gutenberg core-mantle boundary discontinuity", "The Lehmann discontinuity", "The Conrad boundary"],
    "Quelle discontinuité sismique, découverte en 1909 par un sismologue croate, sépare la croûte terrestre du manteau supérieur ?",
    ["La discontinuité de Mohorovičić (Moho)", "La discontinuité noyau-manteau de Gutenberg", "La discontinuité de Lehmann", "La limite de Conrad"]],

  ["Which seismic discontinuity, situated at approximately 2,900 kilometers depth, marks the boundary between the silicate mantle and the liquid outer core?",
    ["The Gutenberg discontinuity", "The Mohorovičić discontinuity", "The Lehmann discontinuity", "The Repetti discontinuity"],
    "Quelle discontinuité sismique, située à environ 2 900 kilomètres de profondeur, sépare le manteau rocheux du noyau externe liquide ?",
    ["La discontinuité de Gutenberg", "La discontinuité de Mohorovičić", "La discontinuité de Lehmann", "La discontinuité de Repetti"]],

  ["Which seismic discontinuity, discovered in 1936 by Danish seismologist Inge Lehmann, separates the liquid outer core from the solid inner core?",
    ["The Lehmann discontinuity at ~5,150 km depth", "The Conrad intracrustal boundary at ~15 km depth", "The transition zone discontinuity at 410 km depth", "The post-perovskite boundary at the core-mantle interface"],
    "Quelle discontinuité, découverte en 1936 par la sismologue danoise Inge Lehmann, sépare le noyau externe liquide de la graine solide ?",
    ["La discontinuité de Lehmann à environ 5 150 km de profondeur", "La discontinuité de Conrad dans la croûte vers 15 km de profondeur", "La discontinuité de la zone de transition du manteau à 410 km", "La transition post-pérovskite à l'interface noyau-manteau"]],

  ["Why does an S-wave shadow zone exist on Earth's surface at angular distances greater than approximately 103 degrees from an earthquake epicenter?",
    ["S-waves cannot penetrate the liquid outer core and are completely blocked from continuing through it", "S-waves refract sharply into the upper atmosphere and dissipate into the ionosphere", "S-waves undergo total internal reflection exclusively inside the continental crust", "S-waves convert entirely into electromagnetic radio pulses at the Moho interface"],
    "Pourquoi une zone d'ombre pour les ondes S existe-t-elle à des distances angulaires supérieures à 103 degrés de l'épicentre ?",
    ["Les ondes S ne peuvent pénétrer le noyau externe liquide et sont totalement bloquées", "Les ondes S sont réfractées vers l'atmosphère et se dissipent dans l'ionosphère", "Les ondes S subissent une réflexion totale confinée dans la seule croûte continentale", "Les ondes S se transforment en impulsions radioélectriques au niveau du Moho"]],

  ["Between which angular epicentral distances does a P-wave shadow zone occur due to refraction at the mantle-core boundary?",
    ["Between approximately 103 degrees and 142 degrees from the epicenter", "Between 30 degrees and 60 degrees from the epicenter", "Between 142 degrees and 180 degrees directly at the antipode", "Uniformly across all azimuths within 15 degrees of the epicenter"],
    "Entre quelles distances angulaires épicentrales observe-t-on une zone d'ombre des ondes P due à la réfraction sur le noyau ?",
    ["Entre environ 103 degrés et 142 degrés de l'épicentre", "Entre 30 degrés et 60 degrés de l'épicentre", "Entre 142 degrés et 180 degrés au point antipodal exact", "Uniformément à tous les azimuts à moins de 15 degrés de l'épicentre"]],

  ["What dipping seismic zone of earthquakes tracing the descent of a subducting slab extends down to approximately 670 kilometers depth?",
    ["The Wadati-Benioff zone", "The San Andreas fault zone", "The Mid-Atlantic rift valley", "The Gakkel spreading corridor"],
    "Quelle zone sismique inclinée marquant le plongement d'une plaque plongeante s'étend jusqu'à environ 670 kilomètres de profondeur ?",
    ["La zone de Wadati-Benioff", "La zone de faille de San Andreas", "La vallée axiale médio-atlantique", "Le corridor d'accrétion de Gakkel"]],

  // 51-60: Earthquake Magnitude, Intensity & Rupture Dynamics
  ["What physical limitation causes Charles Richter's local magnitude scale (ML) to saturate for earthquakes larger than roughly magnitude 7?",
    ["Peak amplitude measurements saturate when seismic wavelengths exceed the natural period of the Wood-Anderson seismometer", "The logarithmic base of 10 cannot mathematically accommodate higher orders of ground motion without overflowing integer registers", "Earthquake rupture energy is completely converted into heat rather than seismic waves above magnitude 7", "The crust cannot transmit acoustic waves with frequencies exceeding one kilohertz"],
    "Quelle limite physique fait saturer l'échelle de magnitude locale (ML) de Richter pour les séismes supérieurs à environ 7 ?",
    ["La mesure d'amplitude sature lorsque la longueur d'onde dépasse la période propre du sismomètre de Wood-Anderson", "La base logarithmique décimale ne peut mathématiquement traiter de plus grands ordres de grandeur sans dépassement d'échelle", "L'énergie de rupture se dissipe sous forme de chaleur et non d'ondes au-delà de 7", "La croûte est incapable de propager des ondes sismiques de plus d'un kilohertz"]],

  ["Which modern seismic magnitude scale calculates energy release based on fault area, average slip, and rock shear modulus without saturating?",
    ["The Moment Magnitude Scale (Mw)", "The Local Richter Magnitude Scale (ML)", "The Surface Wave Magnitude Scale (Ms)", "The Body Wave Magnitude Scale (Mb)"],
    "Quelle échelle de magnitude moderne calcule l'énergie à partir de la surface rompue, du glissement et de la rigidité sans saturer ?",
    ["L'échelle quantitative de magnitude de moment (Mw)", "L'échelle de magnitude locale de Richter (ML)", "L'échelle de magnitude des ondes de surface (Ms)", "L'échelle de magnitude des ondes de volume (Mb)"]],

  ["What is the fundamental formula for the scalar seismic moment M_0 released during a fault rupture?",
    ["M_0 = mu * A * D (where mu is shear modulus, A is rupture area, and D is average displacement)", "M_0 = 1/2 * m * v^2 (where m represents faulted rock mass and v represents instantaneous rupture front velocity)", "M_0 = rho * g * h (where rho is rock density, g is gravity, and h is hypocenter depth)", "M_0 = F * delta t (where F is friction force and delta t is rupture duration)"],
    "Quelle est la formule fondamentale du moment sismique scalaire M_0 libéré lors d'une rupture de faille ?",
    ["M_0 = mu * A * D (mu étant la rigidité, A la surface de rupture et D le déplacement moyen)", "M_0 = 1/2 * m * v^2 (m représentant la masse rocheuse fracturée et v la vitesse de propagation du front de rupture)", "M_0 = rho * g * h (rho étant la masse volumique, g la gravité et h la profondeur)", "M_0 = F * delta t (F étant la force de frottement et delta t la durée de rupture)"]],

  ["By what factor does the total radiated seismic energy increase for each increase of 1.0 unit on the moment magnitude scale (Mw)?",
    ["Approximately 32 times (10^1.5 ≈ 31.62)", "Exactly 10 times in amplitude (10^1.0)", "Approximately 100 times (10^2.0)", "Exactly 2 times (2^1.0)"],
    "Par quel facteur l'énergie sismique rayonnée est-elle multipliée pour chaque augmentation de 1,0 unité de magnitude de moment (Mw) ?",
    ["Environ 32 fois (10^1,5 ≈ 31,62)", "Exactement 10 fois en amplitude (10^1,0)", "Environ 100 fois (10^2,0)", "Exactement 2 fois (2^1,0)"]],

  ["Which qualitative scale with Roman numerals from I to XII measures the observed severity of ground shaking and damage to structures at a specific location?",
    ["The Modified Mercalli Intensity scale (MMI)", "The quantitative Moment Magnitude scale (Mw)", "The Mohs mineral hardness scale", "The Saffir-Simpson structural wind scale"],
    "Quelle échelle qualitative graduée en chiffres romains de I à XII mesure l'intensité des secousses et les dégâts observés en un lieu ?",
    ["L'échelle d'intensité de Mercalli modifiée (MMI)", "L'échelle de magnitude de moment (Mw)", "L'échelle de dureté minérale de Mohs", "L'échelle structurelle de Saffir-Simpson"]],

  ["What powerful earthquake on May 22, 1960, holds the record for the largest instrumentally recorded seismic event in human history (Mw 9.5)?",
    ["The Great Chilean Earthquake (Valdivia earthquake)", "The Great Alaska Earthquake (Prince William Sound)", "The Sumatra-Andaman earthquake and Indian Ocean tsunami", "The Great Tohoku earthquake and tsunami in Japan"],
    "Quel séisme survenu le 22 mai 1960 détient le record du plus puissant événement sismique enregistré de l'histoire (Mw 9,5) ?",
    ["Le grand séisme de Valdivia au Chili", "Le grand séisme de l'Alaska (Prince William Sound)", "Le séisme de Sumatra-Andaman dans l'océan Indien", "Le grand séisme du Tohoku au Japon"]],

  ["What secondary hazard occurs when loosely packed, water-saturated granular sediment temporarily loses its shear strength and behaves like a liquid during shaking?",
    ["Soil liquefaction", "Isostatic rebound", "Pyroclastic flow", "Mantle serpentinization"],
    "Quel aléa secondaire survient lorsqu'un sol granulaire saturé d'eau perd sa résistance au cisaillement et se comporte comme un liquide sous les secousses ?",
    ["La liquéfaction des sols", "Le rebond isostatique", "L'écoulement pyroclastique", "La serpentinisation mantellique"]],

  ["What massive oceanic wave train is generated when a submarine megathrust earthquake abruptly displaces the overlying water column vertically?",
    ["A tsunami", "A storm surge", "An internal solitary solition wave", "A tidal bore current"],
    "Quelle vague océanique dévastatrice est générée lorsqu'un séisme sous-marin déplace brutalement la colonne d'eau sus-jacente à la verticale ?",
    ["Un tsunami", "Une onde de tempête", "Une onde solitaire interne", "Un mascaret de marée"]],

  ["What velocity represents the typical propagation speed of a shear rupture front along an active earthquake fault plane?",
    ["Sub-shear rupture velocity, typically 70% to 90% of the local S-wave speed (2 to 3.5 km/s)", "Superluminal velocity exceeding the speed of light in vacuum", "Hypersonic atmospheric speed exceeding Mach 25", "Quasi-static creep velocity of a few millimeters per year"],
    "Quelle vitesse caractérise typiquement la propagation du front de rupture le long d'un plan de faille sismique actif ?",
    ["Une vitesse sous-cisaillante, d'environ 70 % à 90 % de la vitesse des ondes S (2 à 3,5 km/s)", "Une vitesse supraluminique dépassant la vitesse de la lumière", "Une vitesse hypersonique atmosphérique supérieure à Mach 25", "Une vitesse de fluage quasi-statique de quelques millimètres par an"]],

  ["What rare seismic phenomenon occurs when an earthquake rupture front accelerates past the local S-wave velocity, creating a seismic Mach cone?",
    ["Supershear rupture", "Ductile shear banding", "Viscous slow slip", "Aseismic fault creep"],
    "Quel phénomène sismique rare se produit lorsque la rupture dépasse la vitesse locale des ondes S en formant un cône de Mach sismique ?",
    ["Une rupture supersismique ou supershear", "Un cisaillement ductile en bandes", "Un glissement lent visqueux", "Un fluage asismique de faille"]],

  // 61-70: Tectonic Geomorphology & Structural Geology
  ["What structural down-dropped crustal block is bounded by parallel normal faults in an extensional continental rift basin?",
    ["A graben", "A horst", "A monocline", "An anticline"],
    "Quel fossé d'effondrement structural est délimité par des failles normales parallèles dans un bassin de rift en extension ?",
    ["Un graben", "Un horst", "Un monocline", "Un anticlinal"]],

  ["What structural uplifted crustal block stands elevated between two bounding parallel normal faults in an extensional terrain?",
    ["A horst", "A graben", "A syncline", "A thrust nappe"],
    "Quel bloc crustal surélevé se dresse entre deux failles normales parallèles dans un secteur en distension tectonique ?",
    ["Un horst", "Un graben", "Un synclinal", "Une nappe de charriage"]],

  ["What geological fold structure features rock layers arched upward with the oldest stratigraphic strata located in the core of the fold?",
    ["An anticline", "A syncline", "A graben", "A monocline"],
    "Quel pli géologique présente des couches courbées vers le haut, les strates les plus anciennes occupant le cœur du pli ?",
    ["Un anticlinal", "Un synclinal", "Un graben", "Un monocline"]],

  ["What geological fold structure features rock layers bent downward with the youngest strata located in the central core?",
    ["A syncline", "An anticline", "A horst", "A fault scarp"],
    "Quel pli géologique présente des couches courbées vers le bas, les strates les plus jeunes occupant le cœur central ?",
    ["Un synclinal", "Un anticlinal", "Un horst", "Un escarpement de faille"]],

  ["What wedge-shaped structural prism of oceanic sediments and scraped crustal slivers accumulates at the leading edge of an overriding plate in a subduction zone?",
    ["An accretionary wedge (accretionary prism)", "A backarc extensional basin", "An ophiolitic mantle suture", "A continental shield craton"],
    "Quel prisme sédimentaire s'accumule à l'avant de la plaque chevauchante au niveau d'une zone de subduction ?",
    ["Un prisme d'accrétion sédimentaire", "Un bassin d'arrière-arc en extension", "Une suture mantellique ophiolitique", "Un craton de bouclier continental"]],

  ["What basin develops between a volcanic island arc and the adjacent continental landmass due to slab rollback and backarc extension?",
    ["A backarc basin", "A foreland flexural basin", "A pull-apart strike-slip basin", "A retro-arc foredeep trough"],
    "Quel bassin se forme entre un arc insulaire volcanique et le continent voisin sous l'effet du recul du panneau plongeant ?",
    ["Un bassin d'arrière-arc", "Un bassin d'avant-pays flexural", "Un bassin de décrochement en pull-apart", "Une fosse d'avant-fosse rétro-arc"]],

  ["What geological structure represents a large, low-angle sheet of rock that has moved over underlying strata along a thrust fault during mountain building?",
    ["A thrust nappe (allochthon)", "A basaltic volcanic neck", "A basaltic sheeted sill", "A graben rift floor"],
    "Quelle vaste nappe rocheuse s'est déplacée sur des strates sous-jacentes le long d'un chevauchement lors d'une orogenèse ?",
    ["Une nappe de charriage (allochtone)", "Un culot volcanique basaltique", "Un filon-couche basaltique (sill)", "Un plancher de graben d'effondrement"]],

  ["What fault scarp exposure is created along the ground surface when seismic slip breaks through all overlying soil layers?",
    ["A surface rupture scarp", "A river terrace meander", "A glacial drumlin ridge", "A sand dune slipface"],
    "Quel ressaut topographique apparaît à la surface du sol lorsqu'un glissement de faille déchire les sédiments superficiels ?",
    ["Un escarpement de rupture de surface", "Un méandre de terrasse alluviale", "Une crête morainique de drumlin", "Une face d'avalanche de dune"]],

  ["What linear depression or basin opens along a strike-slip fault at an extensional releasing bend or step-over?",
    ["A pull-apart basin", "A compressional push-up ridge", "A volcanic caldera", "An impact crater ring"],
    "Quel bassin tectonique s'ouvre le long d'une faille décrochante au niveau d'un relais extensif ou d'un coude de divergence ?",
    ["Un bassin en pull-apart", "Un relais compressif en bosse", "Une caldeira volcanique", "Un anneau de cratère d'impact"]],

  ["What elevated ridge forms along a strike-slip fault at a restraining compressional bend or step-over?",
    ["A push-up block or restraining ridge", "A pull-apart graben trough", "A sag pond basin", "A volcanic maare explosion crater"],
    "Quel relief surélevé apparaît le long d'une faille décrochante au niveau d'un relais compressif ou coude de convergence ?",
    ["Un relais compressif (push-up) ou ride de blocage", "Un fossé d'effondrement en pull-apart", "Une dépression de faille (sag pond)", "Un cratère d'explosion de maar volcanique"]],

  // 71-80: Famous Earthquakes & Historical Seismology
  ["Which catastrophic earthquake on November 1, 1755, destroyed the capital of Portugal through shaking, fires, and massive tsunamis?",
    ["The 1755 Lisbon earthquake", "The 1908 Messina earthquake", "The 1783 Calabrian earthquake sequence", "The 1348 Friuli earthquake"],
    "Quel séisme destructeur survenu le 1er novembre 1755 a anéanti la capitale portugaise par des secousses, incendies et tsunamis ?",
    ["Le séisme de Lisbonne de 1755", "Le séisme de Messine de 1908", "La séquence sismique de Calabre de 1783", "Le séisme du Frioul de 1348"]],

  ["Which massive North American subduction zone off the Pacific Northwest generated a giant Mw ~9.0 megathrust earthquake on January 26, 1700?",
    ["The Cascadia Subduction Zone", "The Aleutian Subduction Trench", "The Queen Charlotte Fault System", "The San Andreas Fault Zone"],
    "Quelle zone de subduction du nord-ouest américain a produit un mégaséisme de magnitude ~9,0 le 26 janvier 1700 ?",
    ["La zone de subduction de Cascadia", "La fosse de subduction des Aléoutiennes", "Le système de faille de Reine-Charlotte", "La zone de faille de San Andreas"]],

  ["How was the exact date and hour of the 1700 Cascadia earthquake confirmed using trans-Pacific historical records?",
    ["By matching Japanese coastal records of an 'orphan tsunami' arriving without a locally felt earthquake on January 27, 1700", "By reading daily logbooks kept by Spanish conquistadors stationed on Vancouver Island", "By examining continuous tide gauge records operating in Tokyo harbor in 1700", "By deciphering Russian fur-trading radio dispatch logs from the Aleutian Islands"],
    "Comment la date et l'heure exactes du séisme de Cascadia de 1700 ont-elles été confirmées grâce aux archives japonaises ?",
    ["En reliant les récits d'un tsunami orphelin ayant frappé le Japon sans séisme ressenti le 27 janvier 1700", "En lisant les journaux de bord de conquistadors espagnols en Colombie-Britannique", "En examinant les marégraphes en service dans le port de Tokyo en 1700", "En déchiffrant des comptes rendus de négociants de fourrures russes"]],

  ["Which deadly earthquake on July 28, 1976, devastated an industrial city in Hebei, China, resulting in over 240,000 fatalities?",
    ["The Tangshan earthquake", "The Wenchuan Sichuan earthquake", "The Haiyuan Gansu earthquake", "The Shaanxi earthquake"],
    "Quel séisme meurtrier survenu le 28 juillet 1976 a dévasté une ville industrielle du Hebei en Chine en faisant plus de 240 000 morts ?",
    ["Le séisme de Tangshan", "Le séisme de Wenchuan au Sichuan", "Le séisme de Haiyuan au Gansu", "Le séisme du Shaanxi"]],

  ["Which historical earthquake on January 23, 1556, in Shaanxi, China, is widely considered the deadliest in recorded human history (~830,000 deaths)?",
    ["The 1556 Shaanxi earthquake", "The 1920 Haiyuan earthquake", "The 1976 Tangshan earthquake", "The 1138 Aleppo earthquake"],
    "Quel séisme historique du 23 janvier 1556 dans le Shaanxi en Chine est considéré comme le plus meurtrier de l'histoire (~830 000 morts) ?",
    ["Le séisme du Shaanxi de 1556", "Le séisme de Haiyuan de 1920", "Le séisme de Tangshan de 1976", "Le séisme d'Alep de 1138"]],

  ["Why did the 1556 Shaanxi earthquake cause such extraordinarily catastrophic loss of human life in the Chinese Loess Plateau?",
    ["Hundreds of thousands of residents lived in artificial cave homes (yaodongs) carved into soft, collapsible windblown loess silts", "The earthquake ignited vast underground coal fires that consumed entire walled cities", "A catastrophic volcanic caldera collapse flooded the Yellow River basin with molten basalt", "A deep subterranean methane gas explosion suffocated towns across three provinces"],
    "Pourquoi le séisme du Shaanxi de 1556 a-t-il provoqué une hécatombe humaine aussi gigantesque sur le plateau de lœss ?",
    ["Des centaines de milliers d'habitants vivaient dans des habitations troglodytiques (yaodongs) taillées dans le lœss meuble", "Le séisme a embrasé des mines de charbon souterraines qui ont carbonisé les cités", "L'effondrement d'une caldeira a inondé la vallée du fleuve Jaune sous des laves basaltiques", "Une poche de méthane souterraine s'est embrasée et a asphyxié les populations"]],

  ["Which massive earthquake on December 26, 2004 (Mw 9.1–9.3), triggered an Indian Ocean tsunami that killed over 227,000 people across 14 countries?",
    ["The Sumatra-Andaman earthquake", "The Banda Sea deep-focus earthquake", "The Nias-Simeulue rupture event", "The Flores Sea oceanic strike-slip earthquake"],
    "Quel séisme majeur le 26 décembre 2004 (Mw 9,1–9,3) a déclenché un tsunami dévastateur dans l'océan Indien faisant plus de 227 000 morts ?",
    ["Le séisme de Sumatra-Andaman", "Le séisme profond de la mer de Banda", "Le séisme de rupture de Nias-Simeulue", "Le séisme décrochant de la mer de Flores"]],

  ["Which powerful earthquake on March 11, 2011 (Mw 9.0–9.1), off Japan generated a 40-meter tsunami and triggered the Fukushima nuclear disaster?",
    ["The Great East Japan Earthquake (Tohoku earthquake)", "The Great Kanto earthquake of 1923", "The Kobe earthquake of 1995 (Hanshin-Awaji)", "The Nankai megathrust earthquake"],
    "Quel séisme puissant le 11 mars 2011 (Mw 9,0–9,1) au large du Japon a engendré un tsunami de 40 mètres et la catastrophe de Fukushima ?",
    ["Le grand séisme de l'Est du Japon (séisme du Tohoku)", "Le grand séisme du Kanto de 1923", "Le séisme de Kobe de 1995 (Hanshin-Awaji)", "Le mégaséisme de la fosse de Nankai"]],

  ["Which intraplate seismic sequence in 1811–1812 in the central United States temporarily reversed the flow direction of the Mississippi River?",
    ["The New Madrid earthquake sequence", "The Charleston South Carolina earthquake", "The Cape Ann Massachusetts earthquake", "The Oklahoma induced earthquake swarm"],
    "Quelle série de séismes intraplaques en 1811–1812 dans le centre des États-Unis a temporairement inversé le cours du Mississippi ?",
    ["La séquence sismique de New Madrid", "Le séisme de Charleston en Caroline du Sud", "Le séisme de Cape Ann au Massachusetts", "L'essaim sismique induit de l'Oklahoma"]],

  ["Which major earthquake in September 1985 caused catastrophic collapse of high-rise buildings in Mexico City despite the epicenter being over 350 km away?",
    ["The 1985 Michoacán earthquake, amplified by soft, water-rich lacustrine clay lakebed deposits", "The 1985 Chiapas intra-slab extensional event", "The 1985 Oaxaca plate boundary thrust rupture", "The 1985 Colima volcanic flank collapse earthquake"],
    "Quel séisme majeur en septembre 1985 a provoqué l'effondrement d'immeubles à Mexico alors que l'épicentre était à plus de 350 km ?",
    ["Le séisme de Michoacán de 1985, dont les ondes ont été piégées et amplifiées par les argiles lacustres", "Le séisme intra-plaque en extension du Chiapas de 1985", "La rupture chevauchante d'Oaxaca de 1985", "Le séisme d'effondrement du volcan de Colima de 1985"]],

  // 81-90: Seismic Instrumentation & Geodetic Methods
  ["Which modern instrument detects, amplifies, and records infinitesimal mechanical vibrations and accelerations of the ground?",
    ["A broadband seismometer", "A gravimeter pendulum", "A proton magnetometer", "A laser ceilometer"],
    "Quel instrument moderne détecte, amplifie et enregistre les infimes vibrations mécaniques et accélérations du sol ?",
    ["Un sismomètre large bande", "Un gravimètre à pendule", "Un magnétomètre à protons", "Un télémètre laser célomètre"]],

  ["What satellite geodetic technology measures sub-centimeter crustal deformation and tectonic strain accumulation across active fault zones?",
    ["Continuous Global Navigation Satellite System (GNSS/GPS) networks", "Thermal infrared satellite radiometry", "Doppler radar weather scatterometry", "Lyman-alpha space ultraviolet photometry"],
    "Quelle technologie géodésique spatiale mesure l'accumulation de déformation crustale inframillimétrique le long des failles ?",
    ["Les réseaux de stations GNSS/GPS permanentes", "La radiométrie infrarouge thermique satellitaire", "La diffusométrie radar météorologique Doppler", "La photométrie spatiale ultraviolette Lyman-alpha"]],

  ["What radar satellite technique compares multiple radar scans over time to generate high-resolution surface ground deformation maps (interferograms)?",
    ["Interferometric Synthetic Aperture Radar (InSAR)", "Light Detection and Ranging (LiDAR)", "Side-scan sonar ocean bathymetry", "Acoustic Doppler current profiling"],
    "Quelle technique radar satellitaire compare plusieurs images pour cartographier les déformations du sol (interférogrammes) ?",
    ["Le radar à synthèse d'ouverture interférométrique (InSAR)", "Le sondage laser aéroporté par LiDAR", "Le sonar latéral bathymétrique sous-marin", "Le profileur de courant acoustique Doppler"]],

  ["What geophysical imaging method uses the travel times of thousands of seismic rays traversing Earth's interior to reconstruct 3D mantle velocity structures?",
    ["Seismic tomography", "Magnetotelluric resistivity profiling", "Gravity gradiometry mapping", "Ground-penetrating radar profiling"],
    "Quelle méthode d'imagerie géophysique utilise le temps de parcours d'ondes sismiques pour modéliser le manteau en trois dimensions ?",
    ["La tomographie sismique", "Le profilage magnétotellurique de résistivité", "La cartographie par gradiométrie gravimétrique", "Le sondage par géoradar de subsurface"]],

  ["What term designates low-frequency, long-duration seismic events that release tectonic stress without generating high-frequency destructive shaking?",
    ["Slow slip events (silent earthquakes) accompanied by tectonic tremor", "Supershear runaway ruptures", "Explosive volcanic caldera blasts", "Brittle rockburst collapses in deep mines"],
    "Quel terme désigne les glissements lents qui relâchent les contraintes tectoniques sans secousses destructrices de haute fréquence ?",
    ["Les événements de glissement lent accompagnés de trémors non volcaniques", "Les ruptures supersismiques explosives", "Les explosions de caldeiras volcaniques", "Les coups de terrain cassants dans les mines profondes"]],

  ["Where are slow slip events and tectonic tremors most frequently observed along subduction margins?",
    ["Along the deep transition zone directly downdip of the locked seismogenic megathrust zone (~30 to 45 km depth)", "In the shallow ocean trench sediments within two kilometers of the seafloor", "Inside active volcanic magma chambers directly beneath summit craters", "Along transform faults where tectonic plates separate at mid-ocean ridges"],
    "Où les glissements lents et trémors tectoniques sont-ils le plus souvent observés le long des zones de subduction ?",
    ["Au niveau de la zone de transition ductile sous la zone sismogène bloquée (~30 à 45 km de profondeur)", "Dans les sédiments superficiels de la fosse océanique à moins de deux kilomètres", "Au sein des chambres magmatiques sous les cratères sommitaux", "Le long des failles transformantes des dorsales médio-océaniques"]],

  ["What structural engineering system isolates a building's superstructure from damaging ground motions using flexible elastomeric rubber bearings?",
    ["Base isolation technology", "Tuned liquid sloshing dampers", "Cantilever shear wall trusses", "Post-tensioned tieback anchors"],
    "Quel procédé parasismique isole la superstructure d'un bâtiment des secousses du sol à l'aide d'appuis élastomères déformables ?",
    ["L'isolation parasismique à la base", "Les amortisseurs à liquide oscillant", "Les voiles en béton armé en porte-à-faux", "Les tirants d'ancrage post-tendus"]],

  ["What early warning system detects the initial P-waves of an earthquake to issue automated alerts seconds to minutes before destructive S-waves arrive?",
    ["Earthquake Early Warning (EEW) systems (such as ShakeAlert)", "Tsunami evacuation warning sirens", "Volcanic ash advisory centers", "Geomagnetic solar storm monitors"],
    "Quel système détecte les ondes P initiales pour diffuser des alertes automatisées quelques secondes avant l'arrivée des ondes S ?",
    ["Les systèmes d'alerte précoce aux séismes (EEW comme ShakeAlert)", "Les sirènes d'évacuation côtière face aux tsunamis", "Les centres d'avis de cendres volcaniques", "Les observatoires d'orages solaires géomagnétiques"]],

  ["What seismic phenomenon causes prolonged ground shaking and resonant amplification of seismic waves within soft sedimentary basins?",
    ["Site response amplification (basin resonance effects)", "Isostatic rebound uplift", "Regional geomagnetic field coupling", "Thermal mantle plume conduction"],
    "Quel phénomène amplifie l'amplitude et la durée des secousses sismiques au sein des bassins sédimentaires meubles ?",
    ["L'effet de site amplificateur (résonance de bassin sédimentaire)", "Le soulèvement par rebond isostatique", "Le couplage avec le champ géomagnétique", "La conduction thermique des panaches mantelliques"]],

  ["What paleoseismic method excavates across active fault scarps to date ancient earthquakes from offset stratigraphic layers and carbon-14 dating?",
    ["Paleoseismic fault trenching", "Deep crustal borehole drilling", "Reflection seismic profiling", "Geomagnetic paleointensity analysis"],
    "Quelle méthode paléosismique consiste à creuser des tranchées à travers une faille pour dater les séismes du passé au carbone 14 ?",
    ["Le creusement de tranchées paléosismiques", "Le forage de puits profonds dans la croûte", "Le profilage sismique par réflexion", "L'analyse de la paléointensité magnétique"]],

  // 91-100: Induced Seismicity & Global Tectonics
  ["What anthropogenic activity has triggered swarms of moderate intraplate earthquakes in Oklahoma and Texas in recent decades?",
    ["Deep subsurface injection of industrial oil and gas wastewater into basal formations", "Geothermal steam venting from active volcanic calderas", "Surface coal strip-mining across shallow sedimentary seams", "Heavy agricultural groundwater irrigation during summer droughts"],
    "Quelle activité humaine a provoqué des essaims de séismes intraplaques en Oklahoma et au Texas ces dernières décennies ?",
    ["L'injection profonde sous pression d'eaux usées industrielles pétrolières dans le sous-sol", "L'évacuation de vapeur géothermique issue de caldeiras volcaniques", "L'exploitation de charbon à ciel ouvert dans des veines peu profondes", "Le pompage agricole intensif d'eaux souterraines durant les sécheresses"]],

  ["How does fluid injection into deep subterranean formations trigger slip along previously stable, pre-stressed faults?",
    ["Elevated pore fluid pressure reduces effective normal stress holding fault asperities together", "Injected water chemically dissolves silicate minerals to create frictionless cavities", "Cold water injection freezes rock matrices to generate frost wedging stresses", "The added mass of injected fluid causes immediate crustal isostatic depression"],
    "Comment l'injection de fluides à grande profondeur déclenche-t-elle le glissement de failles pré-contraintes ?",
    ["La hausse de pression interstitielle réduit la contrainte normale effective bloquant la faille", "L'eau injectée dissout les silicates en créant des cavités sans frottement", "L'eau froide gèle la roche et induit des contraintes de gélifraction", "La masse de fluide injecté provoque un affaissement isostatique immédiat"]],

  ["What reservoir-induced seismic event in December 1967 (magnitude 6.3) was triggered by the filling of a massive dam in Maharashtra, India?",
    ["The Koyna earthquake", "The Kariba earthquake", "The Vajont reservoir slip", "The Nurek dam swarm"],
    "Quel séisme de magnitude 6,3 survenu en décembre 1967 a été déclenché par la mise en eau d'un grand barrage dans le Maharashtra en Inde ?",
    ["Le séisme de Koyna", "Le séisme de Kariba", "Le glissement du barrage de Vajont", "L'essaim du barrage de Nurek"]],

  ["What tectonic classification describes earthquakes that occur within the stable interior of tectonic plates, far from plate boundaries?",
    ["Intraplate earthquakes", "Interplate subduction megathrusts", "Transform boundary ruptures", "Ridge crest volcanic microquakes"],
    "Quelle classification tectonique désigne les séismes survenant à l'intérieur des plaques stables, loin de toute frontière ?",
    ["Les séismes intraplaques", "Les mégaséismes interplaques de subduction", "Les ruptures de frontières transformantes", "Les micro-séismes volcaniques de dorsale"]],

  ["What tectonic province in the western United States exhibits widespread crustal extension characterized by alternating tilted fault-block mountain ranges and valleys?",
    ["The Basin and Range Province", "The Colorado Plateau", "The Appalachian Orogen", "The Canadian Shield"],
    "Quelle province de l'Ouest américain illustre une extension crustale marquée par une alternance de chaînons basculés et de vallées ?",
    ["La province de Basin and Range", "Le plateau du Colorado", "L'orogène des Appalaches", "Le bouclier canadien"]],

  ["What metamorphic belt characterized by low temperature and high pressure (blueschist facies) indicates ancient fossil subduction zones?",
    ["A Franciscan-type metamorphic belt", "A Buchan-type regional contact aureole", "A Barrovian medium-pressure metamorphic sequence", "A granulite-facies lower crustal complex"],
    "Quelle ceinture métamorphique de basse température et haute pression (faciès schistes bleus) témoigne d'anciennes subductions fossiles ?",
    ["Une ceinture métamorphique de type franciscain", "Une auréole de contact régional de type Buchan", "Une séquence métamorphique barrovienne de moyenne pression", "Un complexe de la croûte inférieure à granulites"]],

  ["What geological process occurs when an active continental collision completely closes an ocean basin, welding two continental crusts together?",
    ["Continental suture formation", "Seafloor rifting initiation", "Oceanic backarc basin opening", "Passive margin subsidence"],
    "Quel phénomène géologique soude deux croûtes continentales lors de la fermeture définitive d'un océan par collision ?",
    ["La formation d'une suture continentale", "L'initiation d'un rifting océanique", "L'ouverture d'un bassin d'arrière-arc", "La subsidence d'une marge passive"]],

  ["Which ancient geological collision line marks the suture where the Iapetus Ocean closed during the Caledonian-Appalachian Orogeny?",
    ["The Iapetus Suture", "The Indus-Yarlung Suture", "The Uralian Variscan Suture", "The Torngat Suture Zone"],
    "Quelle suture géologique ancienne marque la fermeture de l'océan Iapetus lors de l'orogenèse calédonienne et appalachienne ?",
    ["La suture de l'Iapetus", "La suture de l'Indus-Yarlung", "La suture varisque de l'Oural", "La zone de suture de Torngat"]],

  ["What plate boundary feature occurs where three tectonic plate boundaries meet at a single geographic point?",
    ["A triple junction (such as ridge-ridge-ridge or fault-trench-fault)", "An axial transform detachment", "A solitary hotspot plume head", "An isostatic cratonic shield"],
    "Quelle structure tectonique se forme à l'intersection géographique exacte de trois frontières de plaques différentes ?",
    ["Un point triple (comme ride-ride-ride ou faille-fosse-faille)", "Un détachement transformant axial", "Une tête de panache mantellique isolée", "Un bouclier cratonique isostatique"]],

  ["Why is seismic hazard forecasting probabilistic rather than deterministic, preventing reliable prediction of exact days and hours of future earthquakes?",
    ["Fault friction dynamics and subsurface stress heterogeneity are highly non-linear, chaotic, and inaccessible to direct observation", "The speed of seismic P-waves fluctuates unpredictably with atmospheric air pressure", "Gravitational tides from outer solar system gas giants completely randomize fault stresses", "Radioactive isotopes in the mantle decay at fluctuating non-exponential rates"],
    "Pourquoi la prévision des séismes est-elle probabiliste et ne permet-elle pas de prédire le jour et l'heure exacts d'un séisme ?",
    ["La dynamique du frottement et les contraintes en profondeur sont non-linéaires, chaotiques et inaccessibles à l'observation directe", "La vitesse des ondes P varie de façon imprévisible avec la pression atmosphérique", "Les marées gravitationnelles des planètes géantes rendent les contraintes aléatoires", "Les isotopes radioactifs du manteau se désintègrent selon des rythmes irréguliers"]]
];

if (Q.length !== 100) throw new Error(`Expected 100 questions, got ${Q.length}`);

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
if (enPct > 35 || frPct > 35) throw new Error('Answer-length bias exceeds 35%; rebalance distractors');
if (enPct < 10 || frPct < 10) throw new Error('Correct option almost never longest; vary lengths');

const quiz = {
  name: 'Plate Tectonics & Seismic Activity',
  nameFr: 'Tectonique des Plaques et Séismes',
  slug: SLUG,
  category: 'science',
  tags: ['geology', 'earthquakes'],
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

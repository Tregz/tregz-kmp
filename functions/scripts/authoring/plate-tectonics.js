const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'plate-tectonics-and-seismic-activity';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- 1. History of Continental Drift & Early Paradigm (1-10) ---
  ["In which seminal 1915 book did Alfred Wegener first comprehensively present his continental drift hypothesis?",
    ["The Origin of Continents and Oceans", "Principles of Physical Geology", "The Dynamic Architecture of the Earth", "Mantle Convection and Terrestrial Dynamics"],
    "Dans quel ouvrage fondamental publié en 1915 Alfred Wegener a-t-il exposé sa théorie de la dérive des continents ?",
    ["La Genèse des continents et des océans", "Les Principes de géologie physique", "L'Architecture dynamique de la Terre", "Convection mantellique et dynamique terrestre"]],

  ["What name did Alfred Wegener give to the late Paleozoic supercontinent that assembled nearly all of Earth's landmasses?",
    ["Pangaea", "Rodinia", "Columbia", "Gondwana"],
    "Quel nom Alfred Wegener a-t-il donné au supercontinent de la fin du Paléozoïque regroupant la quasi-totalité des terres émergées ?",
    ["La Pangée", "Rodinia", "Columbia", "Le Gondwana"]],

  ["What vast global ocean surrounded the supercontinent Pangaea during the late Paleozoic and early Mesozoic eras?",
    ["Panthalassa", "The Iapetus Ocean", "The Tethys Sea", "The Pan-African Ocean"],
    "Quel immense océan planétaire entourait le supercontinent de la Pangée à la fin du Paléozoïque et au début du Mésozoïque ?",
    ["Panthalassa", "L'océan Iapetus", "La mer de Téthys", "L'océan Panafricain"]],

  ["Fossils of which small freshwater aquatic reptile found in both southern Africa and eastern South America supported continental drift?",
    ["Mesosaurus", "Ichthyosaurus", "Plesiosaurus", "Mosasaurus"],
    "Les fossiles de quel petit reptile aquatique d'eau douce retrouvés en Afrique australe et au Brésil ont appuyé la dérive des continents ?",
    ["Le Mésosaure", "L'Ichthyosaure", "Le Plésiosaure", "Le Mosasaure"]],

  ["The fossil distribution of which seed fern across South America, Africa, Madagascar, India, Australia, and Antarctica supported Gondwana reconstruction?",
    ["Glossopteris", "Lepidodendron", "Ginkgo biloba", "Archaeopteris"],
    "La répartition fossile de quelle fougère à graines sur plusieurs continents méridionaux a confirmé l'ancienne union du Gondwana ?",
    ["Glossopteris", "Lepidodendron", "Ginkgo biloba", "Archaeopteris"]],

  ["Fossils of which Triassic herbivorous mammal-like reptile found in Africa, India, and Antarctica served as a classic continental correlation?",
    ["Lystrosaurus", "Dimetrodon", "Archaeopteryx", "Pelycosaurus"],
    "Les fossiles de quel reptile mammalien herbivore du Trias trouvés en Afrique, en Inde et en Antarctique ont fourni une corrélation continentale clé ?",
    ["Lystrosaurus", "Dimetrodon", "Archaeopteryx", "Pelycosaurus"]],

  ["What late Paleozoic glacial evidence preserved across southern continents confirmed they were clustered around the South Pole?",
    ["Glacial tillites and striated bedrock surfaces showing consistent ice-flow directions", "Widespread desert sandstone formations showing fossilized longitudinal barchan dunes", "Tropical limestone coral reefs preserved in high-latitude mountain fold belts", "Extensive bedded evaporite halite deposits formed in arid marine lagoons"],
    "Quel indice paléoclimatique du Paléozoïque supérieur retrouvé sur les continents du Sud prouve leur proximité avec le pôle Sud ?",
    ["Des tillites glaciaires et des roches striées témoignant d'écoulements glaciaires cohérents", "De vastes grès désertiques conservant d'anciennes dunes longitudinales fossilisées", "Des récifs coralliens tropicaux préservés dans des chaînes de montagnes plissées", "D'épais dépôts d'évaporites de sel gemme formés dans des lagunes marines arides"]],

  ["Which ancient mountain belt of eastern North America directly matches the Caledonides of Britain and Scandinavia in age and structure?",
    ["The Appalachian Mountains", "The Rocky Mountains", "The Sierra Nevada", "The Brooks Range"],
    "Quelle ancienne chaîne de montagnes de l'Est nord-américain présente une parfaite continuité géologique avec les Calédonides scandinaves ?",
    ["Les Appalaches", "Les montagnes Rocheuses", "La Sierra Nevada", "La chaîne de Brooks"]],

  ["What was the central scientific argument that led mainstream geologists to reject Alfred Wegener's hypothesis in the 1920s?",
    ["His failure to provide a physically plausible driving mechanism capable of moving rigid granitic continents through basaltic seafloor", "The complete lack of any fossil or botanical correlations between the southern landmasses", "Accurate geodetic measurements conclusively proving continents were strictly stationary", "The inability to match modern continental shelf margins across the Atlantic Ocean"],
    "Quel argument majeur a conduit la communauté géologique à rejeter l'hypothèse d'Alfred Wegener dans les années 1920 ?",
    ["L'absence de mécanisme moteur crédible capable de propulser des continents granitiques rigides à travers le plancher océanique basaltique", "L'absence totale de corrélations paléontologiques ou botaniques entre les masses continentales du Sud", "Des mesures géodésiques d'une grande précision affirmant que les continents étaient rigoureusement immobiles", "L'incapacité manifeste à superposer les bordures des plateaux continentaux de part et d'autre de l'océan Atlantique"]],

  ["Which British geologist proposed in 1928 that thermal convection currents in Earth's mantle could drag continents across the surface?",
    ["Arthur Holmes", "Charles Lyell", "James Hutton", "William Smith"],
    "Quel géologue britannique a proposé en 1928 que des courants de convection thermique dans le manteau pouvaient déplacer les continents ?",
    ["Arthur Holmes", "Charles Lyell", "James Hutton", "William Smith"]],

  // --- 2. Seafloor Spreading, Bathymetry & Paleomagnetism (11-20) ---
  ["Which geologist and cartographer created the first comprehensive physiographic maps of the ocean floor, revealing the continuous global rift valley?",
    ["Marie Tharp", "Inge Lehmann", "Florence Bascom", "Tanya Atwater"],
    "Quelle géologue et cartographe a dressé la première carte physiographique globale des fonds océaniques, révélant la vallée de rift axiale ?",
    ["Marie Tharp", "Inge Lehmann", "Florence Bascom", "Tanya Atwater"]],

  ["In which 1962 publication did Harry Hess formulate the modern concept of seafloor spreading driven by mantle convection cells?",
    ["History of Ocean Basins", "Principles of Physical Geology", "The Internal Constitution of the Earth", "The Origin of Continents and Oceans"],
    "Dans quelle publication historique de 1962 Harry Hess a-t-il formulé le concept moderne d'expansion des fonds océaniques par convection mantellique ?",
    ["L'article fondateur « History of Ocean Basins »", "L'ouvrage classique « Principles of Physical Geology »", "Le traité géophysique « The Internal Constitution of the Earth »", "Le livre novateur « The Origin of Continents and Oceans »"]],

  ["Which American marine geologist formally coined the term 'seafloor spreading' in a 1961 Nature paper?",
    ["Robert Dietz", "Maurice Ewing", "Edward Bullard", "Drummond Matthews"],
    "Quel géologue marin américain a formellement introduit l'expression « seafloor spreading » dans un article de Nature en 1961 ?",
    ["Robert Dietz", "Maurice Ewing", "Edward Bullard", "Drummond Matthews"]],

  ["What marine geophysical observation did the 1963 Vine-Matthews-Morley hypothesis successfully explain?",
    ["Symmetrical zebra-like stripes of magnetic polarity anomalies parallel to mid-ocean ridge crests", "The gradual thickening of pelagic carbonate sediments from abyssal plains toward continental margins", "The total absence of shallow seismic activity along oceanic transform fracture zones", "The rapid decrease of seafloor heat flow away from continental margins into abyssal basins"],
    "Quelle observation géophysique marine l'hypothèse de Vine-Matthews-Morley de 1963 a-t-elle expliquée avec succès ?",
    ["Des bandes symétriques d'anomalies de polarité magnétique alternée parallèles aux crêtes des dorsales", "L'épaississement progressif des sédiments carbonatés pélagiques depuis les plaines abyssales vers les marges", "L'absence complète de sismicité superficielle le long des zones de fracture transformantes océaniques", "La décroissance brutale du flux de chaleur sous-marin des marges continentales vers les plaines abyssales"]],

  ["What process locks the orientation of Earth's magnetic field into oceanic basalt as it cools below the Curie point?",
    ["Thermoremanent magnetization", "Diamagnetic levitation", "Piezoelectric polarization", "Electrochemical alteration"],
    "Quel processus fige l'orientation du champ magnétique terrestre dans le basalte océanique lorsqu'il refroidit sous le point de Curie ?",
    ["L'aimantation thermorémanente", "La lévitation diamagnétique", "La polarisation piézoélectrique", "L'altération électrochimique"]],

  ["What is the Curie temperature of magnetite, above which it cannot retain permanent remanent magnetization?",
    ["Approximately five hundred and eighty degrees Celsius", "Approximately one hundred degrees Celsius", "Approximately twelve hundred degrees Celsius", "Approximately two thousand degrees Celsius"],
    "Quelle est la température de Curie de la magnétite, au-delà de laquelle elle perd toute aimantation rémanente permanente ?",
    ["Environ cinq cent quatre-vingts degrés Celsius", "Environ cent degrés Celsius", "Environ mille deux cents degrés Celsius", "Environ deux mille degrés Celsius"]],

  ["What is the name of our current geomagnetic epoch of normal polarity, which began approximately 780,000 years ago?",
    ["The Brunhes chron", "The Matuyama chron", "The Gauss chron", "The Gilbert chron"],
    "Quel est le nom de notre époque géomagnétique actuelle de polarité normale, qui a débuté il y a environ 780 000 ans ?",
    ["Le chron de Brunhes", "Le chron de Matuyama", "Le chron de Gauss", "Le chron de Gilbert"]],

  ["How does the age of undisturbed oceanic crust vary with increasing distance from a mid-ocean spreading ridge?",
    ["It increases progressively and symmetrically away from the ridge axis", "It decreases progressively toward the continental margins", "It remains completely uniform throughout the entire ocean basin", "It fluctuates unpredictably without any systematic spatial trend"],
    "Comment varie l'âge de la croûte océanique non perturbée à mesure que l'on s'éloigne de l'axe d'une dorsale océanique ?",
    ["Il augmente de façon progressive et symétrique de part et d'autre de l'axe", "Il diminue progressivement en se rapprochant des marges continentales", "Il demeure parfaitement constant et uniforme sur l'ensemble du bassin océanique", "Il fluctue de manière erratique sans présenter de corrélation spatiale décelable"]],

  ["What is the approximate maximum age of in situ undisturbed oceanic crust found in modern ocean basins today?",
    ["About two hundred million years old", "About four billion years old", "About two billion years old", "About five million years old"],
    "Quel est l'âge maximal approximatif de la croûte océanique in situ non déformée préservée dans les bassins océaniques actuels ?",
    ["Environ deux cents millions d'années", "Environ quatre milliards d'années", "Environ deux milliards d'années", "Environ cinq millions d'années"]],

  ["Why is the oldest existing oceanic crust drastically younger than the oldest preserved continental rocks?",
    ["Oceanic lithosphere is continually returned to the mantle through subduction, whereas buoyant continental crust resists sinking", "Oceanic crust dissolves completely into deep ocean seawater through corrosive chemical reactions", "Mid-ocean spreading ridges only began forming during the Jurassic period of Earth history", "Tectonic shear stress constantly pulverizes oceanic crust into microscopic clay particles"],
    "Pourquoi la plus ancienne croûte océanique actuelle est-elle infiniment plus jeune que les roches continentales les plus anciennes ?",
    ["La lithosphère océanique est continuellement recyclée dans le manteau par subduction, alors que la croûte continentale flotte", "La croûte océanique se dissout entièrement au contact de l'eau de mer par des réactions chimiques corrosives", "Les dorsales d'accrétion océaniques ne sont apparues que très tardivement au cours du Jurassique", "Les contraintes tectoniques de cisaillement pulvérisent sans cesse la croûte océanique en fines particules d'argile"]],

  // --- 3. Plate Tectonics Theory, Kinematics & Rheology (21-30) ---
  ["Which Canadian geophysicist introduced the concept of transform faults in 1965 and pioneered supercontinent cycles?",
    ["J. Tuzo Wilson", "Dan McKenzie", "Xavier Le Pichon", "Keith Runcorn"],
    "Quel géophysicien canadien a introduit le concept de faille transformante en 1965 et théorisé les cycles des supercontinents ?",
    ["J. Tuzo Wilson", "Dan McKenzie", "Xavier Le Pichon", "Keith Runcorn"]],

  ["What cyclical geological concept describes the periodic opening and closing of ocean basins over hundreds of millions of years?",
    ["The Wilson cycle", "The Milankovitch cycle", "The Bowen reaction cycle", "The Carbonate-silicate cycle"],
    "Quel cycle géologique récurrent décrit l'ouverture et la fermeture successives des bassins océaniques sur des centaines de millions d'années ?",
    ["Le cycle de Wilson", "Le cycle de Milankovitch", "Le cycle de Bowen", "Le cycle carbonate-silicate"]],

  ["How did J. Tuzo Wilson explain the origin of volcanic island chains exhibiting progressive age progression like the Hawaiian Ridge?",
    ["A lithospheric plate moves across a persistent, relatively stationary mantle hotspot plume", "An active submarine trench migrates progressively beneath a stationary oceanic plate", "A gigantic transcurrent strike-slip fault repeatedly opens magma conduits every million years", "The ocean floor experiences periodic cyclic buckling from global rotational acceleration"],
    "Comment J. Tuzo Wilson a-t-il expliqué l'alignement et l'âge progressif d'archipels volcaniques comme celui d'Hawaï ?",
    ["Une plaque lithosphérique défile au-dessus d'un point chaud mantellique relativement fixe et profond", "Une fosse sous-marine active migre progressivement sous une plaque océanique parfaitement immobile", "Une faille de décrochement géante perfore périodiquement le plancher océanique tous les millions d'années", "Le fond de l'océan subit un plissement cyclique engendré par des accélérations de la rotation terrestre"]],

  ["According to Euler's rotation theorem applied to plate tectonics, how does any rigid plate move across Earth's spherical surface?",
    ["As a finite or angular rotation about a unique fixed axis passing through an Euler pole", "As purely linear lateral translation without any angular rotational component", "As chaotic turbulent tumbling driven by equatorial centrifugal forces", "As alternating northward and southward oscillation along lines of geographic longitude"],
    "Selon le théorème de rotation d'Euler appliqué à la tectonique, comment se déplace toute plaque rigide à la surface de la Terre sphérique ?",
    ["Par une rotation d'un angle déterminé autour d'un axe fixe passant par un pôle d'Euler", "Par une translation strictement linéaire sans aucune composante de rotation angulaire", "Par un basculement chaotique et turbulent sous l'effet des forces centrifuges équatoriales", "Par une oscillation périodique du nord vers le sud le long des méridiens géographiques"]],

  ["Who published the first comprehensive global kinematic model dividing Earth's surface into six major rigid plates in 1968?",
    ["Xavier Le Pichon", "Alfred Wegener", "Arthur Holmes", "Charles Richter"],
    "Qui a publié en 1968 le premier modèle cinématique global complet découpant la surface terrestre en six grandes plaques rigides ?",
    ["Xavier Le Pichon", "Alfred Wegener", "Arthur Holmes", "Charles Richter"]],

  ["Which two scientists independently established the mathematical foundation of rigid plate motions on a sphere in 1967?",
    ["Dan McKenzie and Robert Parker", "Harry Hess and Robert Dietz", "Fred Vine and Drummond Matthews", "Beno Gutenberg and Charles Richter"],
    "Quels chercheurs ont établi de manière indépendante en 1967 les bases mathématiques du mouvement des plaques rigides sur une sphère ?",
    ["Dan McKenzie et Robert Parker", "Harry Hess et Robert Dietz", "Fred Vine et Drummond Matthews", "Beno Gutenberg et Charles Richter"]],

  ["What is the fundamental mechanical difference between the lithosphere and the underlying asthenosphere?",
    ["The lithosphere acts as a rigid, elastic-brittle solid shell, whereas the asthenosphere deforms by ductile solid-state flow", "The lithosphere consists entirely of liquid basaltic magma, whereas the asthenosphere is composed of rigid solid diamond", "The lithosphere is confined strictly to the continental crust, whereas the asthenosphere spans Earth's metallic liquid outer core", "The lithosphere exhibits rapid turbulent fluid convection, whereas the asthenosphere is a completely frozen motionless layer"],
    "Quelle est la différence rhéologique fondamentale entre la lithosphère et l'asthénosphère sous-jacente ?",
    ["La lithosphère se comporte en solide rigide et cassant, tandis que l'asthénosphère flue par déformation ductile à l'état solide", "La lithosphère est une couche entièrement liquide de magma basaltique, tandis que l'asthénosphère est un solide indéformable", "La lithosphère se limite strictement à la croûte continentale, tandis que l'asthénosphère s'étend dans le noyau externe liquide", "La lithosphère est soumise à une convection fluide turbulente rapide, tandis que l'asthénosphère est parfaitement immobile"]],

  ["How does the thermal thickness of oceanic lithosphere change as it cools conductively while moving away from a spreading center?",
    ["It increases proportionally to the square root of its seafloor age", "It decreases linearly until it thins out completely into the asthenosphere", "It remains absolutely fixed at seven kilometers across all ocean basins", "It varies inversely with water depth in a strictly chaotic manner"],
    "Comment évolue l'épaisseur thermique de la lithosphère océanique au cours de son refroidissement conductif en s'éloignant de la dorsale ?",
    ["Elle s'épaissit proportionnellement à la racine carrée de son âge", "Elle s'amincit de manière linéaire jusqu'à disparaître entièrement dans l'asthénosphère", "Elle demeure rigoureusement constante à sept kilomètres sur l'ensemble des bassins océaniques", "Elle varie en fonction inverse de la profondeur d'eau de manière totalement imprévisible"]],

  ["Approximately how many major tectonic plates comprise the primary mosaic of Earth's surface today?",
    ["Seven or eight major plates", "Exactly two global plates", "Over two hundred identical microplates", "About fifty distinct major plates"],
    "Environ combien de plaques tectoniques majeures constituent la majeure partie de la surface terrestre actuelle ?",
    ["Sept ou huit plaques majeures", "Exactement deux plaques globales", "Plus de deux cents microplaques identiques", "Une cinquantaine de plaques majeures distinctes"]],

  ["Which satellite geodetic technology provides direct millimeter-scale measurements of ongoing plate tectonic velocities worldwide?",
    ["Global Navigation Satellite Systems such as GPS", "Doppler radar mapping of ocean cloud patterns", "High-resolution gravitational gradiometry satellites", "Visible-light optical photography of coastal tide pools"],
    "Quelle technologie géodésique spatiale permet de mesurer directement les vitesses des plaques tectoniques au millimètre près en temps réel ?",
    ["Les systèmes de navigation par satellite comme le GPS", "Le radar Doppler cartographiant la dynamique des masses nuageuses", "Les satellites mesurant le gradient gravimétrique de la stratosphère", "La photographie aérienne optique à haute altitude des rivages marins"]],

  // --- 4. Driving Forces & Mantle Convection (31-40) ---
  ["What is widely recognized by modern geophysicists as the dominant driving mechanism powering plate tectonic motions?",
    ["Slab pull arising from the negative buoyancy of cold, dense subducting oceanic lithosphere sinking into the mantle", "Centrifugal repulsion forcing continental masses to drift toward the planetary equator", "Tidal friction generated continuously by gravitational interactions with the Moon and the Sun", "Frictional drag exerted on the base of plates by hyper-turbulent outer core convection currents"],
    "Quel mécanisme géophysique est aujourd'hui considéré comme le moteur principal du déplacement des plaques tectoniques ?",
    ["La traction du panneau plongeant résultant de la flottabilité négative de la lithosphère océanique dense qui s'enfonce", "La force centrifuge répulsive poussant les masses continentales à dériver spontanément vers l'équateur", "Les frottements de marée induits en continu par l'attraction gravitationnelle de la Lune et du Soleil", "L'entraînement visqueux turbulent généré à la base des plaques par les mouvements du noyau externe liquide"]],

  ["Why does mature oceanic lithosphere eventually become denser than the underlying asthenosphere?",
    ["Prolonged conductive cooling thickens the rigid lithospheric mantle, increasing its bulk density above that of warm asthenosphere", "The oceanic crust continuously absorbs dissolved heavy mineral salts from deep ocean water into its crystalline fabric", "Accumulation of pelagic oceanic sediments compresses the volcanic crust into dense crystalline metallic alloys", "Solar ultraviolet radiation strips volatile lightweight elements from the uppermost ocean floor layers"],
    "Pourquoi la lithosphère océanique âgée devient-elle plus dense que l'asthénosphère sous-jacente ?",
    ["Le refroidissement conductif épaissit le manteau lithosphérique rigide, augmentant sa masse volumique globale", "La croûte océanique absorbe continuellement des sels minéraux lourds dissous dans l'eau de mer profonde", "L'accumulation de sédiments pélagiques comprime la roche basaltique en alliages métalliques denses", "Le rayonnement solaire ultraviolet élimine les éléments volatils légers des couches superficielles du plancher"]],

  ["What metamorphic phase transition in subducting basaltic crust around 40 to 60 km depth significantly increases slab negative buoyancy?",
    ["The phase transformation of basalt and gabbro into dense eclogite", "The alteration of anhydrous olivine into low-density serpentinite", "The recrystallization of quartz and plagioclase into light granulite", "The retrogressive metamorphism of amphibolite into greenschist"],
    "Quelle transition de phase métamorphique de la croûte subduite vers 40 à 60 km de profondeur accentue fortement la traction du panneau plongeant ?",
    ["La transformation métamorphique des basaltes et gabbros en éclogite dense", "L'altération de l'olivine anhydre en serpentinite de faible masse volumique", "La recristallisation du quartz et des plagioclases en granulite légère", "Le métamorphisme régressif des amphibolites en roches à faciès schistes verts"]],

  ["What secondary plate-driving force results from the elevated bathymetry of mid-ocean ridges sliding downslope under gravity?",
    ["Ridge push", "Slab suction", "Basal drag", "Transform shear"],
    "Quelle force motrice secondaire résulte de la topographie surélevée des dorsales glissant vers les plaines sous l'action de la gravité ?",
    ["La poussée à la ride", "L'aspiration de fosse", "L'entraînement basal", "Le cisaillement transformant"]],

  ["What term denotes the shearing traction exerted on the underside of a tectonic plate by the flowing asthenosphere beneath it?",
    ["Basal drag", "Ridge resistance", "Bending resistance", "Collisional coupling"],
    "Quel terme désigne la contrainte de cisaillement exercée sous une plaque tectonique par le flux de l'asthénosphère sous-jacente ?",
    ["L'entraînement basal", "La résistance à la ride", "La résistance à la flexion", "Le couplage collisionnel"]],

  ["What geodynamic phenomenon occurs when the hinge line of a subducting slab retreats seaward, driving extension in the overriding plate?",
    ["Slab rollback", "Slab detachment", "Continental indentation", "Mantle delamination"],
    "Quel phénomène géodynamique se produit lorsque la charnière d'un panneau plongeant recule vers le large, étirant la plaque chevauchante ?",
    ["Le recul du panneau plongeant", "Le détachement de panneau", "L'indentation continentale", "La délamination mantellique"]],

  ["What seismically complex boundary layer located roughly 2,900 kilometers deep marks the transition between the mantle and outer core?",
    ["The D double prime layer", "The Conrad discontinuity", "The Moho discontinuity", "The lithospheric base"],
    "Quelle couche limite complexe située à environ 2 900 kilomètres de profondeur sépare le manteau inférieur du noyau externe ?",
    ["La couche D seconde", "La discontinuité de Conrad", "La discontinuité de Moho", "La base de la lithosphère"]],

  ["What two continent-sized structures characterized by exceptionally low shear-wave velocities sit at the base of the mantle beneath Africa and the Pacific?",
    ["Large Low-Shear-Velocity Provinces", "Subducted ancient continental shields", "Ultra-dense oceanic crust graveyards", "Giant molten kimberlite reservoirs"],
    "Quelles structures colossales à très faibles vitesses d'ondes de cisaillement reposent à la base du manteau sous l'Afrique et le Pacifique ?",
    ["Les grandes provinces de faible vitesse des ondes S", "Des boucliers continentaux anciens subduits", "Des cimetières de croûte océanique ultra-dense", "Des réservoirs géants de kimberlites liquides"]],

  ["How does hydrous fluid released by a descending oceanic slab trigger magmatism in the overlying mantle wedge?",
    ["It lowers the melting point of mantle peridotite through flux melting", "It transfers massive friction-induced thermal kinetic energy into the wedge", "It chemically oxidizes olivine into exothermic molten carbon compounds", "It dissolves surrounding solid silicates via highly acidic hydrothermal corrosion"],
    "Comment l'eau expulsée par une plaque océanique subduite déclenche-t-elle le magmatisme dans le coin de manteau chevauchant ?",
    ["Elle abaisse la température de fusion de la péridotite par fusion hydratée", "Elle apporte une énergie thermique cinétique massive générée par la friction", "Elle oxyde chimiquement l'olivine en composés carbonés fondus exothermiques", "Elle dissout les silicates solides environnants par une violente corrosion acide"]],

  ["What catastrophic tectonic process occurs during continental collision when the dense subducted oceanic slab snaps off from the buoyant continental crust?",
    ["Slab breakoff", "Obduction failure", "Ridge subduction", "Crustal delamination"],
    "Quel processus tectonique majeur survient lors d'une collision continentale lorsque le panneau océanique dense se détache de la croûte continentale ?",
    ["Le détachement de panneau plongeant", "L'échec de l'obduction", "La subduction de dorsale", "La délamination crustale"]],

  // --- 5. Divergent Boundaries, Mid-Ocean Ridges & Rifting (41-50) ---
  ["Which oceanic spreading system is characterized by slow spreading rates of two to three centimeters per year and a deep, rugged axial rift valley?",
    ["The Mid-Atlantic Ridge", "The East Pacific Rise", "The Southeast Indian Ridge", "The Galapagos Spreading Center"],
    "Quel système d'accrétion océanique se distingue par une vitesse d'ouverture lente de deux à trois centimètres par an et une profonde vallée axiale ?",
    ["La dorsale médio-atlantique", "La dorsale est-Pacifique", "La dorsale sud-est indienne", "Le centre d'expansion des Galapagos"]],

  ["Which fast-spreading oceanic ridge exhibits spreading rates exceeding twelve centimeters per year, featuring a broad, smooth axial volcanic high?",
    ["The East Pacific Rise", "The Gakkel Ridge", "The Southwest Indian Ridge", "The Arctic Ridge System"],
    "Quelle dorsale océanique rapide affiche des taux d'accrétion supérieurs à douze centimètres par an et présente un dôme volcanique axial bombé ?",
    ["La dorsale est-Pacifique", "La dorsale de Gakkel", "La dorsale sud-ouest indienne", "Le système de dorsales arctiques"]],

  ["What distinctive bulbous basaltic lava structures form when magma erupts directly into cold ambient seawater at seafloor spreading centers?",
    ["Pillow basalts", "Columnar jointed basalts", "Pahoehoe ropy flows", "Vesicular volcanic scoria"],
    "Quelles structures volcaniques arrondies caractéristiques se forment lorsque le magma basaltique entre en éruption sous l'eau froide ?",
    ["Des basaltes en coussins", "Des orgues basaltiques prismatiques", "Des coulées de lave cordée pahoehoe", "Des scories volcaniques vésiculaires"]],

  ["What seafloor hydrothermal chimneys precipitate mineral-rich metal sulfides such as chalcopyrite and sphalerite upon contacting cold bottom water?",
    ["Black smokers", "Travertine pinnacles", "Calcite speleothems", "Kimberlite diatremes"],
    "Quelles cheminées hydrothermales sous-marines précipitent d'abondants sulfures métalliques sombres au contact de l'eau abyssale glaciale ?",
    ["Les fumeurs noirs", "Les pinacles de travertin", "Les spéléothèmes de calcite", "Les diatrèmes de kimberlite"]],

  ["What chemical reaction involving ultramafic mantle peridotite and percolating seawater at slow-spreading ridges produces serpentine, magnetite, and hydrogen?",
    ["Serpentinization", "Carbonatization", "Silicification", "Chloritization"],
    "Quelle réaction chimique entre la péridotite mantellique et l'eau de mer sur les dorsales lentes produit de la serpentine, de la magnétite et de l'hydrogène ?",
    ["La serpentinisation", "La carbonatation", "La silicification", "La chloritisation"]],

  ["Which famous continental structure in eastern Africa demonstrates an active early stage of continental breakup that may eventually form a new ocean basin?",
    ["The East African Rift System", "The European Cenozoic Rift System", "The Basin and Range Province", "The Rio Grande Rift"],
    "Quelle structure continentale célèbre d'Afrique orientale illustre les premiers stades d'une rupture continentale pouvant former un océan futur ?",
    ["Le rift est-africain", "Le rift cénozoïque ouest-européen", "La province de Basin and Range", "Le rift du Rio Grande"]],

  ["What famous geological junction is formed in northeastern Africa where the Red Sea, the Gulf of Aden, and the East African Rift intersect?",
    ["The Afar Triple Junction", "The Mendocino Triple Junction", "The Queen Charlotte Junction", "The Macquarie Triple Junction"],
    "Quel carrefour tectonique remarquable du nord-est de l'Afrique réunit la mer Rouge, le golfe d'Aden et le rift est-africain ?",
    ["Le point triple de l'Afar", "Le point triple de Mendocino", "Le point triple de Queen Charlotte", "Le point triple de Macquarie"]],

  ["What is the deepest, most ancient, and most voluminous continental rift lake on Earth, situated within an active extensional basin in southern Siberia?",
    ["Lake Baikal", "Lake Tanganyika", "Lake Superior", "Lake Malawi"],
    "Quel est le lac de rift continental le plus profond, le plus ancien et le plus volumineux de la planète, situé dans le sud de la Sibérie ?",
    ["Le lac Baïkal", "Le lac Tanganyika", "Le lac Supérieur", "Le lac Malawi"]],

  ["What structural fault geometry dominates regions of active continental rifting and seafloor spreading under horizontal extensional stress?",
    ["Normal faulting with hanging wall displacement downward relative to footwall", "Reverse faulting with hanging wall displacement upward relative to footwall", "Pure strike-slip faulting with horizontal displacement along vertical fault planes", "Megathrust faulting along low-angle compressive subduction boundary zones"],
    "Quel type de faille géologique prédomine dans les zones de rift continental et de dorsales océaniques soumises à une extension tectonique ?",
    ["Des failles normales où le toit s'abaisse par rapport au mur sous l'effet de l'étirement", "Des failles inverses où le toit remonte sur le mur sous l'effet du raccourcissement", "Des failles de décrochement pur à déplacement horizontal le long d'un plan vertical", "Des failles de chevauchement mégathrust à faible pendage le long de plans compressifs"]],

  ["What geological term denotes an abandoned, sediment-filled rift arm of a triple junction that failed to develop into a fully spreading ocean basin?",
    ["An aulacogen", "A horst", "A graben", "A guyot"],
    "Quel terme géologique désigne la branche avortée et comblée de sédiments d'un point triple qui n'a pas abouti à l'ouverture d'un océan ?",
    ["Un aulacogène", "Un horst", "Un graben", "Un guyot"]],

  // --- 6. Convergent Boundaries, Subduction & Orogenesis (51-60) ---
  ["Which long volcanic mountain belt along western South America was produced by the ongoing subduction of the oceanic Nazca Plate?",
    ["The Andes", "The Alps", "The Urals", "The Atlas Mountains"],
    "Quelle chaîne montagneuse volcanique d'Amérique du Sud résulte de la subduction active de la plaque océanique de Nazca sous le continent ?",
    ["Les Andes", "Les Alpes", "L'Oural", "L'Atlas"]],

  ["Which western Pacific oceanic trench contains the deepest known point on Earth, plunging approximately eleven kilometers beneath sea level?",
    ["The Mariana Trench", "The Puerto Rico Trench", "The Kermadec Trench", "The Aleutian Trench"],
    "Quelle fosse océanique du Pacifique occidental abrite le point le plus profond connu sur Terre, atteignant environ onze kilomètres de profondeur ?",
    ["La fosse des Mariannes", "La fosse de Porto Rico", "La fosse des Kermadec", "La fosse des Aléoutiennes"]],

  ["What wedge-shaped structural feature accumulates in a subduction trench as pelagic sediments and trench fill are scraped off the descending plate?",
    ["An accretionary prism", "A back-arc spreading center", "A forearc volcanic caldera", "A passive continental shelf"],
    "Quelle structure géologique en biseau s'édifie au niveau d'une fosse lorsque les sédiments marins sont rabotés sur la plaque plongeante ?",
    ["Un prisme d'accrétion", "Un centre d'expansion arrière-arc", "Une caldeira volcanique d'avant-arc", "Un plateau continental passif"]],

  ["What term denotes a highly chaotic structural mixture of sheared tectonic blocks embedded in a pervasively deformed fine-grained matrix within subduction complexes?",
    ["A tectonic mélange", "A layered stratiform batholith", "A bedded evaporite package", "A flood basalt province"],
    "Quel terme désigne un ensemble rocheux hétérogène et chaotique de blocs cisaillés emballés dans une matrice déformée typique des prismes d'accrétion ?",
    ["Un mélange tectonique", "Un batholite stratiforme lité", "Un ensemble évaporitique stratifié", "Une province de trapps basaltiques"]],

  ["Which massive mountain range and elevated plateau resulted from the high-velocity continental collision between India and Eurasia over the last fifty million years?",
    ["The Himalayas and the Tibetan Plateau", "The Rocky Mountains and Colorado Plateau", "The Scandinavian Mountains and Baltic Shield", "The Zagros Mountains and Iranian Plateau"],
    "Quelle immense chaîne de montagnes et haut plateau résultent de la collision continentale entre l'Inde et l'Eurasie depuis cinquante millions d'années ?",
    ["L'Himalaya et le plateau tibétain", "Les montagnes Rocheuses et le plateau du Colorado", "Les Alpes scandinaves et le bouclier baltique", "Les monts Zagros et le plateau iranien"]],

  ["What structural boundary marks the zone where two colliding continental blocks have welded together, preserving traces of consumed ocean basins?",
    ["A suture zone", "A transform fault", "A pull-apart graben", "An oceanic fracture zone"],
    "Quelle cicatrice structurale marque la ligne de contact où deux masses continentales se sont soudées après fermeture d'un océan ?",
    ["Une zone de suture", "Une faille transformante", "Un graben d'effondrement", "Une zone de fracture océanique"]],

  ["What complete assemblage of obducted oceanic crust and upper mantle rocks preserved on land provides geologists direct access to ancient seafloor stratigraphy?",
    ["An ophiolite complex", "A kimberlite diatreme", "A layered pegmatite dike", "An anorthosite massif"],
    "Quel ensemble complet de roches de croûte océanique et de manteau supérieur charrié sur un continent permet d'étudier un ancien plancher océanique ?",
    ["Un complexe ophiolitique", "Un diatrème de kimberlite", "Un dyke de pegmatite litée", "Un massif d'anorthosite"]],

  ["Which desert region of the Arabian Peninsula hosts the Semail Ophiolite, widely regarded as the world's best-exposed intact slice of oceanic lithosphere?",
    ["Oman", "Yemen", "Jordan", "Qatar"],
    "Quelle région désertique de la péninsule Arabique abrite l'ophiolite de Semail, considérée comme la tranche de lithosphère océanique la mieux exposée au monde ?",
    ["Oman", "Le Yémen", "La Jordanie", "Le Qatar"]],

  ["What basin forms behind an active volcanic island arc when slab rollback induces extensional stress in the overriding lithosphere?",
    ["A back-arc basin", "A foreland flexural basin", "A continental rift valley", "An intracratonic sag basin"],
    "Quel type de bassin s'ouvre derrière un arc insulaire lorsque le recul du panneau plongeant engendre une extension de la plaque chevauchante ?",
    ["Un bassin arrière-arc", "Un bassin d'avant-pays flexural", "Un fossé de rift continental", "Un bassin d'affaissement intracratonique"]],

  ["What planar, dipping zone of intermediate-to-deep focus earthquakes defines the trajectory of a subducting slab sinking into the mantle?",
    ["The Wadati-Benioff zone", "The Gutenberg discontinuity", "The Mohorovičić boundary", "The Lehman seismic zone"],
    "Quelle zone plane inclinée de séismes intermédiaires et profonds matérialise le plongement d'une plaque océanique dans le manteau terrestre ?",
    ["La zone de Wadati-Benioff", "La discontinuité de Gutenberg", "La limite de Mohorovičić", "La zone sismique de Lehmann"]],

  // --- 7. Transform Faults & Structural Fault Geometries (61-70) ---
  ["Which prominent transform fault in California accommodates right-lateral strike-slip motion between the Pacific and North American tectonic plates?",
    ["The San Andreas Fault", "The Cascadia Fault", "The Wasatch Fault", "The New Madrid Fault"],
    "Quelle célèbre faille transformante de Californie accommode le décrochement dextre entre les plaques Pacifique et nord-américaine ?",
    ["La faille de San Andreas", "La faille de Cascadia", "La faille de Wasatch", "La faille de New Madrid"]],

  ["What term defines a strike-slip fault across which features on the opposite side appear displaced to the right from an observer's perspective?",
    ["Dextral or right-lateral strike-slip", "Sinistral or left-lateral strike-slip", "Normal down-dip detachment", "Reverse up-dip thrust"],
    "Comment qualifie-t-on un décrochement où le compartiment opposé à un observateur semble s'être déplacé vers la droite ?",
    ["Un décrochement dextre", "Un décrochement senestre", "Un détachement normal", "Un chevauchement inverse"],
    ],

  ["Which major continental strike-slip fault in Turkey has produced a systematic westward cascade of devastating destructive earthquakes throughout the 20th century?",
    ["The North Anatolian Fault", "The East Anatolian Fault", "The Dead Sea Transform", "The Hellenic Arc Fault"],
    "Quelle grande faille décrochante de Turquie a généré une cascade méthodique de séismes destructeurs se propageant vers l'ouest au XXe siècle ?",
    ["La faille nord-anatolienne", "La faille est-anatolienne", "La faille du Levant", "La faille de l'arc hellénique"]],

  ["What is the fundamental mechanical difference between an oceanic transform fault and the fracture zone that extends beyond it into the plate interior?",
    ["Transform faults actively accommodate opposite relative motion between offset ridge segments, whereas fracture zones are seismically inactive fossil traces", "Transform faults are entirely volcanic spreading centers, whereas fracture zones are deep compressive subduction trenches", "Transform faults only occur on dry continental landmasses, whereas fracture zones exist exclusively in the abyssal oceanic basins", "Transform faults have zero detectable seismic activity, whereas fracture zones generate the largest shallow earthquakes on Earth"],
    "Quelle est la différence mécanique clé entre une faille transformante océanique et la zone de fracture qui la prolonge ?",
    ["La faille transformante est un décrochement actif à mouvements opposés, alors que la zone de fracture est une cicatrice fossile inactive", "La faille transformante est une dorsale volcanique active, tandis que la zone de fracture est une fosse de subduction compressive", "La faille transformante n'apparaît que sur les continents émergés, tandis que la zone de fracture n'existe que dans les plaines abyssales", "La faille transformante est totalement asismique, tandis que la zone de fracture génère les séismes superficiels les plus violents du globe"]],

  ["What structural depression or water body commonly forms at a releasing bend along a strike-slip fault system where local transtension occurs?",
    ["A pull-apart basin or sag pond", "A push-up mountain pressure ridge", "An obducted ophiolite massif", "A deep volcanic caldron"],
    "Quel relief en creux ou plan d'eau se développe couramment au niveau d'un coude extensif le long d'une faille de décrochement ?",
    ["Un bassin de pull-apart ou mare d'affaissement", "Une ride de pression ou bourrelet de compression", "Un massif ophiolitique obducté", "Une caldeira volcanique d'effondrement"]],

  ["What topographic ridge or elevated highland structure develops at a restraining bend along a strike-slip fault where local transpression occurs?",
    ["A push-up pressure ridge", "A graben lake basin", "An oceanic spreading center", "A collapsed caldera depression"],
    "Quel relief montagneux surélevé se forme au niveau d'un coude compressif le long d'une faille de décrochement soumise à une transpression ?",
    ["Une ride de pression ou relief de compression", "Un lac de graben d'effondrement", "Un centre d'accrétion océanique", "Une dépression de caldeira effondrée"]],

  ["Which major transform fault system traverses the South Island of New Zealand, accommodating oblique right-lateral motion between Pacific and Australian plates?",
    ["The Alpine Fault", "The Marlborough Fault", "The Wellington Fault", "The Hope Fault"],
    "Quelle grande faille transformante traverse l'île du Sud de la Nouvelle-Zélande, accommodant un décrochement oblique dextre entre deux plaques ?",
    ["La faille alpine", "La faille de Marlborough", "La faille de Wellington", "La faille de Hope"]],

  ["What type of fault is formed when horizontal extension causes the hanging wall block to slip vertically downward relative to the footwall block?",
    ["A normal fault", "A reverse fault", "A strike-slip fault", "A thrust fault"],
    "Quel type de faille se produit lorsqu'une extension horizontale amène le toit à glisser vers le bas par rapport au mur ?",
    ["Une faille normale", "Une faille inverse", "Une faille de décrochement", "Une faille de chevauchement"]],

  ["What term defines a compressional dip-slip fault having a shallow dip angle of less than 45 degrees, where the hanging wall is pushed over the footwall?",
    ["A thrust fault", "A normal detachment", "A strike-slip fault", "A vertical transform fault"],
    "Comment nomme-t-on une faille compressive de faible inclinaison, inférieure à 45 degrés, où le compartiment supérieur chevauche le compartiment inférieur ?",
    ["Une faille de chevauchement", "Un détachement normal", "Une faille de décrochement", "Une faille transformante verticale"]],

  ["What term describes an earthquake fault that ruptures and accumulates slip at depth without creating a visible surface rupture scarp, like the 1994 Northridge event?",
    ["A blind thrust fault", "An exposed surface fault", "A vertical tension joint", "A transcurrent shear zone"],
    "Comment qualifie-t-on une faille sismique compressive qui rompt en profondeur sans laisser d'escarpement visible en surface, comme à Northridge en 1994 ?",
    ["Une faille aveugle de chevauchement", "Une faille superficielle à rupture de surface", "Une diaclase verticale de tension", "Une zone de cisaillement ductile"]],

  // --- 8. Seismic Waves, Shadow Zones & Earth's Deep Interior (71-80) ---
  ["Which category of seismic body waves travels fastest through Earth and propagates by compressing and dilating rock parallel to wave propagation?",
    ["Compressional primary P-waves", "Transverse secondary S-waves", "Retrograde surface Rayleigh waves", "Transverse surface Love waves"],
    "Quelle catégorie d'ondes sismiques de volume voyage le plus rapidement et propage des compressions et dilatations parallèles à sa direction ?",
    ["Les ondes P de compression primaire", "Les ondes S transversales secondaires", "Les ondes de surface rétrogrades de Rayleigh", "Les ondes de surface transversales de Love"]],

  ["Why are secondary shear S-waves physically incapable of propagating through Earth's liquid outer core?",
    ["Fluids have zero shear modulus and cannot support or transmit transverse shear stress", "Fluids absorb acoustic wave energy much faster than solid silicate rocks", "The outer core temperature exceeds the theoretical maximum threshold for wave transmission", "The geomagnetic field of the liquid core acts as an impassable reflective electromagnetic barrier"],
    "Pourquoi les ondes secondaires de cisaillement S sont-elles incapables de se propager à travers le noyau externe liquide de la Terre ?",
    ["Les fluides possèdent un module de cisaillement nul et ne peuvent pas transmettre d'efforts transversaux", "Les fluides absorbent l'énergie des ondes acoustiques infiniment plus vite que les silicates solides", "La température du noyau dépasse le seuil thermodynamique maximal théorique de propagation des ondes", "Le champ géomagnétique généré par le noyau liquide agit comme un écran électromagnétique infranchissable"]],

  ["What type of seismic surface wave causes retrograde elliptical ground motion in a vertical plane oriented along the direction of propagation?",
    ["Rayleigh waves", "Love waves", "Compressional P-waves", "Converted S-waves"],
    "Quel type d'onde sismique de surface engendre un mouvement de roulement elliptique rétrograde du sol dans le plan vertical de propagation ?",
    ["Les ondes de Rayleigh", "Les ondes de Love", "Les ondes P de compression", "Les ondes S converties"]],

  ["Which seismic surface wave produces purely horizontal transverse shearing ground motion perpendicular to the direction of propagation, without any vertical displacement?",
    ["Love waves", "Rayleigh waves", "Direct P-waves", "Refracted PKP-waves"],
    "Quelle onde sismique de surface provoque un mouvement de cisaillement purement horizontal et transversal, sans aucune composante verticale ?",
    ["Les ondes de Love", "Les ondes de Rayleigh", "Les ondes P directes", "Les ondes PKP réfractées"]],

  ["What is the typical ratio between the propagation velocities of seismic P-waves and S-waves in common crustal silicate rocks?",
    ["P-waves travel approximately one point seven times faster than S-waves", "S-waves travel roughly two to three times faster than P-waves", "P-waves and S-waves travel at strictly identical propagation speeds", "P-waves travel roughly ten times slower than transverse S-waves"],
    "Quel est le rapport moyen entre la vitesse de propagation des ondes P et celle des ondes S dans les roches silicatées de la croûte ?",
    ["Les ondes P se déplacent environ une virgule sept fois plus vite que les ondes S", "Les ondes S se déplacent deux à trois fois plus rapidement que les ondes P", "Les ondes P et les ondes S se propagent à des vitesses rigoureusement identiques", "Les ondes P se déplacent dix fois plus lentement que les ondes transversales S"]],

  ["What physical refraction phenomenon creates the prominent P-wave shadow zone observed on Earth's surface between roughly 104 and 140 degrees from an epicenter?",
    ["P-waves refract sharply downward upon entering the liquid outer core because its acoustic velocity drops abruptly", "P-waves reflect entirely off the Moho discontinuity back toward the surface without penetrating deeper", "The mantle absorbs all longitudinal elastic wave energy through high-temperature viscoelastic damping", "P-waves become completely polarized into transverse Love waves upon traversing the mid-mantle transition zone"],
    "Quel phénomène de réfraction crée la zone d'ombre sismique des ondes P observée entre environ 104 et 140 degrés de l'épicentre ?",
    ["Les ondes P subissent une forte réfraction vers le bas en entrant dans le noyau externe liquide dont la vitesse est plus faible", "Les ondes P se réfléchissent totalement sur le Moho sans jamais pénétrer dans les profondeurs du manteau", "Le manteau absorbe l'intégralité de l'énergie des ondes par un amortissement viscoélastique thermique", "Les ondes P se transforment spontanément en ondes de Love horizontales en franchissant la zone de transition"]],

  ["Which Danish seismologist discovered Earth's solid inner core in 1936 by identifying weak seismic P-wave reflections on seismograms from deep earthquakes?",
    ["Inge Lehmann", "Beno Gutenberg", "Andrija Mohorovičić", "Harold Jeffreys"],
    "Quelle sismologue danoise a découvert le noyau interne solide de la Terre en 1936 en analysant de faibles réflexions d'ondes P sur des sismogrammes ?",
    ["Inge Lehmann", "Beno Gutenberg", "Andrija Mohorovičić", "Harold Jeffreys"]],

  ["Which Croatian meteorologist and seismologist discovered the boundary separating Earth's crust from the underlying mantle in 1909?",
    ["Andrija Mohorovičić", "Beno Gutenberg", "Richard Dixon Oldham", "Charles Richter"],
    "Quel géophysicien croate a découvert en 1909 la discontinuité fondamentale séparant la croûte terrestre du manteau sous-jacent ?",
    ["Andrija Mohorovičić", "Beno Gutenberg", "Richard Dixon Oldham", "Charles Richter"]],

  ["What seismological discontinuity marks the sharp physical boundary between the silicate mantle and the metallic liquid outer core at roughly 2,900 km depth?",
    ["The Gutenberg discontinuity", "The Mohorovičić discontinuity", "The Conrad discontinuity", "The Lehmann discontinuity"],
    "Quelle discontinuité sismologique marque la frontière physique nette entre le manteau silicaté et le noyau externe métallique à 2 900 km de profondeur ?",
    ["La discontinuité de Gutenberg", "La discontinuité de Mohorovičić", "La discontinuité de Conrad", "La discontinuité de Lehmann"]],

  ["How does a standard three-component modern broadband seismometer measure ground motion during an earthquake?",
    ["It records translational movements along three mutually orthogonal spatial axes: vertical, north-south, and east-west", "It measures high-frequency air pressure variations generated across three acoustic microphone channels", "It tracks continuous electrical conductivity changes across three deep borehole fluid reservoirs", "It records optical polarization shifts in three laser beams passing through atmospheric moisture"],
    "Comment un sismomètre moderne à trois composantes enregistre-t-il les mouvements du sol lors d'un séisme ?",
    ["Il enregistre les mouvements du sol selon trois axes spatiaux orthogonaux : vertical, nord-sud et est-ouest", "Il mesure les variations de pression acoustique de l'air ambiant à travers trois microphones directionnels", "Il détecte les variations de conductivité électrique de la nappe phréatique dans trois forages profonds", "Il enregistre les modifications de polarisation de trois faisceaux laser traversant la vapeur d'eau atmosphérique"]],

  // --- 9. Rupture Mechanics, Friction & Deep Seismicity (81-90) ---
  ["What cornerstone theory of earthquake rupture was formulated by Harry Fielding Reid after examining displacements from the 1906 San Francisco earthquake?",
    ["The elastic rebound theory", "The brittle fracturing hypothesis", "The viscous creeping model", "The volcanic explosion theory"],
    "Quelle théorie fondamentale de la genèse des séismes Harry Fielding Reid a-t-il formulée après le séisme de 1906 à San Francisco ?",
    ["La théorie du rebond élastique", "L'hypothèse de fracturation fragile", "Le modèle du fluage visqueux", "La théorie de l'explosion volcanique"]],

  ["What is the precise structural distinction between an earthquake's hypocenter and its epicenter?",
    ["The hypocenter is the subsurface point where fault rupture initiates, whereas the epicenter is the surface geographic point directly above it", "The hypocenter is located on Earth's surface, whereas the epicenter represents the deepest point of fault slip in the mantle", "The hypocenter measures the qualitative damage of shaking, whereas the epicenter calculates total radiated seismic energy", "The hypocenter marks where fault slip halts, whereas the epicenter denotes where ground shaking duration is longest"],
    "Quelle est la distinction géométrique exacte entre l'hypocentre et l'épicentre d'un séisme ?",
    ["L'hypocentre est le point souterrain où débute la rupture, alors que l'épicentre est le point en surface situé directement à sa verticale", "L'hypocentre se trouve à la surface du sol, tandis que l'épicentre correspond au foyer le plus profond dans le manteau", "L'hypocentre quantifie les dégâts matériels en surface, tandis que l'épicentre mesure l'énergie sismique totale libérée", "L'hypocentre indique le point où la rupture s'arrête, tandis que l'épicentre marque l'endroit où les secousses durent le plus longtemps"]],

  ["What term defines locked, high-friction frictional patches along a fault plane that resist slip until they fail catastrophically during an earthquake?",
    ["Asperities", "Slickensides", "Fault scarps", "Mylonites"],
    "Quel terme désigne les zones rugueuses bloquées d'un plan de faille qui accumulent les contraintes avant de rompre brutalement lors d'un séisme ?",
    ["Des aspérités", "Des stries de friction", "Des escarpements de faille", "Des mylonites"]],

  ["In the framework of rate-and-state friction, which friction regime promotes unstable stick-slip motion and dynamic earthquake rupture nucleation?",
    ["Velocity-weakening friction", "Velocity-strengthening friction", "Hydrodynamic film lubrication", "Constant Coulomb friction"],
    "Dans la théorie du frottement dépendant de la vitesse et de l'état, quel régime favorise le glissement instable et le déclenchement d'un séisme ?",
    ["Le frottement à affaiblissement de vitesse", "Le frottement à renforcement de vitesse", "La lubrification hydrodynamique parfaite", "Le frottement de Coulomb rigoureusement constant"]],

  ["What complex seismic phenomenon observed in subduction zones involves slow aseismic fault slip accompanied by persistent non-volcanic tremor?",
    ["Episodic Tremor and Slip", "Megathrust catastrophic rupture", "Coulomb triggering cascade", "Explosive liquefaction slip"],
    "Quel phénomène complexe observé dans les zones de subduction associe un glissement asismique lent à des trémors sismiques non volcaniques ?",
    ["Le glissement et tremblement épisodiques", "La rupture mégathrust catastrophique", "La cascade de déclenchement de Coulomb", "Le glissement par liquéfaction explosive"]],

  ["What graphical stereographic representation featuring dark and light quadrants is used by seismologists to show fault orientation and slip direction?",
    ["A focal mechanism beach ball diagram", "A Mohr circle of shear stress", "A Ternary mineral phase diagram", "A Gutenberg-Richter recurrence chart"],
    "Quel diagramme stéréographique en forme de ballon de plage bicolore permet d'illustrer la géométrie et la cinématique d'un foyer sismique ?",
    ["Un diagramme de mécanisme au foyer", "Un cercle de Mohr des contraintes", "Un diagramme de phases minérales ternaire", "Un graphique de récurrence de Gutenberg-Richter"]],

  ["In a focal mechanism beach ball diagram, what physical first motion is indicated at seismograph stations located within the dark shaded quadrants?",
    ["Compressional first motion with ground displacement directed away from the earthquake hypocenter", "Dilatational first motion with ground displacement directed toward the earthquake hypocenter", "Purely clockwise horizontal rotational vortex motion without translational displacement", "Zero detectable seismic arrival due to complete destructive wave interference"],
    "Dans un mécanisme au foyer, que révèle un premier mouvement enregistré dans les quadrants sombres d'un diagramme en ballon de plage ?",
    ["Une onde de compression initiale repoussant le sol vers l'extérieur du foyer", "Une onde de dilatation initiale attirant le sol vers l'intérieur du foyer", "Un mouvement de rotation horizontal dans le sens horaire sans aucune translation", "Une absence complète d'arrivée d'ondes due à une interférence destructive totale"]],

  ["Which tectonic plate boundary setting is the exclusive host of the planet's most immense megathrust earthquakes?",
    ["Convergent subduction interfaces where an oceanic plate slides beneath an overriding plate", "Divergent mid-ocean ridge crests where new oceanic crust is generated continuously", "Continental strike-slip faults where plates slide horizontally past one another", "Intraplate continental cratons situated far from active plate boundary margins"],
    "Quel contexte tectonique constitue le foyer exclusif des séismes mégathrust les plus gigantesques de la planète ?",
    ["Les zones de subduction convergente où une plaque océanique plonge sous une plaque chevauchante", "Les crêtes des dorsales médio-océaniques où la nouvelle croûte se forme en continu", "Les failles transformantes continentales où les blocs coulissent horizontalement", "Les cratons continentaux stables situés loin des bordures de plaques actives"]],

  ["Which earthquake was the most powerful ever instrumentally recorded on Earth, occurring on May 22, 1960?",
    ["The Great Chilean Valdivia earthquake with moment magnitude approximately nine point five", "The Great Alaska Prince William Sound earthquake with moment magnitude nine point two", "The Indian Ocean Sumatra-Andaman earthquake with moment magnitude nine point one", "The Great East Japan Tohoku earthquake with moment magnitude nine point zero"],
    "Quel séisme a été le plus puissant jamais enregistré par des instruments de mesure, survenu le 22 mai 1960 ?",
    ["Le séisme de Valdivia au sud du Chili d'une magnitude de moment d'environ neuf virgule cinq", "Le séisme de Prince William Sound en Alaska d'une magnitude de moment de neuf virgule deux", "Le séisme de Sumatra dans l'océan Indien d'une magnitude de moment de neuf virgule un", "Le séisme de Tohoku au Japon d'une magnitude de moment de neuf virgule zéro"]],

  ["What geophysical mechanism explains how stress changes caused by a major rupture can bring neighboring fault segments closer to failure?",
    ["Coulomb stress transfer", "Seismic wave dispersion", "Viscous mantle relaxation", "Isostatic rebound adjustment"],
    "Quel mécanisme géophysique explique comment la variation des contraintes après une rupture majeure rapproche les failles voisines de la rupture ?",
    ["Le transfert de contrainte de Coulomb", "La dispersion des ondes sismiques", "La relaxation visqueuse du manteau", "L'ajustement par rebond isostatique"]],

  // --- 10. Magnitude Scales, Seismic Hazards & Secondary Effects (91-100) ---
  ["How is the physical scalar seismic moment of an earthquake rupture fundamentally computed from fault source parameters?",
    ["By multiplying the shear modulus of the host rock by the ruptured fault area and the average slip distance", "By dividing peak ground acceleration by the total duration of recorded seismic shaking at an epicenter", "By multiplying epicentral distance by the peak amplitude recorded on a Wood-Anderson seismograph", "By subtracting body wave magnitude from surface wave magnitude across global seismic stations"],
    "Comment le moment sismique scalaire d'une rupture est-il calculé à partir des paramètres physiques de la faille ?",
    ["En multipliant le module de cisaillement de la roche par la surface rompue et le déplacement moyen sur la faille", "En divisant l'accélération maximale du sol par la durée totale des secousses enregistrées à l'épicentre", "En multipliant la distance épicentrale par l'amplitude maximale mesurée sur un sismographe de Wood-Anderson", "En soustrayant la magnitude des ondes de volume de la magnitude des ondes de surface à l'échelle planétaire"]],

  ["Why did seismologists Thomas Hanks and Hiroo Kanamori establish the Moment Magnitude Scale in 1979?",
    ["Because traditional magnitude scales like local Richter magnitude saturated and failed to measure great earthquakes", "Because Richter magnitude was based exclusively on subjective human observations of building collapse", "Because older scales could only record earthquakes occurring at depths greater than five hundred kilometers", "Because global satellite telemetry required an acoustic frequency-based scale rather than ground displacement"],
    "Pourquoi les sismologues Thomas Hanks et Hiroo Kanamori ont-ils introduit l'échelle de magnitude de moment en 1979 ?",
    ["Parce que les échelles traditionnelles comme celle de Richter saturaient et sous-estimaient les séismes géants", "Parce que l'échelle de Richter reposait exclusivement sur des témoignages visuels de destructions", "Parce que les anciennes échelles ne pouvaient mesurer que les foyers situés à plus de 500 km de profondeur", "Parce que la télémétrie spatiale exigeait une mesure basée sur les fréquences acoustiques de l'air"]],

  ["On the moment magnitude scale, roughly how much more energy is radiated by an earthquake with each full integer increase in magnitude?",
    ["Approximately thirty-two times more energy", "Approximately ten times more energy", "Exactly two times more energy", "Approximately one hundred times more energy"],
    "Sur l'échelle de magnitude de moment, quel facteur d'augmentation de l'énergie libérée correspond à une hausse d'une unité de magnitude ?",
    ["Environ trente-deux fois plus d'énergie", "Environ dix fois plus d'énergie", "Exactement deux fois plus d'énergie", "Environ cent fois plus d'énergie"]],

  ["What standardized scale assesses the qualitative shaking intensity and structural destruction of an earthquake at specific locations?",
    ["The Modified Mercalli Intensity Scale", "The Richter Local Magnitude Scale", "The Moment Magnitude Scale", "The Saffir-Simpson Hurricane Scale"],
    "Quelle échelle standardisée évalue l'intensité des secousses et les dégâts occasionnés par un séisme en un lieu géographique donné ?",
    ["L'échelle d'intensité de Mercalli modifiée", "L'échelle de magnitude locale de Richter", "L'échelle de magnitude de moment", "L'échelle des ouragans de Saffir-Simpson"]],

  ["What geotechnical hazard occurs when water-saturated granular sediment temporarily loses shear resistance and behaves as a fluid during shaking?",
    ["Soil liquefaction", "Pyroclastic surging", "Debris avalanche", "Mud diapirism"],
    "Quel risque géotechnique survient lorsque des sédiments sableux gorgés d'eau perdent toute résistance et se comportent comme un liquide sous les secousses ?",
    ["La liquéfaction des sols", "Une déferlante pyroclastique", "Une avalanche de débris", "Un diapirisme sédimentaire"]],

  ["What primary physical mechanism triggers a catastrophic transoceanic tsunami during a major subduction megathrust earthquake?",
    ["Rapid vertical displacement of the oceanic seafloor uplifting or dropping the overlying water column", "Extreme horizontal acoustic friction heating ocean bottom water to instantaneous steam explosion", "Submarine electrical currents shocking the water column into localized sonic resonance waves", "Rapid atmospheric pressure dropping following instantaneous coastal fault zone displacement"],
    "Quel mécanisme physique déclenche un tsunami dévastateur lors d'un grand séisme de subduction mégathrust ?",
    ["Le déplacement vertical brutal du plancher océanique qui soulève ou affaisse la colonne d'eau sus-jacente", "La friction acoustique extrême qui vaporise instantanément l'eau abyssale en un jet de vapeur sous pression", "Des courants électriques sous-marins induisant une onde de résonance acoustique destructrice dans l'océan", "Une chute brutale de la pression atmosphérique consécutive à l'ouverture de fissures en bord de mer"]],

  ["How do modern Earthquake Early Warning systems provide precious seconds of advance alert before destructive shaking strikes a populated area?",
    ["They detect initial, fast-traveling P-waves near the epicenter to transmit automated radio and network alerts ahead of slower, destructive shear waves", "They rely on trained animal behavioral sensors that detect impending fault slip several hours in advance of rock failure", "They monitor subterranean infrared thermal anomalies that precede major fault slip by several days", "They detect minute tidal gravity fluctuations that reliably trigger all tectonic plate boundary ruptures"],
    "Comment les systèmes d'alerte précoce fournissent-ils de précieuses secondes de préavis avant l'arrivée des secousses destructrices ?",
    ["Ils détectent les ondes P rapides au voisinage de l'épicentre pour alerter avant l'arrivée des ondes S destructrices", "Ils analysent le comportement anormal des animaux dressés qui anticipent les séismes plusieurs heures à l'avance", "Ils surveillent les émissions thermiques infrarouges souterraines qui précèdent la rupture de quelques jours", "Ils détectent les micro-variations de marée gravitationnelle qui déclenchent infailliblement les grands séismes"]],

  ["What seismological concept identifies an active fault segment that has not generated a major expected earthquake for an unusually prolonged period?",
    ["A seismic gap", "A blind asperity", "A creeping detachment", "A rupture termination"],
    "Quel concept sismologique désigne un segment de faille active n'ayant pas produit de grand séisme attendu depuis une période anormalement longue ?",
    ["Une lacune sismique", "Une aspérité aveugle", "Un détachement en fluage", "Une terminaison de rupture"]],

  ["What modern industrial operation has been conclusively identified as the primary driver of induced seismicity in intraplate regions such as Oklahoma?",
    ["Deep subsurface injection of large volumes of oil and gas production wastewater into disposal wells", "Surface strip mining and quarrying of massive granite and limestone aggregate deposits", "Vibrational ground resonance caused by the operation of heavy industrial wind turbine farms", "The extraction of shallow groundwater aquifers for extensive agricultural irrigation"],
    "Quelle activité industrielle est la cause première de la sismicité induite observée dans des régions intraplaques comme l'Oklahoma ?",
    ["L'injection souterraine profonde d'eaux usées de l'industrie pétrolière et gazière dans des puits d'évacuation", "L'extraction minière de surface à ciel ouvert d'immenses volumes de roches et de granulats", "Les vibrations mécaniques transmises au sous-sol par les grands parcs d'éoliennes terrestres", "Le pompage modéré des nappes phréatiques superficielles destinées à l'irrigation agricole"]],

  ["What phenomenon causes earthquake shaking to become significantly stronger and longer-lasting in unconsolidated sediment basins compared to bedrock?",
    ["Site amplification", "Seismic attenuation", "Acoustic levitation", "Viscous absorption"],
    "Quel phénomène amplifie l'amplitude et prolonge la durée des secousses sismiques dans un bassin sédimentaire meuble par rapport au substratum rocheux ?",
    ["L'amplification de site", "L'atténuation sismique", "La lévitation acoustique", "L'absorption visqueuse"]]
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
if (enPct > 35 || frPct > 35) throw new Error('Answer-length bias exceeds 35%; rebalance distractors');
if (enPct < 10 || frPct < 10) throw new Error('Correct option almost never longest; vary lengths');

const quiz = {
  name: 'Plate Tectonics & Seismic Activity',
  nameFr: 'Tectonique des Plaques et Séismes',
  slug: SLUG,
  category: 'science',
  tags: ['geology', 'geophysics', 'earth-science', 'seismology'],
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

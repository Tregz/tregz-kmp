const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'general-and-special-relativity';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Section 1: Foundations of Special Relativity & The Speed of Light (Q1 - Q13) ---
  ["What surprising result did the 1887 Michelson-Morley experiment obtain when attempting to detect Earth's motion through the luminiferous aether?",
    ["No fringe shift, demonstrating the absence of an aether wind", "A constant phase displacement confirming the stationary drag hypothesis", "A rotational shift proportional to Earth's orbital velocity around the Sun", "Complete destructive interference of all split light beams across the apparatus"],
    "Quel résultat surprenant l'expérience de Michelson-Morley de 1887 a-t-elle obtenu en tentant de mesurer le mouvement de la Terre par rapport à l'éther luminifère ?",
    ["Aucun déplacement de franges, démontrant l'absence de vent d'éther", "Un décalage constant confirmant l'hypothèse de l'entraînement stationnaire", "Une déviation angulaire proportionnelle à la vitesse orbitale de la Terre", "Une interférence destructive totale de tous les faisceaux lumineux dans l'appareil"]],

  ["What is the first postulate of Einstein's special theory of relativity introduced in 1905?",
    ["The laws of physics are identical in all inertial reference frames", "Gravitational acceleration is completely identical to mechanical acceleration", "The speed of light varies inversely with the surrounding gravitational potential", "Time flows uniformly and identically across all possible coordinate systems"],
    "Quel est le premier postulat de la relativité restreinte énoncé par Albert Einstein en 1905 ?",
    ["Les lois de la physique sont identiques dans tous les référentiels inertiels", "L'accélération gravitationnelle est rigoureusement équivalente à l'accélération mécanique d'un référentiel", "La vitesse de la lumière varie en fonction inverse du potentiel gravitationnel régnant dans le milieu local", "Le temps s'écoule de manière absolue, immuable et parfaitement uniforme pour tous les observateurs de l'univers"]],

  ["What is the second postulate of special relativity regarding the speed of light in vacuum?",
    ["Light propagates at a constant speed c independent of the state of motion of the emitting body", "The speed of light increases linearly when moving toward an approaching radiation source in space", "Light propagates faster when travelling parallel to the net cosmic microwave background dipole flow", "The speed of light depends strictly on the frequency and intrinsic quantum energy of emitted photons"],
    "Quel est le second postulat de la relativité restreinte concernant la vitesse de la lumière dans le vide ?",
    ["La lumière se propage à une vitesse constante c indépendamment du mouvement de la source", "La vitesse de la lumière augmente linéairement lorsque l'on s'approche de la source émettrice", "La lumière se propage plus rapidement dans le sens du fond diffus cosmologique", "La vitesse de la lumière dépend étroitement de la longueur d'onde du rayonnement émis"]],

  ["Why were Maxwell's equations of electromagnetism incompatible with classical Galilean relativity?",
    ["Maxwell's equations predict an invariant speed of light, which breaks under Galilean velocity addition", "Maxwell's equations require an absolute mechanical reference frame pinned to the center of mass of the Sun", "Classical mechanics assumes that electrostatic attraction does not generate magnetic vector potentials", "Galilean relativity only applies to particles with nonzero rest mass and cannot describe wave propagation"],
    "Pourquoi les équations de l'électromagnétisme de Maxwell étaient-elles incompatibles avec la relativité galiléenne classique ?",
    ["Les équations de Maxwell prédisent une vitesse invariante incompatible avec la loi d'addition galiléenne", "Les équations de Maxwell imposent un référentiel mécanique absolu fixé au centre de masse du Soleil", "La mécanique classique suppose que l'attraction électrostatique ne génère aucun champ magnétique induit", "La relativité galiléenne ne s'applique qu'aux particules massiques et exclut la propagation ondulatoire"]],

  ["Under which mathematical group of coordinate transformations are the laws of classical Newtonian mechanics invariant?",
    ["The Galilean group of transformations", "The Poincaré group of spacetime isometries", "The Lorentz group of hyperbolic rotations", "The conformal group of scale transformations"],
    "Sous quel groupe mathématique de transformations les lois de la mécanique newtonienne sont-elles invariantes ?",
    ["Le groupe de Galilée pour les repères en translation rectiligne uniforme", "Le groupe de Poincaré des isométries de l'espace-temps à quatre dimensions", "Le groupe de Lorentz des rotations hyperboliques spatiotemporelles", "Le groupe conforme préservant les rapports d'angles à toutes les échelles"]],

  ["Since 1983, how is the speed of light in vacuum c defined in the International System of Units?",
    ["An exact defined constant of two hundred and ninety-nine million seven hundred and ninety-two thousand four hundred and fifty-eight metres per second", "An empirical physical measurement derived annually from high-precision optical frequency combs and atomic fountain cesium clock interferometry", "An approximate average value adjusted continuously for local gravitational and terrestrial rotational fluctuations around the geoid", "A variable astronomical quantity derived from periodic planetary radar timing measurements of the astronomical unit across the solar system"],
    "Depuis 1983, comment la vitesse de la lumière dans le vide c est-elle définie dans le Système international d'unités ?",
    ["Une constante exacte fixée à deux cent quatre-vingt-dix-neuf millions sept cent quatre-vingt-douze mille quatre cent cinquante-huit mètres par seconde", "Une mesure physique expérimentale déduite annuellement par peignes de fréquences optiques et interférométrie sur fontaines d'atomes de césium", "Une moyenne statistique ajustée en continu selon les fluctuations locales du potentiel gravitationnel et de la rotation de la Terre", "Une valeur variable calculée à partir des mesures radar régulières de la distance Terre-Soleil et des éphémérides de l'unité astronomique"]],

  ["What ad hoc physical hypothesis did Hendrik Lorentz and George FitzGerald propose to explain the null result of the Michelson-Morley experiment?",
    ["Moving bodies undergo physical contraction along their direction of motion through the aether", "The aether is completely dragged along by Earth's atmosphere without any relative slippage", "Light loses kinetic energy and slows down when travelling against the gravitational field", "Interferometer mirrors expand transversely due to the pressure of ambient electromagnetic radiation"],
    "Quelle hypothèse physique ad hoc Hendrik Lorentz et George FitzGerald ont-ils formulée pour tenter d'expliquer l'absence de signal dans l'expérience de Michelson-Morley ?",
    ["Les corps en mouvement subissent une contraction mécanique le long de leur trajectoire dans l'éther", "L'éther luminifère est totalement entraîné par l'atmosphère terrestre sans aucun glissement relatif", "La lumière perd de l'énergie et ralentit lorsqu'elle se déplace contre le champ gravitationnel", "Les miroirs de l'interféromètre se dilatent perpendiculairement sous la pression de radiation"]],

  ["What crucial concept regarding the synchronization of distant clocks with light signals did Henri Poincaré describe prior to 1905?",
    ["The relativity of simultaneity established by light signal exchanges", "The existence of an absolute cosmic time measured by stellar rotation", "The instantaneous transmission of gravitational signals through the vacuum", "The infinite speed of electromagnetic waves in unperturbed cosmic space"],
    "Quel concept fondamental concernant la synchronisation des horloges par signaux lumineux Henri Poincaré a-t-il explicité avant 1905 ?",
    ["La relativité de la simultanéité définie par des échanges de signaux lumineux", "L'existence d'un temps cosmique universel mesuré par la rotation des étoiles", "La transmission instantanée des interactions gravitationnelles à travers le vide spatial", "La propagation à vitesse infinie des ondes électromagnétiques dans l'espace pur"]],

  ["What did Hippolyte Fizeau's 1851 experiment measuring the speed of light in flowing water demonstrate?",
    ["Light is partially dragged by moving water in accordance with Fresnel's dragging coefficient, later explained by relativistic velocity addition", "Light is completely dragged by moving fluid columns, attaining a laboratory velocity equal to the sum of c and the liquid flow velocity", "The speed of light in water is entirely independent of fluid motion, disproving every hydrodynamic ether hypothesis in classical physics", "Moving fluid induces complete internal reflection and destructive interference that totally prevents light transmission through the tube"],
    "Qu'a démontré l'expérience historique d'Hippolyte Fizeau en 1851 mesurant la vitesse de la lumière dans de l'eau en écoulement ?",
    ["La lumière est partiellement entraînée par l'eau selon le coefficient de Fresnel, expliqué par la composition relativiste des vitesses", "La lumière est totalement entraînée par le fluide en déplacement, atteignant dans le laboratoire la vitesse de la lumière plus celle du courant", "La vitesse de la lumière dans l'eau est strictement indépendante de tout mouvement du liquide, réfutant toute théorie d'entraînement de l'éther", "L'eau en circulation engendre une réflexion totale interne et des interférences destructives empêchant la propagation du faisceau lumineux"]],

  ["What was the original German title of Albert Einstein's 1905 paper introducing special relativity?",
    ["Zur Elektrodynamik bewegter Körper", "Die Grundlage der allgemeinen Relativitätstheorie", "Über die von der molekularkinetischen Theorie der Wärme geforderte Bewegung von in ruhenden Flüssigkeiten suspendierten Teilchen", "Ist die Trägheit eines Körpers von seinem Energieinhalt abhängig?"],
    "Quel était le titre de l'article fondateur d'Albert Einstein publié en 1905 introduisant la relativité restreinte ?",
    ["Zur Elektrodynamik bewegter Körper (« De l'électrodynamique des corps en mouvement »)", "Die Grundlage der allgemeinen Relativitätstheorie (« Les fondements de la théorie de la relativité générale »)", "Über die von der molekularkinetischen Theorie der Wärme geforderte Bewegung von suspendierten Teilchen", "Ist die Trägheit eines Körpers von seinem Energieinhalt abhängig? (« L'inertie d'un corps dépend-elle de son énergie ? »)"]],

  ["If a spaceship travels at ninety percent of the speed of light away from a star, what speed will an astronaut on board measure for starlight approaching from behind?",
    ["Exactly the speed of light c", "Ten percent of the speed of light c", "One hundred and ninety percent of the speed of light c", "Zero, because light cannot catch up with the fast-moving vessel"],
    "Si un vaisseau spatial s'éloigne d'une étoile à quatre-vingt-dix pour cent de la vitesse de la lumière, quelle vitesse les astronautes mesurent-ils pour la lumière qui les rattrape ?",
    ["Rigoureusement la vitesse de la lumière c", "Dix pour cent de la vitesse de la lumière c", "Cent quatre-vingt-dix pour cent de la vitesse de la lumière c", "Zéro, la lumière ne parvenant pas à combler l'écart relatif"]],

  ["What does the isotropy of the speed of light mean within an inertial reference frame?",
    ["Light propagates at the exact same speed in all spatial directions", "Light travels faster along lines of magnetic force than across them", "The speed of light is identical in vacuum and in dense transparent materials", "Light intensity decays symmetrically over cosmic distances without redshifting"],
    "Que signifie l'isotropie de la vitesse de la lumière au sein d'un référentiel inertiel ?",
    ["La lumière se propage à la même vitesse dans toutes les directions spatiales", "La lumière se déplace plus rapidement le long des lignes de champ magnétique", "La vitesse de propagation est identique dans le vide et dans les milieux transparents denses", "L'intensité lumineuse diminue de façon symétrique sans décalage spectral"]],

  ["What did the 1932 Kennedy-Thorndike experiment verify by using an optical interferometer with arms of unequal length?",
    ["The independence of the speed of light from the apparatus velocity, testing time dilation", "The existence of high-frequency primordial gravitational waves passing continuously through Earth", "The presence of a finite non-zero photon rest mass causing dispersion in the electromagnetic vacuum", "The daily rotational velocity drift of planetary crustal plates relative to the cosmic microwave background"],
    "Qu'a permis d'établir l'expérience de Kennedy-Thorndike de 1932 en utilisant un interféromètre à bras de longueurs inégales ?",
    ["L'indépendance de la vitesse de la lumière par rapport à la vitesse du laboratoire, confirmant la dilatation temporelle", "L'existence d'ondes gravitationnelles primordiales de haute fréquence traversant en permanence la croûte terrestre", "La présence d'une masse propre non nulle pour le photon engendrant une dispersion dans le vide quantique électromagnétique", "La dérive quotidienne de la vitesse de rotation des plaques tectoniques continentales par rapport au fond diffus cosmologique"]],

  // --- Section 2: Relativistic Kinematics (Q14 - Q26) ---
  ["What mathematical expression defines the Lorentz factor gamma in special relativity, where v is relative velocity and c is light speed?",
    ["One divided by the square root of one minus v squared over c squared", "One divided by the simple linear difference of one minus the ratio of v over c", "The square root of the quantity one plus the ratio of relative velocity squared over c squared", "One minus one half of the square of the ratio between relative velocity and the speed of light"],
    "Quelle expression mathématique définit le facteur de Lorentz gamma en relativité restreinte, où v est la vitesse relative et c la vitesse de la lumière ?",
    ["L'inverse de la racine carrée de un moins v au carré sur c au carré", "L'inverse de la différence linéaire simple entre un et le rapport de la vitesse relative sur c", "La racine carrée de la quantité formée par un plus le rapport de la vitesse relative au carré sur c au carré", "Un moins la moitié du carré du rapport entre la vitesse relative de déplacement et la vitesse de la lumière"]],

  ["What happens to the Lorentz factor gamma as an object's relative velocity v approaches the speed of light c?",
    ["It increases asymptotically toward infinity", "It converges smoothly to a value of one", "It oscillates periodically between positive and negative values", "It drops abruptly to zero when velocity reaches c"],
    "Qu'advient-il du facteur de Lorentz gamma lorsque la vitesse relative v d'un corps s'approche de la vitesse de la lumière c ?",
    ["Il tend de façon asymptotique vers l'infini", "Il converge progressivement vers la valeur unité", "Il oscille de manière périodique entre des valeurs positives et négatives", "Il chute brusquement jusqu'à s'annuler au contact de la vitesse c"]],

  ["In relativistic time dilation, what is the relationship between the stationary observer's time interval delta t and the moving frame's proper time delta t zero?",
    ["Delta t equals gamma times delta t zero, meaning moving clocks are measured to tick slower", "Delta t equals delta t zero divided by gamma, meaning moving clocks tick faster", "Delta t equals delta t zero multiplied by the square root of v over c", "Delta t remains strictly equal to delta t zero regardless of relative velocity"],
    "Dans la dilatation relativiste du temps, quelle relation lie l'intervalle delta t mesuré par un observateur fixe au temps propre delta t zéro du système mobile ?",
    ["Delta t est égal à gamma fois delta t zéro, les horloges en mouvement tournant plus lentement", "Delta t est égal à delta t zéro divisé par gamma, les horloges en mouvement tournant plus rapidement", "Delta t est égal à delta t zéro multiplié par la racine carrée du rapport v sur c", "Delta t demeure strictement identique à delta t zéro quelle que soit la vitesse relative"]],

  ["Why do short-lived atmospheric muons created by cosmic rays reach Earth's surface in large numbers despite a rest lifetime of about two microseconds?",
    ["Due to time dilation, their observed lifetime in Earth's reference frame is extended by gamma", "Muons accelerate to speeds exceeding c upon entering the dense lower atmosphere", "Earth's geomagnetic field prevents leptonic decay through quantum electrodynamic shielding", "Atmospheric atomic collisions continuously generate replacement muons along the entire descent path"],
    "Pourquoi les muons produits par les rayons cosmiques dans la haute atmosphère atteignent-ils la surface terrestre malgré une durée de vie propre d'environ deux microsecondes ?",
    ["Par dilatation temporelle, leur durée de vie mesurée dans le référentiel terrestre est multipliée par gamma", "Les muons accélèrent jusqu'à dépasser la vitesse de la lumière au contact de l'air dense", "Le champ géomagnétique bloque la désintégration des leptons par effet d'écran quantique", "Les collisions atomiques régénèrent en continu des muons de remplacement tout au long de la descente"]],

  ["From the rest frame of a descending atmospheric muon, how is its ability to reach Earth's surface explained?",
    ["The height of the atmosphere is length-contracted along the axis of relative motion", "The gravitational pull of Earth accelerates the intrinsic decay rate of unstable fundamental leptons", "The effective speed of light in air is multiplied by the Lorentz factor gamma in moving frames of reference", "Time flows backward along quantum trajectories for fundamental subatomic particles moving at relativistic velocities"],
    "Depuis le référentiel propre du muon en chute vers le sol, comment s'explique sa capacité à atteindre la surface terrestre ?",
    ["L'épaisseur de l'atmosphère subit une contraction des longueurs dans le sens du déplacement relatif", "L'attraction gravitationnelle de la Terre accélère le taux de désintégration spontanée des leptons instables", "La vitesse effective de la lumière dans l'air se trouve multipliée par le facteur gamma dans le repère mobile", "Le temps s'écoule à rebours le long des trajectoires quantiques pour les particules animées de vitesses relativistes"]],

  ["Along which spatial direction does relativistic length contraction occur?",
    ["Exclusively along the spatial axis parallel to the direction of relative motion", "Uniformly across all three spatial dimensions simultaneously", "Exclusively in directions perpendicular to the velocity vector", "Radially outward from the center of mass of the moving body"],
    "Dans quelle direction spatiale la contraction des longueurs relativiste s'applique-t-elle ?",
    ["Uniquement le long de la direction parallèle au mouvement relatif", "De façon isotrope et uniforme dans les trois dimensions de l'espace", "Exclusivement dans les directions perpendiculaires au vecteur vitesse", "De manière radiale centrifuge à partir du centre de gravité du corps"]],

  ["What is the proper length of an object in special relativity?",
    ["The length measured in the reference frame where the object is at rest", "The minimum length measured by an observer moving at ninety-nine percent of c", "The spatial dimension calculated after subtracting the Schwarzschild radius", "The physical length computed after correcting for atmospheric refraction"],
    "Qu'appelle-t-on la longueur propre d'un objet en relativité restreinte ?",
    ["La longueur mesurée dans le référentiel où cet objet est au repos", "La longueur minimale mesurée par un observateur se déplaçant à grande vitesse", "La dimension spatiale calculée après soustraction du rayon gravitationnel", "La longueur géométrique corrigée des déformations dues à la réfraction optique"]],

  ["What is proper time in relativistic physics?",
    ["The time measured by an ideal clock that remains at rest relative to the worldline connecting two events", "The universal cosmic timestamp agreed upon by all observers in the local universe", "The coordinate time recorded by an idealized clock located at spatial infinity", "The time interval between two events occurring at different spatial locations in all frames"],
    "Qu'est-ce que le temps propre en physique relativiste ?",
    ["Le temps mesuré par une horloge immobile le long de la ligne d'univers reliant deux événements", "Le temps cosmique universel sur lequel s'accordent tous les observateurs de l'univers", "Le temps coordonnée enregistré par une horloge idéale située à l'infini spatial", "L'intervalle temporel entre deux événements survenant en des lieux distincts pour tout observateur"]],

  ["What is the core physical consequence of the relativity of simultaneity?",
    ["Two events occurring at different places and simultaneous in one inertial frame are not simultaneous in another", "Simultaneous spatial events in any inertial frame can never exchange electromagnetic signals in their future light cones", "Causally connected spacetime events can have their objective temporal sequence reversed in certain moving frames", "All observers everywhere in the universe record physical phenomena occurring at an identical cosmic timestamp"],
    "Quelle est la conséquence physique fondamentale de la relativité de la simultanéité ?",
    ["Deux événements distants simultanés dans un repère inertiel ne le sont pas dans un autre repère en mouvement", "Deux événements spatiaux simultanés ne peuvent jamais échanger de signaux électromagnétiques dans leur cône futur", "Des événements spatiotemporels causalement liés peuvent voir leur ordre chronologique inversé selon le repère choisi", "Tous les observateurs dans l'univers enregistrent les phénomènes physiques au même instant temporel universel"]],

  ["What visual appearance does a rapidly moving relativistic sphere exhibit when recorded on photographic film, according to the Terrell-Penrose effect?",
    ["It appears visually rotated rather than flattened into an ellipsoid", "It appears flattened into an infinitely thin two-dimensional circular disc", "It becomes completely invisible because all light is shifted into gamma rays", "It splits visually into two distinct mirror images due to spatial parity violation"],
    "Quelle apparence visuelle une sphère se déplaçant à vitesse relativiste présente-t-elle sur un cliché photographique, selon l'effet Terrell-Penrose ?",
    ["Elle apparaît simplement tournée sur elle-même plutôt qu'aplatie en ellipsoïde", "Elle apparaît compressée sous la forme d'un disque circulaire infiniment plat", "Elle devient totalement invisible car ses photons sont décalés dans les rayons gamma", "Elle se dédouble visuellement en deux images distinctes par brisure de parité spatiale"]],

  ["If two spaceships move in opposite directions away from an observer, each at zero point eight times the speed of light, what is their relative speed with respect to each other?",
    ["Approximately ninety-eight percent of the speed of light", "Exactly one hundred and sixty percent of the speed of light", "Exactly eighty percent of the speed of light", "Zero, because opposite velocities cancel out mathematically"],
    "Si deux vaisseaux s'éloignent d'une station spatiale dans des directions opposées à zéro virgule huit fois la vitesse de la lumière, quelle est leur vitesse relative l'un par rapport à l'autre ?",
    ["Environ quatre-vingt-dix-huit pour cent de la vitesse de la lumière", "Exactement cent soixante pour cent de la vitesse de la lumière", "Exactement quatre-vingts pour cent de la vitesse de la lumière", "Zéro, les vitesses en sens opposés s'annulant mutuellement"]],

  ["According to the relativistic velocity composition formula, what results from adding any sub-light velocity v to the speed of light c?",
    ["Exactly the speed of light c", "The simple arithmetic sum of v and c", "The root-mean-square average of v and c", "A superluminal speed exceeding c by the factor gamma"],
    "Selon la formule relativiste de composition des vitesses, que donne l'addition d'une vitesse sous-luminique v avec la vitesse de la lumière c ?",
    ["Rigoureusement la vitesse de la lumière c", "La simple somme arithmétique de v et de c", "La moyenne quadratique des deux vitesses v et c", "Une vitesse supraluminique dépassant c d'un facteur gamma"]],

  ["What happens to the physical dimensions of an object perpendicular to its direction of relativistic motion?",
    ["They remain completely unchanged", "They expand by the Lorentz factor gamma", "They contract by the square root of gamma", "They oscillate at the de Broglie frequency"],
    "Que deviennent les dimensions géométriques d'un objet perpendiculaires à la direction de son déplacement relativiste ?",
    ["Elles demeurent rigoureusement inchangées", "Elles se dilatent d'un facteur égal à gamma", "Elles se contractent proportionnellement à la racine de gamma", "Elles se mettent à osciller à la fréquence d'onde de de Broglie"]],

  // --- Section 3: Minkowski Spacetime, 4-Vectors & Light Cones (Q27 - Q38) ---
  ["What did Hermann Minkowski famously declare in his 1908 address regarding the nature of space and time?",
    ["Space by itself, and time by itself, are doomed to fade away into mere shadows, and only a union of the two will preserve reality", "Gravitation is nothing more than a residual electrostatic force acting through compactified higher spatial dimensions", "Classical mechanics must be discarded entirely, because physical mass is an illusion caused by quantum vacuum fluctuations", "Absolute mathematical time remains the immutable bedrock of physics, while spatial coordinates are merely arbitrary conventions"],
    "Qu'a proclamé Hermann Minkowski dans sa célèbre conférence de 1908 à Cologne sur l'espace et le temps ?",
    ["L'espace en soi et le temps en soi sont condamnés à s'évanouir comme de simples ombres, et seule une union des deux conservera une réalité", "La gravitation n'est rien d'autre qu'une force électrostatique résiduelle se propageant dans des dimensions spatiales cachées", "La mécanique classique doit être rejetée en bloc, la masse matérielle n'étant qu'une illusion créée par le vide quantique", "Le temps mathématique absolu demeure le socle immuable de la physique tandis que l'espace n'est qu'une convention arbitraire"]],

  ["What mathematical expression represents the invariant spacetime interval delta s squared between two events separated by delta t and spatial distance delta r?",
    ["The invariant quantity c squared times delta t squared minus the spatial separation delta r squared", "The spatial distance delta r squared minus c squared times delta t", "The direct arithmetic sum of delta t squared and delta r squared", "The product of delta t and delta r divided by the Lorentz factor"],
    "Quelle expression mathématique représente l'intervalle d'espace-temps invariant delta s au carré entre deux événements distants de delta t et delta r ?",
    ["La quantité c au carré fois delta t au carré moins delta r au carré", "La distance spatiale delta r au carré moins le produit de c au carré par delta t", "La somme arithmétique directe de delta t au carré et de delta r au carré", "Le produit de delta t et de delta r divisé par le facteur de Lorentz"]],

  ["When two events have a timelike separation (delta s squared greater than zero in the plus-minus-minus-minus convention), what causal relationship exists between them?",
    ["They can be causally connected by a physical signal travelling slower than light", "No signal travelling at or below the speed of light can ever connect them", "Their temporal order can be reversed depending on the velocity of the observing frame", "They must necessarily occur at the same spatial position in all coordinate frames"],
    "Lorsque deux événements présentent un intervalle de genre temps (delta s au carré positif avec la signature plus-moins-moins-moins), quelle relation causale les lie ?",
    ["Ils peuvent être reliés causalement par un signal physique se déplaçant à une vitesse inférieure à celle de la lumière", "Aucun signal physique se déplaçant à une vitesse inférieure ou égale à celle de la lumière ne peut jamais les joindre", "Leur ordre chronologique de survenue peut être complètement inversé selon la vitesse de l'observateur en déplacement", "Ils doivent obligatoirement survenir à la même position spatiale absolue dans l'ensemble des repères de coordonnées"]],

  ["What property uniquely characterizes two events separated by a spacelike interval?",
    ["There exists an inertial reference frame in which both events occur at the exact same moment in time", "A single massive particle can travel between them without exceeding the speed of light", "Their temporal sequence is invariant and identical across all inertial reference frames", "They are necessarily linked by a burst of photons propagating through the vacuum"],
    "Quelle propriété caractérise de façon unique deux événements séparés par un intervalle de genre espace ?",
    ["Il existe un référentiel inertiel dans lequel ces deux événements ont lieu exactement au même instant", "Une particule matérielle massive peut se déplacer de l'un à l'autre sans dépasser la vitesse de la lumière", "Leur ordre temporel est immuable et rigoureusement le même pour tous les repères d'observation", "Ils sont obligatoirement reliés par une impulsion de photons se propageant dans le vide"]],

  ["What type of trajectory in Minkowski spacetime corresponds to a lightlike or null interval where delta s squared equals zero?",
    ["The worldline of a photon propagating through vacuum", "The worldline of an observer remaining permanently stationary", "The worldline of an accelerating massive charged particle", "The worldline of a hypothetical tachyon moving faster than light"],
    "Quel type de trajectoire dans l'espace-temps de Minkowski correspond à un intervalle de genre lumière ou nul avec delta s au carré égal à zéro ?",
    ["La ligne d'univers suivie par un photon se propageant dans le vide", "La ligne d'univers d'un observateur matériel immobile au repos absolu", "La ligne d'univers d'une particule massive chargée soumise à une accélération", "La ligne d'univers d'un hypothétique tachyon se déplaçant plus vite que la lumière"]],

  ["What is a worldline in relativistic spacetime geometry?",
    ["The unique four-dimensional path tracing the continuous physical history of an object through spacetime", "The cosmic event horizon separating observable galaxies from the unobservable realm", "The curved optical path followed by starlight deflected by a planetary gravitational field", "A closed geometric circle along which spatial coordinates remain strictly constant"],
    "Qu'appelle-t-on une ligne d'univers dans la géométrie de l'espace-temps relativiste ?",
    ["La trajectoire continue à quatre dimensions retraçant l'histoire d'un objet dans l'espace-temps", "L'horizon cosmologique d'événements séparant les galaxies observables du domaine cosmique à jamais inaccessible", "Le chemin optique courbe suivi par les rayons lumineux déviés lors du passage au voisinage d'un astre massif", "Un cercle géométrique fermé à quatre dimensions le long duquel l'ensemble des coordonnées spatiales restent fixes"]],

  ["What does the interior of the future light cone of a spacetime event represent?",
    ["All future events that can be causally influenced by that event", "All past events that could have caused the event to occur", "Spacetime points that can only be reached by travelling faster than light", "Regions of space where time flows in reverse due to negative curvature"],
    "Que représente l'intérieur du cône de lumière futur d'un événement spatiotemporel ?",
    ["Tous les événements à venir susceptibles d'être influencés causalement par cet événement", "L'ensemble des événements passés ayant pu contribuer causalement à la genèse et à la survenue de cet événement", "Tous les points de l'espace-temps à quatre dimensions qui ne peuvent être atteints qu'à vitesse supraluminique", "Les régions théoriques de l'espace cosmique où le temps s'écoulerait à l'envers sous l'effet d'une forte courbure"]],

  ["In Cartesian coordinates with the metric signature (+, -, -, -), what are the diagonal components of the Minkowski metric tensor eta mu nu?",
    ["Plus one, minus one, minus one, minus one", "Plus one, plus one, plus one, plus one throughout all axes", "Minus one, plus one, plus one, plus one along spatial lines", "Zero, plus one, plus one, plus one across coordinates"],
    "Dans les coordonnées cartésiennes avec la signature (+, -, -, -), quelles sont les composantes diagonales de la métrique de Minkowski eta mu nu ?",
    ["Plus un, moins un, moins un, moins un", "Plus un, plus un, plus un, plus un sur tous les axes", "Moins un, plus un, plus un, plus un le long des axes", "Zéro, plus un, plus un, plus un sur toute la diagonale"]],

  ["What is the invariant scalar norm squared of the four-velocity U mu of any massive particle, using the (+, -, -, -) metric signature?",
    ["Positive c squared", "Zero, because four-velocity is a null vector", "A variable quantity proportional to kinetic energy", "Negative one divided by the Lorentz factor gamma"],
    "Quelle est la norme scalaire invariante au carré de la quadri-vitesse U mu pour une particule massive, avec la signature (+, -, -, -) ?",
    ["La vitesse de la lumière c au carré", "Zéro, la quadri-vitesse étant un vecteur nul", "Une quantité variable proportionnelle à l'énergie cinétique", "Moins un divisé par le facteur de Lorentz gamma"]],

  ["What parameter theta, defined by the hyperbolic tangent of v over c, is additive under collinear Lorentz boosts?",
    ["Rapidity", "Proper acceleration", "Retarded potential", "Spacetime helicity"],
    "Quel paramètre theta, défini par la tangente hyperbolique du rapport v sur c, s'additionne simplement lors de transformations de Lorentz colinéaires ?",
    ["La rapidité", "L'accélération propre", "Le potentiel retardé", "L'hélicité spatiotemporelle"]],

  ["How can a Lorentz boost along one spatial dimension be interpreted geometrically in spacetime?",
    ["As a hyperbolic rotation in the spacetime plane", "As an ordinary Euclidean rotation preserving spatial circles", "As a Galilean shear leaving time coordinates strictly invariant", "As a conformal scaling factor expanding all spatial distances"],
    "Comment une transformation de Lorentz le long d'un axe spatial peut-elle être interprétée géométriquement dans l'espace-temps ?",
    ["Comme une rotation hyperbolique dans le plan spatiotemporel", "Comme une rotation euclidienne ordinaire préservant les cercles géométriques", "Comme un cisaillement galiléen laissant les coordonnées temporelles invariantes", "Comme une homothétie conforme modifiant l'échelle des distances spatiales"]],

  ["How is the relativistic four-momentum P mu defined for a particle of invariant rest mass m zero?",
    ["The rest mass m zero multiplied by the four-velocity U mu", "The classical momentum multiplied by the acceleration vector", "The spatial gradient of the electrostatic scalar potential", "The vector cross product of velocity and magnetic field"],
    "Comment le quadri-moment relativiste P mu est-il défini pour une particule de masse au repos invariante m zéro ?",
    ["La masse au repos m zéro multipliée par la quadri-vitesse U mu", "L'impulsion classique newtonienne multipliée par le vecteur accélération", "Le gradient spatial tridimensionnel du potentiel électrostatique scalaire", "Le produit vectoriel spatial de la vitesse et du champ magnétique d'induction"]],

  // --- Section 4: Relativistic Dynamics, Momentum, Energy & Paradoxes (Q39 - Q50) ---
  ["What does Einstein's mass-energy equation E equals m c squared state fundamentally about the nature of mass and energy?",
    ["Mass and energy are equivalent forms of the same physical quantity", "Mass can only be converted into energy when antimatter is completely absent", "Energy only exists when matter is accelerated to ninety percent of the speed of light", "The total mass of the universe increases linearly with cosmic expansion"],
    "Que stipule fondamentalement la célèbre équation E égale m c au carré établie par Albert Einstein ?",
    ["La masse et l'énergie sont des manifestations équivalentes d'une même grandeur physique", "La masse ne peut être intégralement convertie en rayonnement qu'en l'absence totale d'antimatière", "L'énergie cinétique ne se manifeste physiquement que lorsque la matière atteint une fraction notable de c", "La masse totale de l'univers matériel s'accroît de façon continue et irréversible avec l'expansion cosmique"]],

  ["What invariant equation relates a particle's total relativistic energy E, momentum p, and invariant rest mass m zero?",
    ["E squared equals p squared c squared plus m zero squared c to the fourth power", "E equals the momentum p times c plus one half of the invariant rest mass m zero times c squared", "E squared equals the product p squared c squared minus the rest mass squared times c squared", "E equals the square root of the quantity momentum p times light speed divided by rest mass m zero"],
    "Quelle équation invariante relie l'énergie totale E, la quantité de mouvement p et la masse au repos m zéro d'une particule ?",
    ["E au carré est égal à p au carré fois c au carré plus m zéro au carré fois c à la puissance quatre", "E est égal au produit p fois c additionné de la moitié de la masse au repos invariante m zéro fois c au carré", "E au carré est égal au produit p au carré fois c au carré moins le produit de m zéro au carré par c au carré", "E est égal à la racine carrée de la quantité formée par l'impulsion p fois c divisée par la masse m zéro"]],

  ["For a photon, which possesses zero rest mass, what is the exact relationship between its energy E and momentum p?",
    ["E equals p multiplied by c", "E equals one half of p multiplied by c", "E equals p squared divided by twice the electron mass", "E equals zero because massless particles cannot carry momentum"],
    "Pour un photon, dont la masse au repos est strictement nulle, quelle est la relation exacte entre son énergie E et son impulsion p ?",
    ["E est égal au produit de p par la vitesse de la lumière c", "E est égal à la moitié du produit de p par la vitesse de la lumière c", "E est égal au carré de p divisé par le double de la masse de l'électron", "E est rigoureusement nulle car une particule sans masse ne porte aucune impulsion"]],

  ["How is relativistic kinetic energy defined for a particle of rest mass m zero moving at velocity v?",
    ["The invariant quantity gamma minus one, all multiplied by the rest energy m zero c squared", "Exactly one half of m zero v squared across all velocity regimes", "The product of rest mass m zero and velocity v times light speed", "The Lorentz factor gamma multiplied by one half m zero v squared"],
    "Comment l'énergie cinétique relativiste est-elle définie pour une particule de masse m zéro se déplaçant à la vitesse v ?",
    ["Le facteur gamma moins un, le tout multiplié par m zéro c au carré", "Exactement la moitié de m zéro v au carré à toutes les vitesses", "Le produit de la masse m zéro et de la vitesse v par la célérité c", "Le produit du facteur gamma par la moitié de m zéro v au carré"]],

  ["What happens to the relativistic kinetic energy formula when relative velocity v is much smaller than c?",
    ["A Taylor series expansion recovers classical Newtonian kinetic energy, one-half m zero v squared", "It drops strictly to zero, demonstrating that kinetic energy is purely an exotic high-velocity phenomenon", "It converges asymptotically to m zero times c squared regardless of how slowly or quickly the body moves", "It diverges logarithmically from standard Newtonian predictions as the relative velocity approaches zero"],
    "Que devient la formule de l'énergie cinétique relativiste lorsque la vitesse v est très inférieure à c ?",
    ["Un développement en série de Taylor redonne l'expression classique, un demi de m zéro v au carré", "Elle s'annule complètement, démontrant que l'énergie cinétique est un phénomène purement relativiste", "Elle converge de manière asymptotique vers m zéro fois c au carré quelle que soit la vitesse du corps", "Elle diverge de façon logarithmique par rapport aux prédictions de la mécanique newtonienne classique"]],

  ["For a light source receding directly away from an observer at velocity v, what frequency f is detected compared to emitted frequency f zero?",
    ["F zero multiplied by the square root of the quantity one minus beta over one plus beta, where beta is v over c", "F zero multiplied by the relativistic quantity one minus beta squared for all receding inertial frames", "F zero divided by the square root of the quantity one plus beta squared across all optical frequencies", "F zero multiplied by the square of the Lorentz factor gamma squared under all observational angles"],
    "Pour une source lumineuse s'éloignant directement d'un observateur à la vitesse v, quelle fréquence f est observée par rapport à la fréquence émise f zéro ?",
    ["F zéro multipliée par la racine carrée de un moins bêta sur un plus bêta, avec bêta égal à v sur c", "F zéro multipliée par la quantité relativiste un moins bêta au carré pour toute vitesse d'éloignement", "F zéro divisée par la racine carrée de la quantité un plus bêta au carré pour tout rayonnement émis", "F zéro multipliée par le carré du facteur de Lorentz gamma au carré sous tous les angles de visée"]],

  ["What purely relativistic optical effect causes a shift in observed light frequency when the source is at its closest approach, moving perpendicular to the line of sight?",
    ["The transverse Doppler effect, caused directly by time dilation", "The Compton scattering effect, caused by photon recoil against electrons", "The Cherenkov radiation threshold, caused by optical shockwaves", "The Zeeman splitting effect, caused by interstellar magnetic fields"],
    "Quel phénomène optique purement relativiste modifie la fréquence observée lorsque la source lumineuse passe au plus près, perpendiculairement à la ligne de visée ?",
    ["L'effet Doppler transversal, causé directement par la dilatation temporelle", "L'effet de diffusion Compton, provoqué par le recul du photon sur les électrons", "L'effet de seuil Tcherenkov, engendré par des ondes de choc optiques", "L'effet de décomposition Zeeman, produit par les champs magnétiques du milieu"]],

  ["What happens to radiation emitted isotropically in the rest frame of a relativistic source when observed in the laboratory frame?",
    ["It is concentrated forward into a narrow cone in the direction of motion", "It spreads uniformly backward into the trailing wake of the source", "It splits into two orthogonal beams oriented perpendicular to the velocity", "Its intensity drops to zero due to destructive wave interference patterns"],
    "Qu'advient-il du rayonnement émis de manière isotrope par une source relativiste lorsqu'il est observé dans le référentiel du laboratoire ?",
    ["Il se concentre vers l'avant dans un cône étroit le long de la trajectoire", "Il se diffuse de façon parfaitement uniforme vers l'arrière dans le sillage de la source", "Il se sépare symétriquement en deux faisceaux orthogonaux perpendiculaires à la vitesse", "Son intensité globale s'éteint totalement par interférence destructive d'ondes cohérentes"]],

  ["In the classic twin paradox, why is the traveling twin genuinely younger than the Earth-bound twin upon returning?",
    ["The symmetry is broken because the traveling twin accelerates to turn around, changing inertial frames", "Earth possesses a substantially stronger planetary gravitational field that permanently retards biological aging", "Special relativity exclusively governs mechanical atomic oscillators and exerts zero influence on cellular genetics", "Cumulative cosmic radiation exposure encountered in deep interstellar space accelerates metabolic chemical turnover"],
    "Dans le paradoxe des jumeaux de Langevin, pourquoi le jumeau voyageur revient-il réellement plus jeune que son frère resté sur Terre ?",
    ["La symétrie est rompue car le jumeau voyageur subit des accélérations pour faire demi-tour, changeant de référentiel", "La Terre possède un champ gravitationnel bien plus intense qui ralentit en permanence le métabolisme cellulaire", "La relativité restreinte régit exclusivement les horloges atomiques mécaniques et n'affecte en rien les cellules vivantes", "L'exposition cumulée aux rayons cosmiques dans l'espace profond accélère la cinétique des réactions biochimiques"]],

  ["In the ladder paradox, how is the contradiction resolved regarding whether a fast ladder can fit inside a barn shorter than its rest length?",
    ["Through the relativity of simultaneity, the doors close simultaneously in the barn frame but at different times in the ladder frame", "The barn walls deform and expand mechanically due to atmospheric shockwave compression as the ladder enters the building", "The ladder permanently contracts in rest length after crossing the entrance portal of the enclosing physical structure", "The apparent optical illusion vanishes completely because light cannot reflect coherently off fast moving metal surfaces"],
    "Dans le paradoxe de la perche et de la grange, comment se résout la contradiction apparente sur le fait qu'une perche rapide puisse tenir dans une grange trop courte ?",
    ["Par la relativité de la simultanéité, les deux portes se ferment en même temps dans le repère de la grange mais à des instants distincts pour la perche", "Les parois de la grange se déforment et s'écartent mécaniquement sous l'effet de l'onde de choc de l'air comprimé à l'entrée de la perche", "La longueur propre de la perche subit un raccourcissement permanent et irréversible dès son passage sous le linteau du bâtiment agricole", "L'illusion d'optique disparaît totalement du fait que la lumière ne peut pas se réfléchir de manière cohérente sur un solide en mouvement"]],

  ["In Bell's spaceship paradox, two identical spaceships connected by a fragile thread accelerate identically. Why does the thread break?",
    ["The ship separation stays constant in the launch frame, so length contraction increases thread tension in its rest frame", "The leading spaceship accelerates considerably faster than the trailing craft due to progressive relativistic frequency shifts", "High-velocity rocket engine exhaust plume gases emitted by the lead spaceship melt the delicate structural fabric of the thread", "Subtle space friction against quantum electromagnetic vacuum fluctuations exerts an intolerable mechanical shear on the tether"],
    "Dans le paradoxe des vaisseaux de Bell, deux fusées reliées par un fil fragile accélèrent de façon identique. Pourquoi le fil finit-il par casser ?",
    ["La distance entre les fusées reste constante dans le repère de départ, tandis que le fil subit une tension due à la contraction de sa longueur propre", "La fusée de tête accélère de façon nettement plus vigoureuse que la fusée arrière sous l'effet du décalage de fréquence gravitationnel", "Les gaz d'échappement brûlants expulsés par les tuyères de la fusée avant corrodent et désagrègent la structure moléculaire du fil", "La résistance passive contre les fluctuations du vide quantique électromagnétique exerce un cisaillement mécanique destructeur sur le fil"]],

  ["Why can no particle with nonzero rest mass ever attain the speed of light in vacuum?",
    ["Accelerating a massive particle to c would require an infinite amount of work and energy", "The particle would expand in volume until collapsing into a microscopic black hole", "Quantum tunneling forces massive matter to reflect off the light cone boundary barrier", "Electric charge dissipates as electromagnetic bremsstrahlung when approaching high velocities"],
    "Pourquoi aucune particule possédant une masse au repos non nulle ne peut-elle atteindre la vitesse de la lumière dans le vide ?",
    ["Accélérer une particule massive jusqu'à la vitesse c exigerait un travail et une énergie infinis", "La particule verrait son volume propre croître démesurément jusqu'à s'effondrer spontanément en trou noir", "L'effet tunnel quantique relativiste force les corps massifs à rebondir sur la frontière du cône de lumière", "La charge électrique se dissipe intégralement sous forme de rayonnement de freinage à l'approche de c"]],

  // --- Section 5: Foundations of General Relativity & The Equivalence Principle (Q51 - Q63) ---
  ["What does the weak equivalence principle state regarding gravitational mass and inertial mass?",
    ["Gravitational mass and inertial mass are strictly identical, so all bodies fall with equal acceleration in vacuum", "Gravitational mass increases proportionally with net electrostatic charge, altering free-fall acceleration across different elements", "Inertial mass is an anisotropic spatial tensor quantity that varies according to the three-dimensional orientation of applied forces", "Light bodies fall noticeably faster than heavy bodies because air drag and buoyant forces have far less influence on smaller masses"],
    "Que stipule le principe d'équivalence faible concernant la masse gravitationnelle et la masse inerte d'un corps ?",
    ["La masse gravitationnelle et la masse inerte sont rigoureusement égales, tous les corps tombant avec la même accélération dans le vide", "La masse gravitationnelle croît proportionnellement à la charge électrostatique, modifiant la chute libre selon la nature chimique", "La masse inerte est un tenseur spatial anisotrope dépendant étroitement de l'orientation tridimensionnelle de la force mécanique appliquée", "Les corps légers tombent nettement plus vite que les corps massifs du fait d'une sensibilité moindre aux frottements aérodynamiques résiduels"]],

  ["What experimental apparatus did Loránd Eötvös use to verify the equivalence of gravitational and inertial mass with high precision?",
    ["A torsion balance measuring gravitational attraction against Earth's centrifugal force", "Simultaneous free-fall drops of spherical masses from the Leaning Tower of Pisa", "Laser distance ranging between terrestrial observatories and lunar retroreflectors", "Resonant frequency tracking of quartz crystal pendulums inside a cryogenic vacuum chamber"],
    "Quel dispositif expérimental Loránd Eötvös a-t-il utilisé pour vérifier avec une haute précision l'égalité entre masse inerte et masse gravitationnelle ?",
    ["Une balance de torsion comparant l'attraction gravitationnelle à la force centrifuge terrestre", "Le lâcher simultané de sphères de compositions différentes depuis la tour de Pise", "La télémétrie laser de haute précision entre la Terre et des rétroréflecteurs lunaires", "La mesure de la fréquence d'oscillation d'un pendule en quartz dans une chambre à vide"]],

  ["What does the Einstein equivalence principle assert about an observer inside a closed, freely falling elevator?",
    ["No local experiment can distinguish between free fall in a gravitational field and floating in zero gravity in deep space", "The elevator walls become completely transparent to high-frequency ionizing electromagnetic radiation during downward descent", "Time ceases to flow completely for all mechanical, optical, and biological physical systems contained within the cabin enclosure", "Gravitational forces are converted directly and reversibly into electrostatic Coulomb interactions between atomic nucleus components"],
    "Qu'affirme le principe d'équivalence d'Einstein pour un observateur enfermé dans une cabine d'ascenseur en chute libre ?",
    ["Aucune expérience locale ne permet de distinguer la chute libre d'un état d'apesanteur dans l'espace profond", "Les parois métalliques de l'ascenseur deviennent totalement transparentes aux rayonnements ionisants de très haute fréquence", "Le temps physique cesse complètement de s'écouler pour l'ensemble des horloges atomiques et des organismes biologiques de la cabine", "Les forces d'attraction gravitationnelle se transforment intégralement en interactions électrostatiques de Coulomb entre noyaux atomiques"]],

  ["According to the equivalence principle, what is a uniform gravitational field locally indistinguishable from?",
    ["A uniformly accelerating reference frame", "A coordinate system rotating at constant angular velocity", "An intense static magnetic field oriented along the vertical", "A thermal convective gradient established in ambient atmosphere"],
    "Selon le principe d'équivalence, à quoi un champ de gravitation uniforme est-il localement équivalent ?",
    ["Un référentiel animé d'une accélération rectiligne uniforme", "Un repère tournant à vitesse angulaire constante soumis à la force de Coriolis", "Un champ magnétique intense orienté suivant la verticale du lieu", "Un gradient thermique créant des courants de convection atmosphériques réguliers"]],

  ["How did Einstein deduce that light must bend in a gravitational field before formulating the full field equations?",
    ["A light beam crossing an accelerating elevator follows a curved parabolic trajectory relative to the floor", "Photons acquire transient electric dipole charges through quantum vacuum polarization when entering deep gravitational wells", "An intense gravitational field acts like an optical glass prism that refracts electromagnetic rays through refractive index dispersion", "Starlight is deflected purely by Newtonian corpuscular gravitational attraction between masses without requiring four-dimensional curvature"],
    "Comment Einstein a-t-il déduit que la lumière devait être déviée par la gravité avant même d'achever les équations de la relativité générale ?",
    ["Un rayon lumineux traversant une cabine d'ascenseur accélérée suit une trajectoire courbée par rapport au plancher", "Les photons acquièrent des charges électriques dipolaires par polarisation quantique du vide au contact d'un champ intense", "Le champ de gravitation se comporte comme un prisme optique matériel réfractant les rayons lumineux par dispersion chromatique", "Les rayons lumineux sont déviés par une attraction gravitationnelle corpusculaire newtonienne pure sans courbure de l'espace-temps"]],

  ["What physical systems are included under the strong equivalence principle that are not covered by the weak equivalence principle?",
    ["Bodies with substantial self-gravitational binding energy, such as neutron stars and black holes", "Macroscopic quantum systems exhibiting non-local quantum entanglement across vast astronomical distances", "Biological living organisms whose complex metabolic thermodynamic cycles perturb ambient gravitational gradients", "Macroscopic superconducting circuits that expel magnetic field lines completely via the low-temperature Meissner effect"],
    "Quels systèmes physiques sont inclus dans le principe d'équivalence fort qui ne sont pas couverts par le principe d'équivalence faible ?",
    ["Les corps possédant une énergie de liaison gravitationnelle propre notable, comme les étoiles à neutrons", "Les systèmes quantiques macroscopiques manifestant une intrication non locale à travers des distances astronomiques", "Les organismes vivants dont l'activité métabolique et thermodynamique perturberait les gradients de gravitation locaux", "Les circuits supraconducteurs expulsant intégralement les lignes de champ magnétique par effet Meissner à basse température"]],

  ["How does general relativity fundamentally describe gravitation, replacing the Newtonian concept of a force acting at a distance?",
    ["As the curvature of four-dimensional spacetime produced by matter and energy distributions", "As an exchange of virtual vector bosons across a static Euclidean three-dimensional background", "As a hydrodynamic pressure wave propagating through an elastic quantum vacuum medium", "As a residual electrostatic attraction between neutral atomic electron cloud structures"],
    "Comment la relativité générale décrit-elle fondamentalement la gravitation, remplaçant la force newtonienne à distance ?",
    ["Comme une manifestation de la courbure de l'espace-temps à quatre dimensions produite par la matière et l'énergie", "Comme un échange de bosons vecteurs virtuels à travers un espace euclidien plat immuable", "Comme une onde de pression hydrodynamique se propageant dans un vide quantique élastique", "Comme une force résiduelle d'attraction électrostatique entre nuages électroniques atomiques"]],

  ["What is a geodesic in curved spacetime?",
    ["The natural path followed by a freely falling test body, generalizing the concept of a straight line", "The geometric boundary hypersurface separating spatial regions of positive and negative Ricci curvature scalar values", "An electromagnetic equilibrium trajectory forced into an orbital path by intense external Lorentz magnetic forces", "A closed timelike trajectory along which an observer can physically travel backward into their own causal historical past"],
    "Qu'est-ce qu'une géodésique dans un espace-temps courbé ?",
    ["La trajectoire naturelle suivie par une particule libre en chute libre, généralisant la ligne droite", "L'hypersurface géométrique délimitant les domaines spatiaux de courbure scalaire de Ricci positive et négative", "Une trajectoire d'équilibre électromagnétique imposée par l'action de forces de Lorentz sous champ magnétique intense", "Une trajectoire temporelle fermée permettant à un observateur de voyager physiquement vers son propre passé historique causal"]],

  ["What mathematical equation governs the trajectory of a freely falling test particle along a geodesic in curved spacetime?",
    ["The geodesic equation involving Christoffel connection symbols and four-velocity derivatives", "The Navier-Stokes hydrodynamic conservation equation generalized by relativistic bulk and shear viscosity terms", "Newton's second law of motion supplemented by a dynamic velocity-dependent gravitational constant correction factor", "Maxwell's electromagnetic divergence equations applied directly to the components of the stress-energy tensor"] ,
    "Quelle équation mathématique régit le mouvement d'une particule en chute libre le long d'une géodésique ?",
    ["L'équation des géodésiques faisant intervenir les symboles de connexion de Christoffel", "L'équation de Navier-Stokes modifiée par les tenseurs de viscosité relativiste de cisaillement", "La deuxième loi de Newton intégrant une constante gravitationnelle variable avec la vitesse", "L'équation de divergence de Maxwell appliquée aux composantes du tenseur énergie-impulsion"]],

  ["How do tidal forces manifest geometrically in general relativity?",
    ["As the relative physical acceleration between adjacent freely falling geodesics, described by the geodesic deviation equation", "As the uniform isotropic contraction of all three spatial coordinate dimensions across sequential cosmological epochs", "As the spontaneous physical generation of real photon pairs emerging from accelerating quantum vacuum boundary states", "As an irreversible dissipative mechanical friction that progressively decelerates celestial bodies along their orbits"],
    "Comment les forces de marée se manifestent-elles géométriquement en relativité générale ?",
    ["Par l'accélération relative de géodésiques voisines en chute libre, décrite par l'équation de déviation géodésique", "Par une contraction isotrope et globale de l'ensemble des trois dimensions d'espace au cours des époques cosmologiques", "Par la création spontanée de paires de photons réels issus des fluctuations du vide quantique au voisinage des masses", "Par un frottement mécanique dissipatif irréversible ralentissant progressivement les corps célestes sur leurs orbites"]],

  ["How did physicist John Archibald Wheeler famously summarize the core dynamic of general relativity?",
    ["Spacetime tells matter how to move; matter tells spacetime how to curve", "Mass creates force; force accelerates particles through a rigid Euclidean background", "Energy generates photons; photons carve causal channels across the empty vacuum", "Velocity creates time; time contracts spatial length to maintain universal equilibrium"],
    "Comment le physicien John Archibald Wheeler a-t-il résumé de manière célèbre le cœur de la relativité générale ?",
    ["L'espace-temps dit à la matière comment se déplacer ; la matière dit à l'espace-temps comment se courber", "La masse engendre la force ; la force accélère les particules dans un espace euclidien immuable", "L'énergie crée des photons ; les photons creusent des canaux à travers le vide cosmique", "La vitesse produit le temps ; le temps contracte l'espace pour maintenir l'équilibre universel"]],

  ["What philosophical concept, which influenced Einstein, suggests that an object's inertia is determined by the total matter distribution of the universe?",
    ["Mach's principle", "Occam's razor", "Fermat's principle of least time", "Pauli's exclusion principle"],
    "Quel principe philosophique, qui a inspiré Einstein lors de l'élaboration de sa théorie, suggère que l'inertie d'un corps est déterminée par la distribution globale de matière dans l'univers ?",
    ["Le principe de Mach", "Le rasoir d'Ockham", "Le principe de moindre action de Fermat", "Le principe d'exclusion de Pauli"]],

  ["In what year did Albert Einstein present the definitive field equations of general relativity to the Prussian Academy of Sciences?",
    ["In nineteen fifteen", "In nineteen zero five", "In nineteen twenty-five", "In nineteen thirty-nine"],
    "En quelle année Albert Einstein a-t-il présenté les équations définitives du champ de la relativité générale devant l'Académie royale des sciences de Prusse ?",
    ["En dix-neuf cent quinze", "En dix-neuf cent cinq", "En dix-neuf cent vingt-cinq", "En dix-neuf cent trente-neuf"]],

  // --- Section 6: Spacetime Curvature, Differential Geometry & Einstein Field Equations (Q64 - Q75) ---
  ["What is the fundamental role of the metric tensor g mu nu in general relativity?",
    ["It defines distances, angles, intervals, and the causal structure of spacetime at every point", "It measures the rate at which baryonic matter converts into electromagnetic energy", "It represents the electrostatic charge distribution across celestial bodies", "It specifies the absolute velocity of an observer relative to the cosmic microwave background"],
    "Quel est le rôle fondamental du tenseur métrique g mu nu en relativité générale ?",
    ["Il définit les distances, les angles, les intervalles et la structure causale en chaque point de l'espace-temps", "Il mesure le taux de transformation de la matière baryonique en rayonnement électromagnétique", "Il représente la densité de charge électrique répartie sur les différents corps célestes", "Il fixe la vitesse absolue d'un observateur par rapport au fond diffus cosmologique"]],

  ["Why are Christoffel connection symbols Gamma alpha mu nu not classified as tensors in differential geometry?",
    ["They do not transform tensorially under coordinate changes and can be made to vanish locally in free fall", "They contain complex imaginary numbers that prevent them from representing physical coordinate observables", "They possess only three index components instead of the four indices strictly required for spacetime tensors", "Their contracted algebraic trace is identically zero across every conceivable smooth Riemannian coordinate system"],
    "Pourquoi les symboles de connexion de Christoffel Gamma alpha mu nu ne constituent-ils pas un tenseur en géométrie différentielle ?",
    ["Ils ne se transforment pas de façon tensorielle lors d'un changement de coordonnées et peuvent s'annuler localement", "Ils font intervenir des nombres complexes imaginaires qui ne correspondent à aucune quantité physique réelle mesurable", "Ils ne possèdent que trois indices de dérivation au lieu des quatre indices exigés pour les tenseurs spatiotemporels", "Leur trace algébrique contractée est identiquement et rigoureusement nulle dans tout système de coordonnées lisses"]],

  ["What mathematical object contains all twenty independent components needed to completely describe four-dimensional spacetime curvature?",
    ["The Riemann curvature tensor", "The electromagnetic field strength tensor", "The stress-energy-momentum tensor", "The Levi-Civita permutation symbol"],
    "Quel objet mathématique rassemble les vingt composantes indépendantes nécessaires pour décrire totalement la courbure intrinsèque d'un espace-temps à quatre dimensions ?",
    ["Le tenseur de courbure de Riemann", "Le tenseur du champ électromagnétique", "Le tenseur énergie-impulsion de la matière", "Le symbole de permutation de Levi-Civita"]],

  ["How is the Ricci curvature tensor R mu nu obtained from the Riemann curvature tensor?",
    ["By contracting the first and third indices of the Riemann tensor", "By taking the exterior derivative of the metric tensor determinant", "By multiplying the metric tensor by the cosmological constant Lambda", "By integrating the geodesic equation over all spatial coordinates"],
    "Comment le tenseur de courbure de Ricci R mu nu est-il obtenu à partir du tenseur de Riemann ?",
    ["Par contraction du premier et du troisième indice du tenseur de courbure de Riemann", "En prenant la dérivée extérieure covariante du déterminant du tenseur métrique riemannien", "En multipliant directement la métrique d'espace-temps par la constante cosmologique Lambda", "En intégrant l'équation différentielle des géodésiques sur l'ensemble des coordonnées spatiales"]],

  ["What is the Ricci scalar R in the geometry of general relativity?",
    ["The trace of the Ricci tensor contracted with the inverse metric tensor", "The full matrix determinant of the four-dimensional symmetric matter stress-energy tensor", "The four-dimensional covariant divergence of the relativistic particle four-velocity field", "The invariant spacetime norm of the Poynting electromagnetic energy flux vector density"],
    "Qu'est-ce que la courbure scalaire de Ricci, notée R, en relativité générale ?",
    ["La trace du tenseur de Ricci contractée avec le tenseur métrique", "Le déterminant matriciel complet du tenseur énergie-impulsion symétrique de la matière", "La divergence covariante à quatre dimensions du champ de quadri-vitesse des particules libres", "La norme spatiotemporelle invariante du vecteur de densité de flux électromagnétique de Poynting"]],

  ["In the Einstein field equations, what does the Einstein tensor G mu nu represent mathematically?",
    ["The Ricci tensor minus one-half the Ricci scalar multiplied by the metric tensor", "The Newtonian gravitational constant expressed as a matrix of coupling parameters", "The thermodynamic pressure gradient of a relativistic perfect fluid", "The topological Gauss-Bonnet invariant density of the spacetime manifold"],
    "Dans les équations du champ d'Einstein reliant G mu nu au tenseur T mu nu, que représente le terme G mu nu ?",
    ["Le tenseur d'Einstein, égal au tenseur de Ricci moins un demi de la courbure scalaire fois la métrique", "La constante gravitationnelle de Newton sous forme de matrice tensorielle", "Le gradient d'énergie libre de Gibbs pour un plasma relativiste", "La densité topologique de Gauss-Bonnet de la variété"]],

  ["What physical quantity does the T zero zero component of the stress-energy tensor represent in a local rest frame?",
    ["The total energy density of matter and radiation, including rest mass energy", "The isotropic hydrostatic pressure exerted across spatial boundaries", "The mechanical shear stress transmitted between adjacent moving fluid layers", "The net flux of electromagnetic momentum propagating along the spatial z-axis"],
    "Que représente physiquement la composante T zéro zéro du tenseur énergie-impulsion dans un référentiel local de repos ?",
    ["La densité totale d'énergie de la matière et du rayonnement, incluant l'énergie de masse au repos", "La pression hydrostatique isotrope exercée sur les parois du volume", "La contrainte de cisaillement mécanique transmise entre couches de fluide", "Le flux net de quantité de mouvement électromagnétique selon la verticale"]],

  ["What mathematical property of the stress-energy tensor reflects local conservation of energy and momentum in general relativity?",
    ["Its covariant divergence is identically zero", "Its matrix determinant is strictly equal to one", "All of its off-diagonal components vanish identically", "Its partial time derivative remains constant in all frames"],
    "Quelle propriété mathématique du tenseur énergie-impulsion traduit la conservation locale de l'énergie et de la quantité de mouvement ?",
    ["Sa divergence covariante est rigoureusement nulle", "Son déterminant matriciel est égal à l'unité en tout point", "Toutes ses composantes hors de la diagonale sont identiquement nulles", "Sa dérivée partielle par rapport au temps coordonnée reste constante"]],

  ["Which geometric identity guarantees that the covariant divergence of the Einstein tensor vanishes identically?",
    ["The contracted Bianchi identities", "The Gauss-Markov theorem of curvature", "Stokes' theorem on differential forms", "The Poincaré recurrence lemma of topology"],
    "Quelle identité géométrique garantit que la divergence covariante du tenseur d'Einstein G mu nu s'annule identiquement ?",
    ["Les identités de Bianchi contractées", "Le théorème de courbure de Gauss-Markov", "Le théorème de Stokes sur les formes différentielles", "Le lemme de récurrence de Poincaré"]],

  ["Why did Albert Einstein originally introduce the cosmological constant Lambda into his field equations in 1917?",
    ["To allow for a static, non-expanding universe balanced against gravitational collapse", "To theoretically explain the discrete quantum energy levels observed in atomic electron orbitals", "To reconcile general relativity mathematically with Newtonian gravitational epicyclic predictions", "To account for the flat rotation curves of spiral galaxies without invoking invisible dark matter halos"],
    "Pourquoi Albert Einstein a-t-il initialement introduit la constante cosmologique Lambda dans ses équations du champ en 1917 ?",
    ["Pour permettre l'existence d'un univers statique qui ne s'effondre pas sous sa propre gravité", "Pour expliquer théoriquement la quantification des niveaux d'énergie discrets des orbitales atomiques", "Pour réconcilier rigoureusement la relativité générale avec les prédictions épicycliques newtoniennes", "Pour rendre compte de la courbe de rotation plate des galaxies spirales sans postuler de matière noire"]],

  ["Under what conditions do the Einstein field equations reduce directly to Newton's law of universal gravitation and Poisson's equation?",
    ["Weak gravitational fields, test body speeds much slower than c, and static matter distributions", "Extremely strong gravitational fields located in the immediate vicinity of rotating black hole horizons", "Vast cosmological scales where global spatial curvature is strictly positive and finite across the manifold", "Microscopic subatomic dimensions where quantum electrodynamic vacuum fluctuations dominate spacetime"],
    "Sous quelles conditions physiques les équations du champ d'Einstein redonnent-elles la loi de Newton et l'équation de Poisson ?",
    ["Un champ gravitationnel faible, des vitesses faibles devant c et une distribution de matière quasi statique", "Un champ gravitationnel extrêmement intense au voisinage immédiat de l'horizon d'un trou noir de Kerr", "Une échelle purement cosmologique où la courbure spatiale globale est strictement positive et finie partout", "Une échelle microscopique subatomique où les fluctuations quantiques du vide dominent la trame spatiale"]],

  ["In empty space where the stress-energy tensor is zero and Lambda is neglected, what condition describes spacetime curvature?",
    ["The Ricci tensor must vanish identically, while the Riemann tensor may remain nonzero", "The entire Riemann curvature tensor must vanish, leaving spacetime strictly Euclidean", "The metric tensor must become equal to the spatial identity matrix in all coordinates", "The speed of light must diverge toward infinity throughout the vacuum region"],
    "Dans le vide où le tenseur énergie-impulsion est nul et sans constante cosmologique, quelle équation régit la courbure selon la relativité générale ?",
    ["Le tenseur de Ricci R mu nu doit être identiquement nul, bien que le tenseur de Riemann puisse être non nul", "Le tenseur de courbure de Riemann complet doit s'annuler, rendant l'espace totalement plat", "Le tenseur métrique doit être égal à la matrice identité dans tous les repères", "La vitesse de propagation de la lumière doit diverger vers l'infini"]],

  // --- Section 7: Experimental Tests of General Relativity (Q76 - Q88) ---
  ["How much anomalous perihelion precession per century did general relativity successfully explain for the orbit of Mercury?",
    ["Forty-three arcseconds per century", "Five thousand arcseconds per century", "Zero point five arcseconds per century", "Three hundred and sixty degrees per century"],
    "Quelle valeur d'avance anormale du périhélie de Mercure par siècle la relativité générale a-t-elle expliquée avec succès, résolvant une énigme inexplicable par Newton ?",
    ["Quarante-trois secondes d'arc par siècle", "Cinq mille secondes d'arc par siècle", "Zéro virgule cinq seconde d'arc par siècle", "Trois cent soixante degrés par siècle"]],

  ["Before general relativity explained Mercury's anomalous precession, what hypothetical planet was proposed to perturb its orbit?",
    ["Vulcan", "Planet Nine", "Nemesis", "Phaethon"],
    "Avant que la relativité générale n'explique l'anomalie de Mercure, quelle planète hypothétique Urbain Le Verrier avait-il supposée pour perturber son orbite ?",
    ["Vulcain", "La planète Neuf", "Némésis", "Phaéton"]],

  ["Which British astronomer led the famous 1919 solar eclipse expedition to the island of Príncipe that verified the gravitational deflection of starlight by the Sun?",
    ["Sir Arthur Stanley Eddington", "Sir James Hopwood Jeans", "Sir Fred Hoyle", "Lord Ernest Rutherford"],
    "Quel astronome britannique a dirigé la célèbre expédition de l'éclipse solaire de 1919 sur l'île de Principe ayant confirmé la déviation gravitationnelle de la lumière ?",
    ["Arthur Eddington", "James Jeans", "Fred Hoyle", "Ernest Rutherford"]],

  ["What angular deflection does general relativity predict for starlight grazing the limb of the Sun, double the Newtonian corpuscular value?",
    ["Approximately one point seven five arcseconds", "Approximately forty-three arcseconds", "Approximately zero point one arcseconds", "Approximately ten degrees of arc"],
    "Quelle déviation angulaire la relativité générale prédit-elle pour un rayon lumineux rasant le limbe du Soleil, valeur double de la prédiction newtonienne ?",
    ["Environ une virgule soixante-quinze seconde d'arc", "Environ quarante-trois secondes d'arc", "Environ zéro virgule une seconde d'arc", "Environ dix degrés d'angle"]],

  ["What happens to the frequency of photons climbing out of a deep gravitational potential well toward a distant observer?",
    ["Their frequency decreases, shifting toward longer red wavelengths", "Their frequency increases, shifting toward shorter violet wavelengths", "Their speed drops below c while their frequency remains unchanged", "Their polarization mode switches from linear to circular states"],
    "Qu'advient-il de la fréquence d'un photon s'échappant d'un puits de potentiel gravitationnel intense vers un observateur situé en altitude ?",
    ["Sa fréquence diminue, se décalant vers les plus grandes longueurs d'onde rouges", "Sa fréquence augmente, se décalant vers les courtes longueurs d'onde bleues", "Sa vitesse diminue en dessous de c tandis que sa fréquence reste fixe", "Sa polarisation bascule spontanément d'un mode linéaire à un mode circulaire"]],

  ["How did the 1959 Pound-Rebka experiment at Harvard University measure gravitational redshift over a height of twenty-two point five metres?",
    ["By exploiting the recoil-free Mössbauer effect with iron-57 gamma-ray resonant absorption", "By synchronizing cesium atomic clocks flown on commercial passenger jets", "By analyzing radar pulses reflected off the surface of the planet Venus", "By tracking the spectral emission lines of white dwarf stars in binary pairs"],
    "Comment l'expérience de Pound-Rebka réalisée en 1959 à l'université Harvard a-t-elle mesuré le décalage gravitationnel sur une hauteur de vingt-deux mètres et demi ?",
    ["En exploitant l'effet Mössbauer d'absorption résonante de rayons gamma sur du fer 57", "En synchronisant des horloges atomiques au césium embarquées dans des avions de ligne", "En analysant l'écho d'impulsions radar réfléchies sur la surface de Vénus", "En mesurant les raies d'émission d'une naine blanche dans un système binaire"]],

  ["What did the 1971 Hafele-Keating experiment confirm by flying cesium atomic clocks around the world on commercial airliners?",
    ["Both special-relativistic kinematic time dilation and general-relativistic gravitational time dilation", "The continuous existence of high-frequency gravitational radiation emitted by rotating jet turbine engines", "The precise absolute directional velocity vector of Earth relative to the stationary luminiferous aether", "A systematic retardation of atomic clock frequencies caused by terrestrial magnetic dipolar induction forces"],
    "Qu'a confirmé l'expérience de Hafele-Keating en 1971 en faisant voyager des horloges atomiques autour du monde à bord d'avions de ligne ?",
    ["À la fois la dilatation cinématique de la relativité restreinte et le décalage gravitationnel de la relativité générale", "L'existence d'un flux continu d'ondes gravitationnelles de haute fréquence émises par les réacteurs d'avions", "Le vecteur vitesse absolu du déplacement de la Terre par rapport à un éther luminifère immobile universel", "Un ralentissement systématique des fréquences atomiques causé par l'induction magnétique du globe terrestre"]],

  ["Why must GPS satellite systems apply daily relativistic time adjustments totaling approximately thirty-eight microseconds per day?",
    ["Gravitational time dilation advances satellite clocks by forty-five microseconds daily, offset by seven microseconds of kinematic lag", "Atmospheric tropospheric and ionospheric refraction delays satellite radio transmissions by thirty-eight microseconds each day", "Direct solar wind photon radiation pressure mechanically retards the resonant frequency of rubidium oscillators in orbit", "Earth's geomagnetic dipole field continuously shifts the atomic hyperfine ground-state transitions in satellite receivers"],
    "Pourquoi les satellites du système GPS doivent-ils appliquer une correction relativiste quotidienne d'environ trente-huit microsecondes par jour ?",
    ["Le décalage gravitationnel avance les horloges de quarante-cinq microsecondes, atténué par sept microsecondes de retard cinématique", "La réfraction troposphérique et ionosphérique ralentit la transmission des signaux radioélectriques de façon cumulée", "La pression mécanique de radiation exercée par le vent solaire retarde les oscillateurs au rubidium embarqués en orbite", "Le champ magnétique dipolaire de la Terre déplace continuellement les transitions hyperfines des horloges de bord"]],

  ["What is the Shapiro time delay, demonstrated in 1964 by bouncing radar signals off Venus and Mercury?",
    ["Radar signals take longer to travel past a massive body because spacetime curvature increases the effective path length", "Radio waves lose kinetic energy and travel at sub-light velocity through the dense interplanetary charged plasma wind", "Radar pulses are temporarily delayed and phase-shifted by atomic absorption resonances within the solar corona gases", "Planetary rocky surfaces absorb incoming radar waves and re-emit them outward after a brief intrinsic fluorescence delay"],
    "Qu'est-ce que l'effet Shapiro, mis en évidence par Irwin Shapiro en 1964 en envoyant des signaux radar vers Vénus et Mercure ?",
    ["Les signaux radar mettent plus de temps à transiter près d'un corps massif car la courbure allonge la distance effective", "Les ondes radioélectriques perdent de l'énergie et ralentissent sous la vitesse c dans le plasma ionisé du vent solaire", "Les impulsions radar restent temporairement piégées par des résonances d'absorption atomique dans la couronne solaire", "Les surfaces planétaires rocheuses absorbent les ondes incidentes pour les réémettre après un bref retard de fluorescence"]],

  ["What astrophysical phenomenon occurs when a massive foreground cluster curves the light from a background source into multiple arcs or an Einstein ring?",
    ["Gravitational lensing", "Chromatic aberration", "Synchrotron emission", "Optical diffraction"],
    "Quel phénomène astrophysique se produit lorsqu'une galaxie massive dévie la lumière d'un quasar lointain, créant des images multiples ou un anneau d'Einstein ?",
    ["Une lentille gravitationnelle", "Une aberration chromatique", "Un rayonnement synchrotron", "Une diffraction optique"]],

  ["What causes the geodetic precession of a gyroscope orbiting a massive central body like Earth?",
    ["The gyroscope's spin axis tilts as it moves through the static curvature of curved spacetime", "Residual atmospheric drag exerts an unbalanced mechanical torque on the gyroscope gimbal mount", "The electromagnetic interaction between the rotor's surface charge and Earth's dipole field", "Centrifugal stress forces that distort the spherical rotor along its rotational equator"],
    "Qu'est-ce qui provoque la précession géodétique d'un gyroscope en orbite autour d'un astre massif comme la Terre ?",
    ["L'axe du gyroscope bascule en suivant la courbure statique de l'espace-temps courbe", "Le frottement résiduel de l'atmosphère exerce un couple mécanique sur le boîtier", "L'interaction entre le champ magnétique terrestre et la charge du rotor", "Des forces centrifuges internes comprimant la structure du gyroscope"]],

  ["What is frame dragging, also known as the Lense-Thirring effect, predicted by general relativity around rotating bodies?",
    ["A rotating mass drags local spacetime around with it, forcing nearby free-falling objects to rotate", "A moving planet pulls the primordial cosmic microwave background into magnetic alignment with its geomagnetic poles", "Stellar rotation causes passing starlight to bend exclusively and asymmetrically in the direction of its spin axis", "The rotational mechanical kinetic energy of a celestial body is converted entirely into static dipolar electric fields"],
    "Qu'est-ce que l'effet Lense-Thirring, ou entraînement des référentiels, prédit par la relativité générale autour des corps en rotation ?",
    ["Une masse en rotation entraîne littéralement l'espace-temps environnant dans son mouvement", "Une planète en orbite attire et aligne le rayonnement fossile du fond diffus avec ses pôles magnétiques propres", "La rotation d'un astre massif fait dévier les rayons lumineux incidents exclusivement dans l'orientation de son axe de rotation", "L'énergie cinétique de rotation mécanique de l'étoile est intégralement transformée en champs électrostatiques dipolaires"]],

  ["What did NASA's Gravity Probe B satellite mission successfully measure using ultra-precise quartz gyroscopes?",
    ["Both the geodetic effect and frame dragging around Earth", "The invariant rest mass of the hypothetical graviton particle", "The variation of light speed during intense solar coronal mass ejections", "The net electrostatic charge accumulated in Earth's ionosphere"],
    "Qu'a mesuré avec succès la mission spatiale Gravity Probe B de la NASA lancée en 2004 à l'aide de gyroscopes ultra-précis en quartz ?",
    ["À la fois l'effet géodétique et l'entraînement des référentiels autour de la Terre", "La masse propre d'un hypothétique graviton", "La variation de la vitesse de la lumière lors des éruptions solaires", "La charge électrostatique globale de la haute ionosphère"]],

  // --- Section 8: Gravitational Waves & Exact Spacetime Solutions (Q89 - Q100) ---
  ["What are gravitational waves in the theoretical framework of general relativity?",
    ["Ripples in the curvature of spacetime that propagate as transverse quadrupole waves at light speed", "Longitudinal acoustic compression waves propagating through dense filaments of cosmic cold dark matter", "High-frequency electromagnetic oscillations generated by accelerating electric dipole charges in vacuum", "Static scalar potential perturbations that periodically modulate the physical strength of Newton's constant"],
    "Que sont les ondes gravitationnelles dans le cadre théorique de la relativité générale ?",
    ["Des ondulations de la courbure de l'espace-temps se propageant comme des ondes quadrupolaires à la vitesse de la lumière", "Des ondes de compression acoustique longitudinale se propageant à travers les filaments de matière noire froide", "Des rayonnements électromagnétiques de haute énergie émis par des distributions dipolaires de charges dans le vide", "Des perturbations scalaires stationnaires modulant périodiquement l'intensité de la constante gravitationnelle de Newton"]],

  ["Why is there no dipole gravitational radiation in general relativity, requiring a time-varying quadrupole moment to generate waves?",
    ["Conservation of linear momentum forbids gravitational dipole radiation", "Gravitational fields cannot transport negative mechanical energy states", "Black holes possess spherical event horizons that damp out odd multipole orders", "Gravitational wave propagation speed is strictly locked to the speed of light"],
    "Pourquoi n'existe-t-il aucun rayonnement gravitationnel dipolaire en relativité générale, imposant au minimum un moment quadrupolaire variable ?",
    ["La conservation de la quantité de mouvement interdit tout rayonnement dipolaire gravitationnel", "Le champ de gravitation ne peut pas transporter d'états d'énergie négative", "Les trous noirs ont des horizons sphériques qui étouffent les multipôles impairs", "Les ondes gravitationnelles voyagent rigoureusement à la vitesse de la lumière"]],

  ["What two transverse polarization states do gravitational waves possess in general relativity?",
    ["Plus polarization and cross polarization", "Left-handed circular polarization and right-handed circular polarization only", "Scalar breathing mode and vector longitudinal mode", "Transverse electric polarization and transverse magnetic polarization"],
    "Quels sont les deux modes de polarisation transversale que possèdent les ondes gravitationnelles en relativité générale ?",
    ["La polarisation plus et la polarisation croix", "Uniquement la polarisation circulaire gauche et la polarisation circulaire droite", "Le mode scalaire de respiration et le mode vectoriel longitudinal", "La polarisation transversale magnétique et la polarisation transversale électrique"]],

  ["What astronomical observation provided the first indirect evidence for gravitational waves, earning the 1993 Nobel Prize in Physics?",
    ["The orbital decay of the binary pulsar PSR B1913+16 matching gravitational radiation energy loss", "The optical and infrared tracking of stellar orbits around the supermassive black hole at the center of the Milky Way", "Periodic radio pulse anomalies and rotational glitches detected from rapidly spinning neutron stars in the Crab Nebula", "High-precision orbital timing variations recorded for Jupiter's Galilean moons during mutual occultations and transits"],
    "Quelle observation astronomique a fourni la première preuve indirecte de l'existence des ondes gravitationnelles, récompensée par le prix Nobel de physique en 1993 ?",
    ["Le rétrécissement orbital du pulsar binaire PSR B1913+16 conforme aux pertes d'énergie par rayonnement gravitationnel", "La détection et le suivi infrarouge des orbites d'étoiles autour du trou noir supermassif tapi au centre de la Voie lactée", "Des anomalies périodiques d'impulsions radio et des ralentissements de rotation observés sur le pulsar du Crabe", "Les mesures chronométriques des éclipses et des occultations mutuelles des lunes galiléennes autour de la planète Jupiter"]],

  ["On September 14, 2015, what cosmic event produced the gravitational waves directly detected by Advanced LIGO (GW150914)?",
    ["The merger of two stellar-mass black holes approximately one point three billion light-years away", "The explosive direct collision of two carbon-oxygen white dwarf stars triggering a Type Ia supernova", "The catastrophic gravitational collapse of an entire supermassive galactic nucleus forming a bright quasar", "A giant energetic magnetar flare producing beamed ultra-high-energy gamma-ray bursts within the Milky Way galaxy"],
    "Le quatorze septembre 2015, quel événement cosmique a produit les ondes gravitationnelles directement détectées par l'observatoire Advanced LIGO (GW150914) ?",
    ["La fusion de deux trous noirs stellaires situés à environ un virgule trois milliard d'années-lumière", "La collision frontale explosive de deux naines blanches déclenchant une supernova thermonucléaire de type Ia", "L'effondrement gravitationnel cataclysmique d'un cœur galactique entier donnant naissance à un quasar lumineux", "Un sursaut géant ultra-énergétique produit par la rupture de la croûte d'un magnétar au sein de la Voie lactée"]],

  ["How did the multi-messenger observation of GW170817 confirm the propagation speed of gravitational waves?",
    ["Gravitational waves and gamma rays arrived within one point seven seconds across one hundred and thirty million light-years, showing wave speed equals c", "Gravitational waves arrived three full weeks prior to optical light photons by taking shortcuts through compact extra spatial dimensions", "Gravitational wave signals arrived with an extensive systematic delay relative to radio emission owing to dense interstellar plasma dispersion", "The incoming gravitational wavefront registered simultaneously across all worldwide interferometers without any measurable propagation transit time"],
    "Comment l'observation multi-messagers de GW170817 (fusion de deux étoiles à neutrons) a-t-elle confirmé la vitesse des ondes gravitationnelles ?",
    ["Les ondes gravitationnelles et le sursaut gamma sont arrivés avec un écart de seulement une virgule sept seconde sur cent trente millions d'années-lumière, prouvant que leur vitesse égale c", "Les ondes gravitationnelles ont devancé les photons de trois semaines en empruntant des raccourcis dans des dimensions spatiales supplémentaires", "Le signal gravitationnel a été enregistré avec un retard considérable sur le rayonnement radio à cause de la dispersion dans les poussières", "Le train d'ondes a été perçu instantanément et simultanément sur l'ensemble des détecteurs terrestres sans aucun temps de propagation mesurable"]],

  ["In 1916, Karl Schwarzschild derived the first exact non-trivial solution to Einstein's vacuum field equations. What does it describe?",
    ["Spacetime geometry outside a static, spherically symmetric, non-rotating uncharged mass", "A homogeneous and isotropic cosmic spacetime geometry expanding dynamically under positive dark energy acceleration", "The stationary spacetime geometry of a rapidly rotating charged Kerr-Newman black hole possessing an outer ergosphere", "The non-linear head-on collision of two impulsive planar gravitational shockwaves propagating through empty vacuum spacetime"],
    "En 1916, Karl Schwarzschild a établi la première solution exacte non triviale des équations d'Einstein. Quel système physique décrit-elle ?",
    ["La géométrie de l'espace-temps à l'extérieur d'une masse statique, sphérique, sans rotation ni charge électrique", "La géométrie cosmologique d'un univers homogène et isotrope en expansion accélérée sous l'action d'une énergie noire positive", "L'espace-temps stationnaire d'un trou noir de Kerr-Newman en rotation rapide possédant une charge électrique et une vaste ergosphère", "La collision frontale non linéaire de deux ondes de choc gravitationnelles planes impulsives se propageant dans le vide absolu"]],

  ["What formula gives the Schwarzschild radius r sub s of a non-rotating mass M, where G is Newton's gravitational constant and c is light speed?",
    ["Two times G times M divided by c squared", "G times M divided by two times c squared", "Four times pi times G times M divided by c cubed", "The square root of G times M over c"],
    "Quelle formule donne le rayon de Schwarzschild r indice s pour un corps sans rotation de masse M, avec G la constante de gravitation et c la vitesse de la lumière ?",
    ["Deux fois G fois M divisé par c au carré", "G fois M divisé par deux fois c au carré", "Quatre fois pi fois G fois M divisé par c au cube", "La racine carrée de G fois M divisé par c"]],

  ["What is the event horizon of a static Schwarzschild black hole?",
    ["A one-way causal boundary from within which no particle or light signal can escape to the outside universe", "A rigid impenetrable physical surface composed entirely of ultra-dense gravitationally degenerate neutron matter", "A spherical boundary where classical gravitational attraction forces cancel out completely due to quantum vacuum interference", "A coordinate sphere beyond which coordinate time flows backward continuously relative to an idealized distant cosmic observer"],
    "Qu'est-ce que l'horizon des événements d'un trou noir de Schwarzschild statique ?",
    ["Une frontière causale à sens unique de laquelle aucune particule ni aucun rayon lumineux ne peut s'échapper vers l'extérieur", "Une surface matérielle rigide et impénétrable entièrement constituée de matière neutronique dégénérée ultra-dense", "Une frontière sphérique où les forces d'attraction gravitationnelle s'annulent complètement par interférence quantique du vide", "Une sphère de coordonnées au-delà de laquelle le temps s'écoule continuellement à rebours pour un observateur cosmique distant"]],

  ["What exact solution to the Einstein field equations, discovered in 1963 by Roy Kerr, describes spacetime around a rotating uncharged black hole?",
    ["The Kerr metric, featuring an ergosphere outside the event horizon where spacetime is dragged", "The anisotropic Friedmann metric, modeling an oscillating cyclic universe undergoing periodic non-singular bounces", "The Milne metric, describing an idealized empty hyperbolic Milne universe expanding uniformly through Minkowski spacetime", "The Gödel metric solution, permitting closed timelike causal curves through the rigid global rotation of cosmic pressureless dust"],
    "Quelle solution exacte des équations d'Einstein, découverte en 1963 par Roy Kerr, décrit l'espace-temps autour d'un trou noir en rotation ?",
    ["La métrique de Kerr, caractérisée par une ergosphère externe où l'espace-temps est entraîné", "La métrique de Friedmann anisotrope, modélisant un univers cyclique oscillant effectuant des rebonds gravitationnels réguliers", "La métrique de Milne, représentant un modèle cosmologique hyperbolique totalement vide en expansion uniforme dans l'espace de Minkowski", "La métrique de Gödel, autorisant des boucles temporelles fermées grâce à une rotation globale homogène de la matière cosmique"]],

  ["What theoretical mechanism allows energy to be extracted from the ergosphere of a rotating Kerr black hole?",
    ["The Penrose process, where an infalling particle splits so that a negative-energy piece enters the horizon while an augmented piece escapes", "Quantum Hawking radiation, wherein virtual particle-antiparticle pairs spontaneously separate and tunnel across the event horizon", "Gravitational coherent condensation, whereby high-density neutrino beams self-focus into amplified stimulated radiation bursts", "Relativistic magnetic reconnection, wherein twisted magnetic flux ropes violently snap and fling energetic coronal plasma outward"],
    "Quel mécanisme théorique, proposé par Roger Penrose, permet d'extraire de l'énergie de l'ergosphère d'un trou noir de Kerr en rotation ?",
    ["Le processus de Penrose, où une particule se brise en laissant tomber un fragment d'énergie négative tandis que l'autre s'échappe avec un surcroît d'énergie", "Le rayonnement de Hawking, par lequel des paires virtuelles particule-antiparticule se séparent et franchissent l'horizon par effet tunnel", "La condensation gravitationnelle cohérente, où des flux denses de neutrinos se focalisent spontanément en impulsions stimulées amplifiées", "La reconnexion magnétique relativiste, où des lignes de flux tressées se rompent brutalement en expulsant du plasma coronal très énergétique"]],

  ["What exact metric solution to general relativity describes a homogeneous, isotropic, expanding or contracting universe in standard cosmology?",
    ["The Friedmann-Lemaître-Robertson-Walker metric", "The Schwarzschild-de Sitter exterior geometry", "The Reissner-Nordström charged solution", "The Taub-NUT vacuum spacetime"],
    "Quelle solution métrique exacte de la relativité générale décrit un univers homogène et isotrope en expansion ou en contraction, servant de base au modèle cosmologique standard ?",
    ["La métrique de Friedmann-Lemaître-Robertson-Walker", "La géométrie extérieure de Schwarzschild-de Sitter", "La solution chargée de Reissner-Nordström", "L'espace-temps de Taub-NUT dans le vide"]]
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
  name: 'General & Special Relativity',
  nameFr: 'Relativité Générale et Restreinte',
  slug: SLUG,
  category: 'science',
  tags: ['physics', 'relativity'],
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

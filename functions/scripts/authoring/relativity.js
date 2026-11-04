const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'general-and-special-relativity';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Foundations of Special Relativity & Speed of Light
  ["What is the first fundamental postulate of Albert Einstein's 1905 special theory of relativity?",
    ["The laws of physics take identical forms in all inertial reference frames", "The speed of light varies linearly with the velocity of the emitting source", "Gravitational mass is strictly proportional to electrostatic charge", "Mechanical kinetic energy is conserved in all non-inertial frames"],
    "Quel est le premier postulat fondamental de la théorie de la relativité restreinte formulée par Albert Einstein en 1905 ?",
    ["Les lois de la physique ont la même forme dans tous les référentiels inertiels", "La vitesse de la lumière dépend de la vitesse de la source émettrice", "La masse gravitationnelle est proportionnelle à la charge électrique", "L'énergie cinétique mécanique est conservée dans les repères accélérés"]],

  ["What is the second postulate of special relativity regarding the propagation speed of light in vacuum?",
    ["Light propagates in vacuum with a constant speed c that is independent of the motion of the emitter or observer", "Light accelerates continuously when travelling in the forward direction of orbital motion of the emitting celestial body", "The velocity of light increases proportionally with the frequency of the emitted photon", "Light slows down when moving perpendicular to the direction of Earth's orbital velocity vector"],
    "Quel est le second postulat de la relativité restreinte concernant la vitesse de la lumière dans le vide ?",
    ["La lumière se propage dans le vide à une vitesse constante c indépendante du mouvement de la source ou de l'observateur", "La lumière accélère continuellement lorsqu'elle voyage dans le sens du mouvement orbital direct de l'astre céleste émetteur", "La vitesse de la lumière augmente avec la fréquence du photon émis dans le vide", "La lumière ralentit lorsqu'elle traverse le plan orbital terrestre perpendiculairement"]],

  ["Which famous 1887 optical interferometer experiment conclusively refuted the existence of a stationary luminiferous aether?",
    ["The Michelson-Morley experiment", "The Davisson-Germer electron diffraction trial", "The Young double-slit interference demonstration", "The Stern-Gerlach atomic beam deflection experiment"],
    "Quelle célèbre expérience d'interférométrie optique menée en 1887 a réfuté de manière concluante l'existence de l'éther luminifère ?",
    ["L'expérience de Michelson et Morley", "L'expérience de Davisson et Germer", "La démonstration des fentes de Young", "L'expérience de déviation de Stern et Gerlach"]],

  ["What algebraic factor, universally denoted gamma, quantifies relativistic dilation and contraction effects at relative velocity v?",
    ["The Lorentz factor, equal to 1 / sqrt(1 - v^2 / c^2)", "The Planck constant ratio, equal to h / (2 * pi)", "The fine-structure coupling constant, equal to e^2 / (4 * pi * epsilon_0 * hbar * c)", "The Hubble expansion parameter, equal to H_0 * d"],
    "Quel facteur algébrique, universellement noté gamma, quantifie les effets relativistes de dilatation et de contraction à la vitesse v ?",
    ["Le facteur de Lorentz, égal à 1 / sqrt(1 - v^2 / c^2)", "Le rapport de constante de Planck, égal à h / (2 * pi)", "La constante de structure fine, égale à e^2 / (4 * pi * epsilon_0 * hbar * c)", "Le paramètre d'expansion de Hubble, égal à H_0 * d"]],

  ["How does the duration of a process measured by an observer in relative motion compare with the proper time measured in the rest frame?",
    ["The moving observer measures a longer time interval due to relativistic time dilation", "The moving observer measures a significantly shorter time interval due to coordinate temporal contraction", "Both observers measure an identical time interval because time is absolute", "The time interval fluctuates sinusoidally with the direction of motion"],
    "Comment la durée mesurée par un observateur en mouvement relatif se compare-t-elle au temps propre mesuré dans le référentiel de repos ?",
    ["L'observateur en mouvement mesure une durée plus longue en raison de la dilatation temporelle", "L'observateur en mouvement relatif mesure une durée significativement plus courte par contraction temporelle", "Les deux observateurs mesurent des durées identiques car le temps est absolu", "La durée fluctue de façon sinusoïdale selon la direction du déplacement"]],

  ["What relativistic geometric effect causes an object moving at speed v to appear shortened along its direction of motion?",
    ["Lorentz length contraction, reducing length by a factor of 1 / gamma", "Doppler spectral broadening, expanding apparent dimensions isotropically", "Gravitational tidal compression, flattening the object perpendicularly", "Fresnel drag, elongating the trailing edge of the moving body"],
    "Quel effet géométrique relativiste raccourcit un objet en mouvement à vitesse v le long de sa direction de déplacement ?",
    ["La contraction des longueurs de Lorentz, réduisant la longueur par 1 / gamma", "L'élargissement spectral Doppler, étirant les dimensions de façon isotrope", "La compression de marée gravitationnelle, aplatissant l'objet transversalement", "L'entraînement de Fresnel, allongeant la partie arrière du corps mobile"]],

  ["Why is simultaneity of two spatially separated events not absolute in special relativity?",
    ["Events that occur at the same time in one reference frame occur at different times in relatively moving frames", "Light signals undergo chromatic dispersion across vacuum space and reach different spatial detectors at irregular intervals", "Clocks in different reference frames experience spontaneous gravitational decoherence", "Observers cannot agree on spatial coordinates without exchanging quantum-entangled particles"],
    "Pourquoi la simultanéité de deux événements spatialement séparés n'est-elle pas absolue en relativité restreinte ?",
    ["Deux événements simultanés dans un repère se produisent à des instants différents dans un autre repère en mouvement", "Les signaux lumineux subissent une dispersion chromatique dans le vide et atteignent les détecteurs à des intervalles irréguliers", "Les horloges de repères différents subissent une décohérence spontanée", "Les observateurs ne peuvent s'accorder sans échanger de particules intriquées"]],

  ["What invariant physical quantity characterizes the interval between two events in flat Minkowski spacetime?",
    ["The spacetime interval s^2 = -c^2 * dt^2 + dx^2 + dy^2 + dz^2", "The kinetic energy difference delta E = 1/2 * m * v^2", "The absolute spatial distance delta r = sqrt(dx^2 + dy^2 + dz^2)", "The Newtonian universal gravitational potential difference"],
    "Quelle grandeur physique invariante caractérise l'intervalle entre deux événements dans l'espace-temps plat de Minkowski ?",
    ["L'intervalle d'espace-temps s^2 = -c^2 * dt^2 + dx^2 + dy^2 + dz^2", "La variation d'énergie cinétique delta E = 1/2 * m * v^2", "La distance spatiale absolue delta r = sqrt(dx^2 + dy^2 + dz^2)", "La différence de potentiel gravitationnel newtonien universel"]],

  ["What classification applies to a spacetime interval where delta s^2 < 0 (using the mostly positive metric signature - + + +)?",
    ["A timelike interval, meaning a massive particle can travel between the two events", "A spacelike interval, meaning that no causal light signal can ever connect the two separate events", "A lightlike or null interval, traversed exclusively by massless photons", "An imaginary interval, violating the causal ordering of physical laws"],
    "Quelle classification s'applique à un intervalle d'espace-temps où delta s^2 < 0 (avec la signature métrique - + + +) ?",
    ["Un intervalle de genre temps, permettant à une particule massive de relier les deux événements", "Un intervalle de genre espace, interdisant formellement tout lien causal supraluminique entre les deux événements", "Un intervalle de genre lumière ou nul, parcouru uniquement par les photons", "Un intervalle imaginaire, violant l'ordre causal des lois physiques"]],

  ["What classification applies to a spacetime interval where delta s^2 > 0 (using the - + + + signature)?",
    ["A spacelike interval, where no signal traveling at or below light speed can connect the events", "A timelike interval, allowing an uninterrupted physical clock to be present at both consecutive events", "A null interval, representing the trajectory of a laser pulse in vacuum", "A hyperbolic horizon, bounding the causal boundary of a black hole"],
    "Quelle classification s'applique à un intervalle d'espace-temps où delta s^2 > 0 (signature métrique - + + +) ?",
    ["Un intervalle de genre espace, aucun signal ne pouvant relier les événements sans dépasser c", "Un intervalle de genre temps, permettant à une horloge matérielle continue d'être présente aux deux événements", "Un intervalle nul, représentant la trajectoire d'un faisceau laser dans le vide", "Un horizon hyperbolique, délimitant la frontière causale d'un trou noir"]],

  // 11-20: Relativistic Kinematics, Dynamics & Paradoxes
  ["Which famous formula expresses the relativistic mass-energy equivalence of a stationary body with rest mass m?",
    ["E_0 = m * c^2", "E_0 = 1/2 * m * c^2", "E_0 = m * c / h", "E_0 = 2 * m * c^2"],
    "Quelle formule célèbre exprime l'équivalence masse-énergie au repos d'un corps de masse m ?",
    ["E_0 = m * c^2", "E_0 = 1/2 * m * c^2", "E_0 = m * c / h", "E_0 = 2 * m * c^2"]],

  ["What is the complete relativistic energy-momentum invariant relation for a particle with rest mass m and momentum p?",
    ["E^2 = (p * c)^2 + (m * c^2)^2", "E = p * c + m * c^2", "E^2 = (p * c)^2 - (m * c^2)^2", "E = 1/2 * p^2 / m + m * c^2"],
    "Quelle est la relation invariante complète énergie-impulsion relativiste pour une particule de masse au repos m et d'impulsion p ?",
    ["E^2 = (p * c)^2 + (m * c^2)^2", "E = p * c + m * c^2", "E^2 = (p * c)^2 - (m * c^2)^2", "E = 1/2 * p^2 / m + m * c^2"]],

  ["For a massless photon (m = 0), what fundamental relationship connects its total energy E to its momentum p?",
    ["E = p * c", "E = 1/2 * p * c", "E = p^2 * c / 2", "E = p / c"],
    "Pour un photon sans masse (m = 0), quelle relation fondamentale relie son énergie totale E à son impulsion p ?",
    ["E = p * c", "E = 1/2 * p * c", "E = p^2 * c / 2", "E = p / c"]],

  ["How does the relativistic momentum p of a particle with rest mass m vary as its speed v approaches the speed of light c?",
    ["It grows without bound toward infinity as gamma approaches infinity", "It saturates asymptotically at a constant finite maximum ceiling equal to m * c", "It decreases to zero due to length contraction of the particle", "It oscillates between positive and negative momentum eigenstates"],
    "Comment l'impulsion relativiste p d'une particule de masse m évolue-t-elle lorsque sa vitesse v approche celle de la lumière c ?",
    ["Elle croît sans limite vers l'infini car le facteur gamma tend vers l'infini", "Elle plafonne de manière asymptotique à une valeur maximale finie constante égale à m * c", "Elle décroît jusqu'à zéro en raison de la contraction spatiale", "Elle oscille entre des états propres d'impulsion positive et négative"]],

  ["How does relativistic velocity addition prevent two objects moving at 0.8c in opposite directions from exceeding c relative to each other?",
    ["The Einstein velocity addition formula u' = (u + v) / (1 + u * v / c^2) yields approximately 0.976c", "The Galilean addition law u' = u + v applies, yielding 1.6c in all reference frames", "Spontaneous pair production consumes excess kinetic energy to enforce subluminal motion", "Space contracts to zero volume along the collision axis to halt both approaching bodies"],
    "Comment la composition relativiste des vitesses empêche-t-elle deux objets se croisant à 0,8c de dépasser c l'un par rapport à l'autre ?",
    ["La formule d'addition d'Einstein u' = (u + v) / (1 + u * v / c^2) donne environ 0,976c", "La loi d'addition galiléenne u' = u + v s'applique et donne 1,6c dans tous les repères", "Une création spontanée de paires dissipe l'énergie pour imposer une vitesse sublumineuse", "L'espace se contracte jusqu'à un volume nul pour immobiliser les deux objets"]],

  ["What resolves the apparent contradiction in the classic twin paradox where the traveling twin returns younger than the stay-at-home twin?",
    ["The traveling twin must accelerate and change reference frames, breaking symmetry between the two paths through spacetime", "The stay-at-home twin experiences continuous gravitational redshift caused by proximity to the terrestrial magnetic core", "The traveling twin's atomic clocks are physically damaged by cosmic ray bombardment in deep space", "Special relativity fails completely whenever any physical clock travels beyond the solar system"],
    "Qu'est-ce qui résout la contradiction apparente du paradoxe des jumeaux où le voyageur revient plus jeune que son jumeau terrestre ?",
    ["Le jumeau voyageur accélère et change de référentiel, brisant la symétrie des trajectoires dans l'espace-temps", "Le jumeau sédentaire subit un décalage spectral gravitationnel continu causé par la proximité du noyau magnétique terrestre", "Les horloges du voyageur sont endommagées par le rayonnement cosmique de l'espace profond", "La relativité restreinte cesse de s'appliquer dès qu'une horloge quitte le système solaire"]],

  ["What optical phenomenon, observed for light emitted perpendicular to the motion of a source, is a direct consequence of time dilation?",
    ["The transverse Doppler effect", "The longitudinal Doppler blue shift", "The Cherenkov radiation cone", "The Compton backward scattering effect"],
    "Quel phénomène optique, observé pour une lumière émise perpendiculairement au mouvement de la source, découle de la dilatation temporelle ?",
    ["L'effet Doppler transverse", "Le décalage spectral longitudinal vers le bleu", "Le cône de rayonnement Cherenkov", "L'effet de rétrodiffusion Compton"]],

  ["How did Bruno Rossi and David Hall experimentally confirm relativistic time dilation in 1941 using atmospheric muons?",
    ["By showing that high-speed cosmic ray muons survive to reach sea level in far greater numbers than their rest-frame lifetime predicts", "By bouncing high-frequency radar pulses off descending cosmic muons to measure an apparent relativistic length contraction", "By observing that stationary muons in underground mines decay into positrons faster than surface muons", "By detecting Cherenkov flashes from muons exceeding the speed of light in deep Antarctic ice"],
    "Comment Bruno Rossi et David Hall ont-ils confirmé la dilatation temporelle en 1941 à l'aide des muons atmosphériques ?",
    ["En montrant que les muons cosmiques rapides atteignent le niveau de la mer en nombre bien supérieur à leur durée de vie au repos", "En envoyant des impulsions radar de haute fréquence sur les muons pour mesurer directement leur contraction spatiale", "En observant que les muons au repos en profondeur se désintègrent plus vite qu'en surface", "En captant des éclairs Cherenkov de muons dépassant la vitesse de la lumière dans la glace"]],

  ["In the barn-pole paradox, why can a 20-meter pole fit inside a 10-meter barn from the barn frame, but not from the pole frame?",
    ["Because of the relativity of simultaneity: closing the front and back doors is simultaneous in the barn frame but not in the pole frame", "Because the speeding pole undergoes permanent plastic mechanical deformation upon passing across the front entrance doorway", "Because light travels at different speeds along the front and rear walls of the wooden barn", "Because quantum tunneling allows the front tip of the pole to pass through the solid rear wall"],
    "Dans le paradoxe du train ou du hangar, pourquoi une perche de 20 mètres entre-t-elle dans un hangar de 10 mètres selon le hangar ?",
    ["En raison de la relativité de la simultanéité : la fermeture des portes est simultanée dans le hangar mais pas pour la perche", "Parce que la perche en mouvement rapide subit une déformation mécanique plastique permanente en franchissant l'entrée", "Parce que la lumière se propage à des vitesses inégales le long des parois du hangar", "Parce que l'effet tunnel quantique permet à la perche de traverser la paroi arrière sans choc"]],

  ["What mathematical object represents the four-velocity of a massive particle traveling along worldline x^mu(tau)?",
    ["The four-vector U^mu = dx^mu / dtau, whose Minkowski norm is always equal to -c^2", "The scalar invariant sigma = d^2 x / dt^2, representing Newtonian instantaneous acceleration", "The second-rank antisymmetric tensor F^mu_nu, representing electromagnetic field coupling", "The rank-four curvature tensor R^lambda_sigma_mu_nu, describing local Riemannian curvature"],
    "Quel objet mathématique représente la quadrivitesse d'une particule massive le long de sa ligne d'univers x^mu(tau) ?",
    ["Le quadrivecteur U^mu = dx^mu / dtau, dont la norme minkowskienne vaut toujours -c^2", "Le scalaire invariant sigma = d^2 x / dt^2, représentant l'accélération newtonienne", "Le tenseur antisymétrique d'ordre deux F^mu_nu, représentant le champ électromagnétique", "Le tenseur de courbure d'ordre quatre R^lambda_sigma_mu_nu, décrivant la courbure riemannienne"]],

  // 21-30: Equivalence Principle & Foundations of General Relativity
  ["What physical assertion forms the core of the Weak Equivalence Principle (WEP)?",
    ["The gravitational mass of an object is strictly identical to its inertial mass, ensuring all bodies fall with equal acceleration in a vacuum", "Electromagnetic radiation waves exert identical radiant pressure on all metallic and non-metallic conducting surfaces in space", "Gravitational force vectors cancel out exactly at the geometric center of any rotating galaxy", "Nuclear binding energy converts entirely into kinetic energy during thermonuclear fission"],
    "Quelle affirmation physique constitue le cœur du principe d'équivalence faible (WEP) ?",
    ["La masse gravitationnelle est strictement égale à la masse inerte, assurant une chute identique pour tous les corps dans le vide", "Le rayonnement électromagnétique exerce une pression de radiation rigoureusement identique sur tous les corps conducteurs", "Les forces de gravitation s'annulent exactement au centre géométrique des galaxies", "L'énergie de liaison nucléaire se transforme totalement en énergie cinétique lors de la fission"]],

  ["What classic experimental apparatus did Loránd Eötvös use to verify the equivalence of gravitational and inertial mass with high precision?",
    ["The torsion balance, comparing gravitational torque with centrifugal inertial torque", "The Fabry-Pérot resonant optical cavity, measuring micro-scale light interference fringes in vacuum", "The Cavendish magnetic induction coil, measuring Eddy currents in rotating spheres", "The Foucault pendulum, tracking the diurnal rotation of the Earth's crust"],
    "Quel dispositif expérimental Loránd Eötvös a-t-il utilisé pour vérifier l'égalité des masses inerte et gravitationnelle ?",
    ["La balance de torsion, comparant le couple gravitationnel au couple inertiel centrifuge", "La cavité optique résonante de Fabry-Pérot, mesurant les franges d'interférence lumineuse sous vide", "La bobine d'induction de Cavendish, mesurant les courants de Foucault dans des sphères", "Le pendule de Foucault, enregistrant la rotation diurne de la croûte terrestre"]],

  ["In Einstein's famous elevator thought experiment, what physical situation is indistinguishable from being in a uniform gravitational field?",
    ["Being inside an enclosed chamber accelerating uniformly in deep space far from all gravitational sources", "Floating completely weightlessly inside an unpowered spacecraft placed in steady circular orbit around the Earth", "Rotating rapidly inside a hollow centrifuge with constant angular frequency", "Hovering at the exact Lagrange L1 equilibrium point between the Earth and the Sun"],
    "Dans l'expérience de pensée de l'ascenseur d'Einstein, quelle situation physique est indiscernable d'un champ de gravitation uniforme ?",
    ["Être dans une cabine fermée accélérant uniformément dans l'espace loin de toute masse", "Flotter parfaitement en impesanteur dans un vaisseau spatial non propulsé placé en orbite circulaire autour de la Terre", "Tourner rapidement à l'intérieur d'une centrifugeuse à vitesse angulaire constante", "Être immobile au point d'équilibre de Lagrange L1 entre la Terre et le Soleil"]],

  ["What distinguishes the Strong Equivalence Principle (SEP) from the Einstein Equivalence Principle (EEP)?",
    ["The SEP asserts that gravitational self-energy falls with the exact same acceleration as all other forms of mass-energy", "The SEP applies strictly and exclusively to massless leptons and gauge bosons propagating along null geodesics in vacuum", "The SEP requires the gravitational constant G to decrease linearly with cosmological cosmic time", "The SEP posits that quantum entanglement cannot transmit information faster than light speed"],
    "En quoi le principe d'équivalence fort (SEP) se distingue-t-il du principe d'équivalence d'Einstein (EEP) ?",
    ["Le SEP affirme que l'auto-énergie gravitationnelle chute avec la même accélération que toute autre énergie", "Le SEP s'applique strictement et exclusivement aux leptons sans masse se propageant le long de géodésiques nulles dans le vide", "Le SEP exige que la constante de gravitation G décroisse au cours du temps cosmologique", "Le SEP stipule que l'intrication quantique ne peut transmettre d'information supraluminique"]],

  ["According to general relativity, what replaces the Newtonian concept of gravitational force pulling objects toward massive bodies?",
    ["Objects follow straightest possible paths (geodesics) through curved four-dimensional spacetime", "Virtual graviton gauge particles transmit instantaneous mechanical momentum across empty flat Euclidean space", "Dark matter filaments create electrostatic pressure gradients that guide celestial orbits", "Cosmic magnetic flux tubes channel planetary motions along equipotential surfaces"],
    "Selon la relativité générale, qu'est-ce qui remplace le concept newtonien d'une force de gravité attirant les corps ?",
    ["Les objets suivent les trajectoires les plus droites possibles (géodésiques) dans un espace-temps courbé", "Des particules virtuelles de gravitons transmettent une impulsion instantanée à travers un espace plat euclidien", "Des filaments de matière noire créent des gradients de pression guidant les orbites", "Des tubes de flux magnétique canalisent les planètes le long de surfaces équipotentielles"]],

  ["What principle states that the equations of physics must maintain the exact same mathematical form under arbitrary coordinate transformations?",
    ["The principle of general covariance", "The principle of stationary action", "The holographic boundary correspondence principle", "The Machian inertial frame dragging hypothesis"],
    "Quel principe stipule que les lois de la physique doivent conserver la même forme sous tout changement arbitraire de coordonnées ?",
    ["Le principe de covariance générale", "Le principe de moindre action stationnaire", "Le principe de correspondance holographique", "L'hypothèse d'entraînement inertiel de Mach"]],

  ["What mathematical equation describes the trajectory of a freely falling test particle in a curved spacetime?",
    ["The geodesic equation d^2 x^mu / dtau^2 + Gamma^mu_alpha_beta * (dx^alpha / dtau) * (dx^beta / dtau) = 0", "The Lorentz electromagnetic force equation dp / dt = q * (E + v x B) describing charged particle trajectories", "The Schrödinger wave equation i * hbar * dpsi / dt = H * psi", "The Navier-Stokes fluid momentum equation rho * Du / Dt = -grad p + mu * div grad u"],
    "Quelle équation mathématique décrit la trajectoire d'une particule test en chute libre dans un espace-temps courbé ?",
    ["L'équation des géodésiques d^2 x^mu / dtau^2 + Gamma^mu_alpha_beta * (dx^alpha / dtau) * (dx^beta / dtau) = 0", "L'équation de force électromagnétique de Lorentz dp / dt = q * (E + v x B) décrivant les particules chargées", "L'équation d'onde de Schrödinger i * hbar * dpsi / dt = H * psi", "L'équation de quantité de mouvement de Navier-Stokes rho * Du / Dt = -grad p + mu * div grad u"]],

  ["What geometric connection coefficients appear in the geodesic equation to correct for coordinate curvature and non-inertial effects?",
    ["The Christoffel symbols of the second kind (affine connection Gamma^lambda_mu_nu)", "The completely antisymmetric Levi-Civita permutation symbols epsilon_alpha_beta_gamma_delta", "The Dirac gamma matrices gamma^0, gamma^1, gamma^2, gamma^3", "The Kronecker delta tensor components delta^mu_nu"],
    "Quels coefficients de connexion géométrique apparaissent dans l'équation des géodésiques pour corriger la courbure des coordonnées ?",
    ["Les symboles de Christoffel de seconde espèce (connexion affine Gamma^lambda_mu_nu)", "Les symboles de permutation totalement antisymétriques de Levi-Civita epsilon_alpha_beta_gamma_delta", "Les matrices gamma de Dirac gamma^0, gamma^1, gamma^2, gamma^3", "Les composantes du tenseur delta de Kronecker delta^mu_nu"]],

  ["What physical interpretation did Arthur Eddington give to the geodesic motion of freely falling particles in general relativity?",
    ["They feel no weight or proper acceleration, experiencing true free-fall inertia in their local frame", "They experience intense internal centrifugal shear tension that continuously deforms their atomic electron orbitals", "They emit continuous synchrotron radiation as they curve through vacuum electromagnetic fields", "They lose mass exponentially by radiating high-frequency neutrinos into the vacuum"],
    "Quelle interprétation Arthur Eddington a-t-il donnée du mouvement géodésique des particules en chute libre en relativité générale ?",
    ["Elles ne ressentent aucun poids ni accélération propre, vivant une inertie parfaite dans leur repère local", "Elles subissent une violente tension centrifuge interne déformant de façon permanente leurs orbitales électroniques", "Elles émettent un rayonnement synchrotron continu en traversant le vide électromagnétique", "Elles perdent de la masse par émission continue de neutrinos de haute énergie"]],

  ["What experimental principle asserted that the local properties of an inertial frame depend on the global mass distribution of the universe?",
    ["Mach's principle", "The Pauli exclusion principle", "The correspondence principle of Bohr", "The Born probabilistic postulate"],
    "Quel principe d'inspiration einsteinienne affirmait que les propriétés locales de l'inertie dépendent de la distribution des masses dans l'Univers ?",
    ["Le principe de Mach", "Le principe d'exclusion de Pauli", "Le principe de correspondance de Bohr", "Le postulat probabiliste de Born"]],

  // 31-40: Mathematical Apparatus: Tensors, Curvature & Field Equations
  ["Which rank-two symmetric tensor describes the geometry of spacetime by specifying the squared distance between adjacent points?",
    ["The metric tensor g_mu_nu", "The stress-energy tensor T_mu_nu", "The electromagnetic field tensor F_mu_nu", "The Ricci curvature tensor R_mu_nu"],
    "Quel tenseur symétrique d'ordre deux décrit la géométrie de l'espace-temps en définissant la distance carrée entre points voisins ?",
    ["Le tenseur métrique g_mu_nu", "Le tenseur énergie-impulsion T_mu_nu", "Le tenseur électromagnétique F_mu_nu", "Le tenseur de Ricci R_mu_nu"]],

  ["Which differential operator generalises the partial derivative to ensure tensorial covariance in curved manifolds?",
    ["The covariant derivative nabla_mu", "The Lie derivative along a Killing vector field", "The exterior exterior-derivative operator d", "The Laplace-Beltrami scalar divergence operator"],
    "Quel opérateur différentiel généralise la dérivée partielle pour assurer la covariance tensorielle dans les variétés courbées ?",
    ["La dérivée covariante nabla_mu", "La dérivée de Lie le long d'un champ de vecteurs de Killing", "L'opérateur de différentielle extérieure d", "L'opérateur scalaire de divergence de Laplace-Beltrami"]],

  ["Which rank-four tensor fully encodes the intrinsic curvature and tidal forces of a four-dimensional Riemannian manifold?",
    ["The Riemann curvature tensor R^rho_sigma_mu_nu", "The Einstein tensor G_mu_nu", "The Weyl conformal tensor C_alpha_beta_gamma_delta", "The Cotton-York trace-free tensor C_i_j_k"],
    "Quel tenseur d'ordre quatre encode intégralement la courbure intrinsèque et les forces de marée d'une variété riemannienne ?",
    ["Le tenseur de courbure de Riemann R^rho_sigma_mu_nu", "Le tenseur d'Einstein G_mu_nu", "Le tenseur conforme de Weyl C_alpha_beta_gamma_delta", "Le tenseur sans trace de Cotton-York C_i_j_k"]],

  ["How is the rank-two Ricci curvature tensor R_mu_nu obtained from the Riemann curvature tensor?",
    ["By contracting the first and third indices of the Riemann tensor: R_mu_nu = R^lambda_mu_lambda_nu", "By taking the total covariant divergence of the metric tensor: R_mu_nu = nabla_lambda g_mu_nu throughout spacetime", "By anti-symmetrizing the second and fourth indices of the Weyl tensor", "By taking the exterior wedge product of two Christoffel connection one-forms"],
    "Comment le tenseur de courbure de Ricci d'ordre deux R_mu_nu est-il obtenu à partir du tenseur de Riemann ?",
    ["En contractant le premier et le troisième indice du tenseur de Riemann : R_mu_nu = R^lambda_mu_lambda_nu", "En calculant la divergence covariante complète du tenseur métrique : R_mu_nu = nabla_lambda g_mu_nu dans l'espace-temps", "En antisymétrisant les deuxième et quatrième indices du tenseur de Weyl", "En effectuant le produit extérieur de deux 1-formes de connexion de Christoffel"]],

  ["What scalar quantity is obtained by contracting the Ricci tensor with the inverse metric tensor (g^mu_nu * R_mu_nu)?",
    ["The Ricci scalar or scalar curvature R", "The Kretschmann curvature invariant K", "The Euler topological characteristic chi", "The cosmological constant lambda"],
    "Quelle grandeur scalaire est obtenue en contractant le tenseur de Ricci avec le tenseur métrique inverse (g^mu_nu * R_mu_nu) ?",
    ["Le scalaire de Ricci ou courbure scalaire R", "L'invariant de courbure de Kretschmann K", "La caractéristique topologique d'Euler chi", "La constante cosmologique lambda"]],

  ["Which rank-two tensor appears on the left-hand side of Einstein's field equations and possesses zero covariant divergence (nabla_mu G^mu_nu = 0)?",
    ["The Einstein tensor G_mu_nu = R_mu_nu - 1/2 * R * g_mu_nu", "The stress-energy-momentum tensor T_mu_nu", "The Cotton-Weyl conformal curvature tensor C_mu_nu_lambda", "The torsion tensor S^lambda_mu_nu in teleparallel gravity"],
    "Quel tenseur d'ordre deux apparaît à gauche des équations d'Einstein et possède une divergence covariante nulle (nabla_mu G^mu_nu = 0) ?",
    ["Le tenseur d'Einstein G_mu_nu = R_mu_nu - 1/2 * R * g_mu_nu", "Le tenseur énergie-impulsion T_mu_nu", "Le tenseur de courbure conforme de Cotton-Weyl C_mu_nu_lambda", "Le tenseur de torsion S^lambda_mu_nu en gravité téléparallèle"]],

  ["What fundamental mathematical identity guarantees that the covariant divergence of the Einstein tensor vanishes identically?",
    ["The contracted Bianchi identities", "The Gauss-Bonnet topological theorem", "The Frobenius integrability theorem", "The Stokes differential form identity"],
    "Quelle identité mathématique fondamentale garantit que la divergence covariante du tenseur d'Einstein est identiquement nulle ?",
    ["Les identités de Bianchi contractées", "Le théorème topologique de Gauss-Bonnet", "Le théorème d'intégrabilité de Frobenius", "L'identité différentielle de Stokes"]],

  ["What physical entity is described by the stress-energy tensor T_mu_nu on the right-hand side of Einstein's field equations?",
    ["The density and flux of energy, momentum, shear stress, and pressure throughout spacetime", "The spatial distribution of static electric charge densities and magnetic dipole moments across three-dimensional space", "The quantum expectation value of Higgs vacuum expectation field amplitudes", "The topological defect winding number of cosmic string networks"],
    "Quelle entité physique est décrite par le tenseur énergie-impulsion T_mu_nu à droite des équations du champ d'Einstein ?",
    ["La densité et le flux d'énergie, d'impulsion, de contraintes de cisaillement et de pression", "La distribution spatiale des densités de charges électriques statiques et des moments dipolaires magnétiques", "La valeur moyenne dans le vide de l'amplitude du champ scalaire de Higgs", "Le nombre d'enroulement topologique des réseaux de cordes cosmiques"]],

  ["What is the value of the coupling constant kappa connecting the Einstein tensor to the stress-energy tensor (G_mu_nu = kappa * T_mu_nu)?",
    ["Kappa = 8 * pi * G / c^4", "Kappa = 4 * pi * G / c^2", "Kappa = 16 * pi * G / c^3", "Kappa = 2 * G / (pi * c^4)"],
    "Quelle est la valeur de la constante de couplage kappa reliant le tenseur d'Einstein au tenseur énergie-impulsion (G_mu_nu = kappa * T_mu_nu) ?",
    ["Kappa = 8 * pi * G / c^4", "Kappa = 4 * pi * G / c^2", "Kappa = 16 * pi * G / c^3", "Kappa = 2 * G / (pi * c^4)"]],

  ["Why did Albert Einstein introduce the cosmological constant Lambda into his field equations in 1917?",
    ["To permit a static, non-expanding model of the universe balanced against gravitational collapse", "To fully account for the anomalous magnetic dipole moment of leptons when subjected to intense cosmic magnetic fields", "To explain the quantization of electric charge in curved geometries", "To prevent singularities from forming inside rotating black hole event horizons"],
    "Pourquoi Albert Einstein a-t-il introduit la constante cosmologique Lambda dans ses équations de champ en 1917 ?",
    ["Pour permettre un modèle d'Univers statique en équilibre contre l'effondrement gravitationnel", "Pour rendre compte du moment magnétique dipolaire anomal des leptons soumis à des champs magnétiques intenses", "Pour rendre compte de la quantification de la charge électrique en géométrie courbée", "Pour empêcher la formation de singularités au cœur des trous noirs en rotation"]],

  // 41-50: Classical Experimental Tests of General Relativity
  ["Which orbital anomaly of Mercury, unexplained by Newtonian planetary perturbation theory, provided the first triumph of general relativity?",
    ["The anomalous perihelion precession of 43 arcseconds per century", "The secular expansion of Mercury's semi-major axis by 10 kilometers per year", "The orbital resonance lock with Venus at a 3:2 spin-orbit ratio", "The sudden retrograde drift of Mercury's magnetic pole positions"],
    "Quelle anomalie orbitale de Mercure, inexpliquée par les perturbations newtoniennes, a constitué le premier triomphe de la relativité générale ?",
    ["L'avance anormale du périhélie de 43 secondes d'arc par siècle", "L'expansion séculaire du demi-grand axe de 10 kilomètres par an", "La résonance orbitale avec Vénus selon un rapport 3:2 spin-orbite", "La dérive rétrograde brutale des pôles magnétiques de Mercure"]],

  ["During which historic event in May 1919 did Arthur Eddington and Frank Watson Dyson confirm light bending around the Sun?",
    ["A total solar eclipse observed from the island of Príncipe and Sobral, Brazil", "A rare planetary transit of Venus observed from the Royal Greenwich Astronomical Observatory", "A lunar eclipse observed across the Mediterranean naval observatories", "A perihelion conjunction of Jupiter with the Pleiades open cluster"],
    "Lors de quel événement historique en mai 1919 Arthur Eddington et Frank Dyson ont-ils confirmé la déviation de la lumière par le Soleil ?",
    ["Une éclipse solaire totale observée depuis l'île de Principe et Sobral au Brésil", "Un rare transit planétaire de Vénus observé depuis l'Observatoire astronomique royal de Greenwich", "Une éclipse lunaire observée depuis plusieurs bases navales méditerranéennes", "Une conjonction au périhélie de Jupiter avec l'amas ouvert des Pléiades"]],

  ["What theoretical deflection angle does general relativity predict for a grazing starlight ray passing the limb of the Sun?",
    ["Approximately 1.75 arcseconds (twice the Newtonian corpuscular value of 0.875 arcseconds)", "Approximately 0.44 arcseconds (corresponding to exactly half of the Newtonian corpuscular prediction)", "Approximately 3.50 arcseconds (four times the Newtonian ballistic value)", "Exactly zero, because photons carry no rest mass in Euclidean space"],
    "Quel angle de déviation théorique la relativité générale prédit-elle pour un rayon rasant le limbe du Soleil ?",
    ["Environ 1,75 seconde d'arc (le double de la prédiction corpusculaire newtonienne de 0,875 seconde d'arc)", "Environ 0,44 seconde d'arc (correspondant exactement à la moitié de la valeur corpusculaire newtonienne)", "Environ 3,50 secondes d'arc (quatre fois la valeur balistique newtonienne)", "Exactement zéro, les photons ne possédant aucune masse au repos"]],

  ["What landmark 1959 experiment at Harvard University confirmed gravitational redshift using the Mössbauer effect in the Jefferson Tower?",
    ["The Pound-Rebka experiment", "The Hafele-Keating atomic clock flight", "The Shapiro radar bounce experiment", "The Gravity Probe A suborbital rocket flight"],
    "Quelle expérience historique menée en 1959 à Harvard a confirmé le décalage gravitationnel vers le rouge par effet Mössbauer ?",
    ["L'expérience de Pound et Rebka", "Le vol d'horloges atomiques de Hafele et Keating", "L'expérience d'écho radar de Shapiro", "Le vol de fusée suborbitale Gravity Probe A"]],

  ["What physical consequence of general relativity was verified in 1971 by flying cesium atomic clocks around the world on commercial airliners?",
    ["The combined kinematic time dilation and gravitational time dilation predicted by relativity (Hafele-Keating experiment)", "The continuous direct emission of quadrupole gravitational waves from rapidly spinning jet engine turbine blades", "The frame-dragging rotation of Earth's magnetic mantle on atomic nuclear spins", "The spontaneous decay of cesium nucleons into strange quarks during high-altitude cruising"],
    "Quelle conséquence de la relativité a été vérifiée en 1971 en embarquant des horloges au césium sur des avions de ligne (Hafele-Keating) ?",
    ["La combinaison de la dilatation cinématique et de la dilatation gravitationnelle du temps", "L'émission directe d'ondes gravitationnelles quadripolaires par les aubes de turbines en rotation rapide des réacteurs d'avion", "L'entraînement de repère du manteau terrestre sur les spins des noyaux atomiques", "La désintégration spontanée des nucléons de césium en quarks étranges en altitude"]],

  ["What fourth classic test of general relativity, proposed by Irwin Shapiro in 1964, measures the time delay of radar signals passing near a massive body?",
    ["The Shapiro time delay (gravitational time delay)", "The Lense-Thirring frame-dragging precession", "The geodetic de Sitter orbital drift", "The cosmological redshift expansion parameter"],
    "Quel quatrième test classique de la relativité générale, proposé par Irwin Shapiro en 1964, mesure le retard d'un signal radar rasant un astre ?",
    ["L'effet Shapiro (retard gravitationnel)", "La précession d'entraînement de Lense-Thirring", "La dérive géodétique de de Sitter", "Le paramètre cosmologique d'expansion vers le rouge"]],

  ["Why must GPS satellite navigation systems incorporate relativistic corrections into their atomic clock timing signals?",
    ["Satellite clocks run faster by ~38 microseconds per day due to gravitational time dilation outpacing kinematic slowing", "Satellite clocks run slower by approximately 120 microseconds per day due to relativistic residual atmospheric friction drag", "Solar wind radiation pressure induces periodic time dilation shifts of two milliseconds every hour", "Orbital eccentricity causes the atomic clocks to switch periodically between proper and coordinate time"],
    "Pourquoi les systèmes de navigation GPS doivent-ils intégrer des corrections relativistes dans leurs signaux d'horloge ?",
    ["Les horloges en orbite avancent d'environ 38 microsecondes par jour en raison du potentiel gravitationnel", "Les horloges en orbite retardent de 120 microsecondes par jour en raison du frottement résiduel atmosphérique relativiste", "La pression de radiation du vent solaire décale les horloges de deux millisecondes par heure", "L'excentricité orbitale fait basculer les horloges entre temps propre et temps coordonné"]],

  ["What relativistic orbital effect, confirmed with extreme precision by Gravity Probe B in 2011, causes a gyroscope in polar Earth orbit to precess due to spacetime curvature?",
    ["Geodetic precession (the de Sitter effect)", "The classical Larmor orbital magnetic precession", "The Thomas spin-orbit Thomas-precession", "The Chandler wobble of the polar axis"],
    "Quel effet relativiste orbital, confirmé par Gravity Probe B en 2011, fait précessionner un gyroscope polaire du fait de la courbure spatio-temporelle ?",
    ["La précession géodétique (effet de Sitter)", "La précession magnétique orbitale classique de Larmor", "La précession de Thomas spin-orbite", "L'oscillation polaire de Chandler"]],

  ["What second relativistic effect confirmed by Gravity Probe B is caused by the rotation of the Earth dragging spacetime around with it?",
    ["Frame-dragging (the Lense-Thirring effect)", "The Poynting-Robertson orbital radiation drag effect", "The Yarkovsky thermal orbital drift", "The Alcubierre metric expansion wave"],
    "Quel second effet relativiste confirmé par Gravity Probe B est causé par la rotation de la Terre qui entraîne l'espace-temps autour d'elle ?",
    ["L'entraînement des référentiels (effet Lense-Thirring)", "Le freinage radiatif orbital relativiste de Poynting-Robertson", "La dérive thermique orbitale de Yarkovsky", "L'onde d'expansion de la métrique d'Alcubierre"]],

  ["Which astrophysical binary system provided the first indirect observational evidence for the existence of gravitational waves through its orbital decay?",
    ["The Hulse-Taylor binary pulsar PSR B1913+16", "The Cygnus X-1 stellar-mass black hole binary", "The Sirius binary star system (Sirius A and white dwarf Sirius B)", "The Scorpius X-1 low-mass X-ray binary system"],
    "Quel système astrophysique binaire a fourni la première preuve observationnelle indirecte des ondes gravitationnelles par son déclin orbital ?",
    ["Le pulsar binaire de Hulse-Taylor PSR B1913+16", "Le binaire Cygnus X-1 abritant un trou noir stellaire", "Le système stellaire binaire de Sirius (Sirius A et Sirius B)", "Le système binaire X de faible masse Scorpius X-1"]],

  // 51-60: Schwarzschild Metric & Static Black Holes
  ["Who derived the first exact vacuum solution to Einstein's field equations in 1916 while serving on the Russian front in World War I?",
    ["Karl Schwarzschild", "Alexander Friedmann", "Willem de Sitter", "Subrahmanyan Chandrasekhar"],
    "Qui a trouvé la première solution exacte dans le vide des équations d'Einstein en 1916 alors qu'il servait sur le front russe ?",
    ["Karl Schwarzschild", "Alexandre Friedmann", "Willem de Sitter", "Subrahmanyan Chandrasekhar"]],

  ["What geometric symmetry characterizes the spacetime described by the Schwarzschild metric?",
    ["Static and spherically symmetric vacuum spacetime", "Stationary and axisymmetric vacuum spacetime", "Homogeneous and isotropic expanding cosmological spacetime", "Conformally flat spacetime with uniform negative curvature"],
    "Quelle symétrie géométrique caractérise l'espace-temps décrit par la métrique de Schwarzschild ?",
    ["Un espace-temps vide statique et à symétrie sphérique", "Un espace-temps vide stationnaire et à symétrie axiale", "Un espace-temps cosmologique en expansion homogène et isotrope", "Un espace-temps multipolaire plat avec une courbure négative uniforme"]],

  ["What is the mathematical expression for the Schwarzschild radius r_s of an object with mass M?",
    ["The radius r_s = 2 * G * M / c^2", "The radius r_s = G * M / (2 * c^2)", "The radius r_s = sqrt(G * M / c^2)", "The radius r_s = 4 * pi * G * M / c^3"],
    "Quelle est l'expression mathématique du rayon de Schwarzschild r_s d'un corps de masse M ?",
    ["Le rayon r_s = 2 * G * M / c^2", "Le rayon r_s = G * M / (2 * c^2)", "Le rayon r_s = sqrt(G * M / c^2)", "Le rayon r_s = 4 * pi * G * M / c^3"]],

  ["Approximately what would be the Schwarzschild radius of the Earth if all its mass were compressed into a black hole?",
    ["Approximately 9 millimeters", "Approximately 3 kilometers", "Approximately 1 meter", "Approximately 6,371 kilometers"],
    "Quel serait approximativement le rayon de Schwarzschild de la Terre si toute sa masse était comprimée en trou noir ?",
    ["Environ 9 millimètres", "Environ 3 kilomètres", "Environ 1 mètre", "Environ 6 371 kilomètres"]],

  ["What physical boundary marks the surface of a non-rotating Schwarzschild black hole from which nothing, not even light, can escape?",
    ["The event horizon, located at r = r_s", "The photon sphere, located at r = 1.5 * r_s", "The innermost stable circular orbit (ISCO), at r = 3 * r_s", "The static limit boundary, located at r = 2 * r_s"],
    "Quelle frontière physique marque la surface d'un trou noir de Schwarzschild d'où rien, pas même la lumière, ne peut s'échapper ?",
    ["L'horizon des événements, situé en r = r_s", "La sphère de photons, située en r = 1,5 * r_s", "L'orbite circulaire stable la plus interne (ISCO), en r = 3 * r_s", "La limite statique externe, située en r = 2 * r_s"]],

  ["What is the fundamental difference between the singularity at the event horizon (r = r_s) and the singularity at the center (r = 0) in Schwarzschild coordinates?",
    ["The horizon is a coordinate singularity removable by choosing appropriate coordinates, whereas r = 0 is a true physical curvature singularity", "Both are true physical singularities where all curvature invariants diverge to infinity", "The horizon is a physical curvature singularity while r = 0 is merely a harmless coordinate artifact", "Neither is a singularity; the Schwarzschild metric is globally regular everywhere in spacetime"],
    "Quelle différence sépare la singularité à l'horizon (r = r_s) de celle au centre (r = 0) en coordonnées de Schwarzschild ?",
    ["L'horizon est une singularité de coordonnées éliminable par changement de repère, tandis que r = 0 est une vraie singularité physique", "Toutes deux sont de vraies singularités physiques où les invariants de courbure divergent", "L'horizon est une singularité de courbure physique tandis que le centre n'est qu'un artifice", "Aucune n'est une singularité ; la métrique de Schwarzschild est régulière partout"]],

  ["Which coordinate system explicitly demonstrates that an infalling observer crosses the Schwarzschild event horizon smoothly without encountering infinite curvature?",
    ["Eddington-Finkelstein coordinates or Kruskal-Szekeres coordinates", "Standard Boyer-Lindquist coordinates", "Comoving Robertson-Walker coordinates", "Isotropic Cartesian coordinates with Newtonian gauge"],
    "Quel système de coordonnées montre qu'un observateur en chute libre traverse l'horizon de Schwarzschild sans subir de courbure infinie ?",
    ["Les coordonnées d'Eddington-Finkelstein ou de Kruskal-Szekeres", "Les coordonnées standard de Boyer-Lindquist", "Les coordonnées comobiles de Robertson-Walker", "Les coordonnées cartésiennes isotropes avec jauge newtonienne"]],

  ["What happens to the roles of the radial coordinate r and the temporal coordinate t inside the Schwarzschild event horizon (r < r_s)?",
    ["The radial coordinate r becomes timelike and the temporal coordinate t becomes spacelike, making motion toward r = 0 inevitable", "Both coordinates freeze and become null, halting all physical processes permanently", "The coordinates exchange spatial dimensions with angular coordinates theta and phi", "The time coordinate reverses direction, causing the infalling body to travel backward in time"],
    "Qu'advient-il des coordonnées radiale r et temporelle t à l'intérieur de l'horizon de Schwarzschild (r < r_s) ?",
    ["La coordonnée r devient de genre temps et t devient de genre espace, rendant la chute vers r = 0 inéluctable", "Les deux coordonnées deviennent nulles et figent tous les processus physiques", "Les coordonnées échangent leurs dimensions spatiales avec les angles theta et phi", "La coordonnée temporelle s'inverse, renvoyant le corps en chute vers le passé"]],

  ["What radius marks the circular orbit at which photons can orbit a Schwarzschild black hole on unstable trajectories?",
    ["The photon sphere at r = 1.5 * r_s (or 3 * G * M / c^2)", "The event horizon radius at r = 1.0 * r_s", "The Marginally Bound Orbit at r = 2.0 * r_s", "The Innermost Stable Circular Orbit at r = 3.0 * r_s"],
    "Quel rayon définit l'orbite circulaire sur laquelle des photons peuvent orbiter autour d'un trou noir de Schwarzschild de façon instable ?",
    ["La sphère de photons en r = 1,5 * r_s (soit 3 * G * M / c^2)", "Le rayon de l'horizon des événements en r = 1,0 * r_s", "L'orbite marginalement liée en r = 2,0 * r_s", "L'orbite circulaire stable la plus interne en r = 3,0 * r_s"]],

  ["What is the radius of the Innermost Stable Circular Orbit (ISCO) for a massive test particle orbiting a Schwarzschild black hole?",
    ["The orbital radius r_ISCO = 3 * r_s (or 6 * G * M / c^2)", "The orbital radius r_ISCO = 1.5 * r_s (or 3 * G * M / c^2)", "The orbital radius r_ISCO = 2 * r_s (or 4 * G * M / c^2)", "The orbital radius r_ISCO = 4.5 * r_s (or 9 * G * M / c^2)"],
    "Quel est le rayon de l'orbite circulaire stable la plus interne (ISCO) pour une particule massive autour d'un trou noir de Schwarzschild ?",
    ["Le rayon orbital r_ISCO = 3 * r_s (soit 6 * G * M / c^2)", "Le rayon orbital r_ISCO = 1,5 * r_s (soit 3 * G * M / c^2)", "Le rayon orbital r_ISCO = 2 * r_s (soit 4 * G * M / c^2)", "Le rayon orbital r_ISCO = 4,5 * r_s (soit 9 * G * M / c^2)"]],

  // 61-70: Rotating Black Holes & Kerr Metric
  ["Who derived the exact vacuum solution for an uncharged, rotating stationary black hole in 1963?",
    ["Roy Kerr", "Subrahmanyan Chandrasekhar", "Roger Penrose", "John Wheeler"],
    "Qui a découvert en 1963 la solution exacte dans le vide décrivant un trou noir en rotation non chargé ?",
    ["Roy Kerr", "Subrahmanyan Chandrasekhar", "Roger Penrose", "John Wheeler"]],

  ["What region lying outside the event horizon of a Kerr black hole forces all objects to rotate with the black hole due to extreme frame-dragging?",
    ["The ergosphere, bounded externally by the static limit", "The accretion torus, bounded by the magnetic Alfvén surface", "The Hawking radiation envelope, bounded by the Debye sphere", "The Oort cometary halo, bounded by the Roche tidal limit"],
    "Quelle région située hors de l'horizon d'un trou noir de Kerr contraint tout objet à tourner sous l'effet de l'entraînement de l'espace ?",
    ["L'ergosphère, délimitée extérieurement par la surface de limite statique", "Le tore d'accrétion, délimité par la surface magnétique d'Alfvén", "L'enveloppe de rayonnement de Hawking, délimitée par la sphère de Debye", "Le halo cométaire de Oort, délimité par la frontière des marées de Roche"]],

  ["What physical mechanism proposed by Roger Penrose in 1969 allows energy to be extracted from the ergosphere of a rotating Kerr black hole?",
    ["The Penrose process, where a decaying particle splits so that one piece with negative energy falls into the horizon while the other escapes with extra energy", "The Blandford-Znajek magneto-hydrodynamic jet extraction process", "The Hawking black hole evaporation mechanism through quantum tunneling", "The Bondi-Hoyle spherical gravitational gas accretion mechanism"],
    "Quel mécanisme théorique proposé par Roger Penrose en 1969 permet d'extraire de l'énergie de l'ergosphère d'un trou noir de Kerr en rotation ?",
    ["Le processus de Penrose, où une particule se scinde de sorte qu'un morceau d'énergie négative tombe dans l'horizon tandis que l'autre s'échappe", "Le processus magnéto-hydrodynamique d'extraction par jet de Blandford-Znajek", "Le mécanisme d'évaporation quantique des trous noirs par rayonnement de Hawking", "Le mécanisme sphérique d'accrétion gazeuse gravitationnelle de Bondi-Hoyle"]],

  ["What is the geometric shape of the physical singularity at the center of a rotating Kerr black hole?",
    ["A one-dimensional ring singularity in the equatorial plane", "A zero-dimensional point singularity at the coordinate origin", "A two-dimensional spherical surface matching the event horizon", "A helical string extending infinitely along the rotation axis"],
    "Quelle est la forme géométrique de la singularité physique au centre d'un trou noir de Kerr en rotation ?",
    ["Une singularité annulaire unidimensionnelle dans le plan équatorial", "Une singularité ponctuelle de dimension zéro à l'origine spatiale", "Une surface sphérique bidimensionnelle épousant l'horizon", "Une corde hélicoïdale s'étendant à l'infini le long de l'axe de rotation"]],

  ["What dimensionless spin parameter a* = J * c / (G * M^2) defines the theoretical upper bound for an extremal Kerr black hole?",
    ["Spin parameter a* = 1 (where the inner Cauchy horizon merges with the outer event horizon)", "Spin parameter a* = 0 (corresponding to a static Schwarzschild black hole)", "Spin parameter a* = 2 (where the ergosphere detaches completely from the horizon)", "Spin parameter a* = 1/2 (the limit where frame-dragging speed equals the speed of sound)"],
    "Quel paramètre de rotation sans dimension a* = J * c / (G * M^2) définit la limite supérieure d'un trou noir de Kerr extrémal ?",
    ["Le paramètre a* = 1 (l'horizon de Cauchy interne fusionnant avec l'horizon externe)", "Le paramètre a* = 0 (correspondant au trou noir statique de Schwarzschild)", "Le paramètre a* = 2 (où l'ergosphère se détache complètement de l'horizon)", "Le paramètre a* = 1/2 (limite où la vitesse d'entraînement atteint la vitesse du son)"]],

  ["What hypothetical object would result if a Kerr black hole had a spin parameter exceeding the extremal limit (a* > 1)?",
    ["A naked singularity, completely exposed to the rest of the universe without an enclosing event horizon", "A white dwarf star stabilized by electron degeneracy pressure", "A stable Einstein-Rosen wormhole traversable by human spacecraft", "A cosmic string network carrying topological magnetic monopoles"],
    "Quel objet hypothétique résulterait d'un trou noir de Kerr dont le paramètre de rotation dépasserait la limite extrémale (a* > 1) ?",
    ["Une singularité nue, exposée au reste de l'Univers sans horizon d'événements protecteur", "Une étoile naine blanche stabilisée par la pression d'électrons dégénérés", "Un trou de ver d'Einstein-Rosen stable et franchissable par des engins", "Un réseau de cordes cosmiques porteur de monopôles magnétiques"]],

  ["What celebrated conjecture formulated by Roger Penrose in 1969 asserts that all physical singularities in general relativity are always hidden behind event horizons?",
    ["The Cosmic Censorship Hypothesis", "The No-Hair Theorem of black hole uniqueness", "The Generalized Second Law of Black Hole Thermodynamics", "The Holographic Anti-de Sitter Correspondence Principle"],
    "Quelle conjecture célèbre formulée par Roger Penrose en 1969 affirme que toute singularité physique est cachée derrière un horizon ?",
    ["L'hypothèse de la censure cosmique", "Le théorème de calvitie sur l'unicité des trous noirs", "Le second principe généralisé de la thermodynamique des trous noirs", "Le principe de correspondance holographique anti-de Sitter"]],

  ["What fundamental theorem states that an isolated, stationary black hole is completely characterized by only three parameters: mass, charge, and angular momentum?",
    ["The No-Hair Theorem", "The Birkhoff spherical symmetry theorem", "The Penrose singularity theorem", "The Hawking area theorem"],
    "Quel théorème fondamental stipule qu'un trou noir stationnaire isolé est entièrement décrit par trois grandeurs : masse, charge et moment cinétique ?",
    ["Le théorème de calvitie (No-hair theorem)", "Le théorème de symétrie sphérique de Birkhoff", "Le théorème des singularités de Penrose", "Le théorème d'aire de Hawking"]],

  ["Which exact solution of Einstein's field equations describes a static, spherically symmetric black hole with electric charge Q?",
    ["The Reissner-Nordström metric", "The Kerr-Newman metric", "The Taub-NUT metric", "The Gödel rotating universe metric"],
    "Quelle solution exacte des équations d'Einstein décrit un trou noir statique à symétrie sphérique possédant une charge électrique Q ?",
    ["La métrique de Reissner-Nordström", "La métrique de Kerr-Newman", "La métrique de Taub-NUT", "La métrique d'Univers tournant de Gödel"]],

  ["Which exact solution describes the most general electrovacuum black hole in four dimensions, possessing mass, electric charge, and spin?",
    ["The Kerr-Newman metric", "The Schwarzschild-de Sitter metric", "The Lemaître-Tolman-Bondi metric", "The Vaidya radiating metric"],
    "Quelle solution exacte décrit le trou noir le plus général dans le vide électromagnétique à quatre dimensions, avec masse, charge et rotation ?",
    ["La métrique de Kerr-Newman", "La métrique de Schwarzschild-de Sitter", "La métrique de Lemaître-Tolman-Bondi", "La métrique rayonnante de Vaidya"]],

  // 71-80: Gravitational Waves & Detection
  ["What physical phenomenon do gravitational waves represent in the fabric of general relativity?",
    ["Propagating transverse ripples in spacetime curvature that travel at the speed of light", "Compressional longitudinal sound waves traveling through the luminiferous aether", "High-frequency electromagnetic radio bursts emitted by dark matter particles", "Oscillating magnetic scalar fields generated by nuclear transitions"],
    "Quel phénomène physique les ondes gravitationnelles représentent-elles dans le cadre de la relativité générale ?",
    ["Des ondulations transversales propagées de la courbure de l'espace-temps à la vitesse c", "Des ondes acoustiques longitudinales comprimant le milieu de l'éther luminifère", "Des bouffées radio électromagnétiques émises par la matière noire", "Des oscillations d'un champ magnétique scalaire générées par le noyau"]],

  ["Why can there be no monopole or dipole gravitational radiation in general relativity, requiring waves to originate from time-varying quadrupole moments?",
    ["Conservation of total mass-energy forbids monopole radiation, and conservation of linear momentum forbids dipole radiation", "The speed of light imposes an absolute limit on spherical expansion rates", "Electromagnetic gauge invariance neutralizes all spherically symmetric gravitational fields", "The Pauli exclusion principle prevents gravitons from sharing identical quantum orbital states"],
    "Pourquoi n'y a-t-il aucun rayonnement gravitationnel monopolaire ou dipolaire en relativité générale, exigeant une émission quadripolaire ?",
    ["La conservation de l'énergie interdit l'émission monopolaire et celle de l'impulsion interdit le dipôle", "La vitesse de la lumière impose une limite absolue à l'expansion sphérique", "L'invariance de jauge électromagnétique annule tout champ sphérique", "Le principe de Pauli interdit aux gravitons de partager le même état"]],

  ["What algebraic formula, derived by Einstein in 1918, calculates the gravitational wave power radiated by a system with quadrupole moment Q_ij?",
    ["The quadrupole formula: P = (G / (5 * c^5)) * (d^3 Q_ij / dt^3)^2", "The Stefan-Boltzmann radiation law: P = sigma * A * T^4", "The Larmor radiation formula: P = (2/3) * q^2 * a^2 / c^3", "The Poynting flux theorem: P = integral of (E x B) . dA"],
    "Quelle formule algébrique, établie par Einstein en 1918, calcule la puissance rayonnée en ondes gravitationnelles par un quadripôle Q_ij ?",
    ["La formule quadripolaire : P = (G / (5 * c^5)) * (d^3 Q_ij / dt^3)^2", "La loi de rayonnement de Stefan-Boltzmann : P = sigma * A * T^4", "La formule de rayonnement de Larmor : P = (2/3) * q^2 * a^2 / c^3", "Le théorème de flux de Poynting : P = intégrale de (E x B) . dA"]],

  ["What are the two independent polarization modes of a gravitational wave propagating in the transverse-traceless (TT) gauge?",
    ["Plus polarization (h_+) and cross polarization (h_x), rotated by 45 degrees relative to each other", "Left-handed and right-handed circularly polarized scalar compressions", "Longitudinal breathing modes and transversal vector shear vibrations", "Radial polarizations pointing directly toward and away from the source"],
    "Quels sont les deux modes de polarisation indépendants d'une onde gravitationnelle dans la jauge transverse sans trace (TT) ?",
    ["La polarisation plus (h_+) et la polarisation croix (h_x), tournées de 45 degrés l'une par rapport à l'autre", "Des compressions scalaires polarisées circulairement à gauche et à droite", "Des modes de respiration longitudinaux et des cisaillements vectoriels", "Des polarisations radiales pointant directement vers la source émettrice"]],

  ["What fractional change in arm length delta L / L does a gravitational wave detector like LIGO measure when a wave passes through?",
    ["The strain amplitude h, typically on the order of 10^-21 for astrophysical events", "The gravitational potential Phi, typically around 10^5 Joules per kilogram", "The energy density rho_gw, typically on the order of 10^-5 Joules per cubic meter", "The frequency dispersion shift delta f / f, typically around 10^-8 Hertz"],
    "Quelle variation relative de longueur delta L / L un interféromètre comme LIGO mesure-t-il lors du passage d'une onde gravitationnelle ?",
    ["L'amplitude de déformation h, typiquement de l'ordre de 10^-21 pour les événements astrophysiques", "Le potentiel gravitationnel Phi, voisin de 10^5 Joules par kilogramme", "La densité d'énergie rho_gw, voisine de 10^-5 Joules par mètre cube", "Le décalage de fréquence delta f / f, d'environ 10^-8 Hertz"]],

  ["What landmark event on September 14, 2015, marked the first direct observation of gravitational waves by the Advanced LIGO detectors?",
    ["GW150914, produced by the inspiral and coalescence of two stellar-mass black holes (~36 and ~29 solar masses)", "GW170817, produced by the collision of two binary neutron stars and accompanied by a kilonova", "GW190521, produced by the merger of two black holes in the pair-instability mass gap", "The detection of the stochastic gravitational wave background by the NANOGrav pulsar timing array"],
    "Quel événement historique le 14 septembre 2015 a marqué la première détection directe d'ondes gravitationnelles par LIGO ?",
    ["GW150914, produit par la fusion de deux trous noirs stellaires d'environ 36 et 29 masses solaires", "GW170817, produit par la collision de deux étoiles à neutrons avec kilonova", "GW190521, issu de la fusion de trous noirs dans la zone d'instabilité de paires", "La détection du fond stochastique gravitationnel par le réseau de pulsars NANOGrav"]],

  ["What historic multi-messenger event on August 17, 2017, combined gravitational wave detection with observations across the electromagnetic spectrum?",
    ["GW170817, the binary neutron star merger that produced gamma-ray bursts, optical transients, and synthesized heavy r-process elements", "GW150914, the black hole collision that illuminated nearby gas clouds with X-ray flares", "SN1987A, the supernova collapse that emitted a burst of neutrinos and optical light", "The tidal disruption event AT2018cow observed by ground optical telescopes and radio arrays"],
    "Quel événement d'astronomie multi-messagers le 17 août 2017 a couplé des ondes gravitationnelles à l'observation électromagnétique ?",
    ["GW170817, la fusion d'étoiles à neutrons ayant généré un sursaut gamma et forgé des éléments lourds", "GW150914, la collision de trous noirs ayant illuminé des nuages en rayons X", "SN1987A, l'effondrement de supernova ayant libéré des neutrinos et de la lumière", "L'événement de rupture par effet de marée AT2018cow suivi par des télescopes optiques"]],

  ["How did observations of GW170817 and its associated gamma-ray burst constrain the difference between the speed of gravity and the speed of light?",
    ["They proved that the speed of gravitational waves equals the speed of light to within a few parts in 10^15", "They proved that gravitational waves travel ten times faster than light through intergalactic voids", "They demonstrated that gravitational waves slow down significantly when propagating through magnetic fields", "They confirmed that higher-frequency gravitational waves travel slower due to massive graviton dispersion"],
    "Comment l'observation de GW170817 et du sursaut gamma associé a-t-elle contraint l'écart entre vitesse de la gravité et vitesse de la lumière ?",
    ["Elle a prouvé que la vitesse des ondes gravitationnelles égale celle de la lumière à 10^-15 près", "Elle a prouvé que la gravité se propage dix fois plus vite que la lumière dans les vides", "Elle a démontré que les ondes gravitationnelles ralentissent dans les champs magnétiques", "Elle a confirmé que les ondes gravitationnelles de haute fréquence se dispersent"]],

  ["What planned space-based gravitational wave observatory, consisting of three spacecraft in a triangular constellation with 2.5-million-kilometer arms, will detect millihertz gravitational waves?",
    ["LISA (Laser Interferometer Space Antenna)", "BBO (Big Bang Observer)", "DECIGO (Deci-hertz Interferometer Gravitational wave Observatory)", "The Einstein Telescope (ET) underground triangular detector"],
    "Quel futur observatoire spatial d'ondes gravitationnelles, formé de trois sondes en triangle distantes de 2,5 millions de kilomètres, sondera le millihertz ?",
    ["LISA (Laser Interferometer Space Antenna)", "BBO (Big Bang Observer)", "DECIGO (Deci-hertz Interferometer Gravitational wave Observatory)", "Le Télescope Einstein (ET), observatoire souterrain triangulaire"]],

  ["What method detects nanohertz-frequency gravitational waves generated by supermassive black hole binaries by monitoring cosmic millisecond pulsars?",
    ["Pulsar Timing Arrays (such as NANOGrav, EPTA, and PPTA)", "Resonant acoustic Weber bar detectors chilled to millikelvin temperatures", "Atom interferometers measuring quantum phase shifts in ultra-cold strontium clouds", "Optical astrometry satellites tracking the transverse parallax of galactic halo stars"],
    "Quelle méthode détecte les ondes gravitationnelles de fréquence nanohertz de binaires de trous noirs supermassifs à l'aide de pulsars millisecondes ?",
    ["Les réseaux de chronométrie de pulsars (Pulsar Timing Arrays : NANOGrav, EPTA, PPTA)", "Les barres résonantes acoustiques de Weber refroidies à des températures millikelvins", "Les interféromètres atomiques mesurant des déphasages dans des nuages de strontium", "Les satellites d'astrométrie optique mesurant la parallaxe des étoiles du halo"]],

  // 81-90: Gravitational Lensing & Cosmological Solutions
  ["What optical phenomenon occurs when light from a distant astronomical source is bent around an intervening massive object before reaching Earth?",
    ["Gravitational lensing", "Interstellar chromatic dispersion", "Compton backscattering", "Atmospheric scintillation"],
    "Quel phénomène optique se produit lorsque la lumière d'une source lointaine est déviée par une masse intermédiaire avant d'atteindre la Terre ?",
    ["Le lentillage gravitationnel", "La dispersion chromatique interstellaire", "La rétrodiffusion Compton", "La scintillation atmosphérique"]],

  ["What symmetric circular image is formed when a source, a spherically symmetric gravitational lens, and the observer are aligned in a perfect straight line?",
    ["An Einstein ring", "An Einstein cross", "A halo arclet", "A caustic cusp"],
    "Quelle image circulaire symétrique se forme lorsque la source, la lentille gravitationnelle et l'observateur sont parfaitement alignés ?",
    ["Un anneau d'Einstein", "Une croix d'Einstein", "Un arclet de halo", "Une pointe de caustique"]],

  ["What iconic gravitational lens configuration, exemplified by the quasar QSO 2237+030, displays four bright images arranged symmetrically around the core of a lens galaxy?",
    ["An Einstein cross", "An Einstein ring", "A Shapiro quadruple echo", "A cosmic mirage triad"],
    "Quelle configuration de lentille gravitationnelle, illustrée par le quasar QSO 2237+030, fait apparaître quatre images autour du cœur d'une galaxie ?",
    ["Une croix d'Einstein", "Un anneau d'Einstein", "Un quadruple écho de Shapiro", "Un mirage cosmique en triade"]],

  ["What type of gravitational lensing does not produce multiple resolved images but causes a temporary, symmetric brightening of a background star?",
    ["Gravitational microlensing", "Strong cosmic shear lensing", "Weak statistical flexion lensing", "Topological deficit lensing"],
    "Quel type de lentillage gravitationnel ne résout pas d'images multiples mais provoque une amplification lumineuse temporaire et symétrique d'une étoile ?",
    ["Le microlentillage gravitationnel", "Le lentillage fort par cisaillement cosmique", "Le lentillage faible statistique par flexion", "Le lentillage par défaut topologique"]],

  ["What cosmological metric describes a universe that is spatially homogeneous and isotropic on large cosmological scales?",
    ["The Friedmann-Lemaître-Robertson-Walker (FLRW) metric", "The de Sitter static cosmological metric", "The Bianchi type IX mixmaster metric", "The Kasner anisotropic vacuum metric"],
    "Quelle métrique cosmologique décrit un Univers spatialement homogène et isotrope aux grandes échelles cosmologiques ?",
    ["La métrique de Friedmann-Lemaître-Robertson-Walker (FLRW)", "La métrique cosmologique statique de de Sitter", "La métrique anisotrope de Bianchi type IX (mixmaster)", "La métrique anisotrope dans le vide de Kasner"]],

  ["What two differential equations, derived from Einstein's field equations under the FLRW metric, govern the expansion rate of the universe?",
    ["The Friedmann equations", "The Navier-Stokes equations", "The Euler-Lagrange equations", "The Maxwell-Heaviside equations"],
    "Quelles sont les deux équations différentielles déduites des équations d'Einstein sous la métrique FLRW qui régissent l'expansion de l'Univers ?",
    ["Les équations de Friedmann", "Les équations de Navier-Stokes", "Les équations d'Euler-Lagrange", "Les équations de Maxwell-Heaviside"]],

  ["What parameter k in the FLRW metric determines whether spatial geometry is flat (k = 0), spherical (k = +1), or hyperbolic (k = -1)?",
    ["The spatial curvature parameter k", "The cosmological constant parameter lambda", "The Hubble expansion parameter H", "The deceleration parameter q"],
    "Quel paramètre k de la métrique FLRW détermine si la géométrie spatiale est plane (k = 0), sphérique (k = +1) ou hyperbolique (k = -1) ?",
    ["Le paramètre de courbure spatiale k", "Le paramètre de constante cosmologique lambda", "Le paramètre d'expansion de Hubble H", "Le paramètre de décélération q"]],

  ["What critical energy density rho_c must the universe possess for its spatial geometry to be globally flat (k = 0)?",
    ["The critical density rho_c = 3 * H^2 / (8 * pi * G)", "The critical density rho_c = 8 * pi * G / (3 * H^2)", "The critical density rho_c = H^2 * c^2 / (4 * pi * G)", "The critical density rho_c = 3 * G * M / (4 * pi * R^3)"],
    "Quelle densité d'énergie critique rho_c l'Univers doit-il posséder pour que sa géométrie spatiale soit globalement plate (k = 0) ?",
    ["La densité critique rho_c = 3 * H^2 / (8 * pi * G)", "La densité critique rho_c = 8 * pi * G / (3 * H^2)", "La densité critique rho_c = H^2 * c^2 / (4 * pi * G)", "La densité critique rho_c = 3 * G * M / (4 * pi * R^3)"]],

  ["What cosmological discovery in 1998 using Type Ia distant supernovae revealed that the expansion of the universe is currently accelerating?",
    ["The accelerated cosmological expansion driven by dark energy or positive cosmological constant Lambda", "The deceleration of cosmic expansion due to dark matter gravitational attraction", "The periodic oscillation of cosmic scale factors between Big Bang and Big Crunch epochs", "The global rotation of the cosmic microwave background radiation around a cosmic axis"],
    "Quelle découverte cosmologique en 1998 grâce aux supernovas de type Ia a révélé que l'expansion de l'Univers s'accélère ?",
    ["L'accélération de l'expansion cosmologique sous l'effet de l'énergie noire ou d'un Lambda positif", "La décélération de l'expansion cosmique due à l'attraction de la matière noire", "L'oscillation périodique de l'Univers entre phases de Big Bang et Big Crunch", "La rotation globale du fond diffus cosmologique autour d'un axe cosmique privilégié"]],

  ["What cosmological singularity theorem did Stephen Hawking and Roger Penrose prove in the late 1960s using global differential geometry?",
    ["Under reasonable energy conditions, general relativity inevitably predicts a past cosmic singularity (the Big Bang)", "Singularities can always be bypassed by considering higher-derivative gravitational curvature terms", "Quantum loop fluctuations spontaneously eliminate singularities in all realistic gravitational collapses", "Closed timelike curves necessarily prevent cosmic horizons from forming in expanding universes"],
    "Quel théorème cosmologique des singularités Stephen Hawking et Roger Penrose ont-ils démontré à la fin des années 1960 ?",
    ["Sous des conditions d'énergie réalistes, la relativité générale implique une singularité initiale (Big Bang)", "Les singularités sont toujours évitées si l'on intègre des termes de courbure d'ordre supérieur", "Les fluctuations quantiques de boucles éliminent spontanément toute singularité gravitationnelle", "Les boucles temporelles fermées empêchent la formation d'horizons dans un univers en expansion"]],

  // 91-100: Advanced Concepts, Black Hole Thermodynamics & Frontiers
  ["What theoretical radiation was shown by Stephen Hawking in 1974 to be emitted by black holes due to quantum field effects near the event horizon?",
    ["Hawking radiation, possessing a blackbody thermal spectrum inversely proportional to black hole mass", "Synchrotron radiation, generated by ionized plasma accelerating in polar magnetic fields", "Bremsstrahlung radiation, emitted when free electrons scatter off virtual gravitons", "Cherenkov radiation, emitted when particles exceed the local speed of light inside the ergosphere"],
    "Quel rayonnement théorique a été découvert par Stephen Hawking en 1974 comme étant émis par les trous noirs près de l'horizon ?",
    ["Le rayonnement de Hawking, ayant un spectre thermique inversement proportionnel à la masse du trou noir", "Le rayonnement synchrotron, produit par le plasma accéléré dans les champs magnétiques", "Le rayonnement de freinage (Bremsstrahlung), émis par les électrons diffusés par des gravitons", "Le rayonnement Cherenkov, émis lorsque des particules dépassent la vitesse locale de la lumière"]],

  ["What celebrated formula expresses the Bekenstein-Hawking entropy S_BH of a black hole in terms of its event horizon surface area A?",
    ["S_BH = (k_B * c^3 / (4 * G * hbar)) * A", "S_BH = (4 * pi * G / (k_B * c^2)) * A^2", "S_BH = (k_B * G * hbar / c^3) * sqrt(A)", "S_BH = (k_B * c / G) * ln(A)"],
    "Quelle formule célèbre exprime l'entropie de Bekenstein-Hawking S_BH d'un trou noir en fonction de l'aire A de son horizon ?",
    ["S_BH = (k_B * c^3 / (4 * G * hbar)) * A", "S_BH = (4 * pi * G / (k_B * c^2)) * A^2", "S_BH = (k_B * G * hbar / c^3) * sqrt(A)", "S_BH = (k_B * c / G) * ln(A)"]],

  ["What paradox arises in quantum mechanics if a pure quantum state falls into a black hole that subsequently evaporates completely via thermal Hawking radiation?",
    ["The black hole information paradox, threatening the quantum unitarity principle", "The EPR non-locality paradox, violating relativistic speed limits", "The Klein paradox, allowing spontaneous transmission through infinite step potentials", "The Wheeler-Feynman absorber paradox, requiring advanced waves traveling backward in time"],
    "Quel paradoxe surgit en physique quantique si un état pur tombe dans un trou noir qui s'évapore ensuite entièrement par rayonnement de Hawking ?",
    ["Le paradoxe de l'information des trous noirs, menaçant le principe d'unitarité quantique", "Le paradoxe de non-localité EPR, violant les limites de vitesse relativistes", "Le paradoxe de Klein, autorisant la transmission spontanée à travers des barrières infinies", "Le paradoxe de l'absorbeur de Wheeler-Feynman, nécessitant des ondes remontant le temps"]],

  ["What holographic principle, proposed by Gerard 't Hooft and Leonard Susskind and mathematically realized by Juan Maldacena in 1997, connects gravity to quantum field theory?",
    ["The AdS/CFT correspondence (gauge/gravity duality)", "The Bohmian pilot-wave deterministic interpretation", "The spontaneous symmetry breaking Higgs mechanism", "The Wheeler-DeWitt quantum geometrodynamics equation"],
    "Quel principe holographique, proposé par 't Hooft et Susskind et concrétisé par Juan Maldacena en 1997, relie la gravité à la théorie quantique des champs ?",
    ["La correspondance AdS/CFT (dualité jauge/gravité)", "L'interprétation déterministe à onde pilote de de Broglie-Bohm", "Le mécanisme de brisure spontanée de symétrie de Higgs", "L'équation de géométrodynamique quantique de Wheeler-DeWitt"]],

  ["What speculative spacetime geometry, first described by Albert Einstein and Nathan Rosen in 1935, connects two distant regions of spacetime via a throat?",
    ["An Einstein-Rosen bridge (wormhole)", "A Gödel closed timelike worldline", "An Alcubierre warp metric bubble", "A cosmic string topological line defect"],
    "Quelle géométrie théorique d'espace-temps, décrite par Einstein et Rosen en 1935, relie deux régions distantes par un goulet ?",
    ["Un pont d'Einstein-Rosen (trou de ver)", "Une ligne d'univers temporelle fermée de Gödel", "Une bulle de métrique de distorsion d'Alcubierre", "Un défaut linéaire topologique de corde cosmique"]],

  ["What exotic physical condition is required by general relativity to hold the throat of a traversable wormhole open against gravitational collapse?",
    ["Matter with negative energy density that violates the Null Energy Condition (NEC)", "Magnetic monopoles carrying fractional topological charges", "Ultra-dense degenerate neutron matter near the Tolman-Oppenheimer-Volkoff limit", "High-frequency electromagnetic laser beams circulating in resonance cavities"],
    "Quelle condition physique exotique est requise en relativité générale pour maintenir ouvert le col d'un trou de ver franchissable ?",
    ["Une matière de densité d'énergie négative violant la condition d'énergie nulle (NEC)", "Des monopôles magnétiques porteurs de charges topologiques fractionnaires", "Une matière neutronique dégénérée ultra-dense proche de la limite d'effondrement", "Des faisceaux laser de haute fréquence résonant dans des cavités annulaires"]],

  ["What speculative metric, proposed by Miguel Alcubierre in 1994, achieves apparent faster-than-light travel by contracting space ahead and expanding space behind a spacecraft?",
    ["The Alcubierre warp drive metric", "The Kerr-Newman rotating metric", "The Bondi-Sachs radiative metric", "The Kasner anisotropic cosmological metric"],
    "Quelle métrique théorique, proposée par Miguel Alcubierre en 1994, permettrait un voyage supraluminique apparent en contractant l'espace devant le vaisseau et en le dilatant derrière ?",
    ["La métrique de distorsion d'Alcubierre (warp drive)", "La métrique en rotation de Kerr-Newman", "La métrique radiative de Bondi-Sachs", "La métrique cosmologique anisotrope de Kasner"]],

  ["What is the Chandrasekhar limit (~1.4 solar masses) in stellar relativistic astrophysics?",
    ["The maximum mass that electron degeneracy pressure can support against gravitational collapse in a white dwarf", "The minimum mass required for a molecular cloud to ignite deuterium fusion into a protostar", "The maximum spin velocity a neutron star can attain before tearing itself apart by centrifugal forces", "The lower mass boundary below which a collapsing stellar core cannot form a black hole"],
    "Qu'est-ce que la limite de Chandrasekhar (~1,4 masse solaire) en astrophysique stellaire relativiste ?",
    ["La masse maximale qu'une étoile naine blanche peut supporter grâce à la dégénérescence électronique", "La masse minimale requise pour qu'un nuage proto-stellaire amorce la fusion du deutérium", "La vitesse de rotation maximale qu'une étoile à neutrons peut atteindre avant dislocation", "La limite de masse inférieure sous laquelle un cœur effondré ne peut former de trou noir"]],

  ["What theoretical mass limit (~2.2 to 2.5 solar masses) marks the maximum boundary supported by neutron degeneracy pressure before gravitational collapse into a black hole?",
    ["The Tolman-Oppenheimer-Volkoff (TOV) limit", "The Chandrasekhar electron degeneracy limit", "The Eddington radiation luminosity ceiling", "The Jeans mass gravitational instability threshold"],
    "Quelle limite de masse théorique (~2,2 à 2,5 masses solaires) marque le seuil maximal soutenu par la dégénérescence des neutrons avant effondrement en trou noir ?",
    ["La limite de Tolman-Oppenheimer-Volkoff (TOV)", "La limite de dégénérescence électronique de Chandrasekhar", "Le plafond de luminosité de rayonnement d'Eddington", "Le seuil d'instabilité gravitationnelle de masse de Jeans"]],

  ["What fundamental incompatibility between general relativity and quantum mechanics prevents their straightforward unification into a theory of quantum gravity?",
    ["General relativity treated as a perturbative quantum field theory is non-renormalizable, generating uncontrollable ultraviolet divergences", "General relativity operates strictly in three spatial dimensions while quantum theory requires infinite complex Hilbert spaces", "The speed of light in vacuum fluctuates stochastically in general relativity but is fixed in quantum mechanics", "General relativity forbids the conservation of electric charge during high-energy particle collisions"],
    "Quelle incompatibilité fondamentale entre la relativité générale et la mécanique quantique empêche leur unification directe ?",
    ["La relativité générale traitée comme théorie quantique perturbative n'est pas renormalisable aux hautes énergies", "La relativité générale exige trois dimensions alors que la théorie quantique utilise des espaces infinis", "La vitesse de la lumière fluctue en relativité générale mais demeure rigoureusement fixe en mécanique quantique", "La relativité générale interdit la conservation de la charge électrique lors des collisions de haute énergie"]]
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

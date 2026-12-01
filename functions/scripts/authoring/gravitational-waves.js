const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'gravitational-waves-and-interferometry';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Section 1: Linearized Gravity & Theoretical Foundations (Q1-Q10) ---
  [
    "In what year did Albert Einstein first publish the theoretical prediction of gravitational waves in general relativity?",
    ["In the year 1916", "In the year 1905", "In the year 1925", "In the year 1936"],
    "En quelle année Albert Einstein a-t-il publié pour la première fois la prédiction théorique des ondes gravitationnelles ?",
    ["En l'an 1916", "En l'an 1905", "En l'an 1925", "En l'an 1936"]
  ],
  [
    "Which mathematical approximation of general relativity is standardly used to describe gravitational waves propagating far from their source?",
    ["The linearized weak-field approximation", "The post-Newtonian static approximation", "The hydrodynamical relativistic regime", "The strong-field asymptotic expansion"],
    "Quelle approximation mathématique de la relativité générale est couramment employée pour décrire les ondes gravitationnelles loin de leur source ?",
    ["L'approximation du champ faible linéarisé", "L'approximation statique post-newtonienne", "Le régime hydrodynamique relativiste", "Le développement asymptotique en champ fort"]
  ],
  [
    "Why is there no dipole gravitational radiation in general relativity, in contrast to electromagnetism?",
    ["Because the conservation of linear momentum prevents a time-varying mass dipole moment", "Because spacetime curvature forbids any conservation of electromagnetic charges in vacuum", "Because gravitons carry an intrinsic electric dipole that cancels any dipolar radiation", "Because the speed of light exceeds the orbital phase velocity in compact binary systems"],
    "Pourquoi n'existe-t-il aucun rayonnement gravitationnel dipolaire en relativité générale, contrairement à l'électromagnétisme ?",
    ["Parce que la conservation de la quantité de mouvement interdit un moment dipolaire variable", "Parce que la courbure spatio-temporelle interdit la conservation des charges dans le vide", "Parce que les gravitons portent un dipôle électrique intrinsèque annulant l'émission", "Parce que la vitesse de la lumière dépasse la vitesse de phase orbitale des binaires"]
  ],
  [
    "Which multipole order represents the lowest possible order of gravitational radiation emitted by an isolated astrophysical system?",
    ["The quadrupole order", "The dipole order", "The octupole order", "The monopole order"],
    "Quel ordre multipolaire constitue le plus bas ordre possible de rayonnement gravitationnel émis par un système isolé ?",
    ["L'ordre quadripolaire", "L'ordre dipolaire", "L'ordre octupolaire", "L'ordre monopolaire"]
  ],
  [
    "In general relativity, what is the propagation speed of gravitational waves through a vacuum?",
    ["Exactly equal to the speed of light in vacuum", "Slightly slower than light due to background curvature", "Strictly infinite according to Newtonian gravitation", "Dependent on the frequency of the gravitational perturbation"],
    "En relativité générale, quelle est la vitesse de propagation des ondes gravitationnelles dans le vide ?",
    ["Exactement égale à la vitesse de la lumière dans le vide", "Légèrement inférieure à la lumière en raison de la courbure", "Strictement infinie d'après la gravitation newtonienne", "Dépendante de la fréquence de la perturbation gravitationnelle"]
  ],
  [
    "In quantum field theory, what are the hypothesized spin and rest mass of the graviton, the mediator particle of gravity?",
    ["Spin two and zero rest mass", "Spin one and zero rest mass", "Spin zero and massive rest state", "Spin two and tiny rest mass"],
    "En théorie quantique des champs, quels sont le spin et la masse au repos hypothétiques du graviton ?",
    ["Un spin deux et une masse au repos nulle", "Un spin un et une masse au repos nulle", "Un spin zéro et une masse non nulle", "Un spin deux et une infime masse"]
  ],
  [
    "Which coordinate gauge condition is standardly chosen to isolate the physical propagating degrees of freedom in weak-field gravity?",
    ["The transverse-traceless gauge", "The Lorenz temporal gauge", "The Coulomb radiation gauge", "The axial symmetric gauge"],
    "Quelle condition de jauge de coordonnées est traditionnellement choisie pour isoler les degrés de liberté physiques dans le vide ?",
    ["La jauge transverse et sans trace", "La jauge temporelle de Lorenz", "La jauge de rayonnement de Coulomb", "La jauge symétrique axiale"]
  ],
  [
    "What physical quantity does the dimensionless strain parameter h measure in a gravitational wave interferometer?",
    ["The fractional change in distance between freely falling test masses", "The absolute gravitational potential energy absorbed by mirror substrates", "The rate of change of the optical wavelength inside Fabry-Pérot cavities", "The total energy density of the surrounding cosmic microwave background"],
    "Quelle grandeur physique le paramètre adimensionné de déformation h mesure-t-il dans un interféromètre ?",
    ["La variation relative de distance entre des masses tests en chute libre", "L'énergie potentielle gravitationnelle absolue absorbée par les miroirs", "Le taux de variation de la longueur d'onde optique dans les cavités", "La densité volumique d'énergie du fond diffus cosmologique ambiant"]
  ],
  [
    "What is the typical order of magnitude of the gravitational wave strain h reaching Earth from distant stellar-mass binary coalescences?",
    ["About ten to the power of minus twenty-one", "About ten to the power of minus nine", "About ten to the power of minus fourteen", "About ten to the power of minus thirty-five"],
    "Quel est l'ordre de grandeur typique de l'amplitude de déformation h atteignant la Terre lors d'une fusion de binaires stellaires ?",
    ["Environ dix puissance moins vingt-et-un", "Environ dix puissance moins neuf", "Environ dix puissance moins quatorze", "Environ dix puissance moins trente-cinq"]
  ],
  [
    "Which foundational formula relates the gravitational wave power radiated by a slow-motion source to the third time derivative of its quadrupole moment?",
    ["Einstein's quadrupole formula", "The Larmor radiation formula", "The Poynting energy theorem", "The Bondi-Sachs mass loss balance"],
    "Quelle formule fondamentale relie la puissance gravitationnelle rayonnée par une source lente à la dérivée troisième de son moment quadripolaire ?",
    ["La formule quadripolaire d'Einstein", "La formule de rayonnement de Larmor", "Le théorème d'énergie de Poynting", "Le bilan de masse de Bondi-Sachs"]
  ],

  // --- Section 2: Polarizations & Geometry of Strain (Q11-Q20) ---
  [
    "How many independent linear polarization modes do gravitational waves possess in standard four-dimensional general relativity?",
    ["Exactly two polarizations", "Exactly three polarizations", "Exactly six polarizations", "Exactly four polarizations"],
    "Combien de modes de polarisation linéaire indépendants les ondes gravitationnelles possèdent-elles en relativité générale standard à quatre dimensions ?",
    ["Exactement deux polarisations", "Exactement trois polarisations", "Exactement six polarisations", "Exactement quatre polarisations"]
  ],
  [
    "What are the names given to the two orthogonal linear polarization states of gravitational waves in general relativity?",
    ["Plus polarization and cross polarization", "Radial polarization and longitudinal polarization", "Scalar polarization and breathing polarization", "Vector polarization and torsional polarization"],
    "Quels noms attribue-t-on aux deux états de polarisation linéaire orthogonaux des ondes gravitationnelles en relativité générale ?",
    ["La polarisation plus et la polarisation croix", "La polarisation radiale et la polarisation longitudinale", "La polarisation scalaire et la polarisation respiratoire", "La polarisation vectorielle et la polarisation de torsion"]
  ],
  [
    "By what spatial rotation angle in the transverse plane are the plus and cross polarization patterns related to each other?",
    ["Forty-five degrees", "Ninety degrees", "Thirty degrees", "Sixty degrees"],
    "De quel angle de rotation spatiale dans le plan transverse les motifs de polarisation plus et croix diffèrent-ils l'un de l'autre ?",
    ["Quarante-cinq degrés", "Quatre-vingt-dix degrés", "Trente degrés", "Soixante degrés"]
  ],
  [
    "How does a plus-polarized gravitational wave traveling along the z-axis deform a circular ring of freely falling test masses in the xy-plane?",
    ["It stretches the ring along the x-axis while compressing it along the y-axis, then reverses", "It compresses the ring isotropically inward and expands it outward in an omnidirectional breathing cycle", "It rotates the entire ring clockwise and counterclockwise around the z-axis without changing distances", "It displaces all particles uniformly along the z-axis in an oscillatory longitudinal wave motion"],
    "Comment une onde polarisée plus se propageant selon l'axe z déforme-t-elle un anneau de particules tests dans le plan xy ?",
    ["Elle étire l'anneau selon l'axe x en le comprimant selon l'axe y, puis inverse l'effet", "Elle comprime l'anneau de façon isotrope puis l'étend dans un cycle respiratoire global", "Elle fait tourner l'anneau dans le sens horaire puis antihoraire sans altérer les distances", "Elle déplace toutes les particules le long de l'axe z dans une onde purement longitudinale"]
  ],
  [
    "Why are gravitational waves classified as strictly transverse waves in Einstein's theory of general relativity?",
    ["Because their tidal distortions act exclusively in the plane perpendicular to the propagation axis", "Because spacetime compresses along the propagation axis while leaving the transverse dimensions unchanged", "Because gravitational radiation cannot propagate through cosmological regions containing baryonic matter", "Because test masses are rigidly constrained by electromagnetic forces against any longitudinal displacement"],
    "Pourquoi les ondes gravitationnelles sont-elles strictement transverses dans la théorie de la relativité générale d'Einstein ?",
    ["Parce que leurs déformations de marée s'exercent uniquement dans le plan orthogonal à la propagation", "Parce que l'espace se contracte le long de l'axe de déplacement sans affecter les dimensions transverses", "Parce que le rayonnement gravitationnel ne peut pas traverser de régions contenant de la matière baryonique", "Parce que les masses sont rigidement contraintes par des forces électrostatiques contre tout déplacement"]
  ],
  [
    "How many distinct polarization states are mathematically possible for gravitational waves in general metric theories of gravity beyond general relativity?",
    ["Up to six polarization states", "Up to four polarization states", "Up to eight polarization states", "Up to twelve polarization states"],
    "Combien d'états de polarisation distincts sont mathématiquement autorisés dans les théories métriques alternatives de la gravitation ?",
    ["Jusqu'à six états de polarisation", "Jusqu'à quatre états de polarisation", "Jusqu'à huit états de polarisation", "Jusqu'à douze états de polarisation"]
  ],
  [
    "What type of non-Einsteinian gravitational polarization mode causes an isotropic radial expansion and contraction of a ring of test masses?",
    ["The scalar breathing mode", "The vector longitudinal mode", "The magnetic dipole mode", "The torsional shear mode"],
    "Quel type de polarisation non einsteinienne provoque une expansion et une contraction radiales isotropes d'un anneau de particules ?",
    ["Le mode scalaire respiratoire", "Le mode vectoriel longitudinal", "Le mode dipolaire magnétique", "Le mode de cisaillement torsional"]
  ],
  [
    "What mathematical functions describe the directional and polarization sensitivity of an L-shaped laser interferometer to incoming gravitational waves?",
    ["The antenna beam pattern functions", "The Fresnel diffraction integrals", "The chromatic dispersion matrices", "The Doppler shift harmonics"],
    "Quelles fonctions mathématiques décrivent la sensibilité directionnelle et polarimétrique d'un interféromètre en L ?",
    ["Les fonctions de diagramme d'antenne", "Les intégrales de diffraction de Fresnel", "Les matrices de dispersion chromatique", "Les harmoniques de décalage Doppler"]
  ],
  [
    "Along which spatial direction is a 90-degree L-shaped interferometer completely blind to incoming gravitational waves?",
    ["Along the bisector between its two orthogonal arms at specific wave polarizations", "Directly perpendicular to the geographic plane defined by its two vacuum arms", "Along the exact longitudinal axis of either arm regardless of wave polarization", "In no direction at all because laser interferometers are perfectly isotropic detectors"],
    "Selon quelle direction spatiale un interféromètre en L à 90 degrés présente-t-il des zones aveugles à certaines polarisations ?",
    ["Selon la bissectrice entre ses deux bras orthogonaux pour des polarisations données", "Directement selon la perpendiculaire au plan formé par ses deux bras sous vide", "Le long de l'axe longitudinal de l'un de ses bras quelle que soit la polarisation", "Dans aucune direction car les interféromètres optiques sont des récepteurs isotropes"]
  ],
  [
    "What superposition of plus and cross polarizations with a 90-degree relative phase offset forms a circularly polarized gravitational wave?",
    ["Equal amplitudes of plus and cross modes with a quarter-cycle phase shift", "Two in-phase plus modes aligned along perpendicular spatial directions", "A scalar breathing mode superposed directly onto a transverse cross mode", "Unequal amplitudes of plus and cross polarizations with zero phase offset"],
    "Quelle superposition des modes plus et croix avec un déphasage relatif de 90 degrés forme une onde gravitationnelle circulaire ?",
    ["Des amplitudes égales des modes plus et croix avec un déphasage d'un quart de cycle", "Deux modes plus en phase orientés le long de directions spatiales perpendiculaires", "Un mode scalaire respiratoire superposé directement à un mode transverse en croix", "Des amplitudes inégales des polarisations plus et croix avec un déphasage strictement nul"]
  ],

  // --- Section 3: Compact Binary Coalescence & Waveforms (Q21-Q30) ---
  [
    "What are the three sequential physical regimes that characterize the gravitational waveform of a compact binary coalescence?",
    ["Inspiral, merger, and ringdown", "Expansion, collapse, and explosion", "Acceleration, deceleration, and stop", "Ignition, propagation, and quenching"],
    "Quels sont les trois régimes physiques successifs qui caractérisent la forme d'onde d'une coalescence de binaire compacte ?",
    ["L'inspiral, la fusion et le ringdown", "L'expansion, l'effondrement et l'explosion", "L'accélération, la décélération et l'arrêt", "L'allumage, la propagation et l'extinction"]
  ],
  [
    "Why does the gravitational wave signal emitted during binary inspiral increase in both frequency and amplitude over time, producing a chirp?",
    ["Because energy loss shrinks the orbit, causing the bodies to orbit faster and radiate more strongly", "Because relativistic Doppler beaming amplifies the signal while the orbital separation remains constant", "Because gravitational lensing by intervening matter progressively magnifies the incoming wavefront", "Because Hawking radiation steadily reduces the mass of both black holes throughout the inspiral"],
    "Pourquoi le signal émis lors de l'inspiral augmente-t-il à la fois en fréquence et en amplitude, produisant un « chirp » ?",
    ["Parce que la perte d'énergie réduit l'orbite, accélérant la révolution et renforçant le rayonnement", "Parce que l'effet Doppler relativiste amplifie le signal à un rayon orbital rigoureusement constant", "Parce que des lentilles gravitationnelles intermédiaires grossissent progressivement le front d'onde", "Parce que le rayonnement de Hawking réduit la masse des deux corps tout au long de l'inspiral"]
  ],
  [
    "Which combined mass parameter of a compact binary system is determined with the highest observational precision during the early inspiral phase?",
    ["The chirp mass", "The mass of the secondary body", "The total mass of the host galaxy", "The mass difference between bodies"],
    "Quel paramètre de masse combinée d'un système binaire compact est mesuré avec la plus haute précision lors de l'inspiral précoce ?",
    ["La masse de chirp", "La masse du corps secondaire", "La masse totale de la galaxie hôte", "La différence de masse des corps"]
  ],
  [
    "What is the mathematical definition of the chirp mass in terms of component masses m1 and m2?",
    ["The product of component masses to the three-fifths power divided by their sum to the one-fifth power", "The arithmetic average of the two individual component masses in the binary system", "The geometric mean of both masses multiplied by the orbital velocity divided by the speed of light", "The total mass of the binary system multiplied by the symmetric mass ratio squared"],
    "Quelle est la définition mathématique de la masse de chirp en fonction des masses m1 et m2 des deux composantes ?",
    ["Le produit des masses à la puissance trois cinquièmes divisé par leur somme à la puissance un cinquième", "La moyenne arithmétique simple des deux masses individuelles composant le système binaire", "La moyenne géométrique des masses multipliée par la vitesse orbitale divisée par la vitesse de la lumière", "La masse totale du système binaire multipliée par le carré du rapport symétrique de masse"]
  ],
  [
    "What orbital landmark marks the transition where stable quasi-circular orbits end and dynamical plunge begins around a black hole?",
    ["The innermost stable circular orbit", "The photon sphere radius", "The outer event horizon boundary", "The ergosphere boundary surface"],
    "Quelle frontière orbitale marque la fin des orbites quasi circulaires stables et le début du plongeon direct autour d'un trou noir ?",
    ["L'orbite circulaire stable la plus interne", "Le rayon de la sphère de photons", "La frontière externe de l'horizon des événements", "La surface limite de l'ergosphère"]
  ],
  [
    "At what radial distance from the singularity is the innermost stable circular orbit located for a non-spinning Schwarzschild black hole?",
    ["Six times the gravitational radius GM divided by c squared", "Two times the gravitational radius GM divided by c squared", "Three times the gravitational radius GM divided by c squared", "Nine times the gravitational radius GM divided by c squared"],
    "À quelle distance radiale de la singularité se situe l'orbite circulaire stable la plus interne pour un trou noir de Schwarzschild ?",
    ["Six fois le rayon gravitationnel GM divisé par c au carré", "Deux fois le rayon gravitationnel GM divisé par c au carré", "Trois fois le rayon gravitationnel GM divisé par c au carré", "Neuf fois le rayon gravitationnel GM divisé par c au carré"]
  ],
  [
    "Which analytical approximation scheme expands Einstein's field equations in powers of orbital velocity v divided by c to compute the inspiral waveform?",
    ["The post-Newtonian approximation", "The Regge-Wheeler black hole perturbation theory", "The extreme mass ratio asymptotic expansion", "The conformal flat space hydrodynamic framework"],
    "Quel schéma d'approximation analytique développe les équations d'Einstein en puissances de v divisé par c pour modéliser l'inspiral ?",
    ["L'approximation post-newtonienne", "La théorie des perturbations de Regge-Wheeler", "Le développement asymptotique de grand rapport de masse", "Le formalisme hydrodynamique en espace conforme plat"]
  ],
  [
    "What computational breakthrough in the year 2005 solved the full non-linear Einstein equations for binary black hole collisions?",
    ["The numerical relativity breakthrough", "The quantum Monte Carlo lattice method", "The perturbative path integral summation", "The smoothed-particle relativistic method"],
    "Quelle percée de calcul a résolu en l'an 2005 les équations complètes non linéaires d'Einstein pour la collision de trous noirs ?",
    ["La percée de la relativité numérique", "La méthode Monte Carlo quantique sur réseau", "La sommation perturbative d'intégrales de chemin", "La méthode hydrodynamique relativiste à particules lissées"]
  ],
  [
    "What effect does the continuous emission of gravitational radiation have on the orbital eccentricity of a binary system over time?",
    ["It rapidly circularizes the orbit", "It systematically increases orbital eccentricity", "It preserves the initial eccentricity indefinitely", "It causes chaotic oscillations between orbits"],
    "Quel effet l'émission continue d'ondes gravitationnelles a-t-elle sur l'excentricité orbitale d'un système binaire au fil du temps ?",
    ["Elle circularise rapidement l'orbite", "Elle augmente systématiquement l'excentricité", "Elle conserve indéfiniment l'excentricité initiale", "Elle provoque des oscillations chaotiques d'orbite"]
  ],
  [
    "Which observable physical property of colliding neutron stars during late inspiral constrains the ultra-dense nuclear equation of state?",
    ["The tidal deformability parameter", "The dipolar surface magnetic field", "The atmospheric thermal conductivity", "The neutrino core cooling luminosity"],
    "Quelle propriété physique mesurable des étoiles à neutrons lors de l'inspiral tardif contraint l'équation d'état nucléaire ultra-dense ?",
    ["Le paramètre de déformabilité de marée", "Le champ magnétique dipolaire de surface", "La conductivité thermique de l'atmosphère", "La luminosité de refroidissement par neutrinos"]
  ],

  // --- Section 4: Black Hole Mergers, Ringdown & Energy (Q31-Q40) ---
  [
    "What characteristic damped oscillatory modes dominate the ringdown phase of a newly formed remnant black hole?",
    ["Quasi-normal modes", "Standing Alfvén waves", "Linear acoustic p-modes", "Torsional mantle harmonics"],
    "Quels modes oscillatoires amortis caractéristiques dominent la phase de ringdown d'un trou noir résiduel nouvellement formé ?",
    ["Les modes quasi-normaux", "Les ondes stationnaires d'Alfvén", "Les modes acoustiques linéaires", "Les harmoniques de torsion du manteau"]
  ],
  [
    "Why are the characteristic frequencies of black hole quasi-normal modes represented mathematically by complex numbers?",
    ["Because the real part represents oscillation frequency and the imaginary part represents damping rate", "Because the metric signature requires imaginary temporal coordinates in the outer vacuum solution", "Because the black hole rotates in imaginary spatial directions within the interior Cauchy horizon", "Because quantum Hawking evaporation introduces an imaginary phase factor into classical field equations"],
    "Pourquoi les fréquences des modes quasi-normaux des trous noirs sont-elles représentées par des nombres complexes ?",
    ["Parce que la partie réelle donne la fréquence d'oscillation et la partie imaginaire le taux d'amortissement", "Parce que la signature métrique exige un temps imaginaire dans la solution extérieure de Schwarzschild", "Parce que le trou noir tourne dans des directions spatiales imaginaires sous l'horizon de Cauchy", "Parce que l'évaporation quantique de Hawking introduit une phase imaginaire dans les équations classiques"]
  ],
  [
    "Which fundamental theorem of general relativity can be tested observationally through black hole ringdown spectroscopy?",
    ["The no-hair theorem", "The strong equivalence principle", "Birkhoff's spherical theorem", "The cosmic censorship conjecture"],
    "Quel théorème fondamental de la relativité générale peut être testé par la spectroscopie du ringdown des trous noirs ?",
    ["Le théorème de calvitie", "Le principe d'équivalence fort", "Le théorème sphérique de Birkhoff", "La conjecture de censure cosmique"]
  ],
  [
    "Which physical parameters completely describe an uncharged, stationary rotating astrophysical black hole in general relativity?",
    ["Its mass and angular momentum spin", "Its mass, radius, and temperature", "Its spin, charge, and density profile", "Its mass, quadrupole moment, and entropy"],
    "Quels paramètres physiques suffisent à caractériser entièrement un trou noir astrophysique en rotation stationnaire non chargé ?",
    ["Sa masse et son moment cinétique de spin", "Sa masse, son rayon et sa température", "Son spin, sa charge et son profil de densité", "Sa masse, son moment quadripolaire et son entropie"]
  ],
  [
    "In the landmark gravitational wave event GW150914, approximately how much mass-energy was converted into gravitational waves in less than a second?",
    ["About three solar masses", "About thirty solar masses", "About one-tenth of a solar mass", "About seventy solar masses"],
    "Lors de l'événement historique GW150914, quelle quantité d'énergie-masse a été convertie en ondes gravitationnelles en une fraction de seconde ?",
    ["Environ trois masses solaires", "Environ trente masses solaires", "Environ un dixième de masse solaire", "Environ soixante-dix masses solaires"]
  ],
  [
    "How did the peak gravitational wave power radiated during the merger of GW150914 compare to the light of the visible universe?",
    ["It exceeded the combined electromagnetic luminous output of all stars in the observable universe", "It was comparable to the total electromagnetic radiant output of a single bright supernova", "It matched the continuous electromagnetic luminosity emitted by the entire Milky Way galaxy", "It was smaller than the steady thermonuclear radiant output emitted by our Sun"],
    "Comment la puissance gravitationnelle de crête lors de la fusion de GW150914 se comparait-elle à la lumière de l'univers ?",
    ["Elle a dépassé la puissance lumineuse combinée de toutes les étoiles de l'univers observable", "Elle équivalait à la puissance électromagnétique totale émise par une seule supernova brillante", "Elle égalait la luminosité électromagnétique continue émise par l'ensemble de notre Voie lactée", "Elle était plus faible que la puissance thermonucléaire rayonnée par notre propre Soleil"]
  ],
  [
    "What physical mechanism can impart a large recoil kick velocity to the remnant black hole produced in an asymmetric binary merger?",
    ["Anisotropic emission of gravitational radiation carrying away net linear momentum", "Sudden hydrodynamic ejection of a relativistic plasma jet from the colliding horizons", "Intense magnetic reconnection occurring across the outer ergospheres during contact", "Rapid explosive ejection of nuclear matter from the outer boundary of the accretion disk"],
    "Quel mécanisme physique peut conférer une vitesse de recul importante au trou noir résiduel après une fusion asymétrique ?",
    ["L'émission anisotrope d'ondes gravitationnelles emportant une quantité de mouvement nette", "L'éjection hydrodynamique brutale d'un jet de plasma relativiste lors de la collision des horizons", "Une reconnexion magnétique intense survenant dans l'ergosphère externe lors du contact", "L'éjection explosive rapide de matière nucléaire depuis le bord externe du disque d'accrétion"]
  ],
  [
    "What causes the orbital plane of a binary black hole system to precess during the inspiral phase?",
    ["Misalignment between the black hole spin vectors and the orbital angular momentum vector", "Gravitomagnetic frame dragging induced by dark matter halos surrounding the binary", "Direct tidal friction occurring across the vacuum horizons of the two black holes", "Periodic gravitational perturbations produced by passing field stars in the galactic bulge"],
    "Qu'est-ce qui provoque la précession du plan orbital d'un système binaire de trous noirs pendant l'inspiral ?",
    ["Le désalignement entre les vecteurs de spin des trous noirs et le moment cinétique orbital", "L'effet d'entraînement des référentiels induit par les halos de matière noire environnants", "La friction de marée directe s'exerçant à travers les horizons de vide des trous noirs", "Les perturbations gravitationnelles périodiques engendrées par des étoiles de passage"]
  ],
  [
    "According to Hawking's black hole area theorem, what must happen to the total event horizon area during a binary black hole merger?",
    ["The total event horizon area of the remnant must be greater than or equal to the sum of the initial areas", "The event horizon area of the final remnant must decrease to compensate for energy radiated in gravitational waves", "The total area must equal the geometric product of the two initial horizon areas divided by the speed of light", "The horizon area must oscillate periodically without any monotonic thermodynamic restriction"],
    "Selon le théorème d'aire de Hawking, qu'advient-il de l'aire totale des horizons lors de la fusion de deux trous noirs ?",
    ["L'aire totale de l'horizon résiduel doit être supérieure ou égale à la somme des aires initiales", "L'aire de l'horizon du résidu doit diminuer pour compenser l'énergie rayonnée par les ondes", "L'aire finale doit être égale au produit géométrique des aires initiales divisé par la vitesse de la lumière", "L'aire totale des horizons doit osciller périodiquement sans restriction thermodynamique globale"]
  ],
  [
    "What is the approximate dimensionless Kerr spin parameter of the remnant black hole formed by the collision of two equal-mass non-spinning black holes?",
    ["Approximately zero point seven", "Exactly zero point zero", "Exactly one point zero", "Approximately minus zero point five"],
    "Quel est le paramètre de spin adimensionné de Kerr approximatif du trou noir né de la fusion de deux corps égaux sans spin ?",
    ["Environ zéro virgule sept", "Exactement zéro virgule zéro", "Exactement un virgule zéro", "Environ moins zéro virgule cinq"]
  ],

  // --- Section 5: Binary Pulsars & Indirect Proof (Q41-Q50) ---
  [
    "Which binary pulsar system provided the first indirect experimental confirmation of gravitational waves through orbital decay?",
    ["PSR B1913+16", "PSR J0737-3039", "The Crab Pulsar", "PSR B1257+12"],
    "Quel système de pulsar binaire a fourni la première preuve expérimentale indirecte des ondes gravitationnelles par déclin orbital ?",
    ["PSR B1913+16", "PSR J0737-3039", "Le pulsar du Crabe", "PSR B1257+12"]
  ],
  [
    "In what year was the Hulse-Taylor binary pulsar PSR B1913+16 discovered using the Arecibo radio telescope in Puerto Rico?",
    ["In the year 1974", "In the year 1967", "In the year 1983", "In the year 1995"],
    "En quelle année le pulsar binaire de Hulse et Taylor PSR B1913+16 a-t-il été découvert au radiotélescope d'Arecibo ?",
    ["En l'an 1974", "En l'an 1967", "En l'an 1983", "En l'an 1995"]
  ],
  [
    "What observational measurement over four decades demonstrated that PSR B1913+16 loses energy exactly as predicted by general relativity?",
    ["The cumulative shift in the time of periastron passage caused by orbital decay", "The progressive increase in the radio pulse emission frequency from the stellar magnetic poles", "The continuous widening of the pulsar's semi-major axis measured by optical astrometry", "The periodic Doppler broadening of neutral hydrogen spectral lines in the surrounding nebula"],
    "Quelle mesure observationnelle sur quatre décennies a prouvé que PSR B1913+16 perd de l'énergie selon la relativité générale ?",
    ["Le décalage cumulé de l'instant de passage au périastre causé par le déclin orbital", "L'augmentation progressive de la fréquence d'émission radio aux pôles magnétiques de l'étoile", "L'élargissement continu du demi-grand axe du pulsar mesuré par astrométrie optique", "L'élargissement Doppler périodique des raies de l'hydrogène dans la nébuleuse environnante"]
  ],
  [
    "Who were awarded the 1993 Nobel Prize in Physics for the discovery of binary pulsar PSR B1913+16?",
    ["Russell Hulse and Joseph Taylor Jr.", "Jocelyn Bell Burnell and Antony Hewish", "Rainer Weiss and Kip Thorne", "Arno Penzias and Robert Wilson"],
    "Qui a reçu le prix Nobel de physique en 1993 pour la découverte du pulsar binaire PSR B1913+16 ?",
    ["Russell Hulse et Joseph Taylor Jr.", "Jocelyn Bell Burnell et Antony Hewish", "Rainer Weiss et Kip Thorne", "Arno Penzias et Robert Wilson"]
  ],
  [
    "To what degree of agreement did decades of timing observations of PSR B1913+16 match Einstein's quadrupolar radiation prediction?",
    ["To within a fraction of one percent", "To within roughly twenty percent", "To within roughly fifty percent", "To within five parts per billion"],
    "Avec quel degré de précision des décennies d'observations de PSR B1913+16 ont-elles confirmé la formule quadripolaire d'Einstein ?",
    ["À une fraction de un pour cent près", "À environ vingt pour cent près", "À environ cinquante pour cent près", "À cinq parties par milliard près"]
  ],
  [
    "What unique feature makes the double pulsar PSR J0737-3039 an unprecedented laboratory for testing strong-field relativistic gravity?",
    ["Both compact objects in the binary system are observable radio pulsars", "It contains a supermassive black hole orbiting an ultra-magnetized white dwarf", "Its orbital period is measured in milliseconds rather than several hours", "It is located within the immediate solar neighborhood inside the Oort cloud"],
    "Quelle caractéristique unique fait du double pulsar PSR J0737-3039 un laboratoire d'exception pour tester la relativité en champ fort ?",
    ["Les deux objets compacts du système binaire sont des pulsars radio observables", "Il héberge un trou noir supermassif orbitant autour d'une naine blanche ultra-magnétisée", "Sa période orbitale se compte en millisecondes plutôt qu'en plusieurs heures de révolution", "Il est situé dans le voisinage solaire immédiat à l'intérieur du nuage d'Oort"]
  ],
  [
    "What continuous gravitational wave signal is expected from a rapidly spinning neutron star with a permanent non-axisymmetric crustal deformity?",
    ["A persistent quasi-monochromatic signal at twice the stellar rotation frequency", "A broad white-noise burst peaking at the nuclear fission resonance frequency", "A sequence of millisecond chirps repeated identically at each periastron passage", "A purely dipolar electromagnetic wave coupled directly to the stellar magnetosphere"],
    "Quel signal continu attend-on d'une étoile à neutrons en rotation rapide présentant une asymétrie permanente de sa croûte ?",
    ["Un signal quasi-monochromatique persistant au double de la fréquence de rotation stellaire", "Une bouffée de bruit blanc centrée sur la fréquence de résonance de fission nucléaire", "Une séquence de micro-chirps répétés de manière identique à chaque passage au périastre", "Une onde électromagnétique purement dipolaire couplée à la magnétosphère de l'étoile"]
  ],
  [
    "What physical property of the neutron star crust determines the maximum height of a stable crustal mountain before mechanical yielding occurs?",
    ["The breaking strain of the crustal nuclear lattice", "The surface magnetic field pressure of the core", "The relativistic sound speed of core superfluid neutrons", "The quantum Fermi degeneracy pressure of electrons"],
    "Quelle propriété physique de la croûte d'une étoile à neutrons fixe la hauteur maximale d'une montagne avant rupture plastique ?",
    ["La limite de déformation et de rupture du réseau cristallin nucléaire", "La pression magnétique exercée en surface par le cœur supraconducteur", "La vitesse relativiste du son dans le fluide de neutrons superfluides", "La pression de dégénérescence quantique de Fermi des électrons relativistes"]
  ],
  [
    "What type of gravitational wave emission is expected during the asymmetric core collapse of a massive star in a core-collapse supernova?",
    ["A short-duration unmodeled burst signal", "A long-duration monochromatic carrier wave", "A sequence of hundreds of uniform chirp cycles", "A purely scalar breathing longitudinal wave"],
    "Quel type d'émission gravitationnelle attend-on lors de l'effondrement asymétrique du cœur de fer d'une supernova massive ?",
    ["Un signal impulsionnel de courte durée non modélisé", "Une onde porteuse monochromatique de très longue durée", "Une suite régulière de centaines de cycles en chirp d'égale amplitude", "Une onde longitudinale respiratoire purement scalaire sans cisaillement"]
  ],
  [
    "What cosmological signal consists of the isotropic superposition of countless unresolved gravitational wave signals from across cosmic history?",
    ["The stochastic gravitational wave background", "The diffuse cosmic synchrotron radiation halo", "The cosmic infrared background dipole anisotropy", "The thermal Bremsstrahlung galactic continuum"],
    "Quel signal cosmologique est constitué par la superposition isotrope d'innombrables sources non résolues à travers l'histoire cosmique ?",
    ["Le fond stochastique d'ondes gravitationnelles", "Le halo diffus de rayonnement synchrotron cosmique", "L'anisotropie dipolaire du fond cosmique infrarouge", "Le continuum galactique de rayonnement de freinage thermique"]
  ],

  // --- Section 6: Laser Interferometer Architecture (Q51-Q60) ---
  [
    "What classic optical interferometer configuration forms the primary baseline architecture of modern ground-based detectors like LIGO and Virgo?",
    ["The Michelson interferometer", "The Mach-Zehnder interferometer", "The Sagnac interferometer", "The Twyman-Green interferometer"],
    "Quelle configuration classique d'interféromètre optique constitue l'architecture de base des détecteurs terrestres comme LIGO et Virgo ?",
    ["L'interféromètre de Michelson", "L'interféromètre de Mach-Zehnder", "L'interféromètre de Sagnac", "L'interféromètre de Twyman-Green"]
  ],
  [
    "What optical cavities are placed inside the orthogonal arms of LIGO and Virgo to store laser light and multiply its effective path length?",
    ["Fabry-Pérot resonant cavities", "Sagnac ring cavities", "White multi-pass mirror cells", "Confocal prism etalons"],
    "Quelles cavités optiques sont installées dans les bras de LIGO et Virgo pour multiplier le chemin optique effectif des photons ?",
    ["Des cavités résonnantes de Fabry-Pérot", "Des cavités annulaires de Sagnac", "Des cellules à passages multiples de White", "Des étalons confocaux à prismes"]
  ],
  [
    "What is the physical length of each vacuum arm in the two Advanced LIGO detectors located in Washington and Louisiana?",
    ["Four kilometres", "Two kilometres", "Ten kilometres", "One kilometre"],
    "Quelle est la longueur physique de chaque bras sous vide des deux détecteurs Advanced LIGO aux États-Unis ?",
    ["Quatre kilomètres", "Deux kilomètres", "Dix kilomètres", "Un kilomètre"]
  ],
  [
    "What is the physical length of each arm in the European Advanced Virgo detector located near Cascina, Italy?",
    ["Three kilometres", "Five kilometres", "Six hundred metres", "Two kilometres"],
    "Quelle est la longueur physique de chaque bras de l'interféromètre européen Advanced Virgo situé près de Cascina en Italie ?",
    ["Trois kilomètres", "Cinq kilomètres", "Six cents mètres", "Deux kilomètres"]
  ],
  [
    "What is the primary function of the power recycling mirror positioned between the laser source and the central beam splitter?",
    ["To reflect constructive light exiting the bright port back into the interferometer to build up stored power", "To convert incoming linear laser polarization into perfectly circularly polarized laser light", "To absorb stray laser energy and protect downstream optics from thermal distortion", "To split the primary laser frequency into radio-frequency sidebands for cavity locking"],
    "Quelle est la fonction principale du miroir de recyclage de puissance placé entre le laser et la lame séparatrice ?",
    ["Renvoyer la lumière du port brillant dans l'interféromètre pour accroître la puissance circulante", "Convertir la polarisation linéaire du laser incident en une polarisation circulaire parfaite", "Absorber l'énergie résiduelle pour protéger les optiques d'une distorsion thermique excessive", "Diviser la fréquence du faisceau en bandes latérales radio pour asservir les cavités"]
  ],
  [
    "What is the purpose of the signal recycling mirror placed at the antisymmetric dark output port of advanced interferometers?",
    ["To tailor the detector's frequency bandwidth and optimize its sensitivity to specific gravitational frequencies", "To reflect destructive interference back to prevent damage to the output photodiode array", "To shift incoming gravitational signals into the microwave regime for electronic amplification", "To monitor laser intensity fluctuations without interfering with the phase of circulating light"],
    "Quel est le rôle du miroir de recyclage de signal placé au niveau du port sombre de sortie des détecteurs avancés ?",
    ["Ajuster la bande passante du détecteur et optimiser sa sensibilité à des fréquences précises", "Renvoyer l'interférence destructive pour éviter d'endommager les photodiodes de mesure", "Transposer les signaux gravitationnels incidents dans le domaine micro-onde pour les amplifier", "Surveiller les fluctuations d'intensité laser sans perturber la phase de la lumière circulante"]
  ],
  [
    "At what interference operating point is the output photodetector port maintained during observation in gravitational wave detectors?",
    ["The dark fringe condition", "The bright fringe condition", "The half-power midpoint", "The quarter-wave resonance"],
    "Sur quel point de fonctionnement d'interférence le port de sortie des photodétecteurs est-il calé pendant l'observation ?",
    ["La condition de frange sombre", "La condition de frange brillante", "Le point de demi-puissance", "La résonance quart d'onde"]
  ],
  [
    "What laser medium and operating wavelength are used as the master light source in Advanced LIGO and Advanced Virgo?",
    ["An Nd:YAG solid-state laser emitting at one thousand and sixty-four nanometres", "A helium-neon gas laser emitting at six hundred and thirty-three nanometres", "A titanium-sapphire pulsed laser emitting at eight hundred nanometres", "An argon-ion gas laser emitting at five hundred and fourteen nanometres"],
    "Quel milieu laser et quelle longueur d'onde constituent la source lumineuse principale d'Advanced LIGO et d'Advanced Virgo ?",
    ["Un laser solide Nd:YAG émettant à mille soixante-quatre nanomètres", "Un laser à gaz hélium-néon émettant à six cent trente-trois nanomètres", "Un laser pulsé titane-saphir émettant à huit cents nanomètres", "Un laser à gaz argon-ion émettant à cinq cent quatorze nanomètres"]
  ],
  [
    "Why must the interferometer laser beams propagate through ultra-high vacuum tubes across their entire multi-kilometer length?",
    ["To eliminate phase noise and beam jitter caused by Rayleigh scattering and refractive index fluctuations of residual air", "To prevent convective atmospheric cooling from freezing the fused silica test mass substrates", "To allow high-energy ionizing cosmic rays to pass through the arms without producing secondary showers", "To ensure that acoustic shockwaves generated by ground traffic are completely absorbed by the tube walls"],
    "Pourquoi les faisceaux laser doivent-ils voyager sous un ultra-vide poussé sur l'ensemble de leurs bras kilométriques ?",
    ["Pour éliminer le bruit de phase causé par la diffusion et les variations d'indice de l'air résiduel", "Pour empêcher le refroidissement convectif de geler les substrats de silice des miroirs", "Pour permettre aux rayons cosmiques ionisants de traverser les bras sans créer de cascades", "Pour garantir que les ondes acoustiques du trafic terrestre soient totalement absorbées par les tubes"]
  ],
  [
    "What ultra-high vacuum pressure is maintained inside the beam tubes of the Advanced LIGO detectors?",
    ["About ten to the power of minus nine torr", "About one atmosphere of pressure", "About ten to the power of minus two torr", "About ten to the power of minus fifteen torr"],
    "Quel niveau d'ultra-vide est maintenu à l'intérieur des tubes des bras des détecteurs Advanced LIGO ?",
    ["Environ dix puissance moins neuf torr", "Environ une atmosphère de pression", "Environ dix puissance moins deux torr", "Environ dix puissance moins quinze torr"]
  ],

  // --- Section 7: Suspensions, Seismic Isolation & Thermal Noise (Q61-Q70) ---
  [
    "What material is used to construct the monolithic suspension fibers supporting the final stage mirrors in Advanced LIGO?",
    ["High-purity fused silica", "High-tensile tungsten wire", "Single-crystal synthetic diamond", "Braided carbon nanotubes"],
    "Quel matériau est utilisé pour fabriquer les fibres de suspension monolithiques des miroirs terminaux d'Advanced LIGO ?",
    ["La silice fondue de très haute pureté", "Le fil de tungstène à haute résistance", "Le diamant synthétique monocristallin", "Les nanotubes de carbone tressés"]
  ],
  [
    "Why are Advanced LIGO mirror suspensions welded monolithically out of fused silica rather than hung from steel violin wires?",
    ["To minimize mechanical dissipation and concentrate thermal Brownian motion into narrow resonant frequencies", "To dissipate electrical charges rapidly from the dielectric mirror coatings to ground", "To provide strong electrical conductivity required for active electromagnetic positioners", "To cancel out any gravitational tidal coupling between the mirrors and the suspension frame"],
    "Pourquoi les suspensions de miroirs d'Advanced LIGO sont-elles soudées en silice fondue plutôt qu'en fils d'acier ?",
    ["Pour minimiser la dissipation mécanique et concentrer le mouvement brownien sur des résonances étroites", "Pour dissiper rapidement les charges électriques des revêtements diélectriques vers la terre", "Pour assurer la forte conductivité électrique exigée par les positionneurs électromagnétiques", "Pour annuler tout couplage de marée gravitationnelle entre les miroirs et la structure porteuse"]
  ],
  [
    "What multi-stage passive suspension mechanism provides vibrational isolation to the test masses in Advanced LIGO?",
    ["A quadruple pendulum cascade", "A single magnetic levitation stage", "A dual pneumatic piston column", "A cantilever hydraulic spring system"],
    "Quel mécanisme de suspension passive étagée assure l'isolation vibratoire des masses tests dans Advanced LIGO ?",
    ["Une cascade à quadruple pendule", "Un étage simple à lévitation magnétique", "Une colonne double à pistons pneumatiques", "Un système de ressorts hydrauliques en porte-à-faux"]
  ],
  [
    "How does passive seismic attenuation scale with frequency above the normal mode frequencies of an N-stage pendulum suspension?",
    ["It decreases as one divided by frequency to the power two N", "It falls off strictly linearly with inverse frequency", "It decreases logarithmically with the natural log of frequency", "It remains constant regardless of vibration frequency"],
    "Comment l'atténuation sismique passive varie-t-elle avec la fréquence au-delà des résonances d'un pendule à N étages ?",
    ["Elle décroît comme un divisé par la fréquence à la puissance deux N", "Elle diminue de manière strictement linéaire avec l'inverse de la fréquence", "Elle s'atténue de façon logarithmique selon le logarithme de la fréquence", "Elle demeure constante quelle que soit la fréquence de vibration"]
  ],
  [
    "What fundamental noise barrier prevents ground-based gravitational wave detectors from observing signals below roughly ten hertz?",
    ["The terrestrial seismic wall", "The interstellar dust extinction barrier", "The solar radiation pressure limit", "The ionospheric plasma reflection cutoff"],
    "Quel obstacle fondamental empêche les interféromètres terrestres d'observer des signaux sous environ dix hertz ?",
    ["Le mur sismique terrestre", "La barrière d'extinction des poussières interstellaires", "La limite de pression de radiation solaire", "La coupure de réflexion du plasma ionosphérique"]
  ],
  [
    "What is Newtonian noise (gravity gradient noise) in terrestrial gravitational wave interferometers?",
    ["Direct gravitational forces on test masses caused by seismic density waves in the ground and atmosphere", "Quantum gravitational foam fluctuations occurring at the surface of mirror dielectric coatings", "Thermal expansion variations of the bedrock beneath the vacuum beam tube anchoring piers", "Electrostatic Coulomb repulsion between stray surface charges on adjacent vacuum walls"],
    "Qu'est-ce que le bruit newtonien (bruit de gradient de gravité) dans les interféromètres terrestres ?",
    ["Les forces gravitationnelles directes causées par les ondes sismiques du sol et les masses d'air", "Les fluctuations de l'écume quantique de l'espace-temps à la surface des revêtements de miroir", "Les variations de dilatation thermique du socle rocheux sous les piliers des tubes sous vide", "La répulsion électrostatique de Coulomb entre des charges piégées sur les parois sous vide"]
  ],
  [
    "Which statistical physics theorem relates thermal Brownian fluctuations in mirror coatings to their mechanical energy dissipation?",
    ["The fluctuation-dissipation theorem", "The equipartition theorem of energy", "The virial mechanical theorem", "The Noether continuous symmetry theorem"],
    "Quel théorème de physique statistique relie les fluctuations browniennes des miroirs à leur dissipation d'énergie mécanique ?",
    ["Le théorème de fluctuation-dissipation", "Le théorème d'équipartition de l'énergie", "Le théorème mécanique du viriel", "Le théorème de symétrie continue de Noether"]
  ],
  [
    "What physical noise source dominates and limits the sensitivity of Advanced LIGO in its most sensitive mid-frequency band near 100 Hz?",
    ["Brownian thermal noise in the optical mirror coatings", "Thermo-elastic expansion in the beam splitter substrate", "Convective gas turbulence inside the vacuum chambers", "Johnson-Nyquist electrical noise in photodiode leads"],
    "Quelle source de bruit domine et limite la sensibilité d'Advanced LIGO dans sa bande médiane autour de 100 Hz ?",
    ["Le bruit thermique brownien dans les revêtements des miroirs", "La dilatation thermo-élastique dans le substrat de la séparatrice", "Les turbulences convectives du gaz dans l'enceinte sous vide", "Le bruit électrique de Johnson-Nyquist des câbles de photodiodes"]
  ],
  [
    "What active system in Advanced LIGO counteracts thermal lensing caused by laser absorption in the fused silica test masses?",
    ["The thermal compensation system using ring heaters and CO2 lasers", "A liquid nitrogen cryogenic circulation system jacketed around the optics", "High-velocity chilled helium gas blowers directed onto mirror surfaces", "Piezoelectric thermoelectric cooling wafers bonded directly to mirror edges"],
    "Quel système actif compense l'effet de lentille thermique causé par l'absorption du laser dans les miroirs d'Advanced LIGO ?",
    ["Le système de compensation thermique à anneaux chauffants et lasers CO2", "Un circuit cryogénique à circulation d'azote liquide entourant les optiques", "Des souffleurs d'hélium froid à haute vitesse projetés sur les faces des miroirs", "Des pastilles de refroidissement thermoélectrique collées sur les bords des optiques"]
  ],
  [
    "What distinctive mechanical isolation structure is employed in the European Virgo detector to achieve exceptional low-frequency seismic filtering?",
    ["The inverted pendulum superattenuator", "A superconducting magnetic flux cushion", "A permanent neodymium Halbach array", "A high-pressure pneumatic air bearing"],
    "Quelle structure d'isolation mécanique équipe l'interféromètre européen Virgo pour filtrer le bruit sismique à basse fréquence ?",
    ["Le superatténuateur à pendule inversé", "Un coussin supraconducteur à piégeage de flux", "Un réseau d'aimants permanents de Halbach", "Un palier d'air pneumatique à haute pression"]
  ],

  // --- Section 8: Quantum Noise, Squeezing & Sensitivity Limits (Q71-Q80) ---
  [
    "What two complementary physical noise processes constitute the total quantum noise in a laser interferometer?",
    ["Photon shot noise and radiation pressure noise", "Johnson-Nyquist noise and Barkhausen noise", "Phase jitter noise and frequency flicker noise", "Dark current noise and recombination noise"],
    "Quels sont les deux processus de bruit complémentaires qui composent le bruit quantique total dans un interféromètre ?",
    ["Le bruit de grenaille de photons et le bruit de pression de radiation", "Le bruit de Johnson-Nyquist et le bruit de Barkhausen", "Le bruit d'instabilité de phase et le bruit de scintillement", "Le bruit de courant d'obscurité et le bruit de recombinaison"]
  ],
  [
    "How does photon shot noise scale with circulating laser power inside the interferometer cavities?",
    ["It decreases inversely with the square root of laser power", "It increases proportionally to the square root of laser power", "It remains completely independent of circulating laser power", "It decreases inversely with the square of the laser power"],
    "Comment le bruit de grenaille de photons évolue-t-il avec la puissance laser circulant dans les cavités ?",
    ["Il diminue inversement à la racine carrée de la puissance laser", "Il augmente proportionnellement à la racine carrée de la puissance", "Il demeure rigoureusement indépendant de la puissance circulante", "Il diminue inversement au carré de la puissance du faisceau laser"]
  ],
  [
    "How does quantum radiation pressure noise scale with circulating laser power inside the interferometer cavities?",
    ["It increases proportionally to the square root of laser power", "It decreases inversely with the square root of laser power", "It is completely independent of the circulating laser power", "It drops to zero when laser power exceeds one megawatt"],
    "Comment le bruit quantique de pression de radiation évolue-t-il avec la puissance laser circulant dans les cavités ?",
    ["Il augmente proportionnellement à la racine carrée de la puissance laser", "Il diminue inversement à la racine carrée de la puissance du faisceau", "Il est rigoureusement indépendant de la puissance laser circulant en cavité", "Il s'annule complètement quand la puissance laser dépasse un mégawatt"]
  ],
  [
    "What theoretical quantum threshold represents the optimal trade-off between photon shot noise and radiation pressure noise?",
    ["The standard quantum limit", "The Chandrasekhar mass limit", "The Landauer thermodynamic bound", "The Bekenstein informational bound"],
    "Quel seuil quantique théorique représente le compromis optimal entre bruit de grenaille et bruit de pression de radiation ?",
    ["La limite quantique standard", "La limite de masse de Chandrasekhar", "La limite thermodynamique de Landauer", "La borne informationnelle de Bekenstein"]
  ],
  [
    "What non-classical optical technique is injected into the dark port of gravitational wave detectors to surpass the standard quantum limit?",
    ["Squeezed vacuum states of light", "Entangled pairs of conduction electrons", "Coherent synchrotron x-ray pulses", "Stimulated Raman scattering polaritons"],
    "Quel état optique non classique est injecté dans le port sombre des interféromètres pour dépasser la limite quantique standard ?",
    ["Des états comprimés du vide de la lumière", "Des paires d'électrons de conduction intriqués", "Des impulsions cohérentes de rayons X synchrotron", "Des polaritons créés par diffusion Raman stimulée"]
  ],
  [
    "How do squeezed vacuum states reduce quantum measurement uncertainty in an interferometric detector?",
    ["By decreasing phase uncertainty at the cost of increased amplitude uncertainty in the conjugate quadrature", "By completely eliminating quantum fluctuations in all observable optical variables simultaneously", "By cooling the optical vacuum state down to absolute zero in thermodynamic equilibrium", "By converting virtual vacuum photons into real observable particles within the laser cavity"],
    "Comment les états de vide comprimé réduisent-ils l'incertitude quantique de mesure dans un interféromètre ?",
    ["En réduisant l'incertitude de phase au prix d'une incertitude d'amplitude accrue sur la quadrature conjuguée", "En supprimant totalement les fluctuations quantiques sur toutes les variables optiques observables", "En refroidissant l'état de vide optique jusqu'au zéro absolu de la température thermodynamique", "En transformant des photons virtuels du vide en particules réelles au cœur de la cavité optique"]
  ],
  [
    "What optical component was introduced in observing run O4 to produce frequency-dependent squeezing across both low and high frequencies?",
    ["A long optical filter cavity", "A non-linear Kerr medium cell", "An electro-optic Pockels cell array", "A dispersive prism ring resonator"],
    "Quel composant optique a été intégré lors de la campagne d'observation O4 pour produire une compression dépendante de la fréquence ?",
    ["Une longue cavité optique de filtrage", "Une cellule à milieu non linéaire de Kerr", "Un réseau de cellules électro-optiques de Pockels", "Un résonateur en anneau à prismes dispersifs"]
  ],
  [
    "Which non-linear crystal is commonly used in optical parametric oscillators to generate squeezed light for gravitational observatories?",
    ["Periodically poled potassium titanyl phosphate", "Barium titanate ceramic substrate", "Pure lithium niobate optical crystal", "Beta barium borate non-linear crystal"],
    "Quel cristal non linéaire est couramment utilisé dans les oscillateurs paramétriques optiques pour fabriquer la lumière comprimée ?",
    ["Le titanate de potassium et de titanyle à polarisation périodique", "Le substrat céramique en titanate de baryum", "Le cristal optique en niobate de lithium pur", "Le cristal non linéaire en borate de baryum bêta"]
  ],
  [
    "What optical device is placed at the detector readout port to strip away higher-order spatial modes and stray light before photodetection?",
    ["An output mode cleaner cavity", "A Faraday optical isolator rotator", "An acousto-optic frequency modulator", "A spatial pinhole beam expander"],
    "Quel composant optique est placé devant les photodiodes de sortie pour éliminer les modes spatiaux d'ordre supérieur parasites ?",
    ["Une cavité de filtrage du mode de sortie", "Un rotateur à isolateur optique de Faraday", "Un modulateur acousto-optique de fréquence", "Un élargisseur de faisceau à sténopé spatial"]
  ],
  [
    "What frequency modulation technique is universally employed to lock optical cavity lengths and stabilize laser frequencies in interferometers?",
    ["The Pound-Drever-Hall technique", "The Ramsey separated oscillatory fields method", "The Hanbury Brown and Twiss intensity method", "The Zernike phase-contrast imaging method"],
    "Quelle technique de modulation est universellement employée pour asservir la longueur des cavités et stabiliser la fréquence laser ?",
    ["La technique de Pound-Drever-Hall", "La méthode des champs oscillants séparés de Ramsey", "La méthode d'intensité de Hanbury Brown et Twiss", "La méthode d'imagerie par contraste de phase de Zernike"]
  ],

  // --- Section 9: Ground Detectors, Network & Historic Detections (Q81-Q90) ---
  [
    "In which two United States locations are the twin Advanced LIGO observatories situated?",
    ["In Hanford, Washington and Livingston, Louisiana", "In Boulder, Colorado and Cambridge, Massachusetts", "In Pasadena, California and Ithaca, New York", "In Green Bank, West Virginia and Socorro, New Mexico"],
    "Dans quelles localités des États-Unis les deux observatoires jumeaux d'Advanced LIGO sont-ils implantés ?",
    ["À Hanford dans l'État de Washington et à Livingston en Louisiane", "À Boulder au Colorado et à Cambridge dans le Massachusetts", "À Pasadena en Californie et à Ithaca dans l'État de New York", "À Green Bank en Virginie-Occidentale et à Socorro au Nouveau-Mexique"]
  ],
  [
    "What is the approximate straight-line separation distance between the two Advanced LIGO detectors?",
    ["Approximately three thousand kilometres", "Approximately five hundred kilometres", "Approximately eight thousand kilometres", "Approximately one thousand kilometres"],
    "Quelle est la distance approximative à vol d'oiseau séparant les deux détecteurs Advanced LIGO ?",
    ["Environ trois mille kilomètres", "Environ cinq cents kilomètres", "Environ huit mille kilomètres", "Environ mille kilomètres"]
  ],
  [
    "What is the maximum light-travel time delay possible for a gravitational wave arriving between the Hanford and Livingston LIGO sites?",
    ["Approximately ten milliseconds", "Approximately one hundred milliseconds", "Approximately one millisecond", "Approximately five hundred milliseconds"],
    "Quel est le retard temporel maximal de propagation de la lumière entre les sites LIGO de Hanford et de Livingston ?",
    ["Environ dix millisecondes", "Environ cent millisecondes", "Environ une milliseconde", "Environ cinq cents millisecondes"]
  ],
  [
    "Which underground gravitational wave detector in Japan uses cryogenic sapphire mirrors to minimize thermal noise?",
    ["KAGRA", "TAMA 300", "Super-Kamiokande", "KamLAND"],
    "Quel détecteur souterrain d'ondes gravitationnelles au Japon utilise des miroirs en saphir cryogénique pour réduire le bruit thermique ?",
    ["KAGRA", "TAMA 300", "Super-Kamiokande", "KamLAND"]
  ],
  [
    "To what operating cryogenic temperature are the sapphire test masses of KAGRA cooled inside their vacuum cryostats?",
    ["About twenty kelvins", "About seventy-seven kelvins", "About four kelvins", "About two hundred kelvins"],
    "À quelle température cryogénique les masses tests en saphir de KAGRA sont-elles refroidies dans leurs cryostats ?",
    ["Environ vingt kelvins", "Environ soixante-dix-sept kelvins", "Environ quatre kelvins", "Environ deux cents kelvins"]
  ],
  [
    "Which British-German detector near Hannover, Germany pioneered monolithic fused silica suspensions and squeezing for advanced detectors?",
    ["GEO600", "TAMA 300", "MiniGRAIL", "EXPLORER"],
    "Quel interféromètre germano-britannique près de Hanovre a été le banc d'essai pionnier des suspensions en silice et du squeezing ?",
    ["GEO600", "TAMA 300", "MiniGRAIL", "EXPLORER"]
  ],
  [
    "What is the primary scientific benefit of operating a worldwide network of three or more geographically separated interferometers?",
    ["It enables accurate triangulation of source locations on the sky and breaks polarization degeneracies", "It eliminates the technical necessity of stabilizing the laser frequency against thermal drift", "It multiplies the physical length of the vacuum arms by the total number of connected detectors", "It prevents cosmic expansion from redshifting gravitational waveforms during transit to Earth"],
    "Quel est le bénéfice scientifique majeur d'un réseau mondial de trois interféromètres ou plus fonctionnant de concert ?",
    ["Il permet une triangulation précise de la position céleste et lève la dégénérescence de polarisation", "Il supprime la nécessité technique de stabiliser la fréquence laser contre la dérive thermique", "Il multiplie la longueur physique des bras sous vide par le nombre total de détecteurs associés", "Il empêche l'expansion cosmique de décaler la forme d'onde vers le rouge pendant son trajet"]
  ],
  [
    "On what exact date was the first direct observation of gravitational waves, designated GW150914, recorded by the twin LIGO detectors?",
    ["On September fourteenth, two thousand and fifteen", "On August seventeenth, two thousand and seventeen", "On December twenty-fifth, two thousand and fifteen", "On October third, two thousand and sixteen"],
    "À quelle date exacte la première détection directe d'ondes gravitationnelles, appelée GW150914, a-t-elle été enregistrée par LIGO ?",
    ["Le quatorze septembre deux mille quinze", "Le dix-sept août deux mille dix-sept", "Le vingt-cinq décembre deux mille quinze", "Le trois octobre deux mille seize"]
  ],
  [
    "What were the approximate initial masses of the two merging stellar black holes detected in the historic GW150914 signal?",
    ["About thirty-six and twenty-nine solar masses", "About ten and eight solar masses", "About eighty and seventy solar masses", "About one point four and one point three solar masses"],
    "Quelles étaient les masses initiales approximatives des deux trous noirs stellaires impliqués dans l'événement historique GW150914 ?",
    ["Environ trente-six et vingt-neuf masses solaires", "Environ dix et huit masses solaires", "Environ quatre-vingts et soixante-dix masses solaires", "Environ un virgule quatre et un virgule trois masse solaire"]
  ],
  [
    "Who were awarded the 2017 Nobel Prize in Physics for decisive contributions to the LIGO detector and the observation of gravitational waves?",
    ["Rainer Weiss, Kip Thorne, and Barry Barish", "Russell Hulse, Joseph Taylor, and Jocelyn Bell", "Stephen Hawking, Roger Penrose, and Roy Kerr", "Alain Aspect, Anton Zeilinger, and John Clauser"],
    "Qui a reçu le prix Nobel de physique en 2017 pour des contributions décisives au détecteur LIGO et à l'observation des ondes gravitationnelles ?",
    ["Rainer Weiss, Kip Thorne et Barry Barish", "Russell Hulse, Joseph Taylor et Jocelyn Bell", "Stephen Hawking, Roger Penrose et Roy Kerr", "Alain Aspect, Anton Zeilinger et John Clauser"]
  ],

  // --- Section 10: Multi-Messenger Astronomy, LISA & Future Detectors (Q91-Q100) ---
  [
    "Which landmark event on August 17, 2017 inaugurated the era of joint multi-messenger astronomy with gravitational waves and light?",
    ["GW170817", "GW150914", "GW190521", "GW190814"],
    "Quel événement mémorable du 17 août 2017 a inauguré l'astronomie multi-messagers associant ondes gravitationnelles et lumière ?",
    ["GW170817", "GW150914", "GW190521", "GW190814"]
  ],
  [
    "What electromagnetic transient was detected by gamma-ray space telescopes roughly 1.7 seconds after the gravitational wave signal GW170817?",
    ["A short gamma-ray burst designated GRB 170817A", "A soft gamma-ray repeater giant magnetar flare", "A bright extragalactic fast radio burst signal", "A core-collapse supernova ultraviolet breakout shock"],
    "Quelle contrepartie électromagnétique a été détectée par des télescopes spatiaux 1,7 seconde après le signal gravitationnel GW170817 ?",
    ["Un sursaut gamma court désigné GRB 170817A", "Un sursaut géant de magnétar émetteur gamma doux", "Un sursaut radio rapide extragalactique brillant", "Un choc d'émergence ultraviolet de supernova à effondrement"]
  ],
  [
    "What optical and infrared transient, powered by radioactive decay of newly synthesized r-process heavy nuclei, accompanied GW170817?",
    ["The kilonova AT2017gfo", "The supernova SN 1987A", "The recurrent nova RS Ophiuchi", "The luminous red nova V1309 Scorpii"],
    "Quel phénomène transitoire optique et infrarouge, alimenté par la désintégration d'éléments lourds du processus r, a accompagné GW170817 ?",
    ["La kilonova AT2017gfo", "La supernova SN 1987A", "La nova récurrente RS Ophiuchi", "La nova rouge lumineuse V1309 Scorpii"]
  ],
  [
    "What constraint on the speed of gravity was established by comparing the arrival times of gravitational waves and gamma rays from GW170817?",
    ["It matches the speed of light to within approximately one part in ten to the power of fifteen", "It is strictly three times faster than light in intergalactic space", "It exhibits strong energy-dependent quantum dispersion at high frequencies", "It deviates by roughly five percent from the speed of light"],
    "Quelle contrainte sur la vitesse de la gravité la comparaison des temps d'arrivée des ondes et des photons de GW170817 a-t-elle établie ?",
    ["Elle est égale à la vitesse de la lumière à environ dix puissance moins quinze près", "Elle est strictement trois fois plus rapide que la lumière dans le vide", "Elle présente une forte dispersion quantique dépendante de l'énergie", "Elle dévie d'environ cinq pour cent par rapport à la vitesse de la lumière"]
  ],
  [
    "Why are compact binary coalescences considered 'standard sirens' in cosmological measurements?",
    ["Their waveforms provide direct absolute luminosity distances without relying on an empirical cosmic distance ladder", "Their periodic radio pulses function as ultra-precise atomic frequency standards across intergalactic voids", "Their gravitational lensing signatures magnify background quasars at independently calibrated redshifts", "Their neutrino emissions calibrate standard thermal energy fluxes across cosmological lookback times"],
    "Pourquoi les coalescences de binaires compactes sont-elles qualifiées de « sirènes standards » en cosmologie observationnelle ?",
    ["Leurs formes d'onde fournissent directement la distance de luminosité absolue sans échelle des distances cosmiques", "Leurs impulsions radio régulières agissent comme des horloges atomiques de référence dans les vides cosmiques", "Leurs lentilles gravitationnelles amplifient les quasars d'arrière-plan à des décalages vers le rouge connus", "Leurs flux de neutrinos calibrent les luminosités thermiques standards sur des distances cosmologiques"]
  ],
  [
    "What major space-based gravitational wave observatory is being developed by ESA and NASA for launch in the mid-2030s?",
    ["LISA", "Hubble", "James Webb", "Chandra"],
    "Quel grand observatoire spatial d'ondes gravitationnelles est développé par l'ESA et la NASA pour un lancement vers le milieu des années 2030 ?",
    ["LISA", "Hubble", "James Webb", "Chandra"]
  ],
  [
    "What is the orbital constellation geometry and arm baseline length of the planned space-based LISA mission?",
    ["An equilateral triangle of three spacecraft with arm lengths of two point five million kilometres", "An L-shaped constellation of two spacecraft with arms measuring one hundred thousand kilometres", "A linear array of three satellites trailing Earth with fifty thousand kilometre separations", "A square constellation orbiting the Moon with arms of ten million kilometres"],
    "Quelle est la configuration de la constellation et la longueur des bras de la future mission spatiale LISA ?",
    ["Un triangle équilatéral de trois satellites avec des bras de deux virgule cinq millions de kilomètres", "Une constellation en L de deux satellites avec des bras de cent mille kilomètres", "Un alignement linéaire de trois sondes suivant la Terre avec cinquante mille kilomètres d'écart", "Un carré en orbite lunaire formé de quatre sondes séparées de dix millions de kilomètres"]
  ],
  [
    "What gravitational wave frequency band will the space-based LISA observatory explore?",
    ["The millihertz frequency regime from zero point one millihertz to zero point one hertz", "The audio frequency regime from ten hertz to ten kilohertz", "The gigahertz microwave regime from one to ten gigahertz", "The nanohertz frequency regime from one to one hundred nanohertz"],
    "Quelle bande de fréquences d'ondes gravitationnelles l'observatoire spatial LISA explorera-t-il principalement ?",
    ["Le régime du millihertz entre zéro virgule un millihertz et zéro virgule un hertz", "Le régime des fréquences audio entre dix hertz et dix kilohertz", "Le domaine des micro-ondes entre un et dix gigahertz", "Le régime du nanohertz entre un et cent nanohertz"]
  ],
  [
    "What observational method used by NANOGrav and international partners detected compelling evidence for a nanohertz gravitational background in 2023?",
    ["Pulsar timing arrays tracking ensembles of ultra-stable millisecond pulsars", "Lunar laser retroreflectors measuring sub-millimetre variations in Earth-Moon distance", "Deep subterranean ring laser gyroscopes recording high-precision Earth rotation variations", "Interplanetary spacecraft Doppler tracking links with Saturn and Jupiter orbiters"],
    "Quelle méthode observationnelle utilisée par NANOGrav et ses partenaires a mis en évidence un fond à l'échelle du nanohertz en 2023 ?",
    ["Des réseaux de chronométrage de pulsars surveillant un ensemble de pulsars millisecondes", "Des réflecteurs laser lunaires mesurant des variations submillimétriques de la distance Terre-Lune", "Des gyroscopes laser en anneau souterrains enregistrant la rotation terrestre avec haute précision", "Des liaisons Doppler de poursuite de sondes spatiales en orbite autour de Saturne et Jupiter"]
  ],
  [
    "What distinctive spatial angular correlation curve across the sky provides the definitive signature of an isotropic gravitational wave background in pulsar timing arrays?",
    ["The Hellings-Downs correlation curve", "The quadrupole Oort differential curve", "The Hubble-Lemaître expansion diagram", "The Eddington limb-darkening profile curve"],
    "Quelle courbe caractéristique de corrélation spatiale signe de façon irréfutable un fond stochastique dans un réseau de pulsars ?",
    ["La courbe de corrélation de Hellings-Downs", "La courbe différentielle quadripolaire d'Oort", "Le diagramme d'expansion de Hubble-Lemaître", "Le profil d'assombrissement au centre d'Eddington"]
  ]
];

// --- Validation checks ---
if (Q.length !== 100) throw new Error(`Expected exactly 100 questions, got ${Q.length}`);

for (let i = 0; i < Q.length; i++) {
  const [en, eo, fr, fo] = Q[i];
  if (!en || !fr) throw new Error(`Q${i + 1}: missing inquiry`);
  if (!Array.isArray(eo) || eo.length !== 4) throw new Error(`Q${i + 1}: EN options must have length 4`);
  if (!Array.isArray(fo) || fo.length !== 4) throw new Error(`Q${i + 1}: FR options must have length 4`);

  // Unique options (case-insensitive)
  if (new Set(eo.map((o) => o.toLowerCase())).size !== 4) throw new Error(`Q${i + 1}: duplicate EN options`);
  if (new Set(fo.map((o) => o.toLowerCase())).size !== 4) throw new Error(`Q${i + 1}: duplicate FR options`);

  // Uppercase start and no leading digits
  for (const o of eo) {
    if (!/^\p{Lu}/u.test(o)) throw new Error(`Q${i + 1}: EN option must start with uppercase letter: "${o}"`);
    if (/^\d/.test(o)) throw new Error(`Q${i + 1}: EN option starts with digit: "${o}"`);
  }
  for (const o of fo) {
    if (!/^\p{Lu}/u.test(o)) throw new Error(`Q${i + 1}: FR option must start with uppercase letter: "${o}"`);
    if (/^\d/.test(o)) throw new Error(`Q${i + 1}: FR option starts with digit: "${o}"`);
  }

  // No bracket prefixes or numbering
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
  name: 'Gravitational Waves & Interferometry',
  nameFr: 'Ondes Gravitationnelles et Interférométrie',
  slug: SLUG,
  category: 'science',
  tags: ['physics', 'astronomy', 'gravitational-waves', 'relativity'],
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

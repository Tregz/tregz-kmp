const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'superconductivity-and-low-temperature-physics';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Discovery and fundamentals (Q1 - Q15) ---
  ["In which year did Heike Kamerlingh Onnes discover superconductivity at the University of Leiden?",
    ["In 1911", "In 1905", "In 1923", "In 1932"],
    "En quelle année Heike Kamerlingh Onnes a-t-il découvert la supraconductivité à l'université de Leyde ?",
    ["En 1911", "En 1905", "En 1923", "En 1932"]],

  ["Which chemical element was the first to show zero electrical resistance in Onnes's cryogenic experiments?",
    ["Mercury", "Lead", "Copper", "Platinum"],
    "Quel élément chimique fut le premier à manifester une résistance électrique nulle lors des expériences cryogéniques d'Onnes ?",
    ["Le mercure", "Le plomb", "Le cuivre", "Le platine"]],

  ["At approximately what critical temperature does mercury transition into the superconducting state?",
    ["About four point two kelvins", "About seventy-seven point three kelvins", "Exactly zero kelvin", "About twenty kelvins"],
    "À quelle température critique approximative le mercure bascule-t-il dans l'état supraconducteur ?",
    ["Environ quatre virgule deux kelvins", "Environ soixante-dix-sept virgule trois kelvins", "Exactement zéro kelvin", "Environ vingt kelvins"]],

  ["What is the standard term for the temperature below which a material transitions into a superconducting phase?",
    ["The critical temperature", "The Curie temperature", "The Debye temperature", "The Néel temperature"],
    "Quel terme standard désigne la température en dessous de laquelle un matériau entre en phase supraconductrice ?",
    ["La température critique de transition", "La température de Curie", "La température de Debye", "La température de Néel"]],

  ["What happens to an electric current induced in a closed superconducting ring kept below its critical temperature?",
    ["It circulates indefinitely without measurable decay in the absence of an applied voltage", "It decays exponentially within minutes due to residual thermal scattering", "It radiates all its energy as high-frequency microwave photons", "It gradually heats the ring until the temperature exceeds the critical threshold"],
    "Qu'advient-il d'un courant électrique induit dans un anneau supraconducteur fermé maintenu sous sa température critique ?",
    ["Il circule indéfiniment sans aucune atténuation mesurable en l'absence de tension appliquée", "Il décroît exponentiellement en quelques minutes sous l'effet de l'agitation thermique", "Il rayonne toute son énergie sous la forme de photons micro-ondes", "Il échauffe peu à peu l'anneau jusqu'à dépasser le seuil critique"]],

  ["What is the maximum magnetic field that a superconductor can withstand at a given temperature before reverting to the normal state?",
    ["The critical magnetic field", "The coercive field", "The saturation magnetization field", "The Lorentz threshold field"],
    "Quel champ magnétique maximal un supraconducteur peut-il supporter à une température donnée avant de redevenir normal ?",
    ["Le champ magnétique critique", "Le champ coercitif", "Le champ de saturation magnétique", "Le champ de seuil de Lorentz"]],

  ["How does the thermodynamic critical magnetic field vary with temperature below Tc?",
    ["It follows a downward parabolic curve reaching its maximum value at absolute zero", "It increases linearly as the temperature approaches the critical transition", "It remains completely constant before dropping abruptly to zero at Tc", "It decays exponentially with the inverse square of the absolute temperature"],
    "Comment le champ magnétique critique thermodynamique varie-t-il avec la température sous Tc ?",
    ["Il suit une courbe parabolique décroissante atteignant sa valeur maximale au zéro absolu", "Il augmente linéairement à mesure que la température approche de la transition critique", "Il reste parfaitement constant avant de s'effondrer brutalement à Tc", "Il décroît de manière exponentielle avec l'inverse du carré de la température"]],

  ["What quantity represents the maximum electric current per unit area that can flow through a superconductor without resistance?",
    ["The critical current density", "The displacement current density", "The Hall saturation density", "The drift velocity density"],
    "Quelle grandeur représente le courant électrique maximal par unité de surface pouvant traverser un supraconducteur sans résistance ?",
    ["La densité de courant critique", "La densité de courant de déplacement", "La densité de saturation de Hall", "La densité de vitesse de dérive"]],

  ["According to Francis Silsbee's hypothesis, what causes a superconducting wire carrying a large current to turn normal?",
    ["The magnetic field generated at its surface by the transport current exceeds the critical field", "The kinetic energy of the conduction electrons exceeds the Fermi energy of the metal", "The resistive Joule heating boils away the surrounding liquid coolant bath", "The electrostatic repulsion forces the electrons out of the conductor surface"],
    "Selon la règle de Francis Silsbee, pourquoi un fil supraconducteur transportant un fort courant redevient-il normal ?",
    ["Le champ magnétique induit en surface par le courant de transport dépasse le champ critique", "L'énergie cinétique des électrons de conduction dépasse le niveau de Fermi du métal", "L'échauffement résistif par effet Joule évapore le bain cryogénique environnant", "La répulsion électrostatique expulse brutalement les électrons hors du conducteur"]],

  ["What is the approximate critical temperature of elemental aluminum at ambient atmospheric pressure?",
    ["About one point two kelvins", "About twenty-five kelvins", "About sixty kelvins", "About two hundred and seventy kelvins"],
    "Quelle est la température critique approximative de l'aluminium pur à la pression atmosphérique ambiante ?",
    ["Environ un virgule deux kelvin", "Environ vingt-cinq kelvins", "Environ soixante kelvins", "Environ deux cent soixante-dix kelvins"]],

  ["Which pure chemical element has the highest critical temperature at ambient pressure?",
    ["Niobium", "Lead", "Mercury", "Aluminum"],
    "Quel élément chimique pur possède la température critique la plus élevée à pression ambiante ?",
    ["Le niobium", "Le plomb", "Le mercure", "L'aluminium"]],

  ["Approximately what critical temperature does elemental lead exhibit?",
    ["About seven point two kelvins", "About thirty-nine kelvins", "About ninety-seven point five kelvins", "About one hundred and thirty kelvins"],
    "Quelle température critique approximative le plomb élémentaire présente-t-il ?",
    ["Environ sept virgule deux kelvins", "Environ trente-neuf kelvins", "Environ quatre-vingt-dix-sept virgule cinq kelvins", "Environ cent trente kelvins"]],

  ["For which achievement was Heike Kamerlingh Onnes awarded the Nobel Prize in Physics in 1913?",
    ["His investigations on the properties of matter at low temperatures which led to the liquefaction of helium", "His comprehensive mathematical derivation of the quantum theory of electrical conduction in crystalline solids", "His invention of the vacuum-insulated Dewar flask and cryogenic mechanical pumps", "His discovery of nuclear magnetic resonance in liquid heavy metals"],
    "Pour quelle réalisation Heike Kamerlingh Onnes a-t-il reçu le prix Nobel de physique en 1913 ?",
    ["Ses recherches sur les propriétés de la matière à basse température ayant conduit à la liquéfaction de l'hélium", "Sa dérivation mathématique complète de la théorie quantique de la conduction électrique dans les solides cristallins", "Son invention du vase Dewar à vide et des pompes cryogéniques mécaniques", "Sa découverte de la résonance magnétique nucléaire dans les métaux lourds liquides"]],

  ["Why are excellent room-temperature electrical conductors like copper, silver, and gold not superconducting at ambient pressure?",
    ["Their electron-phonon coupling is too weak to bind electrons into Cooper pairs", "Their conduction electrons possess an effective mass too heavy to condense", "Their magnetic dipole moments spontaneously align and destroy the zero-resistance state", "Their valence shells completely lack free conduction electrons at low temperatures"],
    "Pourquoi d'excellents conducteurs à température ambiante comme le cuivre, l'argent et l'or ne sont-ils pas supraconducteurs à pression ambiante ?",
    ["Leur couplage électron-phonon est trop faible pour lier les électrons en paires de Cooper", "Leurs électrons de conduction ont une masse effective trop lourde pour se condenser", "Leurs moments dipolaires magnétiques s'alignent spontanément et détruisent l'état", "Leurs bandes de valence manquent totalement d'électrons de conduction libres à basse température"]],

  ["Before 1933, what was the widespread theoretical expectation regarding the magnetic behavior of a zero-resistance metal?",
    ["It would trap whatever magnetic flux was present inside it when cooled below the transition", "It would spontaneously generate a magnetic field identical to a permanent ferromagnet", "It would convert all incoming magnetic flux lines directly into continuous high-frequency radio waves", "It would amplify external magnetic fields by an infinite permeability factor"],
    "Avant 1933, quelle était l'attente théorique dominante concernant le comportement magnétique d'un métal sans résistance ?",
    ["Il piégerait simplement le flux magnétique présent en son sein lors du refroidissement", "Il engendrerait spontanément un champ magnétique identique à celui d'un ferroaimant", "Il convertirait directement les lignes de flux magnétique incidentes en ondes radioélectriques continues", "Il amplifierait les champs extérieurs d'un facteur de perméabilité infini"]],

  // --- The Meissner effect, electrodynamics & phenomenological theories (Q16 - Q30) ---
  ["In 1933, Walther Meissner and Robert Ochsenfeld discovered that a superconductor placed in an external magnetic field does what?",
    ["It actively expels all internal magnetic flux lines as it cools below Tc", "It concentrates magnetic flux lines exclusively along its central geometric axis", "It absorbs external magnetic fields and stores them permanently as electrostatic charge", "It rotates the polarization angle of magnetic fields by ninety degrees"],
    "En 1933, Walther Meissner et Robert Ochsenfeld ont découvert qu'un supraconducteur placé dans un champ magnétique externe fait quoi ?",
    ["Il expulse activement toutes les lignes de flux magnétique interne en refroidissant sous Tc", "Il concentrerait les lignes de flux magnétique exclusivement le long de son axe géométrique central", "Il absorbe les champs externes et les emmagasine sous forme de charge électrostatique", "Il fait tourner l'angle de polarisation des champs magnétiques de quatre-vingt-dix degrés"]],

  ["What fundamental property distinguishes the Meissner effect from a hypothetical material that merely possesses zero resistance?",
    ["A superconductor expels magnetic flux even when cooled after the magnetic field is applied", "A zero-resistance metal expels magnetic flux only at high alternating frequencies", "A superconductor only expels magnetic flux if an external electric voltage is applied", "A zero-resistance metal exhibits negative electrical resistance under strong illumination"],
    "Quelle propriété fondamentale distingue l'effet Meissner d'un matériau hypothétique qui aurait simplement une résistance nulle ?",
    ["Un supraconducteur expulse activement le flux magnétique même s'il est refroidi après l'application du champ", "Un métal de résistance nulle n'expulse le flux magnétique qu'aux hautes fréquences alternatives", "Un supraconducteur n'expulse le flux magnétique que si une tension électrique externe est appliquée", "Un métal de résistance nulle présente une résistance négative sous une forte illumination"]],

  ["In terms of magnetic susceptibility chi, what value characterizes a bulk superconductor in the Meissner state (in SI units)?",
    ["Minus one", "Plus one", "Zero", "Plus infinity"],
    "En termes de susceptibilité magnétique chi, quelle valeur caractérise un supraconducteur massif dans l'état Meissner (en unités SI) ?",
    ["Moins un", "Plus un", "Zéro", "Plus l'infini"]],

  ["What relationship does the first London equation (1935) describe between the electric field and the supercurrent density?",
    ["The time derivative of the supercurrent density is proportional to the electric field", "The supercurrent density is directly proportional to the gradient of the scalar potential", "The curl of the electric field equals the spatial gradient of the supercurrent density", "The electric field is inversely proportional to the square of the supercurrent density"],
    "Quelle relation la première équation de London (1935) décrit-elle entre le champ électrique et la densité de supercourant ?",
    ["La dérivée temporelle de la densité de supercourant est proportionnelle au champ électrique", "La densité de supercourant est proportionnelle au gradient du potentiel scalaire", "Le rotationnel du champ électrique est égal au gradient spatial tridimensionnel du supercourant", "Le champ électrique est inversement proportionnel au carré du supercourant"]],

  ["What relationship does the second London equation establish between the curl of the supercurrent density and the magnetic field?",
    ["The curl of the supercurrent density is proportional to minus the magnetic field", "The divergence of the supercurrent equals the magnetic field divided by permeability", "The curl of the supercurrent density is proportional to the time derivative of the magnetic field", "The Laplacian of the supercurrent density is strictly zero everywhere inside the specimen"],
    "Quelle relation la seconde équation de London établit-elle entre le rotationnel du supercourant et le champ magnétique ?",
    ["Le rotationnel du supercourant est proportionnel à l'opposé du champ magnétique", "La divergence du supercourant est égale au champ magnétique divisé par la perméabilité", "Le rotationnel du supercourant est proportionnel à la dérivée temporelle du champ magnétique", "Le laplacien du supercourant est strictement nul en tout point de l'échantillon"]],

  ["What physical length scale characterizes the exponential decay of an applied magnetic field at the surface of a superconductor?",
    ["The London penetration depth", "The Ginzburg-Landau coherence length", "The de Broglie thermal wavelength", "The classical skin depth"],
    "Quelle échelle de longueur physique caractérise la décroissance exponentielle du champ magnétique à la surface d'un supraconducteur ?",
    ["La profondeur de pénétration de London", "La longueur de cohérence de Ginzburg-Landau", "La longueur d'onde thermique de de Broglie", "L'épaisseur de peau classique"]],

  ["What is the typical order of magnitude of the London penetration depth in conventional metallic superconductors?",
    ["A few tens to hundreds of nanometres", "Several millimetres to centimetres", "Several micrometres to several millimetres", "A few fractions of a picometre"],
    "Quel est l'ordre de grandeur typique de la profondeur de pénétration de London dans les supraconducteurs métalliques classiques ?",
    ["De quelques dizaines à quelques centaines de nanomètres", "De plusieurs dizaines de millimètres à plusieurs centimètres", "De plusieurs micromètres à plusieurs millimètres", "De quelques fractions de picomètre"]],

  ["What happens to the London penetration depth as the temperature approaches the critical temperature Tc from below?",
    ["It diverges towards infinity", "It drops abruptly to zero", "It remains completely constant", "It oscillates between positive and negative values"],
    "Qu'advient-il de la profondeur de pénétration de London lorsque la température approche de la température critique Tc par en dessous ?",
    ["Elle diverge vers l'infini", "Elle s'effondre brutalement à zéro", "Elle demeure parfaitement constante", "Elle oscille entre des valeurs positives et négatives"]],

  ["In 1950, Vitaly Ginzburg and Lev Landau formulated a phenomenological theory of superconductivity based on what mathematical concept?",
    ["A complex order parameter representing the macroscopic quantum wave function of the superconducting state", "A relativistic tensor describing four-dimensional magnetic vector potentials inside curved spacetime", "A statistical distribution of classical hard spheres interacting via Lennard-Jones potentials", "A set of non-linear hydrodynamic equations describing turbulent viscous fluids at high Reynolds numbers"],
    "En 1950, Vitali Ginzburg et Lev Landau ont formulé une théorie phénoménologique de la supraconductivité fondée sur quel concept ?",
    ["Un paramètre d'ordre complexe représentant la fonction d'onde quantique macroscopique de l'état supraconducteur", "Un tenseur relativiste décrivant les potentiels vecteurs magnétiques dans un espace-temps courbé", "Une distribution statistique de sphères dures classiques interagissant par un potentiel de Lennard-Jones", "Un ensemble d'équations hydrodynamiques décrivant des fluides visqueux à grand nombre de Reynolds"]],

  ["What physical quantity in Ginzburg-Landau theory represents the characteristic distance over which the order parameter can vary significantly?",
    ["The coherence length", "The penetration depth", "The mean free path of phonons", "The Fermi wavelength"],
    "Quelle grandeur physique dans la théorie de Ginzburg-Landau représente la distance sur laquelle le paramètre d'ordre peut varier ?",
    ["La longueur de cohérence", "La profondeur de pénétration", "Le libre parcours moyen des phonons", "La longueur d'onde de Fermi"]],

  ["How is the dimensionless Ginzburg-Landau parameter kappa defined?",
    ["As the ratio of the London penetration depth to the coherence length", "As the product of the critical magnetic field and the critical temperature", "As the ratio of the Fermi velocity to the speed of light in vacuum", "As the difference between the upper and lower critical magnetic fields"],
    "Comment le paramètre sans dimension de Ginzburg-Landau kappa est-il défini ?",
    ["Comme le rapport de la profondeur de pénétration de London sur la longueur de cohérence", "Comme le produit direct du champ magnétique critique par la température critique de transition", "Comme le rapport de la vitesse de Fermi sur la vitesse de la lumière dans le vide", "Comme la différence entre les champs magnétiques critiques supérieur et inférieur"]],

  ["What exact numerical threshold of the Ginzburg-Landau parameter kappa separates Type I from Type II superconductors?",
    ["One divided by the square root of two", "Exactly one", "The square root of three", "Two divided by the square of the fine-structure constant"],
    "Quelle valeur numérique exacte du paramètre kappa sépare les supraconducteurs de type I et de type II ?",
    ["Un divisé par la racine carrée de deux", "Exactement un", "La racine carrée de trois", "Deux divisé par le carré de la constante de structure fine"]],

  ["What is the sign of the surface energy at the boundary between normal and superconducting phases in a Type I superconductor?",
    ["Positive", "Negative", "Strictly zero", "Complex and imaginary"],
    "Quel est le signe de l'énergie d'interface entre les phases normale et supraconductrice dans un supraconducteur de type I ?",
    ["Positif", "Négatif", "Strictement nul", "Complexe et imaginaire"]],

  ["Why does a Type II superconductor allow magnetic flux penetration in the form of quantized vortices?",
    ["Because the surface energy between the normal and superconducting phases is negative", "Because the electrical conductivity of normal cores is higher than the supercurrent", "Because the magnetic field induces electron-positron pair creation inside the core", "Because the crystal lattice undergoes spontaneous piezoelectric expansion"],
    "Pourquoi un supraconducteur de type II permet-il la pénétration du flux magnétique sous la forme de vortex quantifiés ?",
    ["Parce que l'énergie libre d'interface entre phases normale et supraconductrice est strictement négative", "Parce que la conductivité électrique des cœurs normaux dépasse celle du supercourant", "Parce que le champ magnétique induit la création de paires électron-positon dans le cœur", "Parce que le réseau cristallin subit une expansion piézoélectrique spontanée"]],

  ["Before BCS theory, which British physicist introduced a non-local generalization of London's equation involving an intrinsic coherence length?",
    ["Brian Pippard", "Nevill Mott", "Paul Dirac", "Rudolf Peierls"],
    "Avant la théorie BCS, quel physicien britannique a introduit une généralisation non locale de l'équation de London avec une longueur de cohérence ?",
    ["Brian Pippard", "Nevill Mott", "Paul Dirac", "Rudolf Peierls"]],

  // --- Type I vs Type II superconductors & vortex physics (Q31 - Q45) ---
  ["How many critical magnetic fields characterize a Type II superconductor?",
    ["Two critical fields, designated lower Hc1 and upper Hc2", "Only one critical field at which superconductivity vanishes abruptly", "Three critical fields, one for each spatial dimension of the crystal", "Four critical fields corresponding to the four fundamental forces"],
    "Combien de champs magnétiques critiques caractérisent un supraconducteur de type II ?",
    ["Deux champs critiques, désignés par Hc1 inférieur et Hc2 supérieur", "Un seul champ critique où la supraconductivité disparaît d'un coup", "Trois champs critiques, un pour chaque dimension spatiale du cristal", "Quatre champs critiques correspondant aux quatre interactions fondamentales"]],

  ["What spatial structure does a Type I superconductor adopt when an applied field places it in the intermediate state?",
    ["Alternating macroscopic laminar domains of normal and superconducting phases", "A microscopic hexagonal lattice of quantized single-flux vortices", "A uniform fluid of neutral electron-hole plasma droplets", "A completely disordered glassy state with zero diamagnetic screening"],
    "Quelle structure spatiale un supraconducteur de type I adopte-t-il lorsqu'un champ appliqué le place dans l'état intermédiaire ?",
    ["Des domaines laminaires macroscopiques alternés de phases normale et supraconductrice", "Un réseau hexagonal microscopique de vortex de flux unitaire quantifié", "Un fluide uniforme de gouttelettes de plasma électron-trou neutre", "Un état vitreux totalement désordonné sans écran diamagnétique"]],

  ["What is another common name for the mixed or vortex state between Hc1 and Hc2 in a Type II superconductor?",
    ["The Shubnikov phase", "The Meissner plateau", "The Cooper regime", "The Josephson domain"],
    "Quel autre nom donne-t-on à l'état mixte de vortex entre Hc1 et Hc2 dans un supraconducteur de type II ?",
    ["La phase de Choubnikov", "Le plateau de Meissner", "Le régime de Cooper", "Le domaine de Josephson"]],

  ["Which Soviet physicist discovered the Type II superconducting behavior in alloys before being executed during the Great Purge?",
    ["Lev Shubnikov", "Lev Landau", "Igor Tamm", "Nikolay Bogoliubov"],
    "Quel physicien soviétique a découvert le comportement des supraconducteurs de type II dans les alliages avant d'être exécuté lors des Grandes Purges ?",
    ["Lev Choubnikov", "Lev Landau", "Igor Tamm", "Nikolaï Bogolioubov"]],

  ["Which theoretical physicist predicted in 1957 that magnetic flux penetrates Type II superconductors in a regular lattice of vortices?",
    ["Alexei Abrikosov", "Vitaly Ginzburg", "Lev Landau", "Nikolay Bogoliubov"],
    "Quel physicien théoricien a prédit en 1957 que le flux magnétique pénètre les supraconducteurs de type II sous forme d'un réseau régulier de vortex ?",
    ["Alexeï Abrikossov", "Vitali Ginzburg", "Lev Landau", "Nikolaï Bogolioubov"]],

  ["What geometric arrangement do Abrikosov flux vortices most commonly form in an isotropic Type II superconductor?",
    ["A triangular or hexagonal lattice", "A simple square grid", "A face-centered cubic array", "A completely random aperiodic spiral"],
    "Quel arrangement géométrique les vortex d'Abrikossov forment-ils le plus couramment dans un supraconducteur de type II isotrope ?",
    ["Un réseau triangulaire ou hexagonal", "Une grille carrée simple", "Un réseau cubique à faces centrées", "Une spirale apériodique complètement aléatoire"]],

  ["What is the formula and approximate value of the magnetic flux quantum Phi_0 trapped in an Abrikosov vortex?",
    ["Planck's constant divided by twice the electron charge, about two point zero seven times ten to the power of minus fifteen webers", "Planck's constant divided by the electron charge, about four point one four times ten to the power of minus fifteen webers", "Dirac's constant multiplied by the electron charge, about one point six times ten to the power of minus nineteen webers", "The speed of light divided by the fine-structure constant, about three times ten to the power of eight webers"],
    "Quelle est la formule et la valeur approximative du quantum de flux magnétique Phi_0 piégé dans un vortex d'Abrikossov ?",
    ["La constante de Planck divisée par deux fois la charge de l'électron, soit environ deux virgule zéro sept fois dix puissance moins quinze weber", "La constante de Planck divisée par la charge élémentaire, soit environ quatre virgule quatorze fois dix puissance moins quinze weber", "La constante de Dirac multipliée par la charge de l'électron, soit environ un virgule six fois dix puissance moins dix-neuf weber", "La vitesse de la lumière divisée par la constante de structure fine, soit environ trois fois dix puissance huit webers"]],

  ["Why does the denominator of the magnetic flux quantum formula contain a factor of two?",
    ["Because superconducting charge carriers are Cooper pairs consisting of two bound electrons", "Because each vortex possesses both an inward and an outward radial circulation line", "Because the magnetic field reflects symmetrically off both front and back sample boundaries", "Because the quantum order parameter undergoes a four-pi spinor transformation around the core"],
    "Pourquoi le dénominateur de la formule du quantum de flux magnétique comporte-t-il un facteur deux ?",
    ["Parce que les porteurs de charge supraconducteurs sont des paires de Cooper formées de deux électrons", "Parce que chaque vortex possède une ligne de circulation radiale entrante et sortante", "Parce que le champ magnétique se réfléchit symétriquement sur les deux faces de l'échantillon", "Parce que le paramètre d'ordre quantique subit une transformation spinorielle de quatre pi autour du cœur"]],

  ["What is the physical state of matter inside the cylindrical core of an Abrikosov vortex?",
    ["Normal non-superconducting state with a core radius roughly equal to the coherence length", "A perfect physical vacuum completely devoid of atoms or conduction electrons", "A ferromagnetically ordered crystalline cluster with permanent magnetic remanence", "A relativistic quark-gluon plasma created by extreme localized electromagnetic tension and stress"],
    "Quel est l'état physique de la matière au centre du cœur cylindrique d'un vortex d'Abrikossov ?",
    ["L'état normal non supraconducteur avec un rayon de cœur de l'ordre de la longueur de cohérence", "Le vide physique parfait totalement dépourvu d'atomes ou d'électrons de conduction", "Un agrégat cristallin ferromagnétique doté d'une aimantation rémanente permanente", "Un plasma de quarks et de gluons relativiste créé par les tensions électromagnétiques locales extrêmes"]],

  ["What is flux pinning in Type II superconductors, and why is it technologically essential?",
    ["Vortices are anchored by metallurgical defects or impurities, preventing dissipation under transport currents", "Vortices are permanently fused together by laser beams to eliminate thermal expansion of the wire", "Magnetic flux lines are chemically absorbed by polymer coatings to prevent oxidation of the metal", "Flux tubes are forced to oscillate synchronously with external high-frequency radio waves to generate electricity"],
    "Qu'est-ce que le piégeage du flux dans les supraconducteurs de type II, et pourquoi est-il technologiquement essentiel ?",
    ["Les vortex sont ancrés par des défauts métallurgiques, empêchant la dissipation sous courant de transport", "Les vortex sont fusionnés en continu par des faisceaux laser pour supprimer la dilatation du fil", "Les lignes de flux sont absorbées chimiquement par un polymère pour empêcher l'oxydation du métal", "Les tubes de flux sont forcés d'osciller en phase avec des ondes radiofréquences externes pour produire du courant"]],

  ["What force acts on Abrikosov vortices when an electrical transport current flows through a Type II superconductor in a magnetic field?",
    ["The Lorentz force, which pushes vortices perpendicular to both the current and the magnetic field", "The Coriolis force, which rotates vortices clockwise along the direction of thermal gradients", "The Casimir force, which pulls vortices towards external metallic grounding plates", "The centrifugal force, which expels vortices outward along the longitudinal axis of the conductor"],
    "Quelle force s'exerce sur les vortex d'Abrikossov lorsqu'un courant de transport traverse un supraconducteur de type II sous champ magnétique ?",
    ["La force de Lorentz, qui pousse les vortex perpendiculairement au courant et au champ magnétique", "La force de Coriolis, qui fait tourner les vortex dans le sens des gradients thermiques", "La force de Casimir, qui attire les vortex vers les plaques de masse métalliques externes", "La force centrifuge, qui expulse les vortex vers l'extérieur le long de l'axe longitudinal du conducteur"]],

  ["What happens if flux pinning is too weak and vortices are allowed to move freely under the Lorentz force?",
    ["Vortex motion dissipates energy and creates non-zero electrical resistance", "Superconducting pairs instantly split into high-energy gamma-ray photons", "The material undergoes an irreversible structural phase change into an insulator", "The critical temperature increases exponentially due to friction-induced phonon heating"],
    "Qu'arrive-t-il si le piégeage du flux est trop faible et que les vortex se déplacent librement sous la force de Lorentz ?",
    ["Le mouvement des vortex dissipe de l'énergie et fait réapparaître une résistance électrique non nulle", "Les paires supraconductrices se scindent instantanément en photons gamma de haute énergie", "Le matériau subit une transition de phase structurale cristallographique irréversible vers un isolant", "La température critique augmente exponentiellement par échauffement phononique frictionnel"]],

  ["Which American physicist formulated the critical state model (1962) describing the spatial distribution of trapped magnetic flux in hard superconductors?",
    ["Charles Bean", "John Bardeen", "Philip Anderson", "Ivar Giaever"],
    "Quel physicien américain a formulé le modèle de l'état critique (1962) décrivant la distribution spatiale du flux piégé dans les supraconducteurs durs ?",
    ["Charles Bean", "John Bardeen", "Philip Anderson", "Ivar Giaever"]],

  ["What is the most widely deployed ductile Type II superconducting alloy in commercial MRI magnets?",
    ["Niobium-titanium", "Copper-nickel alloy", "Lead-tin", "Gold-palladium"],
    "Quel alliage supraconducteur ductile de type II est le plus couramment employé dans les aimants d'IRM commerciaux ?",
    ["Le niobium-titane", "L'alliage cuivre-nickel", "Le plomb-étain", "L'or-palladium"]],

  ["Which brittle intermetallic compound with A15 crystal structure is used for higher-field superconducting magnet coils above ten teslas?",
    ["Niobium-tin", "Iron-cobalt", "Silver-aluminum", "Bismuth-antimony"],
    "Quel composé intermétallique fragile à structure cristalline A15 est employé pour les bobines à champ supérieur à dix teslas ?",
    ["Le niobium-étain", "Le fer-cobalt", "L'argent-aluminium", "Le bismuth-antimoine"]],

  // --- Microscopic BCS theory & electron pairing (Q46 - Q60) ---
  ["Who are the three American physicists who formulated the microscopic theory of superconductivity in 1957?",
    ["John Bardeen, Leon Cooper, and John Robert Schrieffer", "Albert Einstein, Max Planck, and Niels Bohr", "Richard Feynman, Julian Schwinger, and Sin-Itiro Tomonaga", "Lev Landau, Vitaly Ginzburg, and Alexei Abrikosov"],
    "Quels sont les trois physiciens américains qui ont formulé la théorie microscopique de la supraconductivité en 1957 ?",
    ["John Bardeen, Leon Cooper et John Robert Schrieffer", "Albert Einstein, Max Planck et Niels Bohr", "Richard Feynman, Julian Schwinger et Sin-Itiro Tomonaga", "Lev Landau, Vitali Ginzburg et Alexeï Abrikossov"]],

  ["In 1956, Leon Cooper demonstrated that the Fermi sea of electrons becomes unstable against pair formation in the presence of what?",
    ["Any net attractive interaction between electrons, however weak", "A massive gravitational field generated by dense atomic nuclei", "An external magnetic field exceeding ten teslas", "An intense beam of coherent monochromatic laser photons"],
    "En 1956, Leon Cooper a démontré que la mer de Fermi des électrons devient instable et forme des paires dès qu'il existe quoi ?",
    ["Une interaction attractive nette entre électrons, aussi faible soit-elle", "Un champ gravitationnel macroscopique massif engendré par des noyaux atomiques denses", "Un champ magnétique externe dépassant les dix teslas", "Un faisceau intense de photons laser monochromatiques et cohérents"]],

  ["What lattice excitation mediates the attractive interaction between conduction electrons in conventional BCS superconductors?",
    ["Acoustic phonons", "Optical polaritons", "Magnetic magnons", "Virtual gravitons"],
    "Quelle excitation du réseau cristallin sert d'intermédiaire pour créer l'attraction entre électrons dans les supraconducteurs BCS conventionnels ?",
    ["Les phonons acoustiques", "Les polaritons optiques", "Les magnons magnétiques", "Les gravitons virtuels"]],

  ["How does a moving electron produce an attractive potential for a trailing electron in the crystal lattice?",
    ["It attracts surrounding positive ions, creating a localized positive polarization track that pulls the second electron", "It emits real high-energy photons that excite resonant nuclear magnetic dipole transitions in atomic nuclei", "It decreases the local mass density of the material through relativistic space-time contraction", "It neutralizes all valence electron clouds along its trajectory via Pauli exclusion interactions"],
    "Comment un électron en mouvement engendre-t-il un potentiel attractif pour un second électron dans le réseau cristallin ?",
    ["Il attire les ions positifs environnants, créant un sillage positif localisé qui attire le second électron", "Il émet des photons réels excitant les transitions dipolaires magnétiques des noyaux voisins", "Il diminue la masse volumique locale du matériau par contraction relativiste de l'espace-temps", "Il neutralise les nuages électroniques de valence sur sa trajectoire via le principe de Pauli"]],

  ["In conventional s-wave BCS superconductors, what are the spin and total momentum of a Cooper pair in the ground state?",
    ["A spin singlet state of total spin zero with antiparallel spins, and zero net center-of-mass momentum", "A spin triplet state of total spin one with parallel spins, and momentum equal to the Fermi wavevector", "A spin singlet state of total spin zero with parallel spins, and momentum equal to Planck's constant", "A spin quintet state of total spin two with orthogonal spins, and relativistic orbital momentum"],
    "Dans les supraconducteurs BCS conventionnels à onde s, quels sont le spin et la quantité de mouvement totale d'une paire de Cooper à l'état fondamental ?",
    ["Un état singulet de spin nul avec spins antiparallèles, et une quantité de mouvement nette nulle", "Un état triplet de spin un avec spins parallèles, et une impulsion égale au vecteur de Fermi", "Un état singulet de spin nul avec spins parallèles, et une quantité de mouvement égale à la constante de Planck", "Un état quintuplet de spin deux avec spins orthogonaux, et une impulsion orbitale relativiste"]],

  ["Why can Cooper pairs undergo condensation into a single macroscopic quantum state, whereas single electrons cannot?",
    ["Cooper pairs possess integer spin and thus behave effectively as composite bosons obeying Bose-Einstein statistics", "Cooper pairs possess zero electric charge and are immune to Coulomb electrostatic repulsion", "Cooper pairs lose their inertial mass and travel at the speed of light in vacuum", "Cooper pairs expand continuously until they encompass the entire physical volume of the universe"],
    "Pourquoi les paires de Cooper peuvent-elles se condenser dans un état quantique macroscopique unique, contrairement aux électrons isolés ?",
    ["Les paires de Cooper ont un spin entier et se comportent comme des bosons composites régis par Bose-Einstein", "Les paires de Cooper possèdent une charge électrique nulle et échappent à la répulsion coulombienne", "Les paires de Cooper perdent leur masse inerte et se propagent à la vitesse de la lumière dans le vide", "Les paires de Cooper s'étendent indéfiniment jusqu'à occuper le volume physique entier de l'univers"]],

  ["How does the spatial extent (coherence length) of a Cooper pair in a conventional superconductor compare to interatomic spacing?",
    ["It extends across hundreds or thousands of crystal lattice spacings", "It is strictly confined within the radius of a single isolated atom", "It is roughly equal to the diameter of a single atomic nucleus", "It exactly equals one fundamental Planck length"],
    "Comment l'étendue spatiale (longueur de cohérence) d'une paire de Cooper dans un supraconducteur classique se compare-t-elle à la distance interatomique ?",
    ["Elle s'étend sur des centaines ou des milliers de mailles du réseau cristallin", "Elle est strictement confinée au rayon de Bohr d'un seul atome d'hydrogène isolé", "Elle est approximativement égale au diamètre d'un noyau atomique", "Elle est exactement égale à la longueur fondamentale de Planck"]],

  ["What consequence arises from the fact that millions of Cooper pairs overlap within the volume occupied by a single pair?",
    ["The pairs form a highly correlated, rigid macroscopic quantum condensate", "Individual pairs collide continuously and generate thermal electrical resistance", "The material becomes transparent to visible laser light across all angles", "The mass density of the sample drops abruptly by a factor of two"],
    "Quelle conséquence découle du fait que des millions de paires de Cooper se chevauchent dans le volume occupé par une seule paire ?",
    ["Les paires forment un condensat quantique macroscopique rigide et fortement corrélé", "Les paires individuelles entrent en collision permanente et génèrent une résistance thermique", "Le matériau devient transparent à la lumière laser visible sous tous les angles d'incidence", "La masse volumique de l'échantillon chute brutalement d'un facteur deux"]],

  ["What feature appears in the electronic density of states around the Fermi level in the superconducting state?",
    ["A forbidden energy gap Delta that prevents low-energy scattering of Cooper pairs", "An infinite density peak that absorbs all incident electromagnetic radiation", "A band inversion where conduction and valence bands exchange spatial parity", "A continuous flat distribution extending across all positive energy values"],
    "Quelle caractéristique apparaît dans la densité d'états électroniques autour du niveau de Fermi dans l'état supraconducteur ?",
    ["Une bande d'énergie interdite Delta qui empêche la diffusion à basse énergie des paires de Cooper", "Un pic de densité infini qui absorbe la totalité des rayonnements électromagnétiques incidents", "Une inversion de bande où les bandes de conduction et de valence échangent leur parité", "Une distribution plate et continue s'étendant sur l'ensemble des énergies positives"]],

  ["According to weak-coupling BCS theory, what is the universal ratio between twice the zero-temperature energy gap and k_B*Tc?",
    ["Approximately three point five three", "Exactly two point zero zero", "Approximately six point twenty-eight three", "Approximately zero point five seven"],
    "Selon la théorie BCS en couplage faible, quel est le rapport universel entre le double du gap d'énergie à température nulle et k_B*Tc ?",
    ["Environ trois virgule cinquante-trois", "Exactement deux virgule zéro zéro", "Environ six virgule vingt-huit trente-deux", "Environ zéro virgule cinquante-sept"]],

  ["What experimental observation in 1950 provided decisive proof that lattice vibrations mediate superconductivity?",
    ["The critical temperature varies inversely with the square root of the isotopic mass of the lattice ions", "The critical temperature increases linearly with the atomic number of the element", "The electrical resistance drops to zero only in isotopes with an even number of neutrons", "The magnetic field expulsion is completely absent in pure single-isotope specimens"],
    "Quelle observation expérimentale en 1950 a apporté la preuve décisive que les vibrations du réseau médient la supraconductivité ?",
    ["La température critique varie en proportion inverse de la racine carrée de la masse isotopique des ions", "La température critique augmente proportionnellement au numéro atomique de l'élément", "La résistance électrique ne tombe à zéro que pour les isotopes possédant un nombre pair de neutrons", "L'expulsion du champ magnétique est totalement absente dans les échantillons d'un seul isotope pur"]],

  ["What characteristic feature does the electronic specific heat exhibit at the critical temperature in zero magnetic field?",
    ["A sharp discontinuous jump followed by an exponential decay at lower temperatures", "A smooth and continuous logarithmic decrease to absolute zero without any anomaly", "An infinite divergence identical to a first-order boiling transition", "A complete drop to negative specific heat values over a narrow temperature interval"],
    "Quelle anomalie la chaleur spécifique électronique présente-t-elle à la température critique sous champ magnétique nul ?",
    ["Un saut discontinu net suivi d'une décroissance exponentielle à plus basse température", "Une diminution logarithmique douce et régulière jusqu'au zéro absolu sans anomalie", "Une divergence infinie identique à celle d'une transition d'ébullition du premier ordre", "Une chute complète vers des valeurs de capacité négatives sur un court intervalle thermique"]],

  ["Why does the electronic heat capacity of a superconductor decrease exponentially as temperature approaches absolute zero?",
    ["Thermal excitation requires breaking Cooper pairs by overcoming the finite superconducting energy gap", "The conduction electrons are completely absorbed by atomic nuclei at sub-kelvin temperatures", "The speed of sound in the crystal lattice approaches the speed of light in vacuum", "Thermal energy is entirely converted into permanent electrostatic surface charge"],
    "Pourquoi la capacité thermique électronique d'un supraconducteur décroît-elle exponentiellement vers le zéro absolu ?",
    ["L'excitation thermique exige de dissocier des paires de Cooper en franchissant le gap d'énergie fini", "Les électrons de conduction sont totalement absorbés par les noyaux atomiques à basse température", "La vitesse du son dans le réseau cristallin s'approche de celle de la lumière dans le vide", "L'énergie thermique est intégralement convertie en charges électrostatiques de surface"]],

  ["What historic distinction does John Bardeen hold regarding the Nobel Prize in Physics?",
    ["He is the only person to have been awarded the Nobel Prize in Physics twice", "He was the youngest physicist ever to receive the award at the age of twenty-one", "He declined the financial prize and donated it to the United Nations", "He received the award posthumously after predicting high-temperature cuprates"],
    "Quelle distinction historique John Bardeen détient-il concernant le prix Nobel de physique ?",
    ["Il est la seule personne à avoir reçu le prix Nobel de physique à deux reprises", "Il fut le plus jeune lauréat de physique de l'histoire à l'âge de vingt et un ans", "Il a refusé la dotation financière pour en faire don aux Nations unies", "Il a reçu le prix à titre posthume après avoir prédit les cuprates à haute température"]],

  ["Which physicist experimentally confirmed the superconducting energy gap in 1960 using electron tunneling through thin insulator barriers?",
    ["Ivar Giaever", "Charles Townes", "Felix Bloch", "Willis Lamb"],
    "Quel physicien a confirmé expérimentalement le gap supraconducteur en 1960 par effet tunnel à travers une barrière isolante mince ?",
    ["Ivar Giaever", "Charles Townes", "Felix Bloch", "Willis Lamb"]],

  // --- Josephson effects, quantum interference & SQUIDs (Q61 - Q75) ---
  ["In 1962, which phenomenon was theoretically predicted by Brian Josephson for two superconductors separated by a thin barrier?",
    ["Cooper pairs can tunnel through a thin insulating barrier without any voltage drop", "Electrons in superconductors can achieve superluminal velocities under magnetic pulses", "Magnetic monopoles are spontaneously synthesized inside superconducting lead spheres", "High-frequency sound waves can turn superconductors into transparent optical insulators"],
    "En 1962, quel phénomène Brian Josephson a-t-il prédit pour deux supraconducteurs séparés par une fine barrière ?",
    ["Des paires de Cooper peuvent franchir une fine barrière isolante sans chute de tension", "Les électrons supraconducteurs peuvent dépasser la vitesse de la lumière sous l'action d'impulsions", "Des monopôles magnétiques apparaissent spontanément dans des sphères de plomb supraconductrices", "Des ondes sonores de haute fréquence transforment les supraconducteurs en isolants optiques"]],

  ["In the DC Josephson effect, how is the supercurrent related to the macroscopic quantum phase difference across the junction?",
    ["It is equal to the critical current multiplied by the sine of the phase difference", "It is equal to the critical current multiplied by the square of the applied junction voltage", "It is inversely proportional to the cosine of the phase difference", "It increases exponentially with the physical thickness of the barrier"],
    "Dans l'effet Josephson continu, comment le supercourant est-il relié à la différence de phase quantique à travers la jonction ?",
    ["Il est égal au courant critique multiplié par le sinus de la différence de phase", "Il est égal au courant critique multiplié par le carré de la tension appliquée à la jonction", "Il est inversement proportionnel au cosinus de la différence de phase", "Il augmente de façon exponentielle avec l'épaisseur physique de la barrière"]],

  ["What occurs when a constant DC voltage V is maintained across a Josephson junction?",
    ["An alternating supercurrent oscillates at a frequency proportional to the applied voltage", "The junction permanently burns out due to runaway dielectric breakdown", "A steady direct supercurrent flows continuously without any high-frequency alternating components", "The magnetic field inside the barrier reverses direction every second"],
    "Que se passe-t-il lorsqu'une tension continue constante V est maintenue aux bornes d'une jonction Josephson ?",
    ["Un supercourant alternatif oscille à une fréquence proportionnelle à la tension appliquée", "La jonction claque définitivement sous l'effet d'une décharge diélectrique incontrôlée", "Un supercourant continu parfaitement stable circule sans la moindre composante alternative oscillante", "Le champ magnétique dans la barrière inverse son orientation chaque seconde"]],

  ["What is the fundamental relation connecting the AC Josephson oscillation frequency f to the applied DC voltage V?",
    ["Frequency equals twice the electron charge multiplied by the voltage divided by Planck's constant", "Frequency equals the electron charge multiplied by the voltage divided by twice Planck's constant", "Frequency equals the voltage squared divided by the speed of light in vacuum", "Frequency equals Planck's constant divided by the electron charge and the voltage"],
    "Quelle est la relation fondamentale reliant la fréquence d'oscillation Josephson f à la tension continue appliquée V ?",
    ["La fréquence est égale à deux fois la charge de l'électron multipliée par la tension divisée par la constante de Planck", "La fréquence est égale à la charge de l'électron multipliée par la tension divisée par deux fois la constante de Planck", "La fréquence est égale au carré de la tension divisé par la vitesse de la lumière dans le vide", "La fréquence est égale à la constante de Planck divisée par le produit de la charge de l'électron par la tension"]],

  ["Why are arrays of Josephson junctions used by international standards laboratories as the primary standard of electrical voltage?",
    ["The voltage-to-frequency conversion factor depends solely on fundamental physical constants", "Josephson junctions are made of indestructible radioactive alloys that never degrade over time", "The junctions generate millions of volts from minuscule ambient temperature fluctuations", "Their output voltage is completely unaffected by nearby electromagnetic interference"],
    "Pourquoi des réseaux de jonctions Josephson sont-ils utilisés par les laboratoires de métrologie comme étalon primaire de tension ?",
    ["Le facteur de conversion tension-fréquence dépend uniquement de constantes physiques fondamentales", "Les jonctions Josephson sont composées d'alliages radioactifs supraconducteurs qui ne s'usent jamais", "Les jonctions génèrent des millions de volts à partir de minuscules fluctuations thermiques", "Leur tension de sortie est totalement insensible aux rayonnements électromagnétiques ambiants"]],

  ["What are the constant-voltage steps observed on the current-voltage curve of a Josephson junction exposed to microwaves called?",
    ["Shapiro steps", "Hall plateaus", "Stark transitions", "Zeeman levels"],
    "Comment nomme-t-on les paliers de tension observés sur la caractéristique d'une jonction Josephson irradiée par des micro-ondes ?",
    ["Les marches de Shapiro", "Les plateaux de Hall", "Les transitions de Stark", "Les niveaux de Zeeman"]],

  ["What does the acronym SQUID stand for in low-temperature physics?",
    ["Superconducting Quantum Interference Device", "Sub-kelvin Quantitative Induction Detector", "Synchronous Quantum Ionization Diode", "Superconducting Quasi-particle Integration Domain"],
    "Que signifie le sigle SQUID en physique des basses températures ?",
    ["Superconducting Quantum Interference Device", "Système Quantique d'Ionisation Dérivée", "Sonde Quantitative d'Induction Différentielle", "Sélecteur Quantique d'Interférence Dynamique"]],

  ["How many Josephson junctions are incorporated into the superconducting loop of a standard DC SQUID?",
    ["Two junctions connected in parallel", "Only one junction inserted into a single loop", "Three junctions arranged in a delta network", "Four junctions configured as a bridge circuit"],
    "Combien de jonctions Josephson sont intégrées dans la boucle supraconductrice d'un SQUID continu standard ?",
    ["Deux jonctions connectées en parallèle", "Une seule jonction insérée dans une boucle unique", "Trois jonctions disposées en réseau delta", "Quatre jonctions configurées en pont de mesure"]],

  ["What physical effect gives a SQUID its extraordinary sensitivity to minute magnetic fields down to femtoteslas?",
    ["Quantum interference between the macroscopic wave functions traversing the two arms of the loop", "Thermoelectric amplification of phonon wave packets along crystalline boundaries", "Resonant nuclear fusion induced by localized magnetic flux compression", "Spontaneous electron pair splitting caused by cosmic ray ionization"],
    "Quel effet physique confère au SQUID sa sensibilité extrême à des champs magnétiques aussi infimes que quelques femtoteslas ?",
    ["L'interférence quantique entre les fonctions d'onde macroscopiques traversant les deux bras de la boucle", "L'amplification thermoélectrique de paquets d'ondes de phonons aux joints de grains", "Une réaction de fusion nucléaire résonante induite par compression de flux localisée", "La scission spontanée de paires d'électrons causée par les rayons cosmiques"]],

  ["Which medical brain imaging technique uses arrays of SQUIDs to detect faint magnetic fields produced by neural currents?",
    ["Magnetoencephalography", "Positron emission tomography", "Computed axial tomography", "Single-photon emission computed tomography"],
    "Quelle technique d'imagerie cérébrale emploie des réseaux de SQUID pour capter les champs magnétiques émis par les neurones ?",
    ["La magnétoencéphalographie", "La tomographie par émission de positons", "La tomodensitométrie axiale", "La tomographie d'émission monophotonique"]],

  ["What quantum phenomenon allows the phase difference across a current-biased Josephson junction to escape its potential well?",
    ["Macroscopic quantum tunneling", "Classical thermal hopping", "Stochastic parametric resonance", "Quantum Hall edge conduction"],
    "Quel phénomène quantique permet à la différence de phase d'une jonction Josephson d'échapper à son puits de potentiel ?",
    ["L'effet tunnel quantique macroscopique", "Le saut thermique classique", "La résonance paramétrique stochastique", "La conduction de bord de l'effet Hall quantique"]],

  ["What event occurs in a thin superconducting nanowire when thermal or quantum fluctuations cause the order parameter to momentarily vanish?",
    ["A phase slip, which generates a voltage pulse and dissipates energy", "A persistent vortex trap, which permanently locks the electric current at zero", "An explosive lattice expansion, which shatters the nanowire into fragments", "An electronic band inversion, which turns the wire into a topological metal"],
    "Quel événement survient dans un nanofil supraconducteur lorsque des fluctuations annulent brièvement le paramètre d'ordre en un point ?",
    ["Un glissement de phase, qui produit une impulsion de tension et dissipe de l'énergie", "Un piège à vortex persistant, qui bloque définitivement le courant électrique à zéro", "Une expansion cristalline explosive, qui brise mécaniquement le nanofil en morceaux", "Une inversion de bande électronique, qui transforme le fil en métal topologique"]],

  ["In circuit quantum electrodynamics, what electrical component does a Josephson junction behave as for small phase oscillations?",
    ["A non-linear, dissipationless inductor", "An ideal linear resistor obeying Ohm's law", "A pure capacitor with infinite breakdown voltage", "An open circuit blocking all alternating and direct currents"],
    "En électrodynamique quantique des circuits, à quel composant électrique une jonction Josephson équivaut-elle pour de petites oscillations ?",
    ["Une inductance non linéaire et sans dissipation", "Une résistance linéaire idéale obéissant à la loi d'Ohm", "Un condensateur pur à tension de claquage infinie", "Un circuit ouvert bloquant tous les courants continus et alternatifs"]],

  ["How is an RF SQUID typically interrogated in sensitive magnetic measurement instruments?",
    ["Via inductive coupling to an external resonant radiofrequency tank circuit", "By measuring optical fluorescence from laser-trapped alkali atoms", "By monitoring the nuclear decay rate of radioactive cobalt isotopes", "Through continuous mechanical resonance measurements using a quartz crystal microbalance"],
    "Comment un SQUID radiofréquence est-il généralement lu dans les instruments de mesure magnétique de haute précision ?",
    ["Par couplage inductif avec un circuit résonant radiofréquence externe", "En mesurant la fluorescence optique d'atomes alcalins piégés par laser", "En surveillant le taux de désintégration de radio-isotopes de cobalt", "Par des mesures de résonance mécanique à l'aide d'une microbalance à quartz"]],

  ["What key component provides the non-linear, non-dissipative inductance required by modern transmon qubits in quantum computing?",
    ["A Josephson junction shunted by a large capacitor", "A quartz crystal resonator oscillating in shear mode", "A semiconductor quantum dot embedded in gallium arsenide", "A carbon nanotube field-effect transistor operating at room temperature"],
    "Quel composant clé apporte l'inductance non linéaire et non dissipative nécessaire aux qubits transmon pour le calcul quantique ?",
    ["Une jonction Josephson shuntée par un condensateur de grande capacité", "Un résonateur à quartz oscillant en mode de cisaillement mécanique", "Une boîte quantique semiconductrice enfouie dans de l'arséniure de gallium", "Un transistor à nanotubes de carbone fonctionnant à température ambiante"]],

  // --- High-temperature superconductors & novel superconductors (Q76 - Q85) ---
  ["In which year did J. Georg Bednorz and K. Alex Müller discover superconductivity in a ceramic copper oxide, launching the high-Tc era?",
    ["In 1986", "In 1975", "In 1993", "In 2001"],
    "En quelle année J. Georg Bednorz et K. Alex Müller ont-ils découvert la supraconductivité dans un oxyde de cuivre céramique ?",
    ["En 1986", "En 1975", "En 1993", "En 2001"]],

  ["What was the chemical family of the ceramic oxide in which Bednorz and Müller observed superconductivity around 35 K?",
    ["Lanthanum barium copper oxide", "Titanium aluminum carbide", "Silicon germanium phosphide", "Lead zirconate titanate ceramic"],
    "Quelle était la famille chimique de l'oxyde céramique dans lequel Bednorz et Müller ont découvert la supraconductivité vers 35 K ?",
    ["L'oxyde de lanthane, de baryum et de cuivre", "Le carbure de titane et d'aluminium", "Le phosphure de silicium et de germanium", "Le titano-zirconate de plomb et d'aluminium"],],

  ["Why was the discovery of YBCO with a critical temperature of 93 K considered a revolutionary practical milestone?",
    ["It enabled superconductivity above the boiling point of inexpensive liquid nitrogen", "It allowed superconductors to operate without thermal insulation in desert climates", "It proved that superconductivity requires zero chemical bonding between lattice atoms", "It eliminated the need for electrical wires in power distribution grids"],
    "Pourquoi la découverte de l'YBCO avec une température critique de 93 K fut-elle considérée comme une étape révolutionnaire ?",
    ["Elle a permis la supraconductivité au-dessus du point d'ébullition de l'azote liquide peu coûteux", "Elle a rendu possible le fonctionnement sans isolant thermique sous les climats désertiques les plus arides", "Elle a prouvé que la supraconductivité ne nécessite aucune liaison chimique entre atomes", "Elle a supprimé le besoin de conducteurs métalliques dans les réseaux électriques"]],

  ["What is the boiling point of liquid nitrogen at standard atmospheric pressure?",
    ["About seventy-seven kelvins", "About four point two kelvins", "About twenty kelvins", "About one hundred and ninety-five kelvins"],
    "Quel est le point d'ébullition de l'azote liquide à la pression atmosphérique normale ?",
    ["Environ soixante-dix-sept kelvins", "Environ quatre virgule deux kelvins", "Environ vingt kelvins", "Environ cent quatre-vingt-quinze kelvins"]],

  ["Which crystalline building blocks are universally responsible for high-temperature superconductivity in cuprate materials?",
    ["Copper-oxygen planes", "Carbon-silicon chains", "Titanium-nitrogen octahedra", "Lead-iodide perovskite cages"],
    "Quels éléments cristallins structuraux sont universellement responsables de la supraconductivité à haute température dans les cuprates ?",
    ["Les plans cuivre-oxygène", "Les chaînes carbone-silicium", "Les octaèdres titane-azote", "Les cages de pérovskite plomb-iode"]],

  ["What orbital pairing symmetry predominates in high-temperature cuprate superconductors, contrasting with isotropic BCS s-wave pairing?",
    ["D-wave symmetry with nodes where the energy gap vanishes", "S-wave symmetry with a completely isotropic energy gap", "P-wave symmetry with odd parity and spin-triplet alignment", "F-wave symmetry with eight identical lobes and no zero nodes"],
    "Quelle symétrie d'appariement prédomine dans les supraconducteurs cuprates à haute température, contrairement à l'onde s de BCS ?",
    ["La symétrie d'onde d avec des nœuds où le gap d'énergie s'annule", "La symétrie d'onde s avec un gap d'énergie totalement isotrope", "La symétrie d'onde p avec une parité impaire et un alignement de spin triplet", "La symétrie d'onde f avec huit lobes identiques et aucun nœud d'énergie nulle"]],

  ["What electronic and magnetic state does an undoped parent cuprate (such as La2CuO4) exhibit at low temperatures before chemical doping?",
    ["An antiferromagnetic Mott insulator", "A ferromagnetic metallic conductor", "A non-magnetic semiconductor with zero bandgap", "A topological Dirac semimetal"],
    "Quel état électronique et magnétique un composé parent non dopé comme La2CuO4 présente-t-il avant tout dopage chimique ?",
    ["Un isolant de Mott antiferromagnétique", "Un conducteur métallique ferromagnétique", "Un semiconducteur non magnétique à bande interdite nulle", "Un semi-métal de Dirac topologique"]],

  ["Which high-temperature cuprate family, often designated as Bi-2212 and Bi-2223, is widely manufactured into commercial tapes?",
    ["Bismuth strontium calcium copper oxide", "Barium sodium chromium copper oxide", "Boron samarium carbon cobalt oxide", "Beryllium scandium cesium copper oxide"],
    "Quelle famille de cuprates à haute température, notée Bi-2212 et Bi-2223, est transformée en rubans industriels de première génération ?",
    ["L'oxyde de bismuth, de strontium, de calcium et de cuivre", "L'oxyde de baryum, de sodium, de chrome et de cuivre", "L'oxyde de bore, de samarium, de carbone et de cobalt", "L'oxyde de béryllium, de scandium, de césium et de cuivre"]],

  ["In 2008, Hideo Hosono and collaborators discovered high-temperature superconductivity in iron-based pnictides, starting with which compound?",
    ["LaOFeAs doped with fluorine", "Fe3O4 doped with aluminum", "GaAs doped with iron", "FePt doped with nitrogen"],
    "En 2008, Hideo Hosono et son équipe ont découvert la supraconductivité dans des pnictures de fer en débutant avec quel composé ?",
    ["Le composé LaOFeAs dopé au fluor", "Fe3O4 dopé à l'aluminium", "GaAs dopé au fer", "FePt dopé à l'azote"]],

  ["In 2015, Mikhail Eremets and colleagues observed conventional superconductivity above 200 K in which hydride under 150 GPa of pressure?",
    ["Hydrogen sulfide", "Amorphous water ice", "Methane", "Ammonia"],
    "En 2015, Mikhaïl Eremets et son équipe ont observé une supraconductivité conventionnelle au-dessus de 200 K dans quel hydrure sous 150 GPa ?",
    ["Le sulfure d'hydrogène", "La glace d'eau amorphe", "Le méthane", "L'ammoniac"]],

  // --- Low-temperature physics, superfluids & cryogenic cooling (Q86 - Q95) ---
  ["In 1898, which Scottish chemist first liquefied elemental hydrogen at a temperature of approximately twenty kelvins?",
    ["James Dewar", "William Thomson", "William Ramsay", "Michael Faraday"],
    "En 1898, quel chimiste écossais a liquéfié pour la première fois l'hydrogène élémentaire à environ vingt kelvins ?",
    ["James Dewar", "William Thomson", "William Ramsay", "Michael Faraday"]],

  ["In 1908, Heike Kamerlingh Onnes liquefied helium-4 for the first time by using which thermodynamic cooling method?",
    ["Joule-Thomson expansion preceded by liquid hydrogen pre-cooling", "Laser Doppler cooling inside an optical molasses trap", "Acoustic levitation in a high-pressure multi-wavelength resonant cavity", "Adiabatic demagnetization of powdered paramagnetic salts"],
    "En 1908, Heike Kamerlingh Onnes a liquéfié l'hélium-4 pour la première fois grâce à quelle méthode thermodynamique ?",
    ["La détente de Joule-Thomson précédée d'un pré-refroidissement à l'hydrogène liquide", "Le refroidissement Doppler au laser dans un piège de mélasse optique", "La lévitation acoustique dans une cavité résonante cylindrique à haute pression de gaz", "La désaimantation adiabatique de poudres de sels paramagnétiques"]],

  ["At what critical temperature does liquid helium-4 transition into its superfluid phase (He II) at saturated vapor pressure?",
    ["About two point seventeen kelvins", "Exactly zero point zero kelvin", "About four point two kelvins", "About twenty point three hundred kelvins"],
    "À quelle température critique l'hélium-4 liquide bascule-t-il dans sa phase superfluide (He II) sous pression de vapeur saturante ?",
    ["Environ deux virgule dix-sept kelvins", "Exactement zéro virgule zéro kelvin", "Environ quatre virgule deux kelvins", "Environ vingt virgule trois cent kelvins"]],

  ["In 1938, which physicists independently discovered the zero-viscosity superfluid behavior of liquid helium-4?",
    ["Pyotr Kapitsa, and the team of John F. Allen and Don Misener", "Ernest Rutherford and James Chadwick", "Marie Curie and Paul Langevin", "Subrahmanyan Chandrasekhar and Sir Arthur Eddington at Cambridge"],
    "En 1938, quels physiciens ont découvert indépendamment la superfluidité sans viscosité de l'hélium-4 liquide ?",
    ["Piotr Kapitsa, ainsi que l'équipe de John F. Allen et Don Misener", "Ernest Rutherford et James Chadwick", "Marie Curie et Paul Langevin", "Subrahmanyan Chandrasekhar et Sir Arthur Stanley Eddington à Cambridge"]],

  ["According to the two-fluid model of superfluid helium-4, what are the two interpenetrating fluid components?",
    ["A normal viscous fluid carrying all the entropy, and an inviscid superfluid carrying zero entropy", "A positive ionic fluid and a negative electronic fluid flowing in opposite directions", "A classical vapor phase and a solid microcrystalline suspension", "A relativistic photon gas and an incompressible nuclear plasma"],
    "Selon le modèle à deux fluides de l'hélium-4 superfluide, quelles sont les deux composantes fluides interpénétrées ?",
    ["Un fluide normal visqueux portant toute l'entropie, et un superfluide sans viscosité ni entropie", "Un fluide ionique positif et un fluide électronique négatif se déplaçant en sens inverse", "Une phase vapeur classique et une suspension microcristalline solide", "Un gaz de photons relativiste et un plasma nucléaire incompressible"]],

  ["What striking phenomenon occurs when heat is supplied to one side of a fine porous plug immersed in superfluid helium-4?",
    ["A fountain of liquid helium shoots upward out of a narrow nozzle due to thermomechanical pressure", "The liquid helium instantly freezes into a solid transparent cylinder", "The helium ignites into a cold luminescence emitting ultraviolet light", "The porous plug completely disintegrates under intense localized ultrasonic acoustic cavitation"],
    "Quel phénomène spectaculaire survient lorsqu'on chauffe un côté d'un bouchon poreux plongé dans de l'hélium-4 superfluide ?",
    ["Un jet d'hélium liquide jaillit spectaculairement d'une buse sous l'effet de la pression thermomécanique", "L'hélium liquide gèle instantanément en un cylindre transparent solide", "L'hélium s'enflamme dans une luminescence froide émettant des ultraviolets", "Le bouchon poreux se désagrège totalement sous l'action d'une cavitation ultrasonore extrême"]],

  ["What is the Rollin creeping film observed in superfluid helium-4?",
    ["A thin liquid film that creeps upward along container walls defying gravity", "A solid ice coating that permanently seals microcracks in metal containers", "An atomic gas layer that suspends the liquid thousands of feet in the air", "An optical interference pattern that projects rainbow colors across the laboratory"],
    "Qu'est-ce que le film rampant de Rollin observé dans l'hélium-4 superfluide ?",
    ["Un mince film liquide qui monte le long des parois du récipient en défiant la gravité", "Une couche de glace solide qui scelle définitivement les microfissures des récipients métalliques", "Une couche de gaz atomique qui maintient le liquide en suspension dans l'air", "Un motif d'interférence optique qui projette les couleurs de l'arc-en-ciel"]],

  ["In 1972, David Lee, Douglas Osheroff, and Robert Richardson discovered superfluidity in fermionic helium-3 below what temperature?",
    ["Below approximately two point seven millikelvins", "Below approximately two point two kelvins", "Below approximately seventy-seven point three kelvins", "Below exactly ten nanokelvins"],
    "En 1972, David Lee, Douglas Osheroff et Robert Richardson ont découvert la superfluidité dans l'hélium-3 fermionique sous quelle température ?",
    ["Sous environ deux virgule sept millikelvins", "Sous environ deux virgule deux kelvins", "Sous environ soixante-dix-sept virgule trois kelvins", "Sous exactement dix nanokelvins"]],

  ["What thermodynamic process enables a helium-3/helium-4 dilution refrigerator to cool samples continuously to millikelvin temperatures?",
    ["The endothermic mixing of pure liquid helium-3 across the phase boundary into a dilute helium-4 phase", "The cyclic evaporation of solid nitrogen frost deposited on copper cold fingers", "The catalytic decomposition of heavy water vapor inside porous alumina filters", "The adiabatic expansion of compressed methane gas through gold capillary tubes"],
    "Quel processus permet à un réfrigérateur à dilution hélium-3/hélium-4 de refroidir en continu jusqu'au millikelvin ?",
    ["Le transfert endothermique d'hélium-3 pur à travers la séparation de phase vers une phase diluée", "L'évaporation cyclique de givre d'azote solide déposé sur des doigts froids en cuivre", "La décomposition catalytique de vapeur d'eau lourde dans des filtres d'alumine poreux", "La détente adiabatique de méthane gazeux comprimé à travers des capillaires d'or"]],

  ["In 1995, Eric Cornell, Carl Wieman, and Wolfgang Ketterle created the first gaseous Bose-Einstein condensates using which technique?",
    ["Laser Doppler cooling combined with magnetic evaporative cooling of alkali atoms", "Hydrostatic compression inside diamond anvil cells under hundreds of gigapascals", "Shockwave acoustic compression inside cryogenic liquid nitrogen chambers", "High-energy synchrotron radiation bombardment of metallic alloy foils"],
    "En 1995, Eric Cornell, Carl Wieman et Wolfgang Ketterle ont créé les premiers condensats de Bose-Einstein gazeux par quel procédé ?",
    ["Le refroidissement Doppler au laser combiné au refroidissement par évaporation magnétique d'atomes", "La compression hydrostatique dans des cellules à enclumes de diamant sous plusieurs centaines de gigapascals", "La compression acoustique par onde de choc dans des cuves d'azote liquide", "Le bombardement par rayonnement synchrotron à haute énergie de feuilles métalliques"]],

  // --- Modern engineering, quantum circuits & scientific instruments (Q96 - Q100) ---
  ["In clinical Magnetic Resonance Imaging (MRI) scanners, what cryogenic fluid is used to maintain the superconducting magnet coils?",
    ["Liquid helium", "Liquid nitrogen", "Liquid argon", "Liquid xenon"],
    "Dans les scanners d'imagerie par résonance magnétique (IRM), quel fluide cryogénique maintient les bobines supraconductrices ?",
    ["L'hélium liquide", "L'azote liquide", "L'argon liquide", "Le xénon liquide"]],

  ["At what operating temperature are the 1,232 main superconducting dipole magnets of the CERN LHC kept to reach an 8.3-tesla field?",
    ["About one point nine kelvins in superfluid helium", "About four point two kelvins in boiling liquid helium", "About seventy-seven kelvins in pressurized nitrogen", "About two hundred and seventy-three kelvins in chilled water"],
    "À quelle température de fonctionnement les 1 232 aimants dipolaires principaux du LHC au CERN sont-ils maintenus pour atteindre 8,3 teslas ?",
    ["Environ un virgule neuf kelvin dans de l'hélium superfluide", "Environ quatre virgule deux kelvins dans de l'hélium liquide bouillant", "Environ soixante-dix-sept kelvins dans de l'azote sous pression", "Environ deux cent soixante-treize kelvins dans de l'eau glacée"]],

  ["What magnetic levitation principle allows Japan's SCMaglev L0 series train to achieve record speeds above five hundred kilometres per hour?",
    ["Electrodynamic suspension between on-board superconducting magnets and ground figure-eight coils", "Aerodynamic lift generated by retractable delta wings mounted along the train roof", "Electrostatic repulsion between high-voltage catenaries and the train body", "Permanent ferromagnetic attraction to steel guide rails actively regulated by computerized hydraulic brakes"],
    "Quel principe de sustentation permet au train SCMaglev série L0 au Japon de dépasser les cinq cents kilomètres par heure ?",
    ["La suspension électrodynamique entre aimants supraconducteurs embarqués et bobines en huit au sol", "La portance aérodynamique engendrée par des ailes delta rétractables sur le toit", "La répulsion électrostatique entre caténaires à haute tension et caisse du train", "L'attraction ferromagnétique permanente sur rails d'acier activement régulée par des vérins hydrauliques"]],

  ["How does a Transition Edge Sensor (TES) detect individual single photons with ultra-high energy resolution?",
    ["By biasing a thin superconducting film right at its sharp superconducting-to-normal resistive transition edge", "By measuring the optical fluorescence of rare-earth dopants embedded in quartz fiber", "By registering the ionization track of alpha particles inside a gas proportional counter", "By converting photon momentum into piezoelectric acoustic vibrations on silicon"],
    "Comment un détecteur à transition de phase (TES) parvient-il à mesurer des photons uniques avec une haute résolution d'énergie ?",
    ["En polarisant un film supraconducteur mince pile sur sa transition abrupte vers l'état normal", "En mesurant la fluorescence optique de terres rares incorporées dans une fibre de quartz", "En enregistrant la trace d'ionisation de particules alpha dans un compteur proportionnel", "En convertissant l'impulsion du photon en vibrations acoustiques piézoélectriques"]],

  ["How does a superconducting fault current limiter protect electric power transmission grids from sudden short circuits?",
    ["It rapidly transitions to a high-resistance normal state when an excessive fault current exceeds its critical current density", "It mechanically blows open a physical high-voltage air-gap circuit breaker using explosive charges", "It redirects excess surge current into deep underground subterranean saltwater aquifers", "It absorbs power surges by converting electric current into liquid nitrogen through chemical electrolysis"],
    "Comment un limiteur de courant supraconducteur protège-t-il les réseaux électriques contre les courts-circuits brutaux ?",
    ["Il bascule rapidement vers un état normal hautement résistif dès qu'un courant excessif dépasse sa densité critique", "Il ouvre mécaniquement un disjoncteur physique à éclateur au moyen de microcharges explosives", "Il dérive les courants de défaut vers de profondes cavités salines souterraines", "Il absorbe les surtensions en convertissant le courant en azote liquide par électrolyse chimique"]],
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
  name: 'Superconductivity & Low-Temperature Physics',
  nameFr: 'Supraconductivité et Physique des Basses Températures',
  slug: SLUG,
  category: 'science',
  tags: ['physics', 'materials'],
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

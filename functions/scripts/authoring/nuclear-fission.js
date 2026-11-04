const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'nuclear-physics-and-atomic-fission';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Nuclear Structure, Forces & Binding Energy
  ["What fundamental interaction binds protons and neutrons together within the atomic nucleus despite electrostatic Coulomb repulsion?",
    ["The strong nuclear force (residual strong interaction mediated by meson exchange)", "The electromagnetic Lorentz interaction between opposing magnetic dipole moments across relativistic distances", "The gravitational attractive force between concentrated rest masses", "The weak nuclear interaction mediated by intermediate vector bosons"],
    "Quelle interaction fondamentale maintient la cohésion des nucléons au sein du noyau atomique malgré la répulsion coulombienne ?",
    ["L'interaction forte (ou force nucléaire résiduelle transmise par l'échange de mésons)", "L'interaction électromagnétique de Lorentz entre moments dipolaires magnétiques opposés des nucléons", "L'attraction gravitationnelle mutuelle entre les masses au repos concentrées", "L'interaction faible régie par l'échange de bosons vecteurs intermédiaires"]],

  ["Which physicist proposed in 1935 that the strong nuclear force is mediated by the exchange of massive virtual mesons?",
    ["Hideki Yukawa", "Enrico Fermi", "Niels Bohr", "Ernest Rutherford"],
    "Quel physicien a prédit en 1935 que la force nucléaire était transmise par l'échange de mésons massifs virtuels ?",
    ["Hideki Yukawa", "Enrico Fermi", "Niels Bohr", "Ernest Rutherford"]],

  ["What term defines the difference between the total mass of individual constituent nucleons and the actual bound mass of an atomic nucleus?",
    ["The mass defect (Delta m), converted into nuclear binding energy via E = Delta m * c^2", "The nuclear packing fraction per unit isotopic abundance across stable primordial isotopes", "The quadrupole deformation parameter of the nuclear surface", "The nuclear asymmetry energy coefficient in isobaric nuclei"],
    "Quel terme désigne la différence entre la somme des masses des nucléons libres et la masse réelle du noyau atomique lié ?",
    ["Le défaut de masse (Delta m), converti en énergie de liaison selon E = Delta m * c^2", "La fraction de tassement nucléaire par unité d'abondance isotopique des éléments primordiaux", "Le paramètre de déformation quadripolaire de la surface nucléaire", "Le coefficient d'énergie d'asymétrie dans les noyaux isobares"]],

  ["Which nuclide possesses the highest binding energy per nucleon (~8.8 MeV per nucleon), marking the thermodynamic boundary between fission and fusion?",
    ["Nickel-62 (closely followed by Iron-56 and Iron-58)", "Uranium-235 (yielding abundant spontaneous fission)", "Helium-4 (the alpha particle core)", "Carbon-12 (the standard mass reference nuclide)"],
    "Quel nucléide présente l'énergie de liaison par nucléon la plus élevée (~8,8 MeV/nucléon), marquant la frontière entre fusion et fission ?",
    ["Le nickel 62 (très étroitement suivi par le fer 56 et le fer 58)", "L'uranium 235 (donnant une fission spontanée exploitable)", "L'hélium 4 (correspondant au cœur particulaire alpha)", "Le carbone 12 (le nucléide de référence pour l'unité de masse atomique)"]],

  ["What property of the nuclear force indicates that proton-proton, neutron-neutron, and proton-neutron strong interactions are essentially equal?",
    ["Charge independence (isospin symmetry of nuclear forces)", "Parity non-conservation in weak nuclear decays", "Chiral symmetry breaking in quantum chromodynamics", "Gauge invariance under electromagnetic phase transformations"],
    "Quelle propriété de la force nucléaire indique que les interactions proton-proton, neutron-neutron et proton-neutron sont identiques hors effet coulombien ?",
    ["L'indépendance de charge (symétrie d'isospin des forces nucléaires)", "La non-conservation de la parité lors des désintégrations bêta", "La brisure de symétrie chirale en chromodynamique quantique", "L'invariance de jauge sous transformation de phase électromagnétique"]],

  ["What characteristic range limits the spatial action of the residual strong nuclear force within and between nucleons?",
    ["Approximately 1 to 2 femtometers (10^-15 meters), dropping exponentially beyond that distance", "Approximately one nanometer, spanning outermost valence electron orbital cloud diameters across heavy elements", "Infinite range, decreasing inversely with the square of distance", "Approximately one picometer, corresponding to inner electron orbital radii"],
    "Quelle portée spatiale caractéristique limite l'action de la force nucléaire résiduelle au sein du noyau ?",
    ["Environ 1 à 2 femtomètres (10^-15 mètre), chutant de manière exponentielle au-delà", "Environ un nanomètre, correspondant au diamètre des orbitales électroniques de valence des atomes lourds", "Une portée infinie, diminuant avec l'inverse du carré de la distance", "Environ un picomètre, correspondant au rayon des couches électroniques profondes"]],

  ["What short-range behavior of the nucleon-nucleon interaction prevents atomic nuclei from collapsing into a zero-volume singularity?",
    ["A strong repulsive hard core at internucleon separations below approximately 0.5 femtometers", "The electrostatic Coulomb repulsion between positively charged nuclear protons at short distance", "The centrifugal barrier created by orbital angular momentum conservation", "The Pauli exclusion principle acting exclusively on nuclear gluons"],
    "Quel comportement à très courte distance de l'interaction nucléon-nucléon empêche le noyau de s'effondrer sur lui-même ?",
    ["Un cœur répulsif dur (hard core) impénétrable sous une distance d'environ 0,5 femtomètre", "La répulsion électrostatique de Coulomb entre les protons de charge positive aux courtes distances", "La barrière centrifuge engendrée par la conservation du moment cinétique orbital", "Le principe d'exclusion de Pauli s'exerçant exclusivement sur les gluons"]],

  ["How does the total nuclear radius R typically scale with nucleon mass number A in stable spherical nuclei?",
    ["R = r0 * A^(1/3), where r0 is approximately 1.2 femtometers", "R = r0 * A^(1/2), where r0 is the Compton wavelength of the proton", "R = r0 * A^2, where r0 is the Bohr radius of hydrogen", "R = r0 * ln(A), where r0 is the classical electron radius"],
    "Comment le rayon nucléaire total R varie-t-il approximativement en fonction du nombre de masse A dans un noyau sphérique ?",
    ["R = r0 * A^(1/3), où r0 vaut environ 1,2 femtomètre", "R = r0 * A^(1/2), où r0 est la longueur d'onde de Compton du proton", "R = r0 * A^2, où r0 représente le rayon de Bohr de l'atome d'hydrogène", "R = r0 * ln(A), où r0 représente le rayon classique de l'électron"]],

  ["Why do heavy stable nuclei require an increasing ratio of neutrons to protons (N/Z > 1.5) as atomic number Z increases?",
    ["Additional neutrons provide attractive strong force without adding disruptive electrostatic Coulomb repulsion", "Extra neutrons accelerate beta-minus decay kinetics to maintain radioactive stability across isobaric decay chains", "Neutrons increase nuclear volume to dilute atomic electron cloud attraction", "Excess neutrons generate magnetic shielding against cosmic ray ionization"],
    "Pourquoi les noyaux lourds stables exigent-ils un rapport neutrons/protons croissant (N/Z > 1,5) à mesure que Z augmente ?",
    ["Les neutrons ajoutent de l'attraction nucléaire forte sans introduire de répulsion coulombienne supplémentaire", "Les neutrons excédentaires accélèrent la cinétique de désintégration bêta pour stabiliser les chaînes isobares", "Les neutrons augmentent le volume nucléaire pour diluer l'attraction électronique", "Les neutrons surnuméraires créent un blindage magnétique contre les rayons cosmiques"]],

  ["What quantum mechanical spin value characterizes individual protons and neutrons (nucleons)?",
    ["Spin 1/2 (fermions obeying Fermi-Dirac statistics)", "Spin 1 (vector bosons obeying Bose-Einstein statistics)", "Spin 0 (scalar bosons with symmetric wavefunctions)", "Spin 3/2 (composite hyperons with fractional charges)"],
    "Quelle est la valeur du spin quantique intrinsèque des nucléons individuels (protons et neutrons) ?",
    ["Le spin 1/2 (fermions obéissant à la statistique de Fermi-Dirac)", "Le spin 1 (bosons vecteurs régis par la statistique de Bose-Einstein)", "Le spin 0 (bosons scalaires à fonctions d'onde spatialement symétriques)", "Le spin 3/2 (hypérons composites à charges électriques fractionnaires)"]],

  // 11-20: Nuclear Models & Magic Numbers
  ["What classic macroscopic nuclear model, proposed by George Gamow and developed by Niels Bohr, treats the nucleus as an incompressible charged droplet?",
    ["The liquid drop model of the atomic nucleus", "The nuclear shell model with spin-orbit coupling", "The optical model of nuclear scattering potentials", "The Fermi gas model of degenerate nucleon momentum"],
    "Quel modèle nucléaire macroscopique classique, formulé par Gamow et Bohr, assimile le noyau à une gouttelette fluide incompressible chargée ?",
    ["Le modèle de la goutte liquide du noyau atomique", "Le modèle en couches du noyau avec couplage spin-orbite", "Le modèle optique des potentiels de diffusion nucléaire", "Le modèle du gaz de Fermi des nucléons dégénérés"]],

  ["What semi-empirical formula calculates total nuclear binding energy based on volume, surface, Coulomb, asymmetry, and pairing energy terms?",
    ["The Bethe-Weizsäcker mass formula", "The Breit-Wigner resonance formula", "The Planck blackbody radiation law", "The Geiger-Nuttall alpha decay law"],
    "Quelle formule semi-empirique calcule l'énergie de liaison nucléaire à partir de termes de volume, surface, Coulomb, asymétrie et appariement ?",
    ["La formule de masse de Bethe-Weizsäcker", "La formule de résonance de Breit-Wigner", "La loi du rayonnement de corps noir de Planck", "La loi de désintégration alpha de Geiger-Nuttall"]],

  ["What crucial physical effect, introduced by Maria Goeppert Mayer and J. Hans D. Jensen in 1949, explained nuclear magic numbers in the shell model?",
    ["Strong spin-orbit coupling (L * S coupling) splitting nucleon energy levels", "Non-linear hydrodynamic surface vibrations across liquid droplets inducing quadripolar deformation", "Direct relativistic tensor exchange of neutral pi mesons", "Superconducting pairing gaps mediated by virtual phonons"],
    "Quel effet physique majeur introduit par Maria Goeppert Mayer et Hans Jensen en 1949 a permis d'expliquer les nombres magiques nucléaires ?",
    ["Le fort couplage spin-orbite (couplage L * S) levant la dégénérescence des niveaux d'énergie", "Les vibrations de surface hydrodynamiques non linéaires de la gouttelette liquide créant des modes quadripolaires", "L'échange direct de mésons pi neutres sous formalisme tensoriel relativiste", "L'ouverture d'un gap d'appariement supraconducteur médié par des phonons"]],

  ["What sequence of integers represents the experimentally verified nuclear magic numbers for exceptionally stable nucleon shells?",
    ["The sequence 2, 8, 20, 28, 50, 82, and 126", "The sequence 2, 10, 18, 36, 54, 86, and 118 matching atomic noble gas electronic shell closures", "The sequence 3, 9, 27, 81, and 243", "The sequence 4, 16, 32, 64, and 128"],
    "Quelle suite d'entiers correspond aux nombres magiques nucléaires conférant une stabilité exceptionnelle aux couches de nucléons ?",
    ["La suite 2, 8, 20, 28, 50, 82 et 126", "La suite 2, 10, 18, 36, 54, 86 et 118 correspondant aux couches électroniques des gaz rares", "La suite 3, 9, 27, 81 et 243", "La suite 4, 16, 32, 64 et 128"]],

  ["What term designates a nuclide possessing magic numbers for both its proton count Z and its neutron count N (such as Helium-4, Oxygen-16, and Lead-208)?",
    ["A doubly magic nucleus", "An isobaric analog state", "A superheavy transactinide", "A halo nucleus with neutron skin"],
    "Comment qualifie-t-on un nucléide possédant un nombre magique à la fois pour ses protons Z et ses neutrons N (comme l'hélium 4 ou le plomb 208) ?",
    ["Un noyau doublement magique", "Un état analogue isobarique", "Un élément super-lourd transactinide", "Un noyau à halo doté d'une peau de neutrons"]],

  ["What hypothetical region of the nuclear chart predicts long-lived superheavy elements around proton number Z = 114 or 126 and neutron number N = 184?",
    ["The island of stability", "The neutron drip line", "The proton valley of death", "The prompt criticality zone"],
    "Quelle région hypothétique de la carte des nucléides prédit l'existence d'éléments superlourds à longue durée de vie vers Z = 114 ou 126 et N = 184 ?",
    ["L'îlot de stabilité", "La ligne d'égouttement des neutrons (neutron drip line)", "La vallée de mort des protons", "La zone de criticité instantanée"]],

  ["What collective nuclear model, developed by Aage Bohr and Ben Mottelson, combines single-particle shell states with liquid-drop rotational and vibrational modes?",
    ["The unified (collective) model of the atomic nucleus", "The independent particle optical potential model", "The relativistic Mean-Field Hartree-Fock model", "The statistical compound nucleus evaporation model"],
    "Quel modèle unifié développé par Aage Bohr et Ben Mottelson associe les états individuels en couches aux déformations collectives de rotation et vibration ?",
    ["Le modèle collectif unifié du noyau atomique", "Le modèle optique des particules indépendantes", "Le modèle relativiste de champ moyen de Hartree-Fock", "Le modèle statistique d'évaporation du noyau composé"]],

  ["What boundary on the nuclear chart defines the limit beyond which an additional neutron cannot be bound and drips spontaneously from the nucleus?",
    ["The neutron drip line (where neutron separation energy drops to zero)", "The valley of beta stability along the bottom of the nuclear mass valley", "The Coulomb fission barrier peak", "The prompt alpha emission threshold"],
    "Quelle frontière de la carte des nucléides marque la limite au-delà de laquelle un neutron supplémentaire ne peut plus être lié et s'échappe spontanément ?",
    ["La ligne d'égouttement des neutrons (neutron drip line, où l'énergie de séparation s'annule)", "La vallée de stabilité bêta reliant les isobares les plus stables du fond de la cuvette", "Le sommet de la barrière de fission coulombienne", "Le seuil d'émission alpha spontanée"]],

  ["What structural anomaly is observed in exotic light nuclei such as Lithium-11 and Beryllium-11, where valence neutrons tunnel far beyond the core?",
    ["A nuclear halo (or halo nucleus)", "A toroidal nuclear ring shape", "A spherical magic shell closure", "A superdeformed fission isomer"],
    "Quelle anomalie structurale caractérise des noyaux légers exotiques comme le lithium 11, dont les neutrons périphériques forment un nuage étendu ?",
    ["Un halo nucléaire (ou noyau à halo)", "Une forme nucléaire torique annulaire", "Une fermeture sphérique de couche magique", "Un isomère de fission superdéformé"]],

  ["What term in the semi-empirical mass formula accounts for the fact that nuclei with even numbers of protons and neutrons are systematically more stable?",
    ["The pairing energy term (delta)", "The surface tension energy term", "The Coulomb repulsion energy term", "The volume saturation energy term"],
    "Quel terme de la formule de Bethe-Weizsäcker traduit la stabilité accrue systématique des noyaux possédant un nombre pair de protons et de neutrons ?",
    ["Le terme d'énergie d'appariement (delta)", "Le terme d'énergie de tension superficielle", "Le terme d'énergie de répulsion coulombienne", "Le terme d'énergie de saturation volumique"]],

  // 21-30: Radioactive Decay & Nuclear Kinetics
  ["Which quantum mechanical phenomenon, solved by George Gamow in 1928, explains how alpha particles escape the nuclear potential barrier?",
    ["Quantum tunneling through the Coulomb electrostatic barrier", "Relativistic frame dragging around spinning nuclei in extreme gravitational Kerr fields", "Spontaneous pair creation in strong electric fields", "Bragg diffraction through the nuclear lattice"],
    "Quel phénomène de mécanique quantique, expliqué par George Gamow en 1928, permet à une particule alpha de franchir la barrière de potentiel du noyau ?",
    ["L'effet tunnel quantique à travers la barrière électrostatique coulombienne", "L'entraînement relativiste de l'espace autour du noyau en rotation selon la métrique de Kerr", "La création spontanée de paires électron-positon sous champ intense", "La diffraction de Bragg à travers le réseau des nucléons"]],

  ["What particle was hypothesized by Wolfgang Pauli in 1930 to preserve the conservation of energy, momentum, and spin in continuous beta decay spectra?",
    ["The neutrino (specifically the electron antineutrino in beta-minus decay)", "The neutral Z boson of weak neutral currents mediating neutral-current neutrino scattering", "The Higgs scalar boson of mass generation", "The neutral pion mediating Yukawa interactions"],
    "Quelle particule neutre de masse infime Wolfgang Pauli a-t-il postulée en 1930 pour expliquer le spectre continu de la désintégration bêta ?",
    ["Le neutrino (spécifiquement l'antineutrino électronique en désintégration bêta moins)", "Le boson neutre Z médiateur des courants neutres faibles lors de la diffusion de neutrinos", "Le boson scalaire de Higgs responsable de la masse", "Le pion neutre médiateur de l'interaction de Yukawa"]],

  ["What nuclear decay process converts a nuclear proton into a neutron while emitting a positron and an electron neutrino?",
    ["Beta-plus decay (positron emission)", "Beta-minus decay (electron emission)", "Spontaneous alpha decay (helium-4 emission)", "Spontaneous nuclear cluster decay"],
    "Quel mode de désintégration radioactive transforme un proton nucléaire en neutron en émettant un positon et un neutrino électronique ?",
    ["La désintégration bêta plus (émission de positon)", "La désintégration bêta moins (émission d'électron)", "La désintégration alpha spontanée (émission d'hélium 4)", "L'émission spontanée de clusters de carbone ou néon"]],

  ["What competitive weak decay process occurs when an inner orbital electron is captured by a nuclear proton to produce a neutron and a neutrino?",
    ["Electron capture (K-capture or orbital electron capture)", "Internal conversion of nuclear excitation energy", "Auger cascade electron relaxation", "Mössbauer recoilless resonance emission"],
    "Quel processus faible entre en compétition avec l'émission bêta plus lorsqu'un électron du cortège est absorbé par un proton du noyau ?",
    ["La capture électronique (capture orbitale ou capture K)", "La conversion interne de l'énergie d'excitation nucléaire", "La cascade d'électrons Auger de réarrangement", "L'émission sans recul résonante de Mössbauer"]],

  ["What de-excitation process transfers nuclear transition energy directly to an atomic orbital electron, ejecting it without emitting a gamma ray?",
    ["Internal conversion (ejecting a conversion electron)", "Pair production in the nuclear Coulomb field", "Photoelectric ionization by cosmic photons", "Bremsstrahlung deceleration radiation"],
    "Quel mécanisme de désexcitation nucléaire transfère directement l'énergie du noyau à un électron atomique sans émission de rayon gamma ?",
    ["La conversion interne (éjectant un électron de conversion)", "La création de paires électron-positon sous champ coulombien", "L'ionisation photoélectrique par un photon cosmique", "Le rayonnement de freinage par décélération (Bremsstrahlung)"]],

  ["What mathematical differential law governs the spontaneous radioactive decay rate of an initial population of N0 unstable nuclei?",
    ["The differential equation dN / dt = -lambda * N (yielding N(t) = N0 * exp(-lambda * t))", "The second-order law dN / dt = -k * N^2 (second-order kinetics)", "The logistic equation dN / dt = +lambda * N * (1 - N/K) (logistic kinetics)", "The sublinear model dN / dt = -lambda * sqrt(N) (sublinear diffusion kinetics)"],
    "Quelle équation différentielle fondamentale régit la décroissance radioactive spontanée d'une population de N0 noyaux instables ?",
    ["L'équation différentielle dN / dt = -lambda * N (aboutissant à N(t) = N0 * exp(-lambda * t))", "La cinétique du second ordre dN / dt = -k * N^2 (cinétique chimique du second ordre)", "L'équation logistique dN / dt = +lambda * N * (1 - N/K) (cinétique logistique de saturation)", "Le modèle sous-linéaire dN / dt = -lambda * sqrt(N) (cinétique de diffusion sous-linéaire)"]],

  ["How is the radioactive half-life T_1/2 related to the decay constant lambda?",
    ["T_1/2 = ln(2) / lambda (approximately 0.693 / lambda)", "T_1/2 = 1 / lambda (the mean lifetime tau)", "T_1/2 = lambda / ln(2)", "T_1/2 = 2 * pi / lambda"],
    "Quelle relation mathématique relie la période radioactive (demi-vie T_1/2) à la constante de désintégration lambda ?",
    ["T_1/2 = ln(2) / lambda (soit environ 0,693 / lambda)", "T_1/2 = 1 / lambda (correspondant à la durée de vie moyenne tau)", "T_1/2 = lambda / ln(2)", "T_1/2 = 2 * pi / lambda"]],

  ["What SI unit measures radioactive activity, defined as exactly one nuclear decay disintegration per second?",
    ["The Becquerel (1 Bq = 1 decay per second)", "The Curie (1 Ci = 3.7 * 10^10 decays per second)", "The Gray (1 Gy = 1 Joule absorbed per kilogram)", "The Sievert (1 Sv = biological dose equivalent)"],
    "Quelle unité du Système International mesure l'activité radioactive, définie comme une désintégration nucléaire par seconde ?",
    ["Le Becquerel (1 Bq = 1 désintégration par seconde)", "Le Curie (1 Ci = 3,7 * 10^10 désintégrations par seconde)", "Le Gray (1 Gy = 1 joule absorbé par kilogramme)", "Le Sievert (1 Sv = dose biologique équivalente)"]],

  ["What radioactive equilibrium condition is established in a decay chain when the parent nuclide has a much longer half-life than its daughter (T_parent >> T_daughter)?",
    ["Secular equilibrium (where daughter activity equals parent activity)", "Transient equilibrium (where daughter activity exceeds parent activity by a fixed ratio)", "Dynamic thermodynamic phase equilibrium", "Critical chain reaction equilibrium"],
    "Quel équilibre radioactif s'établit dans une chaîne de filiation lorsque la demi-vie du père est immensément plus longue que celle du fils ?",
    ["L'équilibre séculaire (où l'activité du fils devient rigoureusement égale à celle du père)", "L'équilibre transitoire (où l'activité du fils dépasse celle du père d'un ratio constant)", "L'équilibre thermodynamique dynamique de changement de phase", "L'équilibre stationnaire de criticité d'une réaction en chaîne"]],

  ["What empirical rule, formulated in 1911, relates the half-life of an alpha-emitting nuclide exponentially to the kinetic energy of the emitted alpha particle?",
    ["The Geiger-Nuttall law (log(lambda) = A + B * log(E) or A + B / sqrt(E))", "The Moseley law of characteristic X-ray frequencies based on atomic nuclear charge Z", "The Duane-Hunt limit of Bremsstrahlung cutoff", "The Sargent rule for allowed beta decay transitions"],
    "Quelle loi empirique formulée en 1911 relie la période radioactive d'un émetteur alpha à l'énergie cinétique de la particule alpha émise ?",
    ["La loi de Geiger-Nuttall (reliant le logarithme de lambda à l'inverse de la racine de l'énergie)", "La loi de Moseley reliant la fréquence des raies de rayons X caractéristiques au numéro atomique de l'élément", "La limite de Duane-Hunt fixant la longueur d'onde minimale de freinage", "La règle de Sargent pour les transitions de désintégration bêta permises"]],

  // 31-40: Nuclear Reactions & Cross-Sections
  ["What unit of area, equal to 10^-28 square meters (10^-24 cm^2), is universally used to measure nuclear interaction cross-sections?",
    ["The barn (1 b = 10^-28 m^2)", "The fermi (1 fm = 10^-15 m)", "The angstrom (1 A = 10^-10 m)", "The curie (1 Ci = 3.7 * 10^10 Bq)"],
    "Quelle unité d'aire, égale à 10^-28 mètre carré (10^-24 cm^2), mesure universellement les sections efficaces nucléaires ?",
    ["Le barn (1 b = 10^-28 m^2)", "Le fermi (1 fm = 10^-15 m)", "L'angström (1 A = 10^-10 m)", "Le curie (1 Ci = 3,7 * 10^10 Bq)"]],

  ["What quantity, denoted Q, represents the net kinetic energy released or absorbed in a nuclear reaction (Q = (m_initial - m_final) * c^2)?",
    ["The reaction Q-value (positive for exothermic and negative for endothermic reactions)", "The threshold activation energy barrier required to overcome the input reaction Coulomb barrier", "The neutron resonance integral value", "The Coulomb penetration factor"],
    "Quelle grandeur, notée Q, représente le bilan énergétique net libéré ou absorbé lors d'une réaction nucléaire ?",
    ["La valeur Q de la réaction (positive pour exothermique, négative pour endothermique)", "La barrière énergétique d'activation seuil indispensable pour franchir la répulsion coulombienne", "La valeur intégrale de résonance neutronique", "Le facteur de pénétration de barrière coulombienne"]],

  ["Which classic nuclear reaction model, proposed by Niels Bohr in 1936, assumes that an incident projectile merges into a long-lived intermediate excited state?",
    ["The compound nucleus model (decaying independently of its formation mode)", "The direct stripping reaction model transferring single valence nucleons to target states", "The Glauber high-energy eikonal shadow model", "The nuclear spallation cascade model"],
    "Quel modèle de réaction nucléaire proposé par Niels Bohr en 1936 postule la formation d'un état intermédiaire excité oubliant son mode de formation ?",
    ["Le modèle du noyau composé (se désexcitant indépendamment de sa voie d'entrée)", "Le modèle de réaction directe de strippage (transfert d'un nucléon unique sans thermalisation)", "Le modèle d'ombre optique eikonale de Glauber", "Le modèle de cascade intranucléaire de spallation"]],

  ["What famous single-level resonance formula describes the sharp peaks in nuclear cross-sections as a function of incident neutron energy?",
    ["The Breit-Wigner resonance formula", "The Bethe-Bloch stopping power formula", "The Klein-Nishina Compton scattering formula", "The Rutherford differential scattering cross-section formula"],
    "Quelle formule classique à un niveau décrit les pics de résonance étroits des sections efficaces en fonction de l'énergie des neutrons ?",
    ["La formule de résonance de Breit-Wigner", "La formule du pouvoir d'arrêt de Bethe-Bloch", "La formule de diffusion Compton de Klein-Nishina", "La formule de diffusion coulombienne différentielle de Rutherford"]],

  ["What temperature-dependent phenomenon broadens nuclear neutron absorption resonances as thermal motion of target nuclei increases?",
    ["Doppler broadening (increasing resonance absorption with rising fuel temperature)", "Zeeman splitting of nuclear magnetic energy levels in external magnetic dipole fields", "Stark field broadening from surrounding electron clouds", "Raman inelastic frequency shifting across crystal phonons"],
    "Quel phénomène élargit les résonances d'absorption neutronique lorsque la température et l'agitation thermique du combustible augmentent ?",
    ["L'élargissement Doppler des résonances (accroissant la capture stérile avec la chaleur)", "La levée de dégénérescence Zeeman des sous-niveaux magnétiques sous un champ externe intense", "L'élargissement Stark induit par les gradients de champ électrique", "Le décalage de fréquence inélastique de Raman par phonons"]],

  ["What safety benefit is conferred to thermal nuclear power reactors by Doppler broadening in Uranium-238 (comprising the overwhelming majority of natural ore deposits) fuel?",
    ["A negative prompt fuel temperature coefficient of reactivity, inherently stabilizing the reactor against power excursions", "A positive void coefficient that continuously amplifies reactor core reactivity and power during coolant boiling events", "Complete suppression of Xenon-135 neutron poison buildup", "Immediate conversion of fertile thorium into fissile uranium"],
    "Quel avantage fondamental de sûreté intrinsèque l'élargissement Doppler dans l'uranium 238 confère-t-il aux réacteurs nucléaires ?",
    ["Un coefficient de réactivité de contre-réaction thermique négatif, stabilisant immédiatement le cœur en cas d'excursion", "Un coefficient de vide positif amplifiant en continu la réactivité et la puissance lors de l'ébullition du fluide", "Une élimination complète de l'empoisonnement au xénon 135", "La transmutation instantanée du thorium en uranium fissile"]],

  ["What type of neutron interaction occurs when an incident neutron is captured by a target nucleus with the subsequent emission of prompt gamma rays?",
    ["Radiative capture (an (n, gamma) reaction, such as U-238 forming U-239)", "Elastic scattering (an (n, n) collision conserving total mechanical kinetic energy in center-of-mass frames)", "Inelastic scattering (an (n, n') collision leaving the nucleus excited)", "Neutron spallation (ejecting multiple nucleons)"],
    "Quelle réaction neutronique se produit lorsqu'un neutron absorbé par un noyau cible provoque l'émission d'un ou plusieurs photons gamma ?",
    ["La capture radiative (réaction (n, gamma), comme U-238 formant U-239)", "La diffusion élastique (collision (n, n) conservant strictement l'énergie cinétique dans le centre de masse)", "La diffusion inélastique (collision (n, n') laissant le noyau excité)", "La spallation neutronique (éjectant une cascade de nucléons)"]],

  ["What non-elastic neutron reaction, important in fast breeder blankets, absorbs a neutron to create an unstable nuclide that beta-decays into a fissile isotope?",
    ["Fertile capture and breeding (such as U-238 transmuting to Pu-239 or Th-232 to U-233)", "Charge exchange reactions producing short-lived beta emitters through isobaric analog transitions", "Photofission driven by high-energy bremsstrahlung photons", "Tritium stripping via deuteron breakup reactions"],
    "Quel processus de capture sur un noyau fertile engendre après désintégrations bêta un nouvel isotope fissile pour réacteurs régénérateurs ?",
    ["La capture fertile et régénération (comme l'U-238 devenant Pu-239 ou Th-232 devenant U-233)", "La réaction d'échange de charge produisant des émetteurs bêta instables via des états analogues isobariques", "La photofission induite par des photons de freinage de haute énergie", "Le strippage de tritium par cassure de deutérons incidents"]],

  ["What cross-section behavior characterizes low-energy neutron capture and scattering in the thermal energy region (below ~0.1 eV)?",
    ["The 1/v law (the absorption cross-section is inversely proportional to neutron velocity)", "The 1/v^2 law (cross-section inversely proportional to kinetic energy across resonance ranges)", "A constant geometric cross-section equal to nuclear area pi * R^2", "An exponential cutoff due to the Coulomb repulsion barrier"],
    "Quelle loi décrit l'évolution de la section efficace d'absorption des neutrons lents dans le domaine thermique (sous 0,1 eV) ?",
    ["La loi en 1/v (la section efficace d'absorption est inversement proportionnelle à la vitesse du neutron)", "La loi en 1/v^2 (section efficace inversement proportionnelle à l'énergie cinétique dans les résonances)", "Une section efficace géométrique constante égale à l'aire du noyau pi * R^2", "Une coupure exponentielle causée par la répulsion de Coulomb"]],

  ["What threshold reaction occurs in light water reactor control rods when Boron-10 absorbs a thermal neutron?",
    ["The 10B(n, alpha)7Li neutron capture reaction, releasing an alpha particle and lithium-7", "The 10B(n, 2n)9B threshold neutron multiplication reaction", "The 10B(n, p)10Be long-lived isotope conversion reaction", "The 10B(n, fission) ternary fission fragmentation reaction"],
    "Quelle réaction de capture neutronique à très forte section efficace intervient dans le bore 10 des barres de commande des réacteurs ?",
    ["La réaction de capture 10B(n, alpha)7Li, émettant une particule alpha et un noyau de lithium 7", "La réaction multiplicatrice à seuil 10B(n, 2n)9B produisant deux neutrons", "La réaction de conversion 10B(n, p)10Be produisant un isotope à longue vie", "La réaction de fission ternaire spontanée du bore 10"]],

  // 41-50: The Physics of Nuclear Fission
  ["Who experimentally discovered nuclear fission in Berlin in December 1938 by chemically identifying barium in neutron-irradiated uranium?",
    ["Otto Hahn and Fritz Strassmann", "Enrico Fermi and Emilio Segrè", "Ernest Lawrence and Glenn Seaborg", "Irène Joliot-Curie and Frédéric Joliot"],
    "Qui a découvert expérimentalement la fission nucléaire à Berlin en décembre 1938 en identifiant du baryum dans de l'uranium irradié ?",
    ["Otto Hahn et Fritz Strassmann", "Enrico Fermi et Emilio Segrè", "Ernest Lawrence et Glenn Seaborg", "Irène Joliot-Curie et Frédéric Joliot"]],

  ["Which two physicists provided the first theoretical physical explanation of nuclear fission in January 1939 using the liquid drop model?",
    ["Lise Meitner and Otto Robert Frisch", "Niels Bohr and John Archibald Wheeler formulating the liquid-drop nuclear fission theory in 1939", "Albert Einstein and Leo Szilard", "Eugene Wigner and Edward Teller"],
    "Quels physiciens ont formulé la première explication théorique de la fission en janvier 1939 à l'aide du modèle de la goutte liquide ?",
    ["Lise Meitner et Otto Robert Frisch", "Niels Bohr et John Archibald Wheeler publiant la théorie classique de la fission par goutte liquide", "Albert Einstein et Léo Szilárd", "Eugene Wigner et Edward Teller"]],

  ["What is the fundamental difference between fissile and fertile nuclear isotopes?",
    ["Fissile isotopes undergo fission with thermal (zero kinetic energy) neutrons, whereas fertile isotopes must capture a neutron to become fissile", "Fissile isotopes decay exclusively by alpha emission, whereas fertile isotopes undergo spontaneous fission", "Fissile isotopes are stable non-radioactive elements, whereas fertile isotopes are short-lived synthetic actinides", "Fissile isotopes emit delayed neutrons, whereas fertile isotopes emit exclusively prompt gamma rays"],
    "Quelle différence fondamentale sépare un isotope fissile d'un isotope fertile en physique des réacteurs ?",
    ["Un isotope fissile fissionne sous l'impact de neutrons thermiques lents, tandis qu'un isotope fertile doit capturer un neutron pour le devenir", "Un isotope fissile se désintègre par émission alpha, alors qu'un isotope fertile fissionne spontanément", "Un isotope fissile est un élément non radioactif, alors qu'un fertile est un actinide synthétique", "Un isotope fissile n'émet que des neutrons retardés, tandis qu'un fertile émet des rayons gamma"]],

  ["Which naturally occurring isotope of uranium is fissile with thermal neutrons, comprising only about 0.72% of natural uranium?",
    ["Uranium-235", "Uranium-238", "Uranium-234", "Uranium-233"],
    "Quel isotope naturel de l'uranium est fissile par des neutrons thermiques et représente environ 0,72 % de l'uranium naturel ?",
    ["L'uranium 235", "L'uranium 238 (constituant l'écrasante majorité du minerai naturel extrait)", "L'uranium 234", "L'uranium 233"]],

  ["What approximate total energy is liberated by the fission of a single Uranium-235 nucleus?",
    ["Approximately 200 MeV (with ~168 MeV carried as kinetic energy of fission fragments)", "Approximately 20 MeV (comparable to light element thermonuclear fusion reactions such as D-T)", "Approximately 2 MeV (comparable to typical radioactive beta decays)", "Approximately 2000 MeV (dominated by neutrino radiation energy)"],
    "Quelle quantité approximative d'énergie totale est libérée par la fission d'un unique noyau d'uranium 235 ?",
    ["Environ 200 MeV (dont ~168 MeV sous forme d'énergie cinétique des fragments de fission)", "Environ 20 MeV (énergie comparable aux réactions thermonucléaires de fusion légère comme D-T)", "Environ 2 MeV (énergie comparable aux désintégrations radioactives bêta usuelles)", "Environ 2 000 MeV (dominée par l'énergie emportée par les neutrinos)"]],

  ["Why is the mass distribution of fission fragments from thermal neutron fission of Uranium-235 asymmetric (a double-humped curve)?",
    ["Nuclear shell effects favor the formation of closed-shell magic fragment nuclei near mass numbers 95 and 134", "Centrifugal spinning of the compound nucleus splits fragments at the one-third radius point during scission", "Coulomb repulsion acts preferentially on odd-Z proton configurations", "The incident thermal neutron remains intact inside the lighter daughter fragment"],
    "Pourquoi la distribution des masses des fragments issus de la fission thermique de l'uranium 235 est-elle asymétrique (à deux bosses) ?",
    ["Les effets de couches nucléaires favorisent la formation de fragments proches de couches magiques stables (vers A = 95 et 134)", "La force centrifuge de rotation rapide du noyau composé scindant la gouttelette au tiers de son rayon lors de la rupture du col", "La répulsion de Coulomb repousse préférentiellement les nucléons de numéro atomique impair", "Le neutron thermique incident reste piégé préférentiellement dans le fragment le plus léger"]],

  ["What is the average number of prompt neutrons (nu) emitted per thermal fission event of Uranium-235?",
    ["Approximately 2.43 neutrons per fission", "Exactly 1.00 neutron per fission", "Approximately 6.02 neutrons per fission", "Approximately 0.50 neutrons per fission"],
    "Quel est le nombre moyen de neutrons prompts (nu) libérés lors de chaque fission thermique d'un noyau d'uranium 235 ?",
    ["Environ 2,43 neutrons par fission", "Exactement 1,00 neutron par fission", "Environ 6,02 neutrons par fission", "Environ 0,50 neutron par fission"]],

  ["What time scale characterizes the emission of prompt neutrons following scission of a fissioning nucleus?",
    ["Less than 10^-14 seconds after nuclear scission", "Approximately one to ten milliseconds after scission", "Several minutes during radioactive decay of daughter precursors", "Approximately twenty-four hours after fission event completion"],
    "Quelle échelle de temps caractérise l'émission des neutrons prompts consécutivement à la scission du noyau fissionné ?",
    ["Moins de 10^-14 seconde après la rupture du col de scission", "Environ une à dix millisecondes après la scission", "Plusieurs minutes lors de la décroissance radioactive des précurseurs", "Environ vingt-quatre heures après la fin de la réaction de fission"]],

  ["What fraction of total fission energy (~12 MeV per fission) is carried away by antineutrinos and cannot be recovered as useful thermal heat?",
    ["Approximately 5 percent (~10-12 MeV)", "Approximately 50 percent (~100 MeV)", "Zero percent (all neutrino energy is absorbed in the fuel rods)", "Approximately 25 percent (~50 MeV)"],
    "Quelle fraction de l'énergie totale de fission (~12 MeV par fission) est emportée par les antineutrinos sans pouvoir être récupérée sous forme de chaleur ?",
    ["Environ 5 % de l'énergie totale (~10-12 MeV)", "Environ 50 % de l'énergie totale (~100 MeV)", "Zéro pour cent (l'énergie des neutrinos étant absorbée par les gaines)", "Environ 25 % de l'énergie totale (~50 MeV)"]],

  ["What term defines the fission phenomenon where a nucleus splits into three fragments (typically two heavy fragments and an alpha particle)?",
    ["Ternary fission (occurring in about 1 in every 500 fission events)", "Binary symmetric scission splitting the nucleus into two fragments of identical mass", "Spallation cluster emission", "Photofission breakup"],
    "Quel terme désigne le mode de fission où le noyau se scinde en trois fragments (généralement deux fragments lourds et une particule alpha) ?",
    ["La fission ternaire (survenant dans environ 1 fission sur 500)", "La scission binaire symétrique divisant le noyau en deux fragments de masses rigoureusement identiques", "L'émission de cluster de spallation", "La fragmentation par photofission"]],

  // 51-60: Nuclear Chain Reaction & Criticality
  ["What dimensionless parameter, denoted k_eff, measures the ratio of neutrons produced in one generation to those lost in the preceding generation?",
    ["The effective multiplication factor (k_eff)", "The reactivity temperature coefficient measuring core temperature feedback", "The Doppler resonance integral", "The neutron moderation ratio"],
    "Quel paramètre sans dimension, noté k_eff, mesure le rapport entre le nombre de neutrons produits à une génération et ceux absorbés ou perdus à la précédente ?",
    ["Le facteur de multiplication effectif (k_eff)", "Le coefficient de réactivité thermique mesurant la contre-réaction du cœur", "L'intégrale de résonance Doppler", "Le rapport de modération neutronique"]],

  ["What criticality state is defined when k_eff is strictly equal to 1.0 (k_eff = 1)?",
    ["Critical (the nuclear chain reaction is self-sustaining at a steady, constant power level)", "Subcritical (the fission rate and reactor neutron population decrease exponentially to zero)", "Prompt supercritical (the reactor power rises exponentially on microsecond timescales)", "Supercritical (reactor power increases continuously without control rod action)"],
    "Quel état de criticité correspond à un facteur de multiplication effectif rigoureusement égal à 1 (k_eff = 1) ?",
    ["L'état critique (la réaction en chaîne est auto-entretenue à puissance stable et constante)", "L'état sous-critique (la réaction s'éteint et la population neutronique décroît vers zéro)", "L'état surcritique prompt (la puissance s'emballe sur une échelle de microsecondes)", "L'état surcritique retardé (la puissance augmente lentement sans intervention)"]],

  ["What classic formula expresses the infinite multiplication factor k_inf as the product of four neutron physics parameters (eta * epsilon * p * f)?",
    ["The four-factor formula (Fermi four-factor formula)", "The six-factor finite reactor formula", "The Bethe-Weizsäcker semi-empirical mass formula", "The Breit-Wigner multi-channel resonance equation"],
    "Quelle formule classique exprime le facteur de multiplication infini k_inf sous forme du produit de quatre facteurs physiques (eta * epsilon * p * f) ?",
    ["La formule des quatre facteurs de Fermi", "La formule des six facteurs pour réacteur fini", "La formule semi-empirique de masse de Bethe-Weizsäcker", "L'équation de résonance multicanaux de Breit-Wigner"]],

  ["What does the thermal reproduction factor eta represent in the four-factor formula for a nuclear fuel mixture?",
    ["The average number of fission neutrons produced per thermal neutron absorbed in the fuel material", "The probability that a fission neutron escapes resonance capture during slowing down in the moderator", "The ratio of fast fissions to total thermal fissions across uranium isotopes", "The fraction of thermal neutrons absorbed by fuel relative to all core materials"],
    "Que représente le facteur de reproduction thermique eta dans la formule des quatre facteurs pour un combustible nucléaire ?",
    ["Le nombre moyen de neutrons de fission émis par neutron thermique absorbé dans le combustible", "La probabilité pour un neutron d'échapper à la capture résonante lors du ralentissement dans le modérateur", "Le rapport entre fissions rapides et fissions thermiques globales", "La proportion de neutrons thermiques absorbés par le combustible par rapport aux structures"]],

  ["What factor p in the four-factor formula represents the probability that a fission neutron slows down to thermal energy without being captured in resonances?",
    ["The resonance escape probability (p)", "The fast fission factor (epsilon, accounting for fast fissions in U-238)", "The thermal utilization factor (f)", "The non-leakage probability (P_NL)"],
    "Quel facteur p de la formule des quatre facteurs représente la probabilité qu'un neutron rapide se thermalise sans être capturé par résonance ?",
    ["La probabilité d'échappement aux résonances (p)", "Le facteur de fission rapide (epsilon, intégrant les fissions rapides d'U-238)", "Le facteur d'utilisation thermique (f)", "La probabilité de non-fuite du réacteur (P_NL)"]],

  ["What role do delayed neutrons play in enabling the safe, mechanical control of commercial nuclear power reactors?",
    ["They increase the average neutron generation lifetime from microseconds to tens of milliseconds, making control rod adjustments possible", "They completely eliminate radioactive fission products from accumulating within the crystalline uranium dioxide fuel pellet matrix", "They prevent Uranium-238 from undergoing parasitic radiative capture reactions", "They convert all prompt gamma energy directly into thermal steam in primary loops"],
    "Quel rôle déterminant les neutrons retardés jouent-ils dans le pilotage et la sûreté des réacteurs nucléaires civils ?",
    ["Ils augmentent la durée de vie moyenne d'une génération de neutrons de la microseconde à plusieurs dixièmes de seconde", "Ils empêchent l'accumulation des produits de fission radioactifs dans la pastille d'oxyde au fil des cycles d'irradiation", "Ils suppriment totalement la capture parasite des neutrons rapides par l'uranium 238", "Ils convertissent instantanément les photons gamma prompts en vapeur thermique"]],

  ["What delayed neutron fraction beta characterizes thermal fission of Uranium-235 fuel?",
    ["Approximately 0.65 percent (beta ~ 0.0065)", "Approximately 6.5 percent (beta ~ 0.065)", "Approximately 50 percent (beta ~ 0.50)", "Zero percent (all fission neutrons are emitted promptly)"],
    "Quelle est la proportion de neutrons retardés beta émis lors de la fission thermique de l'uranium 235 ?",
    ["Environ 0,65 % de l'ensemble des neutrons émis (beta ~ 0,0065)", "Environ 6,5 % des neutrons émis (beta ~ 0,065)", "Environ 50 % des neutrons émis (beta ~ 0,50)", "Zéro pour cent (l'ensemble des neutrons étant émis de façon prompte)"]],

  ["What dangerous nuclear state occurs if reactivity rho equals or exceeds the delayed neutron fraction beta (rho >= beta or k_eff >= 1 + beta)?",
    ["Prompt criticality (the reactor is critical on prompt neutrons alone, causing uncontrollable power excursions)", "Delayed criticality (safe normal steady-state reactor operation governed by long-lived delayed neutron precursors)", "Subcritical source multiplication with decaying neutron fluxes", "Complete thermal shutdown via Doppler self-regulation"],
    "Quel état dangereux est atteint lorsque la réactivité rho devient égale ou supérieure à la fraction de neutrons retardés beta (rho >= beta) ?",
    ["La criticité prompte (le réacteur devenant critique sur les seuls neutrons prompts, entraînant une divergence incontrôlable)", "La criticité retardée (le régime de fonctionnement normal stabilisé du réacteur sous contrôle des neutrons retardés)", "La multiplication sous-critique avec flux neutronique décroissant", "L'arrêt automatique thermique par autorégulation Doppler"]],

  ["What unit of reactivity is defined such that one dollar equals the delayed neutron fraction beta ($1 = beta)?",
    ["The dollar (with cents representing one-hundredth of a dollar)", "The inhour (inverse hour unit of reactor period)", "The pcm (pour cent mille, equal to 10^-5 in reactivity Delta k / k)", "The milli-k (equal to 10^-3 in reactivity)"],
    "Quelle unité de réactivité est définie de telle sorte qu'un dollar correspond exactement à la fraction de neutrons retardés ($1 = beta) ?",
    ["Le dollar (et les cents, représentant un centième de dollar de réactivité)", "L'inhour (inverse d'heure mesurant la période du réacteur)", "Le pcm (pour cent mille, équivalant à 10^-5 en réactivité Delta k / k)", "Le milli-k (représentant une variation de réactivité de 10^-3)"]],

  ["What physical minimum mass of fissile material in a spherical geometry is required to sustain a nuclear chain reaction without external reflectors?",
    ["The bare critical mass (approximately 52 kg for U-235 and 10 kg for Pu-239)", "The subcritical inventory limit prescribed for enriched nuclear fuel transportation", "The stoichiometric enrichment fraction", "The maximum burnup loading charge"],
    "Quelle masse minimale de matière fissile de géométrie sphérique nue sans réflecteur permet d'atteindre la criticité ?",
    ["La masse critique nue (environ 52 kg pour l'uranium 235 et 10 kg pour le plutonium 239)", "La limite d'inventaire sous-critique de transport pour les assemblages de combustible enrichi", "La fraction d'enrichissement stœchiométrique minimale", "La charge maximale de combustible irradié en cuve"]],

  // 61-70: Neutron Moderation & Reactor Physics
  ["What is the primary physical function of a neutron moderator in a thermal nuclear power reactor?",
    ["To slow down fast fission neutrons (~2 MeV) to thermal energies (~0.025 eV) via repeated elastic collisions", "To absorb stray neutrons and terminate the chain reaction immediately during scrams and emergency shutdown trips", "To reflect thermal neutrons back into the core without energy loss", "To convert thermal neutrons into high-energy gamma rays for electricity"],
    "Quel est le rôle physique principal d'un modérateur de neutrons dans un réacteur nucléaire à neutrons thermiques ?",
    ["Ralentir les neutrons rapides de fission (~2 MeV) jusqu'au domaine thermique (~0,025 eV) par chocs élastiques", "Absorber les neutrons excédentaires pour stopper immédiatement la réaction lors d'un arrêt d'urgence du réacteur", "Réfléchir les neutrons vers le cœur sans aucune perte d'énergie cinétique", "Convertir les neutrons thermiques en photons gamma pour produire l'électricité"]],

  ["Why are light nuclei (such as hydrogen, deuterium, and carbon) the most effective neutron moderators?",
    ["Kinetic energy transfer in elastic collisions is maximized when the target mass is nearly equal to the neutron mass", "Light elements possess high thermal neutron absorption cross-sections that absorb excess fast neutrons with high efficiency", "Light nuclei undergo spontaneous fission when struck by fast neutrons", "Light nuclei emit multiple secondary neutrons through (n, 2n) reactions"],
    "Pourquoi les éléments de faible masse atomique (comme l'hydrogène, le deutérium et le carbone) sont-ils les meilleurs modérateurs ?",
    ["Le transfert d'énergie cinétique lors d'un choc élastique est maximal lorsque la cible a une masse proche de celle du projectile", "Les éléments légers possèdent de très fortes sections efficaces de capture neutronique absorbant les neutrons avec une efficacité maximale", "Les noyaux légers subissent une fission spontanée sous l'impact de neutrons rapides", "Les noyaux légers émettent systématiquement deux neutrons secondaires par réaction (n, 2n)"]],

  ["What substance serves as both coolant and moderator in the majority of commercial nuclear power reactors worldwide (LWRs)?",
    ["Light water (purified ordinary H2O under high pressure)", "Heavy water (deuterium oxide, D2O)", "High-purity nuclear-grade graphite", "Liquid sodium metal alloy (NaK)"],
    "Quelle substance assure à la fois le rôle de caloporteur et de modérateur dans la grande majorité des réacteurs mondiaux (REP/REB) ?",
    ["L'eau légère ordinaire purifiée (H2O sous haute pression)", "L'eau lourde (oxyde de deutérium, D2O)", "Le graphite de pureté nucléaire", "Le sodium liquide métallique fondu (alliage NaK)"]],

  ["Why can heavy water (D2O) reactors, such as Canada's CANDU reactors, operate using unenriched natural uranium as fuel?",
    ["Deuterium has an extraordinarily low neutron capture cross-section compared to ordinary hydrogen, preserving scarce thermal neutrons", "Deuterium undergoes spontaneous nuclear fission to supplement Uranium-235 fission", "Heavy water completely eliminates resonance capture in Uranium-238", "Heavy water accelerates fast neutrons to relativistic velocities"],
    "Pourquoi les réacteurs à eau lourde (comme la filière canadienne CANDU) peuvent-ils fonctionner avec de l'uranium naturel non enrichi ?",
    ["Le deutérium présente une section efficace de capture neutronique parasite extrêmement faible par rapport à l'hydrogène", "Le deutérium fissionne spontanément pour compléter les fissions de l'uranium 235", "L'eau lourde supprime totalement les résonances de capture dans l'uranium 238", "L'eau lourde accélère les neutrons rapides jusqu'à des vitesses relativistes"]],

  ["What kinetic energy characterizes thermal neutrons in thermal equilibrium with a moderator at room temperature (293 Kelvin)?",
    ["Approximately 0.025 electron-volts (corresponding to a speed of ~2200 meters per second)", "Approximately 2 million electron-volts (2 MeV)", "Approximately 100 thousand electron-volts (100 keV)", "Approximately 1.25 billion electron-volts (1.25 GeV)"],
    "Quelle est l'énergie cinétique moyenne des neutrons thermiques en équilibre thermique avec le modérateur à température ambiante (293 K) ?",
    ["Environ 0,025 électron-volt (correspondant à une vitesse de ~2 200 mètres par seconde)", "Environ 2 millions d'électron-volts (2 MeV)", "Environ 100 kilocycle-électron-volts (100 keV)", "Environ 1,25 milliard d'électron-volts (1,25 GeV)"]],

  ["What short-lived fission product has the highest known thermal neutron absorption cross-section (~2.6 million barns) and acts as a potent reactor poison?",
    ["Xenon-135 (produced directly and via decay of Iodine-135)", "Samarium-149 (accumulating as a stable poison)", "Cesium-137 (a long-lived volatile fission product)", "Krypton-85 (an inert noble gas fission product)"],
    "Quel produit de fission possède la section efficace d'absorption des neutrons thermiques la plus colossale (~2,6 millions de barns) et empoisonne le réacteur ?",
    ["Le xénon 135 (produit directement et par filiation de l'iode 135)", "Le samarium 149 (poison stable s'accumulant à long terme)", "Le césium 137 (produit de fission volatil à longue période)", "Le krypton 85 (gaz noble résiduel issu de la fission)"]],

  ["What operational challenge, known as the iodine pit or xenon pit, occurs after a nuclear reactor is shut down from high power?",
    ["Xenon-135 continues to build up from decaying Iodine-135 precursors without being burned out by neutron flux, preventing immediate restart", "Control rods become thermally fused to guide thimbles due to residual decay heat", "Primary water decomposes radiolytically into combustible hydrogen gas pockets", "Uranium fuel pellets expand radially and fracture surrounding zircaloy claddings"],
    "Quel phénomène d'empoisonnement temporaire (puits de xénon) empêche le redémarrage d'un réacteur arrêté après avoir fonctionné à forte puissance ?",
    ["Le xénon 135 s'accumule par décroissance de l'iode 135 sans être détruit par le flux de neutrons, bloquant la criticité", "Les barres de contrôle fondent sous l'effet de la puissance résiduelle dans les tubes guides", "L'eau primaire se dissocie par radiolyse en poches d'hydrogène explosif", "Les pastilles d'uranium se dilatent et fissurent les gaines en zircaloy"]],

  ["What stable fission product poison, formed by the beta decay of Promethium-149, possesses a large absorption cross-section of ~41000 barns?",
    ["Samarium-149", "Technetium-99", "Strontium-90", "Cadmium-113"],
    "Quel poison neutronique stable issu de la désintégration du prométhium 149 possède une section efficace d'absorption de ~41 000 barns ?",
    ["Le samarium 149", "Le technétium 99", "Le strontium 90", "Le cadmium 113"]],

  ["What logarithmic variable, defined as u = ln(E0 / E), measures the fractional energy loss of a neutron as it slows down in a moderator?",
    ["Neutron lethargy (u)", "Geometric buckling (B^2)", "Moderation thermal ratio (MR)", "Diffusion length (L)"],
    "Quelle variable logarithmique, définie par u = ln(E0 / E), quantifie la perte relative d'énergie d'un neutron lors de son ralentissement ?",
    ["La léthargie du neutron (u)", "Le laplacien géométrique du cœur (B^2)", "Le rapport de modération thermique (MR)", "La longueur de diffusion neutronique (L)"]],

  ["What coefficient of reactivity measures the change in reactor reactivity caused by the formation of steam voids in the liquid coolant?",
    ["The void coefficient of reactivity (negative in PWRs and BWRs for inherent stability)", "The moderator temperature coefficient of reactivity", "The isothermal power defect coefficient", "The Doppler fuel resonance reactivity coefficient"],
    "Quel coefficient de réactivité quantifie la variation de réactivité consécutive à l'apparition de bulles de vapeur dans le caloporteur ?",
    ["Le coefficient de vide de réactivité (négatif dans les REP et REB pour garantir la stabilité)", "Le coefficient de température du modérateur", "Le coefficient de puissance isotherme global", "Le coefficient Doppler de combustible nucléaire"]],

  // 71-80: Nuclear Reactor Technologies & Fuel Cycles
  ["Which commercial reactor design maintains cooling water at high pressure (~155 bar) to prevent boiling in the reactor pressure vessel?",
    ["Pressurized Water Reactors (PWRs, transferring heat to a secondary steam loop via steam generators)", "Boiling Water Reactors (BWRs, boiling coolant directly in the reactor vessel)", "High-Temperature Gas-Cooled Reactors (HTGRs, cooled by helium gas)", "Liquid Metal Fast Breeder Reactors (LMFBRs, cooled by liquid sodium)"],
    "Quelle filière de réacteurs maintient l'eau à très haute pression (~155 bars) pour empêcher l'ébullition dans la cuve du réacteur ?",
    ["Les réacteurs à eau pressurisée (REP ou PWR, transférant la chaleur à un circuit secondaire via des générateurs de vapeur)", "Les réacteurs à eau bouillante (REB ou BWR, produisant la vapeur directement dans la cuve)", "Les réacteurs à haute température refroidis au gaz hélium (HTGR)", "Les réacteurs à neutrons rapides refroidis au sodium liquide (RNR-Na)"]],

  ["What commercial reactor type allows cooling water to boil directly inside the reactor core, sending steam directly to the turbine?",
    ["Boiling Water Reactors (BWRs, featuring a single direct primary steam cycle)", "Pressurized Water Reactors (PWRs, featuring dual primary and secondary loops)", "Gas-Cooled Heavy Water Moderated Reactors (GCHWRs)", "Molten Salt Thorium Breeder Reactors (LFTRs)"],
    "Quel type de réacteur civil permet l'ébullition directe de l'eau dans le cœur pour alimenter directement la turbine en vapeur ?",
    ["Les réacteurs à eau bouillante (REB ou BWR, fonctionnant en cycle direct simple)", "Les réacteurs à eau pressurisée (REP ou PWR, à circuits primaire et secondaire séparés)", "Les réacteurs à eau lourde refroidis au gaz carbonique", "Les réacteurs à sels fondus au thorium en cycle liquide"]],

  ["What type of nuclear reactor operates without a moderator, relying on fast neutrons to breed fissile Plutonium-239 from Uranium-238?",
    ["Fast Breeder Reactors (FBRs, typically using liquid sodium as high-conductivity coolant)", "Thermal CANDU natural uranium reactors", "Advanced Gas-Cooled graphite reactors (AGRs)", "Small Modular Molten Salt pebble bed reactors"],
    "Quel type de réacteur fonctionne sans modérateur en utilisant des neutrons rapides pour régénérer du plutonium 239 à partir d'uranium 238 ?",
    ["Les réacteurs à neutrons rapides surgénérateurs (RNR, utilisant le sodium liquide comme caloporteur)", "Les réacteurs thermiques CANDU à uranium naturel", "Les réacteurs avancés refroidis au gaz carbonique (AGR)", "Les petits réacteurs modulaires à sels fondus et lit de boulets"]],

  ["What robust ceramic fuel form, consisting of a microscopic uranium kernel coated in carbon and silicon carbide layers, withstands extreme temperatures without melting?",
    ["TRISO fuel particles (Tristructural-isotropic coated fuel particles)", "MOX mixed oxide ceramic sintered pellets", "Uranium metal alloy slug elements", "Plate-type aluminum dispersion fuel assemblies"],
    "Quel combustible céramique ultrarésistant, formé d'un noyau d'uranium enrobé de couches de carbone et carbure de silicium, résiste à plus de 1600 °C ?",
    ["Les particules de combustible TRISO (Tristructural-isotropic)", "Les pastilles frittées de combustible d'oxydes mixtes MOX", "Les barres de combustible métallique d'uranium allié", "Les plaques de dispersion d'uranium enrichi en matrice aluminium"]],

  ["What gas isotope separation technology uses rotating cylindrical rotors at ultra-high speeds to enrich Uranium-235 based on centrifugal mass differences?",
    ["Gas centrifuge enrichment (using uranium hexafluoride gas, UF6)", "Gaseous thermal diffusion through porous metallic barrier membranes", "Laser isotope separation using tunable atomic vapor lasers (AVLIS)", "Electromagnetic isotope separation calutron mass spectrometry"],
    "Quel procédé d'enrichissement sépare les isotopes d'uranium à l'aide de rotors cylindriques tournant à très haute vitesse ?",
    ["L'ultracentrifugation gazeuse (utilisant l'hexafluorure d'uranium gazeux, UF6)", "La diffusion gazeuse à travers des barrières métalliques poreuses", "La séparation isotopique par laser sur vapeur atomique (AVLIS/SILVA)", "La séparation électromagnétique par spectrométrie de masse (calutron)"]],

  ["What nuclear fuel type recycles plutonium recovered from spent fuel reprocessing mixed with depleted uranium oxide?",
    ["MOX fuel (Mixed Oxide fuel, typically containing ~5-10% Plutonium oxide and 90-95% Uranium oxide)", "LEU plus enriched uranium oxide fuel", "Enriched thorium carbide kernel fuel", "Synthetic metallic actinide alloy fuel"],
    "Quel combustible recycle le plutonium issu du retraitement des combustibles usés mélangé à de l'oxyde d'uranium appauvri ?",
    ["Le combustible MOX (combustible d'oxydes mixtes, contenant ~5 à 10 % de PuO2 et le reste en UO2)", "Le combustible LEU enrichi d'oxyde d'uranium pur", "Le combustible au carbure de thorium enrichi", "Le combustible métallique aux actinides de transmutation"]],

  ["What metallic alloy, prized for its low thermal neutron absorption cross-section and corrosion resistance, serves as fuel rod cladding in LWRs?",
    ["Zirconium alloys (Zircaloy-2, Zircaloy-4, or M5)", "Austenitic stainless steel alloys (AISI 304L or 316L)", "Nickel-based superalloys (Inconel 600 or 718)", "Titanium-aluminum structural alloys"],
    "Quel alliage métallique, remarquable pour sa faible capture des neutrons et sa résistance à la corrosion, constitue la gaine des crayons de combustible ?",
    ["Les alliages de zirconium (Zircaloy-2, Zircaloy-4 ou M5)", "Les aciers inoxydables austénitiques (AISI 304L ou 316L)", "Les superalliages base nickel (Inconel 600 ou 718)", "Les alliages titane-aluminium de structure aérospatiale"]],

  ["What dangerous exothermic chemical reaction occurs at high temperatures (>1200°C) between steam and zircaloy fuel cladding during loss-of-coolant accidents?",
    ["The zirconium-water reaction (Zr + 2 H2O -> ZrO2 + 2 H2), producing flammable hydrogen gas and explosive risks", "Radiolytic water decomposition into hydroxyl free radicals", "The Sabatier catalytic hydrogenation of carbon monoxide", "Thermite oxidation of uranium dioxide fuel pellets"],
    "Quelle réaction exothermique dangereuse se déclenche à haute température (>1200 °C) entre la vapeur d'eau et les gaines de zirconium lors d'un accident ?",
    ["La réaction zirconium-vapeur (Zr + 2 H2O -> ZrO2 + 2 H2), produisant de l'hydrogène gazeux inflammable et explosif", "La radiolyse de l'eau en radicaux libres hydroxyles", "La méthanation catalytique de Sabatier du monoxyde de carbone", "L'oxydation thermitique des pastilles de dioxyde d'uranium"]],

  ["What Russian pressurized water reactor design, designated VVER, utilizes hexagonal fuel assemblies and horizontal steam generators?",
    ["VVER (Vodo-Vodyanoi Energetichesky Reaktor)", "RBMK (Reaktor Bolshoy Moshchnosti Kanalny)", "BN-800 fast sodium-cooled reactor", "EGP-6 graphite moderated boiling reactor"],
    "Quel réacteur russe à eau sous pression (VVER) utilise des assemblages de combustible hexagonaux et des générateurs de vapeur horizontaux ?",
    ["Le réacteur VVER (Vodo-Vodyanoï Energetitcheski Reaktor)", "Le réacteur RBMK (Reaktor Bolchoï Mochtchnosti Kanalny)", "Le réacteur BN-800 à neutrons rapides au sodium", "Le réacteur EGP-6 modéré au graphite à eau bouillante"]],

  ["What catastrophic nuclear reactor design vulnerability contributed directly to the Chernobyl disaster in RBMK reactors in 1986?",
    ["A large positive void coefficient of reactivity coupled with positive scram control rod tip graphite displacers", "Loss of secondary cooling in steam generators during station blackout", "Sudden rupture of the thick prestressed concrete containment dome", "Hydrogen detonation within the outer biological shield water tank"],
    "Quelle faille majeure de conception du réacteur RBMK a causé l'explosion de Tchernobyl en 1986 lors de l'arrêt d'urgence ?",
    ["Un fort coefficient de vide positif combiné à l'effet d'insertion positive de réactivité par les embouts de graphite des barres", "La perte totale du refroidissement secondaire des générateurs de vapeur", "La rupture brutale du dôme de confinement en béton précontraint", "Une détonation d'hydrogène dans la piscine de désactivation biologique"]],

  // 81-90: Nuclear Waste, Reprocessing & Radiation Protection
  ["What industrial chemical solvent extraction process, developed in 1949, separates uranium and plutonium from spent nuclear fuel dissolution solutions?",
    ["The PUREX process (Plutonium Uranium Reduction Extraction using tri-butyl phosphate in kerosene)", "The pyroprocessing electrorefining molten salt method", "The fluoride volatility gaseous distillation method", "The ion-exchange chromatographic column chromatography method"],
    "Quel procédé chimique industriel d'extraction par solvant (PUREX) sépare l'uranium et le plutonium des produits de fission des combustibles usés ?",
    ["Le procédé PUREX (Plutonium Uranium Reduction Extraction utilisant le tributylphosphate dans du kérosène)", "L'électroraffinage pyrométallurgique en milieu de sels fondus", "Le procédé de fluoration par distillation fractionnée d'hexafluorures", "La chromatographie d'échange d'ions en colonnes d'élution liquide"]],

  ["What long-lived transuranic elements, including neptunium, americium, and curium, dominate the radiotoxicity of nuclear waste after thousands of years?",
    ["Minor actinides (neptunium-237, americium-241, and curium-244)", "Short-lived noble fission gases (xenon and krypton)", "Structural cladding activation products (cobalt-60 and nickel-63)", "Light element neutron capture isotopes (tritium and carbon-14)"],
    "Quels actinides mineurs transuraniens dominent la radiotoxicité résiduelle à long terme des combustibles usés après la disparition des produits de fission usuels ?",
    ["Les actinides mineurs (neptunium 237, américium 241 et curium 244)", "Les gaz de fission nobles à courte vie (xénon et krypton)", "Les produits d'activation des gaines et structures (cobalt 60 et nickel 63)", "Les produits de capture sur éléments légers (tritium et carbone 14)"]],

  ["What matrix material is standardly used for vitrification of high-level liquid nuclear waste to ensure long-term geological containment?",
    ["Borosilicate glass (cast into stainless steel containment canisters)", "Ordinary Portland hydraulic concrete mortar", "Bitumen asphalt emulsion matrix blocks", "Solidified synthetic paraffin wax matrices"],
    "Quelle matrice minérale est universellement employée pour la vitrification des déchets de haute activité afin de garantir leur confinement géologique ?",
    ["Le verre borosilicaté (coulé dans des conteneurs en acier inoxydable)", "Le mortier de béton hydraulique ordinaire de ciment Portland", "Le bitume sous forme d'émulsion d'enrobage asphalte", "La cire de paraffine synthétique polymérisée"]],

  ["What deep underground permanent repository design excavates stable clay, granite, or salt rock formations to isolate high-level nuclear waste for millennia?",
    ["A deep geological repository (such as Onkalo in Finland or Cigéo in France)", "A sub-seabed sediment injection borehole facility", "An Antarctic continental ice sheet storage vault", "An unshielded surface dry cask storage pad installation"],
    "Quel concept de stockage définitif isole les déchets radioactifs de haute activité dans des formations géologiques stables profondes ?",
    ["Un stockage géologique profond (comme Onkalo en Finlande ou Cigéo en France)", "Une installation d'injection dans les sédiments sous-marins profonds", "Un puits de stockage sous la calotte glaciaire antarctique", "Une aire d'entreposage de surface en conteneurs à sec"]],

  ["What SI unit measures absorbed radiation dose, defined as one Joule of ionizing radiation energy deposited per kilogram of matter?",
    ["The Gray (1 Gy = 1 J/kg)", "The Sievert (1 Sv = equivalent biological dose)", "The Roentgen (1 R = ionization charge per unit air mass)", "The Rad (1 rad = 100 ergs per gram)"],
    "Quelle unité du Système International mesure la dose absorbée de rayonnement, correspondant à un joule déposé par kilogramme de matière ?",
    ["Le Gray (1 Gy = 1 J/kg)", "Le Sievert (1 Sv = dose équivalente biologique)", "Le Rœntgen (1 R = charge ionisée par kilogramme d'air)", "Le Rad (1 rad = 100 ergs déposés par gramme)"]],

  ["What SI unit measures biological equivalent and effective radiation dose, weighting absorbed dose by radiation type and tissue sensitivity?",
    ["The Sievert (1 Sv = Gy * w_R * w_T)", "The Gray (measuring purely physical absorbed energy)", "The Rem (Roentgen equivalent man)", "The Curie (measuring disintegration frequency)"],
    "Quelle unité du Système International mesure la dose équivalente et efficace biologique en pondérant l'énergie déposée selon la nocivité du rayonnement ?",
    ["Le Sievert (1 Sv = Gy * w_R * w_T)", "Le Gray (mesurant l'énergie physique brute déposée)", "Le Rem (Roentgen equivalent man, ancienne unité)", "Le Curie (mesurant le taux de désintégration de la source)"]],

  ["What fundamental radiation protection guiding principle dictates that exposures must be kept As Low As Reasonably Achievable?",
    ["The ALARA principle", "The precautionary absolute zero threshold rule", "The hormesis stimulation exposure theorem", "The linear energy transfer saturation criterion"],
    "Quel principe fondamental de la radioprotection stipule que les expositions doivent être maintenues aussi basses que raisonnablement possible ?",
    ["Le principe ALARA (As Low As Reasonably Achievable)", "La règle du seuil d'exposition nulle absolue", "Le théorème de stimulation par hormèse radiologique", "Le critère de saturation de transfert linéique d'énergie"]],

  ["What radiation detector uses a gas-filled chamber operated at high voltage where a single ionizing event triggers an avalanche discharge across the entire tube?",
    ["A Geiger-Müller counter (operating in the Geiger discharge region)", "An ionization chamber (measuring primary ion pairs without amplification)", "A proportional counter (amplifying charge proportional to deposited energy)", "A scintillation crystal detector coupled to a photomultiplier"],
    "Quel détecteur à gaz fonctionne sous une haute tension telle qu'une seule particule ionisante déclenche une avalanche d'ionisation totale dans tout le tube ?",
    ["Le compteur Geiger-Müller (fonctionnant dans le palier de Geiger)", "La chambre d'ionisation (mesurant les charges primaires sans amplification)", "Le compteur proportionnel (amplifiant la charge proportionnellement à l'énergie)", "Le détecteur à scintillation couplé à un photomultiplicateur"]],

  ["What high-resolution gamma-ray spectrometer crystal requires continuous cryogenic cooling with liquid nitrogen to minimize electronic thermal noise?",
    ["High-Purity Germanium (HPGe) semiconductor detectors", "Sodium iodide doped with thallium (NaI(Tl)) scintillators", "Silicon surface barrier semiconductor alpha detectors", "Plastic scintillator polyvinyltoluene slabs"],
    "Quel détecteur semi-conducteur à très haute résolution en énergie pour spectrométrie gamma exige un refroidissement cryogénique à l'azote liquide ?",
    ["Le détecteur au germanium hyperpur (HPGe)", "Le scintillateur à l'iodure de sodium dopé au thallium (NaI(Tl))", "Le détecteur à barrière de surface au silicium pour particules alpha", "Le scintillateur plastique en plaque de polyvinyltoluène"]],

  ["Which material provides the most effective personal shielding against high-energy external gamma and X-radiation due to its high density and atomic number?",
    ["Lead (high density and high Z = 82)", "Paraffin wax with high hydrogen atom density", "Borated polyethylene plastic sheets", "Light aluminum alloy shielding plates"],
    "Quel matériau offre la protection la plus compacte contre les rayons gamma et X externes grâce à sa densité élevée et son numéro atomique ?",
    ["Le plomb (masse volumique élevée et numéro atomique Z = 82)", "La paraffine riche en atomes d'hydrogène ralentisseurs", "Le polyéthylène boré arrêtant les neutrons lents", "L'aluminium léger absorbant les électrons bêta"]],

  // 91-100: Nuclear Fusion & Stellar Nucleosynthesis
  ["What electrostatic barrier, created by the repulsive force between positively charged nuclei, must be overcome to achieve thermonuclear fusion?",
    ["The Coulomb barrier", "The Meissner diamagnetic barrier", "The Chandrasekhar gravitational barrier", "The Schottky metal-semiconductor barrier"],
    "Quelle barrière électrostatique résultant de la répulsion des charges positives des noyaux doit être franchie pour amorcer la fusion thermonucléaire ?",
    ["La barrière de Coulomb (barrière coulombienne)", "La barrière diamagnétique de Meissner", "La limite gravitationnelle de Chandrasekhar", "La barrière de potentiel de Schottky"]],

  ["What criterion, formulated by John D. Lawson in 1955, defines the minimum product of plasma density and confinement time required for fusion ignition?",
    ["The Lawson criterion (n * tau_E >= threshold f(T))", "The Betz aerodynamic rotor capture limit", "The Chandrasekhar white dwarf mass limit", "The Eddington radiation accretion luminosity limit"],
    "Quel critère énoncé par John D. Lawson en 1955 fixe le produit minimal densité-temps de confinement pour obtenir le bilan énergétique positif en fusion ?",
    ["Le critère de Lawson (n * tau_E >= f(T))", "La limite aérodynamique de Betz pour les hélices", "La masse limite de Chandrasekhar des naines blanches", "La limite de luminosité d'accrétion d'Eddington"]],

  ["Which thermonuclear fusion reaction possesses the largest cross-section at the lowest achievable plasma temperatures (~100-150 million Kelvin)?",
    ["The Deuterium-Tritium reaction (D + T -> 4He + n + 17.6 MeV)", "The Deuterium-Deuterium reaction (D + D -> 3He + n or T + p)", "The Proton-Proton chain reaction (p + p -> d + e+ + nu_e)", "The Carbon-Nitrogen-Oxygen cycle (CNO catalytic cycle)"],
    "Quelle réaction thermonucléaire présente la section efficace la plus élevée aux températures de plasma les plus accessibles (~100 à 150 millions de degrés) ?",
    ["La réaction deutérium-tritium (D + T -> 4He + n + 17,6 MeV)", "La réaction deutérium-deutérium (D + D -> 3He + n ou T + p)", "La chaîne proton-proton (p + p -> d + e+ + nu_e)", "Le cycle catalytique carbone-azote-oxygène (cycle CNO)"]],

  ["What magnetic confinement fusion device, invented in the Soviet Union by Igor Tamm and Andrei Sakharov, uses a helical field inside a torus?",
    ["A tokamak (such as JET, TFTR, or ITER)", "A stellarator with external non-planar magnetic coils", "A magnetic mirror open-ended magnetic bottle", "A dense plasma focus coaxial accelerator"],
    "Quel réacteur de fusion par confinement magnétique toroïdal, conçu en URSS par Tamm et Sakharov, crée un champ hélicoïdal par courant induit dans le plasma ?",
    ["Un tokamak (comme JET, TFTR ou ITER)", "Un stellarator à bobines torsadées non planes sans courant plasma", "Une bouteille magnétique à miroirs ouverts", "Un canon à striction axiale de plasma dense (dense plasma focus)"]],

  ["What approach to controlled fusion uses arrays of high-power pulsed lasers to implode small cryogenic spherical fuel pellets?",
    ["Inertial Confinement Fusion (ICF, as demonstrated at the National Ignition Facility, NIF)", "Magnetic Confinement Fusion in toroidal tokamaks", "Electrostatic Inertial Confinement in Farnsworth fusors", "Muon-catalyzed cold fusion in liquid hydrogen targets"],
    "Quelle approche de la fusion contrôlée utilise des lasers pulsés ultra-puissants pour comprimer des microbilles sphériques de combustible ?",
    ["La fusion par confinement inertiel (FCI, démontrée au National Ignition Facility, NIF)", "La fusion par confinement magnétique dans des tokamaks toroïdaux", "Le confinement électrostatique inertiel dans des fuseurs de Farnsworth", "La fusion froide catalysée par des muons en milieu cryogénique"]],

  ["What primary nuclear fusion reaction sequence powers main-sequence stars with masses comparable to or smaller than our Sun?",
    ["The proton-proton chain reaction (p-p chain, converting 4 protons into Helium-4)", "The Carbon-Nitrogen-Oxygen (CNO) catalytic cycle", "The triple-alpha reaction fusing three helium nuclei into carbon", "The neon burning photodisintegration sequence"],
    "Quelle chaîne principale de réactions de fusion thermonucléaire alimente les étoiles de la séquence principale de masse similaire ou inférieure au Soleil ?",
    ["La chaîne proton-proton (chaîne p-p, transformant 4 protons en hélium 4)", "Le cycle catalytique carbone-azote-oxygène (cycle CNO)", "La réaction triple-alpha fusionnant trois noyaux d'hélium en carbone", "La séquence de combustion du néon par photodésintégration"]],

  ["What catalytic thermonuclear fusion cycle dominates hydrogen burning in massive stars with core temperatures exceeding ~17 million Kelvin?",
    ["The Carbon-Nitrogen-Oxygen (CNO) cycle", "The proton-proton chain branch I", "The primordial Big Bang nucleosynthesis cascade", "The silicon photodisintegration burning sequence"],
    "Quel cycle catalytique de fusion domine la combustion de l'hydrogène dans les étoiles massives dont la température centrale dépasse 17 millions de degrés ?",
    ["Le cycle CNO (carbone-azote-oxygène)", "La branche I de la chaîne proton-proton directe", "La nucléosynthèse primordiale issue du Big Bang", "La séquence de fusion et photodésintégration du silicium"]],

  ["What nuclear fusion process fuses three alpha particles (Helium-4 nuclei) into Carbon-12 via a resonant excited state in red giant stars?",
    ["The triple-alpha process (facilitated by the Hoyle resonant state in Carbon-12)", "The carbon-burning alpha ladder reaction", "The deuterium burning bottleneck bypass", "The photofission helium-burning cascade"],
    "Quel processus de fusion combine trois particules alpha (hélium 4) pour former un noyau de carbone 12 dans les étoiles géantes rouges ?",
    ["Le processus triple-alpha (facilité par l'état de résonance prédit par Fred Hoyle)", "La réaction en échelle de fusion directe du carbone", "Le franchissement du goulot d'étranglement du deutérium", "La cascade de photodésintégration de l'hélium"]],

  ["What slow neutron capture process in asymptotic giant branch stars synthesizes approximately half of the atomic elements heavier than iron?",
    ["The s-process (slow neutron capture nucleosynthesis)", "The r-process (rapid neutron capture during kilonovae)", "The p-process (photodisintegration proton capture)", "The rp-process (rapid proton capture in X-ray bursts)"],
    "Quel processus de capture lente de neutrons dans les étoiles géantes synthétise environ la moitié des éléments plus lourds que le fer ?",
    ["Le processus s (capture lente de neutrons ou slow process)", "Le processus r (capture rapide lors de fusions d'étoiles à neutrons)", "Le processus p (capture radiative de protons et photodésintégration)", "Le processus rp (capture rapide de protons lors des sursauts X)"]],

  ["What explosive rapid neutron capture process during neutron star mergers (kilonovae) and core-collapse supernovae synthesizes gold and uranium?",
    ["The r-process (rapid neutron capture where neutron capture rate exceeds beta decay rates)", "The s-process occurring in asymptotic giant branch atmospheres", "The triple-alpha resonant helium fusion chain", "The proton-proton branch III fusion cascade"],
    "Quel processus explosif de capture neutronique rapide lors des kilonovae produit les éléments les plus lourds comme l'or et l'uranium ?",
    ["Le processus r (capture neutronique rapide où l'absorption surpasse la désintégration bêta)", "Le processus s opérant dans l'atmosphère des étoiles géantes de la branche asymptotique", "La chaîne de fusion résonante de l'hélium triple-alpha", "La cascade de fusion de la branche III proton-proton"]],
];

// Invariant tests
if (Q.length !== 100) throw new Error(`Expected 100 questions, got ${Q.length}`);

const seenEn = new Set();
const seenFr = new Set();
const upper = /^\p{Lu}/u;

for (let i = 0; i < Q.length; i++) {
  const [en, eo, fr, fo] = Q[i];
  if (!en || !fr) throw new Error(`Q${i + 1}: missing inquiry`);
  if (!Array.isArray(eo) || eo.length !== 4) throw new Error(`Q${i + 1}: EN options must have length 4`);
  if (!Array.isArray(fo) || fo.length !== 4) throw new Error(`Q${i + 1}: FR options must have length 4`);
  if (new Set(eo).size !== 4) throw new Error(`Q${i + 1}: duplicate EN options`);
  if (new Set(fo).size !== 4) throw new Error(`Q${i + 1}: duplicate FR options`);
  for (const opt of eo) {
    if (!upper.test(opt)) throw new Error(`Q${i + 1}: EN option '${opt}' not capitalized`);
  }
  for (const opt of fo) {
    if (!upper.test(opt)) throw new Error(`Q${i + 1}: FR option '${opt}' not capitalized`);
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
  name: 'Nuclear Physics & Atomic Fission',
  nameFr: 'Physique Nucléaire et Fission Atomique',
  slug: SLUG,
  category: 'science',
  tags: ['physics', 'nuclear'],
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

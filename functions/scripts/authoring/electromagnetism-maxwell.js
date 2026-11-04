const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'electromagnetism-and-maxwell-equations';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Section 1: Electrostatics (Q1 - Q15) ---
  ["According to Coulomb's law, how does the electrostatic force between two point charges vary with the distance between them?",
    ["Inversely proportional to the square of the distance", "Inversely proportional to the cube of the distance", "Directly proportional to the separation distance", "Linearly decreasing with the separation distance between the charges"],
    "Selon la loi de Coulomb, comment la force électrostatique entre deux charges ponctuelles varie-t-elle avec la distance qui les sépare ?",
    ["Inversement proportionnelle au carré de la distance", "Inversement proportionnelle au cube de la distance", "Directement proportionnelle à la distance", "Linéairement décroissante avec la distance séparant les deux charges"]],

  ["What physical constant represents the capability of a vacuum to permit electric field lines, denoted as epsilon nought?",
    ["The permittivity of free space", "The magnetic permeability of vacuum", "The characteristic impedance of space", "The electric susceptibility of a dielectric"],
    "Quelle constante physique, notée epsilon zéro, caractérise la réponse diélectrique du vide sous l'effet d'un champ électrique ?",
    ["La permittivité du vide", "La perméabilité magnétique du vide", "L'impédance caractéristique de l'espace", "La susceptibilité électrique d'un diélectrique"]],

  ["By convention, what direction do electric field lines follow around isolated static charges?",
    ["Radially outward from positive charges and inward toward negative charges", "Radially inward toward positive charges and outward from negative charges", "Circular closed loops circulating clockwise around positive charges", "Parallel trajectories connecting adjacent charges regardless of sign"],
    "Par convention, quelle direction suivent les lignes de champ électrique autour de charges statiques isolées ?",
    ["Radiales sortantes depuis les charges positives et rentrantes vers les négatives", "Radiales rentrantes vers les charges positives et sortantes des négatives", "Des boucles fermées circulaires tournant dans le sens horaire", "Des trajectoires parallèles reliant les charges adjacentes sans distinction de signe"]],

  ["What geometric angle is always formed between electric field lines and equipotential surfaces in electrostatics?",
    ["Right angles of ninety degrees", "Parallel alignments of zero degrees", "Tangential angles of forty-five degrees", "Variable angles determined by local charge density"],
    "Quel angle géométrique est systématiquement formé entre les lignes de champ électrique et les surfaces équipotentielles en électrostatique ?",
    ["Des angles droits de quatre-vingt-dix degrés", "Des alignements parallèles de zéro degré", "Des angles tangentiels de quarante-cinq degrés", "Des angles variables déterminés par la densité de charge"]],

  ["What does the electrostatic potential at a given point in space represent physically?",
    ["The electric potential energy per unit positive charge placed at that location", "The total electrostatic force exerted on an arbitrary neutral dipole", "The flux of electric field passing through a closed surrounding surface", "The mechanical power required to accelerate an electron to the speed of light"],
    "Que représente physiquement le potentiel électrostatique en un point donné de l'espace ?",
    ["L'énergie potentielle électrostatique par unité de charge positive", "La force électrostatique totale exercée sur un dipôle neutre quelconque", "Le flux du champ électrique traversant une surface fermée environnante", "La puissance mécanique nécessaire pour accélérer un électron à la vitesse de la lumière"]],

  ["Why is the static electric field classified mathematically as a conservative vector field?",
    ["The line integral of the field around any closed loop is zero", "The field strength remains strictly uniform across all spatial regions", "The field lines cannot penetrate through dielectric insulating media", "The potential energy increases continuously along every trajectory"],
    "Pourquoi le champ électrique statique est-il mathématiquement classé comme un champ conservatif ?",
    ["La circulation du champ le long de tout contour fermé est rigoureusement nulle", "L'intensité du champ demeure rigoureusement uniforme dans tout l'espace", "Les lignes de champ ne peuvent pas pénétrer dans les milieux diélectriques", "L'énergie potentielle augmente de façon continue le long de chaque trajectoire"]],

  ["According to Gauss's law for electricity, what is the total electric flux passing through any closed Gaussian surface equal to?",
    ["The net enclosed electric charge divided by the permittivity of free space", "The total volume enclosed multiplied by the magnetic permeability", "The total surface area multiplied by the external electric potential gradient", "The rate of change of the enclosed magnetic field over time"],
    "D'après le théorème de Gauss pour l'électricité, à quoi le flux électrique total à travers une surface fermée est-il égal ?",
    ["La charge électrique nette contenue divisée par la permittivité du vide", "Le volume total délimité multiplié par la perméabilité magnétique", "L'aire totale de la surface multipliée par le gradient de potentiel externe", "Le taux de variation temporelle du champ magnétique englobé"]],

  ["What is the electrostatic field strength inside the empty cavity of a hollow conductor in electrostatic equilibrium?",
    ["Exactly zero everywhere within the cavity regardless of outer charge", "Uniform and equal to the field strength measured on the exterior surface", "Inversely proportional to the internal radius of the conducting shell", "Concentrated intensely at the geometric center of the cavity"],
    "Quelle est l'intensité du champ électrostatique à l'intérieur de la cavité vide d'un conducteur à l'équilibre électrostatique ?",
    ["Rigoureusement nulle partout dans la cavité quelle que soit la charge externe", "Uniforme et égale à l'intensité mesurée sur la surface externe", "Inversement proportionnelle au rayon interne de l'enveloppe conductrice", "Concentrée intensément au centre géométrique exact de la cavité"]],

  ["What protective physical phenomenon shields sensitive electronics inside a continuous metallic enclosure from external static fields?",
    ["The Faraday cage effect", "The Meissner-Ochsenfeld effect", "The Zeeman splitting effect", "The Peltier thermoelectric effect"],
    "Quel phénomène physique protège les équipements électroniques à l'intérieur d'une enceinte métallique continue contre les champs statiques externes ?",
    ["L'effet de cage de Faraday", "L'effet Meissner-Ochsenfeld", "L'effet de décomposition Zeeman", "L'effet thermoélectrique Peltier"]],

  ["Where does all net excess electrical charge reside on an isolated conducting object in electrostatic equilibrium?",
    ["Exclusively on the outer surface of the conductor", "Concentrated at the geometric center of the object", "Distributed uniformly throughout the bulk volume", "Oscillating between the inner and outer boundaries"],
    "Où réside l'intégralité de la charge électrique excédentaire sur un conducteur isolé à l'équilibre électrostatique ?",
    ["Exclusivement sur la surface externe du conducteur", "Concentrée au centre géométrique de l'objet", "Répartie uniformément dans l'ensemble du volume intérieur", "En oscillation entre les parois internes et externes"]],

  ["Why is the electric field exceptionally intense near sharp tips and needle points on a charged metallic conductor?",
    ["The surface charge density reaches its maximum where the radius of curvature is smallest", "The local capacitance drops to zero at sharp geometric protrusions", "The potential difference across corners exceeds the total voltage of the external supply", "Free electrons become immobile and accumulate due to surface friction"],
    "Pourquoi le champ électrique est-il particulièrement intense près des pointes acérées d'un conducteur métallique chargé ?",
    ["La densité surfacique de charge est maximale là où le rayon de courbure est minimal", "La capacité locale s'annule complètement au niveau des arêtes vives", "La différence de potentiel aux pointes dépasse la tension délivrée par le générateur", "Les électrons libres deviennent immobiles et s'accumulent par frottement"]],

  ["How is the electric dipole moment vector mathematically defined for two opposite charges of magnitude q separated by displacement d?",
    ["The product of charge magnitude q and displacement vector d directed from negative to positive", "The ratio of charge magnitude q divided by distance d pointing from positive to negative", "The scalar product of the two charges divided by their separation distance", "The vector cross product of charge and velocity along the dipole axis"],
    "Comment le moment dipolaire électrique est-il défini pour deux charges opposées de valeur q séparées par un déplacement d ?",
    ["Le produit de la charge q par le vecteur d orienté de la charge négative vers la positive", "Le rapport de la charge q divisé par le vecteur d dirigé du pôle positif vers le négatif", "Le produit scalaire des deux charges divisé par la distance qui les sépare", "Le produit vectoriel de la charge et de la vitesse le long de l'axe dipolaire"]],

  ["What mechanical torque is experienced by an electric dipole with moment p placed in a uniform external electric field E?",
    ["The vector cross product of p and E", "The scalar dot product of p and E", "The gradient of the scalar potential along the dipole", "The curl of the electric field evaluated at the center"],
    "Quel couple mécanique subit un dipôle électrique de moment p placé dans un champ électrique externe uniforme E ?",
    ["Le produit vectoriel de p et de E", "Le produit scalaire de p et de E", "Le gradient du potentiel scalaire le long du dipôle", "Le rotationnel du champ électrique évalué au centre"]],

  ["At what spatial orientation relative to a uniform electric field does an electric dipole achieve its minimum potential energy?",
    ["Aligned parallel to the direction of the electric field", "Oriented antiparallel to the electric field lines", "Perpendicular at ninety degrees to the field lines", "Inverted at an angle of one hundred and thirty-five degrees"],
    "Dans quelle orientation par rapport à un champ électrique uniforme un dipôle électrique atteint-il son énergie potentielle minimale ?",
    ["Aligné parallèlement à la direction du champ électrique", "Orienté de manière antiparallèle aux lignes de champ", "Perpendiculaire à quatre-vingt-dix degrés des lignes de champ", "Incliné selon un angle de cent trente-cinq degrés"]],

  ["How is the electrostatic field vector mathematically related to the scalar potential function V?",
    ["The negative gradient of the scalar potential", "The positive divergence of the scalar potential", "The Laplacian of the scalar potential squared", "The curl of the scalar potential vector field"],
    "Comment le vecteur champ électrostatique est-il mathématiquement relié au potentiel scalaire V ?",
    ["Le gradient négatif du potentiel scalaire", "La divergence positive du potentiel scalaire", "Le laplacien du potentiel scalaire au carré", "Le rotationnel du champ de potentiel scalaire"]],

  // --- Section 2: Magnetostatics (Q16 - Q28) ---
  ["What fundamental physical law calculates the magnetic field generated by an infinitesimal segment of electric current?",
    ["The Biot-Savart law", "Coulomb's electrostatic law", "The Stefan-Boltzmann radiation law", "Ohm's empirical law of conduction"],
    "Quelle loi physique fondamentale permet de calculer le champ magnétique engendré par un élément infinitésimal de courant électrique ?",
    ["La loi de Biot-Savart", "La loi électrostatique de Coulomb", "La loi de rayonnement de Stefan-Boltzmann", "La loi empirique d'Ohm sur la conduction"]],

  ["What fundamental geometric characteristic distinguishes magnetic field lines from electrostatic field lines?",
    ["Magnetic field lines always form continuous closed loops without endpoints", "Magnetic field lines terminate abruptly on neutral metallic conductors", "Magnetic field lines diverge radially outward to infinity from single points", "Magnetic field lines can cross each other perpendicularly in static fields"],
    "Quelle caractéristique géométrique fondamentale distingue les lignes de champ magnétique des lignes de champ électrostatique ?",
    ["Les lignes de champ magnétique forment des boucles fermées sans extrémités", "Les lignes de champ magnétique se terminent sur des conducteurs métalliques neutres", "Les lignes de champ magnétique divergent radialement vers l'infini depuis des points uniques", "Les lignes de champ magnétique peuvent se croiser perpendiculairement en régime statique"]],

  ["What does the Maxwell equation stating that the divergence of magnetic field B equals zero physically imply?",
    ["Isolated magnetic monopoles do not exist in classical electromagnetism", "Electric charges cannot move in the presence of a magnetic field", "The magnetic field exerts zero net translational force on neutral atomic dipoles", "Magnetic materials possess infinite relative magnetic permeability"],
    "Que traduit physiquement l'équation de Maxwell affirmant que la divergence du champ magnétique B est nulle ?",
    ["Les monopôles magnétiques isolés n'existent pas en électromagnétisme classique", "Les charges électriques ne peuvent pas se déplacer dans un champ magnétique", "Le champ magnétique n'exerce aucune force de translation nette sur les dipôles neutres", "Les matériaux magnétiques possèdent une perméabilité magnétique relative infinie"]],

  ["What does the line integral of magnetic field B around a closed loop equal in magnetostatics according to Ampère's circuital law?",
    ["The permeability of free space multiplied by the total enclosed electric current", "The permittivity of free space divided by the total enclosed static electric charge", "The rate of change of electric flux passing through the loop area", "Zero regardless of the electrical currents passing through the contour"],
    "À quoi la circulation du champ magnétique B le long d'un contour fermé est-elle égale en magnétostatique selon le théorème d'Ampère ?",
    ["La perméabilité du vide multipliée par le courant électrique total enlacé", "La permittivité du vide divisée par la charge électrique statique totale contenue", "Le taux de variation du flux électrique traversant la surface du contour", "Zéro quels que soient les courants électriques traversant le contour"]],

  ["How does the magnetic field magnitude produced by an infinitely long straight wire carrying current I vary with radial distance r?",
    ["Inversely proportional to radial distance r", "Inversely proportional to the square of radial distance r", "Directly proportional to the square of radial distance r", "Exponentially decaying with radial distance r"],
    "Comment l'intensité du champ magnétique créé par un fil rectiligne infini parcouru par un courant I varie-t-elle avec la distance radiale r ?",
    ["Inversement proportionnelle à la distance radiale r", "Inversement proportionnelle au carré de la distance radiale r", "Directement proportionnelle au carré de la distance radiale r", "Décroissante de façon exponentielle avec la distance radiale r"]],

  ["What formula gives the magnetic field strength inside an ideal infinitely long solenoid with n turns per unit length carrying current I?",
    ["The product of vacuum permeability, turn density n, and current I", "The product of vacuum permittivity, total length, and current squared", "The current I divided by two pi times the coil radius", "The permeability of vacuum divided by turn density n squared"],
    "Quelle formule donne l'intensité du champ magnétique dans un solénoïde idéal infini de n spires par unité de longueur parcouru par un courant I ?",
    ["Le produit de la perméabilité du vide par la densité de spires n et le courant I", "Le produit de la permittivité du vide par la longueur totale et le courant au carré", "L'intensité I divisée par deux pi multiplié par le rayon de la bobine", "La perméabilité du vide divisée par le carré de la densité de spires n"]],

  ["What type of force is exerted between two parallel conductors carrying electric currents flowing in the same direction?",
    ["An attractive magnetic force drawing them together", "A repulsive magnetic force pushing them apart", "A purely rotational mechanical torque with no net attraction", "Zero net force because electric charges remain balanced"],
    "Quel type de force s'exerce entre deux conducteurs parallèles parcourus par des courants électriques de même sens ?",
    ["Une force magnétique attractive qui les rapproche", "Une force magnétique répulsive qui les écarte", "Un couple mécanique purement rotatif sans attraction nette", "Une force nette nulle car les charges électriques restent équilibrées"]],

  ["How is the magnetic dipole moment m of a flat planar coil of area A carrying electric current I calculated?",
    ["The product of electric current I and area vector A", "The ratio of electric current I divided by area A", "The product of current squared and magnetic permeability", "The line integral of current along the coil perimeter"],
    "Comment calcule-t-on le moment dipolaire magnétique m d'une spire plane d'aire A parcourue par un courant électrique I ?",
    ["Le produit du courant électrique I par le vecteur aire A", "Le rapport du courant électrique I divisé par l'aire A", "Le produit du carré du courant par la perméabilité magnétique", "La circulation du courant le long du périmètre de la spire"]],

  ["In an ideal toroidal solenoid with tightly wound turns, what is the magnetic field strength outside the toroid?",
    ["Essentially zero outside the circular ring winding", "Equal to the peak internal magnetic flux density", "Inversely proportional to the square root of distance", "Uniformly distributed throughout all surrounding space"],
    "Dans un tore magnétique idéal aux spires jointives régulières, quelle est l'intensité du champ magnétique à l'extérieur du tore ?",
    ["Pratiquement nulle en dehors de l'anneau bobiné", "Égale à la valeur maximale observée au cœur du noyau", "Inversement proportionnelle à la racine carrée de la distance", "Uniformément répartie dans tout l'espace environnant"]],

  ["What formula gives the mechanical torque acting on a magnetic dipole moment m placed in a uniform magnetic field B?",
    ["The vector cross product of m and B", "The scalar dot product of m and B", "The vector cross product of B and electric field E", "The negative gradient of magnetic scalar potential"],
    "Quelle formule donne le couple mécanique agissant sur un dipôle magnétique de moment m placé dans un champ magnétique uniforme B ?",
    ["Le produit vectoriel de m et de B", "Le produit scalaire de m et de B", "Le produit vectoriel de B et du champ électrique E", "Le gradient négatif du potentiel scalaire magnétique"]],

  ["How is the potential energy U of a magnetic dipole moment m in an external magnetic field B calculated?",
    ["The negative dot product of m and B", "The magnitude of the cross product of m and B", "The product of m, B, and the speed of light", "The divergence of the dipole moment vector"],
    "Comment calcule-t-on l'énergie potentielle U d'un dipôle magnétique de moment m dans un champ magnétique externe B ?",
    ["L'opposé du produit scalaire de m et de B", "La norme du produit vectoriel de m et de B", "Le produit de m, de B et de la vitesse de la lumière", "La divergence du vecteur moment dipolaire"]],

  ["What is the derived SI unit for magnetic flux density B?",
    ["The tesla", "The henry", "The weber", "The farad"],
    "Quelle est l'unité dérivée du Système international pour l'induction magnétique ou densité de flux B ?",
    ["Le tesla", "Le henry", "Le weber", "Le farad"]],

  ["What is the derived SI unit of magnetic flux, defined as one tesla multiplied by one square metre?",
    ["The weber", "The tesla", "The siemens", "The coulomb"],
    "Quelle est l'unité dérivée du Système international du flux magnétique, équivalente à un tesla multiplié par un mètre carré ?",
    ["Le weber", "Le tesla", "Le siemens", "Le coulomb"]],

  // --- Section 3: Electromagnetic Induction (Q29 - Q42) ---
  ["What fundamental physical law states that the induced electromotive force in a circuit equals the negative time rate of change of magnetic flux?",
    ["Faraday's law of induction", "Ampère's circuital law", "Gauss's electrostatic law", "The Wiedemann-Franz law"],
    "Quelle loi physique fondamentale stipule que la force électromotrice induite dans un circuit est égale à l'opposé de la dérivée temporelle du flux magnétique ?",
    ["La loi d'induction de Faraday", "Le théorème d'Ampère", "Le théorème électrostatique de Gauss", "La loi de Wiedemann-Franz"]],

  ["According to Lenz's law, what direction does an induced electric current follow when magnetic flux changes through a circuit?",
    ["A direction whose magnetic field opposes the change in magnetic flux that produced it", "A direction whose self-generated field continuously amplifies the original magnetic disturbance", "Always clockwise when viewed along the direction of the magnetic field", "A direction that minimizes the total ohmic resistance of the conducting loop"],
    "Selon la loi de Lenz, quelle direction suit un courant électrique induit lors d'une variation de flux magnétique dans un circuit ?",
    ["Une direction dont le champ magnétique s'oppose à la variation de flux qui lui a donné naissance", "Une direction dont le champ propre amplifie continuellement la variation initiale du champ magnétique", "Toujours dans le sens horaire lorsqu'on regarde dans la direction du champ magnétique", "Une direction qui minimise la résistance ohmique totale de la boucle conductrice"]],

  ["Which fundamental conservation law underlies Lenz's law, preventing self-sustaining runaway currents from emerging from induction?",
    ["The conservation of energy", "The conservation of electric charge", "The principle of wave-particle duality", "The Heisenberg uncertainty principle"],
    "Quelle loi fondamentale de conservation sous-tend la loi de Lenz, interdisant l'apparition de courants perpétuels par induction ?",
    ["La conservation de l'énergie", "La conservation de la charge électrique", "Le principe de dualité onde-corpuscule", "Le principe d'incertitude de Heisenberg"]],

  ["What term describes the circulating electric currents induced inside bulk conducting masses subjected to changing magnetic fields?",
    ["Eddy currents", "Displacement currents", "Thermoelectric currents", "Quantum tunneling currents"],
    "Comment nomme-t-on les boucles de courant induites au sein de pièces conductrices massives soumises à un flux magnétique variable ?",
    ["Les courants de Foucault", "Les courants de déplacement", "Les courants thermoélectriques", "Les courants d'effet tunnel quantique"]],

  ["Why are alternating current transformer cores fabricated from laminated iron sheets coated with electrical insulation?",
    ["To suppress parasitic energy dissipation caused by circulating eddy currents", "To increase the overall capacitive reactance of the transformer windings", "To prevent magnetic flux saturation at high alternating frequencies", "To reduce the structural acoustic vibrations and hum of the entire metallic assembly"],
    "Pourquoi les noyaux de transformateurs à courant alternatif sont-ils constitués de tôles d'acier feuilletées et isolées ?",
    ["Pour supprimer les pertes d'énergie parasites causées par les courants de Foucault", "Pour augmenter la réactance capacitive globale des enroulements du transformateur", "Pour empêcher la saturation du flux magnétique aux fréquences alternatives élevées", "Pour atténuer les vibrations acoustiques structurales et le bourdonnement du transformateur"]],

  ["How do electromagnetic induction braking systems generate stopping force without physical contact or mechanical wear?",
    ["Eddy currents induced in a spinning metallic disc produce magnetic forces opposing rotation", "High-voltage electrostatic discharges repel magnetic coils mounted along the track", "Intense magnetic fields accelerate relativistic electron beams directly into the air", "Superconducting magnets reverse the polarity of the train's electrical power grid"],
    "Comment les systèmes de freinage par induction électromagnétique créent-ils un ralentissement sans contact ni usure mécanique ?",
    ["Les courants de Foucault induits dans un disque conducteur créent des forces magnétiques de freinage", "Des décharges électrostatiques à haute tension repoussent des bobines montées sur la voie", "Des champs magnétiques intenses projettent des faisceaux d'électrons relativistes dans l'air", "Des aimants supraconducteurs inversent la polarité du réseau électrique du train"]],

  ["In what fundamental way does an electric field induced by a changing magnetic field differ from an electrostatic field?",
    ["Its line integral around a closed loop is non-zero, making it non-conservative", "It exerts forces only on neutral particles rather than electrical charges", "It is incapable of propagating through empty space or dielectric media", "Its field lines diverge exclusively outward from regions of high electric potential"],
    "En quoi le champ électrique induit par un champ magnétique variable diffère-t-il fondamentalement d'un champ électrostatique ?",
    ["Sa circulation le long d'un contour fermé est non nulle, le rendant non conservatif", "Il n'exerce de forces que sur les particules neutres et non sur les charges", "Il est incapable de se propager à travers le vide ou les milieux diélectriques", "Ses lignes de champ divergent exclusivement depuis les zones de fort potentiel électrique"]],

  ["What electrical property describes a circuit element's tendency to oppose changes in the electric current passing through it?",
    ["Self-inductance", "Electrical conductance", "Dielectric permittivity", "Electric admittance"],
    "Quelle grandeur électrique caractérise l'opposition d'un composant aux variations du courant qui le traverse ?",
    ["L'auto-inductance", "La conductance électrique", "La permittivité diélectrique", "L'admittance électrique"]],

  ["What formula gives the back electromotive force generated across an inductor of inductance L experiencing current rate of change di/dt?",
    ["Minus L multiplied by di/dt", "Plus L divided by di/dt", "Minus one half of L times current squared", "Inductance L multiplied by magnetic flux"],
    "Quelle formule donne la force contre-électromotrice développée aux bornes d'une bobine d'inductance L subissant une variation de courant di/dt ?",
    ["Moins L multiplié par di/dt", "L divisé par di/dt", "Moins un demi de L multiplié par le courant au carré", "L'inductance L multipliée par le flux magnétique"]],

  ["How much magnetic potential energy is stored in the magnetic field of an inductor of inductance L carrying steady current I?",
    ["One half of inductance L multiplied by the square of current I", "Inductance L multiplied by the square root of current I", "Two times inductance L multiplied by the terminal voltage", "One half of inductance L divided by current I"],
    "Quelle quantité d'énergie potentielle magnétique est stockée dans le champ d'une bobine d'inductance L parcourue par un courant I ?",
    ["Un demi de l'inductance L multiplié par le carré du courant I", "L'inductance L multipliée par la racine carrée du courant I", "Deux fois l'inductance L multipliée par la tension aux bornes", "Un demi de l'inductance L divisé par le courant I"]],

  ["What is the SI unit of electrical inductance, named after the American physicist who discovered self-induction?",
    ["The henry", "The tesla", "The weber", "The farad"],
    "Quelle est l'unité SI de l'inductance électrique, nommée d'après le physicien américain découvreur de l'auto-induction ?",
    ["Le henry", "Le tesla", "Le weber", "Le farad"]],

  ["What parameter quantifies the electromotive force induced in one electrical circuit by a time-varying current in an adjacent circuit?",
    ["Mutual inductance", "Magnetic coercivity", "Dielectric susceptibility", "Surface impedance"],
    "Quel paramètre quantifie la force électromotrice induite dans un circuit électrique par la variation du courant dans un circuit voisin ?",
    ["L'inductance mutuelle", "La coercitivité magnétique", "La susceptibilité diélectrique", "L'impédance de surface"]],

  ["In an ideal electrical transformer with primary turns Np and secondary turns Ns, what is the ratio of secondary voltage Vs to primary voltage Vp?",
    ["The ratio of secondary turns Ns divided by primary turns Np", "The ratio of primary turns Np divided by secondary turns Ns", "The square root of the ratio of primary turns to secondary turns", "The product of primary winding turns and secondary winding turns"],
    "Dans un transformateur électrique idéal comportant Np spires primaires et Ns spires secondaires, quel est le rapport de tension Vs sur Vp ?",
    ["Le rapport du nombre de spires secondaires Ns sur les spires primaires Np", "Le rapport du nombre de spires primaires Np sur les spires secondaires Ns", "La racine carrée du rapport des spires primaires sur les spires secondaires", "Le produit du nombre de spires primaires par les spires secondaires"]],

  ["Under ideal conditions with zero power losses, what happens to the output current of a step-up transformer when output voltage is tripled?",
    ["The output current is reduced to one third of its initial value", "The output current is tripled along with the secondary voltage", "The output current remains strictly constant regardless of voltage", "The output current increases by a factor of nine times"],
    "Dans des conditions idéales sans perte de puissance, qu'advient-il du courant de sortie d'un transformateur élévateur si la tension est triplée ?",
    ["Le courant de sortie est réduit au tiers de sa valeur initiale", "Le courant de sortie est triplé en même temps que la tension secondaire", "Le courant de sortie reste strictement constant quelle que soit la tension", "Le courant de sortie augmente d'un facteur neuf"]],

  // --- Section 4: Maxwell's Equations & Wave Equation (Q43 - Q58) ---
  ["What physical inconsistency in Ampère's circuital law prompted James Clerk Maxwell to modify the equation in the 1860s?",
    ["It violated the conservation of electric charge during the charging of a capacitor", "It predicted that magnetic monopoles would emit visible light in a vacuum", "It contradicted Newton's third law of motion for stationary point charges", "It yielded infinite electric potential at the metallic plates of a chemical battery"],
    "Quelle incohérence physique dans le théorème d'Ampère a poussé James Clerk Maxwell à modifier cette équation dans les années 1860 ?",
    ["Il violait la conservation de la charge électrique lors de la charge d'un condensateur", "Il prédisait que les monopôles magnétiques devaient émettre de la lumière dans le vide", "Il contredisait la troisième loi de Newton pour des charges ponctuelles stationnaires", "Il produisait un potentiel électrique infini sur les armatures d'une pile chimique"]],

  ["What crucial term did Maxwell introduce into Ampère's circuital law to account for time-varying electric displacement fields?",
    ["The displacement current", "The polarization current", "The magnetizing current", "The eddy conduction current"],
    "Quel terme fondamental Maxwell a-t-il introduit dans le théorème d'Ampère pour tenir compte des variations du champ électrique ?",
    ["Le courant de déplacement", "Le courant de polarisation", "Le courant d'aimantation", "Le courant de conduction de Foucault"]],

  ["In differential form, what does the curl of magnetic field B equal in empty vacuum according to the Ampère-Maxwell law?",
    ["The product of permeability and permittivity multiplied by the time derivative of electric field E", "The negative time derivative of the electric displacement vector field", "The Laplacian of the magnetic scalar potential vector in free space", "Zero because there are no free electric conduction currents in a vacuum at all"],
    "Sous forme différentielle, à quoi le rotationnel du champ magnétique B est-il égal dans le vide selon la loi d'Ampère-Maxwell ?",
    ["Le produit de la perméabilité et de la permittivité par la dérivée temporelle du champ électrique", "L'opposé de la dérivée temporelle du vecteur champ de déplacement électrique", "Le laplacien du vecteur potentiel scalaire magnétique dans le vide", "Zéro en raison de l'absence totale de courants de conduction électrique libres dans le vide parfait"]],

  ["What differential Maxwell equation expresses the fact that a changing magnetic field induces a circulating electric field?",
    ["The curl of electric field E equals minus the time derivative of magnetic field B", "The divergence of electric field E equals the magnetic charge density", "The curl of electric field E equals the magnetic vector potential A in radiation gauge", "The gradient of electric field E equals the divergence of magnetic field B"],
    "Quelle équation différentielle de Maxwell exprime qu'un champ magnétique variable engendre un champ électrique tourbillonnaire ?",
    ["Le rotationnel du champ électrique E est égal à l'opposé de la dérivée temporelle de B", "La divergence du champ électrique E est égale à la densité de charge magnétique", "Le rotationnel du champ électrique E est égal au potentiel vecteur magnétique A dans la jauge de Lorentz", "Le gradient du champ électrique E est égal à la divergence du champ magnétique B"]],

  ["How many fundamental partial differential equations constitute the standard modern Heaviside formulation of Maxwell's equations?",
    ["Four equations", "Eight equations", "Twelve equations", "Twenty equations"],
    "Combien d'équations aux dérivées partielles fondamentales composent la formulation moderne standard des équations de Maxwell par Heaviside ?",
    ["Quatre équations", "Huit équations", "Douze équations", "Vingt équations"]],

  ["In differential form, what does Gauss's law specify as the divergence of electric displacement field D in a dielectric medium?",
    ["The free electric charge volume density", "The total bound polarization charge density", "The rate of change of magnetic flux density", "Zero in all non-conducting material media"],
    "Sous forme différentielle, que vaut la divergence du vecteur déplacement électrique D selon le théorème de Gauss dans un diélectrique ?",
    ["La densité volumique de charges électriques libres", "La densité totale de charges de polarisation liée", "Le taux de variation de l'induction magnétique", "Zéro dans tous les milieux matériels non conducteurs"]],

  ["By taking the curl of Faraday's law and substituting the Ampère-Maxwell law in free space, what wave equation is derived?",
    ["The classical electromagnetic wave equation for electric and magnetic fields", "The non-relativistic Schrödinger wave equation for massive matter particles", "The relativistic Dirac equation describing spin-half fermionic fields", "The Navier-Stokes equations governing incompressible viscous fluid motion"],
    "En prenant le rotationnel de la loi de Faraday et en substituant la loi d'Ampère-Maxwell dans le vide, quelle équation d'onde obtient-on ?",
    ["L'équation d'onde électromagnétique classique pour les champs E et B", "L'équation d'onde non relativiste de Schrödinger pour les particules matérielles", "L'équation relativiste de Dirac décrivant les champs fermioniques de spin demi", "Les équations de Navier-Stokes régissant les fluides visqueux incompressibles"]],

  ["How did Maxwell express the propagation speed of electromagnetic waves in a vacuum using electric and magnetic constants?",
    ["One divided by the square root of the product of vacuum permeability and vacuum permittivity", "The square root of vacuum permeability divided by vacuum permittivity", "The direct product of vacuum permeability and vacuum permittivity", "Vacuum permittivity divided by the square of vacuum permeability"],
    "Comment Maxwell a-t-il exprimé la vitesse de propagation des ondes électromagnétiques dans le vide à partir des constantes physiques ?",
    ["Un divisé par la racine carrée du produit de la perméabilité et de la permittivité du vide", "La racine carrée de la perméabilité du vide divisée par la permittivité du vide", "Le produit direct de la perméabilité du vide par la permittivité du vide", "La permittivité du vide divisée par le carré de la perméabilité du vide"]],

  ["Why are electromagnetic waves propagating through free space characterized as transverse waves?",
    ["Both electric and magnetic field vectors oscillate perpendicularly to the direction of propagation", "Wave amplitudes decay transversely across the advancing planar wavefront", "The wave requires a transverse mechanical medium to transmit oscillation energy", "The electric field oscillates along the direction of propagation while the magnetic field is static"],
    "Pourquoi les ondes électromagnétiques se propageant dans le vide sont-elles qualifiées d'ondes transversales ?",
    ["Les vecteurs champ électrique et champ magnétique oscillent perpendiculairement à la direction de propagation", "L'amplitude de l'onde s'atténue transversalement sur le front d'onde plan", "L'onde nécessite un support mécanique transversal pour propager son énergie", "Le champ électrique oscille selon la trajectoire de l'onde tandis que le magnétique est statique"]],

  ["In a linearly polarized electromagnetic plane wave traveling in vacuum, what is the phase relationship between fields E and B?",
    ["They are in phase, attaining their maxima and minima at identical instants in time", "They are ninety degrees out of phase, with one field lagging a quarter cycle behind", "They oscillate in complete phase opposition separated by one hundred eighty degrees", "They maintain a forty-five degree phase shift caused by vacuum dispersion"],
    "Dans une onde plane électromagnétique polarisée rectilignement dans le vide, quel est le déphasage entre les champs E et B ?",
    ["Ils sont en phase, atteignant simultanément leurs valeurs maximales et minimales", "Ils sont déphasés d'un quart de période, soit quatre-vingt-dix degrés", "Ils oscillent en opposition de phase complète à cent quatre-vingts degrés", "Ils présentent un déphasage permanent de quarante-cinq degrés par dispersion"]],

  ["What is the ratio of electric field amplitude E0 to magnetic field amplitude B0 in a vacuum electromagnetic plane wave?",
    ["The speed of light in vacuum c", "The square of the speed of light c squared", "The characteristic impedance of free space", "The Planck constant divided by electron charge"],
    "Quel est le rapport de l'amplitude du champ électrique E0 sur celle du champ magnétique B0 dans une onde plane dans le vide ?",
    ["La vitesse de la lumière dans le vide c", "Le carré de la vitesse de la lumière c au carré", "L'impédance caractéristique du vide spatial", "La constante de Planck divisée par la charge de l'électron"]],

  ["What is the approximate numerical value of the characteristic impedance of free space Z0?",
    ["About three hundred and seventy-seven ohms", "Exactly fifty ohms", "About one thousand two hundred ohms", "About one ohm"],
    "Quelle est la valeur numérique approximative de l'impédance caractéristique du vide Z0 ?",
    ["Environ trois cent soixante-dix-sept ohms", "Exactement cinquante ohms", "Environ mille deux cents ohms", "Environ un ohm"]],

  ["What fundamental physical conservation law does the charge continuity equation express mathematically in differential form?",
    ["The local conservation of electric charge", "The conservation of linear momentum in collisions", "The conservation of magnetic flux across boundaries", "The invariance of rest mass under Lorentz boosts"],
    "Quelle loi de conservation fondamentale l'équation de continuité de la charge exprime-t-elle sous forme différentielle ?",
    ["La conservation locale de la charge électrique", "La conservation de la quantité de mouvement linéaire", "La conservation du flux magnétique à travers les parois", "L'invariance de la masse au repos sous transformation de Lorentz"]],

  ["What symmetry principle allows electromagnetic potentials V and A to undergo gauge transformations without altering observable fields?",
    ["Gauge invariance", "Chiral symmetry", "Parity conservation", "Time reversal symmetry"],
    "Quel principe de symétrie permet aux potentiels scalaire V et vecteur A de subir des transformations de jauge sans modifier les champs physiques ?",
    ["L'invariance de jauge", "La symétrie chirale", "La conservation de la parité", "La symétrie par renversement du temps"]],

  ["Why must the electromagnetic potentials produced by time-dependent charge distributions be evaluated using retarded time?",
    ["Electromagnetic disturbances travel at the finite speed of light c", "Moving charges experience continuous mass dilation over time", "Static field lines undergo mechanical friction in the vacuum", "Gravitational curvature delays incoming spherical wavefronts"],
    "Pourquoi les potentiels électromagnétiques créés par des charges dépendantes du temps doivent-ils être calculés au temps retardé ?",
    ["Les perturbations électromagnétiques se propagent à la vitesse finie de la lumière c", "Les charges en mouvement subissent une dilatation temporelle de masse", "Les lignes de champ statique subissent un frottement mécanique dans le vide", "La courbure gravitationnelle retarde les fronts d'onde sphériques incidents"]],

  ["In a non-magnetic insulating dielectric material with refractive index n, what is the propagation speed of an electromagnetic wave?",
    ["The speed of light in vacuum c divided by refractive index n", "The speed of light in vacuum c multiplied by refractive index n", "The speed of light in vacuum c unchanged by the medium", "The speed of light in vacuum c divided by refractive index n squared"],
    "Dans un diélectrique isolant non magnétique d'indice de réfraction n, quelle est la vitesse de propagation d'une onde électromagnétique ?",
    ["La vitesse de la lumière dans le vide c divisée par l'indice de réfraction n", "La vitesse de la lumière dans le vide c multipliée par l'indice de réfraction n", "La vitesse de la lumière dans le vide c inchangée par le milieu", "La vitesse de la lumière dans le vide c divisée par l'indice n au carré"]],

  // --- Section 5: Lorentz Force & Charges in Fields (Q59 - Q70) ---
  ["What comprehensive formula describes the total electromagnetic force F acting on a charge q moving with velocity v in fields E and B?",
    ["Charge q multiplied by the sum of electric field E and the vector cross product of velocity v and magnetic field B", "Charge q multiplied by the difference between electric field E and magnetic field B", "Mass m multiplied by the divergence of electric field E and vector potential A", "Charge q multiplied by the scalar dot product of velocity vector v and magnetic field B"],
    "Quelle formule complète décrit la force électromagnétique totale F subie par une charge q animée d'une vitesse v dans les champs E et B ?",
    ["La charge q multipliée par la somme du champ électrique E et du produit vectoriel de v par B", "La charge q multipliée par la différence entre le champ électrique E et le champ B", "La masse m multipliée par la divergence du champ électrique E et du potentiel A", "La charge q multipliée par le produit scalaire du vecteur vitesse v et du champ B"]],

  ["How much mechanical work does a static magnetic field perform on an isolated moving charged particle?",
    ["Zero work because the magnetic force is always perpendicular to velocity", "Positive work equal to the magnetic flux enclosed by the orbit", "Work equal to the relativistic kinetic energy of the moving charge", "Negative work causing continuous deceleration toward rest"],
    "Quel travail mécanique un champ magnétique statique fournit-il sur une particule chargée isolée en mouvement ?",
    ["Un travail nul car la force magnétique est perpendiculaire à la vitesse", "Un travail positif égal au flux magnétique enlacé par l'orbite", "Un travail égal à l'énergie cinétique relativiste de la charge en mouvement", "Un travail négatif causant une décélération continue jusqu'à l'arrêt"]],

  ["How does the cyclotron frequency of a non-relativistic charged particle in a uniform magnetic field depend on its orbital speed?",
    ["It is independent of both the particle's speed and orbital radius", "Directly proportional to the square of orbital speed", "Inversely proportional to orbital speed", "Linearly increasing with the particle kinetic energy"],
    "Comment la fréquence cyclotronique d'une particule chargée non relativiste dans un champ magnétique uniforme dépend-elle de sa vitesse ?",
    ["Elle est indépendante à la fois de la vitesse et du rayon de l'orbite", "Directement proportionnelle au carré de la vitesse orbitale", "Inversement proportionnelle à la vitesse orbitale", "Linéairement croissante avec l'énergie cinétique de la particule"]],

  ["What happens to the gyroradius of a charged particle orbiting in a uniform magnetic field if its momentum is doubled?",
    ["The gyroradius doubles in size", "The gyroradius is reduced by half", "The gyroradius quadruples in size", "The gyroradius remains completely unaffected"],
    "Qu'advient-il du rayon de Larmor d'une particule chargée orbitant dans un champ magnétique uniforme si sa quantité de mouvement double ?",
    ["Le rayon de Larmor double", "Le rayon de Larmor est divisé par deux", "Le rayon de Larmor est quadruplé", "Le rayon de Larmor demeure inchangé"]],

  ["What geometric path does a charged particle follow in a uniform magnetic field if its velocity has components both parallel and perpendicular to B?",
    ["A helical trajectory winding along the magnetic field lines", "A planar parabolic arc falling toward the ground", "A straight line trajectory unaffected by the magnetic field", "An expanding logarithmic spiral terminating at infinity"],
    "Quelle trajectoire géométrique une particule chargée suit-elle dans un champ magnétique uniforme si sa vitesse possède des composantes parallèle et perpendiculaire à B ?",
    ["Une trajectoire hélicoïdale enroulée le long des lignes de champ", "Une parabole plane s'incurvant vers le sol", "Une ligne droite rectiligne insensible au champ magnétique", "Une spirale logarithmique s'étendant à l'infini"]],

  ["In a Wien velocity selector with crossed perpendicular E and B fields, which charged particles travel straight through without deflection?",
    ["Particles whose speed equals electric field magnitude E divided by magnetic field magnitude B", "Particles whose kinetic energy matches the potential difference between plates", "Particles whose charge-to-mass ratio equals the speed of light in vacuum", "Particles carrying zero net electric charge regardless of velocity"],
    "Dans un sélecteur de vitesse de Wien à champs E et B croisés perpendiculaires, quelles particules le traversent en ligne droite sans déviation ?",
    ["Les particules dont la vitesse est égale au rapport de l'intensité de E sur celle de B", "Les particules dont l'énergie cinétique compense exactement la tension des plaques", "Les particules dont le rapport charge sur masse est égal à la vitesse de la lumière", "Les particules de charge électrique nulle quelle que soit leur vitesse"]],

  ["What physical effect creates a transverse potential difference across a current-carrying conductor placed in a perpendicular magnetic field?",
    ["The Hall effect", "The Seebeck effect", "The Stark effect", "The Thomson thermoelectric effect"],
    "Quel effet physique fait apparaître une différence de potentiel transversale dans un conducteur parcouru par un courant dans un champ magnétique ?",
    ["L'effet Hall", "L'effet Seebeck", "L'effet Stark", "L'effet thermoélectrique Thomson"]],

  ["What fundamental property of electrical conduction in solid materials was first decisively revealed by Hall effect measurements?",
    ["The sign and density of the dominant charge carriers", "The quantum mechanical spin state of valence electrons", "The exact isotopic mass of atomic nuclei in the lattice", "The rate of nuclear decay within the conducting metal"],
    "Quelle propriété fondamentale de la conduction électrique dans les solides les mesures d'effet Hall ont-elles permis de révéler avec certitude ?",
    ["Le signe et la densité volumique des porteurs de charge dominants", "L'état de spin quantique des électrons de valence du cristal", "La masse isotopique exacte des noyaux atomiques du réseau", "Le taux de désintégration nucléaire au sein du métal conducteur"]],

  ["What fundamental physical quantity did J. J. Thomson determine in 1897 using crossed electric and magnetic deflection of cathode rays?",
    ["The charge-to-mass ratio of the electron", "The elementary electric charge of a single proton", "The fine-structure constant of electrodynamics", "The magnetic dipole moment of the neutron"],
    "Quelle grandeur physique fondamentale J. J. Thomson a-t-il mesurée en 1897 en déviant des rayons cathodiques par des champs E et B croisés ?",
    ["Le rapport charge sur masse de l'électron", "La charge électrique élémentaire du proton isolé", "La constante de structure fine de l'électrodynamique", "Le moment dipolaire magnétique propre du neutron"]],

  ["How does a magnetic deflection mass spectrometer separate ions of identical charge and velocity but differing isotopic masses?",
    ["Heavier ions follow curved circular paths with larger radii of curvature", "Heavier ions are accelerated to higher velocities by the magnetic field", "Lighter ions absorb magnetic energy and neutralize upon collision", "Heavier ions experience a repulsive electrostatic force pushing them back"],
    "Comment un spectromètre de masse à déviation magnétique sépare-t-il des ions de même charge et vitesse mais de masses isotopiques différentes ?",
    ["Les ions plus massifs décrivent des trajectoires de plus grand rayon de courbure", "Les ions plus lourds sont accélérés à une vitesse supérieure par le champ", "Les ions plus légers absorbent de l'énergie magnétique et se neutralisent", "Les ions plus lourds subissent une force électrostatique répulsive vers l'arrière"]],

  ["What magnetic field configuration traps hot plasma ions by reflecting them between regions of converging magnetic field lines?",
    ["A magnetic mirror or magnetic bottle", "A perfectly uniform toroidal field", "A static electrostatic potential well", "A linear radiofrequency quadrupole guide"],
    "Quelle configuration de champ magnétique confine des ions de plasma chaud en les réfléchissant entre des zones de convergence des lignes de champ ?",
    ["Un miroir magnétique ou bouteille magnétique", "Un champ toroïdal parfaitement uniforme", "Un puits de potentiel électrostatique statique", "Un guide quadrupolaire linéaire radiofréquence"]],

  ["What geomagnetic phenomenon consists of donut-shaped zones of energetic charged particles trapped around Earth by its dipole field?",
    ["The Van Allen radiation belts", "The equatorial electrojet streams", "The magnetospheric bow shock sheath", "The Birkeland polar current sheets"],
    "Quel phénomène géomagnétique est constitué de tores de particules chargées très énergétiques piégées autour de la Terre par son champ dipolaire ?",
    ["Les ceintures de radiation de Van Allen", "Les courants de l'électrojet équatorial", "La gaine de l'onde de choc magnétosphérique", "Les nappes de courants polaires de Birkeland"]],

  // --- Section 6: Energy, Momentum & Poynting Vector (Q71 - Q80) ---
  ["What vector quantity represents the directional energy flux density of an electromagnetic field in space?",
    ["The Poynting vector", "The Lorentz acceleration vector", "The Laplace displacement vector", "The Maxwell stress vector"],
    "Quelle grandeur vectorielle représente la densité surfacique de flux d'énergie d'un champ électromagnétique dans l'espace ?",
    ["Le vecteur de Poynting", "Le vecteur d'accélération de Lorentz", "Le vecteur de déplacement de Laplace", "Le vecteur des contraintes de Maxwell"]],

  ["What formula gives the Poynting vector S in free space in terms of electric field E and magnetic field B?",
    ["One over vacuum permeability multiplied by the cross product of E and B", "Vacuum permittivity multiplied by the scalar dot product of E and B", "One half of the sum of electric field E and magnetic field B", "The divergence of electric field E divided by the curl of magnetic field B"],
    "Quelle formule donne le vecteur de Poynting S dans le vide en fonction des champs E et B ?",
    ["Un sur la perméabilité du vide multiplié par le produit vectoriel de E et B", "La permittivité du vide multipliée par le produit scalaire de E et B", "Un demi de la somme du champ électrique E et du champ magnétique B", "La divergence de E divisée par le rotationnel du champ magnétique B"]],

  ["What is the SI unit for the magnitude of the Poynting vector, measuring electromagnetic energy transfer per unit time per unit area?",
    ["Watts per square metre", "Joules per cubic metre", "Newtons per square coulomb", "Volts per square ampere"],
    "Quelle est l'unité SI de la norme du vecteur de Poynting, mesurant le transfert d'énergie électromagnétique par unité de surface ?",
    ["Les watts par mètre carré", "Les joules par mètre cube", "Les newtons par coulomb carré", "Les volts par ampère carré"]],

  ["What formula gives the total electromagnetic energy density u stored in electric and magnetic fields in a vacuum?",
    ["One half of epsilon nought times E squared plus one over two mu nought times B squared", "Epsilon nought times E plus mu nought times B", "One half of the cross product of electric field E and magnetic field B", "The product of electric field E, magnetic field B, and speed of light c"],
    "Quelle formule donne la densité volumique d'énergie électromagnétique totale u stockée dans les champs E et B dans le vide ?",
    ["Un demi d'epsilon zéro E au carré plus B au carré sur deux mu zéro", "Epsilon zéro fois E plus mu zéro fois B", "Un demi du produit vectoriel entre le champ électrique E et le champ B", "Le produit du champ E par le champ B et par la vitesse de la lumière c"]],

  ["In a propagating vacuum electromagnetic plane wave, how is the total energy density distributed between the electric and magnetic fields?",
    ["Equally divided, with fifty percent in the electric field and fifty percent in the magnetic field", "Ninety percent in the electric field and ten percent in the magnetic field", "Entirely concentrated within the magnetic field", "Varying continuously depending on the wave frequency"],
    "Dans une onde électromagnétique plane se propageant dans le vide, comment la densité d'énergie est-elle répartie entre les champs E et B ?",
    ["À parts égales, avec cinquante pour cent dans le champ électrique et cinquante pour cent dans le champ magnétique", "À quatre-vingt-dix pour cent dans le champ électrique et dix pour cent dans le magnétique", "Entièrement concentrée dans la composante magnétique", "Variable de façon continue selon la fréquence de l'onde"]],

  ["What linear momentum density is carried by an electromagnetic field characterized by Poynting vector S in free space?",
    ["The Poynting vector S divided by the square of the speed of light c", "The Poynting vector S multiplied by the speed of light c", "The cross product of the Poynting vector and magnetic permeability", "The square root of the Poynting vector divided by vacuum permittivity"],
    "Quelle densité volumique d'impulsion est transportée par un champ électromagnétique de vecteur de Poynting S dans le vide ?",
    ["Le vecteur de Poynting S divisé par le carré de la vitesse de la lumière c", "Le vecteur de Poynting S multiplié par la vitesse de la lumière c", "Le produit vectoriel du vecteur de Poynting par la perméabilité", "La racine carrée du vecteur de Poynting divisée par la permittivité"]],

  ["What radiation pressure is exerted on an ideal flat surface that completely absorbs an incident electromagnetic wave of intensity I?",
    ["Beam intensity I divided by the speed of light c", "Two times beam intensity I divided by the speed of light c", "Beam intensity I multiplied by the speed of light c", "Beam intensity I divided by the square of the speed of light c"],
    "Quelle pression de radiation s'exerce sur une surface plane idéale qui absorbe totalement une onde incidente d'intensité I ?",
    ["L'intensité I divisée par la vitesse de la lumière c", "Deux fois l'intensité I divisée par la vitesse de la lumière c", "L'intensité I multipliée par la vitesse de la lumière c", "L'intensité I divisée par le carré de la vitesse de la lumière c"]],

  ["What radiation pressure is exerted on an ideal flat mirror that reflects one hundred percent of a normally incident electromagnetic wave of intensity I?",
    ["Two times beam intensity I divided by the speed of light c", "Beam intensity I divided by the speed of light c", "Zero radiation pressure because no photons are absorbed", "Four times beam intensity I divided by the speed of light c"],
    "Quelle pression de radiation s'exerce sur un miroir parfait réfléchissant cent pour cent d'une onde incidente d'intensité I ?",
    ["Deux fois l'intensité I divisée par la vitesse de la lumière c", "L'intensité I divisée par la vitesse de la lumière c", "Une pression nulle car aucun photon n'est absorbé", "Quatre fois l'intensité I divisée par la vitesse de la lumière c"]],

  ["What spacecraft propulsion concept relies on photon momentum transfer from reflected sunlight on expansive reflective sheets?",
    ["Solar sails", "Ion thrusters", "Hall-effect thrusters", "Nuclear thermal rockets"],
    "Quel concept de propulsion spatiale repose sur le transfert d'impulsion des photons du Soleil sur de grandes voiles réfléchissantes ?",
    ["Les voiles solaires", "Les propulseurs ioniques", "Les propulseurs à effet Hall", "Les moteurs thermiques nucléaires"]],

  ["What physical principle does Poynting's theorem express mathematically for an arbitrary electromagnetic system?",
    ["The conservation of energy connecting field energy flow and work done on charges", "The conservation of electric charge during relativistic particle decays", "The exact balance between gravitational and electrostatic attraction forces", "The quantization of angular momentum in atomic radiation emissions"],
    "Quel principe physique le théorème de Poynting exprime-t-il mathématiquement pour un système électromagnétique quelconque ?",
    ["La conservation de l'énergie reliant le flux électromagnétique au travail mécanique fourni aux charges", "La conservation de la charge électrique lors des désintégrations relativistes", "L'équilibre exact entre l'attraction gravitationnelle et les forces électrostatiques", "La quantification du moment cinétique lors des émissions radiatives atomiques"]],

  // --- Section 7: Circuits, Capacitance, Inductance & RLC (Q81 - Q90) ---
  ["How is the electrical capacitance C of a conductor defined in terms of stored charge Q and electric potential difference V?",
    ["The ratio of electric charge Q divided by potential difference V", "The product of electric charge Q and potential difference V", "The potential difference V divided by charge Q squared", "The square root of charge Q multiplied by dielectric permittivity"],
    "Comment la capacité électrique C d'un condensateur est-elle définie à partir de la charge Q et de la tension V ?",
    ["Le rapport de la charge Q divisée par la tension V", "Le produit de la charge Q par la tension V", "La tension V divisée par le carré de la charge Q", "La racine carrée de la charge Q multipliée par la permittivité"]],

  ["How does the capacitance of an ideal parallel-plate capacitor change if the separation distance between its plates is doubled?",
    ["The capacitance is reduced to half its initial value", "The capacitance doubles to twice its initial value", "The capacitance quadruples to four times its initial value", "The capacitance remains completely unaffected by plate spacing"],
    "Comment la capacité d'un condensateur plan idéal varie-t-elle si la distance séparant ses armatures est doublée ?",
    ["La capacité est divisée par deux", "La capacité est multipliée par deux", "La capacité est quadruplée", "La capacité demeure totalement inchangée"]],

  ["What happens to the capacitance of a parallel plate capacitor when a dielectric with relative permittivity kappa is inserted between its plates?",
    ["The capacitance increases by a factor equal to kappa", "The capacitance decreases by a factor equal to kappa", "The capacitance drops to zero due to electrical insulation", "The capacitance oscillates periodically with alternating frequency"],
    "Qu'advient-il de la capacité d'un condensateur plan lorsqu'on insère un diélectrique de permittivité relative kappa entre ses armatures ?",
    ["La capacité augmente d'un facteur égal à kappa", "La capacité diminue d'un facteur égal à kappa", "La capacité s'annule en raison de l'isolation électrique", "La capacité oscille périodiquement avec la fréquence alternative"]],

  ["How does the capacitive reactance of an ideal capacitor behave as the frequency of an applied alternating voltage increases?",
    ["It decreases inversely with frequency", "It increases linearly with frequency", "It increases with the square of frequency", "It remains constant regardless of frequency"],
    "Comment la réactance capacitive d'un condensateur idéal évolue-t-elle lorsque la fréquence de la tension alternative augmente ?",
    ["Elle diminue de manière inversement proportionnelle à la fréquence", "Elle augmente de façon linéaire avec la fréquence", "Elle augmente proportionnellement au carré de la fréquence", "Elle reste constante quelle que soit la fréquence"]],

  ["How does the inductive reactance of an ideal inductor change when the alternating current frequency is doubled?",
    ["It doubles", "It is halved", "It quadruples", "It drops to zero"],
    "Comment la réactance inductive d'une bobine idéale varie-t-elle lorsque la fréquence du courant alternatif double ?",
    ["Elle double", "Elle est divisée par deux", "Elle quadruple", "Elle tombe à zéro"]],

  ["In a purely inductive alternating current circuit driven by a sinusoidal voltage, what is the phase relationship between voltage and current?",
    ["Voltage leads current by ninety degrees", "Current leads voltage by ninety degrees", "Voltage and current are strictly in phase", "Voltage lags current by one hundred eighty degrees"],
    "Dans un circuit alternatif purement inductif alimenté par une tension sinusoïdale, quel est le déphasage entre tension et courant ?",
    ["La tension est en avance de phase de quatre-vingt-dix degrés sur le courant", "Le courant est en avance de phase de quatre-vingt-dix degrés sur la tension", "La tension et le courant sont strictement en phase", "La tension est en retard de cent quatre-vingts degrés sur le courant"]],

  ["In a purely capacitive alternating current circuit driven by a sinusoidal voltage, what is the phase relationship between voltage and current?",
    ["Current leads voltage by ninety degrees", "Voltage leads current by ninety degrees", "Current and voltage are strictly in phase", "Current lags voltage by ninety degrees"],
    "Dans un circuit alternatif purement capacitif alimenté par une tension sinusoïdale, quel est le déphasage entre tension et courant ?",
    ["Le courant est en avance de phase de quatre-vingt-dix degrés sur la tension", "La tension est en avance de phase de quatre-vingt-dix degrés sur le courant", "Le courant et la tension sont strictement en phase", "Le courant est en retard de quatre-vingt-dix degrés sur la tension"]],

  ["What formula gives the resonant angular frequency omega0 of an ideal series RLC circuit containing inductance L and capacitance C?",
    ["One divided by the square root of the product of L and C", "The square root of the ratio of L divided by C", "The product of inductance L and capacitance C", "Resistance R divided by the square root of L and C"],
    "Quelle formule donne la pulsation de résonance omega zéro d'un circuit RLC série comprenant une inductance L et une capacité C ?",
    ["Un divisé par la racine carrée du produit de L et C", "La racine carrée du rapport de L sur C", "Le produit direct de l'inductance L par la capacité C", "La résistance R divisée par la racine carrée de L et C"]],

  ["At electrical resonance in a series RLC circuit, what is the total impedance of the circuit?",
    ["Purely resistive and equal to resistance R", "Infinite due to complete reactance cancellation", "Purely reactive and equal to capacitive reactance", "Zero with no opposition to current remaining"],
    "À la résonance électrique d'un circuit RLC série, à quoi l'impédance totale du circuit est-elle égale ?",
    ["Purement résistive et égale à la résistance R", "Infinie en raison de l'annulation de la réactance", "Purement réactive et égale à la réactance capacitive", "Nulle sans aucune opposition résiduelle au courant"]],

  ["What does a high quality factor Q signify in an RLC resonant circuit?",
    ["A sharp frequency response peak with minimal energy loss per cycle", "A heavily damped response across an extremely broad frequency band", "Imminent dielectric breakdown of the capacitive component", "A total inability of the circuit to store electromagnetic energy"],
    "Que signifie un facteur de qualité Q élevé pour un circuit résonnant RLC ?",
    ["Un pic de résonance très étroit avec de faibles pertes énergétiques par cycle", "Une réponse fortement amortie sur une bande de fréquences très large", "Un claquage diélectrique imminent au sein du condensateur", "Une incapacité complète du circuit à stocker de l'énergie électromagnétique"]],

  // --- Section 8: Historical Pioneers & Landmark Experiments (Q91 - Q100) ---
  ["What groundbreaking observation did Hans Christian Oersted make in 1820 that initiated the study of electromagnetism?",
    ["An electric current passing through a wire deflected a nearby magnetic compass needle", "Sunlight shining on a copper plate generated a continuous electrostatic current", "Ferromagnetic materials lost their magnetization when heated above a critical point", "Electrostatic charges in vacuum exerted forces varying with the inverse-cube distance"],
    "Quelle observation historique Hans Christian Oersted a-t-il faite en 1820, initiant l'étude de l'électromagnétisme ?",
    ["Un courant électrique dans un fil faisait dévier l'aiguille d'une boussole magnétique", "La lumière solaire frappant une plaque de cuivre générait un courant permanent", "Les matériaux ferromagnétiques perdaient leur aimantation au-delà d'un point critique", "Les charges électrostatiques dans le vide s'attiraient selon l'inverse du cube"]],

  ["Following Oersted's discovery, what bold physical hypothesis did André-Marie Ampère propose regarding the origin of all magnetism?",
    ["All magnetism arises from microscopic circulating electric currents within matter", "Magnetic phenomena are caused by two distinct weightless magnetic fluids", "Magnetic fields are created by gravitational polarization of atomic nuclei", "Magnets are composed of stationary clouds of electrostatic charge"],
    "À la suite de la découverte d'Oersted, quelle hypothèse audacieuse André-Marie Ampère a-t-il formulée sur l'origine du magnétisme ?",
    ["Tout magnétisme provient de courants électriques microscopiques circulant dans la matière", "Les phénomènes magnétiques résultent de deux fluides impondérables distincts", "Les champs magnétiques sont produits par la polarisation gravitationnelle des noyaux", "Les aimants sont formés d'amas stationnaires de charges électrostatiques"]],

  ["How did Michael Faraday generate an induced electric current in his landmark 1831 experiment?",
    ["By plunging a permanent bar magnet into and out of a coiled wire", "By maintaining an unchanging direct current in a primary circuit loop", "By heating a copper junction with a gas flame to produce thermoelectricity", "By discharging a high-voltage electrostatic Leyden jar through a resistor"],
    "Comment Michael Faraday a-t-il produit un courant induit lors de son expérience historique de 1831 ?",
    ["En déplaçant un barreau aimanté à l'intérieur et à l'extérieur d'une bobine de fil", "En maintenant un courant continu parfaitement stable dans un circuit primaire", "En chauffant une jonction de cuivre avec une flamme de gaz thermoélectrique", "En déchargeant une bouteille de Leyde à haute tension dans une résistance"]],

  ["What magneto-optical effect, discovered by Faraday in 1845, provided the earliest experimental connection between light and electromagnetism?",
    ["The rotation of the plane of polarization of light passing through heavy glass in a magnetic field", "The emission of high-voltage electric sparks from glass exposed to focused sunlight", "The total internal reflection of light inside an insulated metallic wave channel", "The deflection of light rays passing between oppositely charged capacitor plates"],
    "Quel effet magnéto-optique, découvert par Faraday en 1845, a constitué le premier lien expérimental entre lumière et électromagnétisme ?",
    ["La rotation du plan de polarisation de la lumière traversant un verre dense sous champ magnétique", "L'émission d'étincelles électriques par un verre exposé à un faisceau de lumière concentrée", "La réflexion totale interne de la lumière dans un conduit métallique isolé", "La déviation des rayons lumineux passant entre deux plaques chargées"]],

  ["In which landmark 1865 paper did James Clerk Maxwell introduce his electromagnetic equations and predict the existence of electromagnetic waves?",
    ["A Dynamical Theory of the Electromagnetic Field", "Philosophiae Naturalis Principia Mathematica", "On the Electrodynamics of Moving Bodies", "Experimental Researches in Electricity"],
    "Dans quel article historique publié en 1865 James Clerk Maxwell a-t-il présenté ses équations et prédit les ondes électromagnétiques ?",
    ["A Dynamical Theory of the Electromagnetic Field", "Philosophiae Naturalis Principia Mathematica", "De l'électrodynamique des corps en mouvement", "Recherches expérimentales sur l'électricité"]],

  ["How did Heinrich Hertz experimentally verify the existence of Maxwell's electromagnetic waves in 1887?",
    ["By generating radio waves with an oscillating spark gap and detecting them with a resonant wire loop", "By measuring the velocity of sound waves in ionized air using tuned acoustic resonators", "By bouncing cathode rays off magnetized iron plates inside an evacuated glass bulb", "By recording X-ray diffraction patterns produced by passing beams through crystalline rocks"],
    "Comment Heinrich Hertz a-t-il démontré expérimentalement l'existence des ondes électromagnétiques de Maxwell en 1887 ?",
    ["En créant des ondes radio avec un éclateur à étincelles et en les captant par une boucle résonnante", "En mesurant la vitesse du son dans l'air ionisé à l'aide de résonateurs acoustiques", "En faisant rebondir des rayons cathodiques sur des plaques de fer aimanté sous vide", "En observant la diffraction de rayons X à travers des structures cristallines"]],

  ["Which English physicist reworked Maxwell's original set of twenty equations into the four modern vector differential equations?",
    ["Oliver Heaviside", "Lord Kelvin (William Thomson)", "Lord Rayleigh (John William Strutt)", "George Gabriel Stokes"],
    "Quel physicien anglais a reformulé les vingt équations originales de Maxwell sous la forme moderne de quatre équations vectorielles ?",
    ["Oliver Heaviside", "Lord Kelvin (William Thomson)", "Lord Rayleigh (John William Strutt)", "George Gabriel Stokes"]],

  ["Which set of fundamental electrical concepts and engineering terms was coined by Oliver Heaviside?",
    ["Impedance, inductance, conductance, and permeance", "Voltage, electric current, resistance, and capacitance", "Watt, joule, coulomb, and electric volt", "Frequency, wave period, wavelength, and phase"],
    "Quel ensemble de termes fondamentaux du génie électrique et de l'électromagnétisme a été forgé par Oliver Heaviside ?",
    ["L'impédance, l'inductance, la conductance et la perméance", "La tension, le courant électrique, la résistance et la capacité", "Le watt, le joule, le coulomb et le volt électrique", "La fréquence, la période ondulatoire, la longueur d'onde et la phase"]],

  ["What pioneering communication system did Carl Friedrich Gauss and Wilhelm Weber construct across Göttingen in 1833?",
    ["An operational electromagnetic telegraph linking the observatory and physics institute", "The first continuous alternating current electrical generation and distribution plant", "A wireless long-distance radio transmitter sending morse code across the Atlantic", "An underwater insulated copper cable for telephone communication between cities"],
    "Quel système pionnier de communication Carl Friedrich Gauss et Wilhelm Weber ont-ils construit à Göttingen en 1833 ?",
    ["Un télégraphe électromagnétique opérationnel reliant l'observatoire à l'institut de physique", "La première centrale de production et distribution de courant alternatif", "Un émetteur radioélectrique sans fil transmettant du morse à travers l'Atlantique", "Un câble sous-marin en cuivre isolé pour la téléphonie interurbaine"]],

  ["What microscopic constituent of matter did Hendrik Lorentz incorporate into Maxwell's theory in the 1890s to explain optical dispersion?",
    ["The electron as a discrete charged particle interacting with fields", "The neutron as an uncharged nuclear binding particle", "The neutrino as a neutral carrier of missing beta momentum", "The photon as an indivisible quantum packet of electromagnetic light"],
    "Quel constituant microscopique Hendrik Lorentz a-t-il introduit dans la théorie de Maxwell dans les années 1890 pour expliquer la dispersion optique ?",
    ["L'électron comme particule chargée discrète interagissant avec les champs", "Le neutron comme particule neutre assurant la cohésion nucléaire", "Le neutrino comme vecteur neutre de l'énergie manquante de la désintégration bêta", "Le photon comme paquet d'énergie lumineuse quantifié indivisible"]]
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
  name: 'Electromagnetism & Maxwell Equations',
  nameFr: 'Électromagnétisme et Équations de Maxwell',
  slug: SLUG,
  category: 'science',
  tags: ['physics', 'electromagnetism'],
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

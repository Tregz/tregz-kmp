const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'fluid-dynamics-and-bernoulli-principle';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Fundamental Fluid Properties & Continuum Mechanics
  ["What physical property of a fluid quantifies its internal resistance to gradual deformation by shear stress or tensile stress?",
    ["Dynamic viscosity (or absolute viscosity)", "Thermal conductivity coefficient governing Fourier rate of conductive heat transfer", "Mass density per unit volume", "Isothermal bulk modulus"],
    "Quelle grandeur physique quantifie la résistance interne d'un fluide à une déformation par contrainte de cisaillement ?",
    ["La viscosité dynamique (ou viscosité absolue)", "Le coefficient de conductivité thermique régissant le transfert conducteur selon Fourier", "La masse volumique par unité de volume", "Le module de compressibilité isotherme"]],

  ["How is kinematic viscosity (nu) mathematically defined in terms of dynamic viscosity (mu) and fluid density (rho)?",
    ["Kinematic viscosity equals dynamic viscosity divided by fluid density (nu = mu / rho)", "Kinematic viscosity equals dynamic viscosity multiplied by fluid density (nu = mu * rho)", "Kinematic viscosity equals the square root of dynamic viscosity over pressure (nu = sqrt(mu / P))", "Kinematic viscosity equals fluid density divided by dynamic viscosity (nu = rho / mu)"],
    "Comment la viscosité cinématique (nu) est-elle définie mathématiquement à partir de la viscosité dynamique (mu) et de la masse volumique (rho) ?",
    ["La viscosité cinématique est égale au quotient de la viscosité dynamique par la masse volumique (nu = mu / rho)", "La viscosité cinématique est égale au produit de la viscosité dynamique par la masse volumique (nu = mu * rho)", "La viscosité cinématique est égale à la racine carrée du rapport viscosité sur pression (nu = sqrt(mu / P))", "La viscosité cinématique est égale au quotient de la masse volumique par la viscosité dynamique (nu = rho / mu)"]],

  ["What fundamental constitutive characteristic distinguishes an ideal Newtonian fluid from a non-Newtonian fluid?",
    ["Shear stress is strictly directly proportional to the local shear strain rate", "Viscosity drops monotonically to zero as shear rate increases toward infinity", "Yield stress must be exceeded before any plastic flow deformation can initiate", "Viscosity increases indefinitely with prolonged duration of mechanical agitation"],
    "Quelle caractéristique constitutive fondamentale distingue un fluide newtonien d'un fluide non newtonien ?",
    ["La contrainte de cisaillement est directement proportionnelle au taux de déformation", "La viscosité s'annule de manière monotone lorsque le taux de cisaillement tend vers l'infini", "Un seuil de contrainte initial doit être franchi avant tout écoulement plastique", "La viscosité croît indéfiniment avec la durée d'application de l'agitation mécanique"]],

  ["Which category of non-Newtonian fluids exhibits decreasing apparent viscosity under increasing applied shear strain rate?",
    ["Pseudoplastic (or shear-thinning) fluids, such as polymer solutions and blood", "Dilatant (or shear-thickening) fluids, such as concentrated cornstarch suspensions", "Bingham plastics, such as commercial toothpaste and heavy drilling muds", "Thixotropic fluids, such as structural paints and specialized gels"],
    "Quelle catégorie de fluides non newtoniens voit sa viscosité apparente diminuer sous l'effet d'une augmentation du cisaillement ?",
    ["Les fluides rhéofluidifiants (ou pseudoplastiques), comme les solutions de polymères et le sang", "Les fluides rhéoépaississants (ou dilatants), comme les suspensions concentrées d'amidon de maïs", "Les plastiques de Bingham, comme les pâtes dentifrices et les boues de forage", "Les fluides thixotropes, comme certaines peintures et gels de silice"]],

  ["What type of fluid behavior requires a finite threshold yield stress before continuous flow can occur?",
    ["A Bingham plastic (or yield-stress fluid)", "A Newtonian laminar liquid flowing with strictly constant proportional viscosity", "A dilatant shear-thickening fluid", "An inviscid superfluid Helium II"],
    "Quel comportement rhéologique exige le dépassement d'un seuil de contrainte d'écoulement pour commencer à se déformer ?",
    ["Un plastique de Bingham (ou fluide à seuil)", "Un liquide laminaire newtonien s'écoulant avec une viscosité proportionnelle constante", "Un fluide dilatant rhéoépaississant", "Un superfluide parfait d'hélium liquide II"]],

  ["What thermodynamic thermodynamic modulus measures a fluid's relative resistance to uniform volumetric compression under pressure?",
    ["The bulk modulus of elasticity (K = -V * dP/dV)", "The Young's tensile elastic modulus (E)", "The shear modulus of rigidity (G)", "The Poisson lateral strain ratio (nu)"],
    "Quel module thermodynamique mesure la résistance relative d'un fluide à une compression volumique sous l'effet de la pression ?",
    ["Le module d'élasticité volumique (K = -V * dP/dV)", "Le module de traction d'Young (E)", "Le module de rigidité transversale (G)", "Le coefficient de déformation latérale de Poisson (nu)"]],

  ["Under what Mach number threshold can a gas flow generally be treated as mathematically incompressible without significant density error?",
    ["Flow velocities below approximately Mach 0.3, where density variations remain under five percent", "Flow velocities strictly below Mach 0.01 under cryogenic vacuum conditions without compressible pressure waves", "Flow velocities ranging from Mach 1.0 to Mach 1.2 in transonic regimes", "Flow velocities strictly above Mach 3.0 in hypersonic shock layers"],
    "En dessous de quel nombre de Mach l'écoulement d'un gaz peut-il être considéré comme incompressible avec une erreur négligeable ?",
    ["Une vitesse d'écoulement inférieure à environ Mach 0,3, où la variation de masse volumique reste sous 5 %", "Une vitesse d'écoulement strictement inférieure à Mach 0,01 sous vide cryogénique sans ondes compressibles", "Une vitesse d'écoulement comprise entre Mach 1,0 et Mach 1,2 en régime transsonique", "Une vitesse d'écoulement strictement supérieure à Mach 3,0 dans l'onde de choc hypersonique"]],

  ["What interfacial phenomenon, caused by unbalanced cohesive intermolecular forces at a fluid surface, creates an effective surface tension?",
    ["Surface tension (gamma or sigma), measured in Joules per square meter or Newtons per meter", "Thermodynamic vaporization enthalpy per mole required to transition into gaseous vapor phases", "Viscous dissipation rate per unit volume", "Capillary cavitation vapor pressure threshold"],
    "Quel phénomène d'interface, causé par l'asymétrie des forces intermoléculaires en surface d'un liquide, engendre la tension superficielle ?",
    ["La tension superficielle (gamma ou sigma), mesurée en joules par mètre carré ou newtons par mètre", "L'enthalpie thermodynamique de vaporisation par mole nécessaire à la transition vers la phase gazeuse", "Le taux de dissipation visqueuse par unité de volume", "Le seuil de pression de vapeur saturante pour la cavitation"]],

  ["Which classic equation describes the pressure differential across a curved fluid interface as a function of surface tension and principal radii?",
    ["The Young-Laplace equation (Delta P = gamma * (1/R1 + 1/R2))", "The Clausius-Clapeyron vapor pressure equation", "The Navier-Cauchy elasticity equilibrium equation", "The Darcy-Weisbach head loss pipe friction formula"],
    "Quelle équation classique relie la différence de pression de part et d'autre d'une interface courbe à la tension superficielle et aux rayons de courbure ?",
    ["L'équation de Young-Laplace (Delta P = gamma * (1/R1 + 1/R2))", "La relation de pression de vapeur saturante de Clausius-Clapeyron", "L'équation d'équilibre élastique de Navier-Cauchy", "La formule de perte de charge linéaire de Darcy-Weisbach"]],

  ["What law calculates the height of capillary rise of a wetting liquid in a narrow vertical glass tube?",
    ["Jurin's law (h = 2 * gamma * cos(theta) / (rho * g * r))", "Poiseuille's capillary volumetric flow law governing viscous pressure drops through cylindrical tubes", "Torricelli's orifice efflux velocity law", "Stokes' drag law for sinking spheres"],
    "Quelle loi permet de calculer la hauteur d'ascension capillaire d'un liquide mouillant dans un tube de verre vertical ?",
    ["La loi de Jurin (h = 2 * gamma * cos(theta) / (rho * g * r))", "La loi d'écoulement volumique capillaire de Poiseuille régissant la perte de charge visqueuse en tube", "La loi de vidange d'un réservoir de Torricelli", "La loi de traînée visqueuse de Stokes pour une sphère"]],

  // 11-20: Fluid Statics & Hydrostatics
  ["What fundamental principle of fluid statics states that pressure applied to an enclosed incompressible fluid is transmitted undiminished in all directions?",
    ["Pascal's principle (or Pascal's law)", "Archimedes' buoyancy principle", "Bernoulli's stream conservation law", "Stevin's hydrostatic balance law"],
    "Quel principe fondamental de l'hydrostatique stipule qu'une pression appliquée à un fluide confiné se transmet intégralement dans toutes les directions ?",
    ["Le principe de Pascal (ou loi de Pascal)", "Le principe de flottabilité d'Archimède", "La loi de conservation de Bernoulli", "Le théorème d'équilibre hydrostatique de Stevin"]],

  ["What differential equation governs the variation of hydrostatic pressure with vertical depth z in a stationary fluid of uniform density rho?",
    ["The relation dP / dz = -rho * g (the hydrostatic equation)","The relation dP / dz = +rho * g * z^2 accounting for quadratic vertical acceleration fields","The relation dP / dz = 1/2 * rho * v^2","The relation dP / dz = -mu * d^2u / dy^2"],
    "Quelle équation différentielle régit la variation de la pression hydrostatique en fonction de l'altitude z dans un fluide de masse volumique rho au repos ?",
    ["La relation dP / dz = -rho * g (l'équation hydrostatique fondamentale)","La relation dP / dz = +rho * g * z^2 tenant compte d'un champ d'accélération verticale quadratique","La relation dP / dz = 1/2 * rho * v^2","La relation dP / dz = -mu * d^2u / dy^2"]],

  ["What buoyant force acts on an object completely or partially submerged in a static fluid, according to Archimedes' principle?",
    ["An upward buoyant force strictly equal to the weight of the fluid volume displaced by the submerged object", "A downward gravitational pull augmented by the surface area of the immersed geometry and viscous shear", "A horizontal restorative force directly proportional to the dynamic viscosity of the surrounding medium", "A buoyant uplift equal to the mass of the submerged body divided by gravitational acceleration"],
    "Quelle force de poussée s'exerce sur un corps totalement ou partiellement immergé dans un fluide au repos selon le principe d'Archimède ?",
    ["Une poussée verticale vers le haut rigoureusement égale au poids du fluide déplacé par le corps immergé", "Une traction gravitationnelle vers le bas amplifiée par l'aire de la surface mouillée et le frottement", "Une force de rappel horizontale proportionnelle à la viscosité dynamique du milieu ambiant", "Une force ascensionnelle égale à la masse du corps immergé divisée par l'accélération terrestre"]],

  ["Where does the line of action of Archimedes' buoyant force pass through in a submerged body?",
    ["The center of buoyancy, which coincides with the geometric centroid of the displaced fluid volume", "The center of mass of the dry un-submerged solid structure and its associated structural rigging frames", "The lowest hydrodynamic stagnation point along the wet hull keel", "The metacentric vertex located along the upper free surface"],
    "Par quel point géométrique passe la ligne d'action de la poussée d'Archimède sur un corps immergé ?",
    ["Le centre de carène (ou centre de poussée), coïncidant avec le centre de gravité du volume de fluide déplacé", "Le centre de gravité matériel de la structure solide sèche et de ses apparaux d'armement structurels supérieurs", "Le point d'arrêt hydrodynamique le plus bas situé le long de la quille", "Le sommet métacentrique situé au niveau de la surface libre"]],

  ["What geometric point must remain strictly above the center of gravity (G) of a floating vessel to ensure positive initial transverse stability?",
    ["The transverse metacenter (M), yielding a positive metacentric height GM", "The center of lateral hydrodynamic resistance along the submerged rudder profile and keel fin", "The longitudinal center of floatation along the waterplane area", "The center of dynamic pressure of the oncoming swell"],
    "Quel point géométrique doit se situer strictement au-dessus du centre de gravité (G) d'un navire flottant pour garantir sa stabilité transversale ?",
    ["Le métacentre transversal (M), assurant une hauteur métacentrique GM positive", "Le centre de dérive hydrodynamique situé sur le safran du gouvernail et le plan de quille immergé", "Le centre de flottaison longitudinal de la surface de flottaison", "Le centre de poussée dynamique de la houle incidente"]],

  ["Where is the center of pressure located relative to the centroid of a planar surface submerged vertically in a liquid?",
    ["Always strictly below the centroid, because hydrostatic pressure increases linearly with depth", "Always strictly above the centroid due to upward capillary attraction forces and interfacial meniscus curvature", "Exactly coinciding with the geometric centroid regardless of liquid density or depth", "Positioned at the free surface waterline directly along the vertical axis"],
    "Où se situe le centre de poussée hydrostatique par rapport au centre de gravité d'une surface plane immergée verticalement dans un liquide ?",
    ["Toujours strictement en dessous du centre de gravité, car la pression hydrostatique croît avec la profondeur", "Toujours strictement au-dessus du centre de gravité sous l'effet des forces capillaires et de la courbure du ménisque", "Exactement confondu avec le centre de gravité quelle que soit la profondeur d'immersion", "Au niveau exact de la ligne de flottaison de la surface libre sur l'axe vertical"]],

  ["What instrument uses a U-shaped liquid column to measure differential pressure between two fluid reservoirs?",
    ["A U-tube manometer", "A Bourdon tube gauge", "A hot-wire anemometer", "A piezoresistive transducer"],
    "Quel instrument utilise une colonne de liquide en tube coudé pour mesurer une différence de pression entre deux réservoirs ?",
    ["Un manomètre à tube en U", "Un manomètre métallique à tube de Bourdon", "Un anémomètre à fil chaud", "Un capteur piézorésistif à membrane"]],

  ["What atmospheric formula describes the exponential decrease of pressure with altitude in an isothermal ideal-gas atmosphere?",
    ["The barometric formula (P(h) = P0 * exp(-M*g*h / (R*T)))", "The van der Waals non-ideal gas equation of state accounting for molecular volume and intermolecular forces", "The hydrostatic pressure prism integration rule", "The Bernoulli total energy conservation equation"],
    "Quelle formule décrit la décroissance exponentielle de la pression en fonction de l'altitude dans une atmosphère isotherme de gaz parfait ?",
    ["La formule du nivellement barométrique (P(h) = P0 * exp(-M*g*h / (R*T)))", "L'équation d'état des gaz réels de van der Waals tenant compte du covolume et des forces d'attraction", "La méthode d'intégration du prisme de pression hydrostatique", "L'équation de conservation de l'énergie totale de Bernoulli"]],

  ["What geometric solid is constructed to calculate the resultant hydrostatic force and moment on a plane surface?",
    ["A pressure prism, whose volume represents the total resultant force and whose centroid locates the center of pressure", "A Mohr stress circle, representing the principal normal and shear tensions across transformed planar coordinate axes", "A Hodograph sphere, representing local velocity vector orientations", "A Kelvin circulation cylinder, enclosing total vorticity flux"],
    "Quel volume géométrique permet de déterminer graphiquement l'intensité et le point d'application de la résultante des forces de pression ?",
    ["Le prisme des pressions, dont le volume donne la force totale et le centroïde indique le centre de poussée", "Le cercle de Mohr des contraintes, représentant les tensions principales normales et de cisaillement sur les facettes", "L'hodographe des vitesses, représentant l'orientation du vecteur vitesse", "Le cylindre de circulation de Kelvin, intégrant le flux total de vorticité"]],

  ["How does hydrostatic pressure act relative to any submerged physical boundary surface?",
    ["Always perpendicular (normal) to the boundary surface at every point, with zero shear stress in static fluids", "Parallel to the boundary surface in the direction of the local gravity vector, inducing boundary shear forces", "At a forty-five degree incline matching the maximum shear stress trajectory", "Exclusively along the vertical coordinate regardless of surface inclination"],
    "Comment la pression hydrostatique s'exerce-t-elle par rapport à une paroi solide immergée quelconque ?",
    ["Toujours perpendiculairement (normalement) à la paroi en chaque point, sans aucune contrainte de cisaillement au repos", "Parallèlement à la paroi solide dans la direction du vecteur pesanteur local, créant un cisaillement tangentiel", "Sous une inclinaison constante de 45 degrés correspondant au cisaillement maximal", "Exclusivement selon l'axe vertical quelle que soit l'orientation de la paroi"]],

  // 21-30: Kinematics of Fluid Motion & Flow Fields
  ["What is the fundamental difference between the Lagrangian and Eulerian descriptions of fluid motion?",
    ["Lagrangian tracks individual fluid particles moving through space, whereas Eulerian monitors flow properties at fixed spatial locations", "Lagrangian applies strictly to inviscid compressible gases, whereas Eulerian applies exclusively to non-Newtonian dense plastic suspensions", "Lagrangian requires rotating coordinate frames, whereas Eulerian assumes stationary Galilean observers", "Lagrangian tracks pressure exclusively, whereas Eulerian tracks temperature and density exclusively"],
    "Quelle est la différence conceptuelle entre les approches lagrangienne et eulérienne de la mécanique des fluides ?",
    ["L'approche lagrangienne suit les particules individuelles en mouvement, tandis que l'approche eulérienne observe le fluide en des points fixes", "L'approche lagrangienne s'applique uniquement aux gaz parfaits compressibles, tandis que l'approche eulérienne traite les suspensions denses", "L'approche lagrangienne requiert un repère en rotation, alors que l'approche eulérienne impose un repère galiléen fixe", "L'approche lagrangienne calcule la pression, tandis que l'approche eulérienne calcule la température"]],

  ["What curve in a flow field is everywhere tangent to the instantaneous local velocity vector at a given moment in time?",
    ["A streamline", "A pathline (trajectory)", "A streakline", "A timeline"],
    "Quelle courbe géométrique est partout tangente au vecteur vitesse instantané du fluide à un instant donné ?",
    ["Une ligne de courant", "Une trajectoire (pathline)", "Une ligne d'émission (streakline)", "Une ligne temporelle (timeline)"]],

  ["Under what operational flow condition do streamlines, pathlines, and streaklines become completely identical curves?",
    ["In steady flow, where velocity and field properties at every spatial point are independent of time (d/dt = 0)", "In fully turbulent boundary layer flow with high Reynolds numbers and localized intermittent turbulent burst events", "In supersonic flow across curved oblique detached shock waves", "In oscillatory peristaltic pumping through elastic conduits"],
    "Sous quelle condition d'écoulement les lignes de courant, les trajectoires et les lignes d'émission sont-elles strictement confondues ?",
    ["En écoulement stationnaire (permanent), où les propriétés du champ de vitesse sont indépendantes du temps (d/dt = 0)", "En écoulement de couche limite turbulente à nombre de Reynolds élevé avec bouffées intermittentes de turbulence pariétale", "En écoulement supersonique à travers des ondes de choc obliques détachées", "En écoulement péristaltique oscillatoire dans des conduites élastiques"]],

  ["What vector operator expression represents the kinematic material (or convective) derivative D/Dt of a scalar field phi?",
    ["D(phi) / Dt = d(phi)/dt + (u * grad)phi (the sum of local and convective acceleration)", "D(phi) / Dt = d(phi)/dt * div(u) (représentant le produit de la dérivée temporelle et du taux de dilatation volumique) (representing the product of local time rate and volumetric dilatation rate)", "D(phi) / Dt = curl(u * phi) - laplacian(phi)", "D(phi) / Dt = d^2(phi)/dt^2 + 1/2 * u^2"],
    "Quelle expression vectorielle représente la dérivée particulaire (ou matérielle) D/Dt d'un champ scalaire phi en mouvement ?",
    ["D(phi) / Dt = d(phi)/dt + (u * grad)phi (somme de la dérivée locale temporelle et du transport convectif)", "D(phi) / Dt = d(phi)/dt * div(u)", "D(phi) / Dt = rot(u * phi) - laplacien(phi)", "D(phi) / Dt = d^2(phi)/dt^2 + 1/2 * u^2"]],

  ["What fundamental physical conservation law yields the continuity equation div(rho * u) + d(rho)/dt = 0 in fluid mechanics?",
    ["Conservation of mass", "Conservation of linear momentum", "Conservation of total kinetic energy", "Conservation of angular momentum"],
    "Quel principe fondamental de conservation engendre l'équation de continuité div(rho * u) + d(rho)/dt = 0 en mécanique des fluides ?",
    ["La conservation de la masse", "La conservation de la quantité de mouvement", "La conservation de l'énergie cinétique totale", "La conservation du moment cinétique"]],

  ["What mathematical form does the continuity equation reduce to for an incompressible fluid whose density rho is constant?",
    ["The divergence condition div(u) = 0 (the velocity field is solenoidal / divergence-free)","The irrotational condition curl(u) = 0 (the velocity field is strictly irrotational)","The uniformity condition grad(u) = 0 (the velocity magnitude is globally uniform)","The harmonic condition laplacian(u) = 0 (the velocity components satisfy Laplace's equation)"],
    "À quelle forme mathématique se réduit l'équation de continuité pour un fluide incompressible de masse volumique constante ?",
    ["La condition de divergence div(u) = 0 (le champ de vitesse est à divergence nulle ou solénoïdal)","La condition de rotationnel rot(u) = 0 (le champ de vitesse est rigoureusement irrotationnel)","La condition d'uniformité grad(u) = 0 (le vecteur vitesse est spatialement uniforme)","La condition harmonique laplacien(u) = 0 (les composantes de vitesse satisfont l'équation de Laplace)"]],

  ["What scalar function psi identically satisfies the 2D incompressible continuity equation such that u = d(psi)/dy and v = -d(psi)/dx?",
    ["The Lagrange stream function (psi)", "The velocity potential function (phi)", "The acoustic displacement potential", "The thermodynamic Gibbs free energy"],
    "Quelle fonction scalaire psi vérifie identiquement l'équation de continuité 2D incompressible telle que u = d(psi)/dy et v = -d(psi)/dx ?",
    ["La fonction de courant de Lagrange (psi)", "Le potentiel des vitesses (phi)", "Le potentiel de déplacement acoustique", "L'enthalpie libre thermodynamique de Gibbs"]],

  ["What vector quantity is defined as the curl of the velocity vector field (omega = curl(u)) in fluid mechanics?",
    ["Vorticity, representing twice the local angular rotation rate of a fluid element", "Circulation, representing the closed contour line integral of the tangential velocity vector around an arbitrary closed curve", "Helicity, representing the dot product of velocity and vorticity", "Enstrophy, representing the square of the vorticity magnitude"],
    "Quelle grandeur vectorielle est définie comme le rotationnel du champ de vitesse (omega = rot(u)) en mécanique des fluides ?",
    ["La vorticité (ou tourbillon), valant le double de la vitesse angulaire locale de l'élément de fluide", "La circulation, représentant l'intégrale de contour fermée de la vitesse tangentielle le long d'une courbe fermée quelconque", "L'hélicité, représentant le produit scalaire de la vitesse et de la vorticité", "L'enstrophie, représentant le carré de la norme du tourbillon"]],

  ["What condition defines an irrotational flow field, allowing the velocity vector to be represented as the gradient of a velocity potential (u = grad(phi))?",
    ["Vorticity is identically zero everywhere in the flow field (curl(u) = 0)", "Viscous dissipation exceeds turbulent kinetic energy production rates across the entire internal boundary layer region", "The divergence of the velocity field is strictly negative", "Mach number exceeds the local acoustic propagation threshold"],
    "Quelle condition caractérise un écoulement irrotationnel, permettant d'exprimer la vitesse sous forme du gradient d'un potentiel (u = grad(phi)) ?",
    ["Le tourbillon est identiquement nul en tout point du fluide (rot(u) = 0)", "La dissipation visqueuse dépasse les taux de production d'énergie turbulente sur l'ensemble de la couche limite interne", "La divergence du champ de vitesse est strictement négative", "Le nombre de Mach franchit le seuil de propagation acoustique locale"]],

  ["What mathematical partial differential equation governs the velocity potential phi in an incompressible irrotational potential flow?",
    ["Laplace's equation (grad^2 phi = 0 or Delta phi = 0)", "The Helmholtz acoustic wave equation for monochromatic harmonic perturbations", "The Burgers non-linear diffusion equation", "The Poisson equation with a source term"],
    "Quelle équation aux dérivées partielles régit le potentiel des vitesses phi dans un écoulement potentiel incompressible et irrotationnel ?",
    ["L'équation de Laplace (Delta phi = 0 ou nabla^2 phi = 0)", "L'équation d'onde acoustique de Helmholtz pour des perturbations harmoniques monochromatiques", "L'équation non linéaire de Burgers avec diffusion", "L'équation de Poisson avec terme source externe"]],

  // 31-40: Bernoulli's Principle & Potential Flow
  ["What equation of motion governs the steady momentum balance of an inviscid (frictionless) fluid, forming the predecessor to Bernoulli's equation?",
    ["Euler's equation of motion (rho * (u * grad)u = -grad(P) + rho * g)", "The Hagen-Poiseuille viscous pressure drop equation for steady cylindrical conduit laminar pipe flow", "The Stokes-Einstein Brownian diffusivity equation", "The Rayleigh-Plesset bubble cavitation equation"],
    "Quelle équation de quantité de mouvement régit l'écoulement permanent d'un fluide parfait non visqueux, précurseur du théorème de Bernoulli ?",
    ["L'équation d'Euler des fluides parfaits (rho * (u * grad)u = -grad(P) + rho * g)", "L'équation de perte de charge visqueuse de Hagen-Poiseuille pour un écoulement laminaire en conduite cylindrique", "L'équation de diffusion brownienne de Stokes-Einstein", "L'équation de cavitation de bulle de Rayleigh-Plesset"]],

  ["Under what conditions is Bernoulli's equation strictly conserved in its classic form (P + 1/2*rho*v^2 + rho*g*z = constant)?",
    ["Steady, incompressible, inviscid (frictionless) flow along a streamline without shaft work or heat transfer", "Unsteady, highly compressible, viscous supersonic shock layer flow with non-equilibrium chemical dissociation reactions", "Viscous turbulent boundary layer flow inside rough corrugated pipes", "Isothermal Couette shear flow between counter-rotating cylinders"],
    "Sous quelles hypothèses rigoureuses la forme classique du théorème de Bernoulli (P + 1/2*rho*v^2 + rho*g*z = constante) s'applique-t-elle ?",
    ["Un écoulement permanent, incompressible, non visqueux (fluide parfait) le long d'une ligne de courant sans travail d'arbre", "Un écoulement instationnaire, hautement compressible et visqueux à travers une onde de choc avec dissociation chimique", "Un écoulement turbulent visqueux de couche limite dans des conduites rugueuses", "Un écoulement de cisaillement de Couette entre deux cylindres coaxiaux en rotation"]],

  ["What does the term 1/2 * rho * v^2 represent in Bernoulli's equation?",
    ["Dynamic pressure, representing kinetic energy per unit volume of fluid motion", "Static pressure, representing thermodynamic isotropic compressive stress", "Hydrostatic pressure head, representing gravitational potential energy", "Stagnation pressure, representing the total reservoir pressure at zero velocity"],
    "Que représente le terme 1/2 * rho * v^2 dans l'équation de Bernoulli ?",
    ["La pression dynamique, représentant l'énergie cinétique par unité de volume de fluide", "La pression statique, représentant la contrainte isotrope de compression thermodynamique", "La charge piézométrique hydrostatique, représentant l'énergie potentielle gravitationnelle", "La pression d'arrêt (ou de stagnation), représentant la pression totale à vitesse nulle"]],

  ["What pressure is measured at a stagnation point where fluid velocity is brought to rest isentropically along a streamline?",
    ["Stagnation pressure (or total pressure), equal to static pressure plus dynamic pressure (P0 = P + 1/2*rho*v^2)", "Vacuum gauge pressure, dropping below local barometric ambient pressure down to absolute zero reference levels", "Vapor pressure, triggering spontaneous local boiling and cavitation bubbles", "Critical acoustic pressure, matching the sonic throat choke pressure"],
    "Quelle pression mesure-t-on au point d'arrêt où la vitesse d'écoulement s'annule de manière isentropique le long d'une ligne de courant ?",
    ["La pression d'arrêt (ou pression totale), égale à la pression statique majorée de la pression dynamique", "La pression de vide relatif, descendant sous la pression barométrique ambiante jusqu'au zéro absolu de référence", "La pression de vapeur saturante, déclenchant une ébullition locale spontanée", "La pression acoustique critique, correspondant au col sonique étranglé"]],

  ["What physical instrument combines static pressure taps with an open forward stagnation tube to measure fluid flow velocity?",
    ["A Pitot-static tube", "An orifice plate differential meter", "A vortex shedding flowmeter", "A Coriolis mass flow sensor"],
    "Quel instrument associe des prises de pression statique et un tube d'arrêt frontal pour déterminer la vitesse locale d'un écoulement ?",
    ["Le tube de Pitot-statique (ou antenne de Prandtl)", "Le débitmètre à diaphragme déprimogène", "Le débitmètre à effet vortex", "Le débitmètre massique à effet Coriolis"]],

  ["What physical phenomenon describes the reduction in fluid static pressure that occurs when fluid velocity increases through a constricted pipe section?",
    ["The Venturi effect", "The Coanda wall attachment effect", "The Magnus lateral deflection effect", "The Marangoni surface tension effect"],
    "Quel phénomène physique décrit la chute de pression statique qui accompagne l'accélération d'un fluide traversant un rétrécissement de conduite ?",
    ["L'effet Venturi", "L'effet Coanda d'attachement pariétal", "L'effet Magnus de déflexion transversale", "L'effet Marangoni induit par la tension superficielle"]],

  ["What classic law calculates the theoretical efflux speed of an ideal liquid exiting an open orifice under a fluid depth h?",
    ["Torricelli's law (v = sqrt(2 * g * h))", "Hagen's capillary drainage law", "Chezy's open channel velocity law", "Darcy's porous filtration velocity law"],
    "Quelle loi classique calcule la vitesse théorique d'éjection d'un liquide parfait s'écoulant par un orifice situé à une profondeur h ?",
    ["La loi de Torricelli (v = sqrt(2 * g * h))", "La loi de vidange capillaire de Hagen", "La loi d'écoulement à surface libre de Chézy", "La loi de filtration en milieu poreux de Darcy"]],

  ["What paradoxical result was derived by Jean le Rond d'Alembert in 1752 regarding the drag on a body moving at constant speed through an ideal inviscid fluid?",
    ["D'Alembert's paradox, showing that net hydrodynamic drag is identically zero for steady potential flow past any closed body", "The turbulence closure problem, proving that Reynolds shear stresses cannot be expressed analytically without closure models", "The Kelvin-Helmholtz singularity, proving that vortex sheets disintegrate instantaneously", "The Stokes paradox, showing that two-dimensional steady creeping flow past a cylinder has no solution"],
    "Quel résultat paradoxal Jean le Rond d'Alembert a-t-il démontré en 1752 concernant la traînée d'un corps se déplaçant dans un fluide parfait ?",
    ["Le paradoxe de d'Alembert, établissant que la traînée nette est identiquement nulle en écoulement potentiel permanent", "Le problème de fermeture de la turbulence, démontrant l'absence de solution analytique aux tensions de Reynolds sans modèle", "La singularité de Kelvin-Helmholtz, prédisant la désintégration instantanée de toute nappe tourbillonnaire", "Le paradoxe de Stokes, montrant l'inexistence de solution stationnaire 2D autour d'un cylindre"]],

  ["What hydrodynamic phenomenon generates a lateral aerodynamic force on a rotating cylinder or sphere translating through a fluid?",
    ["The Magnus effect, resulting from asymmetric velocity and pressure distribution caused by boundary layer spin", "The Boussinesq thermal buoyancy drift, driving convective motion via temperature-dependent density differences", "The Taylor-Proudman geostrophic rigidity column effect", "The Sagnac relativistic phase shift effect"],
    "Quel phénomène hydrodynamique engendre une force transversale de portance sur un cylindre ou une sphère en rotation dans un écoulement ?",
    ["L'effet Magnus, résultant d'une asymétrie de vitesse et de pression créée par l'entraînement de la couche limite", "La dérive thermique de poussée d'Archimède de Boussinesq, générant la convection par écarts de masse volumique", "L'effet de colonne rigide géostrophique de Taylor-Proudman", "Le déphasage optique relativiste de l'effet Sagnac"]],

  ["What tendency causes a moving fluid jet to adhere to an adjacent curved solid surface rather than continuing in a straight trajectory?",
    ["The Coanda effect", "The Venturi suction effect", "The Fanno frictional choking effect", "The Rayleigh thermal deflection effect"],
    "Quelle tendance conduit un jet de fluide en mouvement à épouser une surface solide convexe voisine plutôt qu'à suivre une trajectoire rectiligne ?",
    ["L'effet Coanda", "L'effet d'aspiration Venturi", "L'effet de blocage par frottement de Fanno", "L'effet de déflexion thermique de Rayleigh"]],

  // 41-50: Navier-Stokes Equations & Viscous Flow
  ["What fundamental equations, formulated by Claude-Louis Navier and George Gabriel Stokes, express Newton's second law for viscous fluid motion?",
    ["The Navier-Stokes equations (rho * Du/Dt = -grad(P) + mu * grad^2(u) + rho * g)", "The Euler-Lagrange equations of stationary action for generalized conservative mechanical systems", "The Maxwell-Boltzmann statistical transport equations", "The Korteweg-de Vries non-linear solitary wave equations"],
    "Quelles équations fondamentales, établies par Navier et Stokes, traduisent la deuxième loi de Newton pour un fluide visqueux en mouvement ?",
    ["Les équations de Navier-Stokes (rho * Du/Dt = -grad(P) + mu * Delta(u) + rho * g)", "Les équations d'Euler-Lagrange de l'action stationnaire pour des systèmes mécaniques conservatifs généralisés", "Les équations de transport statistique de Maxwell-Boltzmann", "Les équations non linéaires de propagation de Korteweg-de Vries"]],

  ["What physical hypothesis relates viscous shear stress linearly to velocity gradients in the derivation of the Navier-Stokes equations?",
    ["Stokes' hypothesis for Newtonian fluids, assuming a linear isotropic stress-strain rate tensor relation", "Hooke's elastic spring law for solid crystalline lattices, assuming linear displacement versus restorative force", "Fourier's linear law of thermal heat conduction across interfaces", "Fick's law of molecular species mass diffusion in porous media"],
    "Quelle hypothèse physique relie linéairement la contrainte visqueuse aux gradients de vitesse dans les équations de Navier-Stokes ?",
    ["L'hypothèse de Stokes pour les fluides newtoniens, postulant un tenseur des contraintes visqueuses isotrope et linéaire", "La loi d'élasticité linéaire de Hooke pour les réseaux cristallins, reliant proportionnellement la contrainte à la déformation élastique", "La loi de conduction thermique de Fourier appliquée aux interfaces de contact", "La loi de diffusion moléculaire de Fick dans les milieux poreux"]],

  ["What fundamental boundary condition assumes that viscous fluid molecules in direct contact with a solid surface possess zero relative velocity to that surface?",
    ["The no-slip boundary condition (u_fluid = u_wall)", "The free-slip tangential velocity condition along idealized frictionless slip boundaries", "The Robin mixed impedance boundary condition", "The Knudsen molecular Knudsen slip condition"],
    "Quelle condition aux limites fondamentale impose que les molécules de fluide au contact direct d'une paroi solide ont une vitesse relative nulle ?",
    ["La condition de non-glissement à la paroi (u_fluide = u_paroi)", "La condition de glissement parfait tangentiel sans aucun frottement pariétal sur parois idéales", "La condition mixte d'impédance acoustique de Robin", "La condition de saut de vitesse moléculaire de Knudsen"]],

  ["What classic exact solution of the Navier-Stokes equations describes steady laminar flow between two parallel infinite plates, one of which moves tangentially?",
    ["Planar Couette flow, exhibiting a linear velocity profile across the gap (u(y) = U * y / h)", "Hagen-Poiseuille flow, exhibiting a parabolic axisymmetric velocity profile across circular conduit cross-sections", "Blasius boundary layer flow, exhibiting an asymptotic error function profile", "Von Karman swirling flow, exhibiting spiral centrifugal streamlines"],
    "Quelle solution exacte des équations de Navier-Stokes décrit l'écoulement laminaire permanent entre deux plaques planes parallèles dont l'une est en mouvement ?",
    ["L'écoulement de Couette plan, présentant un profil de vitesse linéaire dans l'entrefer (u(y) = U * y / h)", "L'écoulement de Hagen-Poiseuille, caractérisé par un profil parabolique de révolution dans une section circulaire", "L'écoulement de couche limite de Blasius, modélisé par une fonction d'autosimilarité", "L'écoulement tourbillonnaire de von Kármán induit par un disque tournant"]],

  ["What velocity profile characterizes fully developed laminar flow of a Newtonian fluid through a straight circular pipe (Hagen-Poiseuille flow)?",
    ["A parabolic velocity profile, with maximum velocity on the centerline equal to twice the cross-sectional mean velocity", "A perfectly uniform plug flow velocity profile across eighty percent of the pipe radius with thin boundary layers", "A logarithmic velocity profile matching the universal law of the wall", "A triangular velocity profile peaking at fifty percent of the radius"],
    "Quel profil de vitesse caractérise l'écoulement laminaire établi d'un fluide newtonien dans une conduite cylindrique rectiligne (Hagen-Poiseuille) ?",
    ["Un profil de vitesse parabolique, avec une vitesse maximale axiale égale au double de la vitesse moyenne", "Un profil d'écoulement bouchon plat occupant 80 % du rayon intérieur du tube avec couches limites pariétales fines", "Un profil de vitesse logarithmique régi par la loi universelle de paroi", "Un profil triangulaire présentant une pointe à mi-rayon de la conduite"]],

  ["How does the volumetric flow rate Q scale with pipe radius r in the Hagen-Poiseuille equation for laminar flow?",
    ["Flow rate scales with the fourth power of the radius (Q proportional to r^4)", "Flow rate scales linearly with the pipe radius (Q proportional to r)", "Flow rate scales with the square root of the radius (Q proportional to sqrt(r))", "Flow rate scales with the second power of the radius (Q proportional to r^2)"],
    "Comment le débit volumique Q varie-t-il en fonction du rayon r de la conduite dans la loi de Hagen-Poiseuille en régime laminaire ?",
    ["Le débit est proportionnel à la puissance 4 du rayon (Q proportionnel à r^4)", "Le débit varie de manière strictement linéaire avec le rayon (Q proportionnel à r)", "Le débit varie comme la racine carrée du rayon (Q proportionnel à sqrt(r))", "Le débit est proportionnel au carré du rayon de la conduite (Q proportionnel à r^2)"]],

  ["What term is given to extremely slow viscous flow where inertia forces are negligible compared to viscous forces (Reynolds number much less than 1)?",
    ["Creeping flow (or Stokes flow)", "Hypersonic boundary layer flow", "Inviscid potential circulation flow", "Supercritical hydraulic jump flow"],
    "Comment qualifie-t-on un écoulement visqueux très lent où les forces d'inertie sont négligeables devant les forces visqueuses (Reynolds << 1) ?",
    ["Un écoulement rampant (ou écoulement de Stokes)", "Un écoulement de couche limite hypersonique", "Un écoulement potentiel de circulation parfaite", "Un écoulement hydraulique de ressaut supercritique"]],

  ["What famous formula calculates the viscous drag force F on a small sphere of radius r moving at slow velocity v through a fluid of viscosity mu (Stokes flow)?",
    ["Stokes' drag law (F_drag = 6 * pi * mu * r * v)", "Newton's turbulent drag law (F_drag = 1/2 * rho * v^2 * C_d * A)", "Oseen's second-order inertia corrected drag formula", "Hadamard-Rybczynski internal droplet circulation formula"],
    "Quelle formule célèbre exprime la force de traînée visqueuse s'exerçant sur une sphère de rayon r en translation lente à la vitesse v (écoulement de Stokes) ?",
    ["La loi de traînée de Stokes (F_traînée = 6 * pi * mu * r * v)", "La loi de traînée turbulente de Newton (F_traînée = 1/2 * rho * v^2 * C_d * A)", "La formule de correction d'inertie au second ordre d'Oseen", "La formule de circulation interne de goutte de Hadamard-Rybczynski"]],

  ["What is the Millennium Prize problem associated with the 3D Navier-Stokes equations formulated by the Clay Mathematics Institute in 2000?",
    ["Proving whether smooth, physically reasonable mathematical solutions always exist globally in time for all initial conditions", "Finding a closed-form universal analytical formula for the exact solution of turbulent pipe flow across all Reynolds numbers", "Proving that the Reynolds number of a fluid can never exceed infinity", "Proving that viscous dissipation violates the second law of thermodynamics"],
    "En quoi consiste le problème du prix du millénaire de l'Institut Clay relatif aux équations de Navier-Stokes en 3D ?",
    ["Démontrer si des solutions régulières de classe C-infini existent toujours globalement en temps pour toute condition initiale", "Trouver une formule analytique exacte universelle décrivant la turbulence pleinement développée en conduite pour tout Reynolds", "Démontrer qu'un nombre de Reynolds ne peut jamais diverger vers l'infini", "Démontrer que la dissipation visqueuse contredit le second principe de la thermodynamique"]],

  ["What is the physical meaning of the viscous dissipation function Phi in the fluid thermal energy equation?",
    ["The rate at which mechanical kinetic energy is irreversibly converted into thermal internal energy via viscous friction", "The rate of acoustic radiation generated by turbulent eddy collisions", "The rate of entropy reduction during isentropic expansions", "The thermal conduction flux diffusing across the solid boundary"],
    "Quelle est la signification physique de la fonction de dissipation visqueuse Phi dans l'équation de l'énergie d'un fluide ?",
    ["Le taux de conversion irréversible de l'énergie cinétique mécanique en énergie thermique par frottement visqueux", "Le taux de rayonnement acoustique produit par la collision des tourbillons turbulents", "Le taux de diminution d'entropie au cours des détentes isentropiques", "Le flux de conduction thermique diffusant à travers la paroi solide"]],

  // 51-60: Dimensional Analysis & Dimensionless Numbers
  ["What theorem in dimensional analysis states that an equation involving n physical variables with k base physical dimensions can be reduced to (n - k) dimensionless groups?",
    ["The Buckingham Pi theorem", "The Fourier dimensional homogeneity theorem", "The Rayleigh method of dimensional exponents", "The Vaschy-Vaschy algebraic reduction lemma"],
    "Quel théorème d'analyse dimensionnelle affirme qu'une relation physique liant n variables à k dimensions fondamentales se réduit à (n - k) nombres sans dimension ?",
    ["Le théorème Pi de Buckingham (ou théorème de Vaschy-Buckingham)", "Le principe d'homogénéité dimensionnelle de Fourier", "La méthode des indices dimensionnels de Rayleigh", "Le lemme de réduction algébrique des variables de Vaschy"]],

  ["What physical ratio is represented by the Reynolds number (Re = rho * v * L / mu) in fluid mechanics?",
    ["The ratio of inertial forces to viscous forces in the flow", "The ratio of flow velocity to local speed of sound", "The ratio of inertial forces to gravitational forces", "The ratio of surface tension forces to pressure forces"],
    "Quel rapport de forces physiques est représenté par le nombre de Reynolds (Re = rho * v * L / mu) en mécanique des fluides ?",
    ["Le rapport des forces d'inertie sur les forces visqueuses de l'écoulement", "Le rapport de la vitesse d'écoulement sur la vitesse locale du son", "Le rapport des forces d'inertie sur les forces gravitationnelles", "Le rapport des forces de tension superficielle sur les forces de pression"]],

  ["What dimensionless number, defined as Fr = v / sqrt(g * L), governs open-channel flows and free-surface wave phenomena?",
    ["The Froude number, representing the ratio of inertial forces to gravitational forces", "The Weber number, representing the ratio of inertial forces to surface tension", "The Mach number, representing the ratio of inertial forces to compressibility", "The Euler number, representing the ratio of pressure drop to dynamic pressure"],
    "Quel nombre sans dimension, défini par Fr = v / sqrt(g * L), régit les écoulements à surface libre et les vagues gravitaires ?",
    ["Le nombre de Froude, représentant le rapport des forces d'inertie sur les forces de pesanteur", "Le nombre de Weber, représentant le rapport des forces d'inertie sur la tension superficielle", "Le nombre de Mach, représentant le rapport des forces d'inertie sur la compressibilité", "Le nombre d'Euler, représentant le rapport de la perte de charge sur la pression dynamique"]],

  ["What dimensionless number, defined as Ma = v / c, characterizes the importance of fluid compressibility effects in high-speed flows?",
    ["The Mach number, representing the ratio of flow velocity to the local speed of sound", "The Knudsen number, representing the ratio of mean free path to length scale", "The Strouhal number, representing the ratio of oscillatory frequency to convective speed", "The Cauchy number, representing the ratio of inertial forces to elastic forces"],
    "Quel nombre sans dimension, défini par Ma = v / c, caractérise l'influence de la compressibilité du fluide dans les écoulements rapides ?",
    ["Le nombre de Mach, représentant le rapport de la vitesse d'écoulement sur la vitesse du son", "Le nombre de Knudsen, mesurant le rapport du libre parcours moyen à la dimension caractéristique", "Le nombre de Strouhal, représentant la fréquence d'oscillation adimensionnelle", "Le nombre de Cauchy, mesurant le rapport des forces d'inertie sur les forces élastiques"]],

  ["What dimensionless number, defined as We = rho * v^2 * L / gamma, governs droplet breakup, atomization, and bubble dynamics?",
    ["The Weber number, representing the ratio of inertial forces to interfacial surface tension forces", "The Ohnesorge number, representing viscous forces over surface tension", "The Bond number (or Eotvos number), representing gravitational forces over surface tension", "The Capillary number, representing viscous forces over interfacial tension"],
    "Quel nombre sans dimension, défini par We = rho * v^2 * L / gamma, régit la pulvérisation, la fragmentation des gouttes et la formation des bulles ?",
    ["Le nombre de Weber, représentant le rapport des forces d'inertie sur les forces de tension superficielle", "Le nombre d'Ohnesorge, reliant les forces visqueuses aux forces de tension de surface", "Le nombre de Bond (ou d'Eötvös), comparant la gravité à la tension superficielle", "Le nombre capillaire, mesurant le rapport des forces visqueuses sur la tension d'interface"]],

  ["What dimensionless number, defined as Ca = mu * v / gamma, characterizes the relative balance between viscous forces and capillary surface tension?",
    ["The Capillary number (Ca)", "The Marangoni thermal number (Ma)", "The Morton fluid property number (Mo)", "The Archimedes buoyancy number (Ar)"],
    "Quel nombre adimensionnel, défini par Ca = mu * v / gamma, caractérise l'équilibre entre forces visqueuses et tension superficielle à une interface ?",
    ["Le nombre capillaire (Ca)", "Le nombre de Marangoni thermique (Ma)", "Le nombre de Morton des propriétés du fluide (Mo)", "Le nombre d'Archimède de flottabilité (Ar)"]],

  ["What dimensionless number, defined as St = f * L / v, characterizes periodic vortex shedding frequency f behind bluff bodies?",
    ["The Strouhal number (St)", "The Womersley pulsatile flow number (alpha)", "The Rossby rotating flow number (Ro)", "The Ekman planetary boundary number (Ek)"],
    "Quel nombre sans dimension, défini par St = f * L / v, caractérise la fréquence d'échappement tourbillonnaire périodique f derrière un obstacle ?",
    ["Le nombre de Strouhal (St)", "Le nombre d'écoulement pulsatile de Womersley (alpha)", "Le nombre de rotation géostrophique de Rossby (Ro)", "Le nombre de couche limite planétaire d'Ekman (Ek)"]],

  ["What dimensionless number, defined as Pr = nu / alpha = mu * Cp / k, compares momentum diffusivity to thermal diffusivity?",
    ["The Prandtl number (Pr)", "The Schmidt mass transfer number (Sc)", "The Lewis diffusion number (Le)", "The Peclet convection number (Pe)"],
    "Quel nombre sans dimension, défini par Pr = nu / alpha = mu * Cp / k, compare la diffusivité de la quantité de mouvement à la diffusivité thermique ?",
    ["Le nombre de Prandtl (Pr)", "Le nombre de transfert de masse de Schmidt (Sc)", "Le nombre de diffusion combinée de Lewis (Le)", "Le nombre de convection thermique de Péclet (Pe)"]],

  ["What dimensionless number, defined as Ra = Gr * Pr, determines the onset of natural thermal buoyancy-driven convection in fluids?",
    ["The Rayleigh number (Ra)", "The Grashof buoyancy number (Gr)", "The Nusselt heat transfer coefficient (Nu)", "The Richardson stratification number (Ri)"],
    "Quel nombre adimensionnel, défini par Ra = Gr * Pr, gouverne le déclenchement de la convection naturelle thermique dans un fluide au repos ?",
    ["Le nombre de Rayleigh (Ra)", "Le nombre de flottabilité de Grashof (Gr)", "Le coefficient adimensionnel de transfert thermique de Nusselt (Nu)", "Le nombre de stratification de Richardson (Ri)"]],

  ["What three similarity criteria must be satisfied between a scaled model and a full-size prototype to achieve complete hydrodynamic similitude?",
    ["Geometric similitude, kinematic similitude, and dynamic similitude", "Volumetric similitude, thermal similitude, and acoustic similitude", "Tensile similitude, elastic similitude, and plastic similitude", "Chemical similitude, isotopic similitude, and magnetic similitude"],
    "Quels sont les trois critères de similitude fondamentaux devant être respectés entre une maquette et un prototype en soufflerie ou bassin d'essais ?",
    ["La similitude géométrique, la similitude cinématique et la similitude dynamique", "La similitude volumétrique, la similitude thermique et la similitude acoustique", "La similitude élastique, la similitude plastique et la similitude de traction", "La similitude chimique, la similitude isotopique et la similitude magnétique"]],

  // 61-70: Laminar vs Turbulent Flow & Boundary Layers
  ["Who introduced the groundbreaking concept of the hydrodynamic boundary layer in 1904, revolutionizing fluid mechanics?",
    ["Ludwig Prandtl", "Theodore von Karman", "Osborne Reynolds", "Heinrich Blasius"],
    "Qui a révolutionné la mécanique des fluides en 1904 en introduisant le concept fondamental de couche limite hydrodynamique ?",
    ["Ludwig Prandtl", "Theodore von Kármán", "Osborne Reynolds", "Heinrich Blasius"]],

  ["What physical definition specifies the nominal boundary layer thickness delta over a solid surface?",
    ["The vertical distance from the wall where local flow velocity reaches ninety-nine percent of free-stream velocity (u = 0.99 * U_inf)", "The location where shear stress drops strictly to zero within the inner sublayer", "The distance where the local pressure equals ambient atmospheric static pressure", "The distance where flow temperature equals the thermodynamic critical temperature"],
    "Quelle définition physique délimite l'épaisseur nominale delta d'une couche limite se développant sur une paroi solide ?",
    ["La distance normale à la paroi où la vitesse atteint 99 % de la vitesse de l'écoulement libre (u = 0,99 * U_inf)", "La position où la contrainte de cisaillement s'annule strictement dans la sous-couche interne", "La distance où la pression locale équivaut à la pression statique atmosphérique", "La distance normale où la température rejoint la température critique thermodynamique"]],

  ["What fictional thickness delta* measures the distance by which external streamlines are displaced away from a wall due to fluid deceleration?",
    ["Displacement thickness (delta* = integral(0 to inf, (1 - u/U_inf) dy))", "Momentum thickness (theta = integral(0 to inf, u/U_inf * (1 - u/U_inf) dy))", "Energy dissipation thickness (delta_3)", "Enthalpy defect thickness (delta_h)"],
    "Quelle épaisseur fictive delta* quantifie la distance dont les lignes de courant extérieures sont repoussées hors de la paroi par ralentissement du fluide ?",
    ["L'épaisseur de déplacement (delta* = intégrale de 0 à l'infini de (1 - u/U_inf) dy)", "L'épaisseur de quantité de mouvement (theta = intégrale de u/U_inf * (1 - u/U_inf) dy)", "L'épaisseur de dissipation d'énergie cinétique (delta_3)", "L'épaisseur de déficit d'enthalpie thermique (delta_h)"]],

  ["What boundary layer thickness ratio, known as the shape factor H = delta* / theta, is used to diagnose imminent flow separation?",
    ["The boundary layer shape factor H, with laminar values around 2.6 and turbulent values around 1.3 to 1.4", "The skin friction velocity ratio u_tau / U_inf", "The turbulent intermittency factor gamma_t", "The Clauser pressure gradient parameter beta"],
    "Quel rapport d'épaisseurs, appelé facteur de forme H = delta* / theta, permet de détecter l'imminence d'un décollement de couche limite ?",
    ["Le facteur de forme H, valant environ 2,6 en laminaire et descendant à environ 1,3 à 1,4 en régime turbulent", "Le rapport de vitesse de frottement pariétal u_tau / U_inf", "Le facteur d'intermittence turbulente gamma_t", "Le paramètre de gradient de pression de Clauser beta"]],

  ["What mathematical condition along a solid surface marks the exact onset of boundary layer flow separation?",
    ["The wall shear stress vanishes ((du/dy) at y = 0 equals zero), followed by reverse flow downstream", "The local wall static pressure drops to zero gauge pressure", "The flow velocity accelerates beyond the local sonic speed threshold", "The turbulent kinetic energy drops identically to zero"],
    "Quelle condition mathématique à la paroi signale l'apparition exacte d'un décollement de la couche limite ?",
    ["La contrainte de cisaillement à la paroi s'annule ((du/dy) en y = 0 est nul), entraînant un écoulement inverse à l'aval", "La pression statique locale à la paroi chute à une valeur manométrique nulle", "La vitesse de l'écoulement franchit localement le seuil de vitesse sonique", "L'énergie cinétique turbulente s'annule identiquement sur la surface"]],

  ["What type of external pressure gradient causes fluid deceleration in a boundary layer and promotes premature boundary layer separation?",
    ["An adverse pressure gradient (dP/dx > 0, where pressure increases downstream)", "A favorable pressure gradient (dP/dx < 0, where pressure decreases downstream)", "A zero pressure gradient (dP/dx = 0 along flat plates)", "An isotropic hydrostatic pressure gradient (dP/dz = -rho*g)"],
    "Quel type de gradient de pression externe freine le fluide de la couche limite et favorise son décollement prématuré de la paroi ?",
    ["Un gradient de pression défavorable (ou adverse, dP/dx > 0, où la pression augmente vers l'aval)", "Un gradient de pression favorable (dP/dx < 0, où la pression diminue vers l'aval)", "Un gradient de pression nul (dP/dx = 0 le long d'une plaque plane)", "Un gradient de pression purement hydrostatique isotrope (dP/dz = -rho*g)"]],

  ["What similarity solution, derived in 1908, solves the steady laminar boundary layer equations over a semi-infinite flat plate with zero pressure gradient?",
    ["The Blasius boundary layer solution", "The Falkner-Skan wedge flow solution", "The Thwaites momentum integral method", "The Schlichting turbulent skin friction formula"],
    "Quelle solution d'autosimilarité, démontrée en 1908, résout les équations de couche limite laminaire permanente sur une plaque plane sans gradient de pression ?",
    ["La solution de couche limite de Blasius", "La solution d'écoulement sur dièdre de Falkner-Skan", "La méthode intégrale de quantité de mouvement de Thwaites", "La formule de frottement turbulent de Schlichting"]],

  ["What is the nominal critical Reynolds number (Re_crit = rho * v * D / mu) for transition from laminar to turbulent flow in smooth circular pipes?",
    ["Approximately 2300", "Approximately 500", "Approximately 50000", "Approximately 1000000"],
    "Quel est le nombre de Reynolds critique usuel (Re_crit = rho * v * D / mu) marquant la transition laminaire-turbulent dans une conduite circulaire lisse ?",
    ["Environ 2 300", "Environ 500", "Environ 50 000", "Environ 1 000 000"]],

  ["What universal mathematical law describes the mean velocity profile u+ = 1/kappa * ln(y+) + B in the logarithmic overlap layer of turbulent wall-bounded flows?",
    ["The universal law of the wall (von Karman logarithmic law)", "The Hagen-Poiseuille parabolic wall velocity distribution", "The Blasius fifth-power velocity profile law", "The Kolmogorov -5/3 turbulent power spectrum law"],
    "Quelle loi universelle décrit le profil de vitesse moyen u+ = 1/kappa * ln(y+) + B dans la zone logarithmique d'une couche limite turbulente pariétale ?",
    ["La loi universelle de paroi (loi logarithmique de von Kármán)", "La distribution parabolique de vitesse de paroi de Hagen-Poiseuille", "La loi de profil de vitesse en puissance 1/7 de Blasius", "La loi spectrale turbulente en puissance -5/3 de Kolmogorov"]],

  ["What concept, formulated by Andrei Kolmogorov in 1941, describes the transfer of kinetic energy from large turbulent eddies down to viscous dissipative microscales?",
    ["The turbulent energy cascade", "The Kelvin circulation invariant theorem", "The Taylor microscale convection freeze", "The Richardson Richardson extrapolation method"],
    "Quel concept fondamental, formulé par Andreï Kolmogorov en 1941, décrit le transfert d'énergie cinétique des grands tourbillons vers les petites échelles visqueuses dissipatives ?",
    ["La cascade d'énergie turbulente", "Le théorème d'invariance de circulation de Kelvin", "L'hypothèse de gel de la turbulence de Taylor", "La méthode d'extrapolation d'échelle de Richardson"]],

  // 71-80: Aerodynamics & Lift/Drag Mechanics
  ["What theorem in potential aerodynamics establishes that the lift per unit span L' on a 2D body is directly proportional to circulation Gamma?",
    ["The Kutta-Joukowski theorem (L' = rho_inf * V_inf * Gamma)", "The Lanchester-Prandtl finite wing lifting line theory", "The Betz aerodynamic rotor thrust momentum theorem", "The D'Alembert paradox virtual mass force theorem"],
    "Quel théorème fondamental de l'aérodynamique potentielle établit que la portance par unité d'envergure L' est proportionnelle à la circulation Gamma ?",
    ["Le théorème de Kutta-Jukowski (L' = rho_inf * V_inf * Gamma)", "La théorie des lignes portantes d'ailes de Lanchester-Prandtl", "Le théorème d'impulsion de capture de rotor de Betz", "Le théorème des forces de masse ajoutée de d'Alembert"]],

  ["What boundary condition at the sharp trailing edge of an airfoil dictates the physical amount of circulation required for smooth flow departure?",
    ["The Kutta condition, ensuring that flow leaves the sharp trailing edge smoothly without infinite velocity singularities", "The no-slip zero velocity wall condition", "The Helmholtz vortex sheet conservation condition", "The Rankine-Hugoniot sonic shock jump condition"],
    "Quelle condition physique au bord de fuite d'un profil aérodynamique détermine la valeur de la circulation requise pour un écoulement régulier ?",
    ["La condition de Kutta, assurant que l'écoulement quitte le bord de fuite effilé sans singularité de vitesse infinie", "La condition d'adhérence pariétale de vitesse nulle", "La condition de conservation de nappe tourbillonnaire de Helmholtz", "La condition de saut sonique de Rankine-Hugoniot"]],

  ["What form of aerodynamic drag is uniquely created on a three-dimensional finite-span wing as an unavoidable byproduct of generating lift?",
    ["Induced drag (or vortex drag), caused by trailing wingtip vortices and downwash", "Form drag (or pressure drag), caused by wake separation across bluff bodies", "Skin friction drag, caused by shear stresses across the wetted area", "Wave drag, caused by transonic shock wave formation"],
    "Quelle composante de traînée aérodynamique naît inévitablement sur une aile d'envergure finie tridimensionnelle du fait de la génération de portance ?",
    ["La traînée induite (ou traînée de vortex), engendrée par la déflexion de l'air vers le bas et les tourbillons marginaux", "La traînée de forme (ou de pression), issue du décollement du sillage sur un corps épais", "La traînée de frottement pariétal, causée par les contraintes visqueuses tangentielles", "La traînée d'onde, issue de la formation d'ondes de choc en régime transsonique"]],

  ["What wing planform geometry minimizes induced drag for a given aspect ratio according to Prandtl's lifting-line theory?",
    ["An elliptical lift distribution (and elliptical wing planform)", "A forward-swept sharp delta planform", "A rectangular constant-chord planform", "A circular ring-wing annular planform"],
    "Quelle forme en plan d'aile permet de minimiser la traînée induite pour un allongement donné selon la théorie des lignes portantes de Prandtl ?",
    ["Une distribution de portance elliptique (et une forme en plan elliptique)", "Une voilure en flèche inversée à profil delta aigu", "Une voilure rectangulaire à corde constante sans effilement", "Une voilure annulaire circulaire en anneau fermé"]],

  ["What geometric parameter of an aerodynamic wing is defined as the ratio of the square of the wingspan b to the total wing area S (AR = b^2 / S)?",
    ["Aspect ratio (AR)", "Taper ratio (lambda)", "Sweepback angle (Lambda)", "Dihedral angle (Gamma)"],
    "Quel paramètre géométrique d'une voilure est défini par le rapport du carré de l'envergure b sur la surface alaire S (AR = b^2 / S) ?",
    ["L'allongement (Aspect Ratio ou AR)", "Le rapport d'effilement (lambda)", "L'angle de flèche du bord d'attaque (Lambda)", "L'angle de dièdre géométrique (Gamma)"]],

  ["What device, mounted vertically at the tip of an aircraft wing, diffuses wingtip vortices and reduces induced drag?",
    ["A winglet (or blended wingtip device)", "A leading-edge Krueger flap", "A trailing-edge Fowler flap", "A vortex generator vane array"],
    "Quel appendice aérodynamique monté à l'extrémité d'une aile atténue le tourbillon marginal et réduit la traînée induite ?",
    ["Une ailette marginale (winglet)", "Un bec de bord d'attaque Krueger", "Un volet de courbure Fowler à fente", "Un générateur de tourbillons de bord d'attaque"]],

  ["What aerodynamic phenomenon occurs when the angle of attack of an airfoil exceeds a critical threshold, causing catastrophic loss of lift?",
    ["Aerodynamic stall, caused by massive boundary layer separation over the upper suction surface", "Aeroelastic flutter, caused by structural resonance with vortex shedding", "Mach buffet, caused by shockwave boundary layer oscillations", "Ground effect cushion, caused by trapped air pressure under the wing"],
    "Quel phénomène aérodynamique survient lorsque l'angle d'incidence d'un profil dépasse un seuil critique, provoquant une chute brutale de portance ?",
    ["Le décrochage aérodynamique, causé par le décollement massif de la couche limite à l'extrados", "Le flottement aéroélastique, provoqué par la résonance aéroélastique avec le sillage", "Le tremblement de Mach, engendré par l'oscillation des ondes de choc transsoniques", "L'effet de sol, causé par la surpression d'air emprisonnée sous la voilure"]],

  ["What small aerodynamic vanes mounted on an aircraft wing surface re-energize a tired boundary layer by mixing high-momentum free-stream fluid into the wall region?",
    ["Vortex generators (turbulators)", "Trim tabs and servo tabs", "Static discharge wicks", "Boundary layer suction perforations"],
    "Quelles petites ailettes inclinées fixées sur l'extrados réénergisent la couche limite en y injectant du fluide rapide par tourbillons ?",
    ["Les générateurs de tourbillons (vortex generators ou turbulateurs)", "Les compensateurs aérodynamiques de gouverne (flettners)", "Les déperditeurs de potentiel électrostatique", "Les fentes d'aspiration d'air de couche limite"]],

  ["What pattern of alternating, staggered vortices is shed periodically in the wake of a bluff cylindrical body at Reynolds numbers between ~47 and 100000?",
    ["A von Karman vortex street", "A Rankine vortex core array", "A Taylor-Couette cellular swirl", "A Kelvin-Helmholtz billow train"],
    "Quel sillage d'allées tourbillonnaires alternées s'échappe périodiquement derrière un cylindre pour des nombres de Reynolds compris entre 47 et 100 000 ?",
    ["L'allée de tourbillons de von Kármán", "Le réseau de tourbillons concentriques de Rankine", "Les cellules tourbillonnaires de Taylor-Couette", "Le train d'ondes de Kelvin-Helmholtz"]],

  ["What aerodynamic law relates the pressure coefficient Cp at low Mach numbers to its incompressible value via the Prandtl-Glauert compressibility transformation?",
    ["The Prandtl-Glauert rule (Cp = Cp,incompressible / sqrt(1 - Ma^2))", "The Karman-Tsien hodograph transformation formula", "The Laitone transonic correction relation", "The Ackeret supersonic linear pressure coefficient formula"],
    "Quelle règle aérodynamique classique corrige le coefficient de pression Cp d'un écoulement subsonique compressible à partir de sa valeur incompressible ?",
    ["La règle de compressibilité de Prandtl-Glauert (Cp = Cp,incompressible / sqrt(1 - Ma^2))", "La formule de transformation hodographique de Kármán-Tsien", "La relation de correction transsonique de Laitone", "La formule du coefficient de pression supersonique linéaire d'Ackeret"]],

  // 81-90: Compressible Flow & Shock Waves
  ["What thermodynamic formula calculates the speed of sound c in an ideal gas of heat capacity ratio gamma, gas constant R, and absolute temperature T?",
    ["The speed formula c = sqrt(gamma * R * T)","The linear product c = gamma * R * T","The hydrodynamic relation c = sqrt(2 * P / rho)","The temperature quotient c = R * T / sqrt(gamma)"],
    "Quelle formule thermodynamique permet de calculer la vitesse du son c dans un gaz parfait caractérisé par gamma, R et T ?",
    ["La formule de célérité c = sqrt(gamma * R * T)","La formule linéaire c = gamma * R * T","La relation hydrodynamique c = sqrt(2 * P / rho)","Le quotient thermique c = R * T / sqrt(gamma)"]],

  ["What converging-diverging nozzle geometry, invented by Carl Gustaf de Laval in 1888, accelerates a subsonic compressible gas to supersonic speeds?",
    ["A de Laval nozzle", "A Venturi restriction tube", "A Borda-Carnot sudden expansion nozzle", "A Pitot stagnation diffuser"],
    "Quelle géométrie de tuyère convergente-divergente, inventée par Carl Gustaf de Laval en 1888, permet d'accélérer un gaz jusqu'à des vitesses supersoniques ?",
    ["Une tuyère de Laval (convergente-divergente)", "Un tube déprimogène de Venturi", "Une tuyère à élargissement brusque de Borda-Carnot", "Un diffuseur de ralentissement de Pitot"]],

  ["What thermodynamic condition occurs at the narrowest cross-section (throat) of a choked de Laval nozzle operating at design conditions?",
    ["Sonic conditions (Mach 1.0), where mass flow rate reaches its maximum theoretical ceiling", "Hypersonic conditions (Mach 5.0) with localized plasma ionization", "Subsonic stagnation conditions with zero bulk fluid motion", "Complete isothermal condensation into a liquid aerosol stream"],
    "Quelle condition thermodynamique règne au col (section minimale) d'une tuyère de Laval amorcée fonctionnant à son débit maximal ?",
    ["Les conditions soniques (Mach 1,0), où le débit massique atteint son plafond critique de blocage", "Les conditions hypersoniques (Mach 5,0) avec ionisation partielle", "Les conditions d'arrêt subsonique avec vitesse moyenne nulle", "Une condensation isotherme totale en un brouillard d'aérosol liquide"]],

  ["What fundamental jump conditions, derived in the 19th century, relate fluid properties across a thin normal shock wave in compressible flow?",
    ["The Rankine-Hugoniot jump relations", "The Navier-Stokes boundary equations", "The Euler-Bernoulli beam relations", "The Saint-Venant shallow water equations"],
    "Quelles relations fondamentales de saut expriment la conservation de la masse, de la quantité de mouvement et de l'énergie à travers une onde de choc droite ?",
    ["Les relations de saut de Rankine-Hugoniot", "Les équations aux limites visqueuses de Navier-Stokes", "Les équations de flexion d'Euler-Bernoulli", "Les équations d'ondes longues de Saint-Venant"]],

  ["How do static pressure, temperature, and entropy change across a normal shock wave in supersonic flow?",
    ["Pressure, temperature, and entropy all increase abruptly, while flow Mach number drops from supersonic to subsonic", "Pressure drops to zero while temperature and entropy remain strictly conserved", "Entropy decreases abruptly while velocity accelerates to hypersonic levels", "Temperature drops while pressure increases isentropically without friction"],
    "Comment la pression statique, la température et l'entropie évoluent-elles à la traversée d'une onde de choc droite en régime supersonique ?",
    ["La pression statique, la température et l'entropie augmentent brusquement, tandis que le nombre de Mach devient subsonique", "La pression chute brutalement tandis que la température et l'entropie restent rigoureusement constantes", "L'entropie diminue brusquement tandis que la vitesse accélère vers des niveaux hypersoniques", "La température chute tandis que la pression croît de façon isentropique sans frottement"]],

  ["What type of isentropic continuous expansion process accelerates a supersonic flow around a convex corner without shock wave formation?",
    ["A Prandtl-Meyer expansion fan", "A von Neumann regular shock reflection", "A Taylor-Maccoll conical shock cone", "A Rayleigh thermal choking line"],
    "Quel processus d'expansion continue et isentropique accélère un écoulement supersonique contournant un angle convexe sans créer d'onde de choc ?",
    ["Un faisceau d'ondes de détente de Prandtl-Meyer", "Une réflexion régulière d'onde de choc de von Neumann", "Un cône de choc conique axisymétrique de Taylor-Maccoll", "Une ligne d'échauffement critique de Rayleigh"]],

  ["What half-angle mu describes the conical shock wave envelope generated by an object moving at supersonic Mach number Ma?",
    ["The Mach angle (mu = arcsin(1 / Ma))", "The Prandtl angle (nu_pm = arccos(Ma))", "The Brewster reflection angle (theta_b)", "The Taylor deflection angle (beta)"],
    "Quel demi-angle mu délimite le cône de Mach produit par un mobile se déplaçant à un nombre de Mach supersonique Ma ?",
    ["L'angle de Mach (mu = arcsin(1 / Ma))", "L'angle de détente de Prandtl (nu_pm = arccos(Ma))", "L'angle de réfraction limite de Brewster (theta_b)", "L'angle de déviation de choc de Taylor (beta)"]],

  ["What idealized one-dimensional compressible flow model analyzes gas flow through a constant-area duct with friction but zero heat transfer?",
    ["Fanno flow", "Rayleigh flow", "Couette flow", "Poiseuille flow"],
    "Quel modèle classique d'écoulement compressible 1D étudie l'écoulement dans une conduite de section constante avec frottement mais sans transfert thermique ?",
    ["L'écoulement de Fanno", "L'écoulement de Rayleigh", "L'écoulement de Couette", "L'écoulement de Poiseuille"]],

  ["What idealized one-dimensional compressible flow model analyzes gas flow through a constant-area duct with heat addition/rejection but zero friction?",
    ["Rayleigh flow", "Fanno flow", "Stokes flow", "Hele-Shaw flow"],
    "Quel modèle classique d'écoulement compressible 1D étudie l'écoulement dans une conduite de section constante avec apport de chaleur mais sans frottement ?",
    ["L'écoulement de Rayleigh", "L'écoulement de Fanno", "L'écoulement de Stokes", "L'écoulement de Hele-Shaw"]],

  ["What aerodynamic sonic boom component is created at ground level by the sharp pressure signature of a supersonic aircraft in flight?",
    ["An N-wave pressure signature, featuring an abrupt shock rise, linear expansion, and abrupt recompression shock", "A sinusoidal acoustic tone oscillating at the Helmholtz acoustic frequency", "A continuous ultrasonic white noise rumble without distinct wave fronts", "A solitary negative depression trough trailing behind the aircraft wake"],
    "Quelle forme d'onde de pression caractérise le bang sonique perçu au sol lors du passage d'un aéronef supersonique en vol stabilisé ?",
    ["Une signature de pression en onde en N, présentant un front de surpression, une détente linéaire et un choc de retour", "Une onde acoustique purement sinusoïdale vibrant à la fréquence de Helmholtz", "Un bruit blanc ultrasonore continu dépourvu de fronts d'ondes abrupts", "Un creux de dépression solitaire négatif suivant le sillage de l'appareil"]],

  // 91-100: Open Channel Flow, Waves & Hydraulic Phenomena
  ["What abrupt open-channel flow phenomenon transitions a rapid supercritical shallow stream into a deep subcritical tranquil flow?",
    ["A hydraulic jump", "A Kelvin-Helmholtz billow", "A hydraulic ram surge", "A vena contracta pinch"],
    "Quel phénomène hydraulique spectaculaire fait passer brutalement un écoulement torrentiel supercritique à un écoulement fluvial sous-critique ?",
    ["Un ressaut hydraulique", "Une volute de Kelvin-Helmholtz", "Un coup de bélier hydraulique", "Une striction de veine fluide"],
    ],

  ["What flow condition is characterized by a Froude number strictly equal to 1 (Fr = 1) in open-channel hydraulics?",
    ["Critical flow, where specific energy reaches its absolute minimum for a given volumetric flow rate", "Supercritical flow, where surface gravity waves cannot propagate upstream", "Subcritical flow, where gravitational inertia dominates momentum flux", "Stagnant hydrostatic equilibrium with zero free-surface slope"],
    "Quelle condition d'écoulement est définie par un nombre de Froude strictement égal à 1 (Fr = 1) dans un canal à surface libre ?",
    ["L'écoulement critique, où l'énergie spécifique est rigoureusement minimale pour un débit volumique donné", "L'écoulement torrentiel supercritique, où les ondes de surface ne peuvent remonter le courant", "L'écoulement fluvial sous-critique, où la pesanteur l'emporte sur l'énergie cinétique", "L'équilibre hydrostatique stagnant avec une pente de ligne d'eau nulle"]],

  ["What empirical formula, widely used in civil engineering, calculates the average velocity of uniform steady flow in open channels?",
    ["Manning's equation (v = (1/n) * R_h^(2/3) * S^(1/2))", "The Hazen-Williams pressurized pipe formula", "The Darcy-Weisbach head loss friction factor formula", "The Colebrook-White turbulent roughness equation"],
    "Quelle formule empirique classique du génie civil permet de calculer la vitesse moyenne d'un écoulement uniforme dans un canal ouvert ?",
    ["La formule de Manning (ou équation de Manning-Strickler, v = (1/n) * R_h^(2/3) * S^(1/2))", "La formule pour conduites sous pression de Hazen-Williams", "La formule universelle de perte de charge de Darcy-Weisbach", "L'équation implicite de rugosité turbulente de Colebrook-White"]],

  ["What hydrodynamic instability occurs at the sheared horizontal interface between two fluid layers moving at different velocities?",
    ["The Kelvin-Helmholtz instability, forming breaking vortex billows and rolls", "The Rayleigh-Taylor instability, caused by heavy fluid resting on light fluid", "The Plateau-Rayleigh instability, causing liquid jets to break into droplets", "The Saffman-Taylor viscous fingering instability in porous media"],
    "Quelle instabilité hydrodynamique se développe à l'interface cisaillée entre deux couches de fluides animées de vitesses relatives différentes ?",
    ["L'instabilité de Kelvin-Helmholtz, formant des enroulements tourbillonnaires en volutes", "L'instabilité de Rayleigh-Taylor, issue de la superposition d'un fluide lourd sur un fluide léger", "L'instabilité de Plateau-Rayleigh, brisant un jet liquide cylindrique en chapelet de gouttes", "L'instabilité de digitations visqueuses de Saffman-Taylor en milieu poreux"]],

  ["What hydrodynamic instability develops when a heavier dense fluid layer is placed on top of a lighter, less dense fluid under gravity?",
    ["The Rayleigh-Taylor instability, forming interpenetrating plumes and mushroom-shaped bubbles", "The Richtmyer-Meshkov instability, triggered by impulsive shock passage across interfaces", "The Benard-Marangoni thermocapillary convection cell instability", "The Crow instability, causing mutual coupling and looping of wingtip vortex pairs"],
    "Quelle instabilité hydrodynamique se produit lorsqu'un fluide dense repose sur un fluide plus léger dans le champ de pesanteur ?",
    ["L'instabilité de Rayleigh-Taylor, engendrant des panaches et des champignons de pénétration mutuelle", "L'instabilité de Richtmyer-Meshkov, déclenchée par le passage impulsif d'un choc", "L'instabilité de cellules de convection thermocapillaire de Bénard-Marangoni", "L'instabilité de Crow, provoquant la reconnexion et l'oscillation des tourbillons marginaux"]],

  ["What surface wave regime occurs when water depth h is significantly greater than half the wavelength lambda (h > lambda / 2)?",
    ["Deep-water gravity waves, where wave phase speed is independent of depth (c = sqrt(g * lambda / (2*pi)))", "Shallow-water long waves, where wave phase speed depends only on water depth (c = sqrt(g * h))", "Capillary ripples, where surface tension dominates gravitational restoring forces", "Solitary waves (solitons), governed by balance between dispersion and non-linearity"],
    "Quel régime d'ondes de surface caractérise une houle se propageant sur un plan d'eau de profondeur h supérieure à la demi-longueur d'onde (h > lambda / 2) ?",
    ["Les ondes de gravité en eau profonde, où la célérité est indépendante du fond (c = sqrt(g * lambda / (2*pi)))", "Les ondes longues en eau peu profonde, où la célérité ne dépend que de la profondeur (c = sqrt(g * h))", "Les rides capillaires, où la tension superficielle surpasse la force de rappel gravitaire", "Les ondes solitaires (solitons), régies par l'équilibre entre dispersion et non-linéarité"]],

  ["What mathematical non-linear partial differential equation models solitary water waves (solitons) in shallow channels?",
    ["The Korteweg-de Vries (KdV) equation", "The nonlinear Schrodinger equation (NLSE)", "The Kadomtsev-Petviashvili 2D wave equation", "The Boussinesq weakly dispersive water wave system"],
    "Quelle équation aux dérivées partielles non linéaire modélise la propagation d'ondes solitaires (solitons) dans un canal peu profond ?",
    ["L'équation de Korteweg-de Vries (KdV)", "L'équation de Schrödinger non linéaire (NLSE)", "L'équation d'ondes bidimensionnelle de Kadomtsev-Petviashvili", "Le système d'équations faiblement dispersives de Boussinesq"]],

  ["What pressure surge phenomenon, also called water hammer, occurs in a pipeline when fluid flow is abruptly stopped by closing a valve?",
    ["Hydraulic water hammer, generating acoustic shock pressure waves that traverse the pipe at the speed of sound", "Vortical cavitational implosion, eroding metal valve seats through micro-jetting", "Peristaltic pipe resonance, caused by laminar boundary layer detachment", "Static head siphonage, causing atmospheric backflow through upstream reservoirs"],
    "Quel phénomène de surpression transitoire violent (coup de bélier) se produit dans une canalisation lors de la fermeture brutale d'une vanne ?",
    ["Le coup de bélier hydraulique, générant des ondes de choc élastiques se propageant à la vitesse du son", "L'implosion de cavitation tourbillonnaire, érodant les sièges de soupape par micro-jets", "La résonance péristaltique pariétale, issue du décollement laminaire de la couche limite", "Le siphonnage de charge statique, aspirant l'air atmosphérique dans le réseau amont"]],

  ["What dimensionless number determines the transition between surface gravity waves and surface capillary waves (ripples)?",
    ["The Bond number (or Eotvos number), comparing gravitational body forces to surface tension forces", "The Froude number, comparing convective inertia to gravitational acceleration", "The Reynolds number, comparing dynamic inertia to molecular viscous dissipation", "The Mach number, comparing wave velocity to acoustic bulk elasticity"],
    "Quel nombre adimensionnel gouverne la transition entre les vagues de gravité et les rides capillaires de surface ?",
    ["Le nombre de Bond (ou d'Eötvös), comparant les forces de pesanteur aux forces de tension de surface", "Le nombre de Froude, comparant l'inertie convective à l'accélération de pesanteur", "Le nombre de Reynolds, comparant l'inertie dynamique à la dissipation visqueuse", "Le nombre de Mach, comparant la célérité d'onde à l'élasticité acoustique du fluide"]],

  ["What rotating fluid instability creates toroidal counter-rotating vortex cells between two concentric cylinders with an inner rotating cylinder?",
    ["Taylor-Couette flow (Taylor vortex instability)", "Von Karman swirling vortex breakdown", "Rayleigh-Benard thermal convection rolls", "Poiseuille pipe core swirl instability"],
    "Quelle instabilité hydrodynamique donne naissance à des tores tourbillonnaires contrarotatifs entre deux cylindres coaxiaux dont l'intérieur tourne ?",
    ["L'écoulement de Taylor-Couette (ou instabilité tourbillonnaire de Taylor)", "L'éclatement de tourbillon tournoyant de von Kármán", "Les rouleaux de convection thermique de Rayleigh-Bénard", "L'instabilité de vrille au cœur d'un tube de Poiseuille"]],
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
  name: 'Fluid Dynamics & Bernoulli Principle',
  nameFr: 'Mécanique des Fluides et Théorème de Bernoulli',
  slug: SLUG,
  category: 'science',
  tags: ['physics', 'fluids'],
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

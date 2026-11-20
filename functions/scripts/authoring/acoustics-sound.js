const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'acoustics-and-sound-wave-mechanics';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // Q1
  [
    "What fundamental wave classification describes acoustic sound waves propagating through fluids such as air and water?",
    ["Longitudinal waves consisting of alternating compressions and rarefactions", "Transverse shear waves oscillating strictly perpendicular to the direction of wave travel", "Torsional waves twisting the fluid volume periodically along the central propagation axis", "Electromagnetic surface waves guided by liquid-gas boundary interfaces"],
    "Quel type fondamental d'onde décrit la propagation du son dans les fluides comme l'air et l'eau ?",
    ["Des ondes longitudinales composées de compressions et de raréfaction successives", "Des ondes transversales de cisaillement oscillant orthogonalement à la trajectoire de l'onde", "Des ondes de torsion provoquant une rotation périodique axiale du volume de fluide", "Des ondes électromagnétiques de surface guidées par l'interface de séparation liquide-gaz"]
  ],
  // Q2
  [
    "In which medium can acoustic sound propagate as both longitudinal waves and transverse shear waves?",
    ["Elastic solid media such as metals, rock, and crystalline structures", "Pure homogeneous liquid water under standard atmospheric temperature and pressure", "Ideal compressible gases undergoing reversible adiabatic expansions", "Supercritical fluid mixtures maintained above their thermodynamic critical point"],
    "Dans quel milieu le son peut-il se propager à la fois sous forme d'ondes longitudinales et d'ondes transversales ?",
    ["Les milieux solides élastiques comme les métaux, la roche et les structures cristallines", "L'eau liquide pure et homogène sous conditions normales de température et de pression", "Les gaz compressibles parfaits subissant des détentes adiabatiques réversibles", "Les mélanges de fluides supercritiques au-delà de leur point critique thermodynamique"]
  ],
  // Q3
  [
    "How does the local oscillatory particle velocity in an acoustic wave compare to the acoustic wave phase velocity in air?",
    ["Particle velocity is typically several orders of magnitude smaller than wave speed", "Particle velocity is strictly equal to the wave phase speed across all homogeneous points in the acoustic field", "Particle velocity is always substantially greater than the acoustic phase speed", "Particle velocity remains strictly constant while wave phase speed oscillates"],
    "Comment la vitesse d'oscillation locale des particules se compare-t-elle à la célérité de l'onde sonore dans l'air ?",
    ["La vitesse particulaire est généralement de plusieurs ordres de grandeur inférieure à la vitesse de l'onde", "La vitesse particulaire est rigoureusement égale à la célérité de propagation de l'onde en tout point du champ acoustique", "La vitesse particulaire est toujours nettement supérieure à la vitesse de phase acoustique", "La vitesse particulaire demeure strictement constante tandis que la célérité de l'onde oscille"]
  ],
  // Q4
  [
    "Why did Sir Isaac Newton's original theoretical calculation in the Principia underestimate the measured speed of sound in air by roughly sixteen percent?",
    ["He incorrectly assumed that acoustic compressions and expansions occur isothermally", "He failed to account for the gravitational curvature of the Earth's atmosphere", "He treated air as a dense incompressible liquid rather than an ideal gas", "He assumed that sound waves were purely transverse shear oscillations rather than longitudinal mechanical waves"],
    "Pourquoi le calcul théorique initial d'Isaac Newton dans les Principia sous-estimait-il la vitesse du son dans l'air d'environ seize pour cent ?",
    ["Il supposait à tort que les compressions et dilatations acoustiques étaient isothermes", "Il négligeait l'influence de la courbure gravitationnelle de l'atmosphère terrestre", "Il modélisait l'air comme un liquide dense et incompressible plutôt qu'un gaz parfait", "Il considérait les ondes acoustiques comme des oscillations purement transversales de cisaillement et non longitudinales"]
  ],
  // Q5
  [
    "Which French mathematician corrected Newton's formula by demonstrating that acoustic cycles occur so rapidly that they are adiabatic rather than isothermal?",
    ["Pierre-Simon Laplace", "Joseph Fourier", "Siméon Denis Poisson", "Jean le Rond d'Alembert"],
    "Quel mathématicien français a corrigé la formule de Newton en démontrant que les cycles acoustiques sont adiabatiques et non isothermes ?",
    ["Pierre-Simon Laplace", "Joseph Fourier", "Siméon Denis Poisson", "Jean le Rond d'Alembert"]
  ],
  // Q6
  [
    "In the Newton-Laplace equation for the speed of sound c = sqrt(K_s / rho), what does the parameter K_s represent?",
    ["The isentropic or adiabatic bulk modulus of the medium", "The isothermal compressibility coefficient of the gas", "The dynamic shear viscosity of the fluid continuum", "The static thermodynamic equilibrium pressure of the fluid"],
    "Dans l'équation de Newton-Laplace de la vitesse du son c = sqrt(K_s / rho), que représente le paramètre K_s ?",
    ["Le module de compressibilité isentropique ou adiabatique du milieu", "Le coefficient de compressibilité isotherme du gaz considéré", "La viscosité dynamique de cisaillement du continuum fluide", "La pression thermodynamique statique d'équilibre du fluide"]
  ],
  // Q7
  [
    "What is the approximate speed of sound in dry air at sea level at a standard temperature of twenty degrees Celsius?",
    ["About three hundred and forty-three metres per second", "About one hundred and twenty metres per second", "About nine hundred and eighty metres per second", "About one thousand and five hundred metres per second"],
    "Quelle est la vitesse approximative du son dans l'air sec au niveau de la mer à une température de vingt degrés Celsius ?",
    ["Environ trois cent quarante-trois mètres par seconde", "Environ cent vingt mètres par seconde", "Environ neuf cent quatre-vingts mètres par seconde", "Environ mille cinq cents mètres par seconde"]
  ],
  // Q8
  [
    "How does the speed of sound in air vary with dry bulb ambient temperature?",
    ["It increases proportionally to the square root of the absolute temperature in kelvins", "It decreases linearly as temperature increases due to thermal air expansion", "It remains strictly invariant with temperature as long as atmospheric pressure is constant", "It increases quadratically with temperature in degrees Celsius"],
    "Comment la vitesse du son dans l'air varie-t-elle avec la température ambiante ?",
    ["Elle augmente proportionnellement à la racine carrée de la température absolue en kelvins", "Elle diminue de manière linéaire quand la température s'élève en raison de la dilatation", "Elle demeure strictement constante avec la température tant que la pression est stable", "Elle croît de façon quadratique avec la température exprimée en degrés Celsius"]
  ],
  // Q9
  [
    "What is the approximate speed of sound in liquid fresh water at room temperature?",
    ["About one thousand four hundred and eighty metres per second", "About three hundred and forty metres per second", "About three thousand four hundred and twenty metres per second", "About eight hundred and fifty metres per second"],
    "Quelle est la vitesse approximative du son dans l'eau douce liquide à température ambiante ?",
    ["Environ mille quatre cent quatre-vingts mètres par seconde", "Environ trois cent quarante mètres par seconde", "Environ trois mille quatre cent vingt-cinq mètres par seconde", "Environ huit cent cinquante mètres par seconde"]
  ],
  // Q10
  [
    "Why does sound travel substantially faster in structural steel than in ambient air?",
    ["Steel has a vastly higher elastic bulk and shear modulus relative to its density", "Steel molecules are charged and transmit sound via electrostatic Coulomb repulsion", "Longitudinal sound waves do not suffer any acoustic attenuation or damping in steel", "Solid materials experience no thermal expansion during acoustic wave transmission"],
    "Pourquoi le son se propage-t-il beaucoup plus vite dans l'acier de construction que dans l'air ambiant ?",
    ["L'acier possède un module d'élasticité très élevé par rapport à sa masse volumique", "Les molécules d'acier sont chargées et propagent le son par répulsion coulombienne", "Les ondes sonores longitudinales ne subissent aucun amortissement dans l'acier", "Les matériaux solides ne subissent aucune dilatation thermique lors du passage de l'onde"]
  ],
  // Q11
  [
    "How is specific acoustic impedance Z mathematically defined for a plane acoustic wave propagating through an elastic medium?",
    ["The product of the medium mass density and the acoustic phase speed (Z = rho * c)", "The ratio of the medium mass density to the acoustic wave frequency (Z = rho / f)", "The product of acoustic wavelength and static atmospheric pressure (Z = lambda * P)", "The square root of the medium density divided by wave speed (Z = sqrt(rho / c))"],
    "Comment l'impédance acoustique spécifique Z est-elle définie pour une onde plane dans un milieu élastique ?",
    ["Le produit de la masse volumique du milieu par la célérité du son (Z = rho * c)", "Le rapport de la masse volumique du milieu sur la fréquence de l'onde (Z = rho / f)", "Le produit de la longueur d'onde acoustique par la pression statique (Z = lambda * P)", "La racine carrée de la masse volumique divisée par la vitesse (Z = sqrt(rho / c))"]
  ],
  // Q12
  [
    "What is the standard SI-derived unit of specific acoustic impedance?",
    ["The rayl, equivalent to one pascal-second per metre", "The poiseuille, equivalent to one pascal-second", "The hertz, equivalent to one cycle per second", "The newton per square metre per second"],
    "Quelle est l'unité dérivée du Système international pour l'impédance acoustique spécifique ?",
    ["Le rayl, équivalant à un pascal-seconde par mètre", "Le poiseuille, équivalant à un pascal-seconde", "Le hertz, équivalant à un cycle par seconde", "Le newton par mètre carré et par seconde"]
  ],
  // Q13
  [
    "What physical phenomenon occurs when an acoustic wave encounters a sharp boundary between two media with vastly different acoustic impedances?",
    ["Most acoustic energy is reflected back into the initial medium rather than transmitted", "The wave frequency permanently shifts upward to match the second medium", "Total acoustic absorption occurs instantaneously with complete thermodynamic conversion directly into heat energy", "The wave transforms permanently into an electromagnetic microwave emission"],
    "Que se passe-t-il lorsqu'une onde acoustique rencontre une interface entre deux milieux d'impédances très différentes ?",
    ["La majeure partie de l'énergie acoustique est réfléchie plutôt que transmise", "La fréquence de l'onde augmente pour s'adapter au second milieu", "Une absorption totale se produit instantanément avec conversion thermodynamique complète de l'énergie en chaleur", "L'onde se transforme de manière irréversible en rayonnement micro-onde"]
  ],
  // Q14
  [
    "Under what condition is the acoustic power transmission coefficient between two adjacent acoustic media maximized at one hundred percent?",
    ["When the specific acoustic impedances of both media are perfectly equal", "When the sound speed in the second medium is exactly double that in the first", "When the density of the second medium approaches zero in a hard vacuum", "When the incident wave arrives at an oblique angle of exactly forty-five degrees"],
    "À quelle condition le coefficient de transmission de puissance entre deux milieux acoustiques adjacents atteint-il cent pour cent ?",
    ["Lorsque les impédances acoustiques spécifiques des deux milieux sont parfaitement égales", "Lorsque la vitesse du son dans le second milieu est exactement le double du premier", "Lorsque la masse volumique du second milieu tend vers zéro dans le vide absolu", "Lorsque l'onde incidente arrive selon un angle oblique d'exactement quarante-cinq degrés"]
  ],
  // Q15
  [
    "Why can ideal, non-viscous liquids and gases support only longitudinal sound waves and not shear transverse sound waves?",
    ["Fluids possess negligible shear modulus and cannot support static or dynamic shear elasticity", "Fluid molecules are prevented by thermodynamics from colliding in transverse directions", "Longitudinal pressure waves cancel all transverse vibrations through destructive interference", "Fluid density is insufficiently high to sustain acoustic wave propagation"],
    "Pourquoi les liquides et les gaz parfaits non visqueux ne peuvent-ils propager que des ondes longitudinales ?",
    ["Les fluides ont un module de cisaillement nul et n'offrent aucune élasticité au cisaillement", "Les molécules de fluide ne peuvent pas subir de collisions transversales selon la thermodynamique", "Les ondes de pression longitudinales annulent toute vibration transversale par interférence", "La masse volumique d'un fluide est trop faible pour guider des ondes de cisaillement"]
  ],
  // Q16
  [
    "How are acoustic wavelength, phase speed, and frequency mathematically interrelated for a continuous harmonic sound wave?",
    ["Wavelength equals acoustic phase speed divided by frequency (lambda = c / f)", "Wavelength equals acoustic phase speed multiplied by frequency (lambda = c * f)", "Wavelength equals frequency divided by the square of sound speed (lambda = f / c^2)", "Wavelength equals the square root of sound speed over frequency (lambda = sqrt(c / f))"],
    "Comment la longueur d'onde, la célérité et la fréquence sont-elles reliées pour une onde sonore harmonique ?",
    ["La longueur d'onde est égale à la célérité divisée par la fréquence (lambda = c / f)", "La longueur d'onde est égale à la célérité multipliée par la fréquence (lambda = c * f)", "La longueur d'onde est égale à la fréquence divisée par le carré de la vitesse (lambda = f / c^2)", "La longueur d'onde est égale à la racine carrée de la célérité sur la fréquence (lambda = sqrt(c / f))"]
  ],
  // Q17
  [
    "What is the acoustic wave number k, widely used in Helmholtz wave equations?",
    ["Two pi divided by the acoustic wavelength (k = 2 * pi / lambda)", "The reciprocal of the acoustic frequency (k = 1 / f)", "The ratio of acoustic pressure to particle displacement (k = p / xi)", "The product of frequency and sound speed squared (k = f * c^2)"],
    "Qu'est-ce que le nombre d'onde acoustique k, largement utilisé dans l'équation de Helmholtz ?",
    ["Deux pi divisé par la longueur d'onde acoustique (k = 2 * pi / lambda)", "L'inverse de la fréquence acoustique fondamentale (k = 1 / f)", "Le rapport entre la pression acoustique et le déplacement particulaire (k = p / xi)", "Le produit de la fréquence par le carré de la célérité (k = f * c^2)"]
  ],
  // Q18
  [
    "What physical dimension and unit define acoustic pressure in continuum mechanics?",
    ["Force per unit area, measured in pascals or newtons per square metre", "Energy per unit time, measured in joules per second or watts", "Momentum per unit volume, measured in kilogram-metres per second per cubic metre", "Power per unit area, measured in watts per square metre"],
    "Quelle dimension physique et quelle unité définissent la pression acoustique en mécanique des milieux continus ?",
    ["Une force par unité de surface, mesurée en pascals ou newtons par mètre carré", "Une énergie par unité de temps, mesurée en joules par seconde ou watts", "Une quantité de mouvement par unité de volume, mesurée en kilogrammes-mètres par seconde par mètre cube", "Une puissance par unité de surface, mesurée en watts par mètre carré"]
  ],
  // Q19
  [
    "How is sound intensity I defined in a progressive acoustic wave field?",
    ["The time-averaged rate of acoustic energy transmission per unit area normal to propagation", "The instantaneous peak amplitude of dynamic particle displacement from equilibrium", "The total potential and kinetic mechanical energy stored permanently per cubic metre of fluid medium", "The spatial gradient of acoustic pressure along the direction of wave propagation"],
    "Comment définit-on l'intensité acoustique I dans un champ d'ondes progressives ?",
    ["Le flux temporel moyen d'énergie acoustique traversant une unité de surface normale", "L'amplitude de crête instantanée du déplacement particulaire par rapport au repos", "L'énergie mécanique potentielle et cinétique totale emmagasinée par mètre cube de milieu fluide au repos", "Le gradient spatial de pression acoustique selon la direction de propagation"]
  ],
  // Q20
  [
    "For a plane progressive sound wave in a fluid with impedance Z = rho * c, how does sound intensity relate to RMS acoustic pressure?",
    ["Intensity equals the square of RMS acoustic pressure divided by acoustic impedance", "Intensity equals RMS acoustic pressure multiplied by specific acoustic impedance of the medium", "Intensity equals RMS acoustic pressure divided by the square of sound speed", "Intensity equals the square root of RMS acoustic pressure times medium density"],
    "Pour une onde progressive plane dans un fluide d'impédance Z = rho * c, comment l'intensité est-elle liée à la pression efficace ?",
    ["L'intensité est égale au carré de la pression acoustique efficace divisé par l'impédance", "L'intensité est égale à la pression acoustique efficace multipliée par l'impédance acoustique spécifique", "L'intensité est égale à la pression efficace divisée par le carré de la vitesse", "L'intensité est égale à la racine carrée de la pression efficace fois la densité"]
  ],
  // Q21
  [
    "According to the inverse-square law, how does acoustic sound intensity scale with distance r from an omnidirectional point source in an ideal free field?",
    ["Intensity decreases inversely with the square of the distance (I proportional to 1 / r^2)", "Intensity decreases linearly with increasing distance (I proportional to 1 / r)", "Intensity decreases exponentially with the cube of the distance (I proportional to 1 / r^3)", "Intensity remains constant until reaching an absorbing acoustic boundary"],
    "Selon la loi en carré inverse, comment l'intensité sonore varie-t-elle avec la distance r à une source ponctuelle en champ libre ?",
    ["L'intensité diminue en proportion inverse du carré de la distance (I proportionnelle à 1 / r^2)", "L'intensité diminue de manière strictement linéaire avec la distance (I proportionnelle à 1 / r)", "L'intensité décroît selon l'inverse du cube de la distance (I proportionnelle à 1 / r^3)", "L'intensité reste constante jusqu'à la rencontre d'une paroi absorbante"]
  ],
  // Q22
  [
    "When distance from a localized sound source in an open free field is doubled, by approximately how many decibels does the sound pressure level drop?",
    ["About six decibels", "About three decibels", "About twelve decibels", "About twenty decibels"],
    "Lorsque la distance à une source sonore ponctuelle en champ libre double, de combien de décibels le niveau de pression diminue-t-il ?",
    ["D'environ six décibels", "D'environ trois décibels", "D'environ douze décibels", "D'environ vingt décibels"]
  ],
  // Q23
  [
    "What standard reference sound pressure is used internationally to calculate Sound Pressure Level (SPL) in air?",
    ["Twenty micropascals, corresponding to the nominal threshold of human hearing at one kilohertz", "One pascal, representing standard sea-level atmospheric dynamic variations during ambient temperature shifts", "One bar, corresponding to standard atmospheric ambient pressure", "Ten millipascals, representing the threshold of comfortable conversation"],
    "Quelle pression acoustique de référence est utilisée au niveau international pour calculer le niveau de pression sonore dans l'air ?",
    ["Vingt micropascals, correspondant au seuil auditif humain moyen à un kilohertz", "Un pascal, représentant les variations dynamiques usuelles au niveau de la mer lors des variations de température", "Un bar, correspondant à la pression atmosphérique ambiante standard", "Dix millipascals, représentant le seuil moyen d'une conversation normale"]
  ],
  // Q24
  [
    "What standard reference acoustic intensity is used internationally to calculate Sound Intensity Level (SIL) in air?",
    ["Ten to the power of minus twelve watts per square metre", "One watt per square metre", "Ten to the power of minus six watts per square metre", "One milliwatt per square centimetre"],
    "Quelle intensité acoustique de référence est employée pour définir le niveau d'intensité sonore dans l'air ?",
    ["Dix puissance moins douze watt par mètre carré", "Un watt par mètre carré", "Dix puissance moins six watt par mètre carré", "Un milliwatt par centimètre carré"]
  ],
  // Q25
  [
    "What mathematical formula expresses the Sound Pressure Level (SPL) in decibels relative to a reference acoustic pressure p_0?",
    ["Twenty times the common logarithm of the ratio of RMS pressure to reference pressure", "Ten times the common logarithm of the ratio of RMS pressure to reference pressure", "Fifty times the natural logarithm of the ratio of RMS pressure to reference pressure", "Two times the common logarithm of the square of reference pressure over RMS pressure"],
    "Quelle formule mathématique exprime le niveau de pression acoustique en décibels par rapport à une pression de référence p_0 ?",
    ["Vingt fois le logarithme décimal du rapport entre pression efficace et pression de référence", "Dix fois le logarithme décimal du rapport entre pression efficace et pression de référence", "Cinquante fois le logarithme népérien du rapport entre pression efficace et référence", "Deux fois le logarithme décimal du carré de la pression de référence sur la pression"]
  ],
  // Q26
  [
    "If two independent, uncorrelated sound sources each produce an SPL of seventy decibels at a measurement microphone, what is the combined SPL?",
    ["About seventy-three decibels", "About one hundred and forty decibels", "About eighty decibels", "About seventy-one decibels"],
    "Si deux sources sonores indépendantes et incohérentes produisent chacune soixante-dix décibels à un microphone, quel est le niveau résultant ?",
    ["Environ soixante-treize décibels", "Environ cent quarante décibels", "Environ quatre-vingts décibels", "Environ soixante-et-onze décibels"]
  ],
  // Q27
  [
    "What distinguishes Sound Power Level (SWL) from Sound Pressure Level (SPL)?",
    ["Sound power is an inherent property of the source independent of distance and room acoustics", "Sound power varies inversely with the square of the distance from the sound source", "Sound power depends directly on the reverberation time of the surrounding room", "Sound power can only be measured for directional ultrasonic sound transducers"],
    "Qu'est-ce qui distingue la puissance acoustique d'une source de son niveau de pression sonore ?",
    ["La puissance acoustique est une propriété propre de la source indépendante de la distance", "La puissance acoustique diminue en fonction du carré de la distance d'observation", "La puissance acoustique dépend directement du temps de réverbération du local", "La puissance acoustique ne s'applique qu'aux transducteurs ultrasonores directifs"]
  ],
  // Q28
  [
    "In a progressive harmonic acoustic plane wave, what is the phase relationship between dynamic acoustic pressure and acoustic particle displacement?",
    ["Acoustic pressure leads particle displacement by ninety degrees in phase", "Acoustic pressure and particle displacement are exactly in phase at all times", "Acoustic pressure lags particle displacement by one hundred and eighty degrees", "Acoustic pressure and particle displacement oscillate with independent, random phases"],
    "Dans une onde acoustique plane progressive harmonique, quel est le déphasage entre pression acoustique et déplacement particulaire ?",
    ["La pression acoustique est en avance de phase de quatre-vingt-dix degrés sur le déplacement", "La pression acoustique et le déplacement particulaire sont constamment en phase", "La pression acoustique est en opposition de phase complète à cent quatre-vingts degrés", "La pression acoustique et le déplacement particulaire présentent un déphasage aléatoire"]
  ],
  // Q29
  [
    "In a progressive harmonic acoustic plane wave, what is the phase relationship between dynamic acoustic pressure and acoustic particle velocity?",
    ["Acoustic pressure and acoustic particle velocity are completely in phase", "Acoustic pressure leads particle velocity by ninety degrees in phase across progressive wavefronts", "Acoustic pressure lags particle velocity by ninety degrees in phase", "Acoustic pressure is in complete phase opposition to particle velocity"],
    "Dans une onde acoustique plane progressive harmonique, quelle est la relation de phase entre la pression acoustique et la vitesse particulaire ?",
    ["La pression acoustique et la vitesse particulaire sont parfaitement en phase", "La pression acoustique est en avance de phase de quatre-vingt-dix degrés sur la vitesse particulaire", "La pression acoustique est en retard de phase de quatre-vingt-dix degrés sur la vitesse", "La pression acoustique est en opposition de phase complète avec la vitesse"]
  ],
  // Q30
  [
    "What non-linear phenomenon allows intense acoustic sound waves to exert a steady, non-oscillating mechanical force on reflective objects?",
    ["Acoustic radiation pressure resulting from time-averaged momentum flux transfer", "Classical thermal conduction driven by Fourier temperature gradients across waves", "Viscous Stokes drag arising purely from linear laminar flow shear gradients", "Electrostatic polarization induced in dielectric fluid molecules by high frequencies"],
    "Quel phénomène non linéaire permet à des ondes acoustiques intenses d'exercer une force mécanique moyenne constante sur un réflecteur ?",
    ["La pression de radiation acoustique résultant du transfert moyen de quantité de mouvement", "La conduction thermique classique causée par le gradient de température dans l'onde", "La traînée visqueuse de Stokes résultant d'un écoulement laminaire purement linéaire", "La polarisation électrostatique des molécules diélectriques sous l'effet du son"]
  ],
  // Q31
  [
    "What physical effect causes the perceived frequency of an acoustic source to shift when the source and receiver move relative to one another?",
    ["The Doppler effect", "The Zeeman effect", "The Raman effect", "The Tyndall effect"],
    "Quel effet physique modifie la fréquence perçue d'une source acoustique en mouvement relatif par rapport à un observateur ?",
    ["L'effet Doppler", "L'effet Zeeman", "L'effet Raman", "L'effet Tyndall"]
  ],
  // Q32
  [
    "When an acoustic sound source moves directly toward a stationary observer at a constant subsonic speed, what happens to the perceived pitch?",
    ["The perceived frequency is higher because arriving wavefronts are compressed in space", "The perceived frequency is lower because wavefronts take longer to cross the medium", "The perceived frequency remains identical but acoustic power is multiplied tenfold", "The perceived frequency fluctuates chaotically between positive and negative values"],
    "Lorsqu'une source sonore se déplace directement vers un observateur immobile à vitesse subsonique, qu'advient-il de la hauteur perçue ?",
    ["La fréquence perçue est plus haute car les fronts d'onde sont comprimés dans l'espace", "La fréquence perçue est plus basse car les fronts d'onde mettent plus de temps à arriver", "La fréquence perçue reste identique mais la puissance acoustique est multipliée par dix", "La fréquence perçue oscille de manière chaotique entre des valeurs positives et négatives"]
  ],
  // Q33
  [
    "In the Doppler equation for a stationary medium, how does source motion differ fundamentally from receiver motion through the fluid?",
    ["Moving sources physically compress or stretch the wavelength, whereas moving observers intercept wavefronts faster or slower", "Moving sources alter the speed of sound in the medium, whereas moving observers alter the source frequency", "Moving sources create electromagnetic shifts, whereas moving observers induce mechanical turbulence", "Moving sources and moving observers have identical mathematical and physical effects on the medium wavelength"],
    "Dans l'équation Doppler en milieu stationnaire, en quoi le mouvement de la source diffère-t-il physiquement du mouvement de l'observateur ?",
    ["La source comprime ou étire la longueur d'onde, tandis que l'observateur intercepte les fronts d'onde à un rythme modifié", "La source modifie la vitesse du son dans le milieu, tandis que l'observateur change la fréquence", "La source génère un décalage électromagnétique, tandis que l'observateur crée des turbulences", "La source et l'observateur ont des conséquences physiques rigoureusement identiques sur la longueur d'onde"]
  ],
  // Q34
  [
    "What dimensionless parameter is defined as the ratio of an object's speed relative to a fluid to the local speed of sound in that fluid?",
    ["The Mach number", "The Reynolds number", "The Froude number", "The Knudsen number"],
    "Quel paramètre sans dimension est défini comme le rapport entre la vitesse d'un mobile dans un fluide et la célérité locale du son ?",
    ["Le nombre de Mach", "Le nombre de Reynolds", "Le nombre de Froude", "Le nombre de Knudsen"]
  ],
  // Q35
  [
    "When an aircraft flies at supersonic speed, within what conical geometric envelope are all acoustic pressure disturbances confined?",
    ["The Mach cone", "The Fresnel zone", "The Rayleigh cone", "The Airy disc"],
    "Lorsqu'un aéronef vole à une vitesse supersonique, à l'intérieur de quelle enveloppe conique les perturbations acoustiques sont-elles confinées ?",
    ["Le cône de Mach", "La zone de Fresnel", "Le cône de Rayleigh", "Le disque d'Airy"]
  ],
  // Q36
  [
    "If an aircraft flies at Mach two through homogeneous air, what is the sine of the half-angle of the resulting Mach cone?",
    ["One half (the reciprocal of the Mach number)", "Two (the Mach number itself)", "The square root of two", "Zero point eight six six"],
    "Si un avion vole à Mach deux dans un air homogène, quel est le sinus du demi-angle au sommet du cône de Mach ?",
    ["Un demi (l'inverse du nombre de Mach)", "Deux (le nombre de Mach lui-même)", "La racine carrée de deux", "Zéro virgule huit cent soixante-six"]
  ],
  // Q37
  [
    "Why do high-amplitude finite sound waves distort during propagation and steepen into shock waves?",
    ["Wave crests heat the gas, increasing local sound speed and causing crests to travel faster than troughs", "Troughs travel faster than crests because lower pressure allows particles to accelerate without viscous aerodynamic drag", "High-amplitude sound waves interact with Earth's magnetic field to bend the wavefronts", "Shock waves arise because high-intensity sound waves spontaneously undergo nuclear transmutation"],
    "Pourquoi les ondes acoustiques de forte amplitude se déforment-elles en cours de propagation jusqu'à former une onde de choc ?",
    ["Les crêtes échauffent le gaz, augmentant la célérité locale et voyageant plus vite que les creux", "Les creux avancent plus vite que les crêtes car la faible pression favorise l'accélération particulaire sans traînée", "Les ondes de forte intensité interagissent avec le champ magnétique pour courber les fronts", "Les ondes de choc proviennent d'une transmutation nucléaire spontanée dans le fluide"]
  ],
  // Q38
  [
    "What characteristic pressure profile over time does a distant supersonic aircraft produce on the ground during a sonic boom?",
    ["An N-wave, featuring a sudden overpressure rise, a linear expansion decay, and a second shock rise", "A pure sinusoidal pressure wave with constant root-mean-square amplitude", "A single isolated Gaussian pressure spike followed by immediate silence", "A logarithmic oscillatory burst that decays exponentially over several minutes into ambient thermal background noise"],
    "Quel profil caractéristique de pression au cours du temps un avion supersonique engendre-t-il au sol lors d'un bang sonique ?",
    ["Une onde en N, caractérisée par une surpression brusque, une détente linéaire et un second choc", "Une onde sinusoïdale pure dotée d'une amplitude efficace strictement constante", "Une impulsion gaussienne unique de surpression suivie d'un silence immédiat", "Une oscillation logarithmique amortie s'étalant sur plusieurs minutes avant de disparaître dans le bruit thermique de fond"]
  ],
  // Q39
  [
    "What aerodynamic engineering strategy is used in low-boom aircraft designs such as NASA's X-59 to minimize ground sonic boom loudness?",
    ["Elongating and shaping the fuselage to prevent individual shock waves from coalescing into a single strong shock", "Flying at extremely low altitudes so that atmospheric turbulence absorbs the acoustic energy", "Emitting continuous ultrasonic counter-frequencies from the leading edges to cancel the boom", "Covering the outer fuselage with compliant rubber foam to absorb mechanical shock waves"],
    "Quelle stratégie de conception aérodynamique permet d'atténuer le bang supersonique au sol, comme sur le démonstrateur X-59 de la NASA ?",
    ["Allonger et profiler le fuselage pour empêcher les ondes de choc de fusionner en un front unique", "Voler à très basse altitude pour que la turbulence atmosphérique dissipe toute l'énergie", "Émettre des ultrasons continus depuis le bord d'attaque pour neutraliser le bang sonore", "Recouvrir le fuselage d'une mousse élastique de caoutchouc pour absorber les chocs"]
  ],
  // Q40
  [
    "What acoustic phenomenon occurs when two sound waves of slightly different frequencies, such as 440 Hz and 444 Hz, are sounded simultaneously?",
    ["Acoustic beats with periodic volume pulsing at the frequency difference", "Complete destructive cancellation resulting in absolute silence", "Frequency doubling that shifts both sounds up by one complete octave", "Total acoustic dispersion that separates the two sounds into stereo channels"],
    "Quel phénomène acoustique se produit lorsque deux ondes sonores de fréquences très proches, comme 440 Hz et 444 Hz, sont émises ensemble ?",
    ["Des battements acoustiques avec pulsation périodique de l'amplitude à la différence des fréquences", "Une annulation destructive totale conduisant à un silence absolu et continu", "Un doublement de fréquence déplaçant immédiatement le son d'une octave vers l'aigu", "Une dispersion acoustique complète qui sépare spatialement les deux sons en stéréo"]
  ],
  // Q41
  [
    "What is the beat frequency produced when two tuning forks vibrating at 500 Hz and 506 Hz are sounded together?",
    ["Six hertz", "One thousand and six hertz", "Two hundred and fifty-three hertz", "Thirty hertz"],
    "Quelle est la fréquence de battement produite lorsque deux diapasons vibrant à 500 Hz et 506 Hz résonnent simultanément ?",
    ["Six hertz", "Mille six hertz", "Deux cent cinquante-trois hertz", "Trente hertz"]
  ],
  // Q42
  [
    "Under what phase condition do two identical coherent acoustic waves interfere to produce maximum constructive interference?",
    ["When their path length difference is an exact integer multiple of their wavelength", "When their path length difference is an odd half-integer multiple of their wavelength", "When their phase difference is ninety degrees or one quarter of a period", "When one wave is delayed by exactly three eighths of an acoustic period"],
    "À quelle condition de phase deux ondes acoustiques cohérentes identiques interfèrent-elles pour produire une interférence constructive maximale ?",
    ["Lorsque leur différence de marche est un multiple entier de leur longueur d'onde", "Lorsque leur différence de marche est un multiple demi-entier impair de leur longueur d'onde", "Lorsque leur déphasage est de quatre-vingt-dix degrés ou un quart de période", "Lorsqu'une onde est retardée d'exactement trois huitièmes de période acoustique"]
  ],
  // Q43
  [
    "What physical principle forms the operational basis of active noise-cancelling (ANC) headphones?",
    ["Superposition of an inverted anti-phase acoustic wave to produce destructive interference", "High-frequency electromagnetic jamming of acoustic sound card preamplifiers", "Continuous acoustic impedance mismatching using active electrostatic barriers", "Ultrasonic beamforming to deflect acoustic waves away from the auditory ear canal"],
    "Quel principe physique constitue la base de fonctionnement des casques à réduction active de bruit ?",
    ["La superposition d'une onde acoustique en opposition de phase pour créer une interférence destructive", "Le brouillage électromagnétique à haute fréquence des préamplificateurs acoustiques", "La désadaptation continue d'impédance acoustique par des barrières électrostatiques", "La formation de faisceaux ultrasonores pour dévier les ondes hors du conduit auditif"]
  ],
  // Q44
  [
    "What happens to acoustic intensity when two identical in-phase coherent sound waves of equal amplitude interfere constructively?",
    ["Acoustic pressure doubles and acoustic intensity quadruples", "Both acoustic pressure and acoustic intensity double", "Acoustic pressure quadruples while acoustic intensity remains unchanged", "Acoustic pressure remains unchanged while acoustic intensity drops to zero"],
    "Qu'advient-il de l'intensité acoustique lorsque deux ondes cohérentes identiques en phase interfèrent de manière constructive ?",
    ["La pression acoustique double et l'intensité acoustique quadruple", "La pression acoustique et l'intensité acoustique doublent toutes les deux", "La pression acoustique quadruple tandis que l'intensité acoustique reste inchangée", "La pression acoustique reste inchangée tandis que l'intensité acoustique tombe à zéro"]
  ],
  // Q45
  [
    "In linear acoustics, what fundamental mathematical property allows individual sound waves to pass through one another without scattering or mutual distortion?",
    ["The principle of linear superposition governed by linear differential wave equations", "The conservation of acoustic vorticity in rotational boundary layer flows near reflective solid wall interfaces", "The non-linear self-focusing of acoustic energy packets in compressible gases", "The quantum mechanical exclusion principle acting between acoustic phonons"],
    "En acoustique linéaire, quelle propriété fondamentale permet à deux ondes sonores de se croiser sans diffusion ni déformation mutuelle ?",
    ["Le principe de superposition régi par des équations d'onde aux dérivées partielles linéaires", "La conservation de la vorticité acoustique dans les couches limites rotationnelles au contact des parois solides", "L'autofocalisation non linéaire des paquets d'ondes dans les gaz compressibles", "Le principe d'exclusion quantique opérant entre les phonons acoustiques"]
  ],
  // Q46
  [
    "What type of wave pattern is formed when two identical harmonic waves travel in opposite directions along the same medium?",
    ["A standing wave characterized by stationary spatial nodes and antinodes", "A supersonic solitary shock wave propagating with constant non-linear velocity", "An evanescent surface acoustic wave that decays exponentially in all spatial directions", "A chaotic turbulent eddy cascade transferring acoustic energy to heat"],
    "Quel type de figure d'onde se forme lorsque deux ondes harmoniques identiques se propagent en sens opposés dans un même milieu ?",
    ["Une onde stationnaire caractérisée par des nœuds et des ventres fixes dans l'espace", "Une onde de choc solitaire supersonique se propageant à vitesse non linéaire constante", "Une onde acoustique de surface évanescente s'atténuant exponentiellement dans l'espace", "Une cascade tourbillonnaire turbulente dissipant l'énergie acoustique sous forme de chaleur"]
  ],
  // Q47
  [
    "In a standing acoustic wave, what physical property characterizes an acoustic displacement node?",
    ["Zero particle oscillatory motion accompanied by maximum dynamic pressure fluctuation", "Maximum particle oscillatory motion accompanied by zero dynamic pressure fluctuation", "Zero particle oscillatory motion accompanied by zero dynamic pressure fluctuation", "Constant unidirectional particle drift velocity accompanied by constant pressure"],
    "Dans une onde acoustique stationnaire, quelle caractéristique définit un nœud de déplacement ?",
    ["Une immobilité oscillatoire des particules associée à une fluctuation maximale de pression", "Un déplacement oscillatoire maximal des particules associé à une pression acoustique nulle", "Une immobilité des particules associée à une fluctuation de pression strictement nulle", "Une dérive unidirectionnelle constante des particules avec une pression invariante"]
  ],
  // Q48
  [
    "What acoustic boundary condition must be satisfied at a rigid, closed end of an acoustic pipe?",
    ["A particle displacement node and an acoustic pressure antinode", "A particle displacement antinode and an acoustic pressure node", "Both a particle displacement antinode and an acoustic pressure antinode", "Both a particle displacement node and an acoustic pressure node"],
    "Quelle condition aux limites acoustique doit être satisfaite à l'extrémité rigide et fermée d'un tuyau sonore ?",
    ["Un nœud de déplacement particulaire et un ventre de pression acoustique", "Un ventre de déplacement particulaire et un nœud de pression acoustique", "À la fois un ventre de déplacement particulaire et un ventre de pression acoustique", "À la fois un nœud de déplacement particulaire et un nœud de pression acoustique"]
  ],
  // Q49
  [
    "What acoustic boundary condition occurs at an open end of an acoustic pipe terminating in open atmosphere?",
    ["An acoustic pressure node and approximately a particle displacement antinode", "An acoustic pressure antinode and a particle displacement node", "A rigid impedance boundary that reflects sound without any phase change", "Complete absorption of acoustic energy preventing any wave reflection back into the pipe"],
    "Quelle condition aux limites acoustique prévaut à l'extrémité ouverte d'un tuyau débouchant sur l'atmosphère ?",
    ["Un nœud de pression acoustique et approximativement un ventre de déplacement", "Un ventre de pression acoustique et un nœud de déplacement particulaire", "Une frontière d'impédance infinie réfléchissant le son sans déphasage", "Une absorption totale de l'énergie acoustique empêchant toute réflexion vers le tuyau"]
  ],
  // Q50
  [
    "What harmonic frequencies can resonate in an idealized cylindrical acoustic tube of length L that is open at both ends?",
    ["All integer harmonics of the fundamental frequency (f_n = n * c / (2L))", "Only odd integer harmonics of the fundamental frequency (f_n = (2n-1) * c / (4L))", "Only even integer harmonics of the fundamental frequency (f_n = 2n * c / L)", "Continuous non-quantized resonant frequencies spanning all real values"],
    "Quelles fréquences harmoniques peuvent entrer en résonance dans un tuyau cylindrique de longueur L ouvert à ses deux extrémités ?",
    ["Tous les harmoniques entiers de la fréquence fondamentale (f_n = n * c / (2L))", "Uniquement les harmoniques impairs de la fondamentale (f_n = (2n-1) * c / (4L))", "Uniquement les harmoniques pairs de la fréquence fondamentale (f_n = 2n * c / L)", "Un continuum de fréquences de résonance non quantifiées couvrant tous les réels"]
  ],
  // Q51
  [
    "What harmonic frequencies can resonate in an idealized cylindrical acoustic tube of length L that is closed at one end and open at the other?",
    ["Only odd integer harmonics of the fundamental frequency (f_n = (2n-1) * c / (4L))", "All integer harmonics of the fundamental frequency (f_n = n * c / (2L))", "Only prime harmonic multiples of the fundamental quarter-wave frequency determined by end acoustic impedance boundaries", "No standing resonances can form because boundary conditions are asymmetric"],
    "Quelles fréquences harmoniques peuvent résonner dans un tuyau cylindrique de longueur L fermé à un bout et ouvert à l'autre ?",
    ["Uniquement les harmoniques impairs de la fréquence fondamentale (f_n = (2n-1) * c / (4L))", "Tous les harmoniques entiers de la fréquence fondamentale (f_n = n * c / (2L))", "Uniquement les multiples premiers de la fréquence quart d'onde fondamentale dictés par l'impédance aux limites", "Aucune résonance stationnaire car les conditions aux limites sont asymétriques"]
  ],
  // Q52
  [
    "Why is an acoustic end correction applied to the physical length of an open organ pipe when calculating its exact resonant frequencies?",
    ["Acoustic radiation causes the effective pressure node to sit slightly outside the open end", "Thermal friction against the pipe rim slows down acoustic wave reflections through viscous boundary layer interactions", "Atmospheric pressure variations expand the physical diameter of the metal pipe", "The speed of sound inside the pipe is higher than in the free surrounding air"],
    "Pourquoi applique-t-on une correction d'extrémité à la longueur physique d'un tuyau d'orgue ouvert pour calculer sa résonance ?",
    ["Le rayonnement acoustique place le nœud de pression effectif légèrement à l'extérieur de l'embouchure", "Le frottement thermique contre les bords du tuyau ralentit la réflexion des ondes par couche limite visqueuse", "Les variations de pression atmosphérique dilatent le diamètre physique du tuyau", "La célérité du son à l'intérieur du tuyau est plus élevée que dans l'air libre ambiant"]
  ],
  // Q53
  [
    "Which classic experimental acoustic apparatus uses fine lycopodium powder inside a transparent glass tube to visualize standing wave nodes and antinodes?",
    ["Kundt's tube", "Rubens' tube", "Quincke's interference tube", "Galton's whistle"],
    "Quel appareil acoustique classique utilise de la poudre de lycopode dans un tube transparent pour visualiser les nœuds d'une onde stationnaire ?",
    ["Le tube de Kundt", "Le tube de Rubens", "Le tube d'interférence de Quincke", "Le sifflet de Galton"]
  ],
  // Q54
  [
    "Which nineteenth-century acoustic demonstration device uses flammable gas and perforated flame holes to visualize acoustic standing wave pressure variations?",
    ["Rubens' tube", "Kundt's tube", "Chladni's plate", "Savart's toothed wheel"],
    "Quel dispositif acoustique du dix-neuvième siècle utilise du gaz inflammable et des orifices pour visualiser les variations de pression par des flammes ?",
    ["Le tube de Rubens", "Le tube de Kundt", "La plaque de Chladni", "La roue dentée de Savart"]
  ],
  // Q55
  [
    "When fine dry sand is scattered on a vibrating metal Chladni plate excited by an acoustic frequency, where does the sand collect?",
    ["Along the nodal lines where vibration amplitude is zero", "At the antinodes where vibration amplitude is maximized", "Along the outer perimeter due to centrifugal air currents", "In a uniform layer covering the entire surface homogeneously"],
    "Lorsque du sable fin est déposé sur une plaque de Chladni mise en vibration à une fréquence acoustique, où le sable s'accumule-t-il ?",
    ["Le long des lignes nodales où l'amplitude de vibration est nulle", "Aux ventres de vibration où l'amplitude oscillatoire est maximale", "Sur le périmètre extérieur sous l'action de courants d'air centrifuges", "En une couche uniforme recouvrant toute la surface de manière homogène"]
  ],
  // Q56
  [
    "What physical components constitute the vibrating system of a classic Helmholtz resonator?",
    ["An acoustic mass of fluid in the neck vibrating against the acoustic compliance of fluid in the cavity", "A flexible mechanical diaphragm oscillating against a fixed magnetic coil", "Transverse shear waves resonating within the rigid solid enclosure walls", "Standing compressional shock waves reflecting between the inner neck orifices"],
    "Quels composants physiques constituent le système oscillant d'un résonateur de Helmholtz classique ?",
    ["Une masse acoustique de fluide dans le col vibrant sur l'élasticité du fluide dans la cavité", "Une membrane mécanique souple oscillant contre une bobine magnétique fixe", "Des ondes transversales de cisaillement résonnant dans les parois rigides", "Des ondes de choc stationnaires se réfléchissant entre les orifices du col"]
  ],
  // Q57
  [
    "How does increasing the interior cavity volume of a Helmholtz resonator affect its fundamental resonance frequency?",
    ["It lowers the resonance frequency because the acoustic compliance of the larger volume increases", "It raises the resonance frequency because more fluid mass is available to accelerate through the acoustic aperture", "It leaves the resonance frequency unchanged because frequency depends solely on neck geometry", "It causes the resonator to switch from acoustic resonance to electromagnetic resonance"],
    "Quel effet l'augmentation du volume de la cavité d'un résonateur de Helmholtz a-t-elle sur sa fréquence de résonance ?",
    ["Elle abaisse la fréquence de résonance car la compliance acoustique de la cavité augmente", "Elle élève la fréquence de résonance car une masse de fluide plus importante est disponible pour accélérer dans le col", "Elle laisse la fréquence inchangée car celle-ci dépend exclusivement de la géométrie du col", "Elle fait passer le résonateur d'un régime acoustique à un régime électromagnétique"]
  ],
  // Q58
  [
    "What physical concept represents the inertial opposition of fluid mass moving through an acoustic constriction or aperture?",
    ["Acoustic inertance or acoustic mass", "Acoustic compliance or acoustic capacitance", "Acoustic conductance or acoustic admittance", "Acoustic radiation damping ratio"],
    "Quel concept physique représente l'opposition inertielle d'une masse de fluide traversant un rétrécissement ou un orifice acoustique ?",
    ["L'inertance acoustique ou masse acoustique", "La compliance acoustique ou capacité acoustique", "La conductance acoustique ou admittance acoustique", "Le facteur d'amortissement par rayonnement acoustique"]
  ],
  // Q59
  [
    "How is acoustic compliance mathematically defined for an enclosed volume V of gas with density rho and sound speed c?",
    ["Volume divided by the product of density and the square of sound speed (C_a = V / (rho * c^2))", "The product of density and volume divided by sound speed (C_a = rho * V / c)", "Sound speed squared divided by volume (C_a = c^2 / V)", "The square root of volume divided by static pressure (C_a = sqrt(V / P))"],
    "Comment la compliance acoustique d'un volume fermé V de gaz de masse volumique rho et célérité c est-elle définie ?",
    ["Le volume divisé par le produit de la masse volumique et du carré de la célérité (C_a = V / (rho * c^2))", "Le produit de la masse volumique et du volume divisé par la célérité (C_a = rho * V / c)", "Le carré de la vitesse du son divisé par le volume de la cavité (C_a = c^2 / V)", "La racine carrée du volume divisée par la pression statique du gaz (C_a = sqrt(V / P))"]
  ],
  // Q60
  [
    "How does a bass reflex loudspeaker enclosure utilize acoustic resonator principles to extend low-frequency bass reproduction?",
    ["It incorporates a tuned Helmholtz port that radiates in phase with the woofer cone near resonance", "It absorbs all rear sound waves completely using an infinite internal acoustic resistance and viscous damping fibers", "It forces the speaker cone to vibrate at supersonic speeds to double bass frequency", "It converts low-frequency bass energy directly into electrostatic high-voltage potentials"],
    "Comment une enceinte acoustique bass-reflex utilise-t-elle le principe du résonateur pour étendre les basses fréquences ?",
    ["Elle intègre un évent accordé selon Helmholtz rayonnant en phase avec le haut-parleur", "Elle absorbe totalement l'onde arrière grâce à une résistance acoustique interne infinie et des fibres amortissantes", "Elle force le cône du haut-parleur à osciller à vitesse supersonique pour doubler la fréquence", "Elle convertit l'énergie des basses directement en potentiels électrostatiques élevés"]
  ],
  // Q61
  [
    "What wave phenomenon causes acoustic sound rays to bend when traveling through an atmosphere with vertical gradients in temperature or wind speed?",
    ["Acoustic refraction", "Acoustic diffraction", "Acoustic dispersion", "Acoustic polarization"],
    "Quel phénomène ondulatoire courbe les rayons sonores lorsqu'ils traversent une atmosphère présentant un gradient vertical de température ou de vent ?",
    ["La réfraction acoustique", "La diffraction acoustique", "La dispersion acoustique", "La polarisation acoustique"]
  ],
  // Q62
  [
    "Why does distant sound propagate noticeably farther and clearer over calm lakes or flat ground during cool, clear nights?",
    ["A thermal temperature inversion causes sound speed to increase with altitude, refracting sound rays downward", "Cool nocturnal air loses all dynamic viscosity, preventing any viscous acoustic energy absorption across open terrain", "Ambient atmospheric nitrogen molecules cease vibrating in darkness, eliminating acoustic scattering", "Nocturnal gravity waves compress the lower atmosphere, doubling the fundamental speed of sound"],
    "Pourquoi le son se propage-t-il nettement plus loin au-dessus d'un lac ou d'un sol froid lors d'une nuit claire ?",
    ["Une inversion thermique augmente la célérité du son avec l'altitude, réfractant les rayons vers le sol", "L'air nocturne perd toute viscosité dynamique, supprimant toute absorption visqueuse de l'énergie acoustique au sol", "Les molécules d'azote cessent de vibrer dans l'obscurité, éliminant toute diffusion du son", "Les ondes de gravité nocturnes compriment l'atmosphère, doublant la vitesse du son au sol"]
  ],
  // Q63
  [
    "What happens to sound propagation on a hot, sunny afternoon when the ground heats the air directly above it, creating a strong negative temperature lapse rate?",
    ["Sound rays refract upward away from the ground, creating an acoustic shadow zone where sounds are inaudible", "Sound rays are focused directly onto the ground surface, intensifying volume at long distances", "Sound waves are converted into transverse ground surface Rayleigh waves that travel for miles", "Sound speed drops to zero at an altitude of ten metres due to convective air turbulence"],
    "Qu'advient-il de la propagation sonore par un après-midi ensoleillé lorsque le sol surchauffé crée un fort gradient thermique négatif ?",
    ["Les rayons sonores sont réfractés vers le haut, créant une zone d'ombre acoustique au niveau du sol", "Les rayons sonores sont focalisés vers la surface du sol, renforçant le volume à grande distance", "Les ondes sonores se transforment en ondes de surface de Rayleigh se propageant dans le sol", "La célérité du son tombe à zéro à dix mètres d'altitude en raison de la convection thermique"]
  ],
  // Q64
  [
    "How does horizontal wind shear affect acoustic sound propagation between an upwind and a downwind listener?",
    ["Sound traveling downwind is refracted downward toward the ground, while sound traveling upwind is refracted upward", "Sound traveling downwind is refracted upward into the sky, while sound traveling upwind plunges downward to the ground", "Wind shear has zero effect on acoustic rays because sound travels much faster than ambient air currents", "Both upwind and downwind sound rays are bent horizontally into circular closed trajectories"],
    "Comment le gradient vertical de vent influence-t-il la propagation du son entre l'amont et l'aval du vent ?",
    ["Le son allant dans le sens du vent est réfracté vers le sol, tandis que le son contre le vent est réfracté vers le haut", "Le son allant dans le sens du vent est dévié vers le ciel, tandis que le son contre le vent plonge vers la surface du sol", "Le vent n'a aucun effet sur les rayons acoustiques car le son se propage beaucoup plus vite que l'air", "Les rayons sonores vers l'amont et l'aval sont tous courbés horizontalement en trajectoires circulaires"]
  ],
  // Q65
  [
    "What oceanographic acoustic channel acts as a natural deep-sea waveguide capable of transmitting low-frequency sound across entire ocean basins?",
    ["The SOFAR (Sound Fixing and Ranging) channel", "The Mariana trench deep-sea trenchline waveguide formed by abyssal tectonic fracture zones", "The Gulf Stream thermohaline barrier", "The Coriolis equatorial acoustic zone"],
    "Quel canal acoustique océanographique agit comme un guide d'ondes naturel capable de transmettre des sons à travers tout un océan ?",
    ["Le canal SOFAR (Sound Fixing and Ranging)", "Le guide d'ondes abyssal de la fosse des Mariannes formé par les zones de fractures tectoniques sous-marines", "La barrière thermohaline du Gulf Stream", "La zone acoustique équatoriale de Coriolis"]
  ],
  // Q66
  [
    "What oceanographic mechanism creates the sound speed minimum that defines the axis of the SOFAR channel?",
    ["Temperature drops with depth near the surface, slowing sound, while hydrostatic pressure increases at depth, speeding it back up", "Salinity peaks sharply at mid-depth, creating an impenetrable acoustic barrier that traps sound waves", "Phytoplankton bioluminescence alters ocean compressibility at depths of one thousand metres", "Deep-sea volcanic vents generate localized thermal inversions that reflect sound waves upward"],
    "Quel mécanisme océanographique crée le minimum de célérité du son définissant l'axe du canal SOFAR ?",
    ["La température baisse avec la profondeur, ralentissant le son, tandis que la pression croissante l'accélère plus bas", "La salinité présente un pic marqué à mi-profondeur, formant une barrière réfléchissante étanche", "La bioluminescence du plancton modifie la compressibilité de l'eau à mille mètres de profondeur", "Les sources hydrothermales profondes créent des inversions thermiques locales réfléchissant le son"]
  ],
  // Q67
  [
    "What is an acoustic shadow zone in atmospheric sound propagation?",
    ["A geometric region where upward refraction prevents sound rays from reaching an observer despite direct line of sight", "An area where sound waves are completely silenced by intense ultrasonic acoustic jamming from military countermeasures", "A dark room where light waves are absorbed simultaneously with acoustic vibrations", "A geological valley where rock walls reflect sound waves destructively to create total silence"],
    "Qu'est-ce qu'une zone d'ombre acoustique dans la propagation atmosphérique du son ?",
    ["Une région où la réfraction vers le haut empêche les rayons sonores d'atteindre l'observateur malgré une vue directe", "Une zone où les ondes sonores sont étouffées par un brouillage ultrasonore de forte puissance issu de contre-mesures", "Une pièce obscure où les ondes lumineuses sont absorbées en même temps que les sons", "Une vallée encaissée où les parois rocheuses réfléchissent le son de façon destructive"]
  ],
  // Q68
  [
    "Which atmospheric absorption process causes sound energy in air to be converted into heat through non-equilibrium energy exchange among molecular states?",
    ["Molecular vibrational and rotational relaxation of oxygen and nitrogen molecules", "Photoelectric ionization of atmospheric argon gas by acoustic pressure crests during high-amplitude sound propagation", "Spontaneous radioactive decay of carbon isotopes induced by sound waves", "Quantum tunneling of water vapor molecules across acoustic shock fronts"],
    "Quel processus d'absorption atmosphérique dissipe l'énergie sonore sous forme de chaleur par décalage d'équilibre entre états moléculaires ?",
    ["La relaxation moléculaire vibrationnelle et rotationnelle de l'oxygène et de l'azote", "L'ionisation photoélectrique de l'argon atmosphérique sous l'effet des crêtes de pression de forte amplitude", "La désintégration radioactive spontanée du carbone induite par les ondes sonores", "L'effet tunnel quantique des molécules de vapeur d'eau à travers le front d'onde"]
  ],
  // Q69
  [
    "How does ambient relative humidity affect atmospheric absorption of high-frequency acoustic waves at room temperature?",
    ["Sound absorption exhibits a pronounced peak at low to moderate humidity and decreases in very moist or saturated air", "Sound absorption increases strictly monotonically with relative humidity from zero percent to one hundred percent", "Sound absorption is completely independent of humidity because water vapor cannot vibrate", "Sound absorption drops to zero only when relative humidity is exactly zero percent"],
    "Comment l'humidité relative ambiante affecte-t-elle l'atténuation atmosphérique des hautes fréquences acoustiques à température ambiante ?",
    ["L'absorption présente un pic marqué à humidité faible ou moyenne et diminue dans un air très humide ou saturé", "L'absorption sonore augmente de façon strictement monotone avec le taux d'humidité relative de zéro à cent pour cent", "L'absorption acoustique est indépendante de l'humidité car la vapeur d'eau ne peut pas vibrer", "L'absorption acoustique s'annule uniquement lorsque l'humidité relative est de zéro pour cent"]
  ],
  // Q70
  [
    "What physical mechanism makes non-contact acoustic levitation of small droplets or particles possible in mid-air?",
    ["Non-linear acoustic radiation forces trapping objects at the pressure nodes of an intense standing ultrasonic wave", "Electrostatic repulsion between polarized air ions and the vibrating transducer surface at high acoustic drive power", "Magnetic diamagnetic levitation induced by eddy currents generated by acoustic waves", "Thermal buoyancy generated by laser heating of the surrounding gas volume"],
    "Quel mécanisme physique rend possible la lévitation acoustique d'échantillons ou de petites gouttes dans l'air ?",
    ["Les forces de radiation acoustique non linéaires piégeant les objets aux nœuds de pression d'une onde stationnaire", "La répulsion électrostatique entre ions de l'air et la surface vibrante du transducteur sous très forte excitation acoustique", "La lévitation diamagnétique induite par des courants de Foucault issus des ondes acoustiques", "La poussée d'Archimède thermique générée par le chauffage laser du volume gazeux"]
  ],
  // Q71
  [
    "What is acoustic streaming in fluid acoustics?",
    ["A steady, time-averaged bulk fluid flow driven by viscous dissipation of an acoustic wave", "The rapid electronic streaming of digitized audio data through an Ethernet network connection at high bitrates", "The instantaneous oscillatory displacement of fluid particles during one acoustic period", "The laminar flow of liquid helium along container walls in superfluid states"],
    "Qu'est-ce que l'écoulement acoustique (acoustic streaming) dans les fluides ?",
    ["Un écoulement moyen et permanent de fluide induit par la dissipation visqueuse de l'onde sonore", "La transmission numérique rapide de données audio échantillonnées à travers un réseau informatique à haut débit", "Le mouvement oscillatoire instantané des particules de fluide durant une période acoustique", "L'écoulement laminaire d'hélium liquide le long des parois d'un récipient superfluide"]
  ],
  // Q72
  [
    "What phenomenon occurs when high-intensity ultrasound produces negative acoustic pressures exceeding the tensile strength of a liquid?",
    ["Acoustic cavitation, forming microscopic bubbles that violently oscillate and collapse", "Spontaneous nuclear fusion of hydrogen atoms dissolved in the liquid matrix during ultrasonic mechanical excitation", "Instantaneous freezing of the liquid into an amorphous glass solid state", "Complete electromagnetic ionization producing continuous microwave Cherenkov radiation"],
    "Quel phénomène se produit lorsque des ultrasons de forte intensité créent une dépression dépassant la résistance à la traction d'un liquide ?",
    ["La cavitation acoustique, formant des microbulles qui oscillent et implosent violemment", "La fusion nucléaire spontanée des atomes d'hydrogène dissous dans le solvant sous l'effet de l'agitation ultrasonore", "La congélation instantanée du liquide sous une phase solide amorphe et vitreuse", "Une ionisation électromagnétique complète émettant un rayonnement de Tcherenkov"]
  ],
  // Q73
  [
    "What is the nominal frequency range of healthy young human auditory perception?",
    ["Approximately twenty hertz to twenty thousand hertz", "Approximately two hundred hertz to two thousand hertz", "Approximately one hertz to one hundred thousand hertz", "Approximately twenty kilohertz to two megahertz"],
    "Quelle est la plage de fréquences nominale de l'audition chez un jeune être humain en bonne santé ?",
    ["Environ vingt hertz à vingt mille hertz", "Environ deux cents hertz à deux mille hertz", "Environ un hertz à cent mille hertz", "Environ vingt kilohertz à deux mégahertz"]
  ],
  // Q74
  [
    "What acoustic classification applies to sound frequencies below twenty hertz, utilized by elephants and emitted by seismic tremors?",
    ["Infrasound", "Ultrasound", "Hypersound", "Subharmonic resonance"],
    "Quelle classification acoustique s'applique aux sons de fréquence inférieure à vingt hertz, émis par les séismes et perçus par les éléphants ?",
    ["Les infrasons", "Les ultrasons", "Les hypersons", "La résonance sous-harmonique"]
  ],
  // Q75
  [
    "What acoustic classification applies to sound frequencies exceeding twenty thousand hertz, utilized by microbats and dolphins for echolocation?",
    ["Ultrasound", "Infrasound", "Microwave acoustics", "Megasound"],
    "Quelle classification acoustique s'applique aux sons de fréquence supérieure à vingt mille hertz, utilisés par les chauves-souris et les dauphins ?",
    ["Les ultrasons", "Les infrasons", "L'acoustique micro-onde", "Les mégasons"]
  ],
  // Q76
  [
    "Around what frequency band does the human external ear canal exhibit its primary acoustic quarter-wave resonance, maximizing auditory sensitivity?",
    ["Between two kilohertz and five kilohertz", "Between fifty hertz and one hundred hertz", "Between twelve kilohertz and sixteen kilohertz", "Above twenty-five kilohertz"],
    "Autour de quelle bande de fréquences le conduit auditif externe humain présente-t-il sa résonance acoustique quart d'onde principale ?",
    ["Entre deux kilohertz et cinq kilohertz", "Entre cinquante hertz et cent hertz", "Entre douze kilohertz et seize kilohertz", "Au-delà de vingt-cinq kilohertz"]
  ],
  // Q77
  [
    "What critical biomechanical function do the three ossicles (malleus, incus, and stapes) of the middle ear perform?",
    ["Impedance matching between airborne sound in the ear canal and liquid inside the cochlea", "Filtering out ultrasonic frequencies to prevent neural damage to the brainstem", "Generating active anti-phase sound waves to cancel background cardiovascular noise", "Converting mechanical sound waves directly into electrical nerve pulses without a cochlea"],
    "Quelle fonction biomécanique essentielle les trois osselets (marteau, enclume et étrier) de l'oreille moyenne accomplissent-ils ?",
    ["L'adaptation d'impédance entre le son aérien du conduit et le milieu liquide de la cochlée", "Le filtrage des fréquences ultrasonores pour protéger les neurones du tronc cérébral", "La production active d'ondes en opposition de phase pour éliminer le bruit cardiovasculaire", "La conversion directe des ondes mécaniques en influx nerveux sans passer par la cochlée"]
  ],
  // Q78
  [
    "How does the basilar membrane within the cochlea achieve tonotopic frequency discrimination?",
    ["The base is narrow and stiff, responding to high frequencies, while the apex is wide and flexible, responding to low frequencies", "The base is wide and flaccid, responding to low frequencies, while the apex is stiff and narrow, tuned to high pitches", "Different frequencies are sorted by electrical resistance variations along the auditory nerve bundle", "The basilar membrane vibrates uniformly as a single unit, relying on computational brain decoding"],
    "Comment la membrane basilaire de la cochlée parvient-elle à discriminer les fréquences de manière tonotopique ?",
    ["La base est étroite et rigide pour les hautes fréquences, tandis que l'apex est large et souple pour les basses fréquences", "La base est large et souple pour les basses fréquences, tandis que l'apex est particulièrement rigide et étroit pour les sons aigus", "Les fréquences sont triées par une variation de résistance électrique le long du nerf auditif", "La membrane basilaire oscille d'un seul bloc, confiant l'analyse spectrale au cortex cérébral"]
  ],
  // Q79
  [
    "What do the Fletcher-Munson and standardized ISO 226 equal-loudness contours illustrate about human hearing?",
    ["The human ear requires substantially higher sound pressure levels at low and very high frequencies to perceive equal loudness", "The human ear responds with perfectly flat frequency linearity across the entire audible spectrum", "Perceived loudness is strictly proportional to physical acoustic intensity regardless of pitch", "Human hearing sensitivity is highest at fifty hertz and drops monotonically toward high frequencies"],
    "Que montrent les courbes isosoniques de Fletcher-Munson et de la norme ISO 226 sur la perception auditive humaine ?",
    ["L'oreille exige un niveau de pression bien plus fort aux basses et très hautes fréquences pour une même sensation d'intensité", "L'oreille répond de façon parfaitement linéaire en fréquence sur tout le spectre audible", "L'intensité perçue est strictement proportionnelle à l'intensité physique indépendamment de la hauteur", "La sensibilité auditive humaine est maximale à cinquante hertz et diminue vers les aigus"]
  ],
  // Q80
  [
    "How is the phon unit of subjective loudness level formally defined?",
    ["The sound pressure level in decibels of a one-kilohertz pure tone that sounds equally loud", "The mechanical acoustic power emitted by an omnidirectional source radiating uniformly with a total output of one watt", "The root-mean-square displacement of the tympanic membrane measured in nanometres", "The electrical voltage generated across cochlear hair cells during acoustic excitation"],
    "Comment l'unité phon du niveau d'intensité acoustique subjective est-elle formellement définie ?",
    ["Le niveau de pression sonore en décibels d'un son pur à un kilohertz jugé de même sonie", "La puissance acoustique mécanique totale rayonnée par une source sonore omnidirectionnelle émettant uniformément un watt", "Le déplacement quadratique moyen de la membrane tympanique exprimé en nanomètres", "La tension électrique produite aux bornes des cellules ciliées lors de la stimulation"]
  ],
  // Q81
  [
    "What is the relationship between the sone unit of linear loudness and the phon unit of loudness level?",
    ["One sone corresponds to forty phons, and every ten-phon increase doubles the loudness in sones", "One sone corresponds to zero phons, and every ten-phon increase adds ten sones linearly", "One sone equals one hundred phons, and each twenty-phon increase quadruples the sone value", "One sone is defined as the absolute threshold of hearing at one thousand hertz"],
    "Quelle est la relation entre le sone, unité linéaire de sonie, et le phon, unité de niveau de sonie ?",
    ["Un sone correspond à quarante phons, et chaque augmentation de dix phons double la sonie en sones", "Un sone correspond à zéro phon, et chaque hausse de dix phons ajoute dix sones de façon linéaire", "Un sone équivaut à cent phons, et chaque hausse de vingt phons quadruple le nombre de sones", "Un sone est défini comme le seuil absolu d'audibilité humaine à mille hertz"]
  ],
  // Q82
  [
    "Why is the A-weighting frequency curve (dBA) universally applied in environmental and occupational noise regulations?",
    ["It attenuates low and very high frequencies to simulate the frequency response of human hearing at moderate sound levels", "It boosts low-frequency infrasound to protect structural building foundations from mechanical fatigue and resonance damage", "It applies an unweighted flat frequency response across the entire radio frequency spectrum", "It filters out all sound frequencies above five hundred hertz to isolate speech consonants"],
    "Pourquoi la courbe de pondération A (dBA) est-elle universellement utilisée pour mesurer les nuisances sonores ?",
    ["Elle atténue les basses et très hautes fréquences pour imiter la sensibilité auditive humaine à niveau modéré", "Elle amplifie les infrasons de basse fréquence pour protéger les fondations des bâtiments contre la fatigue mécanique et la résonance", "Elle applique une réponse spectrale parfaitement plate sur toute la bande des fréquences radio", "Elle supprime toutes les fréquences au-dessus de cinq cents hertz pour isoler les voix"]
  ],
  // Q83
  [
    "For what type of acoustic measurements is C-weighting (dBC) preferred over A-weighting?",
    ["High-level, low-frequency environmental noise such as explosions, jet engine thrust, and heavy industrial machinery", "Whisper-level quiet indoor background sound in sound recording studios", "Hearing aid calibration for severe high-frequency sensorineural hearing loss", "Ultrasonic medical diagnostic transducers operating above two megahertz"],
    "Pour quel type de mesures acoustiques la pondération C (dBC) est-elle préférée à la pondération A ?",
    ["Les bruits de fort niveau riches en basses fréquences comme les explosions, les réacteurs et les engins lourds", "Les bruits de fond extrêmement faibles dans les studios d'enregistrement musical", "L'étalonnage des appareils auditifs destinés aux pertes sensorielles dans les aigus", "Les transducteurs médicaux ultrasonores de diagnostic fonctionnant au-delà de deux mégahertz"]
  ],
  // Q84
  [
    "What psychoacoustic phenomenon occurs when a loud sound prevents a quieter sound of nearby frequency from being perceived?",
    ["Auditory masking", "Binaural fusion", "Spatial stereophony", "Acoustic entrainment"],
    "Quel phénomène psychoacoustique se produit lorsqu'un son intense empêche de percevoir un son plus faible de fréquence voisine ?",
    ["Le masquage auditif", "La fusion binaurale", "La stéréophonie spatiale", "L'entraînement acoustique"]
  ],
  // Q85
  [
    "What is the Haas effect (or precedence effect) in spatial hearing?",
    ["When two identical sounds arrive with a delay between five and thirty milliseconds, the sound is localized entirely at the first-arriving source", "Sounds arriving first are automatically suppressed by the brainstem to enhance the secondary reflection in room perception", "Human listeners cannot perceive time delays between sounds arriving from opposite ears", "The brain always localizes sound toward the louder side regardless of which arrives first"],
    "Qu'est-ce que l'effet Haas (ou effet de précédence) dans la perception spatiale auditive ?",
    ["Lorsque deux sons identiques arrivent avec un retard de cinq à trente millisecondes, le son est localisé vers la première source", "Les sons arrivant les premiers sont totalement supprimés par le tronc cérébral pour valoriser la perception de la réflexion", "L'auditeur humain ne perçoit aucun décalage temporel entre des signaux reçus par les deux oreilles", "Le cerveau localise systématiquement le son vers la source la plus intense, sans égard pour l'ordre d'arrivée"]
  ],
  // Q86
  [
    "How do interaural time difference (ITD) and interaural level difference (ILD) divide spatial sound localization across frequencies?",
    ["ITD dominates horizontal localization below 1.5 kHz, while ILD dominates above 1.5 kHz due to head acoustic shadowing", "ILD dominates horizontal localization below 1.5 kHz, while ITD dominates above 1.5 kHz", "ITD and ILD operate only in vertical elevation perception, while pinna reflections determine horizontal azimuth", "Both cues operate identically across all audible frequencies with no division between low and high bands"],
    "Comment la différence temporelle interaurale (ITD) et la différence d'intensité interaurale (ILD) se partagent-elles la localisation spatiale ?",
    ["L'ITD domine sous 1,5 kHz tandis que l'ILD domine au-dessus de 1,5 kHz par effet d'écran de la tête", "L'ILD domine sous 1,5 kHz tandis que l'ITD domine au-dessus de 1,5 kHz", "L'ITD et l'ILD n'opèrent que pour l'élévation verticale, le pavillon déterminant l'azimut horizontal", "Les deux indices fonctionnent de façon identique à toutes les fréquences audibles sans partition spectrale"]
  ],
  // Q87
  [
    "What is the formal definition of reverberation time RT60 in architectural acoustics?",
    ["The time required for the sound energy density in an enclosed room to decay by sixty decibels after the sound source stops", "The time required for sound pressure to complete sixty full oscillations after acoustic excitation ceases in the enclosure", "The time required for sound energy to drop to sixty percent of its initial steady-state value", "The duration of silence between an initial acoustic impulse and the arrival of the first wall reflection"],
    "Quelle est la définition formelle du temps de réverbération RT60 en acoustique des salles ?",
    ["Le temps nécessaire pour que la densité d'énergie sonore décroisse de soixante décibels après l'arrêt de la source", "Le temps requis pour que la pression acoustique effectue soixante oscillations complètes après l'extinction de la source sonore", "Le temps mis par l'énergie acoustique pour chuter à soixante pour cent de sa valeur initiale", "La durée du silence séparant l'impulsion acoustique initiale de la première réflexion sur une paroi"]
  ],
  // Q88
  [
    "According to Wallace Clement Sabine's classical reverberation equation, how does RT60 depend on room geometry and absorption?",
    ["RT60 is directly proportional to room volume and inversely proportional to total acoustic absorption area", "RT60 is directly proportional to total acoustic absorption area and inversely proportional to room volume", "RT60 is proportional to the square root of room volume times the average wall density", "RT60 depends solely on the ceiling height and is independent of wall absorbing materials"],
    "Selon l'équation classique de réverbération de Wallace Clement Sabine, comment le RT60 dépend-il de la géométrie et de l'absorption ?",
    ["Le RT60 est directement proportionnel au volume du local et inversement proportionnel à l'absorption totale", "Le RT60 est directement proportionnel à l'absorption acoustique totale et inverse au volume", "Le RT60 est proportionnel à la racine carrée du volume de la salle multipliée par la masse des parois", "Le RT60 dépend uniquement de la hauteur sous plafond et ne varie pas selon les matériaux absorbants"]
  ],
  // Q89
  [
    "What does a Sabine sound absorption coefficient alpha equal to zero point eight indicate for an acoustic material?",
    ["Eighty percent of incident acoustic sound energy is absorbed, while twenty percent is reflected", "Twenty percent of incident acoustic sound energy is absorbed, while eighty percent is reflected", "Sound waves are amplified by eighty percent upon each wall collision", "Eighty percent of sound wave velocity is converted into ultrasonic shock energy"],
    "Qu'indique un coefficient d'absorption acoustique de Sabine alpha égal à zéro virgule huit pour un matériau ?",
    ["Quatre-vingts pour cent de l'énergie acoustique incidente est absorbée et vingt pour cent est réfléchie", "Vingt pour cent de l'énergie acoustique incidente est absorbée et quatre-vingts pour cent est réfléchie", "Les ondes sonores sont amplifiées de quatre-vingts pour cent à chaque réflexion sur la paroi", "Quatre-vingts pour cent de la vitesse de l'onde est convertie en énergie ultrasonore"]
  ],
  // Q90
  [
    "What are room acoustic modes (eigenmodes) in an enclosed rectangular listening room?",
    ["Discrete standing wave resonance frequencies determined by room dimensions (axial, tangential, and oblique modes)", "Electronic filter settings programmed into surround sound audio processors to compensate for speaker room boundaries", "Reverberation times measured exclusively above ten kilohertz in concert halls", "Ultrasonic harmonic distortions produced by loudspeaker voice coils"],
    "Que sont les modes acoustiques propres (eigenmodes) dans un local d'écoute rectangulaire fermé ?",
    ["Des fréquences de résonance stationnaires discrètes dictées par les dimensions du local (modes axiaux, tangentiels et obliques)", "Des réglages de filtrage numérique programmés dans les processeurs de son pour compenser l'effet des parois du local d'écoute", "Des temps de réverbération mesurés exclusivement au-dessus de dix kilohertz en salle de concert", "Des distorsions harmoniques ultrasonores causées par les bobines des haut-parleurs"]
  ],
  // Q91
  [
    "Why are bass traps typically installed in the corners of rectangular audio control rooms?",
    ["Low-frequency room mode standing wave pressure antinodes concentrate maximally at boundary corners", "Acoustic corners amplify high-frequency flutter echoes more intensely than any other flat reflective room surface", "Corner placement prevents magnetic interference between loudspeaker magnets and studio walls", "Bass frequencies cannot travel across open floor surfaces and cling entirely to wall boundaries"],
    "Pourquoi installe-t-on généralement les pièges à son (bass traps) dans les coins des cabines de studio ?",
    ["Les ventres de pression stationnaires des modes basse fréquence se concentrent aux intersections des parois", "Les angles d'une pièce amplifient le flutter echo aigu bien plus intensément que toute autre surface plane réfléchissante", "Cet emplacement élimine les interférences magnétiques entre haut-parleurs et murs porteurs", "Les basses fréquences ne peuvent pas voyager au sol et longent uniquement les arêtes d'une pièce"]
  ],
  // Q92
  [
    "How does a Schroeder quadratic residue diffuser scatter acoustic reflections in a concert hall?",
    ["It uses an array of wells of mathematically varied depths to phase-shift and scatter reflected sound energy evenly", "It absorbs one hundred percent of incident acoustic energy across all audible octaves through specialized porous foam structures", "It focuses reflected acoustic sound into a single coherent laser-like beam aimed at the listener", "It converts reflected acoustic waves into structural heat through viscous turbulent friction"],
    "Comment un diffuseur de Schroeder à résidu quadratique disperse-t-il les réflexions dans une salle de concert ?",
    ["Il utilise des cavités de profondeurs mathématiquement calculées pour déphaser et répartir uniformément l'énergie", "Il absorbe cent pour cent de l'énergie acoustique incidente sur toutes les octaves audibles grâce à des mousses poreuses", "Il concentre le son réfléchi en un faisceau acoustique étroit et directif dirigé vers l'auditoire", "Il convertit l'onde réfléchie en chaleur mécanique par frottement turbulent visqueux"]
  ],
  // Q93
  [
    "What causes a flutter echo in architectural acoustics?",
    ["Rapid, repetitive sound reflections bouncing back and forth between two parallel, highly reflective walls", "Acoustic resonance inside the ear canal caused by listening to sustained high-pitched soprano vocal performances", "Continuous low-frequency vibrations generated by central heating ventilation ducts", "Total destructive cancellation of bass frequencies in the exact geometric center of a room"],
    "Qu'est-ce qui provoque un écho flottant (flutter echo) en acoustique architecturale ?",
    ["Des réflexions sonores répétées et rapides faisant des allers-retours entre deux parois parallèles et réverbérantes", "Une résonance dans le conduit auditif déclenchée par des fréquences aiguës tenues lors de puissants chants lyriques", "Des vibrations continues de basse fréquence issues des conduits de climatisation", "Une annulation destructive complète des basses au centre géométrique d'une pièce"]
  ],
  // Q94
  [
    "What structural feature allows an anechoic chamber to achieve virtually zero acoustic reflection across a broad frequency band?",
    ["Deep wedge-shaped fiberglass or polyurethane foam absorbers lining every interior boundary surface", "Polished marble wall surfaces angled at exactly forty-five degrees toward the ceiling to redirect all incoming sound reflections", "High-voltage electrostatic ionization grids that trap incoming acoustic wave packets", "Thick multi-layered lead sheets installed behind solid oak wall paneling"],
    "Quel aménagement permet à une chambre anéchoïque d'éliminer presque toute réflexion sonore sur une large bande ?",
    ["De profonds dièdres absorbants en laine de verre ou en mousse de polyuréthane tapissant toutes les parois", "Des plaques de marbre poli inclinées à quarante-cinq degrés vers le plafond pour dévier toutes les réflexions sonores incidentes", "Des grilles électrostatiques haute tension piégeant les paquets d'ondes acoustiques", "D'épaisses feuilles de plomb massif montées derrière des boiseries en chêne"]
  ],
  // Q95
  [
    "In musical acoustics, what are the resonant frequencies of an ideal vibrating string fixed at both ends called?",
    ["Harmonics or overtones that are exact integer multiples of the fundamental frequency", "Inharmonic partials that follow Bessel function zeros rather than integer multiples of the fundamental frequency", "Subharmonics that divide the fundamental frequency by consecutive prime numbers", "White noise sidebands generated by non-linear frictional bowing effects"],
    "En acoustique musicale, comment appelle-t-on les fréquences de résonance d'une corde vibrante idéale fixée à ses extrémités ?",
    ["Des harmoniques qui sont des multiples entiers exacts de la fréquence fondamentale", "Des partiels inharmoniques déterminés par les zéros des fonctions de Bessel plutôt que des multiples entiers", "Des sous-harmoniques divisant la fondamentale par les nombres premiers successifs", "Des bandes latérales de bruit blanc issues du frottement non linéaire de l'archet"]
  ],
  // Q96
  [
    "What acoustic characteristics primarily determine the distinctive musical timbre of different instruments playing the exact same pitch?",
    ["The spectral distribution of harmonic overtones and the temporal envelope including attack transients", "The speed of sound through the wooden soundboard and resonant cavity body of the musical instrument during performance", "The physical distance between the performer and the first row of audience seats", "The atmospheric barometric pressure inside the concert hall during the concert"],
    "Quelles caractéristiques acoustiques déterminent le timbre d'instruments jouant exactement la même note à même intensité ?",
    ["La répartition spectrale des harmoniques et l'enveloppe temporelle incluant l'attaque", "La vitesse de propagation du son dans la table d'harmonie et la caisse de résonance en bois de l'instrument", "La distance physique séparant l'instrumentiste du premier rang des auditeurs", "La pression barométrique atmosphérique régnant dans la salle de spectacle"]
  ],
  // Q97
  [
    "In the twelve-tone equal temperament tuning system, what mathematical ratio defines the frequency interval between two adjacent semitones?",
    ["The twelfth root of two, approximately one point zero five nine four six", "Three halves, corresponding to the pure Pythagorean perfect fifth ratio", "Five fourths, corresponding to the just intonation pure major third ratio", "Four thirds, corresponding to the natural acoustic perfect fourth interval"],
    "Dans le tempérament égal à douze demi-tons, quel rapport mathématique définit l'intervalle entre deux demi-tons adjacents ?",
    ["La racine douzième de deux, soit environ un virgule zéro cinq neuf quatre six", "Trois demis, correspondant au rapport de la quinte pure pythagoricienne", "Cinq quarts, correspondant à la tierce majeure pure de l'intonation juste", "Quatre tiers, correspondant à l'intervalle naturel de quarte juste"]
  ],
  // Q98
  [
    "What physical property allows piezoelectric materials such as lead zirconate titanate (PZT) to function as ultrasonic transducers?",
    ["They convert alternating electrical voltages into high-frequency mechanical vibrations and vice versa", "They undergo massive thermal expansion and contraction when exposed to static magnetic fields", "They spontaneously emit coherent acoustic laser beams when illuminated by ultraviolet light", "They liquefy at high ultrasonic frequencies to eliminate mechanical acoustic friction"],
    "Quelle propriété physique permet aux matériaux piézoélectriques comme le PZT de servir de transducteurs ultrasonores ?",
    ["Ils convertissent une tension électrique alternative en vibrations mécaniques et réciproquement", "Ils subissent une forte dilatation thermique sous l'action d'un champ magnétique statique", "Ils émettent spontanément un faisceau laser acoustique sous lumière ultraviolette", "Ils se liquéfient à haute fréquence ultrasonore pour annuler le frottement acoustique"]
  ],
  // Q99
  [
    "Why is an acoustic impedance matching layer placed on medical ultrasound probes and aqueous gel applied to patient skin?",
    ["To eliminate acoustic impedance mismatch between the transducer and tissue, preventing severe reflection of ultrasound at the air boundary", "To lubricate the probe so it glides smoothly across the skin without mechanical skin abrasion", "To cool the piezoelectric crystal so that high electrical driving currents do not melt the probe", "To block high-frequency electromagnetic radiation emitted by hospital electrical wiring"],
    "Pourquoi munit-on les sondes d'échographie d'une couche d'adaptation d'impédance et applique-t-on un gel sur la peau ?",
    ["Pour éliminer la rupture d'impédance avec les tissus et éviter la réflexion des ultrasons à l'interface avec l'air", "Pour lubrifier la peau et faciliter le glissement de la sonde sans provoquer d'irritation mécanique", "Pour refroidir le cristal piézoélectrique afin d'éviter qu'il ne fonde sous l'effet du courant", "Pour bloquer les rayonnements électromagnétiques émis par les installations électriques"]
  ],
  // Q100
  [
    "What is the fundamental operational difference between active sonar and passive sonar in naval acoustics?",
    ["Active sonar transmits an acoustic ping and times the reflected echo, whereas passive sonar solely listens to acoustic sounds emitted by targets", "Active sonar operates exclusively in fresh water, whereas passive sonar functions only in saline ocean water", "Active sonar uses transverse shear waves, whereas passive sonar utilizes electromagnetic surface waves", "Active sonar listens silently to ocean background noise, whereas passive sonar transmits continuous radar beams"],
    "Quelle est la différence fondamentale de fonctionnement entre le sonar actif et le sonar passif en acoustique sous-marine ?",
    ["Le sonar actif émet une impulsion sonore et analyse son écho, tandis que le sonar passif écoute les bruits émis par les cibles", "Le sonar actif opère uniquement en eau douce, tandis que le sonar passif fonctionne exclusivement en mer", "Le sonar actif emploie des ondes transversales de cisaillement, tandis que le passif utilise des ondes radar", "Le sonar actif écoute silencieusement le bruit de fond, tandis que le passif transmet des signaux en continu"]
  ],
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
  name: 'Acoustics & Sound Wave Mechanics',
  nameFr: 'Acoustique et Ondes Sonores',
  slug: SLUG,
  category: 'science',
  tags: ['physics', 'acoustics', 'sound'],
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

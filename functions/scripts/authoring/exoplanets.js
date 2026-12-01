const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'exoplanets-and-habitable-zones';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Detection Methods - Radial Velocity & Transits
  ["What exoplanet detection technique measures periodic Doppler shifts in stellar spectral lines induced by a planet's gravitational pull?",
    ["The radial velocity method (Doppler spectroscopy)", "The transit photometry method measuring fractional decreases in stellar brightness during transits", "The gravitational microlensing technique", "The astrometric wobble tracking method"],
    "Quelle méthode de détection des exoplanètes mesure les décalages Doppler périodiques des raies spectrales de l'étoile hôte ?",
    ["La méthode des vitesses radiales (spectroscopie Doppler)", "La méthode du transit photométrique mesurant la baisse relative d'éclat stellaire lors du passage", "La méthode des microlentilles gravitationnelles", "La méthode astrométrique de positionnement stellaire"]],

  ["Which astronomers were awarded the 2019 Nobel Prize in Physics for discovering the first exoplanet orbiting a main-sequence Sun-like star in 1995?",
    ["Michel Mayor and Didier Queloz (discovering 51 Pegasi b)", "Geoffrey Marcy and R. Paul Butler discovering multiple eccentric Jupiter-like planets in California", "Aleksander Wolszczan and Dale Frail", "William Borucki and David Charbonneau"],
    "Quels astronomes ont reçu le prix Nobel de physique 2019 pour avoir découvert en 1995 la première exoplanète autour d'une étoile de type solaire ?",
    ["Michel Mayor et Didier Queloz (découvreurs de 51 Pegasi b)", "Geoffrey Marcy et R. Paul Butler découvrant de nombreuses planètes excentriques à l'observatoire Lick", "Aleksander Wolszczan et Dale Frail", "William Borucki et David Charbonneau"]],

  ["What fundamental planetary property is calculated from the fractional depth of a transit light curve (Delta F / F)?",
    ["The square of the planet-to-star radius ratio ((R_p / R_*)^2)", "The exact true mass of the orbiting exoplanet determined through gravitational three-body modeling", "The orbital eccentricity of the planetary ellipse", "The atmospheric temperature lapse rate of the planet"],
    "Quelle propriété physique fondamentale se déduit directement de la profondeur relative du creux d'un transit planétaire (Delta F / F) ?",
    ["Le rapport au carré des rayons planète-étoile ((R_p / R_*)^2)", "La masse réelle absolue de l'exoplanète en orbite déduite par modélisation dynamique à trois corps", "L'excentricité orbitale de la trajectoire elliptique", "Le gradient thermique vertical de l'atmosphère planétaire"]],

  ["Why does the radial velocity method typically measure only a minimum mass (m * sin(i)) rather than the absolute true mass of an exoplanet?",
    ["The inclination angle i of the orbital plane relative to the observer's line of sight is usually unknown", "Stellar magnetic activity, starspots, and faculae completely suppress and contaminate transverse Doppler shifts", "Atmospheric chromatic refraction shifts the stellar center of mass", "Relativistic gravitational redshift dilates the true planetary orbital period"],
    "Pourquoi la méthode des vitesses radiales ne livre-t-elle généralement qu'une masse minimale (m * sin(i)) pour une exoplanète ?",
    ["L'angle d'inclinaison i du plan orbital par rapport à la ligne de visée de l'observateur est inconnu", "L'activité magnétique stellaire, taches et facules supprime et contamine les décalages spectraux transverses", "La réfraction chromatique déplace artificiellement le barycentre stellaire", "Le décalage gravitationnel relativiste dilate la période orbitale perçue"]],

  ["What ultra-precise spectrograph on the ESO 3.6-meter telescope at La Silla pioneered sub-meter-per-second radial velocity measurements?",
    ["HARPS (High Accuracy Radial velocity Planet Searcher)", "ESPRESSO (Echelle Spectrograph for Rocky Exoplanets)", "HIRES (High Resolution Echelle Spectrometer on Keck)", "CARMENES (Calar Alto high-Resolution search for M dwarfs)"],
    "Quel spectrographe ultra-précis installé au télescope de 3,6 m de l'ESO à La Silla a franchi le seuil du mètre par seconde de vitesse radiale ?",
    ["Le spectrographe HARPS (High Accuracy Radial velocity Planet Searcher)", "Le spectrographe ESPRESSO du Very Large Telescope", "Le spectrographe HIRES installé sur les télescopes Keck", "Le spectrographe CARMENES de l'observatoire de Calar Alto"]],

  ["What subtle perturbation technique detects non-transiting companion planets by analyzing periodic timing deviations in known transits?",
    ["Transit Timing Variations (TTV)", "Transit Duration Variations (TDV)", "Rossiter-McLaughlin radial velocity anomalies", "Reflected phase curve photometrical harmonics"],
    "Quelle technique d'analyse des légères déviations d'horaires de transits permet de détecter des planètes non transitantes dans le même système ?",
    ["La méthode des variations du temps de transit (TTV)", "La méthode des variations de durée de transit (TDV)", "L'effet Rossiter-McLaughlin de distorsion du profil spectral", "L'analyse harmonique des courbes de phase en lumière réfléchie"]],

  ["What spectroscopic phenomenon distorts radial velocity measurements during a planetary transit as the planet occults rotating stellar hemispheres?",
    ["The Rossiter-McLaughlin effect", "The Poynting-Robertson radiative drag effect", "The Yarkovsky thermal diurnal photon thrust effect", "The Zeeman magnetic spectral splitting effect"],
    "Quel effet spectroscopique déforme la vitesse radiale mesurée lorsqu'une planète occulte successivement les hémisphères approchant et s'éloignant de l'étoile ?",
    ["L'effet Rossiter-McLaughlin", "L'effet de traînée radiative de Poynting-Robertson", "L'effet thermique de dérive orbitale de Yarkovsky", "L'effet de dédoublement spectral magnétique de Zeeman"]],

  ["What geometrical orientation relative to Earth's line of sight is strictly required to observe an exoplanetary transit?",
    ["An edge-on orbital plane (inclination angle i close to 90 degrees)", "A face-on orbital plane (inclination angle i close to 0 degrees)", "A polar orbit oriented precisely perpendicular to the Galactic plane", "A retrograde orbit possessing orbital eccentricity strictly greater than 0.8"],
    "Quelle orientation géométrique de l'orbite par rapport à notre ligne de visée est rigoureusement requise pour observer un transit ?",
    ["Une orbite vue par la tranche (angle d'inclinaison i très proche de 90 degrés)", "Une orbite vue de face (angle d'inclinaison i proche de 0 degré)", "Une orbite polaire orthogonale au plan galactique", "Une orbite rétrograde possédant une excentricité supérieure à 0,8"]],

  ["What are the four distinct contact phases that define an exoplanetary transit light curve?",
    ["First contact (ingress starts), second contact (fully in disc), third contact (egress starts), and fourth contact (transit ends)", "Ascending node orbital plane crossing, periastron closest approach point, descending node crossing, and apastron farthest passage", "Secondary occultation ingress, mid-eclipse, secondary egress, and phase crest", "Penumbra ingress, umbra immersion, totality egress, and penumbra clearance"],
    "Quels sont les quatre points de contact caractéristiques qui délimitent la courbe de lumière d'un transit planétaire ?",
    ["Premier contact (début immersion), deuxième (immersion complète), troisième (début émersion) et quatrième (fin émersion)", "Le passage au nœud ascendant, le passage au périastre le plus proche, le nœud descendant et le passage à l'apoastre lointain", "Immersion secondaire, milieu d'éclipse, émersion secondaire et crête de phase", "Entrée dans la pénombre, immersion d'ombre, totalité et sortie de pénombre"]],

  ["What physical parameter combines planetary mass from radial velocity with planetary radius from transit photometry to constrain internal composition?",
    ["Mean bulk planetary density (rho = M_p / (4/3 * pi * R_p^3))", "Equilibrium blackbody surface temperature calculated assuming zero greenhouse effect and zero geometric albedo", "Atmospheric scale height (H = k_B * T / (mu * g))", "Bond albedo of planetary cloud decks"],
    "Quel paramètre physique majeur combinant la masse (vitesses radiales) et le rayon (transits) permet de déduire la composition interne d'une planète ?",
    ["La masse volumique moyenne (densité globale rho = M_p / (4/3 * pi * R_p^3))", "La température d'équilibre de corps noir en surface calculée en supposant un albédo nul sans effet de serre", "La hauteur d'échelle atmosphérique (H = k_B * T / (mu * g))", "L'albédo de Bond mesuré sur la couche nuageuse"]],

  // 11-20: Detection Methods - Direct Imaging, Microlensing & Astrometry
  ["What gravitational lensing phenomenon temporarily magnifies a background star's light when a foreground star and its exoplanet cross the line of sight?",
    ["Gravitational microlensing", "Doppler astrometric lensing", "Chromatic stellar scintillation", "Cosmic microwave background acoustic lensing"],
    "Quel phénomène de relativité générale amplifie temporairement l'éclat d'une étoile d'arrière-plan lors du passage d'une étoile hôte et de sa planète ?",
    ["Les microlentilles gravitationnelles", "L'effet de lentille astrométrique Doppler", "La scintillation chromatique stellaire", "L'effet de lentille acoustique cosmologique"]],

  ["Why is gravitational microlensing uniquely powerful compared to radial velocity and transit techniques?",
    ["It can detect low-mass cold exoplanets orbiting at wide distances (1-10 AU) and free-floating rogue planets", "It provides high-resolution transmission spectra of planetary atmospheres across visible and infrared bands", "It yields continuous, infinitely repeatable transit observation schedules", "It directly measures the magnetic dipole moment of the target planet"],
    "Pourquoi la méthode des microlentilles gravitationnelles est-elle particulièrement précieuse par rapport aux transits et vitesses radiales ?",
    ["Elle permet de détecter des planètes froides très éloignées (1 à 10 UA) et des planètes orphelines errantes", "Elle fournit des spectres de transmission à haute résolution des atmosphères dans le visible et l'infrarouge", "Elle permet des observations répétables à volonté selon un calendrier fixe", "Elle mesure directement le moment dipolaire magnétique de la planète"]],

  ["What optical device inside an astronomical telescope blocks blinding central starlight to reveal faint, directly imaged exoplanets?",
    ["A coronagraph (such as a Lyot or vector vortex coronagraph)", "A diffraction transmission grating array dispersing light into high-order spectral fringes", "A Fabry-Perot scanning interferometer", "A Wollaston polarization beam-splitter prism"],
    "Quel dispositif optique interne masque la lumière éblouissante de l'étoile centrale pour imager directement des exoplanètes faibles ?",
    ["Un coronographe (comme un coronographe de Lyot ou à vortex vectoriel)", "Un réseau de diffraction par transmission spectroscopique dispersant la lumière en franges d'interférence", "Un interféromètre à balayage de Fabry-Pérot", "Un prisme biréfringent séparateur de Wollaston"]],

  ["What spacecraft concept deploys a separate, flower-shaped occulting screen tens of thousands of kilometers ahead of a space telescope to block starlight?",
    ["A starshade (external occulter)", "A gravitational solar sail", "A laser propulsion beam light sail", "A deployable solar sunshield array"],
    "Quel concept spatial consiste à positionner un écran occultant en forme de fleur à des dizaines de milliers de kilomètres devant un télescope spatial ?",
    ["Un occulteur externe (starshade)", "Une voile solaire à gradient de gravité", "Une voile photonique à propulsion laser", "Un bouclier thermique pare-soleil déployable"]],

  ["What typical contrast ratio in brightness must direct imaging instruments overcome to detect an Earth-like planet around a Sun-like star in visible light?",
    ["Approximately 10^-10 (one part in ten billion)", "Approximately 10^-3 (one part in one thousand)", "Approximately 10^-6 (one part in one million)", "Approximately 10^-15 (one part in one quadrillion)"],
    "Quel rapport de contraste colossal en lumière visible sépare une planète de type terrestre de son étoile hôte semblable au Soleil ?",
    ["Environ 10^-10 (un rapport d'un pour dix milliards)", "Environ 10^-3 (un rapport d'un pour mille)", "Environ 10^-6 (un rapport d'un pour un million)", "Environ 10^-15 (un rapport d'un pour un billiard)"]],

  ["What extreme optical system uses rapidly deformable mirrors to correct for atmospheric turbulence and enable high-contrast ground-based direct imaging?",
    ["Adaptive optics (AO, including extreme AO systems like SPHERE and GPI)", "Passive active truss alignment optics compensating for thermal expansion of structural carbon struts", "Liquid mirror parabolic rotating basins", "Schmidt-Cassegrain correcting corrector plates"],
    "Quel système optique à miroirs déformables ultra-rapides compense la turbulence atmosphérique pour permettre l'imagerie directe depuis le sol ?",
    ["L'optique adaptative extrême (comme SPHERE au VLT et GPI)", "L'alignement passif de barillets de miroir primaire compensant la dilatation thermique des structures", "Les télescopes à miroir liquide de mercure tournant", "Les lames correctrices réfractives de Schmidt-Cassegrain"]],

  ["What astrometric space observatory launched by ESA in 2013 measures ultra-precise two-dimensional positions and motions of over a billion stars?",
    ["Gaia", "Hipparcos astrometry space mission cataloguing stellar coordinates", "Kepler", "Herschel"],
    "Quel observatoire spatial astrométrique de l'ESA lancé en 2013 mesure la position et le mouvement propre ultra-précis de plus d'un milliard d'étoiles ?",
    ["La mission Gaia", "La mission Hipparcos", "Le télescope spatial Kepler", "L'observatoire infrarouge Herschel"]],

  ["What four-planet system orbiting a young A-type star was the first multi-planet exoplanetary architecture confirmed via direct imaging in 2008?",
    ["The HR 8799 planetary system (planets b, c, d, and e)", "The Beta Pictoris circumstellar debris and inner giant planet disc system", "The Fomalhaut b dust cloud system", "The 51 Pegasi b radial velocity prototype"],
    "Quel système de quatre planètes géantes autour d'une étoile jeune de type A fut le premier système multiple imagé directement en 2008 ?",
    ["Le système d'exoplanètes de l'étoile HR 8799 (planètes b, c, d et e)", "Le système à disque de débris et planète géante interne de Beta Pictoris", "Le système du nuage de poussières de Fomalhaut b", "Le prototype des Jupiter chauds de 51 Pegasi"]],

  ["What characteristic ring-like angular distortion scale defines the separation of images in gravitational microlensing events?",
    ["The Einstein radius (theta_E)", "The Schwarzschild event horizon radius", "The Roche tidal disruption radius", "The Hill gravitational sphere radius"],
    "Quelle échelle angulaire caractéristique délimite l'anneau de déformation optique formé lors d'un alignement de microlentille gravitationnelle ?",
    ["Le rayon d'Einstein (theta_E)", "Le rayon de l'horizon des événements de Schwarzschild", "Le rayon de marée de destruction de Roche", "Le rayon de la sphère d'influence gravitationnelle de Hill"]],

  ["What technique measures tiny two-dimensional wobble motions of a star across the plane of the sky caused by gravitational tugs of an orbiting exoplanet?",
    ["Astrometry (astrometric wobble method)", "Spectroscopic transit photometry measuring fractional dimming during transits", "Coronagraphic polarimetry", "Pulsar pulse frequency modulation"],
    "Quelle méthode consiste à mesurer les infimes déplacements bidimensionnels d'une étoile sur la voûte céleste dus à l'attraction d'une planète ?",
    ["L'astrométrie (mesure des oscillations de position sur le ciel)", "La photométrie de transit spectroscopique mesurant l'atténuation du flux", "La polarimétrie coronographique différentielle", "La modulation de fréquence des impulsions de pulsars"]],

  // 21-30: Exoplanet Surveys & Space Telescopes
  ["Which NASA space telescope, launched in 2009, revolutionized exoplanet science by discovering thousands of transiting planets in the Cygnus-Lyra field?",
    ["The Kepler Space Telescope", "The Hubble Space Telescope", "The Spitzer Space Telescope", "The Wide-field Infrared Survey Explorer (WISE)"],
    "Quel télescope spatial de la NASA lancé en 2009 a révolutionné l'exoplanétologie en découvrant des milliers de planètes dans le Cygne et la Lyre ?",
    ["Le télescope spatial Kepler", "Le télescope spatial Hubble", "Le télescope spatial infrarouge Spitzer", "Le satellite de cartographie infrarouge WISE"]],

  ["What modified mission profile salvaged the Kepler spacecraft in 2014 after the failure of two of its four reaction wheels?",
    ["The K2 mission (using solar radiation pressure along the ecliptic to stabilize the spacecraft)", "The CoRoT extended photometric survey monitoring stellar clusters and planetary transits along the celestial equator", "The Kepler Deep Field South campaign", "The Kepler Autonomous Gravitational Sweep"],
    "Quelle mission de sauvetage a prolongé la mission Kepler en 2014 en utilisant la pression de radiation solaire après la panne de ses roues de réaction ?",
    ["La mission K2 (stabilisée dans le plan de l'écliptique par la lumière solaire)", "La mission étendue du satellite CoRoT observant les champs stellaires de l'équateur céleste", "La campagne d'observation australe Kepler Deep Field", "La campagne de balayage gravitationnel autonome"]],

  ["What NASA mission, launched in 2018, surveys bright stars across nearly the entire sky using four wide-field optical cameras to find transiting worlds?",
    ["TESS (Transiting Exoplanet Survey Satellite)", "CHEOPS (Characterising Exoplanet Satellite)", "PLATO (Planetary Transits and Oscillations of stars space observatory) (Planetary Transits and Oscillations of stars)", "Ariel (Atmospheric Remote-sensing Infrared Exoplanet Large-survey satellite) (Atmospheric Remote-sensing Infrared Exoplanet Large-survey)"],
    "Quelle mission de la NASA lancée en 2018 surveille 85 % de la voûte céleste avec quatre caméras grand champ pour traquer les transits devant des étoiles brillantes ?",
    ["Le satellite TESS (Transiting Exoplanet Survey Satellite)", "Le satellite CHEOPS (Characterising Exoplanet Satellite)", "La mission spatiale PLATO de détection de transits telluriques autour d'étoiles brillantes (Planetary Transits and Oscillations of stars)", "Le futur télescope spatial Ariel d'analyse des atmosphères"]],

  ["What pioneering space mission, launched by CNES and ESA in 2006, was the first space telescope dedicated to transiting exoplanet detection and asteroseismology?",
    ["CoRoT (Convection, Rotation and planetary Transits)", "The Hipparcos astrometry space mission cataloguing stellar coordinates across the galaxy", "MOST (Microvariability and Oscillations of Stars)", "CHEOPS"],
    "Quelle mission pionnière du CNES et de l'ESA lancée en 2006 fut le premier observatoire spatial dédié à la recherche de transits et à l'astérosismologie ?",
    ["La mission CoRoT (Convection, Rotation et Transits planétaires)", "La mission spatiale Hipparcos de cartographie stellaire astrométrique à haute précision", "Le micro-satellite canadien MOST", "Le télescope de caractérisation CHEOPS"]],

  ["What premier 6.5-meter space telescope, launched in December 2021, performs high-precision transmission and emission spectroscopy of exoplanet atmospheres?",
    ["The James Webb Space Telescope (JWST)", "The Nancy Grace Roman Space Telescope", "The Roman Coronagraph Instrument", "The Habitable Worlds Observatory (HWO)"],
    "Quel télescope spatial infrarouge de 6,5 m lancé en décembre 2021 réalise la spectroscopie de pointe des atmosphères exoplanétaires ?",
    ["Le télescope spatial James Webb (JWST)", "Le télescope spatial Nancy Grace Roman", "Le démonstrateur coronographique Roman", "L'observatoire des mondes habitables (HWO)"]],

  ["What ESA mission launched in 2019 focuses on measuring high-precision radii of known transiting exoplanets around bright, nearby stars?",
    ["CHEOPS (Characterising Exoplanet Satellite)", "PLATO (Planetary Transits and Oscillations of stars)", "Ariel (Atmospheric Remote-sensing Infrared Exoplanet Large-survey)", "Gaia"],
    "Quel petit télescope spatial de l'ESA lancé en 2019 mesure avec une extrême précision le rayon de planètes déjà connues pour affiner leur densité ?",
    ["Le satellite CHEOPS (Characterising Exoplanet Satellite)", "La future mission PLATO d'étude des planètes telluriques", "La mission Ariel de sondage atmosphérique infrarouge", "Le satellite astrométrique Gaia"]],

  ["What upcoming ESA mission, scheduled for launch around 2026, will use 26 cameras to search for Earth-sized habitable zone planets around Sun-like stars?",
    ["PLATO (Planetary Transits and Oscillations of stars)", "Ariel (Atmospheric Remote-sensing Infrared Exoplanet Large-survey dedicated space observatory)", "Euclid", "Nancy Grace Roman Space Telescope"],
    "Quelle mission spatiale majeure de l'ESA dotée de 26 caméras traquera les analogues terrestres dans la zone habitable d'étoiles de type solaire vers 2026 ?",
    ["La mission PLATO (Planetary Transits and Oscillations of stars)", "La mission spatiale Ariel dédiée aux spectres des atmosphères d'exoplanètes", "Le télescope spatial de cosmologie Euclid", "Le télescope spatial Nancy Grace Roman de la NASA"]],

  ["What future NASA mission, scheduled for the late 2020s, will test an active space coronagraph capable of 10^-9 starlight suppression in direct imaging?",
    ["The Nancy Grace Roman Space Telescope (featuring the Roman Coronagraph Instrument)", "The James Webb Space Telescope NIRCam coronagraph with Lyot masks and occulting bars", "The Habitable Worlds Observatory flagship", "The New Worlds Mission starshade collector"],
    "Quel télescope spatial de la NASA prévu vers 2027 testera un coronographe spatial actif atteignant une réjection de 10^-9 en imagerie directe ?",
    ["Le télescope spatial Nancy Grace Roman (et son instrument coronographique CGI)", "Le coronographe NIRCam du télescope James Webb muni de masques de Lyot et de barres occultantes", "L'observatoire futur Habitable Worlds Observatory", "Le collecteur spatial de la mission New Worlds"]],

  ["What ground-based robotic telescope network, founded by David Latham and Peter McCullough, pioneered wide-angle transit surveys from Earth in the 2000s?",
    ["TrES and HATNet (Trans-Atlantic Exoplanet Survey and Hungarian Automated Telescope)", "The Event Horizon Telescope mm-VLBI array", "The Catalina Real-time Transient Survey", "The Sloan Digital Sky Survey stellar spectrograph"],
    "Quels réseaux robotisés de petits télescopes au sol (comme TrES, HATNet et WASP) ont découvert les premiers Jupiter chauds par transit ?",
    ["Les réseaux TrES, HATNet et SuperWASP", "Le réseau interférométrique Event Horizon Telescope", "Le relevé astronomique automatisé de Catalina", "Le grand relevé spectroscopique Sloan Digital Sky Survey"]],

  ["What upcoming dedicated ESA space telescope mission, planned for 2029, will survey the chemical composition and thermal structure of 1,000 exoplanet atmospheres?",
    ["Ariel (Atmospheric Remote-sensing Infrared Exoplanet Large-survey)", "PLATO (Planetary Transits and Oscillations of stars space observatory monitoring transits)", "CHEOPS", "HWO"],
    "Quelle mission spatiale de l'ESA prévue pour 2029 sera entièrement consacrée à l'étude chimique et thermique de l'atmosphère de 1 000 exoplanètes ?",
    ["La mission Ariel (Atmospheric Remote-sensing Infrared Exoplanet Large-survey)", "La mission PLATO", "La mission CHEOPS", "La mission HWO"]],

  // 31-40: Exoplanet Taxonomy & Classification
  ["What class of exoplanets consists of gas giants with masses comparable to or greater than Jupiter orbiting extremely close to their host stars (P < 10 days)?",
    ["Hot Jupiters (such as 51 Pegasi b and HD 209458 b)", "Super-Earths in temperate habitable zones", "Mini-Neptunes with deep volatile hydrogen envelopes", "Brown dwarfs undergoing brief deuterium fusion"],
    "Quelle classe d'exoplanètes regroupe des géantes gazeuses de masse similaire à Jupiter orbitant très près de leur étoile hôte en quelques jours ?",
    ["Les Jupiter chauds (comme 51 Pegasi b et HD 209458 b)", "Les super-Terres situées en zone habitable tempérée", "Les mini-Neptunes aux épaisses enveloppes d'hydrogène", "Les naines brunes assurant une éphémère fusion du deutérium"]],

  ["What exoplanet class encompasses rocky planets with masses significantly greater than Earth (up to ~10 Earth masses) but smaller than ice giants?",
    ["Super-Earths", "Hot Jupiters", "Mini-Neptunes", "Gas dwarfs"],
    "Quelle classe d'exoplanètes regroupe des mondes telluriques rocheux plus massifs que la Terre mais moins massifs qu'Uranus ou Neptune (jusqu'à ~10 M_Terre) ?",
    ["Les super-Terres", "Les Jupiter chauds", "Les mini-Neptunes", "Les naines gazeuses"]],

  ["What type of exoplanet possesses a dense rocky/icy core shrouded by an extended, low-density primordial hydrogen-helium envelope?",
    ["A Sub-Neptune (or Mini-Neptune)", "A pure silicate rocky Super-Earth", "A stripped metallic iron core planet", "A coreless carbon diamond planet"],
    "Quel type d'exoplanète possède un noyau rocheux et glacé entouré d'une épaisse atmosphère primordiale riche en hydrogène et hélium ?",
    ["Une mini-Neptune (ou sous-Neptune)", "Une super-Terre purement rocheuse et silicatée", "Une planète métallique formée d'un cœur de fer dénudé", "Une planète carbonée dépourvue de manteau d'oxydes"]],

  ["What exotic exoplanet category describes tidally locked worlds orbiting so close to their parent star that surface rock melts into molten silicate seas?",
    ["Lava worlds (such as CoRoT-7b, Kepler-10b, and 55 Cancri e)", "Ocean worlds covered in global liquid water oceans hundreds of kilometers deep above high-pressure ice polymorphs", "Carbon planets dominated by silicon carbide and diamond", "Puffy Jupiters with anomalously low bulk density"],
    "Quelle catégorie d'exoplanètes décrit des mondes tellement proches de leur étoile que leur hémisphère diurne est un océan permanent de roche en fusion ?",
    ["Les planètes de lave (comme CoRoT-7b, Kepler-10b et 55 Cancri e)", "Les mondes océans recouverts d'une immense hydrosphère d'eau profonde de centaines de kilomètres sur glaces denses", "Les planètes de carbone dominées par le carbure de silicium", "Les Jupiter enflés à densité anormalement faible"]],

  ["What planetary bodies, also known as planemos or nomad planets, wander through interstellar space unattached to any host star?",
    ["Rogue planets (free-floating planets or orphan planets)", "Trojan planets occupying stable triangular stellar-planetary Lagrange libration points L4 and L5", "Circumbinary planets orbiting stellar binary pairs", "Ultra-short period resonant planets"],
    "Quelles planètes voyagent librement dans l'espace interstellaire sans être gravitationnellement liées à une étoile hôte ?",
    ["Les planètes errantes (ou planètes orphelines, vagabondes)", "Les planètes troyennes stationnant aux points de Lagrange", "Les planètes circumbinaires orbitant autour d'un couple stellaire", "Les planètes à période ultra-courte synchronisées"]],

  ["What term defines a planet that orbits two stars simultaneously, inspired by the fictional world of Tatooine in Star Wars?",
    ["A circumbinary planet (such as Kepler-16b and Kepler-47c)", "A circumtriple planet orbiting a stellar hierarchical trinary", "A trojan planet locked in triangular libration", "A co-orbital retrograde horseshoe planet"],
    "Comment qualifie-t-on une exoplanète qui orbite simultanément autour de deux étoiles membres d'un système binaire serré ?",
    ["Une planète circumbinaire (comme Kepler-16b et Kepler-47c)", "Une planète circumtriple en orbite hiérarchique triple", "Une planète troyenne piégée dans une résonance de Lagrange", "Une planète co-orbitale à trajectoire en fer à cheval"]],

  ["What term describes gas giant planets with anomalously large radii and extremely low densities (rho < 0.1 g/cm^3) caused by intense stellar heating?",
    ["Puffy planets (or hot saturns / super-puff planets, such as Kepler-51b)", "Chthonian planets completely stripped of their volatile primordial hydrogen-helium envelopes", "Super-Earths with high core mass fractions", "Carbon-oxygen dwarf white dwarf remnants"],
    "Comment désigne-t-on les exoplanètes géantes dont le rayon est démesurément dilaté et la densité exceptionnellement faible (rho < 0,1 g/cm^3) ?",
    ["Les planètes enflées (super-puff ou puffy planets, comme Kepler-51b)", "Les planètes chthoniennes dépouillées de leur enveloppe primordiale d'hydrogène et d'hélium", "Les super-Terres dotées d'un noyau métallique massif", "Les naines de carbone-oxygène issues de résidus stellaires"]],

  ["What hypothetical class of rocky exoplanets, formed in carbon-rich protoplanetary discs (C/O > 0.8), would possess diamond and carbide mantles?",
    ["Carbon planets (or carbide planets)", "Silicate iron terrestrial worlds", "Hydrated ocean water-world planets", "Iron-rich Mercury analogue cannonball planets"],
    "Quelle classe théorique d'exoplanètes nées dans un disque circumstellaire enrichi en carbone posséderait un manteau de carbure de silicium et de diamant ?",
    ["Les planètes de carbone (ou planètes de carbure)", "Les planètes terrestres silicatées classiques", "Les mondes océans riches en eau et glaces sous pression", "Les planètes métalliques boulet de canon semblables à Mercure"]],

  ["What hypothetical planetary class describes the residual dense rocky or metallic core left behind when a gas giant's atmosphere is completely stripped by photoevaporation?",
    ["A chthonian planet", "A rogue planet wandering freely through interstellar space", "A warm Neptune", "A Jovian trojan"],
    "Comment nomme-t-on le noyau résiduel rocheux ou métallique dénudé d'une géante gazeuse dont l'atmosphère a été totalement soufflée par son étoile ?",
    ["Une planète chthonienne", "Une planète orpheline errant librement dans l'espace interstellaire", "Une Neptune tiède", "Un troyen jovien"]],

  ["What type of exoplanet features a global liquid water ocean dozens or hundreds of kilometers deep overlaying high-pressure exotic ice polymors (e.g., Ice VII)?",
    ["An ocean world (or water world / hycean planet)", "A lava world with continuous magma convection", "A desert world devoid of surface volatiles", "A gas dwarf with a supercritical methane mantle"],
    "Quel type d'exoplanète est recouvert d'un manteau d'eau liquide profond de dizaines à centaines de kilomètres surmontant des glaces exotiques de haute pression ?",
    ["Un monde océan (ou planète hycéenne)", "Une planète de lave soumise à une convection magmatique", "Une planète désertique totalement dépourvue de volatils", "Une naine gazeuse au manteau de méthane supercritique"]],

  // 41-50: Planetary Demographics & Architectural Trends
  ["What striking bimodal dip in the size distribution of exoplanets between ~1.5 and 2.0 Earth radii was identified in Kepler mission data?",
    ["The Fulton gap (the radius valley separating rocky Super-Earths from gas-rich Sub-Neptunes)", "The Kirkwood gap produced by mean-motion orbital resonances with giant planets in circumstellar debris belts", "The Kuiper cliff marking the outer edge of debris discs", "The Roche division boundary separating ring systems from moons"],
    "Quel creux bimodal remarquable dans la distribution des rayons exoplanétaires entre 1,5 et 2,0 rayons terrestres a été révélé par la mission Kepler ?",
    ["Le fossé de Fulton (radius valley séparant les super-Terres rocheuses des sous-Neptunes gazeuses)", "La lacune de Kirkwood issue de résonances de moyen mouvement avec les planètes géantes dans la ceinture", "La falaise de Kuiper marquant le bord externe du disque de débris", "La division de Roche séparant les anneaux des satellites"]],

  ["What two competing physical mechanisms are primarily proposed to explain the origin of the Fulton radius valley?",
    ["Photoevaporation by stellar XUV irradiation and core-powered mass loss driven by internal cooling heat", "Gravitational microlensing selection bias and instrumental photometric pixel noise across spaceborne charge-coupled devices", "Tidal circularization of elliptical orbits and relativistic perihelion advance", "Poynting-Robertson orbital drag and Yarkovsky diurnal spin drift"],
    "Quels sont les deux principaux mécanismes physiques invoqués pour expliquer la genèse du fossé de Fulton ?",
    ["La photo-évaporation par le rayonnement XUV stellaire et la perte de masse alimentée par le refroidissement du cœur", "Le biais observationnel des microlentilles et le bruit photométrique des pixels sur les matrices de capteurs CCD", "La circularisation par effet de marée et l'avance relativiste du périastre", "Le freinage de Poynting-Robertson et la dérive thermique de Yarkovsky"]],

  ["What striking deficit of intermediate-mass planets (Neptune-sized) orbiting with orbital periods shorter than ~4 days is observed in exoplanet populations?",
    ["The Hot Neptune desert (or sub-Jovian desert)", "The Kuiper belt void region marking the dynamic termination of outer planetesimal scattering", "The Oort cloud inner ionization gap", "The asteroid main-belt gap"],
    "Quelle zone de la distribution planétaire caractérisée par une rareté d'exoplanètes de taille neptunienne à très courte période (< 4 jours) est appelée le désert des Neptunes chauds ?",
    ["Le désert des Neptunes chauds (ou désert sous-jovien)", "La zone de vide de la ceinture de Kuiper marquant l'arrêt dynamique de la dispersion des planétésimaux", "La lacune d'ionisation interne du nuage d'Oort", "La lacune principale de la ceinture d'astéroïdes"]],

  ["What architectural regularity, observed across many Kepler multi-transiting systems, describes compact systems where adjacent planets have similar sizes and regular orbital spacings?",
    ["Peas-in-a-pod architecture (intra-system uniformity)", "Chaotic scattering architecture where high orbital eccentricities and mutual inclinations scramble planetary orbits", "Bimodal divergent eccentricity clustering", "Hierarchical kozai orbital secular resonance"],
    "Quelle régularité architecturale montre que, dans de nombreux systèmes multi-planétaires de Kepler, les planètes voisines ont des tailles et espacements très similaires ?",
    ["L'architecture des petits pois dans une cosse (peas-in-a-pod, ou uniformité intra-système)", "L'architecture chaotique par dispersion gravitationnelle où fortes excentricités et inclinaisons brouillent les orbites", "La distribution bimodale en excentricité divergente", "La résonance séculaire hiérarchique de Kozai-Lidov"]],

  ["What orbital resonance configuration occurs when the ratio of orbital periods between two planets can be expressed as a ratio of small integers (e.g., 2:1, 3:2)?",
    ["A Mean-Motion Resonance (MMR)", "A secular precession resonance", "A Kozai-Lidov inclination resonance", "A spin-orbit synchronous libration"],
    "Quelle configuration orbitale résonante survient lorsque le rapport des périodes de deux planètes équivaut à un ratio d'entiers simples (ex. 2:1 ou 3:2) ?",
    ["Une résonance de moyen mouvement (Mean-Motion Resonance ou MMR)", "Une résonance de précession séculaire du périastre", "Une résonance séculaire d'inclinaison de Kozai-Lidov", "Une libration synchrone spin-orbite de marée"]],

  ["What secular gravitational mechanism exchanges orbital eccentricity and inclination between a planet and a distant inclined perturber?",
    ["The Kozai-Lidov mechanism (Kozai cycles)", "Type I planetary disc migration", "Type II gas gap disc migration", "The Poynting-Robertson drag spiral"],
    "Quel mécanisme gravitationnel séculaire induit des oscillations couplées entre l'excentricité et l'inclinaison d'une planète perturbée par un corps lointain ?",
    ["Le mécanisme de Kozai-Lidov (ou cycles de Kozai)", "La migration planétaire de type I dans le disque gazeux", "La migration de type II avec ouverture d'un sillon dans le disque", "La spirale de chute par freinage de Poynting-Robertson"]],

  ["What mode of planetary migration occurs when a low-mass planet excites spiral density waves in a gas disc without opening a cleared gap?",
    ["Type I migration (rapid inward orbital decay)", "Type II migration (locked within a cleared viscous gap)", "Type III runaway vortex migration", "Gravitational planet-planet scattering"],
    "Quel mode de migration planétaire rapide dans le disque protoplanétaire intervient lorsqu'une planète de faible masse ne creuse pas de sillon dans le gaz ?",
    ["La migration de type I (migration rapide vers l'étoile par ondes de densité spiralées)", "La migration de type II (planète piégée dans un sillon annulaire ouvert)", "La migration de type III par emballement tourbillonnaire", "La dispersion orbitale violente par interactions planète-planète"]],

  ["What mode of planetary migration occurs when a massive gas giant carves an annular gap in the protoplanetary disc and migrates on the viscous timescale of the disc?",
    ["Type II migration", "Type I migration", "Kozai secular migration", "Dynamical friction migration"],
    "Quel mode de migration planétaire survient lorsqu'une géante gazeuse massive ouvre une brèche circulaire dans le disque et dérive à l'échelle visqueuse ?",
    ["La migration de type II", "La migration de type I", "La migration séculaire de Kozai", "La migration par friction dynamique stellaire"]],

  ["What dynamic process, occurring after the dispersal of the gas disc, scatters planets into highly eccentric, inclined orbits through close mutual encounters?",
    ["Planet-planet scattering (gravitational dynamical instability)", "Hydrodynamic gas drag circularization driving orbital decay through residual circumstellar nebular gas", "Tidal equilibrium synchronization", "Type I laminar resonance trapping"],
    "Quel processus dynamique brutal survenant après la dissipation du gaz projette les planètes sur des orbites très excentriques et inclinées par frôlements mutuels ?",
    ["La dispersion gravitationnelle planète-planète (instabilité dynamique)", "La circularisation hydrodynamique par friction gazeuse à travers les reliquats du disque nébulaire circumstellaire", "La synchronisation d'équilibre de marée stellaire", "Le piégeage laminaire en résonance de type I"]],

  ["What orbital phenomenon occurs when a close-in exoplanet's orbital period becomes equal to its rotational period due to tidal gravitational forces?",
    ["Tidal locking (synchronous rotation, presenting permanent day and night hemispheres)", "Orbital precession resonance induced by general relativistic frame dragging around spinning stars", "Chaotic rotational tumbling", "Retrograde spin-orbit misalignment"],
    "Quel phénomène de dissipation de marée conduit une planète proche à présenter en permanence la même face à son étoile hôte ?",
    ["Le verrouillage par effet de marée (ou rotation synchrone, créant un jour et une nuit éternels)", "La résonance de précession orbitale séculaire induite par les effets relativistes d'entraînement de l'espace", "Le basculement rotationnel chaotique (tumbling)", "Le désalignement rétrograde spin-orbite"]],

  // 51-60: Habitable Zone Concepts & Stellar Physics
  ["What theoretical circumstellar region defines the orbital band where an Earth-like planet with an atmosphere can support liquid water on its surface?",
    ["The circumstellar habitable zone (or Goldilocks zone)", "The Hill gravitational sphere boundary where planetary gravity dominates over stellar tides", "The protoplanetary ice frost line", "The coronal magnetospheric boundary"],
    "Quelle région autour d'une étoile délimite la zone orbitale où une planète tellurique dotée d'une atmosphère peut maintenir de l'eau liquide en surface ?",
    ["La zone habitable circumstellaire (ou zone Boucle d'or)", "La limite de la sphère gravitationnelle de Hill", "La ligne des glaces (frost line) du disque protoplanétaire", "La limite coronale magnétosphérique stellaire"]],

  ["What inner boundary catastrophe occurs when positive water vapor greenhouse feedback escalates until the entire ocean inventory boils into the atmosphere?",
    ["The runaway greenhouse limit where oceans evaporate completely into an opaque, boiling steam atmosphere (triggering oceans evaporation and photolytic water loss)", "The moist greenhouse stratosphere leakage limit where water vapor slowly escapes over billions of years", "The maximum greenhouse CO2 condensation limit", "The snowball glaciation freeze-out limit"],
    "Quel emballement climatique délimite la frontière intérieure de la zone habitable lorsque la vapeur d'eau vaporise intégralement les océans ?",
    ["L'effet de serre emballe (runaway greenhouse, vaporisant les océans vers l'espace)", "La limite de serre humide par fuite lente stratosphérique d'hydrogène sur plusieurs milliards d'années", "La limite de serre maximale par condensation du dioxyde de carbone", "L'englacement généralisé de la Terre boule de neige"]],

  ["What outer boundary of the classical habitable zone is reached when CO2 condensation and Rayleigh scattering limit further greenhouse warming?",
    ["The maximum greenhouse limit (typically around 1.67 AU for the Solar System)", "The runaway greenhouse limit", "The water frost line of volatile condensation", "The tidal disruption Roche limit"],
    "Quelle limite extérieure de la zone habitable classique survient lorsque le pouvoir réchauffant du CO2 est saturé et plafonné par diffusion Rayleigh ?",
    ["La limite de serre maximale (maximum greenhouse, située vers 1,67 UA dans le Système solaire)", "La limite d'effet de serre emballé intérieur où les océans s'évaporent intégralement en une vapeur étouffante", "La ligne des glaces pour la condensation de l'eau", "La limite de Roche de rupture de marée gravitationnelle"]],

  ["How does the distance of the habitable zone scale with stellar luminosity L_* according to the Stefan-Boltzmann energy balance relation?",
    ["The habitable zone distance scales with the square root of stellar luminosity (d proportional to sqrt(L_*))", "The distance scales linearly with stellar bolometric luminosity (d proportional to L_* without square root)", "The distance scales with the fourth power of luminosity (d proportional to L_*^4)", "The distance is strictly constant across all spectral types"],
    "Comment la distance de la zone habitable varie-t-elle en fonction de la luminosité L_* de l'étoile selon le bilan radiatif d'équilibre ?",
    ["La distance de la zone habitable est proportionnelle à la racine carrée de la luminosité (d proportionnelle à sqrt(L_*))", "La distance varie de façon strictement linéaire avec la luminosité bolométrique totale de l'étoile hôte sans racine carrée", "La distance varie comme la puissance quatrième de la luminosité stellaire", "La distance de la zone habitable est constante quel que soit le type spectral"]],

  ["Why are M-dwarf (red dwarf) stars the most common targets in current searches for temperate, rocky habitable-zone exoplanets?",
    ["Their low luminosities place the habitable zone very close-in, yielding frequent, deeper transits and stronger radial velocity signals", "They are completely devoid of violent ultraviolet super-flare activity, energetic proton storms, and destructive coronal mass ejections", "Their habitable-zone planets never experience tidal locking or synchronous rotation", "They exhaust their hydrogen fuel reserves in less than one billion years"],
    "Pourquoi les étoiles naines rouges (type M) sont-elles les cibles privilégiées actuelles pour détecter des planètes rocheuses en zone habitable ?",
    ["Leur faible luminosité rapproche la zone habitable, ce qui produit des transits fréquents, plus profonds et un signal Doppler plus fort", "Elles sont totalement exemptes d'éruptions ultraviolettes géantes, de tempêtes de protons énergétiques et d'éjections de masse coronale", "Leurs planètes en zone habitable échappent systématiquement au verrouillage par effet de marée", "Leur réserve d'hydrogène s'épuise en moins d'un milliard d'années"]],

  ["What major astrophysical hazard threatens the atmospheres of habitable-zone rocky planets orbiting active young M-dwarf stars?",
    ["Violent stellar flares, extreme UV irradiation, and stellar winds driving atmospheric photo-evaporative escape", "Total gravitational tidal engulfment into the stellar convective core during early pre-main-sequence contraction", "Immediate global freezing caused by complete absence of infrared emission", "Spontaneous relativistic precession into hyperbolic escape trajectories"],
    "Quel péril majeur menace la rétention de l'atmosphère des planètes rocheuses en zone habitable autour des naines rouges jeunes ?",
    ["Les violentes éruptions stellaires, le flux XUV intense et les vents stellaires soufflant l'atmosphère", "L'engloutissement gravitationnel direct dans le cœur convectif stellaire lors de la contraction initiale jeune", "La glaciation immédiate par absence totale de rayonnement infrarouge", "La précession relativiste projetant la planète sur une trajectoire hyperbolique"]],

  ["What climate pattern develops on an atmosphere-bearing tidally locked planet in the habitable zone of an M-dwarf star?",
    ["Global atmospheric circulation winds transfer heat from the permanent sub-stellar day point to the dark nightside", "The atmosphere immediately freezes out completely onto the unilluminated permanent nightside ice cap hemisphere in cold trap basins", "The oceans evaporate entirely on the nightside due to lack of gravity", "Thermal convection cells remain strictly confined within polar vortices"],
    "Quel régime climatique s'établit sur une planète pourvue d'une atmosphère substantielle en rotation synchrone autour d'une naine rouge ?",
    ["Des vents de circulation globale transportent la chaleur du point subsolaire diurne vers la face nocturne froide", "L'atmosphère gèle instantanément et intégralement sur l'hémisphère nocturne perpétuel en calotte de glace permanente", "Les océans s'évaporent entièrement sur la face nocturne privée de lumière", "Les cellules de convection thermique restent strictement confinées aux pôles"]],

  ["What geochemical feedback cycle stabilizes Earth's climate over geological timescales by regulating atmospheric carbon dioxide?",
    ["The carbonate-silicate cycle (weathering of silicate rocks and subsequent marine carbonate precipitation)", "The iron oxidation-reduction mantle plume cycle regulating core-mantle heat exchange over billions of years", "The atmospheric nitrogen-fixation ozone cycle", "The deep ocean hydrothermal methane hydrate cycle"],
    "Quel cycle géochimique stabilise le climat de la Terre sur les millions d'années en régulant la teneur atmosphérique en CO2 ?",
    ["Le cycle carbonate-silicate (altération des silicates continentaux et précipitation de carbonates marins)", "Le cycle d'oxydation-réduction du fer des panaches mantelliques régulant les échanges thermiques noyau-manteau", "Le cycle de fixation photochimique de l'azote stratosphérique", "Le cycle hydrothermal profond de libération des hydrates de méthane"]],

  ["What volatile boundary in a protoplanetary disc marks the distance beyond which water vapor condenses into solid ice grains?",
    ["The snow line (or frost line / ice line)", "The habitable zone outer boundary", "The coronal Alfvén surface radius", "The sublimation zone of refractory silicates"],
    "Quelle frontière thermique d'un disque protoplanétaire marque la distance à partir de laquelle la vapeur d'eau se condense en grains de glace solide ?",
    ["La ligne des glaces (snow line ou frost line)", "La limite extérieure de la zone habitable circumstellaire", "Le rayon de la surface d'Alfvén coronale", "La zone de sublimation des grains réfractaires silicatés"]],

  ["What orbital parameter, when pumped by gravitational resonances, causes intense internal tidal dissipation heating in exoplanets like Io and TRAPPIST-1c?",
    ["Orbital eccentricity (e > 0, driving continuous cyclical tidal flexing)", "Orbital inclination relative to the stellar equator inducing large variations in incident radiative flux", "True anomaly along the orbital trajectory", "Longitude of the ascending node precession"],
    "Quel paramètre orbital, lorsqu'il est excité par résonance, engendre un chauffage par friction de marée intense dans le manteau planétaire ?",
    ["L'excentricité orbitale (e > 0, provoquant une déformation cyclique continue sous l'effet de marée)", "L'inclinaison orbitale par rapport à l'équateur stellaire induisant d'importantes variations d'éclairement", "L'anomalie vraie le long de la trajectoire orbitale", "La longitude du nœud ascendant de l'orbite"]],

  // 61-70: Atmospheric Characterization & Spectroscopy
  ["What observational technique measures wavelength-dependent variations in transit depth as starlight filters through an exoplanet's atmospheric limb?",
    ["Transmission spectroscopy", "Secondary eclipse emission spectroscopy", "Phase-resolved thermal polarimetry", "Rotational Doppler shadow tomography"],
    "Quelle technique mesure la variation de la profondeur de transit selon la longueur d'onde lorsque la lumière stellaire traverse le limbe atmosphérique ?",
    ["La spectroscopie de transmission", "La spectroscopie d'émission lors de l'éclipse secondaire", "La polarimétrie thermique de courbe de phase", "La tomographie Doppler des ombres de rotation"]],

  ["What spectroscopic technique measures the direct thermal infrared and reflected emission of an exoplanet just before and after it passes behind its host star?",
    ["Secondary eclipse spectroscopy (or occultation spectroscopy)", "Primary transit transmission spectroscopy measuring limb absorption profiles across atomic wavelengths", "Gravitational astrometric spectroscopy", "Interstellar absorption spectroscopy"],
    "Quelle méthode mesure le spectre d'émission thermique propre et de réflexion d'une exoplanète juste avant et après son passage derrière son étoile ?",
    ["La spectroscopie d'éclipse secondaire (ou spectroscopie d'occultation)", "La spectroscopie de transmission lors du transit primaire mesurant l'absorption le long du limbe atmosphérique", "La spectroscopie astrométrique gravitationnelle", "La spectroscopie d'extinction du milieu interstellaire"]],

  ["What optical scattering process causes the apparent transit radius of exoplanets with clear hydrogen atmospheres to increase sharply toward blue and UV wavelengths?",
    ["Rayleigh scattering (cross-section proportional to lambda^-4)", "Mie scattering from large aerosol cloud droplets and crystalline condensates whose radii exceed optical wavelengths", "Compton scattering of relativistic stellar photons", "Raman inelastic vibrational scattering"],
    "Quel phénomène de diffusion optique fait paraître le rayon d'une planète plus grand aux courtes longueurs d'onde bleues et ultraviolettes ?",
    ["La diffusion de Rayleigh (dont la section efficace varie en 1/lambda^4)", "La diffusion de Mie par de grosses gouttelettes d'aérosols nuageux et condensats cristallins de taille supérieure aux longueurs d'onde", "La diffusion Compton des photons stellaires relativistes", "La diffusion inélastique vibrationnelle de Raman"]],

  ["What atmospheric parameter H = k_B * T / (mu * g) characterizes the vertical distance over which atmospheric pressure drops by a factor of e?",
    ["Atmospheric scale height", "The adiabatic dry lapse rate", "The Exobase boundary altitude", "The Rossby deformation radius"],
    "Quel paramètre atmosphérique H = k_B * T / (mu * g) quantifie l'épaisseur verticale sur laquelle la pression atmosphérique diminue d'un facteur e ?",
    ["La hauteur d'échelle atmosphérique", "Le gradient adiabatique sec de température", "L'altitude de l'exobase d'échappement", "Le rayon de déformation barocline de Rossby"]],

  ["What volatile greenhouse gas, detected decisively by JWST in the atmosphere of Hot Jupiter WASP-39b in 2022, showed prominent absorption at 4.3 microns?",
    ["Carbon dioxide (CO2)", "Methane (CH4) absorption features at 3.3 microns", "Ammonia (NH3)", "Phosphine (PH3)"],
    "Quel gaz à effet de serre majeur a été détecté avec une spectaculaire bande d'absorption à 4,3 microns par le télescope James Webb dans WASP-39b en 2022 ?",
    ["Le dioxyde de carbone (CO2)", "Le méthane (CH4) et ses bandes à 3,3 microns", "L'ammoniac (NH3)", "La phosphine (PH3)"]],

  ["What photochemical compound, produced by photolysis of sulfur dioxide (SO2), was unambiguously detected in an exoplanet atmosphere for the first time by JWST?",
    ["Sulfur dioxide (SO2, formed through photochemical reactions in WASP-39b)", "Sulfuric acid aerosols (H2SO4 cloud decks condensed in upper atmospheres)", "Dimethyl sulfide (DMS biogenic emissions)", "Hydrogen sulfide (H2S primordial mantle gas)"],
    "Quel composé photochimique issu de l'action du rayonnement stellaire a été détecté pour la toute première fois dans l'atmosphère de WASP-39b par le JWST ?",
    ["Le dioxyde de soufre (SO2, produit par photochimie active)", "Les aérosols d'acide sulfurique (nuages condensés de H2SO4)", "Le sulfure de diméthyle (émissions biogéniques marines)", "Le sulfure d'hydrogène (gaz primordial issu du manteau)"]],

  ["What prominent alkali metal resonant doublets produce broad absorption wings in optical transmission spectra of clear Hot Jupiter atmospheres?",
    ["Sodium (Na D lines at ~589 nm) and Potassium (K doublet at ~770 nm)", "Lithium (resonant lines at 670 nm) and Beryllium (UV doublet at 313 nm)", "Magnesium (518 nm) and Calcium (393 nm)", "Iron (527 nm) and Titanium (498 nm)"],
    "Quels doublets résonants de métaux alcalins produisent de larges raies d'absorption caractéristiques dans le spectre optique des Jupiter chauds ?",
    ["Le sodium (raies D de Na à ~589 nm) et le potassium (doublet de K à ~770 nm)", "Le lithium (doublet résonant à 670 nm) et le béryllium (raies spectrales UV à 313 nm)", "Le magnésium (518 nm) et le calcium (393 nm)", "Le fer neutre (527 nm) et le titane (498 nm)"]],

  ["What featureless transmission spectra are frequently observed in Sub-Neptunes and Super-Earths due to opaque high-altitude particulate suspensions?",
    ["Flat, muted transmission spectra caused by high-altitude haze or aerosol cloud decks", "Sharp emission spikes caused by thermal inversions in stratosphere layers with high temperatures", "Deep inverted continuum absorption bands caused by metallic clouds", "Continuous synchrotron emission continua obliterating spectral lines"],
    "Quelle forme aplatie sans raies marquées caractérise souvent le spectre de transmission des mini-Neptunes en raison de brumes de haute altitude ?",
    ["Des spectres plats et atténués dus à d'épaisses couches de brumes d'aérosols et de nuages opaques", "Des pics d'émission très étroits causés par des inversions thermiques stratosphériques à très haute température", "Des bandes d'absorption inversées d'oxydes métalliques condensés", "Des spectres continus de rayonnement synchrotron masquant les raies"]],

  ["What complex organic photochemical polymers, similar to those in Titan's atmosphere, are synthesized from methane and nitrogen under UV irradiation in exoplanet hazes?",
    ["Tholins (refractory carbon-nitrogen-hydrogen aerosol macromolecules)", "Polycyclic aromatic hydrocarbons (PAHs)", "Fullerenes and buckyballs (C60)", "Chlorofluorocarbons (CFCs)"],
    "Quels polymères organiques complexes azotés et carbonés se forment par photochimie sous irradiation ultraviolette dans les brumes exoplanétaires comme sur Titan ?",
    ["Les tholins (macromolécules d'aérosols réfractaires composées de C, H et N)", "Les hydrocarbures aromatiques polycycliques (HAP)", "Les fullerènes et sphères de carbone en cage (C60)", "Les chlorofluorocarbures synthétiques (CFC)"]],

  ["What observational map reconstructs longitudinal temperature distributions of an exoplanet as it rotates throughout its complete orbit?",
    ["A phase curve (measuring day-to-night temperature contrast and hotspot offsets)", "A stellar radial velocity velocity profile", "A coronagraphic polarimetric Stokes vector", "A transit timing oscillation Fourier diagram"],
    "Quelle courbe photométrique continue mesurée sur une orbite complète permet de cartographier la répartition thermique longitudinale d'une exoplanète ?",
    ["La courbe de phase thermique (mesurant le contraste jour-nuit et le décalage du point chaud)", "Le profil de vitesse radiale képlérien de l'étoile", "Le vecteur de Stokes issu de la polarimétrie coronographique", "Le diagramme de Fourier des oscillations du temps de transit"]],

  // 71-80: Biosignatures & Habitability Indicators
  ["What atmospheric biosignature concept proposes that the simultaneous presence of chemically incompatible gases indicates continuous biological replenishment?",
    ["Atmospheric chemical disequilibrium (such as the coexistence of O2 or O3 and CH4)", "Thermodynamic cryogenic equilibrium of inert noble gases", "Equilibrium photolytic steady-state of carbon dioxide", "Hydrodynamic equilibrium of primordial hydrogen-helium mixtures"],
    "Quel concept de biosignature postule que la coexistence de gaz chimiquement incompatibles en déséquilibre thermodynamique trahit une source biologique active ?",
    ["Le déséquilibre chimique atmosphérique (comme la présence conjointe de O2 ou O3 et de CH4)", "L'équilibre thermodynamique cryogénique des gaz rares inertes", "L'équilibre photochimique stationnaire du dioxyde de carbone", "L'équilibre hydrodynamique d'un mélange primordial hydrogène-hélium"]],

  ["What sharp spectral reflectance feature of terrestrial vegetation, occurring around 700 nanometers, serves as a potential surface biosignature?",
    ["The vegetation red edge (a sharp jump in reflectance in the near-infrared due to chlorophyll structure)", "The blue absorption valley of atmospheric nitrogen", "The Green peak of photosynthetic Rayleigh backscattering", "The infrared carbonate mineral reststrahlen band"],
    "Quel saut brutal de réflectance optique autour de 700 nanomètres causé par la chlorophylle des végétaux constitue une biosignature de surface ?",
    ["Le front rouge de la végétation (vegetation red edge, saut de réflectance dans le proche infrarouge)", "Le creux d'absorption bleu de l'azote moléculaire", "Le pic vert de rétrodiffusion de Rayleigh des feuillages", "La bande minérale de réflexion résiduelle des carbonates"]],

  ["What abiotic mechanism can produce abundant oxygen (O2) in an exoplanet atmosphere without biological photosynthesis, creating a false-positive biosignature?",
    ["Massive runaway water photolysis by stellar UV light followed by hydrodynamic hydrogen escape into space", "Thermal volcanic outgassing of molecular oxygen from ultra-reduced planetary mantles", "Cosmic ray spallation of nitrogen nuclei into molecular oxygen", "Direct radiolytic condensation of liquid carbon dioxide oceans"],
    "Quel mécanisme abiotique peut enrichir une atmosphère en dioxygène (O2) sans photosynthèse biologique, créant un faux-positif de biosignature ?",
    ["La photolyse intense de la vapeur d'eau par les UV stellaires suivie de l'échappement rapide de l'hydrogène", "Le dégazage volcanique d'oxygène moléculaire par des laves ultra-réduites", "La spallation nucléaire de l'azote par les rayons cosmiques galactiques", "La condensation radiolytique directe d'océans de dioxyde de carbone liquide"]],

  ["What photochemical molecule, derived from the photolysis of molecular oxygen by UV light, serves as a sensitive proxy for atmospheric O2 in transmission spectra?",
    ["Ozone (O3, exhibiting a deep Hartley ultraviolet and 9.6-micron infrared absorption band)", "Nitrous oxide (N2O)", "Hydroperoxyl radical (HO2)", "Singlet molecular oxygen (1Delta_g)"],
    "Quelle molécule photochimique issue de l'oxygène présente une absorption infrarouge très marquée à 9,6 microns et sert de traceur sensible de O2 ?",
    ["L'ozone (O3, doté d'une bande d'absorption profonde à 9,6 microns)", "Le protoxyde d'azote (N2O)", "Le radical hydroperoxyle (HO2)", "L'oxygène singulet métastable (1Delta_g)"]],

  ["What volatile organosulfur gas, produced primarily by marine phytoplankton on Earth, is investigated as a potential exoplanet biosignature gas?",
    ["Dimethyl sulfide (DMS, (CH3)2S)", "Carbonyl sulfide (COS)", "Sulfur hexafluoride (SF6)", "Carbon disulfide (CS2)"],
    "Quel gaz organosulfuré volatil produit quasi exclusivement par le phytoplancton marin sur Terre est activement recherché comme biosignature exoplanétaire ?",
    ["Le sulfure de diméthyle (DMS, (CH3)2S)", "L'oxysulfure de carbone (COS)", "L'hexafluorure de soufre (SF6)", "Le disulfure de carbone (CS2)"]],

  ["What gas, famously reported in the clouds of Venus in 2020 by Jane Greaves and collaborators, triggered intense debate regarding potential aerial microbial biosignatures?",
    ["Phosphine (PH3)", "Methane (CH4)", "Ammonia (NH3)", "Ethane (C2H6)"],
    "Quel gaz toxique détecté en trace controversée dans les nuages de Vénus en 2020 a suscité d'intenses débats sur une possible biosignature aérienne ?",
    ["La phosphine (PH3)", "Le méthane (CH4)", "L'ammoniac (NH3)", "L'éthane (C2H6)"]],

  ["What term defines human-made or alien technological atmospheric pollutants, such as chlorofluorocarbons (CFCs) or nitrogen dioxide (NO2), that indicate advanced civilizations?",
    ["Technosignatures (atmospheric technosignatures)", "Metabolic biosignatures", "Geomarker minerals", "Prebiotic chemical precursors"],
    "Comment nomme-t-on les composés chimiques artificiels (comme les chlorofluorocarbures CFC) dont la détection dans une atmosphère trahirait une civilisation industrielle ?",
    ["Les technosignatures atmosphériques", "Les biosignatures métaboliques", "Les géomarqueurs minéraux d'altération", "Les précurseurs chimiques prébiotiques"]],

  ["What observational index, developed by Dirk Schulze-Makuch and colleagues, rates an exoplanet's physical similarity to Earth on a scale from 0 to 1?",
    ["The Earth Similarity Index (ESI)", "The Habitability Potential Score (HPS)", "The Drake Equation Factor (DEF)", "The Planetary Albedo Index (PAI)"],
    "Quel indice empirique normalisé entre 0 et 1 évalue la ressemblance physique d'une exoplanète avec la Terre (rayon, masse, température) ?",
    ["L'indice de similarité avec la Terre (Earth Similarity Index ou ESI)", "Le score de potentiel d'habitabilité (HPS)", "Le facteur d'équation de Drake (DEF)", "L'indice d'albédo planétaire de Bond (PAI)"]],

  ["Why is the simultaneous detection of methane (CH4) alongside carbon dioxide (CO2) in a terrestrial exoplanet's atmosphere considered a compelling biosignature?",
    ["Methane is rapidly destroyed by atmospheric photochemistry and requires continuous massive replenishment unlikely to come solely from abiotic volcanism", "Methane spontaneously polymerizes into living prebiotic amino acids under ambient sunlight", "Carbon dioxide catalyzes the conversion of methane into liquid biological glucose", "Methane is strictly produced by methanogenic archaea and has zero known abiotic chemical pathways"],
    "Pourquoi la détection simultanée de méthane (CH4) et de CO2 sans CO abondant dans une atmosphère tellurique est-elle une biosignature robuste ?",
    ["Le méthane est rapidement détruit par photochimie et exige une source continue massive difficilement explicable par le seul volcanisme abiotique", "Le méthane polymérise spontanément en acides aminés sous l'effet du rayonnement solaire", "Le dioxyde de carbone catalyse la transformation du méthane en sucres biologiques", "Le méthane ne peut chimiquement provenir d'aucune réaction minérale abiotique"]],

  ["What term describes the hypothetical scenario where high-altitude reflection from extraterrestrial mirror solar panels or industrial megastructures produces distinct polarization?",
    ["Optical technosignature reflection", "Planetary specular ocean glint", "Atmospheric rainbow scattering", "Aerosol forward halo diffraction"],
    "Quelle signature optique résulterait de la réflexion spéculaire artificielle de la lumière stellaire sur des mégastructures en orbite ou au sol ?",
    ["Une technosignature de réflexion optique", "Le reflet spéculaire naturel d'un océan (ocean glint)", "La réfraction en arc-en-ciel atmosphérique", "La diffraction de halo par les aérosols"]],

  // 81-90: Landmark Exoplanetary Systems
  ["What remarkable red dwarf system, located 40 light-years away in Aquarius, hosts seven Earth-sized temperate rocky planets, three of which reside in the habitable zone?",
    ["The TRAPPIST-1 system (planets b through h)", "The Proxima Centauri system", "The Gliese 581 planetary family", "The Kepler-90 eight-planet system"],
    "Quel système exceptionnel situé à 40 années-lumière compte sept planètes rocheuses de taille terrestre dont trois sont en zone habitable ?",
    ["Le système TRAPPIST-1 (planètes b à h)", "Le système de Proxima du Centaure", "La famille planétaire de Gliese 581", "Le système à huit planètes de Kepler-90"]],

  ["What is the nearest known exoplanet to Earth, orbiting in the habitable zone of our closest stellar neighbor approximately 4.24 light-years away?",
    ["Proxima Centauri b", "Alpha Centauri Bb", "Barnard's Star b", "Luhman 16 b"],
    "Quelle est l'exoplanète la plus proche de notre système solaire, située dans la zone habitable de l'étoile la plus voisine à 4,24 années-lumière ?",
    ["Proxima Centauri b", "Alpha Centauri Bb", "L'exoplanète de l'étoile de Barnard b", "La compagne de la naine brune Luhman 16 b"]],

  ["What exoplanet, discovered in 1995 orbiting 51 Pegasi, was the prototypical Hot Jupiter that overturned classical solar system formation theories?",
    ["The planet 51 Pegasi b (informally named Dimidium)", "The planet HD 209458 b (Osiris)", "The planet WASP-12 b", "The planet Gliese 1214 b"],
    "Quelle planète découverte en 1995 autour de 51 Pegasi a constitué le premier prototype de Jupiter chaud bousculant les modèles de formation planétaire ?",
    ["La planète 51 Pegasi b (baptisée Dimidium)", "La planète HD 209458 b (Osiris)", "La planète WASP-12 b", "La planète Gliese 1214 b"]],

  ["What historic 1992 discovery by Aleksander Wolszczan and Dale Frail provided the first confirmed detection of exoplanets anywhere in the universe?",
    ["Pulsar planets orbiting the millisecond pulsar PSR B1257+12 (Draugr, Poltergeist, and Phobetor)", "Hot Jupiters orbiting Sun-like stars in the constellation Pegasus", "Brown dwarfs detected via optical astrometry in the Hyades cluster", "Directly imaged gas giants orbiting young stars in the Pleiades"],
    "Quelle découverte historique réalisée en 1992 par Wolszczan et Frail a fourni la toute première preuve irréfutable d'exoplanètes dans l'Univers ?",
    ["Des planètes en orbite autour du pulsar milliseconde PSR B1257+12 (Draugr, Poltergeist et Phobetor)", "Des Jupiter chauds orbitant autour d'étoiles solaires dans Pégase", "Des naines brunes détectées par astrométrie optique dans les Hyades", "Des géantes gazeuses imagées directement dans l'amas des Pléiades"]],

  ["What exoplanet, nicknamed Osiris (HD 209458 b), was the first transiting exoplanet ever discovered and the first shown to undergo atmospheric hydrodynamic escape?",
    ["The planet HD 209458 b", "The planet 51 Pegasi b", "The planet WASP-17 b", "The planet Kepler-10 b"],
    "Quelle exoplanète baptisée Osiris (HD 209458 b) fut la première planète à transit découverte et la première à révéler une atmosphère en évaporation ?",
    ["La planète HD 209458 b", "La planète 51 Pegasi b", "La planète WASP-17 b", "La planète Kepler-10 b"]],

  ["What tidally distorted, carbon-rich Hot Jupiter is being rapidly consumed by its host star via Roche-lobe overflow in under a billion years?",
    ["WASP-12b", "CoRoT-7b", "Kepler-452b", "HAT-P-7b"],
    "Quel Jupiter chaud étiré en forme d'œuf par les forces de marée est en train d'être cannibalisé par son étoile hôte par débordement de son lobe de Roche ?",
    ["La planète WASP-12b", "La planète CoRoT-7b", "La planète Kepler-452b", "La planète HAT-P-7b"]],

  ["What sub-Neptune exoplanet orbiting in the habitable zone of an M dwarf sparked widespread scientific discussion in 2023 when JWST detected methane and carbon dioxide?",
    ["K2-18b", "LHS 1140 b", "Gliese 667 Cc", "Kepler-186 f"],
    "Quelle sous-Neptune tempérée a suscité un immense intérêt en 2023 lorsque le JWST y a détecté du méthane et du CO2 dans son atmosphère ?",
    ["La planète K2-18b", "La planète LHS 1140 b", "La planète Gliese 667 Cc", "La planète Kepler-186 f"]],

  ["What first confirmed Earth-sized exoplanet orbiting in the habitable zone of another star was discovered by the Kepler mission in 2014?",
    ["Kepler-186f (orbiting an M-dwarf star)", "Kepler-452b (orbiting a G-type star)", "Kepler-22b (a larger volatile-rich sub-Neptune)", "Kepler-10b (a scorched lava world)"],
    "Quelle fut la première exoplanète de taille terrestre confirmée dans la zone habitable de son étoile découverte par Kepler en 2014 ?",
    ["La planète Kepler-186f (orbitant autour d'une naine rouge)", "La planète Kepler-452b (orbitant autour d'une étoile de type solaire)", "La planète Kepler-22b (une sous-Neptune riche en volatils)", "La planète Kepler-10b (un monde de lave ultra-chaud)"]],

  ["What ultra-hot Jupiter, where daytime temperatures exceed 4,300 Kelvin, features rain of vaporized metallic iron condensing on its nightside?",
    ["KELT-9b (or WASP-76b)", "HD 189733 b", "Gliese 436 b", "HAT-P-11 b"],
    "Quel Jupiter ultra-chaud où la température diurne dépasse 2 500 à 4 000 K voit le fer gazeux se vaporiser de jour et se condenser en pluies métalliques de nuit ?",
    ["La planète WASP-76b (ou KELT-9b)", "La planète HD 189733 b", "La planète Gliese 436 b", "La planète HAT-P-11 b"]],

  ["What fascinating resonance chain synchronizes the orbital periods of the outer planets in the TRAPPIST-1 system in a near-perfect resonant cascade?",
    ["A Laplace-like resonant chain (ratios approximately 8:5, 5:3, 3:2, 3:2, 4:3, and 3:2)", "A 2:1 Kirkwood resonance cascade", "A Kozai-Lidov secular resonance chain", "A 1:1 Trojan resonance arrangement"],
    "Quelle chaîne de résonances de moyen mouvement synchronise les orbites des planètes de TRAPPIST-1 en un ballet orbital quasi-parfait ?",
    ["Une chaîne de résonances multiples de Laplace (ratios d'environ 8:5, 5:3, 3:2, 3:2, 4:3 et 3:2)", "Une résonance en cascade binaire 2:1 de Kirkwood", "Une résonance séculaire de Kozai-Lidov", "Une configuration co-orbitale troyenne 1:1"]],

  // 91-100: Planetary Evolution, Magnetospheres & Geodynamics
  ["What hydrodynamic mechanism drives atmospheric escape when solar extreme UV photons heat the upper atmosphere until it expands past the sonic point?",
    ["Hydrodynamic escape (planetary wind or thermal blow-off)", "Jeans escape (slow Maxwellian thermal tail evaporation)", "Charge exchange sputtering by stellar wind protons", "Polar photochemical ion outflow"],
    "Quel mécanisme hydrodynamique majeur survient lorsque l'atmosphère supérieure est chauffée par les UV stellaires au point d'échapper en vent planétaire sonique ?",
    ["L'échappement hydrodynamique (vent planétaire ou blow-off thermique)", "L'échappement thermique de Jeans (évaporation lente de la queue maxwellienne)", "La pulvérisation par échange de charge avec le vent stellaire", "Le vent polaire d'échappement photochimique d'ions"]],

  ["What planetary geodynamic shield, generated by a liquid metallic core dynamo, deflects destructive stellar wind plasma and preserves surface atmospheres?",
    ["A global planetary magnetic field (magnetosphere)", "A dense tropospheric cloud deck", "A high surface gravity potential well", "A thick lithospheric tectonic plate crust"],
    "Quel bouclier géodynamique engendré par l'effet dynamo d'un noyau métallique liquide dévie le vent stellaire et protège l'atmosphère ?",
    ["Un champ magnétique planétaire global (magnétosphère)", "Une épaisse couverture nuageuse troposphérique", "Un puits de potentiel gravitationnel de surface élevé", "Une croûte lithosphérique rigide sans subduction"]],

  ["What classical thermal escape formula calculates the fraction of atmospheric gas molecules whose thermal velocities exceed planetary escape velocity?",
    ["Jeans escape (governed by the Maxwell-Boltzmann molecular velocity tail)", "The Rayleigh-Taylor hydrodynamic instability", "The Bernoulli supersonic nozzle flow expansion", "The Kelvin-Helmholtz shear wind entrainment"],
    "Quel mécanisme d'échappement thermique classique décrit l'évaporation des molécules dont la vitesse thermique dépasse la vitesse de libération ?",
    ["L'échappement de Jeans (régulé par la queue de distribution de Maxwell-Boltzmann)", "L'instabilité hydrodynamique de Rayleigh-Taylor", "La détente supersonique en tuyère de Bernoulli", "L'entraînement par cisaillement de Kelvin-Helmholtz"]],

  ["What geodynamic process recycles carbon between planetary crust, mantle, and atmosphere, preventing runaway climatic freezing or overheating?",
    ["Plate tectonics (subduction and volcanic outgassing)", "Impact cratering shock metamorphism", "Stagnant-lid convective crustal thickening", "Isostatic rebound following glacial melting"],
    "Quel processus géodynamique global recycle le carbone entre la lithosphère, le manteau et l'atmosphère, stabilisant le climat à long terme ?",
    ["La tectonique des plaques (par subduction et dégazage volcanique associé)", "Le métamorphisme de choc par cratérisation météoritique", "L'épaississement crustal par convection en régime de couvercle stagnant (stagnant lid)", "Le réajustement isostatique post-glaciaire"]],

  ["What tectonic regime, common on Mercury, Mars, and possibly Venus, features a single unbroken planetary crust that suppresses volatile recycling?",
    ["The stagnant-lid regime", "The episodic plate overturn regime", "The mobile-lid plate tectonic regime", "The ductile shear plume regime"],
    "Quel régime géodynamique caractérisé par une croûte rigide d'un seul tenant sans subduction limite le recyclage du carbone sur Mars et Vénus ?",
    ["Le régime de couvercle stagnant (stagnant-lid)", "Le régime de subduction épisodique globale", "Le régime mobile de tectonique des plaques", "Le régime ductile de panaches mantelliques"]],

  ["What critical radius defines the boundary within which planetary material is torn apart by tidal gravitational forces from its host star?",
    ["The Roche limit", "The Schwarzschild radius", "The Hill sphere radius", "The Bondi accretion radius"],
    "Quelle limite de distance gravitationnelle critique définit la zone où un corps planétaire est disloqué par les forces de marée de son étoile ?",
    ["La limite de Roche", "Le rayon de Schwarzschild", "Le rayon de la sphère de Hill", "Le rayon d'accrétion de Bondi"]],

  ["What gravitational boundary defines the spatial sphere of influence where a planet's gravity dominates over the tidal gravity of its host star?",
    ["The Hill sphere (or Roche sphere)", "The event horizon", "The magnetopause boundary", "The bow shock envelope"],
    "Quel volume sphérique délimite la région d'influence gravitationnelle où la gravité d'une planète l'emporte sur celle de son étoile pour retenir des lunes ?",
    ["La sphère de Hill (ou sphère de Roche)", "L'horizon des événements relativiste", "La frontière de la magnétopause", "L'enveloppe de l'onde de choc amont (bow shock)"]],

  ["What heating mechanism, generated by orbital eccentricity oscillations in compact multi-planet systems, drives intense subsurface volcanism?",
    ["Tidal dissipation heating (viscous dissipation of cyclical gravitational tides)", "Radiogenic radioactive decay of short-lived aluminum-26", "Core accretion remnant heat of planetary formation", "Ohmic electromagnetic induction heating from stellar magnetic fields"],
    "Quel mécanisme d'échauffement interne alimenté par l'excentricité orbitale provoque un volcanisme dantesque sur des corps comme Io ou TRAPPIST-1b ?",
    ["Le chauffage par dissipation de marée (dissipation visqueuse des forces de marée)", "La décroissance radioactive d'isotopes éteints comme l'aluminium 26", "La chaleur résiduelle primordiale d'accrétion planétaire", "Le chauffage par induction ohmique dans le champ magnétique stellaire"]],

  ["What volatile gas, abundant in Earth's atmosphere, would rapidly react with silicate rocks and disappear within geological timescales without living organisms?",
    ["Carbon dioxide and oxygen (maintained in dynamic disequilibrium by biology)", "Molecular nitrogen (chemically inert at low temperature)", "Argon-40 (accumulating monotonically from potassium decay)", "Helium-4 (drifting continuously into the interplanetary exosphere)"],
    "Quel gaz réactif disparaîtrait rapidement de l'atmosphère terrestre par altération des silicates ou oxydation sans renouvellement permanent par le vivant ?",
    ["L'oxygène moléculaire et le dioxyde de carbone (maintenus en déséquilibre dynamique)", "L'azote moléculaire (chimiquement très stable et inerte à froid)", "L'argon 40 (produit en continu par désintégration radioactive du potassium)", "L'hélium 4 (s'échappant continuellement dans l'exosphère)"]],

  ["What observational challenge complicates the detection of true exoplanet magnetic fields via radio emission auroral bursts?",
    ["Low-frequency auroral radio emissions (cyclotron maser emission < 10 MHz) are absorbed and blocked by Earth's ionosphere", "Magnetic fields emit exclusively in gamma rays that are absorbed by the solar corona", "Planetary magnetic fields produce zero detectable electromagnetic radiation at any frequency", "All exoplanetary magnetospheres are destroyed within a few days of planetary formation"],
    "Quel obstacle observationnel bloque la détection depuis le sol des émissions radio aurorales kilométriques émises par les magnétosphères exoplanétaires ?",
    ["Les émissions radio cyclotroniques à très basse fréquence (< 10 MHz) sont réfléchies et absorbées par l'ionosphère terrestre", "Les champs magnétiques n'émettent que des rayons gamma absorbés par la couronne stellaire", "Les magnétosphères planétaires ne génèrent strictement aucune onde électromagnétique", "Les magnétosphères des exoplanètes sont toutes détruites quelques jours après leur genèse"]],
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
  name: 'Exoplanets & Habitable Zones',
  nameFr: 'Exoplanètes et Zones Habitables',
  slug: SLUG,
  category: 'science',
  tags: ['astronomy', 'exoplanets'],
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

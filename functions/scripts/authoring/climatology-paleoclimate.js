const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'climatology-and-paleoclimate-science';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Atmospheric Structure & Earth's Energy Budget
  ["In which lowest atmospheric layer does virtually all weather occur and temperature decreases with altitude at an average lapse rate of 6.5 °C per kilometer?",
    ["The troposphere (extending from the surface up to the tropopause boundary)", "The stratosphere containing the peak ozone concentration layer", "The mesosphere", "The thermosphere"],
    "Dans quelle couche atmosphérique inférieure se déroulent la quasi-totalité des phénomènes météorologiques avec un gradient thermique moyen de 6,5 °C/km ?",
    ["La troposphère (s'étendant de la surface jusqu'à la limite de la tropopause)", "La stratosphère abritant la couche de concentration maximale d'ozone", "La mésosphère", "La thermosphère"]],

  ["What causes temperature to increase with altitude within the stratosphere, creating a strong thermal inversion that suppresses vertical convection?",
    ["Absorption of solar ultraviolet radiation by ozone molecules", "Convective sensible heat transfer from volcanic ash clouds", "Latent heat release from condensation of polar ice crystals", "Frictional dissipation of high-speed descending jet streams"],
    "Qu'est-ce qui provoque l'élévation de la température avec l'altitude dans la stratosphère, créant une inversion thermique qui bloque la convection ?",
    ["L'absorption du rayonnement solaire ultraviolet par les molécules d'ozone", "Le transfert convectif de chaleur sensible issue des cendres volcaniques", "La libération de chaleur latente lors de la cristallisation de glace", "La dissipation par frottement des courants-jets descendants"]],

  ["What is the approximate value of the solar constant, representing total solar irradiance incident at the top of Earth's atmosphere at 1 AU?",
    ["Approximately 1361 watts per square meter (W/m^2)", "Approximately 342 watts per square meter (representing global mean insolation spread across the sphere)", "Approximately 240 watts per square meter", "Approximately 980 watts per square meter"],
    "Quelle est la valeur approximative de la constante solaire mesurée au sommet de l'atmosphère terrestre à une distance de 1 UA ?",
    ["Environ 1361 watts par mètre carré (W/m^2)", "Environ 342 watts par mètre carré (moyenne globale répartie sur la surface de la sphère)", "Environ 240 watts par mètre carré", "Environ 980 watts par mètre carré"]],

  ["What is Earth's average planetary albedo, representing the fraction of incident solar radiation reflected directly back into space?",
    ["Approximately 0.30 (or 30%)", "Approximately 0.15 representing the low reflectivity of open ocean surfaces", "Approximately 0.50", "Approximately 0.05"],
    "Quel est l'albédo planétaire moyen de la Terre, représentant la fraction de rayonnement solaire incident réfléchie vers l'espace ?",
    ["Environ 0,30 (soit 30 %)", "Environ 0,15 correspondant à la faible réflectance des surfaces océaniques", "Environ 0,50", "Environ 0,05"]],

  ["What physical law dictates that the total radiant energy emitted by a blackbody is proportional to the fourth power of its absolute temperature (E = sigma * T^4)?",
    ["The Stefan-Boltzmann law", "Wien's displacement law relating peak emission wavelength inversely to absolute temperature", "Planck's radiation law", "Kirchhoff's law of thermal radiation"],
    "Quelle loi physique stipule que l'énergie totale émise par un corps noir est proportionnelle à la puissance 4 de sa température absolue (E = sigma * T^4) ?",
    ["La loi de Stefan-Boltzmann", "La loi du déplacement de Wien reliant la longueur d'onde maximale à la température", "La loi du rayonnement de Planck", "La loi de Kirchhoff du rayonnement thermique"]],

  ["What would be Earth's effective radiating equilibrium temperature without the natural atmospheric greenhouse effect?",
    ["Approximately 255 Kelvin (-18 °C)", "Approximately 273 Kelvin (0 °C, the freezing point of water under standard atmospheric pressure)", "Approximately 233 Kelvin (-40 °C)", "Approximately 288 Kelvin (+15 °C)"],
    "Quelle serait la température radiative d'équilibre de la Terre en l'absence de l'effet de serre atmosphérique naturel ?",
    ["Environ 255 kelvins (-18 °C)", "Environ 273 kelvins (0 °C, point de congélation de l'eau à pression standard)", "Environ 233 kelvins (-40 °C)", "Environ 288 kelvins (+15 °C)"]],

  ["What spectral region between 8 and 14 micrometers allows thermal infrared radiation from Earth's surface to escape directly into space without significant greenhouse absorption?",
    ["The atmospheric infrared window", "The ultraviolet ozone absorption continuum", "The visible optical transmission band", "The water vapor rotational absorption band"],
    "Quelle bande spectrale située entre 8 et 14 micromètres permet au rayonnement infrarouge thermique de s'échapper directement vers l'espace ?",
    ["La fenêtre atmosphérique infrarouge", "Le continuum d'absorption ultraviolet de l'ozone stratosphérique", "La bande de transmission optique visible", "La bande d'absorption rotationnelle de l'eau"]],

  ["What climatological metric quantifies the net imbalance in Earth's energy budget at the top of the atmosphere or tropopause, expressed in W/m^2?",
    ["Radiative forcing", "Climate sensitivity parameter measuring temperature response per unit forcing", "Planetary heat capacity", "Enthalpy flux divergence"],
    "Quel paramètre climatologique quantifie le déséquilibre net du bilan énergétique de la Terre au sommet de l'atmosphère, exprimé en W/m^2 ?",
    ["Le forçage radiatif", "Le paramètre de sensibilité climatique mesurant la hausse thermique par unité de forçage", "La capacité thermique planétaire", "La divergence du flux d'enthalpie"]],

  ["What term defines the expected equilibrium global mean surface warming resulting from a sustained doubling of pre-industrial atmospheric CO2 concentrations?",
    ["Equilibrium Climate Sensitivity (ECS)", "Transient Climate Response (TCR) measured at the exact moment of CO2 doubling during a gradual 1% per year increase", "Earth System Sensitivity (ESS)", "Radiative Feedback Factor"],
    "Quel terme définit le réchauffement moyen global d'équilibre résultant d'un doublement stabilisé de la concentration préindustrielle de CO2 ?",
    ["La sensibilité climatique d'équilibre (ECS)", "La réponse climatique transitoire (TCR) mesurée à l'instant précis du doublement lors d'une hausse graduelle", "La sensibilité du système Terre (ESS)", "Le facteur de rétroaction radiative"]],

  ["Which fast climate feedback is the single largest positive feedback amplifying greenhouse gas-driven surface warming?",
    ["The water vapor feedback (governed by the Clausius-Clapeyron relation)", "The ice-albedo feedback where melting cryospheric ice lowers regional planetary reflectivity", "The cloud optical depth feedback", "The Planck blackbody radiative cooling feedback"],
    "Quelle rétroaction climatique rapide constitue la rétroaction positive la plus puissante amplifiant le réchauffement de surface ?",
    ["La rétroaction de la vapeur d'eau (régie par la relation de Clausius-Clapeyron)", "La rétroaction de l'albédo des glaces où la fonte réduit la réflectance régionale", "La rétroaction de l'épaisseur optique des nuages", "La rétroaction radiative du corps noir de Planck"]],

  // 11-20: General Atmospheric Circulation & Planetary Winds
  ["What thermally direct atmospheric circulation cells transport heat poleward between the equatorial trough and the subtropics around 30° latitude?",
    ["Hadley cells", "Ferrel cells operating as thermally indirect mid-latitude circulation systems", "Polar cells", "Walker circulation cells"],
    "Quelles cellules de circulation atmosphérique transportent la chaleur de l'équateur vers les subtropiques jusqu'à environ 30° de latitude ?",
    ["Les cellules de Hadley", "Les cellules de Ferrel fonctionnant comme des systèmes indirects aux moyennes latitudes", "Les cellules polaires", "Les cellules de la circulation de Walker"]],

  ["What meteorological zone near the equator is characterized by low surface pressure, intense convective thunderstorms, and converging trade winds?",
    ["The Intertropical Convergence Zone (ITCZ)", "The Subtropical Ridge of semi-permanent high-pressure anticyclones", "The Polar Front", "The Subtropical Jet Stream"],
    "Quelle zone météorologique équatoriale se caractérise par de basses pressions, de violents orages convectifs et la convergence des alizés ?",
    ["La zone de convergence intertropicale (ZCIT)", "La ceinture anticyclonique subtropicale des hautes pressions semi-permanentes", "Le front polaire", "Le courant-jet subtropical"]],

  ["What climatic features are created around 30° North and South latitude by the descending dry air branches of the Hadley circulation?",
    ["Subtropical deserts (such as the Sahara, Arabian, and Kalahari deserts)", "Tropical wet rainforests maintained by continuous convective cloud clusters", "Boreal taiga coniferous forests", "Tundra ecosystems underlain by permafrost"],
    "Quels milieux climatiques majeurs sont engendrés vers 30° de latitude nord et sud par la subsidence d'air sec des cellules de Hadley ?",
    ["Les grands déserts subtropicaux (comme le Sahara, le désert d'Arabie et le Kalahari)", "Les forêts ombrophiles tropicales entretenues par une convection permanente", "Les forêts boréales de conifères (taïga)", "Les écosystèmes de toundra sur pergélisol"]],

  ["What persistent surface winds blow from the subtropical highs toward the equatorial trough, deflected westward by the Coriolis effect?",
    ["The trade winds (northeast trades in the Northern Hemisphere, southeast in the Southern Hemisphere)", "The mid-latitude westerlies driving temperate frontal depressions", "The polar easterlies", "The katabatic winds draining polar ice sheets"],
    "Quels vents de surface réguliers soufflent des hautes pressions subtropicales vers l'équateur, déviés vers l'ouest par Coriolis ?",
    ["Les alizés (alizés de nord-est dans l'hémisphère nord, de sud-est dans le sud)", "Les vents d'ouest des moyennes latitudes guidant les dépressions tempérées", "Les vents polaires d'est", "Les vents catabatiques dévalant les calottes polaires"]],

  ["In what direction does the Coriolis force deflect moving air parcels and ocean currents in the Northern and Southern Hemispheres, respectively?",
    ["To the right in the Northern Hemisphere and to the left in the Southern Hemisphere", "To the left in the Northern Hemisphere and to the right in the Southern Hemisphere", "Directly toward the equator in both hemispheres", "Directly toward the poles in both hemispheres"],
    "Dans quelle direction la force de Coriolis dévie-t-elle les masses d'air et les courants marins dans les deux hémisphères ?",
    ["Vers la droite dans l'hémisphère nord et vers la gauche dans l'hémisphère sud", "Vers la gauche dans l'hémisphère nord et vers la droite dans l'hémisphère sud", "Directement vers l'équateur dans les deux hémisphères", "Directement vers les pôles dans les deux hémisphères"]],

  ["What atmospheric condition occurs when the horizontal pressure gradient force is exactly balanced by the Coriolis force?",
    ["Geostrophic wind balance", "Cyclostrophic balance where centrifugal acceleration balances the radial pressure gradient", "Hydrostatic balance", "Thermal wind shear balance"],
    "Quel équilibre dynamique est atteint lorsque la force de gradient de pression horizontal équilibre exactement la force de Coriolis ?",
    ["Le vent géostrophique", "L'équilibre cyclostrophique où l'accélération centrifuge équilibre le gradient", "L'équilibre hydrostatique vertical", "L'équilibre du vent thermique"]],

  ["What fast-flowing, narrow meandering air currents flow from west to east near the tropopause, driven by sharp horizontal temperature gradients?",
    ["Jet streams (polar front and subtropical jet streams)", "Trade wind inversions capped by maritime stratocumulus clouds", "Easterly gravity waves", "Monsoonal sea breezes"],
    "Quels courants aériens étroits et rapides circulent d'ouest en est près de la tropopause, guidés par de forts gradients thermiques ?",
    ["Les courants-jets (jet streams polaire et subtropical)", "Les inversions d'alizés coiffées par des stratocumulus maritimes", "Les ondes de gravité d'est", "Les brises thermiques de mousson"]],

  ["What large-scale planetary waves meander through the mid-latitude troposphere, fundamentally shaping regional weather patterns and blocking events?",
    ["Rossby waves (planetary waves)", "Kelvin waves propagating eastward strictly along the equatorial waveguide", "Poincaré inertia-gravity waves", "Acoustic-gravity waves"],
    "Quelles ondulations planétaires à grande échelle méandrent dans la troposphère aux moyennes latitudes, pilotant la météo et les blocages ?",
    ["Les ondes de Rossby (ondes planétaires)", "Les ondes de Kelvin se propageant vers l'est dans le guide d'ondes équatorial", "Les ondes d'inertie-gravité de Poincaré", "Les ondes acoustiques-gravifiques"]],

  ["What seasonal wind reversal over southern Asia and the Indian Ocean is driven by differential thermal heating between the Eurasian landmass and the Indian Ocean?",
    ["The South Asian monsoon", "The North Atlantic Oscillation altering pressure gradients between Iceland and the Azores", "The Harmattan wind blowing dry dust from the Sahara", "The El Niño-Southern Oscillation"],
    "Quel régime de vents saisonniers inversés sur l'Asie du Sud découle du contraste thermique entre la masse continentale eurasienne et l'océan Indien ?",
    ["La mousson sud-asiatique", "L'oscillation nord-atlantique modifiant le gradient de pression Açores-Islande", "L'harmattan soufflant la poussière sèche depuis le Sahara", "L'oscillation australe El Niño"]],

  ["What term defines a semi-permanent high-pressure atmospheric system that remains stationary for weeks, deflecting storm tracks and causing heatwaves or droughts?",
    ["An atmospheric blocking high (omega block)", "A tropical cyclone fueled by high sea surface temperatures above 26.5 °C", "A thermal low-pressure heat trough", "A polar vortex breakdown"],
    "Quel terme désigne un puissant anticyclone d'altitude stationnaire bloquant le flux zonal d'ouest pendant des semaines et causant canicules ou sécheresses ?",
    ["Un blocage atmosphérique (anticyclone de blocage en oméga)", "Un cyclone tropical alimenté par des températures d'eau supérieures à 26,5 °C", "Une dépression thermique estivale de surface", "Une rupture du vortex polaire"]],

  // 21-30: Ocean Circulation & Climate Dynamics
  ["Why does the global ocean absorb and store more than 90% of excess heat accumulated in the Earth system from anthropogenic greenhouse forcing?",
    ["Water possesses a high specific heat capacity and ocean circulation mixes heat through massive volume", "Seawater reflects incoming solar radiation more efficiently than continental bedrock", "Dissolved sodium chloride absorbs thermal infrared photons directly in the photic zone", "Marine phytoplankton converts heat into chemical potential energy via endothermic photosynthesis"],
    "Pourquoi l'océan mondial absorbe-t-il plus de 90 % de l'excédent de chaleur accumulé par le forçage des gaz à effet de serre ?",
    ["L'eau possède une capacité thermique massique très élevée et l'océan brasse un immense volume", "L'eau de mer réfléchit le rayonnement solaire plus efficacement que la roche continentale", "Le sel dissous absorbe directement les photons infrarouges dans la zone photique", "Le phytoplancton transforme la chaleur en énergie chimique par photosynthèse endothermique"]],

  ["What physical mechanism describes net ocean surface water transport oriented 90 degrees to the right (Northern Hemisphere) of the prevailing surface wind direction?",
    ["Ekman transport (resulting from frictional wind stress integrated across the spiral)", "Geostrophic contour following along lines of constant sea-surface height", "Stokes drift of surface gravity waves", "Langmuir circulation cells"],
    "Quel mécanisme physique décrit le transport d'eau net orienté à 90 degrés vers la droite (hémisphère nord) de la direction du vent ?",
    ["Le transport d'Ekman (résultant de la friction du vent intégrée sur la spirale)", "Le courant géostrophique suivant les lignes de hauteur de surface constante", "La dérive de Stokes induite par les vagues de surface", "Les cellules de circulation de Langmuir"]],

  ["What coastal oceanographic process occurs when alongshore winds drive Ekman transport offshore, drawing cold, nutrient-rich deep waters to the sunlit surface?",
    ["Coastal upwelling (supporting highly productive marine fisheries such as the Humboldt current system)", "Downwelling pushing warm buoyant surface waters into the deep abyss", "Thermal stratification of the upper epipelagic layer", "Halocline shoaling"],
    "Quel phénomène océanique survient quand les vents côtiers chassent l'eau vers le large, faisant remonter des eaux profondes froides et fertiles ?",
    ["L'upwelling côtier (remontée d'eau soutenant les grandes pêcheries comme le courant de Humboldt)", "Le downwelling enfonçant les eaux chaudes de surface vers les profondeurs", "La stratification thermique de la couche épipélagique", "L'amincissement de l'halocline"]],

  ["What global density-driven ocean circulation conveyor belt is powered by differences in water temperature and salinity?",
    ["Thermohaline circulation (meridional overturning circulation)", "Wind-driven barotropic subpolar gyre circulation", "Tidal resonance circulation", "Zonal equatorial undercurrents"],
    "Quelle circulation océanique mondiale à grande échelle est mue par les écarts de densité thermique et haline de l'eau de mer ?",
    ["La circulation thermohaline (circulation méridienne de retournement)", "La circulation barotrope des gyres subpolaires sous l'effet du vent", "La circulation de résonance marégraphique", "Les sous-courants équatoriaux zonaux"]],

  ["Where does major deep-water formation occur in the North Atlantic to initiate the deep branch of the Atlantic Meridional Overturning Circulation (AMOC)?",
    ["The Greenland, Norwegian, and Labrador Seas (forming North Atlantic Deep Water, NADW)", "The Sargasso Sea within the subtropical North Atlantic gyre", "The Mediterranean Sea via the Strait of Gibraltar overflow", "The Bay of Biscay along the Western European continental shelf"],
    "Où se produit la plongée majeure d'eaux denses dans l'Atlantique Nord pour former la branche profonde de l'AMOC ?",
    ["Les mers du Groenland, de Norvège et du Labrador (formant l'eau profonde nord-atlantique, NADW)", "La mer des Sargasses au cœur du gyre subtropical nord-atlantique", "La mer Méditerranée par le déversoir du détroit de Gibraltar", "Le golfe de Gascogne le long du plateau continental européen"]],

  ["What is the densest and coldest water mass in the global ocean, formed by intense brine rejection during sea-ice freezing around Antarctica?",
    ["Antarctic Bottom Water (AABW, formed mainly in the Weddell and Ross Seas)", "Antarctic Intermediate Water (AAIW) subducting along the polar frontal zone", "Circumpolar Deep Water (CDW)", "Subantarctic Mode Water (SAMW)"],
    "Quelle est la masse d'eau la plus dense et la plus froide de l'océan mondial, formée par rejet de saumure lors du gel de la banquise antarctique ?",
    ["L'eau de fond antarctique (AABW, formée surtout dans les mers de Weddell et de Ross)", "L'eau intermédiaire antarctique (AAIW) plongeant au niveau du front polaire", "L'eau profonde circumpolaire (CDW)", "L'eau modale subantarctique (SAMW)"]],

  ["What component of modern global sea level rise is caused solely by the thermal expansion of warming ocean water without adding any mass?",
    ["Thermosteric sea level rise", "Halosteric sea level rise caused by freshwater dilution from continental ice runoff", "Eustatic sea level rise from melting glaciers and ice sheets", "Isostatic sea level adjustment from post-glacial crustal rebound"],
    "Quelle composante de l'élévation globale du niveau marin est due uniquement à la dilatation thermique de l'eau sans apport de masse ?",
    ["La hausse thermostérique du niveau de la mer", "La hausse halostérique induite par la dilution saline due aux apports continentaux", "La hausse eustatique provenant de la fonte des glaciers et calottes", "L'ajustement isostatique lié au rebond post-glaciaire"]],

  ["What atmospheric index tracks the sea-level pressure difference between the Azores High and the Icelandic Low, dictating winter storm tracks across Europe?",
    ["The North Atlantic Oscillation (NAO)", "The Arctic Oscillation (AO) measuring the circumpolar geopotential height pattern", "The Atlantic Multidecadal Variability (AMV)", "The Pacific-North American teleconnection (PNA)"],
    "Quel indice atmosphérique suit l'écart de pression entre l'anticyclone des Açores et la dépression d'Islande, guidant les tempêtes en Europe ?",
    ["L'oscillation nord-atlantique (NAO)", "L'oscillation arctique (AO) mesurant les anomalies de géopotentiel circumpolaire", "La variabilité multidécennale atlantique (AMV)", "La configuration Pacifique-Amérique du Nord (PNA)"]],

  ["What powerful western boundary current transports warm tropical waters northward along the eastern coast of the United States toward the subpolar gyre?",
    ["The Gulf Stream", "The California Current flowing equatorward along the western coast of North America", "The Canary Current", "The Labrador Current carrying cold subarctic waters south"],
    "Quel puissant courant de bord ouest transporte des eaux chaudes tropicales le long de la côte est des États-Unis vers le gyre subpolaire ?",
    ["Le Gulf Stream", "Le courant de Californie descendant vers le sud le long de la côte ouest américaine", "Le courant des Canaries", "Le courant du Labrador transportant des eaux froides subarctiques"]],

  ["What is the only continuous circumpolar ocean current that flows eastward completely unobstructed by continental landmasses?",
    ["The Antarctic Circumpolar Current (ACC, or West Wind Drift)", "The Equatorial Countercurrent flowing eastward between the trade wind currents", "The Agulhas Current retroflection", "The Oyashio Current"],
    "Quel est le seul courant océanique continu faisant le tour du globe d'ouest en est sans aucune entrave continentale ?",
    ["Le courant circumpolaire antarctique (ACC ou dérive d'ouest)", "Le contre-courant équatorial s'écoulant vers l'est entre les courants d'alizés", "Le courant des Aiguilles et sa rétroflexion", "Le courant d'Oyashio"]],

  // 31-40: El Niño-Southern Oscillation (ENSO)
  ["What coupled ocean-atmosphere climate phenomenon centered in the tropical Pacific is Earth's dominant driver of year-to-year climate variability?",
    ["The El Niño-Southern Oscillation (ENSO)", "The Indian Ocean Dipole (IOD) operating across the equatorial Indian Ocean basin", "The Pacific Decadal Oscillation (PDO)", "The Atlantic Meridional Overturning Circulation"],
    "Quel phénomène climatique couplé océan-atmosphère centré sur le Pacifique tropical pilote la variabilité interannuelle du climat mondial ?",
    ["L'oscillation australe El Niño (ENSO)", "Le dipôle de l'océan Indien (IOD) opérant dans le bassin équatorial indien", "L'oscillation décennale du Pacifique (PDO)", "La circulation méridienne de retournement atlantique"]],

  ["What atmospheric circulation cell in the tropical Pacific features rising moist air over the western warm pool and sinking dry air over the eastern cold tongue?",
    ["The Walker circulation", "The Hadley cell governing meridional overturning between the equator and subtropics", "The Ferrel cell", "The monsoon trough circulation"],
    "Quelle cellule atmosphérique zonale du Pacifique tropical présente une ascendance d'air humide à l'ouest et une subsidence d'air sec à l'est ?",
    ["La circulation de Walker", "La cellule de Hadley régissant le transfert méridien entre l'équateur et les tropiques", "La cellule de Ferrel", "La dépression de mousson"],
    ],

  ["What major oceanic change occurs in the eastern equatorial Pacific during a classic El Niño warm phase?",
    ["The thermocline deepens, upwelling collapses, and sea surface temperatures warm substantially above normal", "Upwelling intensifies dramatically, drawing frigid waters to the coast of Peru and Ecuador", "The South Equatorial Current accelerates westward to unprecedented velocities", "Salinity rises sharply as regional evaporation exceeds precipitation"],
    "Quel changement océanique majeur caractérise l'est du Pacifique équatorial lors d'un épisode chaud El Niño classique ?",
    ["La thermocline s'enfonce, l'upwelling s'effondre et les températures de surface augmentent fortement", "L'upwelling s'intensifie fortement, amenant des eaux glacées au Pérou et en Équateur", "Le courant sud-équatorial s'accélère vers l'ouest à des vitesses records", "La salinité augmente fortement par évaporation accrue"],
    ],

  ["What atmospheric phenomenon marks the onset of an El Niño event when equatorial trade winds collapse or reverse into westerly wind bursts?",
    ["Westerly Wind Bursts (WWBs) triggering downwelling oceanic Kelvin waves", "Persistent easterly surges strengthening the cold tongue", "Intensification of the South Pacific subtropical anticyclone", "Sudden stratospheric warming events over Antarctica"],
    "Quel phénomène atmosphérique déclenche l'épisode El Niño lorsque les alizés s'affaiblissent ou s'inversent en bouffées d'ouest ?",
    ["Les bouffées de vent d'ouest (Westerly Wind Bursts) générant des ondes de Kelvin océaniques", "Des rafales d'est persistantes renforçant la langue d'eau froide", "L'intensification de l'anticyclone subtropical du Pacifique Sud", "Des réchauffements stratosphériques soudains au-dessus de l'Antarctique"],
    ],

  ["What index measures the standardized atmospheric sea-level pressure difference between Tahiti and Darwin, Australia, to monitor ENSO phases?",
    ["The Southern Oscillation Index (SOI)", "The Oceanic Niño Index (ONI) measuring sea surface temperature anomalies in the Niño 3.4 region", "The Multivariate ENSO Index (MEI)", "The Madden-Julian Oscillation index"],
    "Quel indice mesure l'écart normalisé de pression atmosphérique au niveau de la mer entre Tahiti et Darwin pour suivre les phases de l'ENSO ?",
    ["L'indice d'oscillation australe (SOI)", "L'indice océanique Niño (ONI) mesurant les anomalies de température dans la zone Niño 3.4", "L'indice ENSO multivarié (MEI)", "L'indice de l'oscillation de Madden-Julian"],
    ],

  ["What oceanic region in the central-eastern equatorial Pacific (5°N–5°S, 120°W–170°W) serves as the primary benchmark for official ENSO declarations?",
    ["The Niño 3.4 region", "The Niño 1+2 region situated immediately adjacent to the coastal waters of Peru and Ecuador", "The Niño 4 region encompassing the western Pacific warm pool boundary", "The Niño 3 region"],
    "Quelle région du Pacifique équatorial central (5°N–5°S, 120°W–170°W) sert d'étalon officiel pour classifier les épisodes El Niño et La Niña ?",
    ["La région Niño 3.4", "La région Niño 1+2 située immédiatement au large des côtes du Pérou et de l'Équateur", "La région Niño 4 couvrant la bordure occidentale du réservoir chaud", "La région Niño 3"],
    ],

  ["What ENSO phase features anomalously cold sea surface temperatures in the central and eastern equatorial Pacific and intensified trade winds?",
    ["La Niña (the cold phase)", "El Niño (the warm phase characterized by anomalous convective precipitation over the central Pacific)", "Neutral-positive phase", "The Indian Ocean Dipole positive mode"],
    "Quelle phase d'ENSO se caractérise par des eaux anormalement froides dans le Pacifique central et oriental et des alizés renforcés ?",
    ["La Niña (la phase froide)", "El Niño (la phase chaude marquée par des précipitations convectives au centre du Pacifique)", "La phase neutre-positive", "Le mode positif du dipôle de l'océan Indien"],
    ],

  ["What global climatic impacts are typically associated with a strong El Niño event?",
    ["Severe drought in Australia and Indonesia alongside heavy flooding on the desert coast of Peru and Ecuador", "Extreme monsoon flooding across northern Australia and widespread drought in California", "Abnormal cooling of the North American Pacific coast", "A dramatic surge in Atlantic basin tropical hurricane frequency"],
    "Quels impacts climatiques mondiaux sont typiquement associés à un puissant épisode El Niño ?",
    ["Sécheresses sévères en Australie et Indonésie et pluies diluviennes sur la côte aride du Pérou", "Des inondations de mousson record en Australie et une sécheresse sévère en Californie", "Un refroidissement anormal de la côte pacifique nord-américaine", "Une augmentation spectaculaire du nombre d'ouragans tropicaux dans l'Atlantique"],
    ],

  ["What eastward-propagating equatorial oceanic waves depress the thermocline and transport warm water toward South America during El Niño initiation?",
    ["Downwelling oceanic Kelvin waves", "Baroclinic planetary Rossby waves slowly propagating westward along off-equatorial latitudes", "Coastal trapped shelf waves", "Inertial internal gravity waves"],
    "Quelles ondes océaniques équatoriales se propageant vers l'est abaissent la thermocline et acheminent l'eau chaude vers l'Amérique du Sud ?",
    ["Les ondes de Kelvin océaniques d'enfoncement", "Les ondes planétaires de Rossby baroclines migrant lentement vers l'ouest hors équateur", "Les ondes piégées de plateau continental", "Les ondes d'inertie-gravité internes"],
    ],

  ["What coupled ocean-atmosphere dipole mode in the equatorial Indian Ocean interacts with ENSO to alter rainfall in East Africa and Australia?",
    ["The Indian Ocean Dipole (IOD)", "The Atlantic Meridional Mode (AMM)", "The Pacific Decadal Oscillation (PDO)", "The Madden-Julian Oscillation (MJO)"],
    "Quel mode dipolaire océan-atmosphère dans l'océan Indien équatorial interagit avec ENSO pour modifier les pluies en Afrique de l'Est et en Australie ?",
    ["Le dipôle de l'océan Indien (IOD)", "Le mode méridien de l'Atlantique (AMM)", "L'oscillation décennale du Pacifique (PDO)", "L'oscillation de Madden-Julian (MJO)"],
    ],

  // 41-50: Climate Classification & Modern Biomes
  ["What widely used empirical climate classification system categorizes world climates into five major vegetation-based groups (A, B, C, D, E)?",
    ["The Köppen-Geiger climate classification system", "The Thornthwaite system based on potential evapotranspiration and moisture balance", "The Holdridge life zones classification scheme", "The Strahler dynamic air-mass climate classification"],
    "Quel système de classification empirique mondial répartit les climats en cinq grands groupes fondés sur la végétation (A, B, C, D, E) ?",
    ["Le système de classification climatique de Köppen-Geiger", "Le système de Thornthwaite fondé sur l'évapotranspiration potentielle et l'humidité", "La classification des zones de vie de Holdridge", "La classification climatique dynamique des masses d'air de Strahler"],
    ],

  ["In the Köppen-Geiger classification, what defining climatic criterion characterizes Group A (Tropical climates)?",
    ["Every month of the year has an average temperature of 18 °C or higher", "Precipitation exceeds potential evapotranspiration during all twelve calendar months", "The warmest month exceeds 22 °C while the coldest month falls between 0 and 18 °C", "Annual snowfall accumulation exceeds 100 millimeters of water equivalent"],
    "Dans la classification de Köppen-Geiger, quel critère thermique fondamental caractérise le groupe A (climats tropicaux) ?",
    ["Tous les mois de l'année affichent une température moyenne supérieure ou égale à 18 °C", "Les précipitations dépassent l'évapotranspiration potentielle chaque mois de l'année", "Le mois le plus chaud dépasse 22 °C tandis que le plus froid se situe entre 0 et 18 °C", "Les précipitations neigeuses annuelles dépassent 100 mm d'équivalent en eau"],
    ],

  ["What Köppen letter code designates the classic Mediterranean climate, characterized by dry, hot summers and mild, wet winters?",
    ["Csa (or Csb)", "Cfa (humid subtropical climate with hot, humid summers and year-round rainfall)", "Cfb (temperate oceanic climate with mild summers and no distinct dry season)", "BWh (hot arid desert climate)"],
    "Quel code de Köppen désigne le climat méditerranéen classique, caractérisé par des étés chauds et secs et des hivers doux et humides ?",
    ["Csa (ou Csb)", "Cfa (climat subtropical humide à étés très chauds et précipitations régulières)", "Cfb (climat océanique tempéré à étés doux sans saison sèche marquée)", "BWh (climat désertique aride chaud)"],
    ],

  ["What geographic phenomenon causes profound arid or semi-arid zones on the leeward side of major mountain ranges (such as the Great Basin or Patagonian desert)?",
    ["The rain shadow effect (orographic ascent cooling and drying air, followed by adiabatic warming on descent)", "Subtropical anticyclonic subsidence suppressing maritime advection across mountain crests", "Coastal upwelling cooling maritime air below dew point", "Continentality isolating inland air masses from monsoon troughs"],
    "Quel phénomène géographique crée des zones arides sur le versant sous le vent des chaînes de montagnes (Grand Bassin, Patagonie) ?",
    ["L'effet d'ombre pluviométrique (refroidissement orographique au vent puis réchauffement adiabatique sous le vent)", "La subsidence anticyclonique subtropicale bloquant l'advection maritime", "L'upwelling côtier abaissant la température sous le point de rosée", "La continentalité isolant les dépressions continentales des flux de mousson"],
    ],

  ["What term describes ground, soil, or rock that remains at or below 0 °C for at least two consecutive years in polar and alpine environments?",
    ["Permafrost (continuous or discontinuous)", "The active layer (the uppermost soil horizon that thaws during summer and refreezes in winter)", "Cryoturbation", "A pingo (an ice-cored mound formed in permafrost terrain)"],
    "Quel terme désigne un sol, sédiment ou roche qui demeure à une température inférieure ou égale à 0 °C pendant au moins deux années consécutives ?",
    ["Le pergélisol (ou permafrost, continu ou discontinu)", "La couche active (l'horizon superficiel qui dégèle l'été et regèle en hiver)", "La géliturbation", "Un pingo (monticule à cœur de glace formé en milieu périglaciaire)"],
    ],

  ["What phenomenon causes urban areas to experience significantly higher ambient temperatures than surrounding rural hinterlands?",
    ["The urban heat island (UHI) effect (due to high thermal mass, low albedo, reduced evapotranspiration, and waste heat)", "Local greenhouse trapping of traffic carbon dioxide in urban street canyons", "Atmospheric blocking holding subtropical high-pressure ridges over metropolitan centers", "Orographic subsidence created by towering skyscraper clusters"],
    "Quel phénomène confère aux agglomérations urbaines des températures nettement plus élevées que les zones rurales périphériques ?",
    ["L'îlot de chaleur urbain (ICU, dû aux matériaux sombres, au manque d'évapotranspiration et à la chaleur anthropique)", "Le piégeage du CO2 issu des gaz d'échappement dans les canyons urbains", "Le blocage anticyclonique d'altitude au-dessus des métropoles", "La subsidence orographique générée par les profils d'immeubles de grande hauteur"],
    ],

  ["In what Russian town in northeastern Siberia has the most extreme recorded annual temperature range on Earth been documented (-67.8 °C in winter to +37.3 °C in summer)?",
    ["Verkhoyansk (alongside nearby Oymyakon in the Sakha Republic)", "Norilsk in northern Krasnoyarsk Krai along the Yenisey River", "Murmansk on the Kola Peninsula", "Yakutsk on the Lena River"],
    "Dans quelle localité du nord-est de la Sibérie a-t-on enregistré l'amplitude thermique annuelle la plus extrême (-67,8 °C en hiver à +37,3 °C en été) ?",
    ["Verkhoïansk (ainsi qu'Oïmiakon en république de Sakha)", "Norilsk dans le kraï de Krasnoïarsk le long du fleuve Ienisseï", "Mourmansk sur la péninsule de Kola bordant la mer de Barents", "Iakoutsk sur les rives de la Léna"],
    ],

  ["What high-latitude forest biome, also called taiga, constitutes the largest contiguous terrestrial terrestrial carbon reservoir on Earth?",
    ["The boreal forest (dominated by cold-tolerant conifers such as spruces, pines, firs, and larches)", "The temperate deciduous forest dominated by broadleaf oaks, beeches, and maples", "The tropical peatland swamp forest", "The alpine scrub belt"],
    "Quel biome forestier des hautes latitudes, également appelé taïga, constitue le plus grand réservoir terrestre de carbone vivant ?",
    ["La forêt boréale (dominée par des conifères comme les épicéas, pins, sapins et mélèzes)", "La forêt tempérée caducifoliée dominée par les chênes, hêtres et érables", "La forêt marécageuse de tourbière tropicale", "La ceinture arbustive alpine"],
    ],

  ["What climatic condition distinguishes a cold desert (Köppen BWk, such as the Gobi desert) from a hot subtropical desert (BWh)?",
    ["The mean annual temperature is below 18 °C, featuring freezing winters with sub-zero temperatures", "Annual rainfall exceeds 500 millimeters during short summer convective storms", "Relative humidity remains permanently saturated above 90% in winter months", "Fog provides the exclusive source of all moisture input throughout the year"],
    "Quelle caractéristique thermique distingue un désert froid (Köppen BWk, comme le désert de Gobi) d'un désert chaud (BWh) ?",
    ["La température moyenne annuelle est inférieure à 18 °C avec des hivers glacials", "Les précipitations dépassent 500 mm lors d'orages convectifs estivaux", "L'humidité relative reste saturée au-dessus de 90 % tout l'hiver", "Les brouillards côtiers constituent l'unique apport d'eau annuel"],
    ],

  ["What term defines the climatic gradient between a maritime oceanic coast and an inland continental interior, characterized by expanding seasonal temperature extremes?",
    ["Continentality", "Oceanicity index measuring cloud cover frequency in coastal maritime environments", "Zonality", "Atmospheric baroclinicity"],
    "Quel terme désigne le gradient d'éloignement maritime caractérisé par une augmentation prononcée de l'amplitude thermique annuelle ?",
    ["La continentalité", "L'indice d'océanité mesurant la nébulosité côtière en milieu maritime", "La zonalité", "La baroclinie atmosphérique"],
    ],

  // 51-65: Paleoclimate Proxies & Dating Methods
  ["What term defines natural biological, chemical, or geological archives (such as ice cores, tree rings, and corals) used to reconstruct past climate?",
    ["Paleoclimate proxies", "Direct instrumental observations using calibrated mercurial barometers and thermometers", "Synthetic climate emulators", "Biogeochemical reanalyses"],
    "Quel terme désigne les archives naturelles géologiques ou biologiques (glaces, cernes, coraux) permettant de reconstituer les climats passés ?",
    ["Les proxys paléoclimatiques (ou indicateurs indirects)", "Les mesures instrumentales directes issues de baromètres et thermomètres calibrés", "Les émulateurs climatiques synthétiques", "Les réanalyses biogéochimiques"],
    ],

  ["What ratio of stable water isotopes (delta-18O and delta-D) measured in polar ice cores serves as a primary paleothermometer for past air temperature?",
    ["The ratio of heavy oxygen-18 to light oxygen-16 (and deuterium to hydrogen-1)", "The ratio of carbon-13 to carbon-12 preserved in trapped methane gas hydrates", "The ratio of nitrogen-15 to nitrogen-14 fractionation in firn air columns", "The ratio of sulfur-34 to sulfur-32 in volcanic sulfate layers"],
    "Quel rapport d'isotopes stables mesuré dans les carottes polaires sert de thermomètre isotopique pour estimer les températures passées ?",
    ["Le rapport de l'oxygène 18 lourd à l'oxygène 16 léger (et du deutérium à l'hydrogène 1)", "Le rapport du carbone 13 au carbone 12 conservé dans les hydrates de méthane", "Le rapport de fractionnement de l'azote 15 à l'azote 14 dans la neige tassée", "Le rapport du soufre 34 au soufre 32 dans les horizons volcaniques"],
    ],

  ["What physical distillation process preferentially leaves lighter water molecules (H2^16O) in atmospheric vapor as air cools poleward, depleting precipitation of oxygen-18?",
    ["Rayleigh fractionation (Rayleigh distillation)", "Equilibrium isotopic sublimation across sub-zero ice sheet snowfields", "Kinetic boundary-layer boundary diffusion during maritime evaporation", "Centrifugal aerosol mass fractionation"],
    "Quel processus de distillation fractionnée appauvrit progressivement la vapeur en oxygène 18 au fur et à mesure que l'air se refroidit vers les pôles ?",
    ["La distillation de Rayleigh (fractionnement isotopique de Rayleigh)", "La sublimation isotopique d'équilibre sur les névés froids de calotte", "La diffusion moléculaire cinétique de surface lors de l'évaporation marine", "Le fractionnement de masse aérosolaire centrifuge"],
    ],

  ["What unique archive preserved within polar ice cores provides the only direct physical samples of Earth's ancient atmosphere over the past 800,000 years?",
    ["Trapped atmospheric gas bubbles in hermetically sealed deep ice", "Liquid brine veins migrating downward through crystalline ice lattice defects", "Volcanic tephra shards intercalated within annual summer melt layers", "Pollen grains windblown from subpolar tundra vegetation belts"],
    "Quelle archive unique scellée dans les carottes de glace polaires fournit des échantillons physiques directs de l'atmosphère des 800 000 dernières années ?",
    ["Les bulles d'air atmosphérique piégées lors de la fermeture de la glace profonde", "Les veines de saumure liquide migrant dans les défauts du réseau cristallin", "Les éclats de cendres volcaniques intercalés dans les strates estivales", "Les grains de pollen transportés par le vent depuis les ceintures de toundra"],
    ],

  ["What microfossil shells preserved in deep-sea sediment cores provide the classic composite record of global ice volume and deep-sea temperature (the LR04 benthic stack)?",
    ["Benthic foraminifera (calcareous single-celled protists living on the ocean floor)", "Planktonic radiolaria secreting delicate siliceous glassy skeletons", "Diatom frustules accumulating in high-latitude biogenic opaline oozes", "Coccolithophore calcite plates forming pelagic marine chalks"],
    "Quelles coquilles microfossiles des sédiments marins profonds fournissent l'enregistrement de référence du volume glaciaire global (pile LR04) ?",
    ["Les foraminifères benthiques (protistes calcaires vivant sur le fond des océans)", "Les radiolaires planctoniques sécrétant des tests siliceux ajourés", "Les frustules de diatomées s'accumulant dans les boues d'opale biogène", "Les plaquettes de coccolithes composant les craies pélagiques marines"],
    ],

  ["What geochemical ratio in marine biogenic calcite shells serves as an independent paleothermometer for ancient sea surface temperatures, unconfounded by ice volume?",
    ["The magnesium-to-calcium ratio (Mg/Ca)", "The strontium-to-calcium ratio (Sr/Ca) reflecting solely terrestrial riverine runoff pulses", "The barium-to-calcium ratio (Ba/Ca) tracking upwelling productivity", "The iron-to-calcium ratio (Fe/Ca) indicating eolian dust flux"],
    "Quel rapport géochimique dans la calcite biogène marine sert de thermomètre indépendant pour estimer la température de surface de l'océan ?",
    ["Le rapport magnésium/calcium (Mg/Ca)", "Le rapport strontium/calcium (Sr/Ca) mesurant les crues fluviales terrigènes", "Le rapport baryum/calcium (Ba/Ca) traçant la productivité biologique", "Le rapport fer/calcium (Fe/Ca) indiquant les retombées de poussières"],
    ],

  ["What scientific discipline uses the annual growth rings of long-lived trees to reconstruct past climate variations such as drought and temperature?",
    ["Dendroclimatology (a branch of dendrochronology)", "Palynology reconstructing vegetative cover from fossil pollen spectra", "Sclerochronology measuring growth increments in bivalves and corals", "Lichenometry dating exposed moraines from lichen diameter growth"],
    "Quelle discipline scientifique utilise les cernes annuels de croissance des arbres pour reconstituer les variations climatiques passées ?",
    ["La dendroclimatologie (branche spécialisée de la dendrochronologie)", "La palynologie reconstituant le couvert végétal à partir des pollens fossiles", "La sclérochronologie mesurant les accroissements de bivalves et coraux", "La lichénométrie datant les moraines selon le diamètre des lichens"],
    ],

  ["What cave calcite formations, including stalagmites and flowstones, provide high-resolution continental records of past rainfall and monsoon intensity?",
    ["Speleothems (precipitated from dripping groundwater in karst caves)", "Tufa mounds forming around carbonate-rich thermal springs", "Travertine terraces deposited by high-temperature geothermal waters", "Evaporitic gypsum crusts lining desiccated endorheic lake beds"],
    "Quelles formations calcaires de grottes, incluant stalagmites et planchers, fournissent des archives continentales très précises des moussons passées ?",
    ["Les spéléothèmes (précipités par l'eau d'infiltration dans les cavités karstiques)", "Les travertins de sources thermales s'accumulant en cascades", "Les tufs calcaires formés par l'activité des bryophytes aquatiques", "Les croûtes de gypse évaporitiques des bassins endoréiques asséchés"],
    ],

  ["What radiometric dating method based on the decay of uranium-234 to thorium-230 is widely used to date speleothems and fossil corals up to 500,000 years old?",
    ["Uranium-thorium dating (U-Th dating)", "Radiocarbon dating (14C) applicable only to organic materials younger than 50,000 years", "Potassium-argon dating (K-Ar) utilized for million-year volcanic feldspars", "Lead-210 dating used exclusively for recent century-scale lake sedimentation"],
    "Quelle méthode de datation radiométrique fondée sur la désintégration de l'uranium 234 en thorium 230 permet de dater spéléothèmes et coraux jusqu'à 500 000 ans ?",
    ["La datation uranium-thorium (U-Th)", "La datation au radiocarbone (14C) limitée aux matières organiques de moins de 50 000 ans", "La datation potassium-argon (K-Ar) réservée aux roches volcaniques anciennes", "La datation au plomb 210 employée pour les sédiments lacustres très récents"],
    ],

  ["What annual laminated sediment layers preserved in undisturbed lake beds and marine basins record seasonal cycles of runoff and organic productivity?",
    ["Varves", "Turbidites deposited by episodic submarine sediment gravity flows", "Loess deposits consisting of windblown periglacial silt blankets", "Dropstones dropped by melting icebergs into pelagic muds"],
    "Quelles couches sédimentaires laminées annuelles des fonds de lacs calmes enregistrent les cycles saisonniers de ruissellement et de biomasse ?",
    ["Les varves", "Les turbidites déposées par des courants sous-marins de turbidité", "Les lœss constitués de dépôts éoliens de limons périglaciaires", "Les dropstones lâchés par les icebergs en train de fondre"],
    ],

  ["What biomarker proxy, based on the degree of unsaturation in long-chain alkenones produced by haptophyte algae, serves as a marine paleothermometer?",
    ["The U^K'_37 index (alkenone paleothermometry)", "The TEX_86 paleothermometer derived from thaumarchaeotal glycerol ether lipids", "The leaf wax n-alkane stable hydrogen isotope ratio (delta-D)", "The phytolith biogenic silica assemblage index"],
    "Quel biomarqueur fondé sur le degré d'insaturation d'alcénones produites par des haptophytes sert de thermomètre de surface de la mer ?",
    ["L'indice U^K'_37 (paléothermométrie par les alcénones)", "Le thermomètre TEX_86 issu des lipides membranaires éthers des Thaumarchaeota", "Le rapport isotopique du deutérium dans les cires cuticulaires foliaires", "L'indice d'assemblage de silice biogène des phytolithes"],
    ],

  ["What radiometric dating method measures the beta decay of an unstable carbon isotope (half-life of 5,730 years) to date organic materials up to 50,000 years old?",
    ["Radiocarbon dating (carbon-14 / 14C dating)", "Thermoluminescence dating of quartz and feldspar grain burial events", "Optically stimulated luminescence (OSL) dating of windblown dune sands", "Fission track dating of volcanic zircon and apatite crystals"],
    "Quelle méthode radiométrique fondée sur la désintégration d'un isotope du carbone (demi-vie de 5 730 ans) permet de dater des restes organiques jusqu'à 50 000 ans ?",
    ["La datation par le carbone 14 (radiocarbone)", "La datation par thermoluminescence mesurant le piégeage d'électrons dans le quartz", "La luminescence stimulée optiquement (OSL) des sables éoliens enfouis", "La datation par traces de fission des cristaux d'apatite et de zircon"],
    ],

  ["What scientific method studies fossil pollen and spore assemblages preserved in bogs and lake sediments to reconstruct past vegetation and biome shifts?",
    ["Palynology", "Micropaleontology focusing strictly on calcareous foraminifera and ostracods", "Anthracology analyzing archaeological charcoal fragments from hearths", "Coprolite taphonomy examining fossilized mammalian fecal deposits"],
    "Quelle méthode scientifique analyse les grains de pollen et spores fossiles conservés dans les tourbières pour reconstituer la végétation passée ?",
    ["La palynologie", "La micropaléontologie étudiant les foraminifères et les ostracodes marins", "L'anthracologie analysant les fragments de charbon de bois fossile", "La taphonomie des coprolithes examinant les déjections fossilisées"],
    ],

  ["What cosmogenic nuclides produced by cosmic rays in quartz grains (such as beryllium-10 and aluminum-26) are measured to date the retreat of glacial ice?",
    ["Terrestrial cosmogenic surface exposure dating (^10Be and ^26Al)", "Uranium-lead zircon geochronology measuring primordial planetary magmatism", "Rubidium-strontium whole-rock isochron dating", "Samarium-neodymium isotope systematics"],
    "Quels isotopes cosmogéniques créés dans le quartz par les rayons cosmiques (béryllium 10 et aluminium 26) datent l'exposition des roches après la fonte d'un glacier ?",
    ["La datation par exposition aux nucléides cosmogéniques (^10Be et ^26Al)", "La géochronologie uranium-plomb sur zircons datant le magmatisme ancien", "La méthode isochrone rubidium-strontium sur roche totale", "La systématique isotopique samarium-néodyme des basaltes"],
    ],

  ["What deep Antarctic ice core drilled by a European consortium reached an unprecedented depth of 3,270 meters, recovering 800,000 years of continuous climate history?",
    ["The EPICA Dome C ice core", "The Vostok ice core which first documented glacial-interglacial cycles over 420,000 years", "The North Greenland Ice Core Project (NGRIP) reaching bedrock across the Eemian", "The Byrd Station core in West Antarctica"],
    "Quelle carotte glaciaire antarctique forée à 3 270 mètres par un consortium européen a livré 800 000 ans d'histoire climatique continue ?",
    ["La carotte EPICA Dome C", "La carotte de Vostok qui avait révélé les cycles glaciaires sur 420 000 ans", "Le projet groenlandais NGRIP atteignant le socle rocheux à travers l'Éémien", "Le forage de la station Byrd en Antarctique occidental"],
    ],

  // 66-75: Orbital Milankovitch Cycles & Glacial-Interglacial Cyclicity
  ["Which Serbian geophysicist and astronomer formulated the mathematical theory that periodic variations in Earth's orbit drive the Quaternary ice ages?",
    ["Milutin Milankovitch", "James Croll who first proposed orbital forcing combined with oceanic feedbacks in the 19th century", "Louis Agassiz who established the geological reality of a past Ice Age", "Wladimir Köppen who collaborated with Wegener on paleoclimate belts"],
    "Quel géophysicien et astronome serbe a calculé comment les variations orbitales terrestres pilotent les grands cycles glaciaires du Quaternaire ?",
    ["Milutin Milankovitch", "James Croll qui avait proposé dès le XIXe siècle le rôle de l'excentricité et de l'albédo", "Louis Agassiz qui a démontré l'existence géologique des âges glaciaires", "Wladimir Köppen qui a collaboré avec Wegener sur les zones climatiques anciennes"],
    ],

  ["What orbital cycle describes the periodic variation in the elliptical shape of Earth's orbit around the Sun, operating on ~100,000-year and 405,000-year periods?",
    ["Orbital eccentricity", "Axial obliquity (variation in the tilt angle of Earth's rotational axis)", "Axial precession (the gyroscopic wobble of Earth's rotation axis)", "Apsidal precession of the perihelion point"],
    "Quel paramètre orbital décrit la variation de la forme de l'ellipse de l'orbite terrestre selon des périodes d'environ 100 000 et 405 000 ans ?",
    ["L'excentricité orbitale", "L'obliquité axiale (variation de l'inclinaison de l'axe de rotation terrestre)", "La précession axiale (mouvement de toupie de l'axe de rotation de la Terre)", "La précession apsidale du périhélie"],
    ],

  ["What orbital parameter varies between approximately 22.1° and 24.5° on a dominant 41,000-year cycle, strongly modulating high-latitude seasonality?",
    ["Axial tilt (obliquity)", "Orbital eccentricity varying the total annual distance from the Sun", "Climatic precession modulating perihelion timing", "Orbital inclination relative to the invariable plane"],
    "Quel paramètre orbital oscille entre environ 22,1° et 24,5° selon un cycle de 41 000 ans, modulant fortement la saisonnalité aux hautes latitudes ?",
    ["L'obliquité (inclinaison de l'axe)", "L'excentricité faisant varier la distance Terre-Soleil au cours de l'année", "La précession climatique modulant la date du passage au périhélie", "L'inclinaison orbitale par rapport au plan invariable du système solaire"],
    ],

  ["What ~23,000-year orbital cycle describes the combined gyroscopic wobble of Earth's axis and orbital rotation, shifting the season at which perihelion occurs?",
    ["Climatic precession (precession of the equinoxes)", "Obliquity oscillation modulating high-latitude solar insolation gradients", "Eccentricity modulation of total solar irradiance", "Chandler wobble of the geographic poles"],
    "Quel cycle orbital d'environ 23 000 ans combine le vacillement de l'axe terrestre et de l'orbite, déplaçant la saison du passage au périhélie ?",
    ["La précession climatique (précession des équinoxes)", "L'oscillation d'obliquité modulant les gradients d'insolation méridienne", "La modulation d'excentricité de la constante solaire globale", "L'oscillation de Chandler déplaçant l'axe de rotation instantané"],
    ],

  ["According to Milankovitch theory, what seasonal insolation condition is the critical trigger for initiating continental ice sheet growth in the Northern Hemisphere?",
    ["Low summer insolation at 65° North (preventing winter snow from completely melting during the summer season)", "Extremely cold winter temperatures causing maximum accumulation of sea ice", "High summer insolation intensifying evaporation from the subtropical oceans", "High winter obliquity producing maximum seasonal temperature contrast"],
    "D'après la théorie de Milankovitch, quelle condition d'insolation est indispensable pour déclencher l'englacement continental de l'hémisphère nord ?",
    ["Une faible insolation estivale à 65° Nord (empêchant la neige hivernale de fondre totalement en été)", "Des hivers extrêmement froids provoquant une accumulation record de banquise", "Une forte insolation estivale dopant l'évaporation des océans subtropicaux", "Une forte obliquité hivernale accentuant le contraste thermique saisonnier"],
    ],

  ["What major transition occurred in Earth's climate system around 1.2 to 0.8 million years ago, shifting glacial cycles from 41,000-year to 100,000-year periodicity?",
    ["The Mid-Pleistocene Transition (MPT)", "The Mid-Pliocene Warm Period transition to permanent Northern Hemisphere glaciation", "The Eocene-Oligocene Transition establishing the East Antarctic ice sheet", "The Younger Dryas cold reversal event"],
    "Quel tournant climatique majeur survenu entre 1,2 et 0,8 million d'années a fait passer les cycles glaciaires d'une périodicité de 41 000 à 100 000 ans ?",
    ["La transition du Pléistocène moyen (TPM)", "La transition du Pliocène moyen vers l'englacement pérenne de l'Arctique", "La transition Éocène-Oligocène formant la calotte de l'Antarctique oriental", "L'épisode de refroidissement brutal du Dryas récent"],
    ],

  ["During the Last Glacial Maximum (LGM) approximately 21,000 years ago, how much lower was global mean sea level compared to present day?",
    ["Approximately 120 to 130 meters lower", "Approximately 50 to 60 meters lower due to moderate alpine glacier expansion", "Approximately 200 to 220 meters lower", "Approximately 20 to 30 meters lower"],
    "Lors du dernier maximum glaciaire (LGM) il y a environ 21 000 ans, de combien le niveau marin global était-il inférieur au niveau actuel ?",
    ["Environ 120 à 130 mètres plus bas", "Environ 50 à 60 mètres plus bas du fait de l'avancée modérée des glaciers alpins", "Environ 200 à 220 mètres plus bas", "Environ 20 à 30 mètres plus bas"],
    ],

  ["What massive ice sheet covered most of northern North America (including present-day Canada and the northern United States) during the Last Glacial Maximum?",
    ["The Laurentide Ice Sheet (alongside the Cordilleran Ice Sheet in the west)", "The Fennoscandian Ice Sheet covering northern Europe and northwestern Russia", "The Barents-Kara Ice Sheet", "The Patagonian Ice Sheet"],
    "Quelle immense calotte glaciaire recouvrait la majeure partie du nord de l'Amérique du Nord lors du dernier maximum glaciaire ?",
    ["La calotte laurentidienne (flanquée de la calotte de la Cordillère à l'ouest)", "La calotte fennoscandienne recouvrant l'Europe du Nord et la Scandinavie", "La calotte de Barents-Kara", "La calotte patagonienne"],
    ],

  ["In the standard marine isotope nomenclature, how are warm interglacials and cold glacial periods designated in Marine Isotope Stages (MIS)?",
    ["Odd numbers designate warm interglacials (e.g., MIS 1 Holocene, MIS 5e Eemian) and even numbers designate cold glacials (e.g., MIS 2 LGM)", "Even numbers designate warm interglacials and odd numbers designate cold glacials", "Letters A through Z designate successive glacial-interglacial cycles", "Roman numerals designate interglacials while Arabic numbers designate glacials"],
    "Dans la chronologie des stades isotopiques marins (MIS), comment distingue-t-on les périodes chaudes des périodes glaciaires froides ?",
    ["Les numéros impairs désignent les interglaciaires chauds (MIS 1 Holocène, MIS 5e Éémien) et les pairs les glaciaires froids (MIS 2 LGM)", "Les numéros pairs désignent les interglaciaires et les numéros impairs les glaciaires", "Des lettres de l'alphabet désignent chaque cycle climatique successif", "Des chiffres romains désignent les interglaciaires et des chiffres arabes les glaciaires"],
    ],

  ["What prior interglacial period occurring approximately 125,000 years ago (MIS 5e) featured global temperatures ~1–2 °C warmer and sea levels 6–9 meters higher than today?",
    ["The Eemian interglacial", "The Holsteinian interglacial corresponding to marine isotope stage 11", "The Cromerian complex", "The Yarmouthian interglacial"],
    "Quel interglaciaire antérieur survenu il y a 125 000 ans (MIS 5e) a connu des températures 1 à 2 °C plus chaudes et un niveau marin 6 à 9 m plus haut ?",
    ["L'interglaciaire éémien", "L'interglaciaire holsteinien correspondant au stade isotopique marin 11", "Le complexe interglaciaire cromérien", "L'interglaciaire yarmouthien"],
    ],

  // 76-85: Abrupt Climate Changes & Deep Paleoclimate
  ["What rapid millennial-scale climate oscillations, marked by abrupt warming of 8 to 15 °C within decades followed by gradual cooling, are recorded in Greenland ice cores?",
    ["Dansgaard-Oeschger (D-O) events", "Heinrich events characterized by massive iceberg discharges into the North Atlantic", "Bond cycles in the Holocene", "Milankovitch orbital cycles"],
    "Quelles oscillations rapides marquées par un réchauffement de 8 à 15 °C en quelques décennies suivi d'un lent refroidissement sont inscrites dans les glaces du Groenland ?",
    ["Les événements de Dansgaard-Oeschger (D-O)", "Les événements de Heinrich marqués par des débâcles massives d'icebergs dans l'Atlantique", "Les cycles de Bond observés au cours de l'Holocène", "Les cycles orbitaux de Milankovitch"],
    ],

  ["What episodic events in the North Atlantic are identified by layers of ice-rafted debris (IRD) dropped onto the ocean floor by massive armadas of calving icebergs?",
    ["Heinrich events", "Dansgaard-Oeschger interstadials", "Sapropel depositional events in the eastern Mediterranean", "Turbidite events triggered by shelf-edge seismic faulting"],
    "Quels événements de l'Atlantique Nord sont marqués par des couches d'éboulis glaciaires déposés sur les fonds marins par des armadas d'icebergs ?",
    ["Les événements de Heinrich", "Les interstades chauds de Dansgaard-Oeschger", "Les épisodes de dépôt de sapropèles en Méditerranée orientale", "Les avalanches sédimentaires sous-marines déclenchées par des séismes"],
    ],

  ["What abrupt cold reversal between 12,900 and 11,700 years ago interrupted deglacial warming, returning Europe and North America to near-glacial conditions?",
    ["The Younger Dryas cold event", "The Older Dryas cold oscillation occurring before the Bølling-Allerød warm interstadial", "The 8.2 ka cooling event", "The Little Ice Age"],
    "Quel refroidissement brutal survenu entre 12 900 et 11 700 ans avant le présent a interrompu la déglaciation, replongeant l'Europe dans le froid glaciaire ?",
    ["Le Dryas récent (Younger Dryas)", "Le Dryas ancien survenu avant l'interstade tempéré de Bølling-Allerød", "L'événement froid de 8 200 ans BP", "Le Petit Âge glaciaire"],
    ],

  ["What catastrophic hydrological event triggered the abrupt 8.2 ka cooling event across the North Atlantic region?",
    ["The sudden catastrophic drainage of proglacial Lakes Agassiz and Ojibway into Hudson Bay", "The collapse of the West Antarctic ice sheet raising global eustatic sea level", "A cataclysmic subglacial volcanic eruption beneath the Vatnajökull ice cap in Iceland", "The complete shutdown of Pacific equatorial upwelling during super-ENSO events"],
    "Quel événement hydrologique cataclysmique a déclenché le refroidissement soudain survenu il y a 8 200 ans dans l'Atlantique Nord ?",
    ["La vidange brutale des lacs proglaciaires Agassiz et Ojibway dans la baie d'Hudson", "L'effondrement de la calotte antarctique occidentale relevant le niveau eustatique", "Une éruption volcanique sous-glaciaire majeure sous le Vatnajökull en Islande", "L'arrêt complet de l'upwelling équatorial pacifique lors d'un super-El Niño"],
    ],

  ["What rapid global warming event approximately 56 million years ago saw massive carbon release, 5 to 8 °C of warming, and severe ocean acidification?",
    ["The Paleocene-Eocene Thermal Maximum (PETM)", "The Cretaceous-Paleogene (K-Pg) boundary asteroid impact winter", "The Mid-Miocene Climatic Optimum", "The Azolla event in the Arctic basin"],
    "Quel réchauffement mondial survenu il y a 56 millions d'années a été provoqué par une injection massive de carbone, causant une acidification sévère ?",
    ["Le maximum thermique du Paléocène-Éocène (PETM)", "L'impact d'astéroïde de la limite Crétacé-Paléogène (K-Pg) et son hiver d'impact", "L'optimum climatique du Miocène moyen", "L'événement Azolla dans le bassin arctique"],
    ],

  ["What geological event approximately 49 million years ago saw a massive freshwater fern bloom in the isolated Arctic Ocean, sequestering carbon and cooling global climate?",
    ["The Azolla event", "The Messinian Salinity Crisis when the Mediterranean desiccated into evaporite salt deposits", "The Great American Biotic Interchange following the closure of the Isthmus of Panama", "The Columbia River basalt flood eruptions"],
    "Quel événement survenu il y a 49 millions d'années a vu la prolifération de fougères d'eau douce dans l'Arctique, piégeant le CO2 et refroidissant la Terre ?",
    ["L'événement Azolla", "La crise de salinité messinienne asséchant la Méditerranée en bancs d'évaporites", "Le grand échange biotique interaméricain consécutif à la fermeture de l'isthme de Panama", "Les épanchements basaltiques du fleuve Columbia"],
    ],

  ["What tectonic and oceanographic event approximately 34 million years ago isolated Antarctica, initiating the opening of Drake Passage and permanent Antarctic glaciation?",
    ["The Eocene-Oligocene Transition (forming the Antarctic Circumpolar Current)", "The collision of the Indian subcontinent with Eurasia elevating the Tibetan Plateau", "The opening of the North Atlantic Ocean between Greenland and Scandinavia", "The desiccation of the Tethys seaway"],
    "Quel événement tectonique survenu il y a 34 millions d'années a isolé l'Antarctique avec l'ouverture du passage de Drake, initiant la calotte polaire ?",
    ["La transition Éocène-Oligocène (formant le courant circumpolaire antarctique)", "La collision de l'Inde avec l'Eurasie soulevant le plateau tibétain", "L'ouverture de l'Atlantique Nord entre le Groenland et la Scandinavie", "L'assèchement de l'océan Téthys"],
    ],

  ["What Neoproterozoic paleoclimate episodes saw runaway ice-albedo feedback encase virtually the entire planet in ice from poles to the equator?",
    ["Snowball Earth glaciations (the Sturtian and Marinoan glaciations)", "The Huronian glaciation triggered by the Great Oxidation Event", "The Late Ordovician Hirnantian glaciation", "The Late Paleozoic Ice Age in Gondwana"],
    "Quels épisodes paléoclimatiques néoprotérozoïques ont vu une rétroaction d'albédo emballer le gel de la quasi-totalité de la Terre des pôles à l'équateur ?",
    ["Les glaciations de la Terre boule de neige (glaciations sturtienne et marinoenne)", "La glaciation huronienne déclenchée par la Grande Oxydation de l'atmosphère", "La glaciation hirnantienne de la fin de l'Ordovicien", "L'âge glaciaire fini-paléozoïque du Gondwana"],
    ],

  ["How did Earth eventually escape from complete Neoproterozoic Snowball Earth glaciations?",
    ["Continuous volcanic outgassing of carbon dioxide accumulated in the atmosphere without oceanic or silicate weathering sinks", "A sudden massive burst of solar luminosity from the young Sun", "The catastrophic impact of a massive metallic iron asteroid melting polar glaciers", "Biological methane production by methanogenic archaea under subglacial volcanic vents"],
    "Comment la Terre a-t-elle finalement réussi à sortir des glaciations globales de la Terre boule de neige au Néoprotérozoïque ?",
    ["Le dégazage volcanique continu de CO2 sans puits océanique ni altération des silicates", "Une brusque augmentation de la luminosité du jeune Soleil", "L'impact d'un astéroïde ferreux géant faisant fondre instantanément les calottes", "La production massive de méthane par des archées sous les calottes glaciaires"],
    ],

  ["What colossal volcanic event approximately 252 million years ago released massive carbon and sulfur volatiles, driving the Permian-Triassic mass extinction?",
    ["The Siberian Traps basalt flood eruptions", "The Deccan Traps volcanism in western India during the late Cretaceous", "The Central Atlantic Magmatic Province (CAMP) at the Triassic-Jurassic boundary", "The Ontong Java oceanic plateau eruption"],
    "Quelle éruption basaltique colossale survenue il y a 252 millions d'années a émis d'immenses volumes de gaz, causant l'extinction permo-triasique ?",
    ["Les trapps de Sibérie", "Les trapps du Deccan en Inde occidentale à la fin du Crétacé", "La province magmatique centre-atlantique (CAMP) à la limite Trias-Jurassique", "L'épanchement du plateau océanique d'Ontong Java"],
    ],

  // 86-95: Greenhouse Gases, Carbon Cycle & Radiative Forcing
  ["Which atmospheric gas is the single largest contributor to Earth's natural greenhouse effect, responsible for approximately 50 to 60% of natural greenhouse warming?",
    ["Water vapor (H2O)", "Carbon dioxide (CO2, contributing roughly 20% to the natural greenhouse effect)", "Methane (CH4)", "Tropospheric ozone (O3)"],
    "Quel gaz atmosphérique contribue le plus à l'effet de serre naturel de la Terre, assurant environ 50 à 60 % de l'absorption thermique ?",
    ["La vapeur d'eau (H2O)", "Le dioxyde de carbone (CO2, contribuant pour environ 20 % à l'effet de serre naturel)", "Le méthane (CH4)", "L'ozone troposphérique (O3)"],
    ],

  ["What metric compares the warming effectiveness of a greenhouse gas relative to carbon dioxide over a specific time horizon (typically 100 years)?",
    ["Global Warming Potential (GWP)", "Radiative efficiency per molecule in the optical transmission window", "Atmospheric residence half-life", "Photochemical oxidation rate"],
    "Quel paramètre compare le pouvoir réchauffant d'un gaz à effet de serre à celui du dioxyde de carbone sur un horizon donné (souvent 100 ans) ?",
    ["Le potentiel de réchauffement global (PRG)", "L'efficacité radiative par molécule dans la fenêtre de transmission optique", "La demi-vie de séjour atmosphérique", "La vitesse d'oxydation photochimique"],
    ],

  ["What is the approximate atmospheric lifetime of methane (CH4) before it is oxidized by hydroxyl (OH) radicals into carbon dioxide and water vapor?",
    ["Approximately 12 years", "Approximately 120 years (comparable to the atmospheric residence time of nitrous oxide)", "Approximately 500 years", "Approximately 6 months"],
    "Quelle est la durée de vie atmosphérique approximative du méthane (CH4) avant son oxydation par les radicaux hydroxyles (OH) ?",
    ["Environ 12 ans", "Environ 120 ans (comparable au temps de résidence atmosphérique du protoxyde d'azote)", "Environ 500 ans", "Environ 6 mois"],
    ],

  ["What iconic scientific graph displays continuous, high-precision measurements of atmospheric carbon dioxide initiated at Mauna Loa, Hawaii, in 1958?",
    ["The Keeling Curve", "The Hockey Stick graph displaying Northern Hemisphere temperature reconstructions over the past millennium", "The Callendar curve documenting early 20th-century fossil fuel emissions", "The Arrhenius climate sensitivity projection"],
    "Quel graphique scientifique emblématique illustre les mesures continues du CO2 atmosphérique initiées à Mauna Loa à Hawaï en 1958 ?",
    ["La courbe de Keeling", "Le graphique en crosse de hockey reconstituant les températures du dernier millénaire", "La courbe de Callendar reliant les émissions du début du XXe siècle au climat", "La projection de sensibilité d'Arrhenius"],
    ],

  ["What was the pre-industrial concentration of atmospheric carbon dioxide throughout the Holocene prior to the Industrial Revolution (around 1750)?",
    ["Approximately 280 parts per million (ppm)", "Approximately 180 parts per million (characteristic of peak Pleistocene glacial maxima)", "Approximately 350 parts per million", "Approximately 420 parts per million"],
    "Quelle était la concentration préindustrielle de dioxyde de carbone dans l'atmosphère durant l'Holocène avant 1750 ?",
    ["Environ 280 parties par million (ppm)", "Environ 180 parties par million (caractéristique des maxima glaciaires du Pléistocène)", "Environ 350 parties par million", "Environ 420 parties par million"],
    ],

  ["What is the largest active reservoir of carbon in the global carbon cycle, holding approximately 38,000 gigatons of carbon (GtC)?",
    ["The deep ocean (in the form of dissolved inorganic carbon, DIC)", "The terrestrial biosphere including living vegetation and roots", "The atmosphere holding approximately 870 GtC", "Permafrost soils containing frozen organic matter"],
    "Quel est le plus grand réservoir actif de carbone du cycle global, contenant environ 38 000 gigatonnes de carbone (GtC) ?",
    ["L'océan profond (sous forme de carbone inorganique dissous, CID)", "La biosphère continentale incluant la végétation vivante et les racines", "L'atmosphère contenant environ 870 GtC", "Les sols de pergélisol renfermant de la matière organique gelée"],
    ],

  ["What chemical process occurs when anthropogenic carbon dioxide dissolves into seawater, lowering ocean pH and reducing carbonate ion availability?",
    ["Ocean acidification", "Ocean eutrophication caused by excess agricultural nitrogen and phosphorus runoff", "Marine deoxygenation driven by water column warming and stratification", "Salinization from enhanced tropical evaporation"],
    "Quel phénomène chimique survient lorsque le CO2 émis par les activités humaines se dissout dans l'eau de mer, abaissant son pH ?",
    ["L'acidification de l'océan", "L'eutrophisation marine causée par les rejets agricoles d'azote et de phosphore", "La désoxygénation marine provoquée par la stratification thermique", "La salinisation accrue par l'évaporation tropicale"],
    ],

  ["What ice-like solid compounds trap large volumes of methane inside a crystal lattice of water molecules within deep continental margin marine sediments and permafrost?",
    ["Methane clathrates (methane hydrates)", "Authigenic siderite carbonate nodules", "Zeolite aluminosilicate crystal matrices", "Gas-charged glauconitic sands"],
    "Quels composés solides comparables à de la glace emprisonnent du méthane dans une cage de molécules d'eau dans les sédiments marins profonds ?",
    ["Les clathrates de méthane (hydrates de méthane)", "Les nodules carbonatés authigènes de sidérite", "Les zéolithes microporeuses aluminosilicatées", "Les sables glauconieux imprégnés d'hydrocarbures"],
    ],

  ["What optical effect occurs when airborne sulfate aerosols scatter incoming shortwave solar radiation back into space, exerting a net cooling influence on climate?",
    ["Direct aerosol cooling (global dimming)", "Indirect cloud lifetime enhancement (the Albrecht aerosol indirect effect)", "Tropospheric thermal emissivity enhancement", "The Twomey cloud albedo effect"],
    "Quel effet optique se produit lorsque les aérosols de sulfate diffusent le rayonnement solaire incident vers l'espace, exerçant un effet refroidissant ?",
    ["Le refroidissement direct par les aérosols (assombrissement global)", "L'effet indirect d'Albrecht allongeant la durée de vie des nuages", "L'augmentation de l'émissivité thermique troposphérique", "L'effet Twomey augmentant l'albédo des nuages"],
    ],

  ["Approximately what percentage of anthropogenic carbon dioxide emissions since 1750 has been absorbed by natural ocean and land sinks combined?",
    ["Approximately 50% (roughly 25% absorbed by oceans and 25% by terrestrial vegetation)", "Approximately 90% leaving only 10% in the atmosphere", "Approximately 10%", "Zero percent as all emitted carbon remains strictly in the atmosphere"],
    "Quelle proportion approximative des émissions anthropiques de CO2 depuis 1750 a été absorbée conjointement par l'océan et la biosphère terrestre ?",
    ["Environ 50 % (environ 25 % absorbés par l'océan et 25 % par la biosphère terrestre)", "Environ 90 %, ne laissant que 10 % dans l'atmosphère", "Environ 10 %", "Zéro pour cent, la totalité des gaz émis demeurant dans l'atmosphère"],
    ],

  // 96-100: Modern Anthropogenic Climate Change & IPCC Scenarios
  ["Which international scientific body was established in 1988 by the World Meteorological Organization (WMO) and UNEP to assess climate change science?",
    ["The Intergovernmental Panel on Climate Change (IPCC)", "The International Geosphere-Biosphere Programme (IGBP)", "The United Nations Framework Convention on Climate Change (UNFCCC)", "The World Climate Research Programme (WCRP)"],
    "Quel organisme scientifique international a été fondé en 1988 par l'OMM et le PNUE pour évaluer l'état des connaissances sur le climat ?",
    ["Le Groupe d'experts intergouvernemental sur l'évolution du climat (GIEC / IPCC)", "Le Programme international géosphère-biosphère (PIGB)", "La Convention-cadre des Nations unies sur les changements climatiques (CCNUCC)", "Le Programme mondial de recherche sur le climat (PMRC)"],
    ],

  ["What framework of future socioeconomic scenarios, combined with radiative forcing pathways by 2100, is used in the IPCC Sixth Assessment Report (AR6)?",
    ["Shared Socioeconomic Pathways (SSPs, such as SSP1-2.6, SSP2-4.5, and SSP5-8.5)", "Representative Concentration Pathways (RCPs) used in isolation without socioeconomic storylines", "Special Report on Emissions Scenarios (SRES) markers", "IPCC IS92 scenario projections"],
    "Quel cadre de scénarios socio-économiques combiné à des niveaux de forçage radiatif en 2100 est utilisé dans le sixième rapport du GIEC (AR6) ?",
    ["Les trajectoires socio-économiques partagées (SSP, telles que SSP1-2.6, SSP2-4.5 et SSP5-8.5)", "Les profils représentatifs d'évolution de concentration (RCP) employés sans trame sociétale", "Les scénarios du rapport spécial sur les scénarios d'émissions (SRES)", "Les scénarios IS92 du premier rapport"],
    ],

  ["By approximately how much has global mean surface temperature increased above the pre-industrial baseline (1850–1900) as of the mid-2020s?",
    ["Approximately 1.1 to 1.3 °C", "Approximately 0.4 to 0.5 °C", "Approximately 2.5 to 2.8 °C", "Approximately 3.5 °C"],
    "De combien environ la température moyenne globale de surface a-t-elle augmenté par rapport à l'ère préindustrielle (1850-1900) au milieu des années 2020 ?",
    ["D'environ 1,1 à 1,3 °C", "D'environ 0,4 à 0,5 °C", "D'environ 2,5 à 2,8 °C", "D'environ 3,5 °C"],
    ],

  ["What phenomenon causes the Arctic region to warm at two to four times the global average rate, driven primarily by sea-ice loss and albedo feedbacks?",
    ["Arctic amplification (polar amplification)", "The circumpolar vortex intensification", "The Atlantic Multidecadal Oscillation positive phase", "Subpolar katabatic wind compression"],
    "Quel phénomène fait que l'Arctique se réchauffe deux à quatre fois plus vite que la moyenne mondiale, dopé par la fonte de la banquise ?",
    ["L'amplification arctique (amplification polaire)", "L'intensification du vortex circumpolaire", "La phase positive de l'oscillation multidécennale atlantique", "La compression adiabatique des vents catabatiques"],
    ],

  ["What term defines critical thresholds in the climate system that, if crossed, could trigger abrupt, self-perpetuating, and potentially irreversible state shifts?",
    ["Climate tipping points (such as West Antarctic ice sheet collapse or Amazon rainforest dieback)", "Radiative equilibria", "Orbital pacing transitions", "Biogeochemical saturation limits"],
    "Quel terme désigne les seuils critiques du système climatique au-delà desquels des basculements brutaux, auto-entretenus et irréversibles peuvent s'enclencher ?",
    ["Les points de bascule climatiques (tipping points, comme l'effondrement de l'inlandsis ou de l'Amazonie)", "Les équilibres radiatifs", "Les transitions d'entraînement orbital", "Les limites de saturation biogéochimique"],
    ]
];

// Validation: precisely 100 questions.
if (Q.length !== 100) throw new Error(`Expected exactly 100 questions, got ${Q.length}`);

for (let i = 0; i < Q.length; i++) {
  const [en, eo, fr, fo] = Q[i];
  if (!en || !fr) throw new Error(`Q${i + 1}: inquiry missing`);
  if (!Array.isArray(eo) || eo.length !== 4) throw new Error(`Q${i + 1}: EN options not 4`);
  if (!Array.isArray(fo) || fo.length !== 4) throw new Error(`Q${i + 1}: FR options not 4`);
  if (new Set(eo).size !== 4) throw new Error(`Q${i + 1}: duplicate EN options`);
  if (new Set(fo).size !== 4) throw new Error(`Q${i + 1}: duplicate FR options`);
  eo.forEach((o, j) => {
    if (!/^\p{Lu}/u.test(o)) throw new Error(`Q${i + 1}: EN option ${j} '${o.slice(0, 20)}...' not capitalized`);
  });
  fo.forEach((o, j) => {
    if (!/^\p{Lu}/u.test(o)) throw new Error(`Q${i + 1}: FR option ${j} '${o.slice(0, 20)}...' not capitalized`);
  });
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
  name: 'Climatology & Paleoclimate Science',
  nameFr: 'Climatologie et Paléoclimats',
  slug: SLUG,
  category: 'science',
  tags: ['climate', 'earth'],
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

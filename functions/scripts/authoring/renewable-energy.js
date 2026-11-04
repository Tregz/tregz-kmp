const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'renewable-energy-and-photovoltaics';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Semiconductor Physics & The Photovoltaic Effect
  ["Which physical phenomenon, explained by Albert Einstein in 1905, forms the fundamental basis for photovoltaic solar energy conversion?",
    ["The photoelectric effect, where incident photons transfer energy to liberate bound valence electrons", "The thermoelectric Seebeck effect, converting temperature gradients directly across dissimilar conductors into electric voltage", "The piezoresistive effect, generating electric charge in response to mechanical compression", "The chemiluminescent effect, releasing photons during exothermic oxidation reactions"],
    "Quel phénomène physique, expliqué par Albert Einstein en 1905, constitue le principe fondamental de la conversion photovoltaïque ?",
    ["L'effet photoélectrique, où des photons incidents cèdent leur énergie pour libérer des électrons de valence", "L'effet thermoélectrique Seebeck, convertissant directement un gradient thermique spatial entre deux conducteurs en différence de potentiel", "L'effet piézorésistif, produisant des charges électriques sous l'action d'une contrainte mécanique", "L'effet chimiluminescent, libérant des photons lors de réactions d'oxydation exothermiques"]],

  ["What energy threshold must an incident photon possess to promote an electron across the bandgap of a semiconductor material?",
    ["A photon energy equal to or greater than the semiconductor bandgap (h * nu >= E_g)", "A photon energy strictly equal to or exceeding the work function of pure metallic platinum under ultrahigh vacuum conditions", "A photon wavelength exceeding one meter in the longwave radio spectrum", "An energy strictly below the Fermi Dirac distribution chemical potential"],
    "Quel seuil d'énergie un photon incident doit-il atteindre pour faire franchir la bande interdite à un électron ?",
    ["Une énergie photonique supérieure ou égale à la bande interdite du semi-conducteur (h * nu >= E_g)", "Une énergie photonique strictement égale ou supérieure au travail de sortie du platine métallique pur en conditions d'ultravide", "Une longueur d'onde photonique supérieure à un mètre dans le domaine des ondes radio", "Une énergie strictement inférieure au potentiel chimique de Fermi-Dirac"]],

  ["What is the fundamental bandgap energy of crystalline silicon (c-Si) at room temperature (300 Kelvin)?",
    ["Approximately 1.12 electron-volts", "Approximately 0.67 electron-volts", "Approximately 2.42 electron-volts", "Approximately 3.40 electron-volts"],
    "Quelle est la valeur fondamentale de la bande interdite (bandgap) du silicium cristallin à température ambiante (300 K) ?",
    ["Environ 1,12 électron-volt", "Environ 0,67 électron-volt", "Environ 2,42 électron-volts", "Environ 3,40 électron-volts"]],

  ["Why does crystalline silicon possess an indirect bandgap rather than a direct bandgap like gallium arsenide (GaAs)?",
    ["The conduction band minimum and valence band maximum occur at different crystal momentum k vectors, requiring phonon assistance", "Silicon atoms completely lack empty p-orbitals in their outer valence shell, preventing orbital overlap and momentum conservation during transitions", "Direct electron transitions are forbidden by the Pauli exclusion principle in diamond cubic lattices", "Silicon absorbs photons exclusively through thermal blackbody conduction"],
    "Pourquoi le silicium cristallin présente-t-il une bande interdite indirecte, contrairement à l'arséniure de gallium (GaAs) ?",
    ["Le minimum de la bande de conduction et le maximum de valence ont des vecteurs d'onde k différents, exigeant un phonon", "Les atomes de silicium sont totalement dépourvus d'orbitales p libres dans leur couche de valence externe, interdisant le couplage direct sans phonon", "Les transitions directes sont interdites par le principe d'exclusion de Pauli dans le réseau diamant", "Le silicium absorbe les photons uniquement par conduction thermique de corps noir"]],

  ["What group 15 element is commonly doped into crystalline silicon to provide excess free conduction electrons and create n-type silicon?",
    ["Phosphorus (or arsenic)", "Boron (or gallium)", "Carbon (or germanium)", "Indium (or thallium)"],
    "Quel élément du groupe 15 est couramment dopé dans le silicium pour fournir des électrons libres et créer du silicium de type n ?",
    ["Le phosphore (ou l'arsenic)", "Le bore (ou le gallium)", "Le carbone (ou le germanium)", "L'indium (ou le thallium)"]],

  ["What group 13 element is traditionally doped into crystalline silicon to create electron vacancies (holes) and produce p-type silicon?",
    ["Boron (or gallium)", "Phosphorus (or antimony)", "Sulfur (or selenium)", "Tellurium (or bismuth)"],
    "Quel élément du groupe 13 est traditionnellement introduit pour créer des trous positifs et obtenir du silicium de type p ?",
    ["Le bore (ou le gallium)", "Le phosphore (ou l'antimoine)", "Le soufre (ou le sélénium)", "Le tellure (ou le bismuth)"]],

  ["What electrostatic region forms at the metallurgical junction between p-type and n-type silicon due to carrier diffusion?",
    ["The depletion region (space charge region), establishing a built-in electric field", "The ohmic contact layer, allowing unrestricted bidirectional current flow across low-resistance metal-semiconductor interfaces", "The superconducting quantum vortex zone, eliminating electrical resistance", "The dielectric breakdown channel, dissipating thermal heat into the backsheet"],
    "Quelle région électrostatique s'établit à la jonction entre silicium p et n par diffusion des porteurs de charge ?",
    ["La zone de charge d'espace (ou région de déplétion), générant un champ électrique interne", "La couche de contact ohmique, permettant un passage bidirectionnel sans barrière à travers l'interface métal-semi-conducteur à faible résistance", "La zone de vortex supraconducteur quantique, annulant toute résistance électrique", "Le canal de claquage diélectrique, dissipant la chaleur vers la face arrière"]],

  ["What role is performed by the built-in electric field within the space charge region of a p-n junction solar cell?",
    ["It separates photogenerated electron-hole pairs, sweeping electrons toward the n-side and holes toward the p-side", "It converts excess kinetic energy of thermalized electrons into coherent laser light emission via stimulated electromagnetic recombination", "It bonds incoming atmospheric oxygen atoms covalently to the front silver contact fingers", "It induces continuous nuclear magnetic resonance in silicon nuclei to enhance conductivity"],
    "Quel est le rôle du champ électrique interne régnant dans la zone de déplétion d'une cellule photovoltaïque ?",
    ["Il sépare les paires électron-trou photogénérées en propulsant les électrons vers n et les trous vers p", "Il convertit l'énergie thermique excédentaire des électrons en une émission laser cohérente via une recombinaison électromagnétique stimulée", "Il lie chimiquement l'oxygène atmosphérique aux grilles de contact en argent de face avant", "Il induit une résonance magnétique nucléaire dans le silicium pour accroître la conductivité"]],

  ["What theoretical efficiency ceiling, calculated in 1961 by William Shockley and Hans-Joachim Queisser, limits a single-junction solar cell?",
    ["The Shockley-Queisser limit, placing the maximum thermodynamic efficiency at approximately 33.7 percent for a bandgap of ~1.34 eV", "The Carnot thermodynamic limit, restricting solar thermal power conversion to a maximum theoretical ceiling of ninety-eight percent under ideal cycles", "The Betz aerodynamic limit, capping conversion efficiency at sixteen twenty-sevenths (fifty-nine point three percent)", "The Abbe diffraction limit, capping focal intensity at half of the incident electromagnetic wavelength"],
    "Quelle limite théorique de rendement, établie en 1961 par Shockley et Queisser, plafonne les cellules solaires à simple jonction ?",
    ["La limite de Shockley-Queisser, fixant le rendement maximal à environ 33,7 % pour un bandgap optimal de 1,34 eV", "La limite thermodynamique de Carnot, plafonnant la conversion thermique du rayonnement à un plafond théorique de 98 % selon un cycle idéal réversible", "La limite aérodynamique de Betz, limitant la capture d'énergie à 16/27 soit environ 59,3 %", "La limite de diffraction d'Abbe, bridant la focalisation lumineuse à la moitié de la longueur d'onde"]],

  ["What are the two dominant loss mechanisms that dictate the Shockley-Queisser theoretical efficiency ceiling?",
    ["Thermalization of hot carriers with energies exceeding the bandgap, and non-absorption of sub-bandgap photons", "Frictional drag of circulating electrons through the aluminum module frame and external balance-of-system wiring conductors", "Spontaneous annihilation of silicon nuclei via natural radioactive alpha decay", "Reflective loss from protective glass covers and atmospheric cloud shadowing"],
    "Quels sont les deux mécanismes majeurs de perte qui imposent la limite d'efficacité de Shockley-Queisser ?",
    ["La thermalisation des porteurs excédentaires (h*nu > Eg) et la non-absorption des photons sous le bandgap", "La résistance par frottement mécanique des électrons dans le cadre en aluminium du panneau et dans les conducteurs de câblage externes", "L'annihilation spontanée des atomes de silicium sous l'effet d'une désintégration radioactive", "La réflexion totale de la lumière sur le verre trempé et l'absorption par les nuages"]],

  // 11-20: Solar Cell Technologies, Materials & Architectures
  ["Which crystallization technique, developed by Jan Czochralski in 1916, is universally used to pull cylindrical ingots of monocrystalline silicon?",
    ["The Czochralski crystal pulling process from a molten silicon melt", "The Bridgman-Stockbarger vertical furnace casting method", "The float-zone refining process using radiofrequency induction heating", "The chemical vapor deposition epitaxial wafer growth technique"],
    "Quel procédé de tirage cristallin inventé par Jan Czochralski en 1916 permet d'obtenir des lingots de silicium monocristallin ?",
    ["Le procédé Czochralski de tirage d'un monocristal à partir d'un bain de silicium en fusion", "La méthode de coulée en lingotière verticale de Bridgman-Stockbarger", "Le raffinage par zone fondue flottante chauffée par induction radiofréquence", "Le dépôt chimique en phase vapeur de couches épitaxiées sur substrat"]],

  ["What distinguishes monocrystalline silicon (mono-Si) solar cells from multicrystalline (poly-Si) solar cells in terms of performance?",
    ["Monocrystalline cells feature a single unbroken continuous crystal lattice, yielding higher efficiency (>22-26%) and lower recombination", "Multicrystalline cells achieve higher operational efficiency because random grain boundaries accelerate electron mobility and reduce thermal carrier recombination", "Monocrystalline cells require no chemical antireflection coating due to natural surface texturing", "Multicrystalline cells are completely impervious to thermal degradation at high operating temperatures"],
    "Qu'est-ce qui distingue les cellules en silicium monocristallin des cellules polycristallines en termes d'efficacité ?",
    ["Le silicium monocristallin présente un réseau sans joints de grains, offrant un meilleur rendement (>22-26 %)", "Le silicium polycristallin est plus performant car les joints de grains désordonnés accélèrent les électrons et réduisent la recombinaison thermique", "Le silicium monocristallin n'a besoin d'aucune couche antireflet grâce à sa texture naturelle", "Le silicium polycristallin est totalement insensible à l'échauffement thermique estival"]],

  ["What solar cell architecture, designated PERC, incorporates a dielectric passivation layer and local rear contacts to boost efficiency?",
    ["Passivated Emitter and Rear Cell technology", "Polymer Encapsulated Radiation Collector cell", "Photo-Electrochemical Regenerative Cell", "Photon Emission Resonant Cavity cell"],
    "Quelle architecture de cellule, désignée sous l'acronyme PERC, intègre une couche de passivation diélectrique arrière ?",
    ["La cellule à émetteur et face arrière passivés (Passivated Emitter and Rear Cell)", "Le capteur à rayonnement encapsulé dans un polymère (Polymer Encapsulated Radiation Collector)", "La cellule régénératrice photo-électrochimique (Photo-Electrochemical Regenerative Cell)", "La cavité résonante à émission photonique (Photon Emission Resonant Cavity)"]],

  ["What emerging n-type crystalline silicon solar cell technology uses an ultra-thin tunnel silicon oxide layer topped with doped polysilicon?",
    ["TOPCon (Tunnel Oxide Passivated Contact)", "PERC (Passivated Emitter and Rear Cell) technology featuring local rear contact openings", "DSSC (Dye-Sensitized Solar Cell)", "CdTe (Cadmium Telluride Thin Film)"],
    "Quelle technologie récente sur silicium de type n utilise une couche ultra-fine d'oxyde tunnel surmontée de silicium polycristallin dopé ?",
    ["La technologie TOPCon (Tunnel Oxide Passivated Contact)", "La technologie PERC (Passivated Emitter and Rear Cell) avec ouvertures locales arrière", "La cellule à colorant DSSC (Dye-Sensitized Solar Cell)", "La couche mince au tellurure de cadmium (CdTe)"]],

  ["What high-efficiency solar cell architecture combines crystalline silicon wafers with ultra-thin amorphous silicon passivation and emitter layers?",
    ["Silicon Heterojunction (HJT or SHJ) technology", "Copper Indium Gallium Diselenide (CIGS) thin-film technology", "Cadmium Telluride (CdTe) vapor transport deposition", "Gallium Arsenide (GaAs) concentrated photovoltaic technology"],
    "Quelle architecture de cellule associe un substrat de silicium cristallin à de très minces couches de silicium amorphe ?",
    ["L'hétérojonction de silicium (HJT ou SHJ)", "La filière en couches minces CIGS (cuivre-indium-gallium-séléniure)", "Le tellurure de cadmium (CdTe) déposé par transport de vapeur", "L'arséniure de gallium (GaAs) pour le photovoltaïque à concentration"]],

  ["Which crystal structure, possessing the general stoichiometry ABX3, defines the revolutionary class of thin-film photovoltaic materials?",
    ["The perovskite crystal structure (such as methylammonium lead iodide, CH3NH3PbI3)", "The zincblende crystal structure (such as cubic sphalerite zinc sulfide, ZnS, with tetrahedral coordination)", "The wurtzite hexagonal crystal structure (such as cadmium sulfide)", "The rutile octahedral crystal structure (such as titanium dioxide)"],
    "Quelle structure cristalline de formule générale ABX3 caractérise la classe émergente des matériaux photovoltaïques pérovskites ?",
    ["La structure cristalline pérovskite (comme l'iodure de méthylammonium plomb, CH3NH3PbI3)", "La structure cubique de type blende de zinc (comme la sphalérite ZnS, présentant une coordination tétraédrique)", "La structure hexagonale de type wurtzite (comme le sulfure de cadmium)", "La structure tétragonale de type rutile (comme le dioxyde de titane)"]],

  ["What tandem solar cell configuration layers a wide-bandgap perovskite cell on top of a narrow-bandgap silicon bottom cell to beat the Shockley-Queisser limit?",
    ["Perovskite-silicon tandem cells, achieving laboratory efficiencies exceeding 33 percent", "Gallium arsenide single-junction space satellite cells grown epitaxially on germanium substrates", "Cadmium telluride commercial utility thin-film modules", "Copper zinc tin sulfide (CZTS) earth-abundant earth cells"],
    "Quelle configuration tandem superpose une cellule pérovskite à grand bandgap sur une cellule en silicium pour dépasser 33 % de rendement ?",
    ["La cellule tandem pérovskite-silicium, dépassant 33 % de rendement en laboratoire", "La cellule spatiale à simple jonction en arséniure de gallium épitaxiée sur un substrat de germanium", "Le module commercial en couche mince au tellurure de cadmium", "La cellule en sulfure de cuivre-zinc-étain (CZTS)"]],

  ["Which thin-film photovoltaic technology is the world's leading commercial alternative to silicon, predominantly deployed in large-scale utility solar farms?",
    ["Cadmium Telluride (CdTe) thin-film modules", "Amorphous silicon (a-Si) calculator cells", "Organic polymer bulk-heterojunction cells", "Gallium antimonide thermophotovoltaic cells"],
    "Quelle technologie photovoltaïque en couches minces constitue la principale alternative commerciale au silicium dans les parcs au sol ?",
    ["Le tellurure de cadmium (CdTe)", "Le silicium amorphe (a-Si) des calculatrices", "Les polymères organiques à hétérojonction en volume", "L'antimoniure de gallium thermophotovoltaïque"]],

  ["Which multi-junction solar cells achieve the highest solar conversion efficiencies (>47% under concentration) and power interplanetary space missions?",
    ["III-V semiconductor tandem cells (such as GaInP/GaAs/Ge triple-junction cells)", "Organic bulk-heterojunction polymer fullerene blended donor-acceptor thin-film cells", "Dye-sensitized nanocrystalline titanium dioxide cells", "Copper indium gallium selenide (CIGS) flexible foils"],
    "Quelles cellules multi-jonctions atteignent les records absolus de conversion (>47 % sous concentration) et équipent les sondes spatiales ?",
    ["Les cellules multi-jonctions en semi-conducteurs III-V (comme GaInP/GaAs/Ge)", "Les cellules polymères organiques à hétérojonction en volume et mélange donneur-accepteur fullerènes", "Les cellules à colorant à dioxyde de titane nanocristallin", "Les films souples en cuivre-indium-gallium-séléniure (CIGS)"]],

  ["What type of solar cell, invented by Michael Grätzel in 1991, mimics natural photosynthesis using a ruthenium dye adsorbed on mesoporous TiO2?",
    ["The Dye-Sensitized Solar Cell (DSSC or Grätzel cell)", "The Quantum Dot Intermediate Band solar cell", "The Interdigitated Back Contact (IBC) silicon cell", "The Passivated Emitter Rear Locally Diffused (PERL) cell"],
    "Quel type de cellule, inventé par Michael Grätzel en 1991, mime la photosynthèse à l'aide d'un colorant fixé sur du TiO2 mésoporeux ?",
    ["La cellule solaire à colorant (DSSC ou cellule de Grätzel)", "La cellule à bande intermédiaire à boîtes quantiques", "La cellule en silicium à contacts arrière interdigités (IBC)", "La cellule PERL à émetteur passivé et diffusion arrière localisée"]],

  // 21-30: Electrical Characteristics, Curves & Performance Metrics
  ["What does the open-circuit voltage (Voc) of a solar cell represent on its current-voltage (I-V) characteristic curve?",
    ["The maximum voltage available across the unloaded solar cell terminals when zero net current flows", "The voltage measured when the positive and negative terminals are directly short-circuited together", "The voltage at which the solar cell delivers its absolute maximum electrical power output", "The reverse breakdown voltage where avalanche multiplication permanently destroys the junction"],
    "Que représente la tension en circuit ouvert (Voc) d'une cellule photovoltaïque sur sa courbe courant-tension (I-V) ?",
    ["La tension maximale disponible aux bornes de la cellule lorsque le courant net est nul", "La tension mesurée lorsque les bornes positive et négative sont court-circuitées", "La tension de fonctionnement pour laquelle la cellule délivre sa puissance maximale", "La tension d'avalanche inverse provoquant la destruction de la jonction p-n"]],

  ["What does the short-circuit current (Isc) of a solar cell represent?",
    ["The maximum current generated by the illuminated cell when its terminals are shorted together at zero voltage", "The leakage current flowing through the reverse-biased junction under reverse bias in total darkness at room temperature", "The operating current corresponding to the maximum power point under standard test conditions", "The thermal current required to melt internal bypass diodes during bypass mode"],
    "Que représente le courant de court-circuit (Isc) d'une cellule solaire photovoltaïque ?",
    ["Le courant maximal débité par la cellule éclairée lorsque sa tension aux bornes est nulle", "Le courant de fuite inverse circulant dans la jonction polarisée en inverse dans l'obscurité totale à température ambiante", "Le courant optimal correspondant au point de puissance maximale aux conditions standard", "Le courant thermique nécessaire pour détruire les diodes de dérivation internes"]],

  ["How is the Fill Factor (FF) of a photovoltaic cell mathematically defined from its I-V curve parameters?",
    ["FF = (V_mpp * I_mpp) / (V_oc * I_sc), representing the squareness of the I-V curve", "FF = (V_oc + I_sc) / (V_mpp * I_mpp), representing the series resistance loss across metallic contact fingers", "FF = P_in / (V_oc * I_sc), representing the optical reflection coefficient", "FF = I_sc / V_oc, representing the dynamic shunt admittance of the junction"],
    "Comment le facteur de forme (Fill Factor ou FF) d'une cellule photovoltaïque est-il défini mathématiquement ?",
    ["FF = (V_mpp * I_mpp) / (V_oc * I_sc), mesurant la rectangularité de la caractéristique I-V", "FF = (V_oc + I_sc) / (V_mpp * I_mpp), quantifiant les pertes par résistance série le long des doigts de contact métalliques", "FF = P_in / (V_oc * I_sc), mesurant le coefficient de réflexion optique global", "FF = I_sc / V_oc, représentant l'admittance dynamique shunt de la jonction"]],

  ["Under what standardized global laboratory conditions (Standard Test Conditions or STC) are solar panel power ratings (Watts peak) rated?",
    ["An irradiance of 1000 W/m^2, a cell temperature of 25°C, and an air mass spectral distribution of AM1.5G", "An irradiance of 500 W/m^2, an ambient temperature of 0°C, and extraterrestrial AM0 solar spectrum", "An irradiance of 1200 W/m^2, a cell temperature of 50°C, and diffuse tropical zenith sunlight", "An irradiance of 800 W/m^2, an ambient temperature of 20°C, and wind speed of one meter per second"],
    "Dans quelles conditions de test standard (STC) la puissance crête (Wc) des panneaux solaires est-elle mesurée ?",
    ["Un éclairement de 1 000 W/m^2, une température de cellule de 25 °C et un spectre solaire AM1,5G", "Un éclairement de 500 W/m^2, une température ambiante de 0 °C et un spectre spatial AM0", "Un éclairement de 1 200 W/m^2, une température de cellule de 50 °C sous rayonnement zénithal", "Un éclairement de 800 W/m^2, une température ambiante de 20 °C et un vent de un mètre par seconde"]],

  ["What does the Air Mass (AM) coefficient characterize in solar radiometry?",
    ["The optical path length that sunlight travels through Earth's atmosphere relative to the path length at the zenith", "The total mass of airborne particulate matter, aerosols, and water vapor suspended within the troposphere along the optical axis", "The barometric atmospheric pressure at sea level measured in hectopascals", "The concentration of greenhouse gases absorbing infrared radiation in the stratosphere"],
    "Que caractérise le coefficient de masse d'air (Air Mass ou AM) en radiométrie solaire ?",
    ["La longueur du trajet optique de la lumière à travers l'atmosphère rapportée au trajet zénithal", "La masse totale des particules fines, des aérosols et de la vapeur d'eau en suspension troposphérique le long de l'axe optique", "La pression barométrique atmosphérique moyenne au niveau de la mer en hectopascals", "La concentration de gaz à effet de serre absorbant le rayonnement infrarouge"]],

  ["What is the nominal value of the extraterrestrial solar constant (AM0) measuring solar irradiance outside Earth's atmosphere?",
    ["Approximately 1361 Watts per square meter", "Approximately 1000 Watts per square meter", "Approximately 500 Watts per square meter", "Approximately 2500 Watts per square meter"],
    "Quelle est la valeur nominale de la constante solaire extraterrestre (AM0) mesurée hors de l'atmosphère terrestre ?",
    ["Environ 1 361 Watts par mètre carré", "Environ 1 000 Watts par mètre carré", "Environ 500 Watts par mètre carré", "Environ 2 500 Watts par mètre carré"]],

  ["How does elevated operating temperature affect the electrical power output of crystalline silicon photovoltaic modules?",
    ["Power decreases by approximately 0.3 to 0.4 percent for every degree Celsius rise above 25°C, primarily due to dropping Voc", "Power increases exponentially because excessive thermal agitation mobilizes trapped conduction electrons across the potential barrier", "Power remains strictly invariant because silicon semiconductors are immune to thermal phonon scattering", "Voltage increases linearly while short-circuit current drops to zero above thirty degrees Celsius"],
    "Comment une élévation de température influence-t-elle la puissance délivrée par un panneau en silicium cristallin ?",
    ["La puissance baisse d'environ 0,3 à 0,4 % par degré Celsius au-dessus de 25 °C, surtout par chute de la Voc", "La puissance augmente de façon exponentielle car l'agitation thermique libère des électrons piégés dans la bande interdite du réseau", "La puissance reste rigoureusement constante car les semi-conducteurs ne subissent aucun effet thermique", "La tension augmente tandis que le courant de court-circuit chute brutalement au-delà de 30 °C"]],

  ["What circuit component in a photovoltaic module prevents shaded cells from acting as resistive loads and burning out via destructive hot-spot heating?",
    ["Bypass diodes connected in anti-parallel across groups of series-connected cells", "Blocking diodes placed in series with every individual silicon wafer along the string to restrict reverse leakage", "Metal oxide varistors wired directly to the aluminum grounding frame", "Step-up toroidal transformers integrated into the junction box"],
    "Quel composant électronique protège les cellules ombragées d'un panneau contre un échauffement destructeur par point chaud (hot-spot) ?",
    ["Des diodes de dérivation (bypass) montées en tête-bêche sur des sous-ensembles de cellules", "Des diodes anti-retour câblées en série avec chaque tranche de silicium individuelle pour restreindre les courants de fuite inverses", "Des varistances à oxyde métallique reliées à la prise de terre du cadre", "Des transformateurs toriques élévateurs intégrés dans la boîte de jonction"]],

  ["What electronic control algorithm dynamically adjusts the electrical impedance seen by a solar array to continuously extract maximum power?",
    ["Maximum Power Point Tracking (MPPT, such as Perturb and Observe or Incremental Conductance)", "Pulse-Width Modulation (PWM) duty cycle fixed chopping operating at a static switching frequency without dynamic impedance adjustment", "Synchronous active power factor compensation", "Automatic Voltage Regulation (AVR) magnetic saturation control"],
    "Quel algorithme ajuste en continu l'impédance de charge d'un champ solaire pour en extraire la puissance maximale instantanée ?",
    ["Le suivi du point de puissance maximale (MPPT, comme Perturb and Observe ou conductance incrémentale)", "La modulation de largeur d'impulsion (PWM) à rapport cyclique invariant opérant à fréquence fixe sans adaptation d'impédance dynamique", "La compensation synchrone du facteur de puissance actif", "La régulation automatique de tension (AVR) par saturation magnétique"]],

  ["What degradation mechanism, known as PID, causes severe power loss in high-voltage PV strings due to leakage currents between cells and the grounded frame?",
    ["Potential-Induced Degradation (PID)", "Light-Induced Degradation (LID)", "Light and elevated Temperature-Induced Degradation (LeTID)", "Ultraviolet browning of ethylene vinyl acetate (EVA)"],
    "Quel mécanisme de dégradation (PID) cause une perte de puissance en présence de hautes tensions par courant de fuite vers le cadre ?",
    ["La dégradation induite par le potentiel (PID)", "La dégradation induite par la lumière (LID)", "La dégradation induite par la lumière et la température (LeTID)", "Le jaunissement photochimique de l'éthylène-acétate de vinyle (EVA)"]],

  // 31-40: Concentrated Solar Power (CSP) & Solar Thermal
  ["What thermodynamic technology concentrates direct beam sunlight using mirrors onto a receiver to drive a conventional steam turbine?",
    ["Concentrated Solar Power (CSP or solar thermal electricity)", "Photovoltaic thermal hybrid (PVT) cogeneration", "Thermoelectric radioisotope generator systems", "Magnetohydrodynamic liquid metal channel generators"],
    "Quelle technologie concentre le rayonnement solaire direct à l'aide de miroirs sur un récepteur pour actionner une turbine à vapeur ?",
    ["Le solaire thermodynamique à concentration (CSP)", "La cogénération hybride photovoltaïque-thermique (PVT)", "Le générateur thermoélectrique à radio-isotopes", "Le générateur magnétohydrodynamique à métal liquide"]],

  ["Which CSP design utilizes long, curved parabolic mirrors that track the sun along a single axis to focus light onto an oil-filled receiver tube?",
    ["Parabolic trough systems (such as SEGS and Nevada Solar One)", "Solar power tower systems with circular heliostat fields", "Parabolic dish systems coupled to Stirling heat engines", "Linear Fresnel reflectors with fixed ground secondary mirrors"],
    "Quelle technologie CSP utilise des miroirs paraboliques linéaires orientables selon un axe pour chauffer un tube récepteur central ?",
    ["Les centrales à miroirs cylindro-paraboliques (comme SEGS)", "Les centrales à tour solaire à champ circulaire d'héliostats", "Les paraboles solaires couplées à un moteur thermique Stirling", "Les réflecteurs linéaires de Fresnel à miroirs secondaires fixes"]],

  ["What central receiver technology uses thousands of dual-axis tracking flat mirrors (heliostats) to focus sunlight onto the top of a tall central tower?",
    ["A solar power tower (such as Gemasolar, Ivanpah, or Noor Ouarzazate III)", "A parabolic trough solar thermal field focusing solar rays along a linear focal receiver tube", "A solar chimney updraft convection generator", "An evacuated tube domestic hot water array"],
    "Quelle technologie de centrale solaire thermique utilise des milliers de miroirs orientables (héliostats) pointés vers le sommet d'une tour ?",
    ["La centrale solaire à tour (comme Gemasolar ou Noor Ouarzazate III)", "Le champ solaire à capteurs cylindro-paraboliques concentrant le rayonnement le long d'un tube récepteur linéaire", "La cheminée solaire à convection thermique ascendante", "Le capteur sous vide thermique pour eau chaude sanitaire"]],

  ["What heat transfer fluid and thermal storage medium is widely used in commercial solar power towers to store dispatchable energy at over 550°C?",
    ["Liquid molten salt mixtures (such as 60% sodium nitrate and 40% potassium nitrate)", "Synthetic mineral dielectric transformer oil with specialized high-temperature oxidation inhibitors", "Liquid metallic sodium-potassium eutectic alloy", "Pressurized liquid helium maintained at critical density"],
    "Quel fluide caloporteur et milieu de stockage thermique est couramment utilisé dans les tours solaires à plus de 550 °C ?",
    ["Les sels fondus (mélange eutectique de 60 % de nitrate de sodium et 40 % de nitrate de potassium)", "L'huile minérale diélectrique synthétique pour transformateurs haute tension avec inhibiteurs d'oxydation", "L'alliage métallique eutectique liquide de sodium-potassium", "L'hélium liquide sous pression maintenu à sa densité critique"]],

  ["Why does thermal energy storage (TES) using molten salts give concentrated solar power plants a major grid stability advantage over photovoltaics?",
    ["It enables continuous dispatchable electricity generation throughout the night and during cloudy weather without chemical batteries", "It completely eliminates the mechanical need for steam turbines, condensers, and wet evaporative cooling towers in the thermodynamic power block", "It converts solar radiation directly into electrical energy with zero Carnot thermal losses", "It generates abundant potable freshwater through subterranean reverse osmosis"],
    "Pourquoi le stockage thermique dans les sels fondus confère-t-il aux centrales CSP un avantage majeur sur le photovoltaïque ?",
    ["Il permet une production électrique pilotable de nuit ou par temps couvert sans recourir aux batteries", "Il supprime totalement le besoin de turbines à vapeur, de condenseurs et de tours de refroidissement évaporatives dans l'îlot de puissance", "Il convertit la lumière en électricité sans subir les pertes thermodynamiques de Carnot", "Il produit de l'eau douce potable en continu par osmose inverse sous pression"]],

  ["What thermodynamic heat engine, operating on closed cyclic compression and expansion of a working gas like hydrogen or helium, is paired with solar parabolic dishes?",
    ["The Stirling engine", "The Otto internal combustion engine", "The Diesel compression-ignition engine", "The Wankel rotary combustion engine"],
    "Quel moteur thermique fermé, fonctionnant par compression et détente d'un gaz comme l'hélium, est monté au foyer des paraboles solaires ?",
    ["Le moteur Stirling", "Le moteur à explosion à quatre temps d'Otto", "Le moteur Diesel à allumage par compression", "Le moteur rotatif à piston triangulaire de Wankel"]],

  ["What high-efficiency thermodynamic cycle using carbon dioxide heated above its critical temperature (31°C) and pressure (7.39 MPa) is being developed for next-generation CSP?",
    ["The supercritical CO2 (sCO2) Brayton cycle", "The subcritical regenerative Rankine steam cycle", "The open-cycle Kalina ammonia-water cycle", "The trilateral flash expansion power cycle"],
    "Quel cycle thermodynamique utilisant du dioxyde de carbone porté au-delà de son point critique (31 °C, 7,39 MPa) est développé pour le CSP du futur ?",
    ["Le cycle de Brayton au CO2 supercritique (sCO2)", "Le cycle de Rankine à vapeur sous-critique régénérative", "Le cycle de Kalina à mélange ammoniac-eau en boucle ouverte", "Le cycle à détente éclair trilatérale diphasique"]],

  ["What solar collector uses concentric borosilicate glass tubes with a vacuum jacket to provide domestic hot water with minimal convective heat loss?",
    ["Evacuated tube solar collectors", "Glazed flat plate thermal collectors", "Unglazed plastic swimming pool mats", "Parabolic concentrator troughs"],
    "Quel capteur thermique solaire utilise des tubes en verre borosilicaté sous vide pour chauffer l'eau sans déperdition convective ?",
    ["Les capteurs solaires thermiques à tubes sous vide", "Les capteurs plans vitrés conventionnels", "Les nappes solaires non vitrées en polymère pour piscines", "Les réflecteurs cylindro-paraboliques industriels"]],

  ["What optical component tracks the two-axis position of the sun with sub-milliradian precision to direct sunlight onto solar tower receivers?",
    ["A heliostat", "A pyranometer", "A pyrheliometer", "A luxmeter"],
    "Quel équipement optique motorisé suit le Soleil sur deux axes avec une grande précision pour réfléchir les rayons vers la tour ?",
    ["Un héliostat", "Un pyranomètre", "Un pyrhéliomètre", "Un luxmètre"]],

  ["What direct solar radiation component (DNI), essential for concentrating solar thermal and CPV systems, is scattered and lost under overcast skies?",
    ["Direct Normal Irradiance (DNI)", "Diffuse Horizontal Irradiance (DHI)", "Global Horizontal Irradiance (GHI)", "Albedo ground-reflected irradiance"],
    "Quelle composante du rayonnement solaire (DNI), indispensable au solaire à concentration, est dispersée en cas de ciel nuageux ?",
    ["L'irradiation directe normale (DNI)", "L'irradiation diffuse horizontale (DHI)", "L'irradiation globale horizontale (GHI)", "L'albédo réfléchi par la surface du sol"]],

  // 41-50: Wind Energy & Betz's Law
  ["What theoretical physical law, derived by Albert Betz in 1919, establishes the maximum possible kinetic energy extraction limit for any open-flow wind turbine?",
    ["Betz's law, capping theoretical rotor efficiency at sixteen twenty-sevenths (~59.3 percent)", "Kelvin's circulation theorem, capping downstream blade vorticity and wake swirl at strictly one-half of free-stream momentum", "Bernoulli's aerodynamic theorem, restricting tip velocity to Mach 0.3", "Froude's momentum conservation limit, fixing wake rotation losses at fifty percent"],
    "Quelle loi physique formulée par Albert Betz en 1919 établit la limite maximale d'énergie cinétique extractible par une éolienne ?",
    ["La limite de Betz, plafonnant le rendement maximal théorique du rotor à 16/27 (environ 59,3 %)", "Le théorème de circulation de Kelvin, limitant le tourbillon de pale et la rotation de sillage à la moitié de la quantité de mouvement", "Le théorème aérodynamique de Bernoulli, bridant la vitesse en bout de pale à Mach 0,3", "La loi de conservation de la quantité de mouvement de Froude, fixant les pertes à 50 %"]],

  ["How does the theoretical kinetic power available in the wind scale with increasing wind speed v across a turbine's swept rotor area?",
    ["Power scales with the cube of wind speed (P is proportional to v^3)", "Power scales linearly with wind speed (P is proportional to v)", "Power scales with the square root of wind speed (P is proportional to sqrt(v))", "Power scales inversely with wind speed (P is proportional to 1 / v^2)"],
    "Comment la puissance cinétique contenue dans le vent varie-t-elle en fonction de la vitesse du vent v ?",
    ["La puissance varie comme le cube de la vitesse du vent (P proportionnelle à v^3)", "La puissance augmente de façon strictement linéaire avec la vitesse du vent", "La puissance est proportionnelle à la racine carrée de la vitesse du vent", "La puissance varie inversement avec le carré de la vitesse du vent"]],

  ["What aerodynamic force, acting perpendicular to the apparent wind direction, provides the driving rotational torque in modern horizontal-axis wind turbines?",
    ["Aerodynamic lift generated by asymmetrical airfoil cross-sections", "Aerodynamic profile parasite drag pushing directly on the blade face", "Centrifugal inertial expulsion of boundary layer air toward blade tips", "Gravitational pendulum torque acting on the downward-moving blade"],
    "Quelle force aérodynamique perpendiculaire au vent apparent produit le couple moteur sur les pales des éoliennes modernes ?",
    ["La portance aérodynamique générée par le profil asymétrique des pales", "La traînée aérodynamique parasite poussant directement sur la face de la pale", "L'expulsion centrifuge de la couche limite d'air vers l'extrémité de pale", "Le couple gravitationnel de balancier agissant lors de la descente de la pale"]],

  ["What dimensionless parameter lambda defines the ratio of blade tip linear speed to incoming free-stream wind speed?",
    ["The tip-speed ratio (TSR, lambda = omega * R / v)", "The Reynolds turbulence number (Re = rho * v * L / mu)", "The Mach compressibility ratio (M = v / c_s)", "The Strouhal vortex shedding frequency ratio (St = f * L / v)"],
    "Quel paramètre sans dimension lambda représente le rapport entre la vitesse linéaire en bout de pale et la vitesse du vent incident ?",
    ["Le ratio de vitesse spécifique en bout de pale (Tip-Speed Ratio ou TSR, lambda = omega * R / v)", "Le nombre de Reynolds mesurant la turbulence de l'écoulement (Re = rho * v * L / mu)", "Le nombre de Mach mesurant la compressibilité de l'air (M = v / c_s)", "Le nombre de Strouhal caractérisant l'échappement tourbillonnaire (St = f * L / v)"]],

  ["What active control system rotates the turbine blades along their longitudinal axes to regulate aerodynamic lift and protect against destructive storm winds?",
    ["Active blade pitch control", "Mechanical yaw heading control", "Pneumatic stall air-brake dampers", "Dynamic ballast water trimming"],
    "Quel système motorisé fait pivoter les pales autour de leur axe longitudinal pour moduler la portance et protéger l'éolienne en cas de tempête ?",
    ["Le contrôle actif du pas des pales (pitch control)", "Le système d'orientation de la nacelle face au vent (yaw control)", "Les volets pneumatiques de décrochage aérodynamique", "Le transfert dynamique de lest d'eau dans les pales"]],

  ["What electrical generator architecture, widely deployed in utility wind turbines, uses a wound rotor connected to the grid via a partial-scale frequency converter?",
    ["The Doubly-Fed Induction Generator (DFIG)", "The Squirrel-Cage Induction Generator (SCIG)", "The Brushed DC Permanent Magnet Commutator Dynamo", "The Single-Phase Shaded-Pole Split-Phase Alternator"],
    "Quelle génératrice électrique très répandue sur les éoliennes utilise un rotor bobiné relié au réseau via un convertisseur partiel ?",
    ["La génératrice asynchrone à double alimentation (GADA ou DFIG)", "La génératrice asynchrone à cage d'écureuil classique (SCIG)", "La dynamo à courant continu à balais et aimants permanents", "L'alternateur monophasé à bague de déphasage"],],

  ["What vertical-axis wind turbine (VAWT) design features curved aerodynamic blades resembling an eggbeater, operating independently of wind direction?",
    ["The Darrieus rotor vertical-axis wind turbine", "The Savonius drag-type bucket turbine", "The Wells bidirectional impulse turbine", "The Banki-Michell crossflow impulse rotor"],
    "Quelle éolienne à axe vertical possède des pales courbes profilées en forme de batteur à œufs, captant le vent sans orientation préalable ?",
    ["L'éolienne à axe vertical de type Darrieus", "Le rotor éolien différentiel de type Savonius", "La turbine bidirectionnelle auto-redressante de Wells", "Le rotor à flux traversant de Banki-Michell"]],

  ["What floating foundation concept for deep-water offshore wind consists of a tall, ballasted cylindrical hollow column with a deep center of gravity?",
    ["The spar-buoy floating foundation (such as Hywind)", "The tension-leg platform (TLP) with taut vertical mooring tethers", "The semi-submersible multi-column buoyant pontoon platform", "The fixed bottom-mounted monopile steel cylinder driven into seabed bedrock"],
    "Quel concept de flotteur pour l'éolien en mer profond est constitué d'une haute colonne cylindrique lestée à centre de gravité très bas ?",
    ["Le flotteur de type spar (comme sur le parc Hywind)", "La plate-forme à lignes tendues (TLP) ancrée verticalement", "La plate-forme semi-submersible à colonnes et pontons étanches", "Le monopieu métallique rigide battu dans le socle sous-marin"]],

  ["What metric measures the ratio of actual energy produced by a wind farm over a year relative to its maximum theoretical output running at full nameplate capacity?",
    ["The capacity factor (typically 30% to 50% for modern onshore and offshore farms)", "The Levelized Cost of Energy (LCOE in dollars per megawatt-hour)", "The thermodynamic exergy conversion factor", "The power factor (cosine of the electrical voltage-current phase angle)"],
    "Quel indicateur mesure le rapport entre l'énergie produite sur un an par un parc éolien et sa production théorique à puissance nominale continue ?",
    ["Le facteur de charge (généralement compris entre 30 % et 50 %)", "Le coût actualisé de l'énergie (LCOE en euros par mégawattheure)", "Le facteur d'efficacité exergétique thermodynamique", "Le facteur de puissance (cosinus de l'angle de déphasage phi)"]],

  ["What wake phenomenon causes downstream wind turbines in a wind farm array to experience lower wind speeds and elevated turbulence?",
    ["Turbine wake deficit and wake-induced fatigue loading", "Aerodynamic shockwave stall buffeting across high Mach number conditions", "Ground-effect boundary layer laminarization", "Atmospheric temperature inversion stagnation"],
    "Quel phénomène aérodynamique fait subir aux éoliennes situées en aval une baisse de vent et de fortes turbulences mécaniques ?",
    ["L'effet de sillage éolien (wake effect) et les charges de fatigue induites", "Le flottement de décrochage induit par des ondes de choc aérodynamiques transsoniques", "La laminarisation de la couche limite par effet de sol", "La stagnation de l'air par inversion thermique atmosphérique"]],

  // 51-60: Hydroelectric & Pumped Storage
  ["What physical equation calculates the theoretical hydraulic power P available from falling water through a hydroelectric dam?",
    ["P = eta * rho * g * Q * H (where eta is efficiency, rho is density, Q is discharge flow, and H is net head)", "P = 1/2 * m * v^2 * delta t (where m is the total displaced water mass, v is stream velocity, and delta t is the transit duration)", "P = rho * g * V^2 / 2 (where V is total reservoir volume)", "P = Q * delta p / (mu * L) (Poiseuille pipe friction dissipation power)"],
    "Quelle formule physique calcule la puissance hydraulique P disponible au droit d'une chute d'eau dans un barrage hydroélectrique ?",
    ["P = eta * rho * g * Q * H (eta étant le rendement, rho la masse volumique, Q le débit et H la hauteur de chute)", "P = 1/2 * m * v^2 * delta t (m représentant la masse d'eau déplacée, v la vitesse d'écoulement et delta t la durée de transit)", "P = rho * g * V^2 / 2 (V représentant le volume d'eau total de la retenue)", "P = Q * delta p / (mu * L) (dissipation par frottement visqueux de Poiseuille)"]],

  ["Which impulse hydraulic turbine uses spoon-shaped double hemispherical buckets struck by high-velocity water jets for high-head, low-flow sites?",
    ["The Pelton wheel turbine", "The Francis mixed-flow reaction turbine", "The Kaplan adjustable-blade propeller turbine", "The Archimedes screw gravity turbine"],
    "Quelle turbine à action utilise des augets profilés à double cuillère frappés par des jets d'eau à haute vitesse pour les hautes chutes ?",
    ["La turbine Pelton", "La turbine Francis à écoulement radial et axial", "La turbine Kaplan à pales orientables de type hélice", "La turbine à vis d'Archimède pour très basses chutes"]],

  ["Which reaction turbine, featuring curved radial guide vanes and an inward-to-axial runner, is the most widely installed hydraulic turbine in the world?",
    ["The Francis turbine", "The Pelton wheel turbine", "The Turgo impulse wheel turbine", "The Cross-flow Michell-Banki turbine"],
    "Quelle turbine à réaction, associant des aubes directrices radiales à une roue à sortie axiale, est la plus répandue dans le monde ?",
    ["La turbine Francis", "La turbine Pelton", "La turbine Turgo à jet incliné", "La turbine à flux traversant de Banki-Michell"]],

  ["Which axial-flow propeller turbine with adjustable runner blades and guide vanes is optimized for low-head, high-discharge river sites?",
    ["The Kaplan turbine", "The Pelton wheel turbine", "The Francis reaction turbine", "The Tesla boundary-layer friction disk turbine"],
    "Quelle turbine axiale à pales et directrices orientables est spécialement conçue pour les basses chutes à fort débit d'eau ?",
    ["La turbine Kaplan", "La turbine Pelton", "La turbine Francis", "La turbine à disques sans aubes de Tesla"]],

  ["What energy storage technology represents over 90 percent of global utility-scale grid electrical storage capacity, operating with 70–85% round-trip efficiency?",
    ["Pumped-Storage Hydroelectricity (PHES)", "Lithium-ion battery storage arrays", "Compressed Air Energy Storage (CAES) in underground salt caverns", "Flywheel kinetic energy storage rotors"],
    "Quelle technologie assure plus de 90 % de la capacité mondiale de stockage d'électricité sur le réseau avec un rendement en cycle de 70 à 85 % ?",
    ["Le stockage hydroélectrique par pompage (STEP ou PHES)", "Les parcs de stockage par batteries lithium-ion", "Le stockage d'énergie par air comprimé (CAES) en cavités salines", "Les volants d'inertie à rotors magnétiques sous vide"]],

  ["How does a pumped-storage hydroelectric facility (PHES) balance supply and demand on an electric power grid?",
    ["It pumps water uphill to a high reservoir using cheap off-peak surplus power, then releases it through turbines during peak demand", "It continuously boils reservoir water into steam to power geothermal turbines on the lower lake", "It absorbs grid surges by heating subterranean granite formations with electrical resistance banks", "It stores high-voltage direct current in giant submerged superconducting magnetic coils"],
    "Comment une station de transfert d'énergie par pompage (STEP) équilibre-t-elle l'offre et la demande sur le réseau électrique ?",
    ["Elle pompe l'eau vers un bassin supérieur aux heures creuses, puis turbine l'eau vers le bas aux heures de pointe", "Elle vaporise en continu l'eau de la retenue pour alimenter des turbines géothermiques", "Elle absorbe les surplus en chauffant des formations rocheuses par des résistances", "Elle stocke le courant continu dans des bobines supraconductrices immergées"]],

  ["What environmental challenge associated with large run-of-river and storage dams affects anadromous migratory fish populations like salmon?",
    ["Obstruction of upstream and downstream spawning migration routes, mitigated by fish ladders and trap-and-haul operations", "Excessive release of chlorinated biocides from cathodic corrosion prevention coatings", "Depletion of dissolved nitrogen in downstream water caused by cavitation vortex blades", "Complete boiling of tailrace waters caused by generator electromagnetic eddy losses"],
    "Quel impact écologique majeur des barrages fluviaux perturbe les poissons migrateurs anadromes comme les saumons ?",
    ["Le blocage des voies de montaison et de dévalaison, pallié par des passes à poissons", "Le rejet massif de biocides chlorés issus des revêtements anticorrosion des vannes", "L'épuisement de l'azote dissous à l'aval causé par les tourbillons de cavitation", "L'ébullition des eaux de fuite sous l'effet des pertes par courants de Foucault"]],

  ["What type of low-impact hydroelectric installation generates power from natural river flow without constructing a large water-impounding reservoir?",
    ["A run-of-river hydroelectric facility", "A seasonal high-head storage reservoir dam", "A pumped-storage closed-loop facility", "A marine tidal barrage estuary scheme"],
    "Quel aménagement hydroélectrique turbinent le débit naturel d'un cours d'eau sans nécessiter de vaste retenue de stockage ?",
    ["Une centrale hydroélectrique au fil de l'eau", "Un barrage de retenue saisonnier à haute chute", "Une installation fermée de pompage-turbinage", "Une usine marémotrice fermant un estuaire"]],

  ["What massive hydroelectric plant, located on the Yangtze River in Hubei, China, is the world's largest power station by installed capacity (22.5 GW)?",
    ["The Three Gorges Dam", "The Itaipu Dam", "The Hoover Dam", "The Grand Coulee Dam"],
    "Quelle centrale hydroélectrique sur le Yangtsé en Chine est la plus puissante au monde avec 22,5 gigawatts de capacité installée ?",
    ["Le barrage des Trois-Gorges", "Le barrage d'Itaipu", "Le barrage Hoover", "Le barrage de Grand Coulee"]],

  ["What biogenic greenhouse gas can be emitted by tropical hydroelectric reservoirs during their first decades due to flooded decomposing vegetation?",
    ["Methane (CH4), generated by anaerobic microbial decomposition in anoxic bottom waters", "Nitrous oxide (N2O), synthesized by aerobic nitrifying bacteria in surface layers", "Sulfur hexafluoride (SF6), outgassing from submerged volcanic basalt fissures", "Chlorofluorocarbons (CFCs), synthesized through solar UV degradation of lignin"],
    "Quel gaz à effet de serre peut être émis par les retenues hydroélectriques tropicales lors de la décomposition des forêts ennoyées ?",
    ["Le méthane (CH4), produit par la décomposition anaérobie dans les eaux profondes anoxiques", "Le protoxyde d'azote (N2O), synthétisé par des bactéries aérobies de surface", "L'hexafluorure de soufre (SF6), dégazé par des failles basaltiques volcaniques", "Les chlorofluorocarbures (CFC), issus de la dégradation photochimique du bois"]],

  // 61-70: Geothermal, Ocean & Tidal Energy
  ["What type of geothermal power plant is deployed when the geothermal resource produces naturally pressurized, dry superheated steam (>150°C)?",
    ["Dry steam geothermal plants, which direct subterranean steam straight into a steam turbine", "Binary cycle power plants, using secondary low-boiling hydrocarbon working fluids", "Flash steam plants, where high-pressure brine flashes into vapor across flash tanks", "Enhanced Geothermal Systems (EGS), requiring hydraulic fracturing of dry bedrock"],
    "Quel type de centrale géothermique est installé lorsque le réservoir profond produit naturellement de la vapeur sèche (>150 °C) ?",
    ["Les centrales à vapeur sèche, dirigeant la vapeur du sous-sol directement sur la turbine", "Les centrales à cycle binaire, utilisant un fluide de travail organique à bas point d'ébullition", "Les centrales à détente éclair (flash), où de la saumure chaude se vaporise en cuve", "Les systèmes géothermiques stimulés (EGS), nécessitant la fracturation hydraulique"]],

  ["What type of geothermal plant is required for moderate-temperature resources (100°C to 150°C), using an Organic Rankine Cycle (ORC) with isobutane or pentane?",
    ["A binary cycle geothermal plant", "A single-flash geothermal plant", "A double-flash geothermal plant", "A supercritical dry steam condensing plant"],
    "Quel type de centrale géothermique exploite les ressources de moyenne température (100-150 °C) via un cycle de Rankine organique (ORC) ?",
    ["Une centrale géothermique à cycle binaire", "Une centrale géothermique à simple détente éclair", "Une centrale géothermique à double détente éclair", "Une centrale à condensation directe de vapeur sèche"]],

  ["What pioneering geothermal technique creates artificial permeability in deep, hot, impermeable basement rock by injecting high-pressure water?",
    ["Enhanced Geothermal Systems (EGS or engineered geothermal)", "Supercritical volcanic magma tapping", "Open-loop hydrothermal aquifer pumping", "Shallow ground-source heat pump drilling"],
    "Quelle technologie géothermique crée une perméabilité artificielle dans des roches chaudes et sèches profondes en injectant de l'eau sous pression ?",
    ["Les systèmes géothermiques stimulés (EGS)", "Le forage magmatique volcanique supercritique", "Le pompage direct en nappe hydrothermale libre", "La géothermie de surface sur sonde verticale pour pompe à chaleur"]],

  ["Which island nation generates approximately 25% of its electricity and 90% of its space heating from abundant geothermal energy?",
    ["Iceland", "New Zealand", "The Philippines", "Indonesia"],
    "Quelle nation insulaire produit environ 25 % de son électricité et 90 % de son chauffage urbain grâce à la géothermie ?",
    ["L'Islande", "La Nouvelle-Zélande", "Les Philippines", "L'Indonésie"]],

  ["Which historic marine power station, built across the Rance River estuary in Brittany in 1966, was the world's first commercial tidal barrage plant?",
    ["The Rance Tidal Power Station (Usine marémotrice de la Rance)", "The Sihwa Lake Tidal Power Station in South Korea", "The Annapolis Royal Generating Station in Nova Scotia", "The Kislaya Guba experimental tidal station in Russia"],
    "Quelle usine marémotrice historique inaugurée en Bretagne en 1966 sur l'estuaire de la Rance fut la première installation commerciale de ce type ?",
    ["L'usine marémotrice de la Rance", "La centrale marémotrice du lac Sihwa en Corée du Sud", "La centrale d'Annapolis Royal en Nouvelle-Écosse", "La centrale marémotrice pilote de Kislaya Gouba en Russie"]],

  ["What type of tidal energy converter operates underwater like a submerged wind turbine, extracting kinetic energy directly from fast tidal currents?",
    ["A tidal stream turbine (marine current turbine)", "A tidal range barrage with bulb turbines", "An oscillating water column breakwater", "A coastal wave attenuator Pelamis snake"],
    "Quel dispositif marémoteur fonctionne sous l'eau comme une éolienne immergée pour capter l'énergie cinétique des courants de marée ?",
    ["Une hydrolienne (turbine sous-marine à courant de marée)", "Un barrage marémoteur d'estuaire à turbines bulbes", "Une colonne d'eau oscillante intégrée dans une digue", "Un serpent de mer atténuateur de houle articulé"]],

  ["What wave energy converter design traps an air pocket inside a partially submerged chamber, driving a bidirectional Wells turbine as waves rise and fall?",
    ["An Oscillating Water Column (OWC)", "A point absorber floating buoy", "An overtopping wave reservoir ramp", "A submerged bottom-hinged oscillating flap"],
    "Quel récupérateur d'énergie des vagues emprisonne une poche d'air au-dessus de la houle pour actionner une turbine Wells auto-redressante ?",
    ["La colonne d'eau oscillante (OWC)", "La bouée flottante ponctuelle à absorption d'ondes", "Le réservoir côtier de déferlement par franchissement", "Le volet oscillant sous-marin articulé au fond de l'eau"]],

  ["What unique aerodynamic property allows the Wells turbine to rotate continuously in a single direction regardless of whether air flows inward or outward?",
    ["Symmetrical un-cambered airfoils aligned perpendicular to the bidirectional reversing air flow", "Variable-pitch motor drives that flip blades 180 degrees at each wave crest", "Mechanical ratchet clutches that decouple the rotor during negative exhalation strokes", "Flexible silicone vanes that fold flat against the shaft during reverse airflow"],
    "Quelle caractéristique aérodynamique permet à la turbine Wells de tourner toujours dans le même sens quel que soit le sens du flux d'air ?",
    ["Des profils d'ailes symétriques non cambrés disposés perpendiculairement au flux d'air bidirectionnel", "Des servomoteurs retournant chaque pale de 180 degrés à chaque passage de vague", "Des embrayages à cliquets mécaniques débrayant l'arbre lors de la descente d'eau", "Des ailettes souples en silicone s'aplatissant le long du moyeu lors de l'aspiration"]],

  ["What ocean energy conversion process exploits the temperature gradient between warm tropical surface water (~25°C) and cold deep ocean water (~5°C at 1000 m)?",
    ["Ocean Thermal Energy Conversion (OTEC)", "Salinity Gradient Osmotic Power (PRO)", "Submarine Geothermal Hydrothermal Vents", "Marine microbial benthic fuel cell generation"],
    "Quel procédé marin exploite la différence de température entre les eaux de surface tropicales (~25 °C) et les eaux abyssales profondes (~5 °C à 1 000 m) ?",
    ["L'énergie thermique des mers (ETM ou OTEC)", "L'énergie osmotique par gradient de salinité (PRO)", "La géothermie sous-marine sur fumeurs hydrothermaux", "La pile à combustible benthique microbienne marine"]],

  ["What thermodynamic limitation governs Ocean Thermal Energy Conversion (OTEC) plants operating across a 20°C temperature differential?",
    ["A very low maximum theoretical Carnot efficiency of approximately six to seven percent", "The spontaneous cavitation of cold deep seawater when pressurized by intake pumps", "The rapid freezing of working fluid pipes caused by deep ocean hydrostatic pressure", "The complete absence of dissolved oxygen needed to combust working fluid gases"],
    "Quelle contrainte thermodynamique limite le rendement des centrales thermiques des mers (ETM) fonctionnant sous 20 °C d'écart de température ?",
    ["Un rendement théorique maximal de Carnot très faible, de l'ordre de 6 à 7 % seulement", "La cavitation spontanée de l'eau profonde sous l'action des pompes d'aspiration", "Le gel instantané des conduites du fluide de travail sous la pression hydrostatique", "L'absence totale d'oxygène dissous requis pour enflammer le fluide moteur"]],

  // 71-80: Bioenergy, Biofuels & Anaerobic Digestion
  ["What biological process converts organic waste and manure in an oxygen-free environment into renewable biogas consisting primarily of methane and carbon dioxide?",
    ["Anaerobic digestion (methanogenesis mediated by archaea)", "Aerobic thermophilic composting by actinomycetes", "High-temperature flash pyrolysis in inert gas chambers", "Enzymatic fungal lignification of structural cellulose"],
    "Quel procédé biologique transforme des matières organiques en milieu anoxique en biogaz riche en méthane et dioxyde de carbone ?",
    ["La méthanisation (digestion anaérobie médiée par des archées)", "Le compostage thermophile aérobie par des actinomycètes", "La pyrolyse éclair à haute température sous gaz inerte", "La lignification enzymatique fongique de la cellulose"]],

  ["What four sequential biochemical stages characterize anaerobic digestion in an industrial biogas digester?",
    ["Hydrolysis, acidogenesis, acetogenesis, and methanogenesis", "Glycolysis, the Krebs cycle, oxidative phosphorylation, and fermentation", "Proteolysis, lipolysis, beta-oxidation, and transamination", "Combustion, gasification, Fischer-Tropsch synthesis, and hydrocracking"],
    "Quelles sont les quatre étapes biochimiques séquentielles de la digestion anaérobie dans un méthaniseur ?",
    ["L'hydrolyse, l'acidogenèse, l'acétogenèse et la méthanogenèse", "La glycolyse, le cycle de Krebs, la phosphorylation oxydative et la fermentation", "La protéolyse, la lipolyse, la bêta-oxydation et la transamination", "La combustion, la gazéification, la synthèse Fischer-Tropsch et l'hydrocraquage"]],

  ["What chemical reaction converts vegetable oils and animal fats (triglycerides) with methanol into biodiesel (fatty acid methyl esters, or FAME)?",
    ["Transesterification catalyzed by a base (such as sodium hydroxide or potassium hydroxide)", "Catalytic hydrogenation of carbon-carbon double bonds over a nickel catalyst", "Acid-catalyzed Fischer esterification of free carboxylic acids with ethanol", "Steam reforming of long-chain hydrocarbons over supported platinum catalysts"],
    "Quelle réaction chimique transforme les triglycérides d'huiles végétales avec du méthanol en biodiesel (esters méthyliques d'acides gras ou EMAG) ?",
    ["La transestérification catalysée par une base forte (hydroxyde de sodium ou de potassium)", "L'hydrogénation catalytique des doubles liaisons carbone-carbone sur nickel", "L'estérification acide de Fischer des acides carboxyliques libres avec l'éthanol", "Le vaporeformage des chaînes carbonées lourdes sur catalyseur au platine"]],

  ["What byproduct of the biodiesel transesterification reaction is refined for use in pharmaceuticals, cosmetics, and industrial chemicals?",
    ["Glycerol (glycerin)", "Methanol", "Urea", "Acetone"],
    "Quel coproduit majeur issu de la transestérification du biodiesel est purifié pour la pharmacie et les cosmétiques ?",
    ["Le glycérol (glycérine)", "Le méthanol", "L'urée", "L'acétone"]],

  ["What advanced biofuel is produced from non-food agricultural residues and forestry waste through the enzymatic breakdown of complex lignocellulose?",
    ["Cellulosic ethanol (second-generation biofuel)", "First-generation corn starch ethanol", "First-generation sugarcane molasses ethanol", "Synthetic coal-to-liquid Fischer-Tropsch gasoline"],
    "Quel biocarburant de seconde génération est obtenu par hydrolyse enzymatique de résidus agricoles et de bois lignocellulosique ?",
    ["L'éthanol cellulosique (biocarburant de 2e génération)", "Le bioéthanol de 1re génération issu de l'amidon de maïs", "Le bioéthanol de 1re génération issu des mélasses de canne", "L'essence synthétique de conversion de charbon par Fischer-Tropsch"]],

  ["What three major biopolymers compose the structural cell walls of lignocellulosic plant biomass?",
    ["Cellulose, hemicellulose, and lignin", "Starch, amylopectin, and glycogen", "Collagen, elastin, and keratin", "Chitin, chitosan, and hyaluronic acid"],
    "Quels sont les trois biopolymères majeurs constituant les parois cellulaires de la biomasse végétale lignocellulosique ?",
    ["La cellulose, l'hémicellulose et la lignine", "L'amidon, l'amylopectine et le glycogène", "Le collagène, l'élastine et la kératine", "La chitine, le chitosane et l'acide hyaluronique"]],

  ["What thermochemical conversion process heats dry biomass in an oxygen-deprived environment at ~500°C to produce liquid bio-oil, biochar, and syngas?",
    ["Fast pyrolysis", "Complete hydrothermal gasification", "Direct atmospheric incineration", "Supercritical transesterification"],
    "Quel procédé thermochimique chauffe la biomasse sèche sans oxygène vers 500 °C pour produire de la bio-huile, du biochar et du gaz de synthèse ?",
    ["La pyrolyse rapide (ou pyrolyse éclair)", "La gazéification hydrothermale intégrale", "L'incinération directe en chaudière atmosphérique", "La transestérification supercritique sans solvant"]],

  ["What porous carbonaceous material, produced by the slow pyrolysis of biomass, improves agricultural soil water retention and sequesters carbon for centuries?",
    ["Biochar", "Activated petroleum coke", "Carbon black soot", "Graphitized anthracite"],
    "Quel matériau carboné poreux issu de la pyrolyse lente de biomasse amende les sols et séquestre le carbone pendant des siècles ?",
    ["Le biochar (charbon végétal à usage agronomique)", "Le coke de pétrole activé", "Le noir de carbone issu d'hydrocarbures", "L'anthracite graphitisé broyé"]],

  ["What synthetic aviation fuel (SAF) production pathway converts synthesis gas (CO and H2) derived from gasified biomass into synthetic paraffinic kerosene?",
    ["The Fischer-Tropsch (FT-SPK) synthesis pathway", "The transesterification of animal tallow with methanol", "The direct catalytic cracking of sugarcane ethanol into ethylene", "The anaerobic fermentation of municipal sewage sludge"],
    "Quelle voie de synthèse de carburant d'aviation durable (SAF) convertit le gaz de synthèse (CO et H2) issu de biomasse en kérosène ?",
    ["La voie de synthèse Fischer-Tropsch (FT-SPK)", "La transestérification des graisses animales par le méthanol", "Le craquage catalytique de l'éthanol de canne en éthylène", "La fermentation anaérobie des boues de stations d'épuration"]],

  ["What purified gas, produced by removing carbon dioxide, water vapor, and hydrogen sulfide from raw biogas, can be injected into the natural gas grid?",
    ["Biomethane (renewable natural gas, or RNG)", "Synthesis gas (syngas)", "Town gas (coal gas)", "Liquefied petroleum gas (LPG)"],
    "Quel gaz purifié, obtenu en retirant le CO2, l'eau et l'H2S du biogaz brut, peut être injecté directement dans le réseau de gaz naturel ?",
    ["Le biométhane (gaz naturel renouvelable)", "Le gaz de synthèse (syngas)", "Le gaz de ville historique de houille", "Le gaz de pétrole liquéfié (GPL)"]],

  // 81-90: Clean Hydrogen & Water Electrolysis
  ["What electrochemical technology splits water into hydrogen and oxygen gas using renewable electricity without emitting greenhouse gases?",
    ["Water electrolysis (producing green hydrogen)", "Steam methane reforming of fossil natural gas (SMR)", "Coal autothermal gasification with water quenching", "Catalytic partial oxidation of crude heavy fuel oil"],
    "Quelle technologie électrochimique scinde l'eau en hydrogène et oxygène grâce à de l'électricité renouvelable sans émissions ?",
    ["L'électrolyse de l'eau (produisant de l'hydrogène vert)", "Le vaporeformage de gaz naturel fossile à la vapeur d'eau (SMR)", "La gazéification autothermique de charbon par trempe à l'eau", "L'oxydation partielle catalytique de fioul lourd résiduel"]],

  ["What color classification designates hydrogen produced via fossil gas steam methane reforming coupled with carbon capture and storage (CCS)?",
    ["Blue hydrogen", "Green hydrogen", "Grey hydrogen", "Pink hydrogen"],
    "Quelle dénomination désigne l'hydrogène produit à partir de gaz naturel fossile dont le CO2 émis est capté et séquestré (CCS) ?",
    ["L'hydrogène bleu", "L'hydrogène vert", "L'hydrogène gris", "L'hydrogène rose"]],

  ["Which commercial water electrolyzer technology utilizes a liquid potassium hydroxide (KOH) electrolyte and a porous diaphragm separator?",
    ["Alkaline water electrolysis (AEL)", "Proton Exchange Membrane electrolysis (PEM)", "Solid Oxide Electrolysis Cells (SOEC)", "Anion Exchange Membrane electrolysis (AEM)"],
    "Quelle technologie d'électrolyseur utilise un électrolyte liquide d'hydroxyde de potassium (KOH) et un diaphragme poreux ?",
    ["L'électrolyse alcaline de l'eau (AEL)", "L'électrolyse à membrane échangeuse de protons (PEM)", "L'électrolyse à oxyde solide à haute température (SOEC)", "L'électrolyse à membrane échangeuse d'anions (AEM)"]],

  ["Which water electrolysis technology uses a solid sulfonated fluoropolymer membrane (like Nafion) and noble metal catalysts (platinum and iridium)?",
    ["Proton Exchange Membrane (PEM) water electrolysis", "Alkaline water electrolysis with nickel mesh electrodes", "Molten carbonate molten salt electrolysis", "Solid state lithium superionic conductor electrolysis"],
    "Quel type d'électrolyseur emploie une membrane polymère solide perfluorée (Nafion) et des catalyseurs nobles (platine et iridium) ?",
    ["L'électrolyse à membrane échangeuse de protons (PEM)", "L'électrolyse alcaline sur électrodes en mousse de nickel", "L'électrolyse en carbonates fondus à haute température", "L'électrolyse sur conducteur superionique au lithium"]],

  ["Why is PEM water electrolysis uniquely advantageous for direct coupling with variable wind and solar photovoltaic power sources?",
    ["It responds dynamically within seconds to power fluctuations and operates across a wide turn-down ratio without degradation", "It requires zero electrical input energy because electrochemical reactions are endothermic", "It completely eliminates the requirement for purified deionized feed water", "It generates solid metallic hydride ingots directly at the cathode terminal"],
    "Pourquoi l'électrolyse PEM est-elle particulièrement adaptée au couplage direct avec les énergies solaire et éolienne variables ?",
    ["Elle réagit en quelques secondes aux fluctuations de puissance et tolère de fortes variations de charge", "Elle ne consomme aucune électricité car la réaction est spontanément endothermique", "Elle fonctionne directement avec de l'eau de mer sans aucun dessalement préalable", "Elle produit directement des lingots d'hydrures métalliques solides à la cathode"]],

  ["What high-temperature water electrolysis technology operates between 700°C and 850°C using ceramic yttria-stabilized zirconia (YSZ) electrolytes?",
    ["Solid Oxide Electrolyzer Cells (SOEC)", "Alkaline diaphragm electrolyzers", "Phosphoric acid electrolyte cells", "Microbial electrolysis bioreactors"],
    "Quelle technologie d'électrolyse à haute température fonctionne entre 700 °C et 850 °C sur céramique de zircone stabilisée à l'yttrium (YSZ) ?",
    ["L'électrolyse à oxyde solide (SOEC)", "L'électrolyse alcaline à diaphragme poreux", "La cellule à électrolyte d'acide phosphorique", "Le bioréacteur d'électrolyse microbienne"]],

  ["Why do Solid Oxide Electrolyzer Cells (SOEC) achieve higher electrical efficiency than low-temperature alkaline or PEM electrolyzers?",
    ["High operating temperatures supply thermal energy to displace part of the electricity required for Gibbs free energy of reaction", "High temperatures completely eliminate the second law of thermodynamics constraints", "Ceramic zirconia acts as a superconductor carrying unlimited current densities", "Water molecules undergo spontaneous nuclear transmutation into deuterium gas"],
    "Pourquoi les électrolyseurs à oxyde solide (SOEC) offrent-ils un meilleur rendement électrique que les systèmes basse température ?",
    ["La chaleur fournie remplace une partie de l'électricité requise pour franchir l'énergie libre de Gibbs", "Les hautes températures suppriment totalement les contraintes du second principe thermodynamique", "La zircone céramique devient supraconductrice et annule toute résistance électrique", "Les molécules d'eau se transmutent spontanément en deutérium gazeux sous l'effet thermique"]],

  ["What physical technology stores hydrogen at high volumetric energy density for heavy-duty fuel cell transport vehicles at pressures of 350 to 700 bar?",
    ["Type IV carbon-fiber composite pressure vessels with high-density polymer liners", "Open unlined underground limestone rock caverns at atmospheric pressure", "Welded thin-walled structural aluminum tanks operating at room pressure", "Lead-lined low-pressure steel drums sealed with vulcanized rubber gaskets"],
    "Quelle technologie stocke l'hydrogène à bord des véhicules de transport lourd à pile à combustible sous 350 à 700 bars ?",
    ["Les réservoirs composites de type IV en fibre de carbone avec liner en polymère haute densité", "Les cavernes rocheuses calcaires ouvertes et ventilées à pression atmosphérique", "Les cuves mécano-soudées en tôle fine d'aluminium à basse pression", "Les fûts en acier doublés de plomb scellés par des joints en caoutchouc"]],

  ["What cryogenic liquid state condition is required to liquefy hydrogen at normal atmospheric pressure for bulk intercontinental transport?",
    ["Cooling to minus 253 degrees Celsius (20 Kelvin) in vacuum-insulated cryotanks", "Cooling to minus 78 degrees Celsius (the sublimation point of dry ice)", "Cooling to zero degrees Celsius under moderate mechanical agitation", "Cooling to minus 273.15 degrees Celsius (absolute zero) using laser cooling"],
    "Quelle condition cryogénique extrême est requise pour liquéfier l'hydrogène à pression atmosphérique en vue du transport maritime ?",
    ["Un refroidissement à -253 degrés Celsius (20 Kelvin) dans des cuves isolées sous vide", "Un refroidissement à -78 degrés Celsius correspondant à la carboglace", "Un refroidissement à zéro degré Celsius sous agitation mécanique continue", "Un refroidissement à -273,15 degrés Celsius (zéro absolu) par laser"]],

  ["What chemical hydrogen carrier, synthesized by reacting green hydrogen with nitrogen (Haber-Bosch process), is easily liquefied at -33°C for global shipping?",
    ["Green ammonia (NH3)", "Green methanol (CH3OH)", "Formic acid (HCOOH)", "Methylcyclohexane (MCH)"],
    "Quel vecteur d'hydrogène décarboné, synthétisé par réaction de l'hydrogène vert et de l'azote (Haber-Bosch), se liquéfie à -33 °C ?",
    ["L'ammoniac vert (NH3)", "Le méthanol vert (CH3OH)", "L'acide formique (HCOOH)", "Le méthylcyclohexane (MCH)"]],

  // 91-100: Grid Integration, Storage & Energy Economics
  ["What famous daily electrical net load curve, named after a waterfowl, illustrates midday solar overgeneration followed by a steep evening ramp in California?",
    ["The Duck Curve, showing deep midday valleys and sharp sunset ramping requirements", "The Swan Neck curve, depicting steady baseload nuclear generation profiles", "The Eagle Wing curve, modeling stochastic offshore wind squall generation", "The Heron Peak curve, measuring seasonal winter heating electrical surges"],
    "Quelle courbe de charge nette électrique en forme de volatile illustre le creux solaire de midi et la violente rampe du soir en Californie ?",
    ["La courbe en canard (Duck Curve), montrant le creux méridien et la forte rampe au coucher du soleil", "La courbe en cou de cygne, modélisant la production nucléaire constante en base", "La courbe en aile d'aigle, illustrant les rafales de vent en mer", "La courbe en héron, mesurant les pointes hivernales de chauffage électrique"]],

  ["What lithium-ion battery chemistry, offering superior thermal stability and long cycle life without cobalt, dominates utility-scale BESS installations?",
    ["Lithium Iron Phosphate (LFP or LiFePO4)", "Lithium Cobalt Oxide (LCO)", "Lithium Nickel Manganese Cobalt Oxide (NMC 111)", "Lithium Manganese Oxide (LMO)"],
    "Quelle chimie de batterie lithium-ion, sans cobalt et dotée d'une grande stabilité thermique, s'impose dans le stockage stationnaire réseau ?",
    ["Le phosphate de fer lithié (LFP ou LiFePO4)", "L'oxyde de cobalt et de lithium (LCO)", "L'oxyde de nickel-manganèse-cobalt (NMC 111)", "L'oxyde de manganèse et de lithium (LMO)"]],

  ["What grid-scale energy storage technology pumps liquid electrolytes through an electrochemical cell stack from separate external electrolyte storage tanks?",
    ["Vanadium redox flow batteries (VRFB)", "Solid-state sodium-nickel chloride batteries", "Sealed valve-regulated lead-acid batteries", "Nickel-cadmium flooded vented cell batteries"],
    "Quelle technologie de stockage stationnaire fait circuler des électrolytes liquides depuis des réservoirs externes à travers un empilement de cellules ?",
    ["Les batteries à flux redox au vanadium (VRFB)", "Les batteries sodium-chlorure de nickel à électrolyte solide", "Les batteries plomb-acide étanches à régulation par soupape", "Les batteries ouvertes au nickel-cadmium à électrolyte liquide"]],

  ["What metric represents the total lifecycle cost of building, operating, and fueling a power generating plant divided by its total lifetime energy output?",
    ["The Levelized Cost of Electricity (LCOE, expressed in dollars or euros per megawatt-hour)", "The Return on Equity (ROE expressed in annual compound percentage points)", "The Net Present Value (NPV expressed in total cumulative discount currency)", "The Internal Rate of Return (IRR calculated from variable salvage values)"],
    "Quel indicateur économique divise le coût global du cycle de vie d'une centrale par la totalité de l'énergie produite sur sa durée de vie ?",
    ["Le coût actualisé de l'électricité (LCOE, exprimé en euros ou dollars par MWh)", "Le rendement des capitaux propres (ROE exprimé en pourcentage annuel)", "La valeur actuelle nette (VAN exprimée en monnaie actualisée cumulée)", "Le taux de rentabilité interne (TRI calculé sur la valeur résiduelle)"]],

  ["What grid operator intervention intentionally reduces or disconnects renewable power generation to prevent transmission line overloading or severe oversupply?",
    ["Curtailment", "Spinning reserve dispatch", "Dynamic black start cranking", "Voltage unbalance mitigation"],
    "Quelle mesure d'un gestionnaire de réseau limite ou interrompt délibérément la production d'énergie renouvelable pour éviter la surcharge des lignes ?",
    ["L'écrêtement (ou effacement/curtailment)", "L'appel de puissance de réserve tournante", "Le démarrage autonome sur réseau noir (black start)", "La correction dynamique des déséquilibres de phase"]],

  ["What intelligent digital electrical network uses bi-directional sensors, smart meters, and automated controls to balance distributed renewable generation?",
    ["A Smart Grid", "A radial rural distribution feeder", "An unmonitored passive sub-transmission loop", "An isolated point-to-point analog telegraph grid"],
    "Quel réseau électrique intelligent intègre des capteurs bidirectionnels et des commandes automatisées pour intégrer les énergies renouvelables ?",
    ["Un réseau électrique intelligent (Smart Grid)", "Un départ radial classique de distribution rurale", "Une boucle de sous-répartition analogique non surveillée", "Un réseau télégraphique point à point à signaux analogiques"]],

  ["What localized, self-contained energy system comprises distributed generation, storage, and loads, capable of islanding from the central main grid during outages?",
    ["A microgrid", "A high-voltage direct-current (HVDC) transmission link", "A central thermal dispatch power block", "A national transmission interconnect substation"],
    "Quel réseau énergétique local et autonome associant production, stockage et consommation peut s'îloter du réseau principal en cas de panne ?",
    ["Un microréseau (microgrid)", "Une liaison de transport à courant continu haute tension (HVDC)", "Un bloc central thermique de production pilotable", "Un poste de transformation d'interconnexion régionale"]],

  ["What high-efficiency transmission technology utilizes underground or subsea cables to transfer gigawatts of remote offshore renewable energy over thousands of kilometers?",
    ["High-Voltage Direct Current (HVDC) transmission using voltage source converters (VSC)", "High-Voltage Alternating Current (HVAC) overhead three-phase transmission lines", "Low-voltage single-phase domestic copper distribution feeder cables", "Open-air microwave wireless electromagnetic transmission towers"],
    "Quelle technologie de transport d'électricité transporte des gigawatts d'énergie marine sur des milliers de kilomètres avec un minimum de pertes ?",
    ["Le transport en courant continu haute tension (HVDC) à convertisseurs VSC", "Les lignes aériennes triphasées en courant alternatif haute tension (HVAC)", "Les câbles de distribution basse tension monophasés en cuivre", "Les faisceaux hertziens de transport sans fil par micro-ondes"]],

  ["What operational capability allows a renewable energy facility or battery storage installation to restart an entire electrical grid from a total blackout without external power?",
    ["Black start capability", "Frequency droop response", "Reactive power voltage support", "Synchronous inertia contribution"],
    "Quelle capacité permet à une installation de stockage ou de production renouvelable de relancer le réseau électrique après un black-out sans aide extérieure ?",
    ["La capacité de démarrage sur réseau noir (black start)", "La réponse en statisme de régulation de fréquence", "Le soutien en tension par injection de puissance réactive", "L'apport d'inertie mécanique synchrone naturelle"]],

  ["What synthetic inertia technology uses fast-responding power electronic inverters and battery energy storage to mimic the rotational inertia of traditional synchronous turbines?",
    ["Grid-forming inverters (virtual synchronous machines)", "Passive diode bridge rectifiers without software control", "Thyristor-controlled series capacitor banks", "Static VAR compensators wired to shunt induction reactors"],
    "Quelle technologie d'onduleurs de pointe et de stockage par batterie simule l'inertie mécanique tournante des turbines synchrones traditionnelles ?",
    ["Les onduleurs formateurs de réseau (grid-forming ou machines synchrones virtuelles)", "Les ponts redresseurs à diodes passives sans contrôle logiciel", "Les bancs de condensateurs série pilotés par thyristors", "Les compensateurs statiques d'énergie réactive shunt à inductances"]]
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
  name: 'Renewable Energy & Photovoltaics',
  nameFr: 'Énergies Renouvelables et Photovoltaïque',
  slug: SLUG,
  category: 'science',
  tags: ['energy', 'physics'],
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

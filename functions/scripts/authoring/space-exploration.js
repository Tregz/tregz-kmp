const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'space-exploration-missions-and-probes';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Section 1: Robotic Outer Planets Explorers (15 questions) ---
  ["Which phonograph record containing sounds, images, and cultural greetings from Earth was carried aboard both Voyager spacecraft?",
    ["The Golden Record", "The Pioneer Plaque", "The Arecibo Message", "The Rosetta Disk"],
    "Quel disque phonographique contenant des sons, des images et des salutations de la Terre a été embarqué à bord des deux sondes Voyager ?",
    ["Le disque d'or", "La plaque de Pioneer", "Le message d'Arecibo", "Le disque de Rosetta"]],

  ["What boundary marking the outer limit of the Sun's solar wind bubble did Voyager 1 cross in August 2012 to enter interstellar space?",
    ["The heliopause", "The termination shock", "The Kuiper cliff", "The bow shock"],
    "Quelle frontière marquant la limite de la bulle de vent solaire la sonde Voyager 1 a-t-elle franchie en août 2012 pour entrer dans l'espace interstellaire ?",
    ["L'héliopause", "Le choc de terminaison", "La falaise de Kuiper", "L'onde de choc"]],

  ["Which robotic spacecraft remains the only probe to have conducted close flybys of both ice giants, Uranus and Neptune?",
    ["Voyager 2", "Pioneer 10", "New Horizons", "Voyager 1"],
    "Quel engin spatial robotisé reste à ce jour l'unique sonde à avoir survolé les deux géantes de glace, Uranus et Neptune ?",
    ["La sonde Voyager 2", "La sonde Pioneer 10", "La sonde New Horizons", "La sonde Voyager 1"]],

  ["What visual message designed by Carl Sagan and Frank Drake was attached to the Pioneer 10 and 11 spacecraft?",
    ["A gold-anodised aluminium plaque", "A recorded gold phonograph record", "A digital silicon storage wafer", "A laser-etched quartz glass prism"],
    "Quel message visuel conçu par Carl Sagan et Frank Drake a été fixé sur le châssis des sondes Pioneer 10 et 11 ?",
    ["Une plaque en aluminium anodisé d'or", "Un disque phonographique en or", "Une plaquette numérique en silicium", "Un prisme en quartz gravé au laser"]],

  ["Which NASA mission released a dedicated atmospheric probe in 1995 that directly sampled the atmosphere of Jupiter?",
    ["The Galileo mission", "The Cassini-Huygens mission", "The Juno mission", "The Pioneer Venus mission"],
    "Quelle mission de la NASA a largué en 1995 une sonde atmosphérique dédiée ayant échantillonné directement l'atmosphère de Jupiter ?",
    ["La mission Galileo", "La mission Cassini-Huygens", "La mission Juno", "La mission Pioneer Venus"]],

  ["Which Jovian moon did the Galileo spacecraft discover strong magnetic and geological evidence of harbouring a subsurface liquid ocean?",
    ["Europa", "Ganymede", "Callisto", "Io"],
    "Sur quelle lune de Jupiter la sonde Galileo a-t-elle découvert des preuves magnétiques et géologiques d'un vaste océan d'eau liquide sous la glace ?",
    ["Europe", "Ganymède", "Callisto", "Io"]],

  ["Which flagship orbital mission explored Saturn, its rings, and its complex family of moons from 2004 to 2017?",
    ["The Cassini-Huygens mission", "The Galileo mission", "The New Horizons mission", "The Magellan mission"],
    "Quelle grande mission orbitale a exploré Saturne, son système d'anneaux et ses nombreuses lunes entre 2004 et 2017 ?",
    ["La mission Cassini-Huygens", "La mission Galileo", "La mission New Horizons", "La mission Magellan"]],

  ["On which celestial body did ESA's Huygens probe accomplish the first soft landing in the outer Solar System in January 2005?",
    ["Titan", "Enceladus", "Triton", "Mimas"],
    "Sur quel corps céleste la sonde européenne Huygens a-t-elle accompli le premier atterrissage réussi dans le système solaire externe en janvier 2005 ?",
    ["Titan", "Encelade", "Triton", "Mimas"]],

  ["What spectacular geological phenomenon did the Cassini spacecraft discover erupting from fractures near the south pole of Enceladus?",
    ["Cryovolcanic geysers of water ice and simple organics", "Active molten basaltic lava flows flooding impact basins", "High-velocity explosive fountains of liquid methane", "Violent geysers of concentrated sulfurous acids"],
    "Quel phénomène géologique spectaculaire la sonde Cassini a-t-elle découvert jaillissant des fractures du pôle sud d'Encelade ?",
    ["Des geysers cryovolcaniques de glace d'eau et de molécules organiques", "Des coulées de lave basaltique active inondant les bassins d'impact", "Des fontaines explosives d'hydrocarbures et de méthane liquide", "Des geysers violents d'acides sulfuriques très concentrés"]],

  ["How did the Cassini spacecraft conclude its thirteen-year orbital mission at Saturn in September 2017?",
    ["By plunging deliberately into Saturn's crushing atmosphere", "By crash-landing onto the hydrocarbon sand dunes of Titan", "By firing auxiliary thrusters to escape into interstellar space", "By parking into an indefinite graveyard orbit outside the rings"],
    "De quelle façon la sonde Cassini a-t-elle achevé sa mission orbitale de treize ans autour de Saturne en septembre 2017 ?",
    ["En plongeant délibérément dans l'atmosphère dense de Saturne", "En s'écrasant sur les dunes de sable d'hydrocarbures de Titan", "En allumant ses propulseurs pour s'échapper vers l'espace interstellaire", "En stationnant sur une orbite de rebut indéfinie au-delà des anneaux"]],

  ["Which robotic NASA spacecraft performed the first historic close flyby of Pluto and its moons in July 2015?",
    ["New Horizons", "Voyager 1", "Dawn", "Deep Space 1"],
    "Quelle sonde robotisée de la NASA a réalisé le premier survol historique rapproché de Pluton et de ses lunes en juillet 2015 ?",
    ["La sonde New Horizons", "La sonde Voyager 1", "La sonde Dawn", "La sonde Deep Space 1"]],

  ["Which contact binary Kuiper Belt object did New Horizons explore in January 2019, setting a distance record for close exploration?",
    ["Arrokoth", "Sedna", "Makemake", "Eris"],
    "Quel objet binaire de contact de la ceinture de Kuiper New Horizons a-t-elle exploré en janvier 2019, battant un record de distance d'exploration ?",
    ["Arrokoth", "Sedna", "Makemaké", "Éris"]],

  ["What trajectory did NASA's Juno spacecraft adopt to study Jupiter while avoiding its lethal radiation belts?",
    ["A polar orbit diving beneath the inner radiation belts", "A low circular equatorial orbit skimming the cloud tops", "A resonant geostationary parking orbit above the Great Red Spot", "A halo orbit around the Sun-Jupiter L2 Lagrange point"],
    "Quelle trajectoire la sonde Juno de la NASA a-t-elle adoptée pour étudier Jupiter tout en évitant ses ceintures de radiations mortelles ?",
    ["Une orbite polaire plongeant sous les ceintures de radiations", "Une orbite équatoriale circulaire basse effleurant les nuages", "Une orbite géostationnaire résonante au-dessus de la Grande Tache rouge", "Une orbite de halo autour du point de Lagrange L2 de Jupiter"]],

  ["What power technology does the Juno probe rely upon at Jupiter, making it the most distant solar-powered mission in history?",
    ["Large high-efficiency solar panel wings", "Radioisotope thermoelectric generators", "A compact nuclear fission thermal reactor", "Cryogenic liquid fuel cells with oxidizer tanks"],
    "Sur quelle technologie énergétique repose la sonde Juno autour de Jupiter, en faisant la mission à énergie solaire la plus lointaine ?",
    ["De grands panneaux solaires à haut rendement", "Des générateurs thermoélectriques à radioisotope", "Un réacteur thermique à fission nucléaire compact", "Des piles à combustible cryogéniques avec comburant"]],

  ["Which spacecraft became the first human-made probe to traverse the main asteroid belt between Mars and Jupiter safely in 1972?",
    ["Pioneer 10", "Mariner 9", "Voyager 2", "Viking 1"],
    "Quel engin spatial est devenu la première sonde humaine à traverser sans dommage la ceinture principale d'astéroïdes en 1972 ?",
    ["La sonde Pioneer 10", "La sonde Mariner 9", "La sonde Voyager 2", "La sonde Viking 1"]],

  // --- Section 2: Inner Solar System & Sun Missions (11 questions) ---
  ["What unprecedented achievement did NASA's Parker Solar Probe accomplish in 2021 regarding the Sun's outer layers?",
    ["It flew directly through the solar corona", "It placed a sensor package onto the photosphere", "It extinguished an active coronal mass ejection", "It entered a circular orbit beneath Mercury's perihelion"],
    "Quel exploit sans précédent la sonde Parker Solar Probe de la NASA a-t-elle accompli en 2021 dans les couches externes du Soleil ?",
    ["Elle a traversé directement la couronne solaire", "Elle a déposé un ensemble de capteurs sur la photosphère", "Elle a traversé et étouffé une éjection de masse coronale", "Elle s'est insérée en orbite circulaire sous le périhélie de Mercure"]],

  ["What material comprises the primary heat shield protecting the Parker Solar Probe from solar thermal radiation?",
    ["Carbon composite foam between carbon-carbon face sheets", "Polished titanium alloy tiles packed with silica aerogel", "Reflective gold foils over refractory tungsten layers", "Sintered beryllium oxide ceramic honeycomb structures"],
    "Quel matériau compose le bouclier thermique principal protégeant Parker Solar Probe du rayonnement thermique solaire ?",
    ["Une mousse composite de carbone entre des plaques de carbone", "Des tuiles de titane poli isolées par un aérogel de silice", "Des feuilles d'or réfléchissant sur des couches de tungstène", "Des structures alvéolaires en céramique d'oxyde de béryllium"]],

  ["Which joint ESA-NASA observatory uses repeated Venus gravity assists to lift its orbital inclination and view the Sun's polar zones?",
    ["Solar Orbiter", "Parker Solar Probe", "SOHO", "STEREO"],
    "Quel observatoire conjoint ESA-NASA utilise l'assistance gravitationnelle de Vénus pour incliner son orbite et observer les pôles du Soleil ?",
    ["La mission Solar Orbiter", "La mission Parker Solar Probe", "La mission SOHO", "La mission STEREO"]],

  ["Which robotic spacecraft was the first to enter orbit around Mercury, conducting scientific investigations from 2011 to 2015?",
    ["MESSENGER", "Mariner 10", "BepiColombo", "Dawn"],
    "Quelle sonde robotisée a été la première à s'insérer en orbite autour de Mercure pour y mener des études scientifiques de 2011 à 2015 ?",
    ["La sonde MESSENGER", "La sonde Mariner 10", "La sonde BepiColombo", "La sonde Dawn"]],

  ["Where did the MESSENGER spacecraft confirm the existence of abundant water ice on the intensely heated planet Mercury?",
    ["Inside permanently shadowed polar craters", "Beneath basaltic volcanic plains at the equator", "Trapped in silicate crystals of the deep crust", "Within sealed volcanic lava tubes near Caloris Basin"],
    "À quel endroit la sonde MESSENGER a-t-elle confirmé l'existence d'abondante glace d'eau sur la planète brûlante Mercure ?",
    ["Au fond de cratères polaires plongés dans l'ombre permanente", "Sous des plaines volcaniques basaltiques situées à l'équateur", "Piégée dans les cristaux de silicate de la croûte profonde", "Dans des tunnels de lave volcanique scellés près de Caloris"]],

  ["Which joint ESA-JAXA mission carries two distinct scientific orbiters, the Planetary Orbiter and Magnetospheric Orbiter, to Mercury?",
    ["BepiColombo", "MESSENGER", "Hayabusa", "Akatsuki"],
    "Quelle mission conjointe ESA-JAXA transporte deux orbiteurs scientifiques distincts vers Mercure ?",
    ["La mission BepiColombo", "La mission MESSENGER", "La mission Hayabusa", "La mission Akatsuki"]],

  ["What milestone did NASA's Mariner 2 achieve in December 1962 during its historic rendezvous with Venus?",
    ["It performed the first successful planetary flyby of another world", "It deployed the first wheeled rover across planetary terrain", "It returned the first high-resolution radar elevation maps", "It collected atmospheric gases and returned them to Earth"],
    "Quel cap historique la sonde Mariner 2 de la NASA a-t-elle franchi en décembre 1962 lors de son rendez-vous avec Vénus ?",
    ["Elle a réussi le premier survol planétaire d'un autre monde", "Elle a déposé le premier rover mobile sur un terrain extraterrestre", "Elle a transmis les premières cartes altimétriques haute résolution", "Elle a prélevé des gaz atmosphériques pour les rapporter sur Terre"]],

  ["Which spacecraft was the first to execute an interplanetary gravitational slingshot, using Venus to redirect its flight to Mercury in 1974?",
    ["Mariner 10", "Pioneer 11", "Venera 4", "Mariner 4"],
    "Quel engin spatial a exécuté la première manœuvre d'assistance gravitationnelle interplanétaire, utilisant Vénus pour atteindre Mercure en 1974 ?",
    ["La sonde Mariner 10", "La sonde Pioneer 11", "La sonde Venera 4", "La sonde Mariner 4"]],

  ["How did NASA's Magellan spacecraft construct a high-resolution global topographical map of Venus between 1990 and 1994?",
    ["Using synthetic aperture radar to pierce the opaque clouds", "Using visible wavelength stereo optical cameras during daytime", "Using multispectral infrared thermal sensors from low orbit", "Using laser altimeters carried by buoyant atmospheric balloons"],
    "Comment la sonde spatiale Magellan de la NASA a-t-elle dressé une carte topographique globale de Vénus entre 1990 et 1994 ?",
    ["En utilisant un radar à synthèse d'ouverture perçant les nuages", "En prenant des clichés optiques en lumière visible durant le jour", "En utilisant des capteurs thermiques infrarouges multispectraux", "En employant des altimètres laser fixés sur des ballons flottants"]],

  ["Which Soviet probe achieved the first soft landing and successful radio transmission from the scorching surface of Venus in December 1970?",
    ["Venera 7", "Venera 3", "Venera 9", "Vega 1"],
    "Quelle sonde soviétique a réussi le premier atterrissage en douceur et la première transmission radio depuis la surface brûlante de Vénus en 1970 ?",
    ["La sonde Venera 7", "La sonde Venera 3", "La sonde Venera 9", "La sonde Vega 1"]],

  ["Which JAXA orbiter successfully reached Venus in 2015, five years after an engine malfunction prevented its initial orbital insertion?",
    ["Akatsuki", "Hayabusa 2", "Nozomi", "Kaguya"],
    "Quel orbiteur de la JAXA a atteint Vénus en 2015, cinq ans après qu'une panne de moteur eut empêché son insertion orbitale initiale ?",
    ["La sonde Akatsuki", "La sonde Hayabusa 2", "La sonde Nozomi", "La sonde Kaguya"]],

  // --- Section 3: Mars Robotic Exploration (14 questions) ---
  ["What major historical milestone did NASA's Viking 1 and Viking 2 landers accomplish upon reaching Mars in 1976?",
    ["They performed the first successful long-duration operational landings on Mars", "They conducted the first motorized vehicular traverses across Martian plains", "They brought pristine Martian rock samples safely back to terrestrial laboratories", "They confirmed the widespread presence of living bacterial colonies in the regolith"],
    "Quel jalon historique majeur les atterrisseurs Viking 1 et Viking 2 de la NASA ont-ils posé en touchant le sol de Mars en 1976 ?",
    ["Ils ont réussi les premiers atterrissages opérationnels de longue durée sur Mars", "Ils ont effectué les premiers déplacements motorisés sur les plaines martiennes", "Ils ont ramené des échantillons intacts de roche martienne sur Terre", "Ils ont confirmé la présence étendue de colonies bactériennes vivantes dans le sol"]],

  ["What was the name of the pioneering robotic micromobile rover deployed onto Mars by the Mars Pathfinder lander in July 1997?",
    ["Sojourner", "Spirit", "Opportunity", "Curiosity"],
    "Quel était le nom du tout premier petit rover mobile robotisé déployé sur Mars par l'atterrisseur Mars Pathfinder en juillet 1997 ?",
    ["Sojourner", "Spirit", "Opportunity", "Curiosity"]],

  ["What innovative landing equipment softened the high-speed impact of the twin Mars Exploration Rovers, Spirit and Opportunity, in 2004?",
    ["Vast protective arrays of gas-inflated cushioning airbags", "A rocket-propelled tethered sky crane lowering the chassis", "A collapsible aluminium honeycomb crushable landing platform", "A supersonic paragliding canopy without retro-rocket firing"],
    "Quel équipement novateur a amorti le violent impact des rovers jumeaux Spirit et Opportunity lors de leur atterrissage en 2004 ?",
    ["Un ensemble géant d'airbags gonflables absorbant les chocs", "Une grue aéroportée propulsée descendant le rover par des câbles", "Une plateforme déformable en nid d'abeille d'aluminium écrasable", "Une voile de parapente supersonique déployée sans rétrofusées"]],

  ["Designed for a ninety-sol primary mission, how long did the resilient Opportunity rover explore the Martian terrain before being lost in 2018?",
    ["Nearly fifteen Earth years", "About two Earth years", "Around six Earth months", "Over twenty-five Earth years"],
    "Conçu pour une mission initiale de quatre-vingt-dix sols, combien de temps le rover Opportunity a-t-il exploré Mars avant de s'éteindre en 2018 ?",
    ["Près de quinze années terrestres", "Environ deux années terrestres", "Environ six mois terrestres", "Plus de vingt-cinq années terrestres"]],

  ["In 2008, what volatile substance did NASA's Phoenix lander uncover and confirm by scraping trenches in the Martian northern arctic plains?",
    ["Shallow subsurface water ice that sublimated when exposed", "Active pools of liquid hydrocarbons bubbling under sunlight", "Pressurized pockets of pure gaseous methane venting outward", "Vast underground veins of pure native copper deposits"],
    "En 2008, quelle substance volatile l'atterrisseur Phoenix de la NASA a-t-il mise au jour en creusant des tranchées dans les plaines arctiques de Mars ?",
    ["De la glace d'eau superficielle qui s'est sublimée au soleil", "Des mares actives d'hydrocarbures liquides bouillonnant au soleil", "Des poches sous pression de méthane gazeux pur s'échappant", "De vastes filons souterrains de cuivre natif d'origine magmatique"]],

  ["What groundbreaking landing architecture safely deposited the heavy Curiosity rover inside Gale Crater in August 2012?",
    ["A rocket-powered Sky Crane descent stage hovering on cables", "A spherical cocoon of pressurized bouncing Kevlar airbags", "A heavy single solid-propellant central descent thruster", "A high-altitude steerable hypersonic steerable glide parasail"],
    "Quelle architecture d'atterrissage révolutionnaire a déposé le lourd rover Curiosity au fond du cratère Gale en août 2012 ?",
    ["Une grue aéroportée propulsée déposant le véhicule suspendu à des câbles", "Un cocon sphérique d'airbags gonflables en Kevlar rebondissant", "Un unique moteur central de descente à propergol solide amortissant", "Une voile de descente hypersonique pilotable guidée depuis l'altitude"]],

  ["What power unit provides continuous heat and electricity to the Curiosity and Perseverance rovers, unaffected by dust accumulation on Mars?",
    ["A multi-mission radioisotope thermoelectric generator", "An array of triple-junction gallium arsenide solar wings", "A closed-loop high-temperature gas-cooled nuclear reactor", "A rechargeable lithium-metal cryogenic chemical fuel cell"],
    "Quel dispositif énergétique fournit de l'électricité et de la chaleur aux rovers Curiosity et Perseverance sans craindre la poussière martienne ?",
    ["Un générateur thermoélectrique à radioisotope multi-mission", "Un réseau de panneaux solaires à l'arséniure de gallium", "Un microréacteur nucléaire haute température refroidi au gaz", "Une pile à combustible chimique cryogénique lithium-métal"]],

  ["What critical preparatory function is NASA's Perseverance rover performing in Jezero Crater for the planned Mars Sample Return campaign?",
    ["Drilling and hermetically sealing pristine core rock samples", "Synthesizing liquid methane propellant from the atmosphere", "Constructing automated paved landing strips for crewed ships", "Assembling a deep-space radio communications antenna array"],
    "Quelle fonction préparatoire cruciale le rover Perseverance de la NASA accomplit-il dans le cratère Jezero pour le retour d'échantillons ?",
    ["Forer et sceller hermétiquement des carottes de roche martienne", "Synthétiser du carburant méthane liquide à partir de l'atmosphère", "Construire des pistes d'atterrissage pavées pour de futurs vaisseaux", "Assembler un réseau d'antennes de télécommunications lointaines"]],

  ["What pioneering aeronautical feat did the rotorcraft Ingenuity demonstrate in the thin atmosphere of Mars in April 2021?",
    ["The first powered controlled aerodynamic flight on another planet", "The first supersonic atmospheric sprint across a desert plain", "The first autonomous atmospheric rocket-assisted orbit return", "The first unpowered thermal soaring flight over deep canyons"],
    "Quel exploit aéronautique historique le drone hélicoptère Ingenuity a-t-il accompli dans la mince atmosphère de Mars en avril 2021 ?",
    ["Le premier vol motorisé et contrôlé sur une autre planète", "La première pointe de vitesse supersonique au-dessus des plaines", "Le premier retour autonome en orbite assisté par microfusées", "Le premier vol plané sans moteur exploitant les thermiques des canyons"]],

  ["Which primary instrument aboard NASA's InSight lander operated to record marsquakes and map the planet's deep internal structure?",
    ["A high-sensitivity ultra-shielded seismometer placed on the ground", "A ground-penetrating low-frequency radar antenna assembly", "A deep rotary drill designed to sample pressurized aquifers", "An array of corner-cube laser retroreflectors for orbital ranging"],
    "Quel instrument principal à bord de l'atterrisseur InSight de la NASA a enregistré les séismes pour sonder la structure interne de Mars ?",
    ["Un sismomètre ultra-sensible posé directement sur le sol martien", "Un ensemble d'antennes radar à basse fréquence pour sonder le sous-sol", "Une foreuse rotative profonde conçue pour atteindre des aquifères", "Un réseau de rétroréflecteurs laser mesurant la distance orbitale"]],

  ["Which imaging system aboard NASA's Mars Reconnaissance Orbiter provides half-metre-resolution satellite photography of the Martian surface?",
    ["The HiRISE camera", "The Mastcam-Z system", "The THEMIS spectrometer", "The HRSC stereo camera"],
    "Quel système d'imagerie à bord du Mars Reconnaissance Orbiter de la NASA fournit des clichés de la surface martienne à cinquante centimètres de résolution ?",
    ["La caméra HiRISE", "Le système Mastcam-Z", "Le spectromètre THEMIS", "La caméra stéréoscopique HRSC"]],

  ["Which joint ESA-Roscosmos spacecraft reached Mars in 2016 to inventory atmospheric methane and other trace chemical constituents?",
    ["The ExoMars Trace Gas Orbiter", "The Mars Express orbiter", "The MAVEN spacecraft", "The Hope probe"],
    "Quel engin spatial conjoint de l'ESA et de Roscosmos a atteint Mars en 2016 pour cartographier le méthane et les gaz traces atmosphériques ?",
    ["La sonde ExoMars Trace Gas Orbiter", "La sonde Mars Express", "La sonde MAVEN", "La sonde Hope"]],

  ["What fundamental atmospheric process has NASA's MAVEN orbiter measured and quantified since entering orbit around Mars in 2014?",
    ["The ongoing stripping of atmospheric gases by the solar wind", "The chemical fixation of atmospheric carbon into crustal rocks", "The rapid cyclical collapse of nitrogen gases onto polar caps", "The violent atmospheric venting caused by sporadic meteor impacts"],
    "Quel processus atmosphérique fondamental la sonde MAVEN de la NASA mesure-t-elle et quantifie-t-elle autour de Mars depuis 2014 ?",
    ["L'échappement continu des gaz atmosphériques arrachés par le vent solaire", "La fixation chimique du carbone atmosphérique dans les roches", "L'effondrement cyclique rapide des gaz d'azote sur les calottes polaires", "Le dégazage atmosphérique violent causé par les impacts de météores"]],

  ["Which nation made space history in February 2021 by placing its first interplanetary probe, Hope (Al-Amal), into orbit around Mars?",
    ["The United Arab Emirates", "Saudi Arabia", "South Korea", "Israel"],
    "Quelle nation est entrée dans l'histoire spatiale en février 2021 en plaçant sa première sonde interplanétaire, Hope (Al-Amal), en orbite martienne ?",
    ["Les Émirats arabes unis", "L'Arabie saoudite", "La Corée du Sud", "Israël"]],

  // --- Section 4: Lunar Exploration & Human Missions (14 questions) ---
  ["Which Soviet probe became the first human-made object to make physical contact with an extraterrestrial body by impacting the Moon in 1959?",
    ["Luna 2", "Sputnik 1", "Luna 1", "Pioneer 4"],
    "Quelle sonde soviétique est devenue le premier objet artificiel à toucher un corps céleste en percutant la Lune en septembre 1959 ?",
    ["La sonde Luna 2", "La sonde Spoutnik 1", "La sonde Luna 1", "La sonde Pioneer 4"]],

  ["What milestone did the Soviet spacecraft Luna 3 accomplish in October 1959, revealing an entirely unseen landscape to humanity?",
    ["Transmitting the first images of the Moon's far side", "Achieving the first survivable touchdown on lunar soil", "Returning the first automated samples of lunar dust to Earth", "Establishing the first artificial satellite in permanent lunar orbit"],
    "Quel exploit la sonde soviétique Luna 3 a-t-elle accompli en octobre 1959, révélant à l'humanité un paysage entièrement invisible depuis la Terre ?",
    ["Transmettre les premières images de la face cachée de la Lune", "Réussir le premier atterrissage en douceur sur le sol lunaire", "Rapporter les premiers échantillons automatisés de poussière sur Terre", "Établir le premier satellite artificiel en orbite lunaire permanente"]],

  ["Which spacecraft accomplished the first successful survivable soft landing on the lunar surface in February 1966?",
    ["Luna 9", "Surveyor 1", "Luna 4", "Ranger 7"],
    "Quel engin spatial a réussi le premier atterrissage en douceur et sans destruction sur la surface de la Lune en février 1966 ?",
    ["La sonde Luna 9", "La sonde Surveyor 1", "La sonde Luna 4", "La sonde Ranger 7"]],

  ["What groundbreaking accomplishment did the crew of Apollo 8 complete on Christmas Eve 1968?",
    ["They became the first humans to travel beyond low Earth orbit and orbit the Moon", "They carried out the first spacewalk conducted in deep interplanetary space", "They performed an automated docking with an uncrewed lunar landing stage", "They collected surface rock fragments using a robotic tethered retrieval arm"],
    "Quel accomplissement historique l'équipage d'Apollo 8 a-t-il réalisé la veille de Noël 1968 ?",
    ["Ils devinrent les premiers humains à quitter l'orbite basse et à orbiter la Lune", "Ils ont effectué la première sortie extravéhiculaire en espace interplanétaire", "Ils ont réussi un amarrage automatique avec un étage d'atterrissage inhabité", "Ils ont recueilli des roches lunaires à l'aide d'une pince télécommandée"]],

  ["In which vast lunar basaltic plain did Apollo 11 astronauts Neil Armstrong and Buzz Aldrin land the Lunar Module Eagle on July 20, 1969?",
    ["The Sea of Tranquillity", "The Ocean of Storms", "The Sea of Serenity", "Tycho Crater basin"],
    "Dans quelle vaste plaine basaltique lunaire les astronautes d'Apollo 11 Neil Armstrong et Buzz Aldrin ont-ils posé le module Eagle le 20 juillet 1969 ?",
    ["La mer de la Tranquillité", "L'océan des Tempêtes", "La mer de la Sérénité", "Le bassin du cratère Tycho"]],

  ["Which rocket pioneer served as the chief architect of the mighty Saturn V launch vehicle that propelled the Apollo lunar missions?",
    ["Wernher von Braun", "Robert Goddard", "Sergei Korolev", "Hermann Oberth"],
    "Quel pionnier de l'astronautique a dirigé la conception de la gigantesque fusée Saturn V qui a propulsé les missions lunaires Apollo ?",
    ["Wernher von Braun", "Robert Goddard", "Sergueï Korolev", "Hermann Oberth"]],

  ["How did the Apollo 13 astronauts survive and return to Earth after an oxygen tank ruptured inside their Service Module in April 1970?",
    ["By using the Lunar Module Aquarius as a temporary survival lifeboat", "By performing an emergency direct turnaround rocket engine burn", "By docking in lunar orbit with an uncrewed Soviet rescue vehicle", "By venting the cabin and remaining in pressurized spacesuits throughout"],
    "De quelle manière les astronautes d'Apollo 13 ont-ils survécu après l'explosion d'un réservoir d'oxygène dans le module de service en avril 1970 ?",
    ["En utilisant le module lunaire Aquarius comme canot de sauvetage de secours", "En exécutant un allumage moteur d'urgence pour faire demi-tour immédiat", "En s'amarrant en orbite lunaire à un vaisseau de secours soviétique", "En dépressurisant la cabine et en restant en scaphandre jusqu'à l'amerrissage"]],

  ["Which Apollo expedition was the first to deploy the battery-powered Lunar Roving Vehicle, greatly expanding astronaut exploration range in 1971?",
    ["Apollo 15", "Apollo 11", "Apollo 12", "Apollo 14"],
    "Quelle expédition Apollo a été la première à déployer la jeep lunaire électrique (LRV), augmentant considérablement le rayon d'exploration en 1971 ?",
    ["La mission Apollo 15", "La mission Apollo 11", "La mission Apollo 12", "La mission Apollo 14"]],

  ["Who was the Apollo 17 commander who stepped back into the Lunar Module Challenger in December 1972, remaining the last person to walk on the Moon?",
    ["Eugene Cernan", "Alan Shepard", "Harrison Schmitt", "John Young"],
    "Qui était le commandant d'Apollo 17 qui est remonté à bord du module en décembre 1972, restant la dernière personne à avoir marché sur la Lune ?",
    ["Eugene Cernan", "Alan Shepard", "Harrison Schmitt", "John Young"]],

  ["What valuable lunar resource has NASA's Lunar Reconnaissance Orbiter mapped using neutron spectrometry and laser altimetry since 2009?",
    ["Extensive water ice deposits preserved in permanently shadowed polar craters", "Vast subsurface reservoirs of liquid hydrocarbon fuels suitable for combustion", "Large active volcanic chambers containing molten iron-rich silicate magmas", "Pressurized natural gas pockets trapped within collapsed basaltic lava tubes"],
    "Quelle ressource lunaire majeure le Lunar Reconnaissance Orbiter de la NASA a-t-il cartographiée depuis 2009 dans les cratères polaires ombragés ?",
    ["D'importants dépôts de glace d'eau préservés dans les cratères obscurs", "De vastes poches de combustibles hydrocarbures liquides exploitables", "De grandes chambres volcaniques actives contenant des magmas silicatés", "Des poches de gaz naturel sous pression piégées dans des tubes de lave"]],

  ["Which nation made history in January 2019 by landing its Chang'e 4 spacecraft on the lunar far side, inside Von Kármán crater?",
    ["China", "India", "Japan", "Russia"],
    "Quelle nation est entrée dans l'histoire en janvier 2019 en posant sa sonde Chang'e 4 sur la face cachée de la Lune, dans le cratère Von Kármán ?",
    ["La Chine", "L'Inde", "Le Japon", "La Russie"]],

  ["What milestone did China's Chang'e 6 mission achieve in June 2024, representing an unprecedented triumph in lunar sample return?",
    ["Returning the first soil and rock samples from the far side of the Moon", "Establishing the first crewed pressurized lunar scientific surface habitat", "Deploying the first automated nuclear power generator onto the lunar south pole", "Conducting the first long-range subterranean drilling down to lunar mantle rocks"],
    "Quel cap historique la mission chinoise Chang'e 6 a-t-elle franchi en juin 2024, représentant un triomphe inédit d'échantillonnage lunaire ?",
    ["Rapporter les premiers échantillons de roches de la face cachée de la Lune", "Construire le premier habitat scientifique sous pression à la surface lunaire", "Déployer le premier réacteur nucléaire automatisé sur le pôle sud lunaire", "Réaliser le premier forage profond atteignant le manteau interne de la Lune"]],

  ["What did India's Chandrayaan-3 mission achieve in August 2023 when its Vikram lander settled onto the lunar surface?",
    ["The first successful soft landing near the unexplored lunar south polar region", "The first crewed orbital rendezvous beyond the Van Allen radiation belts", "The first atmospheric scoop mission capturing samples of the lunar exosphere", "The first high-velocity impact excavation of an active lunar lava cave"],
    "Quel exploit la mission indienne Chandrayaan-3 a-t-elle accompli en août 2023 lorsque son atterrisseur Vikram s'est posé sur la Lune ?",
    ["Le premier atterrissage réussi près de la région du pôle sud lunaire", "Le premier rendez-vous habité au-delà des ceintures de radiations", "Le premier prélèvement d'échantillons de gaz dans l'exosphère lunaire", "La première excavation cinétique d'une grotte de lave lunaire active"]],

  ["What super heavy-lift rocket developed by NASA serves as the primary launch vehicle for the Artemis lunar missions?",
    ["The Space Launch System", "The Falcon Heavy", "The Saturn IB", "The Vulcan Centaur"],
    "Quel lanceur super-lourd développé par la NASA sert de vecteur principal pour propulser les missions lunaires du programme Artemis ?",
    ["Le Space Launch System", "Le Falcon Heavy", "Le Saturn IB", "Le Vulcan Centaur"]],

  // --- Section 5: Space Telescopes & Observatories (13 questions) ---
  ["What manufacturing defect in the Hubble Space Telescope's primary mirror caused blurry images until astronauts installed COSTAR in 1993?",
    ["Spherical aberration caused by a slightly too flat mirror edge", "Chromatic aberration due to unequal glass refraction indices", "Thermal warping caused by sudden orbital day-to-night transitions", "Structural astigmatism caused by launch vibration strain on the frame"],
    "Quel défaut d'usinage du miroir primaire du télescope spatial Hubble a brouillé ses images jusqu'à l'installation de COSTAR en 1993 ?",
    ["Une aberration sphérique due à un bord de miroir poli trop plat", "Une aberration chromatique due à un indice de réfraction inégal", "Un gauchissement thermique causé par les passages jour-nuit en orbite", "Un astigmatisme structurel causé par les vibrations lors du décollage"]],

  ["How was the Hubble Space Telescope maintained, upgraded, and repaired throughout its lengthy operational career?",
    ["Through dedicated crewed Space Shuttle servicing missions in low Earth orbit", "Through autonomous robotic orbital tugs launched from European spaceports", "By capturing the observatory and returning it to Earth for cleanroom repairs", "By transmitting corrective algorithmic distortion software patches from Earth"],
    "De quelle manière le télescope spatial Hubble a-t-il été entretenu, modernisé et réparé tout au long de sa carrière en orbite ?",
    ["Par des missions habitées de la navette spatiale américaine en orbite basse", "Par des remorqueurs robotisés autonomes lancés depuis des bases spatiales", "En récupérant l'observatoire pour le réviser au sol dans une salle blanche", "Par le simple envoi de correctifs logiciels compensateurs depuis la Terre"]],

  ["Around which gravitational equilibrium point does the James Webb Space Telescope operate, keeping Earth and Sun in the same direction behind its shield?",
    ["The Sun-Earth L2 Lagrange point", "The Earth-Moon L1 Lagrange point", "The Sun-Earth L1 Lagrange point", "A geosynchronous high Earth orbit"],
    "Autour de quel point d'équilibre gravitationnel le télescope spatial James Webb évolue-t-il, maintenant la Terre et le Soleil derrière son bouclier ?",
    ["Le point de Lagrange L2 du système Soleil-Terre", "Le point de Lagrange L1 du système Terre-Lune", "Le point de Lagrange L1 du système Soleil-Terre", "Une orbite haute géosynchrone de la Terre"]],

  ["What lightweight metal forms the 18 hexagonal primary mirror segments of the James Webb Space Telescope, and what metal coats them for infrared reflection?",
    ["Beryllium segments vapor-coated with a microscopic layer of pure gold", "Titanium segments electroplated with a thin layer of polished aluminium", "Fused silica segments coated with an ultra-reflective silver film", "Silicon carbide segments polished and treated with pure platinum dust"],
    "Quel métal léger constitue les dix-huit miroirs hexagonaux du télescope James Webb, et quel métal les recouvre pour réfléchir l'infrarouge ?",
    ["Du béryllium recouvert d'une couche microscopique d'or pur vaporisé", "Du titane poli recouvert d'une couche conductrice d'aluminium brillant", "De la silice fondue revêtue d'un film ultra-réfléchissant d'argent fin", "Du carbure de silicium poli et traité avec de la poussière de platine"]],

  ["In which primary region of the electromagnetic spectrum is the James Webb Space Telescope optimized to observe the early universe?",
    ["The infrared spectrum", "The visible optical band", "The hard X-ray spectrum", "The ultraviolet spectrum"],
    "Dans quel domaine principal du spectre électromagnétique le télescope spatial James Webb est-il optimisé pour sonder l'univers lointain ?",
    ["Le rayonnement infrarouge", "Le spectre optique visible", "Les rayons X durs", "Le rayonnement ultraviolet"]],

  ["Which of NASA's Great Observatories, launched in 2003, used liquid helium cryogenics to survey cosmic dust clouds and cold exoplanets in infrared light?",
    ["The Spitzer Space Telescope", "The Chandra Observatory", "The Compton Observatory", "The Hubble Space Telescope"],
    "Lequel des Grands Observatoires de la NASA, lancé en 2003, utilisait de l'hélium cryogénique pour sonder les poussières cosmiques en lumière infrarouge ?",
    ["Le télescope spatial Spitzer", "L'observatoire Chandra", "L'observatoire Compton", "Le télescope spatial Hubble"]],

  ["By what observational method did NASA's Kepler space telescope detect thousands of exoplanets between 2009 and 2018?",
    ["Monitoring minuscule periodic brightness dips caused by planetary transits", "Measuring tiny periodic Doppler velocity shifts in stellar absorption lines", "Taking direct resolved optical photographs of exoplanetary atmospheres", "Detecting brief microsecond radio pulses reflected off planetary cores"],
    "Par quelle méthode d'observation le télescope spatial Kepler de la NASA a-t-il découvert des milliers d'exoplanètes entre 2009 et 2018 ?",
    ["En mesurant les infimes baisses périodiques d'éclat causées par les transits", "En mesurant les minuscules décalages Doppler spectraux de vitesse radiale", "En réalisant des photographies optiques résolues d'atmosphères planétaires", "En captant de brèves impulsions radio réfléchies par le cœur des planètes"]],

  ["What is the primary scientific mission objective of NASA's Transiting Exoplanet Survey Satellite (TESS), launched in 2018?",
    ["Surveying bright nearby stars across the entire sky to discover transiting exoplanets", "Mapping high-energy cosmic rays emanating from active supermassive black holes", "Measuring temperature fluctuations in the relic radiation of the Big Bang", "Tracking relativistic orbital frame-dragging around rotating neutron stars"],
    "Quel est l'objectif scientifique principal du satellite TESS de la NASA lancé en 2018 pour scruter la voûte céleste ?",
    ["Découvrir des exoplanètes en transit devant les étoiles brillantes proches", "Cartographier les rayons cosmiques issus de trous noirs supermassifs", "Mesurer les fluctuations thermiques du rayonnement fossile de l'univers", "Mesurer l'effet d'entraînement des repères autour des étoiles à neutrons"]],

  ["Which NASA Great Observatory utilizes nested cylindrical grazing-incidence mirrors to capture high-energy cosmic X-ray emissions?",
    ["The Chandra X-ray Observatory", "The Spitzer Space Telescope", "The Fermi Gamma-ray Telescope", "The Swift Observatory"],
    "Quel Grand Observatoire de la NASA utilise des miroirs cylindriques à incidence rasante pour capter les émissions cosmiques de rayons X ?",
    ["L'observatoire spatial Chandra", "Le télescope spatial Spitzer", "Le télescope spatial Fermi", "L'observatoire spatial Swift"]],

  ["What unprecedented astronomical resource has ESA's Gaia mission compiled since entering service in 2013?",
    ["A high-precision three-dimensional stellar catalog of over one billion stars", "A comprehensive spectroscopic atlas of all known asteroids in the solar system", "A topographic elevation map of every rocky moon in the outer Solar System", "A deep-field infrared photographic catalog of every active galactic nucleus"],
    "Quelle ressource astronomique sans précédent la mission Gaia de l'ESA a-t-elle dressée depuis sa mise en service en 2013 ?",
    ["Un catalogue stellaire tridimensionnel ultra-précis de plus d'un milliard d'étoiles", "Un atlas spectroscopique complet de tous les astéroïdes connus du système solaire", "Une carte topographique de toutes les lunes rocheuses du système solaire externe", "Un catalogue photographique infrarouge de chaque noyau actif de galaxie"]],

  ["What two fundamental cosmic phenomena was ESA's Euclid space telescope, launched in 2023, specifically designed to investigate?",
    ["Dark energy and dark matter", "Cosmic rays and solar flares", "Gravitational waves and pulsars", "Magnetic monopoles and antimatter"],
    "Quels sont les deux grands mystères cosmologiques que le télescope spatial Euclid de l'ESA, lancé en 2023, doit étudier en priorité ?",
    ["L'énergie noire et la matière noire", "Les rayons cosmiques et les éruptions solaires", "Les ondes gravitationnelles et les pulsars", "Les monopôles magnétiques et l'antimatière"]],

  ["Which European Space Agency observatory mapped the minute temperature anisotropies of the Cosmic Microwave Background between 2009 and 2013?",
    ["The Planck observatory", "The COBE satellite", "The WMAP spacecraft", "The IRAS telescope"],
    "Quel observatoire de l'Agence spatiale européenne a cartographié les infimes fluctuations du fond diffus cosmologique entre 2009 et 2013 ?",
    ["L'observatoire spatial Planck", "Le satellite COBE", "La sonde spatiale WMAP", "Le télescope spatial IRAS"]],

  ["What major optical advantage will the upcoming Nancy Grace Roman Space Telescope offer compared to the Hubble Space Telescope?",
    ["A field of view approximately one hundred times wider than Hubble's", "A cryogenic sensor reaching absolute zero temperatures without helium", "An onboard propulsion drive capable of carrying it into orbit around Jupiter", "An active laser radar scanner capable of mapping planetary surface textures"],
    "Quel avantage optique majeur le futur télescope spatial Nancy Grace Roman offrira-t-il par rapport au télescope spatial Hubble ?",
    ["Un champ de vision environ cent fois plus étendu que celui de Hubble", "Un capteur cryogénique atteignant le zéro absolu sans hélium liquide", "Une motorisation autonome capable de l'emmener en orbite jovienne", "Un scanner laser actif capable de mesurer la rugosité des planètes"]],

  // --- Section 6: Human Spaceflight & Space Stations (13 questions) ---
  ["Who became the first human to travel into outer space when his Vostok 1 capsule orbited Earth on April 12, 1961?",
    ["Yuri Gagarin", "Gherman Titov", "Alan Shepard", "John Glenn"],
    "Qui est devenu le premier être humain dans l'espace lorsque sa capsule Vostok 1 a orbité autour de la Terre le 12 avril 1961 ?",
    ["Youri Gagarine", "Guerman Titov", "Alan Shepard", "John Glenn"]],

  ["Who was the first American astronaut to achieve Earth orbit, circling the globe three times aboard Friendship 7 in February 1962?",
    ["John Glenn", "Alan Shepard", "Gus Grissom", "Scott Carpenter"],
    "Quel astronaute américain a été le premier à se mettre en orbite terrestre, bouclant trois tours à bord de Friendship 7 en février 1962 ?",
    ["John Glenn", "Alan Shepard", "Gus Grissom", "Scott Carpenter"]],

  ["Which Soviet cosmonaut conducted the first spacewalk in human history during the Voskhod 2 mission in March 1965?",
    ["Alexei Leonov", "Pavel Belyayev", "Valery Bykovsky", "Vladimir Komarov"],
    "Quel cosmonaute soviétique a réalisé la toute première sortie extravéhiculaire de l'histoire lors de la mission Voskhod 2 en mars 1965 ?",
    ["Alexeï Leonov", "Pavel Beliaïev", "Valéri Bykovski", "Vladimir Komarov"]],

  ["What essential orbital rendezvous capability did NASA demonstrate for the first time using the Gemini 6A and Gemini 7 spacecraft in 1965?",
    ["Manoeuvring two crewed spacecraft within centimetres of each other in orbit", "Performing an automated soft landing on a designated desert landing strip", "Docking with an interplanetary robotic asteroid-return vehicle in deep space", "Transferring cryogenic liquid hydrogen fuel between vessels in microgravity"],
    "Quelle manœuvre orbitale capitale la NASA a-t-elle démontrée pour la première fois avec les capsules Gemini 6A et 7 en 1965 ?",
    ["Rapprocher et maintenir deux vaisseaux habités à quelques centimètres en orbite", "Réussir un atterrissage contrôlé sur une piste désertique sans rétrofusées", "S'amarrer dans l'espace lointain à une sonde robotisée revenant d'un astéroïde", "Transférer de l'hydrogène liquide cryogénique entre vaisseaux en impesanteur"]],

  ["What was the geopolitical significance of the joint Apollo-Soyuz Test Project completed in July 1975?",
    ["It marked the first international orbital docking between American and Soviet spacecraft", "It resulted in the immediate signing of the first orbital treaty governing militarization", "It inaugurated the first exchange of lunar drill core samples between military pilots", "It established the first joint telecommunications relay constellation in geostationary orbit"],
    "Quelle était la portée historique et géopolitique de la mission conjointe Apollo-Soyouz accomplie en juillet 1975 ?",
    ["Elle marqua le premier amarrage orbital entre des vaisseaux américain et soviétique", "Elle aboutit à la signature immédiate du premier traité de démilitarisation spatiale", "Elle donna lieu au premier échange d'échantillons lunaires entre pilotes rivaux", "Elle permit de lancer une constellation conjointe de satellites géostationnaires"]],

  ["Which orbiter inaugurated NASA's reusable winged Space Shuttle flight program on the STS-1 mission in April 1981?",
    ["Columbia", "Challenger", "Discovery", "Atlantis"],
    "Quel orbiteur ailé a inauguré le programme de vols de la navette spatiale de la NASA lors de la mission STS-1 en avril 1981 ?",
    ["La navette Columbia", "La navette Challenger", "La navette Discovery", "La navette Atlantis"]],

  ["What specialized material primarily shielded the bottom of Space Shuttle orbiters from searing plasma temperatures during atmospheric re-entry?",
    ["High-temperature reusable surface insulation silica ceramic tiles", "Sacrificial ablative panels of phenolic resin and ground cork", "Double-walled active water-cooled lightweight titanium panels", "Flexible structural blankets woven from carbon fibres and polymers"],
    "Quel matériau protégeait le ventre de la navette spatiale de la chaleur du plasma lors des rentrées atmosphériques ?",
    ["Des tuiles en céramique de silice réutilisables haute température", "Des panneaux sacrificiels ablatifs de résine phénolique et de liège", "Des panneaux de titane léger à double paroi refroidis par circulation d'eau", "Des couvertures souples tissées de fibres de carbone et de polymères"]],

  ["Which Soviet and Russian space outpost operated from 1986 to 2001 as humanity's first continuously inhabited modular orbital station?",
    ["The Mir space station", "The Salyut 1 outpost", "The Skylab workshop", "The Tiangong habitat"],
    "Quelle station orbitale soviétique puis russe a fonctionné de 1986 à 2001 comme le premier avant-poste modulaire habité en continu ?",
    ["La station spatiale Mir", "La station Salyut 1", "Le laboratoire Skylab", "L'avant-poste Tiangong"]],

  ["What was the name of the first module launched into orbit in November 1998 to begin orbital construction of the International Space Station?",
    ["Zarya", "Unity", "Zvezda", "Destiny"],
    "Quel était le nom du tout premier module lancé en orbite en novembre 1998 pour débuter l'assemblage de la Station spatiale internationale ?",
    ["Le module Zarya", "Le module Unity", "Le module Zvezda", "Le module Destiny"]],

  ["What is the European Space Agency's primary permanent pressurized laboratory module attached to the International Space Station?",
    ["The Columbus laboratory", "The Destiny module", "The Kibo laboratory", "The Nauka module"],
    "Quel est le principal laboratoire scientifique pressurisé permanent fourni par l'Agence spatiale européenne à la Station spatiale internationale ?",
    ["Le laboratoire Columbus", "Le module Destiny", "Le laboratoire Kibo", "Le module Nauka"]],

  ["Which International Space Station module, supplied by JAXA, features an exposed exterior experimental platform and its own dedicated robotic arm?",
    ["Kibo", "Destiny", "Cupola", "Harmony"],
    "Quel module de la Station spatiale internationale, conçu par la JAXA, dispose d'une terrasse extérieure pour expériences et de son propre bras robotique ?",
    ["Le module Kibo", "Le module Destiny", "Le module Cupola", "Le module Harmony"]],

  ["What is the name of China's modular space station completed in low Earth orbit, comprising the Tianhe, Wentian, and Mengtian modules?",
    ["Tiangong", "Shenzhou", "Tianzhou", "Chang'e"],
    "Quel est le nom de la station spatiale modulaire chinoise assemblée en orbite basse, articulée autour de Tianhe, Wentian et Mengtian ?",
    ["La station Tiangong", "Le vaisseau Shenzhou", "Le cargo Tianzhou", "Le programme Chang'e"]],

  ["What spacecraft serves as China's primary crewed vehicle for transporting taikonauts to and from low Earth orbit and the Tiangong space station?",
    ["Shenzhou", "Soyuz", "Crew Dragon", "Vostok"],
    "Quel vaisseau sert de moyen de transport régulier pour acheminer les taïkonautes vers la station spatiale Tiangong en orbite basse ?",
    ["Le vaisseau Shenzhou", "Le vaisseau Soyouz", "Le vaisseau Crew Dragon", "Le vaisseau Vostok"]],

  // --- Section 7: Asteroids, Comets & Small Bodies (11 questions) ---
  ["What breakthrough did ESA's Giotto probe achieve in March 1986 during its daring high-speed encounter with Halley's Comet?",
    ["Capturing the first close-up photographs of a cometary nucleus", "Landing an automated chemical probe directly onto the icy crust", "Returning dust particles from the coma safely to Earth recovery teams", "Detonating an explosive kinetic penetrator to excavate interior ice"],
    "Quel exploit la sonde Giotto de l'ESA a-t-elle accompli en mars 1986 lors de sa rencontre à grande vitesse avec la comète de Halley ?",
    ["Prendre les premières photographies rapprochées d'un noyau de comète", "Poser une capsule de mesure chimique directement sur la croûte glacée", "Rapporter des grains de poussière de la chevelure sur Terre", "Faire exploser un pénétrateur cinétique pour creuser la glace interne"]],

  ["What ultra-low-density porous material did NASA's Stardust spacecraft use to capture pristine dust grains from comet Wild 2 in 2004?",
    ["Silica aerogel", "Liquid paraffin wax", "Magnetic ferrite matrices", "Carbon nanotube foam"],
    "Quel matériau poreux d'une densité extrêmement faible la sonde Stardust a-t-elle utilisé pour capturer les poussières de la comète Wild 2 ?",
    ["L'aérogel de silice", "La paraffine liquide", "La ferrite magnétique", "La mousse de nanotubes de carbone"]],

  ["How did NASA's Deep Impact mission investigate the subsurface composition and structural integrity of comet Tempel 1 on July 4, 2005?",
    ["By smashing a heavy copper impactor projectile into the cometary nucleus", "By deploying an autonomous robotic drill to extract cryogenic core samples", "By bombarding the surface with high-power pulsed infrared laser beams", "By releasing a chemical penetrator designed to ignite surface volatiles"],
    "Comment la mission Deep Impact de la NASA a-t-elle étudié la structure interne et les composants de la comète Tempel 1 le 4 juillet 2005 ?",
    ["En projetant un lourd percuteur en cuivre contre le noyau cométaire", "En déployant une foreuse robotisée pour prélever des carottes glacées", "En bombardant la surface de la comète avec des tirs de laser infrarouge", "En larguant un pénétrateur pyrotechnique destiné à enflammer les gaz"]],

  ["Which robotic European spacecraft became the first mission to rendezvous with, accompany, and orbit a comet as it traveled around the Sun?",
    ["Rosetta", "Giotto", "Dawn", "Stardust"],
    "Quelle sonde européenne est devenue la première mission spatiale à escorter et satelliser une comète lors de son voyage autour du Soleil ?",
    ["La sonde Rosetta", "La sonde Giotto", "La sonde Dawn", "La sonde Stardust"]],

  ["What robotic landing craft was detached from Rosetta in November 2014 to perform the first soft landing on comet 67P/Churyumov-Gerasimenko?",
    ["Philae", "Huygens", "Sojourner", "Hayabusa"],
    "Quel atterrisseur robotisé a été largué par Rosetta en novembre 2014 pour réussir le premier atterrissage en douceur sur une comète ?",
    ["L'atterrisseur Philae", "L'atterrisseur Huygens", "Le rover Sojourner", "La sonde Hayabusa"]],

  ["What unique distinction in interplanetary exploration did NASA's Dawn spacecraft establish between 2011 and 2018?",
    ["It became the first spacecraft to orbit two different extraterrestrial bodies", "It became the first probe to land softly on a dwarf planet without damage", "It returned the first core rock samples collected from the main asteroid belt", "It deployed an electric rover across the surface of an iron-nickel asteroid"],
    "Quelle distinction unique la sonde Dawn de la NASA a-t-elle établie entre 2011 et 2018 dans la ceinture principale d'astéroïdes ?",
    ["Elle est devenue la première sonde à orbiter deux corps extraterrestres distincts", "Elle a été la première sonde à atterrir en douceur sur une planète naine", "Elle a rapporté les premières roches prélevées dans la ceinture d'astéroïdes", "Elle a déployé un rover électrique sur un astéroïde de fer et de nickel"]],

  ["What efficient propulsion technology enabled the Dawn spacecraft to maneuver into orbit around both asteroid Vesta and dwarf planet Ceres?",
    ["Electrostatic xenon ion propulsion engines", "Solar radiation sails driven by solar photon pressure", "Nuclear thermal rocket engines burning liquid hydrogen", "Staged clusters of hypergolic bipropellant thrusters"],
    "Quelle technologie de propulsion très efficace a permis à la sonde Dawn de se satelliser successivement autour de Vesta et de la planète naine Cérès ?",
    ["Des propulseurs ioniques électrostatiques au xénon", "Des voiles solaires poussées par la pression de radiation lumineuse", "Des moteurs thermiques nucléaires brûlant de l'hydrogène liquide", "Des étages de propulseurs chimiques hypergoliques réallumables"]],

  ["Which JAXA spacecraft persevered through engine failures and communication blackouts to deliver the first grains of asteroid Itokawa to Earth in 2010?",
    ["Hayabusa", "Akatsuki", "Hiten", "Kaguya"],
    "Quelle sonde de la JAXA a surmonté des pannes de moteur et des coupures radio pour rapporter les premiers grains de l'astéroïde Itokawa en 2010 ?",
    ["La sonde Hayabusa", "La sonde Akatsuki", "La sonde Hiten", "La sonde Kaguya"]],

  ["How did JAXA's Hayabusa2 spacecraft access pristine subsurface material on carbonaceous asteroid Ryugu before collecting samples in 2019?",
    ["By firing an explosive projectile to create an artificial excavation crater", "By melting away surface volatile crusts using concentrated sunlight mirrors", "By dropping a seismic depth charge during an ultra-close hover approach", "By grinding through surface boulders using a rotary diamond-grit cutting disk"],
    "Comment la sonde Hayabusa2 de la JAXA a-t-elle accédé à la matière sous-terraine de l'astéroïde carboné Ryugu avant son prélèvement en 2019 ?",
    ["En tirant un projectile explosif pour creuser un cratère artificiel", "En sublimant la croûte superficielle à l'aide de miroirs solaires orientés", "En larguant une grenade sismique lors d'un vol stationnaire rapproché", "En rabotant les blocs de surface avec un disque rotatif diamanté"]],

  ["What technique did NASA's OSIRIS-REx spacecraft use to harvest surface material from near-Earth asteroid Bennu in October 2020?",
    ["Releasing a blast of pressurized nitrogen gas to stir particles into its collector", "Scooping up gravel with a heavy hydraulic steel clam-shell digging arm", "Sweeping magnetic particles onto an adhesive plate using permanent magnets", "Drawing loose sand into a canister using electrostatic suction tubes"],
    "Quelle technique la sonde OSIRIS-REx de la NASA a-t-elle employée pour recueillir des échantillons de l'astéroïde Bennu en octobre 2020 ?",
    ["Projeter un jet d'azote sous pression pour souffler les grains dans son collecteur", "Ramasser des graviers au moyen d'une benne preneuse hydraulique en acier", "Attirer des particules magnétiques sur une plaque adhésive par magnétisme", "Aspirer le sable meuble dans un réservoir grâce à des tubes électrostatiques"]],

  ["What planetary defense strategy did NASA's Double Asteroid Redirection Test (DART) demonstrate when it struck Dimorphos in September 2022?",
    ["Shortening the orbital period of an asteroid moon via kinetic impact redirection", "Pulverizing a hazardous asteroid into tiny harmless dust fragments in deep space", "Attaching an ion thruster pack directly to the asteroid to alter its trajectory", "Placing an artificial satellite into orbit to gravitationally tow the asteroid"],
    "Quelle stratégie de défense planétaire la mission DART de la NASA a-t-elle validée en percutant l'astéroïde Dimorphos en septembre 2022 ?",
    ["Raccourcir la période orbitale d'un astéroïde par un impact cinétique direct", "Pulvériser un astéroïde menaçant en une multitude de débris inoffensifs", "Fixer un moteur ionique sur l'astéroïde pour dévier lentement son orbite", "Placer un satellite massif en orbite pour remorquer l'astéroïde par gravité"]],

  // --- Section 8: Astrodynamics, Rocketry & Space Pioneers (9 questions) ---
  ["What is the name of the fuel-efficient two-impulse orbital maneuver used to transfer a spacecraft between two coplanar circular orbits?",
    ["A Hohmann transfer orbit", "A bi-elliptic transfer orbit", "A hyperbolic escape trajectory", "A geostationary transfer insertion"],
    "Comment nomme-t-on la manœuvre orbitale à deux impulsions très économe permettant de transférer un vaisseau entre deux orbites circulaires ?",
    ["Un transfert de Hohmann", "Un transfert bi-elliptique", "Une trajectoire hyperbolique d'échappement", "Une injection géostationnaire directe"]],

  ["How does an interplanetary probe gain kinetic energy and speed relative to the Sun during a gravitational slingshot pass of a planet?",
    ["By extracting a tiny fraction of the planet's orbital momentum around the Sun", "By igniting chemical propulsion engines at the point of closest planetary approach", "By converting the planet's surrounding magnetic fields into electrodynamic thrust", "By bouncing elastically off high-pressure aerodynamic shock waves in the atmosphere"],
    "Comment une sonde spatiale gagne-t-elle de la vitesse par rapport au Soleil lors d'une manœuvre d'assistance gravitationnelle planétaire ?",
    ["En captant une infime partie de la quantité de mouvement orbitale de la planète", "En allumant ses moteurs chimiques au point d'approche maximale de la planète", "En convertissant le champ magnétique planétaire en une poussée cinétique", "En rebondissant sur les ondes de choc aérodynamiques de la haute atmosphère"]],

  ["What fundamental mechanical equilibrium produces the five stable and quasi-stable Lagrange points in a celestial two-body system?",
    ["The exact balance between the gravitational attractions of both bodies and the centrifugal force", "The equilibrium between outgoing solar radiation pressure and incoming interstellar drag forces", "The harmonic resonance between the planetary magnetic dipole and the interplanetary plasma wind", "The alignment of the secondary body's orbital plane with the central galactic gravitational vector"],
    "Quel équilibre mécanique engendre les cinq points de Lagrange dans un système orbital à deux corps célestes ?",
    ["L'équilibre entre l'attraction gravitationnelle des deux corps et la force centrifuge", "L'équilibre entre la pression de radiation du Soleil et le freinage interstellaire", "La résonance harmonique entre le dipôle magnétique et le vent de plasma solaire", "L'alignement du plan orbital secondaire avec le vecteur gravitationnel galactique"]],

  ["In mission trajectory planning and orbital mechanics, what does the term delta-v quantify?",
    ["The total change in velocity required to complete all propulsive orbital maneuvers", "The maximum linear acceleration that human crew members can endure without injury", "The cumulative rate of atmospheric friction heating sustained during reentry", "The rate of radio telemetry signal attenuation as distance from Earth grows"],
    "En mécanique spatiale et en planification de vol, que quantifie précisément le terme « delta-v » ?",
    ["Le changement total de vitesse nécessaire pour accomplir toutes les manœuvres", "L'accélération linéaire maximale tolérée par un équipage humain sans syncope", "Le taux cumulé d'échauffement thermique par frottement lors de la rentrée", "La vitesse d'atténuation du signal radio au fur et à mesure de l'éloignement"]],

  ["What is the primary operational objective of an aerobraking maneuver executed by an orbital probe arriving at Mars or Venus?",
    ["Using repeated passes through the upper atmosphere to circularize the orbit with minimal fuel", "Scouring accumulated dust particles from delicate imaging systems using hypersonic winds", "Cooling the spacecraft bus and electronic components through high-altitude atmospheric convection", "Recharging onboard emergency secondary batteries through atmospheric lightning interactions"],
    "Quel est l'objectif premier d'une manœuvre d'aérofreinage effectuée par une sonde orbitale arrivant autour de Mars ou de Vénus ?",
    ["Ralentir et circulariser l'orbite par des passages répétés dans la haute atmosphère", "Nettoyer les optiques de caméras de la poussière au contact des vents hypersoniques", "Refroidir les circuits de bord de la sonde par convection atmosphérique en altitude", "Recharger les batteries de secours grâce aux décharges électriques de l'atmosphère"]],

  ["Why do electrostatic and Hall-effect ion thrusters achieve vastly superior propellant mass efficiency compared to chemical rockets?",
    ["They expel propellant ions at vastly higher exhaust velocities, yielding huge specific impulse", "They generate enormous momentary thrust values that accelerate spacecraft up to cruise speed", "They continuously harvest their own propellant propellant mass directly from cosmic hydrogen rays", "They operate without sustaining any energetic heat dissipation during long firings in space"],
    "Pourquoi les propulseurs ioniques électrostatiques offrent-ils un rendement massique très supérieur aux moteurs chimiques ?",
    ["Ils expulsent les ions à très grande vitesse, offrant une impulsion spécifique record", "Ils produisent une poussée brute instantanée colossale propulsant l'engin très vite", "Ils récoltent directement leur carburant à partir des atomes d'hydrogène de l'espace", "Ils fonctionnent sans dissiper la moindre chaleur thermique lors de longs allumages"]],

  ["Which Russian visionary published the classic mathematical ideal rocket equation relating propellant exhaustion speed to velocity in 1903?",
    ["Konstantin Tsiolkovsky", "Sergei Korolev", "Valentin Glushko", "Mikhail Tikhonravov"],
    "Quel pionnier russe a publié en 1903 l'équation fondamentale de l'astronautique reliant la vitesse d'éjection des gaz à la masse ?",
    ["Constantin Tsiolkovski", "Sergueï Korolev", "Valentin Glouchko", "Mikhaïl Tikhonravov"]],

  ["What is the minimum speed that an unpowered projectile must reach at Earth's surface to break free of Earth's gravitational field completely?",
    ["About eleven kilometres per second", "About eight kilometres per second", "About twenty-five kilometres per second", "About forty kilometres per second"],
    "Quelle vitesse minimale un projectile non propulsé doit-il atteindre à la surface de la Terre pour échapper définitivement à son attraction ?",
    ["Environ onze kilomètres par seconde", "Environ huit kilomètres par seconde", "Environ vingt-cinq kilomètres par seconde", "Environ quarante kilomètres par seconde"]],

  ["Which legendary Soviet aerospace engineer was known publicly for decades only as the mysterious 'Chief Designer' of the Soviet space program?",
    ["Sergei Korolev", "Wernher von Braun", "Vladimir Chelomey", "Valentin Glushko"],
    "Quel ingénieur aérospatial soviétique légendaire n'a été connu du grand public pendant des décennies que sous le titre de « Constructeur en chef » ?",
    ["Sergueï Korolev", "Wernher von Braun", "Vladimir Tchelomeï", "Valentin Glouchko"]]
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
  name: 'Space Exploration Missions & Probes',
  nameFr: 'Missions Spatiales et Sondes',
  slug: SLUG,
  category: 'science',
  tags: ['space', 'astronomy', 'engineering'],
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

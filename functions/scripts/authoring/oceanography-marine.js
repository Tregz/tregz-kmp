const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'oceanography-and-marine-ecosystems';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Section 1: Physical Structure of the Ocean (12 questions) ---
  ["Which oceanic layer is characterised by a rapid decrease in water temperature with increasing depth?",
    ["The thermocline", "The halocline", "The pycnocline", "The chemocline"],
    "Quelle couche océanique se caractérise par une diminution rapide de la température de l'eau avec la profondeur ?",
    ["La thermocline", "La halocline", "La pycnocline", "La chimiocline"]],

  ["Which layer of the ocean exhibits a steep vertical gradient in salinity?",
    ["The halocline", "The thermocline", "The lysocline", "The pycnocline"],
    "Quelle couche de l'océan présente un fort gradient vertical de salinité ?",
    ["La halocline", "La thermocline", "La lysocline", "La pycnocline"]],

  ["What is the oceanic layer where water density increases most rapidly with depth called?",
    ["The pycnocline", "The chemocline", "The epipelagic zone", "The mixed layer"],
    "Comment appelle-t-on la couche océanique où la masse volumique de l'eau augmente le plus rapidement avec la profondeur ?",
    ["La pycnocline", "La chimiocline", "La zone épipélagique", "La couche de mélange"]],

  ["What is the naturally occurring horizontal layer in the ocean where low sound speed allows acoustic waves to travel thousands of kilometres?",
    ["The SOFAR channel", "The Ekman layer", "The hadal conduit", "The benthic boundary"],
    "Quel est le chenal acoustique naturel dans l'océan où la vitesse minimale du son permet aux ondes de parcourir des milliers de kilomètres ?",
    ["Le canal SOFAR", "La couche d'Ekman", "Le chenal hadal", "La couche limite benthique"]],

  ["Why does sound focus and propagate over tremendous distances within the SOFAR channel?",
    ["Sound velocity reaches a minimum at that depth, refracting acoustic rays back into the channel core", "Salinity reaches its maximum saturation point, eliminating acoustic dispersion across water masses", "Hydrostatic pressure completely suppresses thermal vibration of dissolved salts", "Dense plankton layers form reflective acoustic mirrors that guide low frequencies"],
    "Pourquoi le son se focalise-t-il et se propage-t-il sur d'immenses distances dans le canal SOFAR ?",
    ["La vitesse du son y atteint un minimum, réfractant les rayons acoustiques vers le centre du chenal", "La salinité y atteint une saturation maximale, éliminant la dispersion des ondes sonores", "La pression hydrostatique y annule complètement l'agitation thermique des sels dissous", "Des nappes denses de plancton y forment des miroirs acoustiques réfléchissants"]],

  ["What is the maximum depth typically reached by the epipelagic or photic zone where photosynthesis can occur?",
    ["About two hundred metres", "About one thousand metres", "About fifty metres", "About four thousand metres"],
    "Quelle est la profondeur maximale généralement atteinte par la zone épipélagique ou euphotique où la photosynthèse est possible ?",
    ["Environ deux cents mètres", "Environ mille mètres", "Environ cinquante mètres", "Environ quatre mille mètres"]],

  ["Which wavelength of visible sunlight penetrates deepest into clear open-ocean water?",
    ["Blue light", "Red light", "Yellow light", "Infrared light"],
    "Quelle longueur d'onde de la lumière visible pénètre le plus profondément dans une eau océanique claire ?",
    ["La lumière bleue", "La lumière rouge", "La lumière jaune", "Le rayonnement infrarouge"]],

  ["Which color of visible sunlight is absorbed most rapidly within the first few metres of the ocean surface?",
    ["Red light", "Blue light", "Green light", "Violet light"],
    "Quelle couleur de la lumière solaire visible est absorbée le plus rapidement dans les premiers mètres de la surface de l'océan ?",
    ["La lumière rouge", "La lumière bleue", "La lumière verte", "La lumière violette"]],

  ["At what temperature does pure fresh water reach its maximum density, unlike typical seawater which becomes denser until freezing?",
    ["Four degrees Celsius", "Zero degrees Celsius", "Minus two degrees Celsius", "Eight degrees Celsius"],
    "À quelle température l'eau douce pure atteint-elle sa densité maximale, contrairement à l'eau de mer qui se densifie jusqu'au gel ?",
    ["Quatre degrés Celsius", "Zéro degré Celsius", "Moins deux degrés Celsius", "Huit degrés Celsius"]],

  ["What is the typical temperature range of the deep ocean water found beneath the main thermocline?",
    ["Between zero and three degrees Celsius", "Between ten and twelve degrees Celsius", "Between twenty and twenty-five degrees Celsius", "Below minus five degrees Celsius"],
    "Quelle est la plage de température typique des eaux profondes de l'océan situées sous la thermocline principale ?",
    ["Entre zéro et trois degrés Celsius", "Entre dix et douze degrés Celsius", "Entre vingt et vingt-cinq degrés Celsius", "Sous moins cinq degrés Celsius"]],

  ["How much hydrostatic pressure is added for roughly every ten metres of descent in the ocean?",
    ["About one atmosphere", "About ten atmospheres", "About one tenth of an atmosphere", "About five atmospheres"],
    "Quelle pression hydrostatique supplémentaire s'exerce environ tous les dix mètres de descente dans l'océan ?",
    ["Environ une atmosphère", "Environ dix atmosphères", "Environ un dixième d'atmosphère", "Environ cinq atmosphères"]],

  ["Which physical process causes acoustic waves in seawater to bend when passing through layers of differing temperature and salinity?",
    ["Refraction", "Diffraction", "Rarefaction", "Reverberation"],
    "Quel phénomène physique fait dévier les ondes acoustiques dans l'eau de mer lorsqu'elles traversent des couches de température et salinité variables ?",
    ["La réfraction", "La diffraction", "La raréfaction", "La réverbération"]],

  // --- Section 2: Oceanic Circulation & Dynamics (14 questions) ---
  ["What is the global density-driven ocean circulation system that redistributes heat around the planet commonly called?",
    ["Thermohaline circulation", "The Ekman transport", "The Hadley circulation", "The Walker circulation"],
    "Comment nomme-t-on le système planétaire de circulation océanique mû par les gradients de densité qui redistribue la chaleur ?",
    ["La circulation thermohaline", "Le transport d'Ekman", "La circulation de Hadley", "La circulation de Walker"]],

  ["Which two physical properties of seawater primarily govern its density and drive thermohaline circulation?",
    ["Temperature and salinity", "Pressure and dissolved oxygen", "Viscosity and chlorophyll concentration", "Alkalinity and turbidity"],
    "Quelles sont les deux propriétés physiques de l'eau de mer qui gouvernent principalement sa masse volumique et animent la circulation thermohaline ?",
    ["La température et la salinité", "La pression et l'oxygène dissous", "La viscosité et la concentration en chlorophylle", "L'alcalinité et la turbidité"]],

  ["Which large system of ocean currents carries warm surface water northward in the Atlantic Ocean and sends cold water southward at depth?",
    ["The Atlantic Meridional Overturning Circulation", "The Antarctic Circumpolar Current", "The Indian Ocean Dipole Gyre", "The Pacific Decadal Current"],
    "Quel grand système de courants transporte des eaux chaudes de surface vers le nord dans l'Atlantique et renvoie des eaux froides en profondeur ?",
    ["La circulation méridienne de retournement de l'Atlantique", "Le courant circumpolaire antarctique", "Le gyre dipolaire de l'océan Indien", "Le courant décadaire du Pacifique"]],

  ["What is the net horizontal movement of water at ninety degrees to the prevailing wind direction called?",
    ["Ekman transport", "Geostrophic flow", "Stokes drift", "Poiseuille transport"],
    "Comment appelle-t-on le déplacement horizontal net d'eau à angle droit par rapport à la direction du vent dominant ?",
    ["Le transport d'Ekman", "L'écoulement géostrophique", "La dérive de Stokes", "Le transport de Poiseuille"]],

  ["In the Northern Hemisphere, in which direction does net Ekman transport move relative to the prevailing wind?",
    ["Ninety degrees to the right", "Ninety degrees to the left", "Forty-five degrees directly downwind", "One hundred eighty degrees upwind"],
    "Dans l'hémisphère nord, vers quelle direction le transport net d'Ekman s'effectue-t-il par rapport au vent dominant ?",
    ["À quatre-vingt-dix degrés vers la droite", "À quatre-vingt-dix degrés vers la gauche", "À quarante-cinq degrés dans l'axe du vent", "À cent quatre-vingts degrés face au vent"]],

  ["Which apparent force, caused by Earth's planetary rotation, deflects moving ocean currents to the right in the Northern Hemisphere?",
    ["The Coriolis effect", "The centrifugal force", "The tidal tractive force", "The Lorentz force"],
    "Quelle force apparente, causée par la rotation de la Terre, dévie les courants marins vers la droite dans l'hémisphère nord ?",
    ["La force de Coriolis", "La force centrifuge", "La force tractrice des marées", "La force de Lorentz"]],

  ["What are the five large, circular wind-driven surface current systems that dominate the major ocean basins called?",
    ["Oceanic gyres", "Amphidromic loops", "Abyssal eddies", "Solitary solitons"],
    "Comment nomme-t-on les cinq grands systèmes circulaires de courants de surface entraînés par le vent qui dominent les bassins océaniques ?",
    ["Les gyres océaniques", "Les boucles amphidromiques", "Les tourbillons abyssaux", "Les solitons solitaires"]],

  ["Why are western boundary currents like the Gulf Stream and Kuroshio much narrower, deeper, and faster than eastern boundary currents?",
    ["Western intensification caused by the latitudinal increase of the Coriolis parameter", "Stronger benthic friction slowing down water masses along eastern margins", "Equatorial trade winds generating huge underwater dams on eastern coasts", "Submarine volcanoes blocking the northward flow on eastern continental slopes"],
    "Pourquoi les courants de bord ouest comme le Gulf Stream et le Kuroshio sont-ils bien plus étroits, profonds et rapides que les courants de bord est ?",
    ["L'intensification occidentale due à la variation en latitude du paramètre de Coriolis", "Le frottement benthique accru ralentissant les masses d'eau le long des bordures orientales", "Les alizés équatoriaux générant de vastes barrages sous-marins sur les côtes orientales", "Des volcans sous-marins bloquant le flux septentrional sur les talus orientaux"]],

  ["Which ocean current flows completely around the globe from west to east without being obstructed by any continental landmass?",
    ["The Antarctic Circumpolar Current", "The North Atlantic Drift", "The Agulhas Current", "The Equatorial Countercurrent"],
    "Quel courant marin tourne sans interruption d'ouest en est autour du globe sans être arrêté par aucune masse continentale ?",
    ["Le courant circumpolaire antarctique", "La dérive nord-atlantique", "Le courant des Aiguilles", "Le contre-courant équatorial"]],

  ["What oceanographic process lifts cold, dense, and nutrient-rich deep water toward the sunlit surface layer?",
    ["Upwelling", "Downwelling", "Subduction", "Entrainment"],
    "Quel processus océanographique fait remonter des eaux profondes, froides et riches en sels nutritifs vers la couche de surface ensoleillée ?",
    ["L'upwelling ou la remontée d'eau", "Le downwelling ou la plongée d'eau", "La subduction", "L'entraînement turbulent"]],

  ["Which coastal mechanism drives the major marine upwelling zones along the coasts of Peru and California?",
    ["Winds blowing parallel to the coast pushing surface waters offshore via Ekman transport", "Massive underground freshwater aquifers discharging along the continental edge", "Strong tidal bores carving deep underwater valleys into the shoreline", "Dense ice shelves melting rapidly and releasing cold subterranean currents"],
    "Quel mécanisme côtier engendre les grandes zones d'upwelling le long des côtes du Pérou et de la Californie ?",
    ["Des vents soufflant parallèlement à la côte chassant les eaux de surface vers le large par transport d'Ekman", "Des aquifères d'eau douce souterrains colossaux débouchant au bord du plateau", "De violents mascarets sculptant de profondes vallées sous-marines sur le littoral", "Des barrières de glace en fusion rapide expulsant des courants froids sous-marins"]],

  ["Which periodic coupled ocean-atmosphere phenomenon in the tropical Pacific leads to weakened trade winds and unusually warm eastern equatorial waters?",
    ["El Niño-Southern Oscillation", "The North Atlantic Oscillation", "The Indian Ocean Dipole", "The Pacific Decadal Oscillation"],
    "Quel phénomène périodique couplé océan-atmosphère dans le Pacifique tropical entraîne l'affaiblissement des alizés et le réchauffement des eaux orientales ?",
    ["L'oscillation australe El Niño", "L'oscillation nord-atlantique", "Le dipôle de l'océan Indien", "L'oscillation décennale du Pacifique"]],

  ["Which exceptionally cold and saline water mass forms in Antarctic polynyas and sinks to carpet the abyssal floors of the world ocean?",
    ["Antarctic Bottom Water", "North Atlantic Deep Water", "Mediterranean Intermediate Water", "Circumpolar Surface Water"],
    "Quelle masse d'eau exceptionnellement froide et dense se forme dans les polynies antarctiques et s'étale sur le plancher abyssal mondial ?",
    ["L'eau de fond antarctique", "L'eau profonde nord-atlantique", "L'eau intermédiaire méditerranéenne", "L'eau de surface circumpolaire"]],

  ["What are the shallow, counter-rotating paired helical circulation cells oriented parallel to the wind called?",
    ["Langmuir circulation", "Kelvin waves", "Rossby waves", "Rayleigh-Bénard convection"],
    "Comment nomme-t-on les cellules hélicoïdales de circulation superficielle couplées et contrarotatives alignées avec le vent ?",
    ["La circulation de Langmuir", "Les ondes de Kelvin", "Les ondes de Rossby", "La convection de Rayleigh-Bénard"]],

  // --- Section 3: Ocean Bathymetry & Marine Geology (14 questions) ---
  ["What is the gently sloping submerged fringe of a continent that extends from the shoreline to the shelf break called?",
    ["The continental shelf", "The continental slope", "The continental rise", "The abyssal plain"],
    "Comment nomme-t-on la bordure immergée en pente douce d'un continent qui s'étend du rivage jusqu'à la rupture de pente ?",
    ["Le plateau continental", "Le talus continental", "Le glacis continental", "La plaine abyssale"]],

  ["Which steep bathymetric feature connects the shallow continental shelf to the deep ocean floor?",
    ["The continental slope", "The continental rise", "The abyssal hill", "The mid-ocean ridge"],
    "Quel relief bathymétrique abrupt relie le plateau continental peu profond aux grands fonds océaniques ?",
    ["Le talus continental", "Le glacis continental", "La colline abyssale", "La dorsale médio-océanique"]],

  ["What is the thick wedge of sediment deposited at the base of the continental slope called?",
    ["The continental rise", "The submarine canyon", "The trench outer swell", "The fracture zone"],
    "Comment nomme-t-on l'épais prisme de sédiments accumulés au pied du talus continental ?",
    ["Le glacis continental", "Le canyon sous-marin", "Le bourrelet externe de fosse", "La zone de fracture"]],

  ["Which underwater erosional features, often carved by ancient rivers and turbidity currents, deeply incise the continental slope?",
    ["Submarine canyons", "Guyot terraces", "Mid-ocean rifts", "Transform faults"],
    "Quelles vallées sous-marines d'érosion, souvent creusées par des fleuves anciens et des courants de turbidité, entaillent le talus continental ?",
    ["Les canyons sous-marins", "Les terrasses de guyots", "Les rifts médio-océaniques", "Les failles transformantes"]],

  ["What are the vast, remarkably flat expanses of sediment-covered deep ocean floor found between three thousand and six thousand metres depth?",
    ["Abyssal plains", "Continental shelves", "Guyot summits", "Back-arc basins"],
    "Comment appelle-t-on les immenses étendues plates et sédimentées des grands fonds océaniques situées entre trois mille et six mille mètres ?",
    ["Les plaines abyssales", "Les plateaux continentaux", "Les sommets de guyots", "Les bassins arrière-arc"]],

  ["What is the continuous global underwater volcanic mountain chain that stretches over sixty-five thousand kilometres along divergent plate boundaries?",
    ["The mid-ocean ridge system", "The circum-Pacific trench belt", "The continental rift zone", "The Hawaiian-Emperor seamount chain"],
    "Comment nomme-t-on la chaîne continue de montagnes volcaniques sous-marines de plus de soixante-cinq mille kilomètres aux frontières divergentes ?",
    ["Le système des dorsales médio-océaniques", "La ceinture des fosses circum-pacifiques", "La zone de rift continental", "L'alignement volcanique Hawaï-Empereur"]],

  ["What is an isolated, flat-topped underwater volcanic mountain that was flattened by wave erosion before subsiding called?",
    ["A guyot", "A seamount", "An atoll", "A volcanic plug"],
    "Comment appelle-t-on un volcan sous-marin isolé au sommet aplati par l'érosion des vagues avant son affaissement ?",
    ["Un guyot", "Un mont sous-marin", "Un atoll", "Un culot volcanique"]],

  ["Which extreme bathymetric depression, situated in the Mariana Trench, is recognized as the deepest point in the world ocean?",
    ["Challenger Deep", "Milwaukee Deep", "The Java Trench", "The Tonga Trench"],
    "Quelle dépression bathymétrique extrême, située dans la fosse des Mariannes, constitue le point le plus profond de l'océan mondial ?",
    ["La fosse Challenger", "La fosse de Milwaukee", "La fosse de Java", "La fosse des Tonga"]],

  ["What is the approximate maximum depth recorded in the Mariana Trench at Challenger Deep?",
    ["Roughly eleven thousand metres", "Roughly six thousand metres", "Roughly sixteen thousand metres", "Roughly twenty-one thousand metres"],
    "Quelle est la profondeur maximale approximative mesurée dans la fosse des Mariannes au niveau de l'abîme Challenger ?",
    ["Environ onze mille mètres", "Environ six mille mètres", "Environ seize mille mètres", "Environ vingt et un mille mètres"]],

  ["What are the fast-moving underwater avalanches of sediment and water that carve canyons and deposit turbidite beds called?",
    ["Turbidity currents", "Thermohaline cascades", "Langmuir downwellings", "Geostrophic avalanches"],
    "Comment appelle-t-on ces avalanches sous-marines rapides d'eau et de sédiments qui creusent les canyons et déposent des turbidites ?",
    ["Les courants de turbidité", "Les cascades thermohalines", "Les plongées de Langmuir", "Les avalanches géostrophiques"]],

  ["What are the potato-sized mineral concretions rich in manganese, iron, nickel, and cobalt scattered across abyssal plains called?",
    ["Polymetallic nodules", "Barite chimlets", "Phosphate oolites", "Basaltic scoria"],
    "Comment nomme-t-on ces concrétions minérales de la taille d'une pomme de terre, riches en manganèse, fer et nickel, éparpillées sur les plaines abyssales ?",
    ["Les nodules polymétalliques", "Les cheminées de baryte", "Les oolites de phosphate", "Les scories basaltiques"]],

  ["Which distinctive volcanic rock structures form when basaltic magma erupts directly into cold deep-sea water and solidifies rapidly?",
    ["Pillow lavas", "Columnar joints", "Pumice rafts", "Pahoehoe toes"],
    "Quelles structures rocheuses volcaniques caractéristiques se forment quand du magma basaltique jaillit dans l'eau de mer froide et fige aussitôt ?",
    ["Les laves en coussins", "Les orgues volcaniques", "Les radeaux de ponces", "Les cordes de lave pahoehoe"]],

  ["Which biogenic deep-sea sediment is composed predominantly of the microscopic silica tests of diatoms and radiolarians?",
    ["Siliceous ooze", "Calcareous ooze", "Red pelagic clay", "Glacial marine till"],
    "Quel sédiment biogène des grands fonds se compose principalement des squelettes siliceux microscopiques de diatomées et de radiolaires ?",
    ["La boue siliceuse", "La boue calcaire", "L'argile rouge pélagique", "Le till glaciomarin"]],

  ["What is a ring-shaped coral reef structure that encircles a central marine lagoon without any exposed volcanic summit called?",
    ["An atoll", "A barrier reef", "A fringing reef", "A patch reef"],
    "Comment nomme-t-on un récif corallien annulaire qui enserre un lagon marin sans île volcanique centrale émergée ?",
    ["Un atoll", "Un récif barrière", "Un récif frangeant", "Un récif caillebotis"]],

  // --- Section 4: Pelagic & Benthic Zones (10 questions) ---
  ["Which oceanic depth zone, extending from two hundred to one thousand metres, is commonly referred to as the twilight zone?",
    ["The mesopelagic zone", "The epipelagic zone", "The bathypelagic zone", "The abyssopelagic zone"],
    "Quelle zone océanique, s'étendant de deux cents à mille mètres de profondeur, est couramment appelée la zone crépusculaire ?",
    ["La zone mésopélagique", "La zone épipélagique", "La zone bathypélagique", "La zone abyssopélagique"]],

  ["Which pitch-black zone of the open ocean spans the water column between one thousand and four thousand metres?",
    ["The bathypelagic zone", "The mesopelagic zone", "The abyssopelagic zone", "The hadalpelagic zone"],
    "Quelle zone ténébreuse de l'océan ouvert occupe la colonne d'eau entre mille et quatre mille mètres de profondeur ?",
    ["La zone bathypélagique", "La zone mésopélagique", "La zone abyssopélagique", "La zone hadopélagique"]],

  ["Which oceanic zone designates the extreme depths of ocean trenches below six thousand metres?",
    ["The hadal zone", "The abyssal zone", "The bathyal zone", "The littoral zone"],
    "Quelle zone océanique désigne les profondeurs extrêmes des fosses sous-marines au-delà de six mille mètres ?",
    ["La zone hadale", "La zone abyssale", "La zone bathyale", "La zone littorale"]],

  ["What is the zone of the marine pelagic water column directly overlying the continental shelf called?",
    ["The neritic zone", "The oceanic zone", "The limnetic zone", "The intertidal zone"],
    "Comment nomme-t-on la portion de la colonne d'eau marine pélagique située directement au-dessus du plateau continental ?",
    ["La zone néritique", "La zone océanique", "La zone limnétique", "La zone intertidale"]],

  ["Which comprehensive ecological realm encompasses the entire seafloor, from the high-tide splash zone to the hadal trenches?",
    ["The benthic zone", "The pelagic zone", "The neustonic realm", "The photic realm"],
    "Quel domaine écologique global englobe l'ensemble du fond marin, de la zone des embruns jusqu'aux fosses hadales ?",
    ["La zone benthique", "La zone pélagique", "Le domaine neustonique", "Le domaine photique"]],

  ["What ecological term describes marine organisms that drift with currents or swim too feebly to determine their horizontal trajectory?",
    ["Plankton", "Nekton", "Benthos", "Epifauna"],
    "Quel terme écologique désigne les organismes marins qui dérivent avec les courants ou nagent trop faiblement pour choisir leur trajectoire ?",
    ["Le plancton", "Le necton", "Le benthos", "L'épifaune"]],

  ["What term designates active marine swimmers capable of navigating freely against prevailing ocean currents, such as fish and cetaceans?",
    ["Nekton", "Plankton", "Benthos", "Meiofauna"],
    "Quel terme désigne les nageurs marins actifs capables de se déplacer librement à contre-courant, tels que les poissons et les cétacés ?",
    ["Le necton", "Le plancton", "Le benthos", "La méiofaune"]],

  ["What are marine animals that live attached to or crawling upon the surface of seabed sediments and rocks called?",
    ["Epifauna", "Infauna", "Meiofauna", "Macroplankton"],
    "Comment appelle-t-on les animaux marins qui vivent fixés ou mobiles à la surface des sédiments ou des roches du fond ?",
    ["L'épifaune", "L'endofaune", "La méiofaune", "Le macroplancton"]],

  ["What are microscopic benthic invertebrates that dwell in the interstitial spaces between grains of marine sand and sediment called?",
    ["Meiofauna", "Megafauna", "Pleuston", "Macrobenthos"],
    "Comment appelle-t-on les invertébrés benthiques microscopiques qui vivent dans les interstices entre les grains de sable et de sédiment ?",
    ["La méiofaune", "La mégafaune", "Le pleuston", "Le macrobenthos"]],

  ["What term describes the specialized ecological community of organisms living right at the surface water-air boundary layer?",
    ["The neuston", "The benthos", "The infauna", "The periphyton"],
    "Quel terme désigne la communauté écologique spécialisée d'organismes vivant précisément à l'interface eau-air de surface ?",
    ["Le neuston", "Le benthos", "L'endofaune", "Le périphyton"]],

  // --- Section 5: Seawater Chemistry & Physical Properties (15 questions) ---
  ["What is the average salinity of open-ocean seawater across the globe?",
    ["About thirty-five practical salinity units", "About twenty-five practical salinity units", "About forty-five practical salinity units", "About fifteen practical salinity units"],
    "Quelle est la salinité moyenne de l'eau de mer du grand large à travers le monde ?",
    ["Environ trente-cinq unités pratiques de salinité", "Environ vingt-cinq unités pratiques de salinité", "Environ quarante-cinq unités pratiques de salinité", "Environ quinze unités pratiques de salinité"]],

  ["Which dissolved inorganic ion is by far the most abundant by mass in typical open seawater?",
    ["Chloride", "Sodium", "Sulfate", "Magnesium"],
    "Quel ion inorganique dissous est de loin le plus abondant en masse dans l'eau de mer typique ?",
    ["Le chlorure", "Le sodium", "Le sulfate", "Le magnésium"]],

  ["Which positively charged dissolved ion is the most abundant cation in open-ocean seawater?",
    ["Sodium", "Potassium", "Calcium", "Strontium"],
    "Quel ion dissous chargé positivement est le cation le plus abondant dans l'eau de mer du large ?",
    ["Le sodium", "Le potassium", "Le calcium", "Le strontium"]],

  ["Which principle states that the major ionic constituents of seawater maintain constant proportions to each other regardless of total salinity?",
    ["Forchhammer's principle of constant proportions", "Le Chatelier's equilibrium principle", "The Bernoulli hydrodynamic principle", "Avogadro's gas law"],
    "Quel principe affirme que les constituants ioniques majeurs de l'eau de mer conservent des proportions relatives constantes quelle que soit la salinité ?",
    ["Le principe de Forchhammer sur les proportions constantes", "Le principe d'équilibre de Le Chatelier", "Le principe hydrodynamique de Bernoulli", "La loi des gaz d'Avogadro"]],

  ["What is the ocean depth below which the rate of calcium carbonate supply is matched and exceeded by its dissolution rate?",
    ["The calcite compensation depth", "The pycnocline threshold", "The oxygen minimum horizon", "The critical photic depth"],
    "Comment nomme-t-on la profondeur océanique sous laquelle le taux de dissolution du carbonate de calcium égale et dépasse son apport ?",
    ["La profondeur de compensation des calcites", "Le seuil de la pycnocline", "L'horizon de minimum d'oxygène", "La profondeur photique critique"]],

  ["What is the primary driver of modern ocean acidification observed across world oceans?",
    ["The absorption of anthropogenic atmospheric carbon dioxide", "Widespread agricultural nitrogen fertilizer runoff from rivers", "Submarine volcanic eruptions venting hydrochloric gas", "Acid mine drainage dispersing heavy sulfates into coastal seas"],
    "Quel est le moteur principal de l'acidification contemporaine observée dans les océans du monde ?",
    ["L'absorption du dioxyde de carbone atmosphérique d'origine anthropique", "Le ruissellement fluvial généralisé d'engrais azotés agricoles", "Les éruptions volcaniques sous-marines libérant de l'acide chlorhydrique", "Le drainage minier acide déversant de lourds sulfates sur les côtes"]],

  ["Which chemical species becomes depleted as ocean acidification progresses, making it difficult for calcifying organisms to build shells?",
    ["Carbonate ions", "Bicarbonate ions", "Silicate ions", "Sulfate ions"],
    "Quelle espèce chimique se raréfie au fil de l'acidification océanique, gênant la fabrication des coquilles et squelettes des organismes ?",
    ["Les ions carbonate", "Les ions bicarbonate", "Les ions silicate", "Les ions sulfate"]],

  ["Why does typical open seawater freeze at approximately minus 1.8 degrees Celsius rather than zero degrees Celsius?",
    ["Freezing point depression caused by dissolved salts", "High hydrostatic pressure near the sea surface", "Continuous kinetic motion caused by ocean swells", "The presence of dissolved organic compounds"],
    "Pourquoi l'eau de mer typique gèle-t-elle à environ moins 1,8 degré Celsius plutôt qu'à zéro degré Celsius ?",
    ["L'abaissement cryoscopique causé par les sels dissous", "La forte pression hydrostatique près de la surface", "L'agitation cinétique permanente due à la houle", "La présence de substances organiques dissoutes"]],

  ["What is the ocean layer, typically between two hundred and one thousand metres, where biological respiration severely depletes dissolved oxygen?",
    ["The oxygen minimum zone", "The benthic nepheloid layer", "The oligotrophic desert", "The hadal trench axis"],
    "Comment nomme-t-on la couche océanique, située entre deux cents et mille mètres, où la respiration biologique épuise l'oxygène dissous ?",
    ["La zone de minimum d'oxygène", "La couche néphéloïde benthique", "Le désert oligotrophe", "L'axe de fosse hadale"]],

  ["How does the exceptionally high specific heat capacity of seawater influence global weather and planetary climate?",
    ["It allows oceans to store enormous thermal energy, moderating planetary temperature swings", "It prevents warm tropical waters from ever evaporating into atmospheric moisture", "It causes polar sea ice to melt completely during every summer season", "It eliminates temperature gradients between the equator and poles"],
    "De quelle manière la capacité thermique massique très élevée de l'eau de mer influence-t-elle le climat planétaire ?",
    ["Elle permet aux océans de stocker une énorme énergie thermique, modérant les écarts de température", "Elle empêche les eaux chaudes tropicales de s'évaporer dans l'atmosphère", "Elle entraîne la fonte intégrale de la banquise polaire à chaque été", "Elle élimine les gradients de température entre l'équateur et les pôles"]],

  ["What process expels dense, concentrated salt brine into surrounding seawater during the formation of sea ice?",
    ["Brine rejection", "Sublimation", "Cryoturbation", "Osmotic pumping"],
    "Quel processus rejette une saumure dense et concentrée en sel dans l'eau sous-jacente lors de la formation de la banquise ?",
    ["L'expulsion de saumure", "La sublimation", "La cryoturbation", "Le pompage osmotique"]],

  ["What are the two predominant geological origins of dissolved salts present in the global ocean?",
    ["Continental rock weathering and hydrothermal fluid emissions", "Meteoritic dust influx and solar wind irradiation", "Volcanic ash fallout and deep glacial scouring", "Bacterial synthesis and cosmic ray spallation"],
    "Quelles sont les deux origines géologiques prédominantes des sels minéraux dissous dans l'océan mondial ?",
    ["L'altération des roches continentales et les émissions hydrothermales", "Les apports de poussières météoritiques et le vent solaire", "Les retombées de cendres volcaniques et l'érosion glaciaire", "La synthèse bactérienne et la spallation par rayons cosmiques"]],

  ["Which atmospheric gas is the most abundant by volume when dissolved in surface seawater, despite being largely non-reactive biologically?",
    ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"],
    "Quel gaz atmosphérique est le plus abondant en volume une fois dissous dans l'eau de mer de surface, bien que peu réactif biologiquement ?",
    ["L'azote", "L'oxygène", "Le dioxyde de carbone", "L'argon"]],

  ["What was the average pH value of open-ocean surface seawater during the pre-industrial era?",
    ["About 8.2", "About 7.0", "About 6.4", "About 9.1"],
    "Quelle était la valeur moyenne du pH des eaux de surface de l'océan ouvert à l'ère préindustrielle ?",
    ["Environ 8,2", "Environ 7,0", "Environ 6,4", "Environ 9,1"]],

  ["What vital geochemical function does the oceanic carbonate buffer system perform in seawater?",
    ["It resists large swings in pH when acids or bases are added", "It accelerates the precipitous sinking of particulate silica", "It binds free sodium into insoluble halite crusts", "It halts evaporation during hot tropical seasons"],
    "Quelle fonction géochimique vitale le système tampon des carbonates remplit-il dans l'eau de mer ?",
    ["Il atténue les variations brusques de pH lors de l'ajout d'acides ou de bases", "Il accélère la sédimentation rapide de la silice particulaire", "Il piège le sodium libre sous forme de croûtes d'halite insolubles", "Il bloque l'évaporation durant les saisons tropicales chaudes"]],

  // --- Section 6: Marine Ecosystems & Biological Adaptations (22 questions) ---
  ["Which keystone predator plays a vital role in North Pacific kelp forests by controlling sea urchin populations?",
    ["The sea otter", "The harbor seal", "The leopard shark", "The giant Pacific octopus"],
    "Quel prédateur clé de voûte joue un rôle protecteur essentiel dans les forêts de kelp du Pacifique Nord en régulant les oursins ?",
    ["La loutre de mer", "Le phoque commun", "Le requin-léopard", "La pieuvre géante du Pacifique"]],

  ["What are the photosynthetic single-celled dinoflagellates that live symbiotically inside reef-building coral polyps called?",
    ["Zooxanthellae", "Diatoms", "Coccolithophores", "Cyanobacteria"],
    "Comment nomme-t-on les dinoflagellés unicellulaires photosynthétiques qui vivent en symbiose dans les tissus des coraux bâtisseurs de récifs ?",
    ["Les zooxanthelles", "Les diatomées", "Les coccolithophores", "Les cyanobactéries"]],

  ["What primary environmental stressor triggers mass coral bleaching events on tropical reefs?",
    ["Prolonged elevated sea surface temperatures", "Brief dips in surface salinity after rain", "Subsurface volcanic carbon monoxide pulses", "Heavy predation by migratory sea birds"],
    "Quel stress environnemental majeur déclenche les épisodes de blanchissement massif des coraux sur les récifs tropicaux ?",
    ["Des températures de surface de la mer durablement élevées", "De brèves baisses de salinité après de fortes pluies", "Des émissions sous-marines de monoxyde de carbone", "Une prédation intense par des oiseaux marins migrateurs"]],

  ["What specialized aerial root structures allow mangrove trees to take up oxygen in anaerobic, waterlogged coastal soils?",
    ["Pneumatophores", "Haustoria", "Taproots", "Propagules"],
    "Quelles racines aériennes spécialisées permettent aux palétuviers de capter l'oxygène dans les sols côtiers gorgés d'eau et anoxiques ?",
    ["Les pneumatophores", "Les suçoirs", "Les racines pivotantes", "Les propagules"]],

  ["Which energy-rich inorganic chemical fuels the chemosynthetic primary producers around deep-sea hydrothermal vents?",
    ["Hydrogen sulfide", "Ferric oxide", "Methane hydrate", "Nitrous oxide"],
    "Quel composé chimique inorganique énergétique alimente les producteurs primaires chimiosynthétiques autour des sources hydrothermales profondes ?",
    ["Le sulfure d'hydrogène", "L'oxyde ferrique", "L'hydrate de méthane", "Le protoxyde d'azote"]],

  ["Where do giant hydrothermal vent tubeworms, Riftia pachyptila, house their sulfur-oxidizing symbiotic bacteria?",
    ["In the trophosome", "In the plume", "In the coelom", "In the gut"],
    "Où les vers tubicoles géants des sources hydrothermales, Riftia pachyptila, abritent-ils leurs bactéries symbiotiques sulfoxydantes ?",
    ["Dans le trophosome", "Dans le panache branchial", "Dans le cœlome", "Dans le tube digestif"]],

  ["What are deep-sea ecosystems where methane and hydrogen sulfide seep slowly through sediment without high volcanic heat called?",
    ["Cold seeps", "Black smokers", "Guyot vents", "White smokers"],
    "Comment nomme-t-on ces écosystèmes des fonds abyssaux où le méthane et les sulfures suintent lentement sans chaleur volcanique extrême ?",
    ["Les suintements froids", "Les fumeurs noirs", "Les évents de guyots", "Les fumeurs blancs"]],

  ["Which specialized genus of polychaete worms colonizes sunken whale skeletons on the deep seafloor to extract lipids from bones?",
    ["Osedax", "Riftia", "Alvinella", "Nereis"],
    "Quel genre spécialisé de vers polychètes colonise les squelettes de baleines coulés au fond des mers pour puiser les lipides des os ?",
    ["Les vers Osedax", "Les vers Riftia", "Les vers Alvinella", "Les néréis"]],

  ["Which biochemical reaction generates visible bioluminescent light in most marine organisms?",
    ["The oxidation of luciferin catalyzed by luciferase", "The hydrolysis of rhodopsin by retinal isomerase", "The cleavage of ATP by myosin heavy chains", "The degradation of chlorophyll by oxygen radicals"],
    "Quelle réaction biochimique produit de la lumière bioluminescente visible chez la plupart des organismes marins ?",
    ["L'oxydation de la luciférine catalysée par la luciférase", "L'hydrolyse de la rhodopsine par la rétinal-isomérase", "Le clivage de l'ATP par les chaînes lourdes de myosine", "La dégradation de la chlorophylle par les radicaux oxygénés"]],

  ["Which optical camouflage strategy involves mesopelagic animals emitting light from ventral photophores to match downwelling sunlight?",
    ["Counterillumination", "Aposematic coloring", "Disruptive mimicry", "Transparency scattering"],
    "Quelle stratégie de camouflage optique voit les animaux mésopélagiques émettre de la lumière ventrale pour égaler la clarté descendante ?",
    ["La contre-illumination", "La coloration aposématique", "Le mimétisme disruptif", "La dispersion transparente"]],

  ["What is the continuous downward shower of organic detritus sinking from surface waters into the deep ocean known as?",
    ["Marine snow", "Planktonic dust", "Benthic drift", "Abyssal silt"],
    "Comment nomme-t-on la chute continue de détritus organiques qui descend de la surface vers les grands fonds marins ?",
    ["La neige marine", "La poussière planctonique", "La dérive benthique", "Le limon abyssal"]],

  ["What is the synchronized daily vertical transit of zooplankton and pelagic fish from the deep twilight zone to surface waters at dusk called?",
    ["Diel vertical migration", "Seasonal tidal transit", "Geostrophic dispersion", "Anadromous migration"],
    "Comment appelle-t-on le déplacement vertical synchronisé quotidien du zooplancton et des poissons montant en surface au crépuscule ?",
    ["La migration verticale nycthémérale", "Le transit saisonnier des marées", "La dispersion géostrophique", "La migration anadrome"]],

  ["What creates the false seafloor acoustic reflection known as the deep-scattering layer detected on marine sonars?",
    ["Millions of migrating mesopelagic fish and invertebrates with gas-filled swim bladders", "Pockets of trapped subterranean petroleum rising slowly toward the continental slope", "A continuous dense layer of sinking polymetallic sediment suspended in the thermocline", "Submarine methane hydrate bubbles exploding periodically along continental rises"],
    "Qu'est-ce qui produit ce faux écho acoustique de fond marin nommé couche diffusante profonde sur les sonars ?",
    ["Des millions de poissons et d'invertébrés mésopélagiques munis de vessies natatoires", "Des poches de pétrole sous-marin montant lentement vers la rupture de pente", "Une nappe dense continue de particules polymétalliques en suspension", "Des bulles d'hydrate de méthane éclatant le long des glacis continentaux"]],

  ["Which coastal marine ecosystems are recognized as premier blue carbon sinks for their capacity to bury carbon in sediments for millennia?",
    ["Mangroves, salt marshes, and seagrass meadows", "Open-ocean pelagic gyres and desert reefs", "Sandy barrier beaches and gravel spits", "Submerged volcanic guyots and ridges"],
    "Quels écosystèmes marins côtiers sont reconnus comme des puits majeurs de carbone bleu pour leur enfouissement sédimentaire millénaire ?",
    ["Les mangroves, les marais salants et les herbiers marins", "Les gyres pélagiques du large et les récifs désertiques", "Les plages sableuses et les flèches de graviers", "Les guyots et les dorsales volcaniques sous-marines"]],

  ["How do microscopic coccolithophores influence global ocean chemistry and planetary climate?",
    ["By secreting calcium carbonate plates called coccoliths that sink and export carbon to the deep sea", "By generating massive toxic sulfide slicks that asphyxiate surrounding zooplankton", "By consuming dissolved silica to build dense glassy frustules that rapidly fossilize", "By converting dissolved molecular nitrogen directly into nitrous oxide greenhouse gas"],
    "De quelle façon les coccolithophores microscopiques influencent-ils la chimie des océans et le climat de la planète ?",
    ["En sécrétant des plaques de carbonate de calcium qui coulent et exportent du carbone vers les abysses", "En produisant des nappes toxiques de sulfures qui asphyxient le zooplancton environnant", "En consommant la silice dissoute pour bâtir des frustules de verre qui fossilisent", "En convertissant l'azote dissous directement en protoxyde d'azote gazeux à effet de serre"]],

  ["What is the largest animal known to have ever existed on Earth, which feeds primarily on Antarctic krill?",
    ["The blue whale", "The fin whale", "The sperm whale", "The whale shark"],
    "Quel est le plus grand animal connu ayant jamais vécu sur Terre, qui se nourrit principalement de krill antarctique ?",
    ["La baleine bleue", "Le rorqual commun", "Le grand cachalot", "Le requin-baleine"]],

  ["Which physiological adaptation prevents the blood and tissues of Antarctic notothenioid fish from freezing in sub-zero seawater?",
    ["Antifreeze glycoproteins that inhibit ice crystal growth", "Maintaining blood salt levels double that of ambient seawater", "Continuous vigorous muscle shivering to maintain internal heat", "A thick subcutaneous insulating layer of blubber beneath scales"],
    "Quelle adaptation physiologique empêche le sang et les tissus des poissons notothénioïdes antarctiques de geler dans l'eau sous zéro ?",
    ["Des glycoprotéines antigel qui inhibent la croissance des cristaux de glace", "Un taux de sels sanguins maintenu au double de celui de l'eau environnante", "Des frissons musculaires permanents produisant une chaleur endogène", "Une épaisse couche de graisse sous-cutanée protectrice sous les écailles"]],

  ["What is the primary role of the biological carbon pump in the world ocean?",
    ["Transporting biologically fixed organic carbon from the sunlit surface to the deep ocean interior", "Pumping dissolved carbon monoxide from volcanic trenches back into surface waters", "Converting deep-sea methane clathrates into dissolved bicarbonate ions", "Releasing trapped atmospheric carbon dioxide through respiration in coastal estuaries"],
    "Quel est le rôle principal de la pompe biologique de carbone dans l'océan mondial ?",
    ["Transférer le carbone organique fixé par les êtres vivants de la surface vers l'océan profond", "Refouler le monoxyde de carbone des fosses volcaniques vers les eaux de surface", "Convertir les clathrates de méthane abyssaux en ions bicarbonate dissous", "Libérer le dioxyde de carbone atmosphérique par la respiration des estuaires côtiers"]],

  ["Which mineral precipitates give black smoker hydrothermal vent plumes their characteristic dark color?",
    ["Iron and copper sulfides", "Calcium carbonate crystals", "Barium sulfate deposits", "Magnesium silicates"],
    "Quels minéraux précipités confèrent aux panaches des fumeurs noirs hydrothermaux leur teinte sombre caractéristique ?",
    ["Les sulfures de fer et de cuivre", "Les cristaux de carbonate de calcium", "Les dépôts de sulfate de baryum", "Les silicates de magnésium"]],

  ["Which compounds are predominantly responsible for the pale precipitates emitted by hydrothermal white smokers?",
    ["Compounds of barium, calcium, and silicon", "Pure crystals of copper and nickel", "Heavy deposits of ferric oxyhydroxide", "Amorphous blobs of elemental sulfur"],
    "Quels composés sont principalement responsables des précipités clairs rejetés par les fumeurs blancs hydrothermaux ?",
    ["Des composés de baryum, de calcium et de silicium", "Des cristaux purs de cuivre et de nickel", "De lourds dépôts d'oxyhydroxyde ferrique", "Des amas amorphes de soufre élémentaire"]],

  ["To which ancient evolutionary lineage of lobe-finned bony fishes do deep-sea coelacanths belong?",
    ["Sarcopterygii", "Actinopterygii", "Chondrichthyes", "Agnatha"],
    "À quelle lignée évolutive ancienne de poissons à nageoires charnues les cœlacanthes des grands fonds appartiennent-ils ?",
    ["Les sarcoptérygiens", "Les actinoptérygiens", "Les chondrichtyens", "Les agnathes"]],

  ["What chain of biological events commonly creates severe marine dead zones like that in the northern Gulf of Mexico?",
    ["Nutrient runoff fuels algal blooms, whose decomposition by aerobic bacteria depletes dissolved oxygen", "Offshore oil seepages coat the surface layer, preventing atmospheric oxygen diffusion into water", "Intense commercial bottom trawling pulverizes all benthic oxygen-producing organisms", "Submarine mud volcanoes release heavy hydrogen cyanide gas that poisons local fisheries"],
    "Quel enchaînement biologique crée couramment de graves zones mortes marines comme dans le nord du golfe du Mexique ?",
    ["L'apport d'engrais engendre des proliférations d'algues dont la décomposition bactérienne épuise l'oxygène", "Des suintements d'hydrocarbures étalent un film empêchant l'oxygène de l'air de se dissoudre", "Le chalutage de fond intensif pulvérise les organismes benthiques producteurs d'oxygène", "Des volcans de boue sous-marins émettent du cyanure d'hydrogène qui asphyxie la faune"]],

  // --- Section 7: Tides, Waves & Physical Dynamics (8 questions) ---
  ["What are the tides with the greatest tidal range, occurring when the Earth, Moon, and Sun are aligned at new and full moons?",
    ["Spring tides", "Neap tides", "Diurnal tides", "Apogean tides"],
    "Comment nomme-t-on les marées de plus grande amplitude, qui surviennent quand la Terre, la Lune et le Soleil sont alignés ?",
    ["Les marées de vives-eaux", "Les marées de mortes-eaux", "Les marées diurnes", "Les marées d'apogée"]],

  ["What are the tides with the smallest tidal range, occurring when the Moon is in its first or third quarter?",
    ["Neap tides", "Spring tides", "Equinoctial tides", "Perigean tides"],
    "Comment appelle-t-on les marées de plus faible amplitude, observées quand la Lune est en quadrature à son premier ou dernier quartier ?",
    ["Les marées de mortes-eaux", "Les marées de vives-eaux", "Les marées d'équinoxe", "Les marées de périgée"]],

  ["What are the geographical points in ocean basins where tidal amplitude is essentially zero, around which cotidal lines rotate?",
    ["Amphidromic points", "Cotidal epicenters", "Tidal nodes", "Seiche pivots"],
    "Comment appelle-t-on les points nodaux dans les bassins océaniques où le marnage est quasi nul et autour desquels tournent les marées ?",
    ["Les points amphidromiques", "Les épicentres cotidaux", "Les nœuds de marée", "Les pivots de seiche"]],

  ["How does an open-ocean tsunami wave behave physically as it crosses the deep ocean basin?",
    ["As a shallow-water wave because its wavelength is vastly greater than the ocean depth", "As a deep-water wave because its small wave height is dwarfed by water depth", "As a purely acoustic wave governed by the compressibility of seawater", "As an internal gravity wave oscillating within the main thermocline"],
    "Comment une onde de tsunami en plein large se comporte-t-elle physiquement en traversant le bassin océanique profond ?",
    ["Comme une onde en eau peu profonde car sa longueur d'onde est bien supérieure à la profondeur", "Comme une onde en eau profonde car sa faible cambrure est négligeable devant la profondeur", "Comme une onde acoustique pure gouvernée par la compressibilité de l'eau de mer", "Comme une onde interne oscillant au sein de la thermocline principale"]],

  ["What is the physical process whereby a tsunami wave slows down and dramatically increases in height as it enters shallow coastal water?",
    ["Shoaling", "Dispersion", "Rarefaction", "Thermal diffraction"],
    "Quel phénomène physique fait ralentir une onde de tsunami tout en augmentant spectaculairement sa hauteur en arrivant sur la côte ?",
    ["La surélévation par haut-fond ou shoaling", "La dispersion", "La raréfaction", "La diffraction thermique"]],

  ["What are abnormally large, spontaneous ocean surface waves formed by non-linear constructive wave interference called?",
    ["Rogue waves", "Internal seiches", "Tidal bores", "Capillary crests"],
    "Comment nomme-t-on ces vagues de surface géantes et soudaines formées par interférence constructive non linéaire ?",
    ["Les vagues scélérates", "Les seiches internes", "Les mascarets", "Les crêtes capillaires"]],

  ["Which sub-surface waves propagate along density interfaces such as the pycnocline within the interior of the water column?",
    ["Internal waves", "Capillary waves", "Infragravity waves", "Seismic sea swells"],
    "Quelles ondes sous-marines se propagent le long des discontinuités de densité comme la pycnocline au sein de la colonne d'eau ?",
    ["Les ondes internes", "Les ondes capillaires", "Les ondes infragravitaires", "Les houles sismiques"]],

  ["What is the primary restoring force acting on small ocean capillary waves with wavelengths under 1.7 centimetres?",
    ["Surface tension", "Earth's gravity", "The Coriolis acceleration", "Hydrostatic pressure"],
    "Quelle est la principale force de rappel qui s'exerce sur les petites ondelettes capillaires de moins de 1,7 centimètre ?",
    ["La tension superficielle", "La gravité terrestre", "L'accélération de Coriolis", "La pression hydrostatique"]],

  // --- Section 8: Oceanographic Milestones, Exploration & Instruments (5 questions) ---
  ["Which historic British naval expedition of 1872 to 1876 laid the scientific foundations of modern oceanography?",
    ["The HMS Challenger expedition", "The HMS Beagle voyage", "The HMS Terror voyage", "The HMS Endeavour expedition"],
    "Quelle expédition navale britannique historique de 1872 à 1876 a posé les fondations scientifiques de l'océanographie moderne ?",
    ["L'expédition du HMS Challenger", "Le voyage du HMS Beagle", "Le voyage du HMS Terror", "L'expédition du HMS Endeavour"]],

  ["In which bathyscaphe did Jacques Piccard and Don Walsh make the first historic human descent to the Challenger Deep in 1960?",
    ["The Trieste", "The Alvin", "The Nautile", "The Archimède"],
    "À bord de quel bathyscaphe Jacques Piccard et Don Walsh ont-ils accompli la première descente humaine dans la fosse Challenger en 1960 ?",
    ["Le Trieste", "L'Alvin", "Le Nautile", "L'Archimède"]],

  ["Which international observation network operates thousands of autonomous robotic profiling floats that drift across the global ocean?",
    ["The Argo program", "The TOPEX constellation", "The WOCE drifter array", "The GLOSS tide gauge network"],
    "Quel réseau international d'observation déploie des milliers de flotteurs robotisés autonomes profilant l'océan mondial ?",
    ["Le programme Argo", "La constellation TOPEX", "Le réseau de dériveurs WOCE", "Le réseau marégraphique GLOSS"]],

  ["What standard oceanographic sampling instrument combines Niskin bottles with electronic sensors for conductivity, temperature, and depth?",
    ["A CTD rosette", "A Secchi carousel", "A Nansen sledge", "A bathythermograph winch"],
    "Quel ensemble d'échantillonnage océanographique associe des bouteilles de Niskin à des capteurs de conductivité, température et profondeur ?",
    ["Une rosette CTD", "Un carrousel de Secchi", "Un traîneau de Nansen", "Un treuil bathythermographe"]],

  ["Which simple white circular disk is lowered into ocean water to measure water clarity and the depth of light penetration?",
    ["The Secchi disk", "The Ekman plate", "The Beaufort dial", "The Forel-Ule disc"],
    "Quel disque blanc circulaire est immergé dans l'eau de mer pour mesurer la transparence et la profondeur de pénétration lumineuse ?",
    ["Le disque de Secchi", "Le plateau d'Ekman", "Le cadran de Beaufort", "Le disque de Forel-Ule"]],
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
  name: 'Oceanography & Marine Ecosystems',
  nameFr: 'Océanographie et Écosystèmes Marins',
  slug: SLUG,
  category: 'science',
  tags: ['oceanography', 'marine-biology', 'earth-science'],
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

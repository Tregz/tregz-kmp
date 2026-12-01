const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'ecology-and-biome-conservation';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Section 1: Terrestrial Biomes of the World (Q1 - Q15) ---
  ["Which terrestrial biome is characterized by permafrost, extremely low temperatures, and dwarf shrub vegetation?",
    ["The tundra", "The temperate grassland", "The chaparral", "The tropical savanna"],
    "Quel biome terrestre est caractérisé par un pergélisol continu, de très basses températures et des arbustes nains ?",
    ["La toundra", "La prairie tempérée", "Le maquis méditerranéen", "La savane tropicale"]],

  ["Which biome is the largest continuous terrestrial biome on Earth, dominated by cold-tolerant coniferous gymnosperms?",
    ["The taiga or boreal forest", "The temperate deciduous forest", "The tropical rainforest", "The alpine grassland"],
    "Quel biome constitue la plus vaste formation forestière terrestre continue de la planète, dominée par des conifères ?",
    ["La taïga ou forêt boréale", "La forêt tempérée décidue", "La forêt tropicale humide", "La prairie alpine"]],

  ["What seasonal phenomenon primarily characterizes dominant trees in temperate deciduous forests before winter sets in?",
    ["Leaf abscission", "Continuous resin secretion", "Complete root dormancy", "Deep trunk hollow formation"],
    "Quel phénomène saisonnier caractérise principalement les arbres dominants des forêts tempérées caducifoliées avant l'hiver ?",
    ["L'abscission foliaire", "La sécrétion continue de résine", "La dormance racinaire complète", "Le creusement du tronc"]],

  ["Why are soils in tropical rainforests typically nutrient-poor despite supporting massive biomass and biodiversity?",
    ["Rapid uptake by plants and intense weathering leach nutrients away", "Cold subterranean temperatures prevent organic decomposition", "Anaerobic conditions stop fungal mineralization of litter", "High soil salinity destroys all mineral cation exchange sites"],
    "Pourquoi les sols des forêts tropicales humides sont-ils pauvres en nutriments malgré une biomasse colossale ?",
    ["L'assimilation rapide par les plantes et le lessivage épuisent le sol", "Les températures souterraines glaciales bloquent la décomposition", "Des conditions anoxiques empêchent la minéralisation fongique", "Une forte salinité détruit tous les sites d'échange de cations"]],

  ["Which biome features an open tree canopy above continuous grasses and is shaped by recurrent seasonal fires and large herbivores?",
    ["The tropical savanna", "The temperate rainforest", "The boreal taiga", "The polar desert"],
    "Quel biome présente une canopée clairsemée au-dessus d'un tapis continu d'herbacées et dépend des feux saisonniers réguliers ?",
    ["La savane tropicale", "La forêt tempérée humide", "La taïga boréale", "Le désert polaire"]],

  ["What adaptation enables many chaparral shrubs to regenerate rapidly following periodic Mediterranean wildfires?",
    ["Heat-activated serotinous seeds and underground lignotubers", "Rapid water transpiration through broad photosynthetic leaves", "Subterranean bulb dormancy lasting several centuries", "Aerial photosynthetic prop roots absorbing water vapor"],
    "Quelle adaptation permet à de nombreux arbustes du chaparral de se régénérer promptement après un incendie récurrent ?",
    ["Des graines sérotineuses activées par le feu et des lignotubers", "Une transpiration foliaire continue par de larges limbes", "Une dormance bulbaire souterraine durant plusieurs siècles", "Des racines adventices aériennes captant la vapeur d'eau"]],

  ["Which soil order, noted for a thick, dark, organic-rich surface horizon, underlies many temperate prairies and steppes?",
    ["Mollisols", "Oxisols", "Aridisols", "Gelisols"],
    "Quel ordre de sol, remarquable pour son horizon superficiel sombre et riche en matière organique, caractérise les steppes ?",
    ["Les mollisols", "Les oxisols", "Les aridisols", "Les gélisols"]],

  ["What is the primary climatological threshold that defines a terrestrial desert biome?",
    ["Annual precipitation of less than 250 millimetres", "Mean summer temperatures exceeding 45 degrees Celsius", "Complete absence of nocturnal cloud cover all year", "Continuous gale-force surface winds throughout the winter"],
    "Quel seuil climatologique fondamental définit l'appartenance d'une région au biome désertique ?",
    ["Des précipitations annuelles inférieures à 250 millimètres", "Des températures estivales moyennes dépassant 45 degrés Celsius", "Une absence totale de couverture nuageuse durant la nuit", "Des rafales de vent permanent balayant la surface l'hiver"]],

  ["How does Crassulacean Acid Metabolism (CAM) enable desert succulents to minimize daytime water loss?",
    ["By fixing carbon dioxide into organic acids exclusively at night", "By releasing oxygen continuously during daylight hours", "By keeping all epidermal lenticels permanently closed", "By conducting carbon fixation exclusively within root hairs"],
    "Comment le métabolisme acide crassulacéen (CAM) permet-il aux plantes succulentes de limiter leurs pertes hydriques ?",
    ["En fixant le dioxyde de carbone sous forme d'acides organiques la nuit", "En libérant de l'oxygène en continu durant les heures de plein jour", "En maintenant les lenticelles épidermiques hermétiquement closes", "En réalisant la fixation du carbone exclusivement dans les racines"]],

  ["Where is the world's most extensive temperate rainforest biome located?",
    ["The Pacific Northwest coast of North America", "The central interior of the Eurasian continent", "The northern Sahara margin along the Sahel belt", "The southern tip of the southern African plateau"],
    "Où se situe la plus vaste bande de forêt tempérée humide de la planète ?",
    ["La côte nord-ouest pacifique de l'Amérique du Nord", "L'intérieur continental central du bouclier eurasien", "La bordure nord-saharienne le long de la bande sahélienne", "L'extrémité méridionale du plateau continental africain"]],

  ["What abiotic factor sets the ultimate upper elevation boundary for tree growth at the alpine treeline?",
    ["Insufficient growing-season warmth to form new woody tissue", "Excessive atmospheric oxygen concentration at altitude", "Heavy snow accumulation suffocating photosynthetic needles", "Extreme competition from deep-rooted lowland grasses"],
    "Quel facteur abiotique dicte la limite altitudinale supérieure de la forêt en milieu alpin ?",
    ["Une chaleur saisonnière insuffisante pour édifier des tissus ligneux", "Une concentration excessive d'oxygène atmosphérique en altitude", "Une accumulation nivale étouffant les aiguilles photosynthétiques", "Une compétition féroce exercée par les graminées de basse plaine"]],

  ["How do epiphytic orchids and bromeliads obtain water and mineral nutrients high in the tropical rainforest canopy?",
    ["From rainfall, atmospheric moisture, and airborne organic debris", "By tapping deep into the host tree's xylem vascular vessels", "Through symbiotic mycorrhizal links running into the forest floor", "By absorbing mineral sap leaking from herbivore wounds on bark"],
    "Comment les orchidées et broméliacées épiphytes obtiennent-elles eau et minéraux au sommet de la canopée tropicale ?",
    ["Par les précipitations, l'humidité ambiante et les poussières", "En prélevant la sève brute dans les vaisseaux ligneux de l'arbre", "Grâce à des cordons mycorhiziens plongeant jusqu'au sol forestier", "En absorbant les exsudats de sève suintant des morsures d'insectes"]],

  ["Which of the following is classified as a cold desert biome rather than a subtropical hot desert?",
    ["The Gobi Desert", "The Sonoran Desert", "The Mojave Desert", "The Thar Desert"],
    "Lequel des déserts suivants est classé comme un désert froid continental plutôt que subtropical chaud ?",
    ["Le désert de Gobi", "Le désert de Sonora", "Le désert des Mojaves", "Le désert du Thar"]],

  ["What characteristic soil type, marked by acidic leachate and ash-gray upper horizons, dominates the taiga biome?",
    ["Podzols or spodosols", "Chernozems or black earths", "Vertisols with swelling clays", "Oxisols rich in aluminum"],
    "Quel type de sol caractéristique, marqué par un lessivage acide et un horizon supérieur gris cendré, domine la taïga ?",
    ["Les podzols ou spodosols", "Les tchernozioms ou terres noires", "Les vertisols à argiles gonflantes", "Les oxisols riches en aluminium"]],

  ["Why do arctic tundra ecosystems exhibit relatively low resilience to prolonged anthropogenic disturbance?",
    ["Slow metabolic rates and minimal species functional redundancy", "Excessively rapid microbial decay exhausting soil organic matter", "Extreme year-round evaporation causing pervasive soil salinity", "Constant hyper-predation depleting primary consumer reserves"],
    "Pourquoi les écosystèmes de la toundra arctique présentent-ils une faible résilience face aux perturbations humaines ?",
    ["Des rythmes métaboliques lents et une faible redondance fonctionnelle", "Une minéralisation microbienne trop rapide épuisant le substrat", "Une évaporation annuelle extrême provoquant la salinisation du sol", "Une prédation incessante décimant les consommateurs primaires"]],

  // --- Section 2: Ecological Hierarchy & Levels of Organization (Q16 - Q25) ---
  ["In the hierarchy of ecological organization, which level consists of all interacting populations of different species in a given area?",
    ["The biological community", "The local population", "The abiotic landscape", "The regional biome"],
    "Dans la hiérarchie écologique, quel niveau regroupe l'ensemble des populations de différentes espèces interagissant dans une zone ?",
    ["La communauté biologique", "La population locale", "Le paysage abiotique", "Le biome régional"]],

  ["What critical dimension distinguishes an ecosystem from a biological community?",
    ["The inclusion of physical and chemical abiotic components", "The strict restriction to photosynthetic autotrophic organisms", "The exclusion of all microscopic decomposers and viruses", "The requirement for permanent geographical borders"],
    "Quelle composante essentielle distingue un écosystème d'une communauté biologique ou biocénose ?",
    ["L'inclusion des facteurs physico-chimiques abiotiques du milieu", "La restriction exclusive aux végétaux autotrophes chlorophylliens", "L'exclusion des micro-organismes décomposeurs et des virus", "L'obligation de posséder des frontières géographiques étanches"]],

  ["What ecological term denotes a transitional zone between two distinct biological communities or biomes?",
    ["An ecotone", "An ecotype", "An ecological guild", "An endemic refugium"],
    "Quel terme écologique désigne une zone de transition progressive entre deux communautés biologiques ou biomes adjacents ?",
    ["Un écotone", "Un écotype", "Une guilde écologique", "Un refuge endémique"]],

  ["What term describes the unique environmental conditions and altered species composition found at the boundary between two adjacent habitats?",
    ["The edge effect", "The founder effect", "The bottleneck effect", "The rescue effect"],
    "Quel concept décrit les conditions environnementales modifiées et la composition spécifique propre à la frontière de deux habitats ?",
    ["L'effet de lisière", "L'effet fondateur", "L'effet d'étranglement", "L'effet de sauvetage"]],

  ["What constitutes the biosphere on Earth?",
    ["The global sum of all ecosystems supporting living organisms", "The upper atmospheric stratosphere where dormant fungal spores circulate", "The crustal layer containing fossilized organic compounds", "The polar ice sheets regulating planetary solar albedo"],
    "Qu'englobe la biosphère terrestre dans son acception globale ?",
    ["L'ensemble de tous les écosystèmes planétaires abritant la vie", "La couche haute de l'atmosphère où circulent des spores fongiques", "L'écorce rocheuse profonde renfermant des hydrocarbures fossiles", "Les calottes polaires contrôlant l'albédo solaire de la planète"]],

  ["What primarily determines the geographic distribution of terrestrial biomes across the globe?",
    ["Regional patterns of mean annual temperature and precipitation", "Subterranean geothermal heat flow through continental plates", "Variations in Earth's geomagnetic field strength over epochs", "The historical migration pathways of ancient hominid tribes"],
    "Qu'est-ce qui détermine principalement la répartition géographique des grands biomes terrestres sur le globe ?",
    ["Les régimes régionaux de température et de précipitations annuelles", "Le flux géothermique profond traversant les plaques continentales", "Les variations d'intensité du champ géomagnétique planétaire", "Les voies de migration historiques des tribus hominidées anciennes"]],

  ["In community ecology, what is a guild?",
    ["A group of species that exploit the same class of environmental resources in a similar way", "A monophyletic taxonomic family sharing identical reproductive organs and floral symmetry", "A flock of migratory birds flying together along a continental flyway", "A symbiotic consortium of fungi and algae forming a single thallus"],
    "En écologie des communautés, qu'appelle-t-on une guilde ?",
    ["Un groupe d'espèces exploitant le même type de ressources de façon analogue", "Une famille botanique partageant une symétrie florale rigoureusement identique", "Un groupe d'oiseaux migrateurs voyageant de concert le long d'un couloir aérien", "Un consortium symbiotique entre algues et champignons formant un thalle unique"]],

  ["Which criterion is required for a group of organisms to be formally defined as a single biological population?",
    ["They belong to the same species and inhabit the same area at the same time", "They consume exactly the same trophic guild of living prey items across all seasons", "They possess completely identical genotypes across all genetic loci", "They migrate simultaneously across continental boundaries twice a year"],
    "Quel critère est requis pour qu'un ensemble d'organismes forme formellement une population biologique ?",
    ["Appartenir à la même espèce et occuper le même espace au même moment", "Consommer strictement les mêmes proies au fil de toutes les saisons", "Posséder un patrimoine génétique rigoureusement identique sur chaque locus", "Effectuer une migration transcontinentale coordonnée deux fois par an"]],

  ["Which of the following is categorized as a biotic factor within an ecosystem?",
    ["Symbiotic nitrogen-fixing soil bacteria", "Soil mineral pore water pH", "Dissolved atmospheric carbon dioxide", "Solar photosynthetically active radiation"],
    "Lequel des éléments suivants est catégorisé comme un facteur biotique au sein d'un écosystème ?",
    ["Les bactéries symbiotiques fixatrices d'azote", "Le potentiel hydrogène de la solution du sol", "Le dioxyde de carbone atmosphérique dissous", "Le rayonnement solaire photosynthétiquement actif"]],

  ["In landscape ecology, what term designates the most extensive and connected landscape element that surrounds habitat patches?",
    ["The matrix", "The corridor", "The stepping stone", "The ecocline"],
    "En écologie du paysage, quel terme désigne l'élément continu et dominant qui enveloppe les îlots d'habitats fragmentés ?",
    ["La matrice", "Le corridor", "Le pas japonais", "L'écocline"]],

  // --- Section 3: Population Ecology & Demographics (Q26 - Q40) ---
  ["Which mathematical model describes population growth under ideal, unlimited environmental conditions?",
    ["Exponential growth", "Logistic growth", "Linear decay", "Hyperbolic stabilization"],
    "Quel modèle mathématique décrit la croissance d'une population placée dans des conditions idéales aux ressources illimitées ?",
    ["La croissance exponentielle", "La croissance logistique", "La décroissance linéaire", "La stabilisation hyperbolique"]],

  ["What does the parameter K represent in the standard Verhulst logistic growth equation?",
    ["The maximum population size that the environment can sustainably support", "The minimum density required to avoid severe inbreeding depression", "The intrinsic per capita rate of population increase under zero competition", "The generation time separating parent organisms from mature offspring"],
    "Que représente le paramètre K dans l'équation classique de croissance logistique de Verhulst ?",
    ["La taille maximale de population que le milieu peut soutenir durablement", "Le seuil minimal évitant une dépression de consanguinité irréversible", "Le taux intrinsèque d'accroissement par tête en l'absence de concurrence", "L'intervalle de temps séparant les géniteurs de leur descendance adulte"]],

  ["Which of the following limiting factors acts in a density-dependent manner on a wild population?",
    ["Infectious disease transmission", "A catastrophic volcanic ash fall", "An unseasonal killing frost", "A tidal storm surge"],
    "Lequel des facteurs limitants suivants agit de manière dépendante de la densité sur une population sauvage ?",
    ["La transmission d'une maladie infectieuse", "La retombée destructrice de cendres volcaniques", "Une gelée tardive printanière imprévue", "Une onde de submersion marine violente"]],

  ["Which event exemplifies a density-independent control on population size?",
    ["A severe drought drying out seasonal waterholes", "Intra-specific territorial disputes over nest cavities", "Increased transmission of intestinal helminth parasites", "Starvation due to local overgrazing of palatable grasses"],
    "Quel événement illustre une régulation indépendante de la densité sur l'effectif d'une population ?",
    ["Une sécheresse sévère tarissant les points d'eau saisonniers", "Des affrontements territoriaux pour les cavités de nidification", "Une transmission accrue de vers nématodes intestinaux", "Une famine due au surpâturage local des graminées tendres"]],

  ["Which life-history trait is characteristic of an r-selected species?",
    ["Producing large numbers of small offspring with minimal parental care", "Late sexual maturity combined with prolonged juvenile dependency", "High maternal energetic investment into single offspring", "Extended adult lifespans and repeated annual breeding bouts"],
    "Quel trait d'histoire de vie caractérise classiquement une espèce à stratégie r ?",
    ["Une progéniture nombreuse et minuscule sans investissement parental", "Une maturité sexuelle très tardive avec un sevrage prolongé", "Un investissement énergétique maternel colossal par petit", "Une longue espérance de vie adulte avec pontes répétées"]],

  ["Which animal is an example of an organism exhibiting classic K-selected life-history characteristics?",
    ["The African savanna elephant", "The gregarious migratory desert locust", "The Atlantic oyster", "The common housefly"],
    "Quel animal représente un exemple classique d'organisme à stratégie démographique K ?",
    ["L'éléphant de savane africain", "Le criquet pèlerin grégaire du désert", "L'huître plate atlantique", "La mouche domestique commune"]],

  ["What shape characterizes a Type I survivorship curve, as observed in humans and large mammals?",
    ["High juvenile survival with mortality concentrated late in life", "Constant mortality rate experienced equally across all age classes", "Extremely high infant mortality followed by flat adult survival", "Stepwise mortality peaks alternating with synchronized moults"],
    "Quel profil caractérise une courbe de survie de type I, telle qu'observée chez les humains et les grands mammifères ?",
    ["Une forte survie juvénile avec une mortalité concentrée en fin de vie", "Un taux de mortalité constant frappant indifféremment chaque classe d'âge", "Une hécatombe juvénile précoce suivie d'une stabilisation adulte", "Des pics de mortalité périodiques calqués sur des mues successives"]],

  ["Which organism typically exhibits a Type II survivorship curve, showing a relatively constant death rate throughout life?",
    ["Adult songbirds and small lizards", "Pelagic bony fishes producing millions of eggs", "Giant sequoia trees in montane forests", "Marine bivalves spawning broadcast larvae"],
    "Quel organisme présente typiquement une courbe de survie de type II, avec un taux de mortalité constant à tout âge ?",
    ["Les passereaux adultes et les petits lézards", "Les poissons osseux pélagiques libérant des millions d'œufs", "Les séquoias géants des pentes montagneuses humides", "Les bivalves marins expulsant leurs larves dans le plancton"]],

  ["Why do marine invertebrates like oysters typically exhibit a Type III survivorship curve?",
    ["Massive mortality occurs in planktonic larvae, but survivors live long lives", "Adults die immediately after releasing their first clutch of eggs", "Constant predation affects all life stages in equal proportion", "Disease strikes only fully mature reproductive individuals"],
    "Pourquoi les invertébrés marins comme les huîtres affichent-ils une courbe de survie de type III ?",
    ["Les larves subissent une mortalité massive, mais les rescapés vivent longtemps", "Les adultes meurent tous sitôt leur première ponte accomplie", "Une prédation permanente frappe également tous les stades de développement", "Les pathologies n'infectent que les géniteurs pleinement matures"]],

  ["In the Lincoln-Petersen mark-recapture method, what is calculated from the ratio of marked to unmarked individuals in a second sample?",
    ["The total population size", "The net primary productivity", "The intrinsic carrying capacity", "The average dispersal radius"],
    "Dans la méthode de capture-marquage-recapture de Lincoln-Petersen, que calcule-t-on à partir des individus marqués recapturés ?",
    ["La taille totale de la population", "La productivité primaire nette", "La capacité de charge du milieu", "Le rayon moyen de dispersion"]],

  ["What phenomenon occurs when individual biological fitness declines as population density falls below a critical threshold?",
    ["The Allee effect", "Competitive release", "Trophic enrichment", "Character displacement"],
    "Quel phénomène survient lorsque la valeur sélective des individus diminue quand la densité passe sous un seuil critique ?",
    ["L'effet Allee", "Le relâchement compétitif", "L'enrichissement trophique", "Le déplacement de caractères"]],

  ["In demographic life-table analysis, what constitutes a cohort?",
    ["A group of individuals born during the same time interval", "A cluster of species occupying identical ecological niches", "An assemblage of predators hunting the same prey population", "A seasonal flock migrating to the same wintering grounds"],
    "Dans une table de survie démographique, qu'appelle-t-on une cohorte ?",
    ["Un groupe d'individus nés au cours du même intervalle de temps", "Un groupe d'espèces occupant des niches écologiques indiscernables", "Un ensemble de prédateurs ciblant la même population de proies", "Un rassemblement d'oiseaux migrant vers le même quartier d'hivernage"]],

  ["How did Richard Levins define a metapopulation in his classic 1969 ecological model?",
    ["A population of local populations linked by occasional dispersal", "A panmictic breeding swarm spanning an entire continent", "A group of sterile clones incapable of sexual exchange", "A permanent genetic hybrid zone between two subspecies"],
    "Comment Richard Levins a-t-il défini une métapopulation dans son modèle théorique de 1969 ?",
    ["Une population de populations locales reliées par une dispersion occasionnelle", "Un rassemblement reproducteur panmictique à l'échelle d'un continent entier", "Un ensemble de clones stériles incapables de recombinaison génétique", "Une zone d'hybridation permanente et stable entre deux sous-espèces"]],

  ["In Pulliam's source-sink demographic model, what characterizes a sink habitat patch?",
    ["Local reproduction is insufficient to balance local mortality without immigration", "Emigration consistently exceeds local immigration over multiple years", "Per capita resource abundance is the highest in the entire regional landscape", "Predators are completely excluded by physical geographical barriers"],
    "Dans le modèle démographique source-puits de Pulliam, quelle propriété caractérise un habitat qualifié de puits ?",
    ["La reproduction locale ne compense pas la mortalité sans immigration", "L'émigration dépasse systématiquement l'immigration locale chaque saison", "Les ressources disponibles par tête y sont les plus abondantes du paysage", "Les prédateurs naturels y sont exclus par des barrières physiques"]],

  ["When a biological population reaches its environmental carrying capacity K under logistic growth, what value does its net growth rate dN/dt approach?",
    ["Zero", "Plus infinity", "Minus one", "The value of r"],
    "Lorsqu'une population atteint la capacité de charge K de son milieu en régime logistique, vers quelle valeur tend dN/dt ?",
    ["Zéro", "Plus l'infini", "Moins un", "La valeur de r"]],

  // --- Section 4: Community Interactions & Niches (Q41 - Q55) ---
  ["What does Gause's competitive exclusion principle state regarding two species competing for the exact same limiting resource?",
    ["They cannot stably coexist indefinitely if other ecological factors remain constant", "They will inevitably hybridize over generations to form an intermediate generalist lineage", "One species will always mutate into a chemotrophic parasite of the other", "Both populations will oscillate synchronously without any mortality"],
    "Que stipule le principe d'exclusion compétitive de Gause concernant deux espèces rivalisant pour la même ressource limitante ?",
    ["Elles ne peuvent coexister durablement si les autres facteurs restent constants", "Elles s'hybrideront inévitablement pour donner naissance à une lignée généraliste", "L'une des deux espèces mutera en un parasite chimiotrophe de sa concurrente", "Les deux populations oscilleront en parfaite synchronie sans mortalité"]],

  ["What is the primary difference between a species' fundamental niche and its realized niche?",
    ["The realized niche is restricted by interspecific interactions like competition", "The fundamental niche includes only subterranean microhabitats", "The realized niche is measured only when all natural predators are artificially removed", "The fundamental niche requires human agricultural intervention to exist"],
    "Quelle est la différence fondamentale entre la niche potentielle d'une espèce et sa niche réalisée ?",
    ["La niche réalisée est restreinte par les interactions biotiques comme la compétition", "La niche potentielle ne concerne que les micro-habitats strictement souterrains", "La niche réalisée n'apparaît que lorsque tous les prédateurs naturels sont éliminés", "La niche potentielle nécessite l'intervention des pratiques agricoles humaines"]],

  ["What ecological mechanism did Robert MacArthur demonstrate among five sympatric warbler species feeding in the same spruce trees?",
    ["Resource partitioning through spatial foraging differentiation within tree crowns", "Complete competitive exclusion causing four species to go locally extinct", "Obligate mutualism involving cross-species regurgitation of insect prey", "Parasitoid manipulation of warbler egg-laying behavior by spruce sawflies"],
    "Quel mécanisme écologique Robert MacArthur a-t-il mis en évidence chez cinq fauvettes vivant dans les mêmes épicéas ?",
    ["Un partage des ressources par différenciation spatiale dans la couronne des arbres", "Une exclusion compétitive totale menant quatre espèces à l'extinction locale", "Un mutualisme obligatoire fondé sur le nourrissage croisé des oisillons", "Une manipulation parasitaire de la ponte des fauvettes par des mouches à scie"]],

  ["What evolutionary process occurs when physical traits diverge more sharply in sympatric populations than in allopatric populations of competing species?",
    ["Character displacement", "Stabilizing selection", "Adaptive introgression", "Directional drift"],
    "Quel processus évolutif survient lorsque des traits morphologiques divergent davantage en sympatrie qu'en allopatrie chez des espèces rivales ?",
    ["Le déplacement de caractères", "La sélection stabilisante", "L'introgression adaptative", "La dérive directionnelle"]],

  ["What happened to intertidal rocky community diversity when Robert Paine experimentally removed the predatory sea star Pisaster ochraceus?",
    ["Diversity plummeted as the blue mussel monopolized rock space and excluded others", "Algal diversity skyrocketed because grazing sea urchin herbivores were totally wiped out", "Barnacles diversified into dozens of new endemic species within months", "Sponge biomass collapsed due to an explosion of parasitic flatworms"],
    "Qu'est-il advenu de la diversité sur l'estran rocheux lorsque Robert Paine a retiré l'étoile de mer prédatrice Pisaster ochraceus ?",
    ["La diversité a chuté car la moule bleue a monopolisé l'espace disponible", "La diversité des algues a bondi suite à l'éradication des oursins brouteurs", "Les balanes se sont diversifiées en dizaines d'espèces endémiques en quelques mois", "La biomasse des éponges s'est effondrée à cause d'une pullulation de vers plats"]],

  ["How is a keystone species formally defined in community ecology?",
    ["A species whose impact on community structure is disproportionately large relative to its abundance", "The single species possessing the highest total biomass within an ecosystem", "The primary producer generating the greatest gross caloric yield per hectare", "An apex scavenger feeding exclusively on decomposing vertebrate carcasses"],
    "Comment définit-on formellement une espèce clé de voûte en écologie des communautés ?",
    ["Une espèce dont l'impact sur la communauté est disproportionné par rapport à sa biomasse", "L'espèce unique qui rassemble la plus grande biomasse brute d'un écosystème", "Le producteur primaire générant le rendement énergétique le plus élevé par hectare", "Un charognard strict se nourrissant exclusivement de carcasses de vertébrés"]],

  ["Which animal is a classic allogenic ecosystem engineer that mechanically transforms its physical environment?",
    ["The North American beaver", "The gray wolf", "The sea otter", "The North American bald eagle"],
    "Quel animal constitue un ingénieur écologique allogénique modifiant mécaniquement son environnement abiotique ?",
    ["Le castor d'Amérique du Nord", "Le loup gris d'Eurasie", "La loutre de mer du Pacifique", "Le pygargue à tête blanche"]],

  ["Which organism acts as an autogenic ecosystem engineer by modifying the environment via its own living physical structure?",
    ["Scleractinian reef-building corals", "Burrowing earthworms in forest loam", "Carpenter ants excavating damp timber", "Foraging wild boars turning forest soil"],
    "Quel organisme agit comme un ingénieur écologique autogénique en modifiant le milieu par sa propre structure vivante ?",
    ["Les coraux constructeurs de récifs", "Les vers de terre forant le sol forestier", "Les fourmis charpentières creusant le bois", "Les sangliers retournant la litière forestière"]],

  ["What ecological cascade occurred in Yellowstone National Park following the reintroduction of gray wolves in 1995?",
    ["Reduced elk browsing allowed willow and aspen regeneration, stabilizing riverbanks", "Beaver colonies collapsed completely due to direct wolf predation on kits", "Coyote populations multiplied tenfold, eliminating all ground-nesting songbirds", "Bison herds abandoned grazing entirely to forage in alpine coniferous forests"],
    "Quelle cascade trophique a été observée à Yellowstone après la réintroduction du loup gris en 1995 ?",
    ["La baisse du broutage des wapitis a permis la reprise des saules et stabilisé les berges", "Les colonies de castors ont disparu sous l'effet d'une prédation accrue des loups", "Les populations de coyotes ont décuplé, éliminant les oiseaux nichant au sol", "Les troupeaux de bisons ont déserté les plaines pour se réfugier en haute montagne"]],

  ["In community regulation, what distinguishes top-down control from bottom-up control?",
    ["Top-down is driven by predators, whereas bottom-up is regulated by nutrient and producer availability", "Top-down operates exclusively in marine waters, whereas bottom-up occurs only on land", "Top-down refers to solar radiation, while bottom-up refers to geothermal heat", "Top-down controls only bacterial decomposition, while bottom-up controls herbivore genetics"],
    "En écologie trophique, qu'est-ce qui distingue le contrôle « top-down » du contrôle « bottom-up » ?",
    ["Le top-down dépend des prédateurs, tandis que le bottom-up dépend des ressources et producteurs", "Le top-down n'agit qu'en mer, tandis que le bottom-up s'applique aux milieux terrestres", "Le top-down désigne le flux solaire, tandis que le bottom-up renvoie à la géothermie", "Le top-down régit la décomposition, tandis que le bottom-up dicte la dérive génétique"]],

  ["What does the classic Green World Hypothesis proposed by Hairston, Smith, and Slobodkin argue?",
    ["Predators keep herbivore populations low, preventing them from exhausting plant biomass", "Herbivores consume every plant species equally until toxic secondary metabolites accumulate", "Solar energy is so abundant that terrestrial plants can never suffer nutrient limitation", "Fungal saprotrophs generate all atmospheric carbon dioxide required for plant growth"],
    "Que soutient l'hypothèse de la Terre verte formulée par Hairston, Smith et Slobodkin (HSS) ?",
    ["Les prédateurs limitent les herbivores, évitant l'épuisement de la biomasse végétale", "Les herbivores broutent uniformément la végétation jusqu'à intoxication par tanins", "L'énergie solaire est si abondante que les plantes ne manquent jamais de minéraux", "Les champignons saprotrophes fournissent tout le carbone gazeux utile aux plantes"]],

  ["What occurs in the phenomenon known as apparent competition between two non-competing prey species?",
    ["An increase in one prey increases a shared predator, which suppresses the second prey", "The two species directly fight over prime nesting territories during the annual breeding season", "One prey produces chemical toxins that poison the food plant of the other", "Both prey species mimic each other's mating calls, disrupting fertilization"],
    "Que se passe-t-il lors d'une compétition apparente entre deux proies qui ne se disputent aucune ressource ?",
    ["La hausse d'une proie stimule un prédateur commun qui décime alors la seconde proie", "Les deux espèces s'affrontent violemment pour conquérir les mêmes sites de ponte", "L'une des deux proies sécrète une toxine empoisonnant la plante hôte de sa voisine", "Les deux proies imitent leurs chants nuptiaux respectifs, perturbant la reproduction"]],

  ["In contrast to a keystone species, how is a numerically dominant species characterized in an ecological community?",
    ["It possesses the highest abundance or biomass, physically shaping the community", "It always occupies the very top trophic level as an apex hypercarnivore", "It reproduces exclusively through asexual vegetative cloning", "It exhibits the shortest generation time among all community members"],
    "Par contraste avec une espèce clé de voûte, comment se caractérise une espèce dominante dans une communauté ?",
    ["Elle possède la plus forte abondance ou biomasse, façonnant le milieu par son volume", "Elle occupe invariablement le sommet du réseau trophique en tant qu'hypercarnivore", "Elle se reproduit exclusivement par reproduction asexuée et clonage végétatif", "Elle présente le cycle de vie le plus court parmi tous les membres du peuplement"]],

  ["What two distinct ecological components does the Shannon-Wiener diversity index combine to quantify community biodiversity?",
    ["Species richness and species evenness", "Genetic heterozygosity and dispersal velocity", "Trophic biomass and mean metabolic rate", "Population density and geographical range size"],
    "Quelles composantes écologiques l'indice de diversité de Shannon-Wiener combine-t-il pour quantifier la biodiversité ?",
    ["La richesse spécifique et l'équitabilité des abondances", "L'hétérozygotie génétique et la vitesse de dispersion", "La biomasse trophique et le métabolisme basal moyen", "La densité de population et la surface de distribution"]],

  ["What does the concept of functional redundancy imply for ecosystem stability?",
    ["Multiple species perform similar ecological roles, buffering against species losses", "Every single species in the ecosystem performs a completely unique biochemical function", "Extinction of any one species invariably triggers total ecosystem collapse", "Species diversity decreases ecosystem productivity due to competitive interference"],
    "Qu'implique le concept de redondance fonctionnelle pour la stabilité d'un écosystème ?",
    ["Plusieurs espèces exercent un rôle analogue, amortissant l'impact des extinctions", "Chaque espèce assure une fonction biochimique strictement exclusive et irremplaçable", "La disparition d'une seule population entraîne obligatoirement l'effondrement global", "La biodiversité réduit la productivité en générant des interférences compétitives"]],

  // --- Section 5: Symbiosis, Interspecific Interactions & Defenses (Q56 - Q70) ---
  ["Which biological interaction represents an obligate mutualism where neither partner can survive independently in nature?",
    ["Reef-building corals and endosymbiotic dinoflagellates", "Oxpeckers foraging for ticks on African cape buffalos", "Honeybees collecting nectar from diverse meadow flowers", "Hermit crabs carrying discarded snail shells on the seafloor"],
    "Quelle interaction biologique illustre un mutualisme obligatoire où aucun des deux partenaires ne peut survivre seul ?",
    ["Les coraux bâtisseurs et leurs dinoflagellés endosymbiotiques", "Les piquebœufs cherchant des tiques sur les buffles africains", "Les abeilles domestiques butinant diverses fleurs des prés", "Les bernard-l'ermite logeant dans des coquilles de gastéropodes"]],

  ["What two primary organismal groups form the composite symbiotic structure known as a lichen?",
    ["A mycobiont fungus and a photosynthetic photobiont alga or cyanobacterium", "A bryophyte moss and an endophytic actinobacterium", "A gymnosperm seedling and an ectomycorrhizal basidiomycete", "A colonial scleractinian coral polyp and an endolithic green microscopic chlorophyte"],
    "Quels sont les deux principaux groupes d'organismes dont l'association symbiotique forme un lichen ?",
    ["Un champignon mycobiote et une algue ou cyanobactérie photobiote", "Une mousse bryophyte et une actinobactérie endophyte filamenteuse", "Une plantule de gymnosperme et un basidiomycète ectomycorhizien", "Un polype corallien colonial et une chlorophyte verte endolithe"]],

  ["In a mycorrhizal symbiosis, what does the plant primarily provide to its fungal partner in exchange for phosphorus and water?",
    ["Carbon-rich carbohydrates produced through photosynthesis", "Atmospheric gaseous nitrogen fixed by chlorophyll", "Hardened lignin molecules for fungal spore walls", "Secondary terpene and phenolic alkaloids designed to repel harmful soil nematodes"],
    "Dans une symbiose mycorhizienne, que fournit principalement la plante à son champignon en échange de minéraux et d'eau ?",
    ["Des glucides carbonés issus de la photosynthèse foliaire", "De l'azote gazeux atmosphérique fixé par ses chloroplastes", "Des molécules de lignine consolidant les parois sporales", "Des terpènes répulsifs éloignant les nématodes du sol"]],

  ["Which relationship is a classic example of commensalism, where one organism benefits while the other is unaffected?",
    ["Epiphytic orchids anchoring on high rainforest tree limbs", "Tapeworms absorbing predigested nutrients in mammal intestines", "Nitrogen-fixing Rhizobium bacteria inside legume root nodules", "Predatory lions hunting wildebeest on the open plains"],
    "Quelle relation fournit un exemple classique de commensalisme, où une espèce tire profit de l'hôte sans l'affecter ?",
    ["Les orchidées épiphytes ancrées sur les branches hautes d'un arbre", "Les ténias absorbant le chyme alimentaire dans l'intestin d'un mammifère", "Les bactéries Rhizobium hébergées dans les nodosités de légumineuses", "Les lions chassant en meute les gnous dans les plaines découvertes"]],

  ["How does a parasitoid fundamentally differ from a typical parasite?",
    ["The parasitoid larva systematically consumes and ultimately kills its host", "The parasitoid never reproduces sexually at any stage of its life cycle", "The parasitoid only infects plant xylem sap rather than animal tissue", "The parasitoid benefits the host organism by continuously synthesizing critical B vitamins"],
    "En quoi un parasitoïde diffère-t-il fondamentalement d'un parasite classique ?",
    ["La larve parasitoïde dévore et tue systématiquement son hôte à terme", "Le parasitoïde est incapable de reproduction sexuée à tous les stades", "Le parasitoïde s'attaque uniquement à la sève xylémienne des végétaux", "Le parasitoïde apporte des vitamines essentielles améliorant la survie de l'hôte"]],

  ["What defines Batesian mimicry in evolutionary ecology?",
    ["A harmless, edible species mimics the warning signals of a noxious, toxic model", "Multiple unpalatable species evolve convergent warning patterns to educate predators", "A predator mimics the appearance of a harmless flower to ambush insect pollinators", "A plant synthesizes floral pheromones that mimic female wasps to ensure pollination"],
    "Qu'est-ce qui définit le mimétisme batésien en écologie évolutive ?",
    ["Une espèce inoffensive et comestible imite l'aspect d'une espèce toxique", "Plusieurs espèces non comestibles convergent vers un signal d'alerte commun", "Un prédateur prend l'apparence d'une fleur inerte pour piéger des pollinisateurs", "Une plante émet des phéromones de guêpe femelle pour assurer sa pollinisation"]],

  ["Which of the following is an example of Müllerian mimicry?",
    ["Two distinct unpalatable Heliconius butterfly species sharing identical wing patterns", "A harmless hoverfly displaying bright yellow and black stripes resembling a stinging hornet", "An anglerfish wiggling a fleshy dorsal lure to attract unsuspecting small prey", "A desert horned lizard camouflaging perfectly against mottled sandstone gravel"],
    "Lequel des exemples suivants illustre le mimétisme müllérien ?",
    ["Deux papillons Heliconius toxiques distincts partageant les mêmes motifs alaires", "Un syrphe inoffensif arborant des rayures jaunes et noires semblables à celles d'un frelon", "Une baudroie remuant son leurre charnu dorsal pour attirer de petits poissons crédules", "Un lézard cornu des sables se fondant à la perfection sur les graviers d'un oued"]],

  ["What is the primary ecological function of aposematic coloration in animals like poison dart frogs?",
    ["Warning visual predators of toxicity, foul taste, or painful chemical defenses", "Absorbing ambient infrared radiation to maintain rapid muscle movements", "Blending invisibly into bright tropical flowers to evade raptor detection", "Attracting conspecific mates across vast distances through visual flashes"],
    "Quelle est la fonction écologique principale de la coloration aposématique chez des grenouilles dendrobates ?",
    ["Avertir les prédateurs d'une toxicité, d'un goût repoussant ou d'un venin cutané", "Capter le rayonnement infrarouge pour accélérer la motricité musculaire", "Se fondre mimétiquement dans les pétales vifs pour échapper aux rapaces", "Guider les congénères sur de longues distances par des signaux nuptiaux"]],

  ["Why is mistletoe (Viscum album) classified as a hemiparasite rather than a holoparasite?",
    ["It performs its own photosynthesis while drawing water and minerals from the host", "It only parasitizes animals during larval stages before turning photosynthetic", "It feeds exclusively on dead bark tissue without touching vascular streams", "It requires two completely different tree hosts simultaneously to complete its annual life cycle"],
    "Pourquoi le gui (Viscum album) est-il classé comme un hémiparasite et non un holoparasite ?",
    ["Il réalise la photosynthèse mais prélève l'eau et les sels minéraux de son hôte", "Il parasite des insectes au stade larvaire avant de développer des feuilles vertes", "Il ne prélève que les pellicules d'écorce morte sans toucher aux vaisseaux", "Il a besoin de deux arbres hôtes distincts pour accomplir son cycle biologique"]],

  ["Which class of plant chemical defenses includes nicotine, morphine, caffeine, and atropine?",
    ["Nitrogenous alkaloids", "Non-polar fatty waxes", "Pectic polysaccharides", "Structural lignins"],
    "Quelle classe de défenses chimiques végétales regroupe la nicotine, la morphine, la caféine et l'atropine ?",
    ["Les alcaloïdes azotés", "Les cires cuticulaires lipidiques", "Les polysaccharides pectiques", "Les lignines structurelles"]],

  ["How do clavicipitaceous fungal endophytes benefit pasture grasses like tall fescue?",
    ["By synthesizing toxic alkaloids that deter herbivorous mammals and insect pests", "By fixing atmospheric carbon dioxide during periods of intense drought", "By replacing all root hairs with aerial photosynthetic hyphae", "By converting soil heavy metals into essential sugars for the plant"],
    "Comment les champignons endophytes clavicipitacés profitent-ils aux graminées fourragères comme la fétuque ?",
    ["En produisant des alcaloïdes répulsifs contre les insectes et brouteurs", "En fixant directement le dioxyde de carbone durant les épisodes arides", "En remplaçant les poils absorbants par des hyphes photosynthétiques", "En convertissant les métaux lourds du sol en glucides simples nutritifs"]],

  ["What ecological interaction occurs between cleaner wrasses and larger reef client fish?",
    ["Mutualism, where the wrasse feeds on ectoparasites while the client is groomed", "Interspecific brood parasitism, where the wrasse deposits eggs in client gills", "Commensalism, where only the client fish receives energetic benefits", "Antagonistic parasitism, where the wrasse bites off pieces of living muscle tissue"],
    "Quelle interaction écologique s'établit entre les labres nettoyeurs et les grands poissons coralliens clients ?",
    ["Un mutualisme où le labre mange des ectoparasites tandis que le client est assaini", "Un parasitisme de couvée où le labre dépose ses œufs dans les ouïes du client", "Un commensalisme où seul le grand poisson client tire un avantage substantiel", "Un parasitisme virulent où le labre découpe des lambeaux de chair musculaire"]],

  ["What is the primary ecological defense function of glandular trichomes covering the foliage of many plants?",
    ["Deterring herbivorous insects through mechanical obstruction and sticky chemical exudates", "Accelerating the evaporation of excess groundwater through modified stomatal pores", "Attracting parasitic nematodes to fertilize the rhizosphere with organic nitrogen", "Anchoring fragile climbing stems against violent tropical cyclone winds through aerial rootlets"],
    "Quelle est la fonction défensive principale des trichomes glandulaires couvrant le feuillage de nombreuses plantes ?",
    ["Repousser les insectes par barrière physique et sécrétions collantes ou toxiques", "Accélérer l'évapotranspiration foliaire lors des périodes de canicule intense", "Attirer des nématodes parasites afin d'enrichir la rhizosphère en azote organique", "Ancrer solidement les tiges contre les bourrasques grâce à des vrilles ligneuses"]],

  ["How do condensed tannins in oak leaves protect the tree against folivorous herbivores?",
    ["By binding and precipitating dietary proteins, drastically reducing digestibility", "By generating high concentrations of lethal cyanide gas upon leaf contact", "By causing fatal cardiac arrhythmias through inhibition of sodium channels", "By attracting predatory wasps that systematically devour unhatched insect pupae"],
    "Comment les tanins condensés des feuilles de chêne protègent-ils l'arbre contre les herbivores défoliateurs ?",
    ["En précipitant les protéines alimentaires, réduisant grandement la digestibilité", "En libérant de fortes concentrations de cyanure gazeux au moindre contact", "En provoquant des arrêts cardiaques foudroyants par blocage des canaux sodiques", "En attirant des guêpes parasitoïdes qui dévorent les larves avant l'éclosion"]],

  ["Which bird behavior exemplifies obligate interspecific brood parasitism?",
    ["The common cuckoo laying eggs in the nests of smaller songbirds for foster rearing", "The bald eagle stealing fish from ospreys during mid-air flight maneuvers", "The emperor penguin incubating an egg on its feet through the Antarctic winter", "The European starling gathering in dense communal winter roosts of tens of thousands of individuals"],
    "Quel comportement aviaire illustre un parasitisme de couvée interspécifique obligatoire ?",
    ["Le coucou gris déposant ses œufs dans les nids de passereaux nourriciers", "Le pygargue dérobant en plein vol les poissons capturés par les balbuzards", "Le manchot empereur couvant son œuf unique sur ses pattes durant l'hiver polaire", "L'étourneau sansonnet formant d'immenses dortoirs communautaires crépusculaires"]],

  // --- Section 6: Energy Flow, Trophic Pyramids & Biogeochemical Cycles (Q71 - Q85) ---
  ["What mathematical relationship defines Net Primary Productivity (NPP) in terms of Gross Primary Productivity (GPP) and autotrophic respiration (Ra)?",
    ["NPP equals GPP minus Ra", "NPP equals GPP plus Ra", "NPP equals GPP divided by Ra", "NPP equals Ra minus GPP"],
    "Quelle relation mathématique définit la productivité primaire nette (PPN) à partir de la productivité brute (PPB) et de la respiration autotrophe (Ra) ?",
    ["La PPN est égale à la PPB moins Ra", "La PPN est égale à la PPB plus Ra", "La PPN est égale à la PPB divisée par Ra", "La PPN est égale à Ra moins la PPB"]],

  ["According to Raymond Lindeman's trophic efficiency rule, approximately what percentage of energy is transferred from one trophic level to the next?",
    ["Roughly ten percent", "Roughly fifty percent", "Nearly ninety percent", "Exactly one percent"],
    "Selon la règle d'efficience trophique de Raymond Lindeman, quelle fraction approximative d'énergie passe d'un niveau au suivant ?",
    ["Environ dix pour cent", "Environ cinquante pour cent", "Près de quatre-vingt-dix pour cent", "Exactement un pour cent"]],

  ["Why is an ecological pyramid of energy always upright and never inverted in any functional ecosystem?",
    ["The Second Law of Thermodynamics dictates progressive energy loss as heat at each transfer", "Primary consumers always outnumber primary producers in every stable ecosystem", "Apex predators have higher reproductive rates than all lower trophic levels combined", "Decomposers recycle one hundred percent of dissipated metabolic heat back into high-energy chemical bonds"],
    "Pourquoi une pyramide écologique des énergies est-elle toujours droite et jamais inversée dans un écosystème naturel ?",
    ["Le deuxième principe de la thermodynamique impose une perte d'énergie sous forme de chaleur", "Les consommateurs primaires sont toujours plus nombreux que les végétaux producteurs", "Les superprédateurs ont un taux de natalité supérieur à celui de tous leurs subordonnés", "Les décomposeurs réinjectent l'intégralité de la chaleur perdue dans les liaisons chimiques"]],

  ["In which ecosystem can an inverted ecological pyramid of biomass occur, where consumer biomass exceeds producer biomass at a given snapshot in time?",
    ["Open pelagic marine waters with fast-turnover phytoplankton", "Temperate deciduous forests with massive oak and beech trees", "Tropical grasslands with vast herds of migratory ungulates", "Arctic tundra dominated by slow-growing dwarf willows and lichens"],
    "Dans quel écosystème peut-on observer une pyramide des biomasses inversée à un instant donné ?",
    ["Les eaux pélagiques marines où le phytoplancton a un renouvellement ultrarapide", "Les forêts tempérées décidues peuplées de chênes et de hêtres séculaires", "Les savanes tropicales accueillant de vastes troupeaux d'ongulés migrateurs", "La toundra arctique dominée par des saules nains et des lichens à croissance lente"]],

  ["Which enzyme complex, irreversibly inhibited by molecular oxygen, catalyzes biological nitrogen fixation of atmospheric N2 into ammonia?",
    ["Nitrogenase", "RuBisCO", "Nitrate reductase", "DNA polymerase"],
    "Quel complexe enzymatique, inhibé de façon irréversible par l'oxygène gazeux, catalyse la fixation biologique du N2 en ammoniac ?",
    ["La nitrogénase", "La RuBisCO", "La nitrate réductase", "L'ADN polymérase"]],

  ["Which genus of chemolithoautotrophic bacteria oxidizes nitrite into nitrate during the second stage of nitrification?",
    ["Nitrobacter", "Nitrosomonas", "Rhizobium", "Clostridium"],
    "Quel genre de bactéries chimiolithoautotrophes oxyde les nitrites en nitrates lors de la seconde étape de nitrification ?",
    ["Nitrobacter", "Nitrosomonas", "Rhizobium", "Clostridium"]],

  ["Under what environmental conditions do denitrifying bacteria convert soil nitrates back into gaseous dinitrogen?",
    ["Anaerobic or waterlogged soils with available organic carbon", "Hyper-arid desert soils with maximum exposure to atmospheric oxygen", "Glacial ice surfaces subjected to intense ultraviolet radiation", "High-salinity oceanic hydrothermal vents lacking organic matter"],
    "Dans quelles conditions environnementales les bactéries dénitrifiantes transforment-elles les nitrates en diazote gazeux ?",
    ["Des sols anoxiques ou saturés d'eau riches en carbone organique", "Des sols désertiques arides exposés à une aération maximale", "Des glaciers polaires soumis à un intense rayonnement ultraviolet", "Des cheminées hydrothermales hypersalines dépourvues de matière organique"]],

  ["What distinguishes the global phosphorus cycle from the carbon and nitrogen biogeochemical cycles?",
    ["It lacks a significant atmospheric gaseous phase and relies on sedimentary rock weathering", "It is driven entirely by lightning strikes ionizing deep underground aquifers", "It circulates exclusively through animal respiration without entering plant roots", "It is confined to volcanic fumaroles without any interaction with the global oceans"],
    "Qu'est-ce qui distingue le cycle biogéochimique du phosphore de ceux du carbone et de l'azote ?",
    ["L'absence de réservoir gazeux atmosphérique et sa dépendance aux roches sédimentaires", "Sa dépendance exclusive aux impacts de foudre ionisant les nappes phréatiques", "Sa circulation restreinte aux animaux sans absorption par les racines végétales", "Son confinement aux fumerolles volcaniques sans aucun transit par les océans"]],

  ["How does increased absorption of anthropogenic atmospheric CO2 by the oceans impair marine calcifying organisms?",
    ["It lowers seawater pH and reduces the saturation state of carbonate ions needed for shells", "It completely depletes dissolved molecular nitrogen required for coral skeletal protein synthesis", "It increases oceanic salinity to levels that crystallize marine invertebrate cell walls", "It precipitates all dissolved iron into insoluble metal sheets on the ocean floor"],
    "Comment l'absorption accrue de CO2 anthropique par les océans nuit-elle aux organismes marins calcificateurs ?",
    ["En diminuant le pH et la concentration en ions carbonate utiles aux coquilles", "En épuisant le diazote dissous indispensable à la trame protéique corallienne", "En augmentant la salinité jusqu'à faire éclater les parois des invertébrés", "En précipitant tout le fer dissous sous forme de plaques métalliques inertes"]],

  ["What biochemical process converts organic nitrogen from dead organisms and excreta into inorganic ammonium ions?",
    ["Ammonification or mineralization", "Biological nitrogen fixation", "Industrial Haber-Bosch synthesis", "Anaerobic denitrification"],
    "Quel processus biochimique transforme l'azote organique des cadavres et déjections en ions ammonium inorganiques ?",
    ["L'ammonification ou minéralisation", "La fixation biologique du diazote", "La synthèse industrielle de Haber-Bosch", "La dénitrification anaérobie"]],

  ["Which planetary reservoir holds the largest quantity of active carbon in the global carbon cycle over geological timescales?",
    ["Sedimentary carbonate rocks and deep ocean waters", "The terrestrial leaf litter of boreal forests", "The tropospheric gas column above the continents", "The global biomass of soil-dwelling earthworms"],
    "Quel réservoir planétaire renferme la plus grande quantité de carbone à l'échelle des temps géologiques ?",
    ["Les roches sédimentaires carbonatées et les profondeurs océaniques", "La litière foliaire de surface des forêts boréales", "La colonne d'air troposphérique au-dessus des continents", "La biomasse mondiale des vers de terre et nématodes du sol"]],

  ["What metabolic capability fundamentally defines a photoautotrophic primary producer?",
    ["Synthesizing organic molecules from inorganic carbon dioxide using light energy", "Consuming herbivorous insects to assimilate essential amino acids and lipids", "Fermenting decayed wood tissue in complete darkness to generate methane", "Absorbing preformed ATP directly from rainwater percolating through soil pores"],
    "Quelle capacité métabolique définit fondamentalement un producteur primaire photoautotrophe ?",
    ["Synthétiser de la matière organique à partir de CO2 grâce à l'énergie lumineuse", "Consommer des insectes phytophages pour acquérir des acides aminés essentiels", "Fermenter le bois en décomposition dans l'obscurité pour produire du méthane", "Absorber de l'ATP dissous transporté par l'eau d'infiltration du sol"]],

  ["What process causes persistent, fat-soluble toxins like DDT or methylmercury to reach their highest concentrations in apex predators?",
    ["Biomagnification along successive trophic levels", "Eutrophication of stagnant coastal wetlands", "Atmospheric distillation across ocean basins", "Rapid metabolic catabolism in primary consumer liver tissue"],
    "Quel processus fait que des polluants persistants liposolubles comme le DDT atteignent leurs teneurs maximales chez les superprédateurs ?",
    ["La bioamplification le long de la chaîne trophique", "L'eutrophisation des zones humides côtières stagnantes", "La distillation atmosphérique entre bassins océaniques", "Le catabolisme hépatique chez les consommateurs primaires"]],

  ["What sequence of events causes hypoxia and dead zones in aquatic ecosystems following excessive agricultural runoff of nitrogen and phosphorus?",
    ["Algal blooms proliferate, then die and decompose, consuming dissolved oxygen", "Plants absorb all dissolved oxygen directly through their roots during the day", "Excess phosphorus poisons fish gills, causing instantaneous physical suffocation", "Nitrates evaporate rapidly into clouds, depleting water column volume"],
    "Quel enchaînement d'événements engendre l'hypoxie des plans d'eau après un ruissellement massif d'engrais agricoles azotés et phosphatés ?",
    ["Une prolifération algale suivie de décomposition microbienne consommatrice d'oxygène", "Les macrophytes absorbent tout l'oxygène dissous par leurs racines en journée", "L'excès de phosphore colmate les ouïes des poissons, causant une asphyxie immédiate", "Les nitrates s'évaporent vers l'atmosphère en asséchant la colonne d'eau"]],

  ["How do detritivores like earthworms differ in their feeding mode from saprotrophic decomposers like fungi?",
    ["Detritivores ingest chunks of dead matter, whereas saprotrophs secrete enzymes for external digestion", "Detritivores feed exclusively on living green plants, whereas saprotrophs consume animal bone", "Detritivores are microscopic unicellular bacteria, whereas saprotrophs are large vertebrates", "Detritivores fix atmospheric nitrogen, whereas saprotrophs absorb gaseous carbon monoxide"],
    "Comment les détritivores comme les vers de terre diffèrent-ils des décomposeurs saprotrophes comme les champignons ?",
    ["Les détritivores ingèrent la matière morte, alors que les saprotrophes sécrètent des enzymes externes", "Les détritivores broutent des herbes vivantes, tandis que les saprotrophes rongent les os", "Les détritivores sont des bactéries unicellulaires, tandis que les saprotrophes sont des vertébrés", "Les détritivores fixent l'azote gazeux, tandis que les saprotrophes respirent du monoxyde de carbone"]],

  // --- Section 7: Ecological Succession & Disturbance Dynamics (Q86 - Q93) ---
  ["Which habitat condition initiates primary ecological succession?",
    ["A newly formed volcanic lava flow completely devoid of soil and organic matter", "An abandoned agricultural corn field covered with weed seeds and rich loam", "A temperate pine forest where a crown fire destroyed the canopy but spared the soil", "A riverbank where a seasonal flood washed away annual grasses but left root systems"],
    "Quelle situation initiale amorce une succession écologique primaire ?",
    ["Une coulée de lave volcanique récente totalement dépourvue de sol et de matière vivante", "Une friche agricole abandonnée pourvue d'une riche réserve de graines et d'humus", "Une pinède où un incendie a calciné la canopée en préservant le sol sous-jacent", "Une berge inondée ayant perdu ses herbes de surface mais gardé ses réseaux racinaires"]],

  ["Which organisms typically act as pioneer species on bare rock surfaces during early primary succession?",
    ["Crustose lichens and bryophyte mosses", "Deep-rooted oak and hickory hardwood trees", "Insectivorous sundews and pitcher plants", "Clonal prairie grasses and leguminous shrubs"],
    "Quels organismes agissent classiquement comme espèces pionnières sur de la roche nue lors d'une succession primaire ?",
    ["Les lichens crustacés et les mousses bryophytes", "Les arbres feuillus à enracinement profond comme les chênes", "Les plantes carnivores à pièges passifs des tourbières", "Les graminées prairiales clonales et les arbustes légumineux"]],

  ["Which event typically initiates secondary ecological succession rather than primary succession?",
    ["A wildfire burning a mixed coniferous-deciduous forest", "The gradual retreat of a continental ice sheet exposing scoured bedrock", "The emergence of a brand-new oceanic volcanic island above sea level", "The deposition of completely sterile crushed rock tailings from a deep mine"],
    "Quel événement déclenche typiquement une succession écologique secondaire plutôt que primaire ?",
    ["Un feu de forêt ravageant un massif forestier sans anéantir le sol", "Le recul d'un glacier continental découvrant un socle rocheux poli et nu", "L'émergence d'une île volcanique sous-marine jaillissant au milieu de l'océan", "Le déversement de stériles miniers concassés et stériles issus d'une mine profonde"]],

  ["In Connell and Slatyer's ecological succession models, what defines the facilitation mechanism?",
    ["Early colonizers modify the environment, making it more suitable for subsequent species", "Early colonizers prevent any other species from establishing until disturbance kills them", "Early species have no effect on later species, which simply tolerate harsher conditions", "Later species actively pollinate pioneer shrubs to accelerate canopy closure"],
    "Dans les modèles de succession de Connell et Slatyer, que désigne le modèle de facilitation ?",
    ["Les pionniers modifient le milieu en le rendant favorable aux espèces suivantes", "Les pionniers empêchent l'installation d'autres taxons jusqu'à leur propre mort", "Les pionniers n'ont aucun effet sur les arrivants qui tolèrent mieux le milieu", "Les espèces tardives pollinisent activement les arbustes pionniers pour hâter la fermeture"]],

  ["Under the inhibition model of succession, how do established pioneer species affect potential later colonizers?",
    ["They suppress and prevent the establishment of later species until a disturbance removes them", "They manufacture specialized nutrients required by late-successional climax trees", "They release volatile pheromones that attract seed-dispersing frugivorous birds", "They provide shade and frost protection that accelerates hardwood seedling germination"],
    "Selon le modèle d'inhibition de la succession, quel effet les espèces déjà installées exercent-elles sur les suivantes ?",
    ["Elles suppriment et bloquent l'installation des nouveaux arrivants jusqu'à leur élimination", "Elles synthétisent des minéraux précieux indispensables aux arbres du stade climacique", "Elles émettent des phéromones attirant les oiseaux disperseurs de graines forestières", "Elles procurent un ombrage protecteur favorisant la germination des glands de chêne"]],

  ["In classical ecological theory, what is a climax community?",
    ["A stable, self-perpetuating community in equilibrium with prevailing regional climate", "An unstable ephemeral assemblage dominated by r-selected annual pioneer weeds", "An artificial monoculture maintained exclusively through repeated pesticide applications", "A transitional ecotone located permanently between two divergent biomes"],
    "En écologie classique, qu'est-ce qu'une communauté climacique ou climax ?",
    ["Une communauté stable et pérenne en équilibre avec le climat régional dominant", "Un assemblage éphémère et précaire dominé par des adventices pionnières à stratégie r", "Une monoculture artificielle maintenue uniquement par des intrants phytosanitaires", "Un écotone de lisière fluctuant en permanence entre deux biomes dissemblables"]],

  ["What does Joseph Connell's Intermediate Disturbance Hypothesis predict regarding species diversity in a community?",
    ["Species diversity peaks at moderate frequencies and intensities of environmental disturbance", "Species richness reaches its absolute maximum when disturbance is completely absent for millennia", "Extreme and continuous catastrophe maximizes diversity by generating limitless open niches", "Biological diversity is completely unaffected by physical disturbance regimes"],
    "Que prédit l'hypothèse de la perturbation intermédiaire de Joseph Connell concernant la diversité d'un peuplement ?",
    ["La diversité culmine à des fréquences et des intensités moyennes de perturbation", "La richesse spécifique est maximale en l'absence totale de perturbation pendant des millénaires", "Les catastrophes extrêmes et ininterrompues dopent la diversité en créant des places vides", "La diversité biologique est totalement insensible aux régimes de perturbations physiques"]],

  ["What adaptation is exhibited by serotinous pine cones, such as those of the lodgepole pine?",
    ["They remain sealed with resin until the intense heat of a wildfire triggers seed release", "They germinate while still attached to the parent branch before dropping into snow", "They depend on subterranean burrowing rodents to crack open their woody scales", "They float on oceanic salt currents for years before rooting on sandy beaches"],
    "Quelle adaptation présentent les cônes sérotineux de résineux comme le pin tordu ?",
    ["Ils restent scellés par la résine jusqu'à ce que la chaleur d'un incendie libère les graines", "Ils germent sur les rameaux de l'arbre parent avant de tomber sur le manteau neigeux", "Ils dépendent de rongeurs fouisseurs pour briser mécaniquement leurs écailles dures", "Ils dérivent sur les courants marins pendant des années avant d'échouer sur une plage"]],

  // --- Section 8: Conservation Biology, Landscape Ecology & Threats (Q94 - Q100) ---
  ["In the MacArthur-Wilson equilibrium theory of island biogeography, which two factors primarily determine an island's equilibrium species richness?",
    ["Island area and distance from the mainland source pool", "Mean annual ocean wave height and tidal amplitude", "The depth of subterranean magma chambers beneath the island", "The geological presence of limestone karst cave systems"],
    "Dans la théorie de la biogéographie insulaire de MacArthur et Wilson, quels facteurs dictent la richesse spécifique à l'équilibre ?",
    ["La superficie de l'île et son degré d'isolement par rapport au continent", "La hauteur moyenne des vagues côtières et l'amplitude des marées quotidiennes", "La profondeur des chambres magmatiques souterraines situées sous l'île", "La présence géologique de réseaux de grottes karstiques calcaires"]],

  ["According to Norman Myers' definition, what two criteria qualify a biogeographic region as a global biodiversity hotspot?",
    ["At least 1,500 endemic vascular plant species and the loss of at least 70% of primary native vegetation", "At least 10,000 endemic vertebrate wildlife species living in an entirely tropical equatorial rainforest climate", "The presence of active volcanoes and continuous coral reefs around its borders", "A human population density of less than one person per square kilometer"],
    "Selon la définition de Norman Myers, quels critères qualifient une région de point chaud de biodiversité ?",
    ["Au moins 1 500 plantes vasculaires endémiques et au moins 70 % d'habitat naturel originel perdu", "Au moins 10 000 espèces de vertébrés terrestres endémiques et un climat exclusivement équatorial", "La présence conjointe de volcans actifs et de récifs coralliens ceinturant la côte", "Une densité démographique humaine inférieure à un habitant par kilomètre carré"]],

  ["What is the main conservation objective of establishing ecological corridors between fragmented habitat patches?",
    ["Facilitating individual dispersal, gene flow, and seasonal migrations between isolated populations", "Increasing the proportion of harsh edge habitat relative to protected core reserve area", "Trapping all wild animals in a narrow enclosed channel for easier veterinary monitoring", "Preventing native mammalian predators from chasing migratory ungulates across fragmented landscapes"],
    "Quel est l'objectif premier de l'aménagement de corridors écologiques entre îlots d'habitats fragmentés ?",
    ["Faciliter la dispersion, le flux génique et les migrations saisonnières entre îlots", "Augmenter la proportion d'effets de lisière au détriment du cœur de réserve préservé", "Canaliser la faune dans un couloir étroit pour simplifier le suivi vétérinaire", "Empêcher les prédateurs indigènes de poursuivre les ongulés à travers le paysage"]],

  ["What dangerous feedback loop defines an extinction vortex in conservation genetics?",
    ["Small population size accelerates inbreeding and genetic drift, depressing fitness and shrinking size further", "High genetic diversity triggers severe outbreeding depression that sterilizes all offspring", "Excessively large population density leads to ferocious intra-species competition that completely halts reproduction", "Hybridization between two unrelated genera causes immediate lethal polyploidy in embryos"],
    "Quelle boucle de rétroaction négative définit le tourbillon d'extinction en biologie de la conservation ?",
    ["La petite taille favorise consanguinité et dérive, réduisant la valeur sélective et les effectifs", "Une diversité génétique excessive provoque une dépression d'exogamie stérilisant les petits", "Une densité d'individus démesurée engendre des conflits territoriaux permanents bloquant la reproduction", "L'hybridation entre deux genres distants déclenche une polyploïdie embryonnaire létale"]],

  ["Which IUCN Red List category signifies that a species faces an extremely high risk of extinction in the wild in the immediate future?",
    ["Critically Endangered", "Vulnerable or Near Threatened", "Least Concern", "Data Deficient"],
    "Quelle catégorie de la Liste rouge de l'UICN indique qu'une espèce est confrontée à un risque d'extinction extrêmement élevé à l'état sauvage ?",
    ["En danger critique d'extinction", "Vulnérable ou espèce quasi menacée", "Préoccupation mineure", "Données insuffisantes"]],

  ["What catastrophic ecological outcome resulted from the accidental introduction of the brown tree snake (Boiga irregularis) to Guam?",
    ["The local extirpation of nearly all native forest bird species lacking anti-predator defenses", "The complete ecological replacement of coastal mangrove forests by invasive freshwater cattails", "A dramatic population explosion of native fruit bats due to snake venom immunity", "The rapid extinction of all marine coral reef polyps around the island"],
    "Quel désastre écologique a résulté de l'introduction accidentelle de la couleuvre brune (Boiga irregularis) à Guam ?",
    ["L'extinction locale de la quasi-totalité des oiseaux forestiers indigènes sans défense", "Le remplacement écologique total des palétuviers de la mangrove par des massettes d'eau douce", "Une pullulation spectaculaire des chauves-souris frugivores devenues immunes au venin", "La disparition subite de tous les polypes coralliens des récifs entourant l'île"]],

  ["When a continuous pristine rainforest is dissected into small fragments, what microclimatic shifts occur along the newly created forest edges?",
    ["Increased solar radiation, higher ambient temperatures, and desiccating wind exposure", "Drastic cooling with permanent year-round frost and heavy snowpack accumulation", "Complete darkness caused by immediate collapse of the surrounding canopy trees", "Massive drops in surface wind velocity accompanied by permanent hundred percent humidity"],
    "Lorsqu'une forêt tropicale continue est fragmentée, quelles modifications microclimatiques s'opèrent le long des nouvelles lisières ?",
    ["Une hausse de l'ensoleillement, des températures plus élevées et un vent asséchant", "Un refroidissement brutal avec gelées permanentes et formation d'un épais manteau neigeux", "Une obscurité totale provoquée par l'affaissement instantané de la haute canopée", "Une chute drastique de la vitesse du vent couplée à une humidité saturée permanente"]]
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
  name: 'Ecology & Biome Conservation',
  nameFr: 'Écologie et Préservation des Biomes',
  slug: SLUG,
  category: 'science',
  tags: ['biology', 'ecology', 'conservation'],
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

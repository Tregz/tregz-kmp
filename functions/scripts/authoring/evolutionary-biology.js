const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'evolutionary-biology-and-natural-selection';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Darwin: voyage, books and ideas ---
  ["Roughly how long did the second voyage of HMS Beagle, with Charles Darwin aboard, last?",
    ["Almost five years", "About eight months", "About two years", "Almost twelve years"],
    "Combien de temps a duré environ le second voyage du HMS Beagle, avec Charles Darwin à bord ?",
    ["Près de cinq ans", "Environ huit mois", "Environ deux ans", "Près de douze ans"]],
  ["Which geology book, whose first volume Darwin took aboard the Beagle, deeply shaped his thinking about slow, gradual change?",
    ["Principles of Geology by Charles Lyell", "Theory of the Earth, with Proofs and Illustrations, by James Hutton", "Cosmos by Alexander von Humboldt", "Natural Theology by William Paley"],
    "Quel ouvrage de géologie, dont Darwin emporta le premier volume à bord du Beagle, a profondément marqué sa vision d'un changement lent et graduel ?",
    ["Les Principes de géologie de Charles Lyell", "La Théorie de la Terre, avec preuves et illustrations, de James Hutton", "Cosmos d'Alexander von Humboldt", "La Théologie naturelle de William Paley"]],
  ["Which ornithologist identified Darwin's Galápagos bird specimens as a group of distinct finch species in 1837?",
    ["John Gould", "John James Audubon", "Alfred Newton", "David Lack"],
    "Quel ornithologue a reconnu en 1837 que les oiseaux rapportés des Galápagos par Darwin formaient un groupe d'espèces de pinsons distinctes ?",
    ["John Gould", "John James Audubon", "Alfred Newton", "David Lack"]],
  ["Which two words did Darwin write above his famous 1837 notebook sketch of a branching tree of life?",
    ["I think", "Eureka", "Behold", "All life"],
    "Quels deux mots Darwin a-t-il écrits au-dessus de son célèbre croquis de 1837 représentant un arbre du vivant ramifié ?",
    ["I think (« Je pense »)", "Eureka", "Behold (« Voici »)", "All life (« Toute vie »)"]],
  ["Darwin said that reading which author's essay on population in 1838 finally gave him \"a theory by which to work\"?",
    ["Thomas Malthus", "Adam Smith", "David Ricardo", "Jeremy Bentham"],
    "Darwin a raconté que la lecture de l'essai sur la population de quel auteur, en 1838, lui avait enfin donné « une théorie sur laquelle travailler ». Lequel ?",
    ["Thomas Malthus", "Adam Smith", "David Ricardo", "Jeremy Bentham"]],
  ["Which group of animals did Darwin study in painstaking detail for about eight years before publishing On the Origin of Species?",
    ["Barnacles", "Earthworms", "Beetles", "Pigeons"],
    "Quel groupe d'animaux Darwin a-t-il étudié minutieusement pendant environ huit ans avant de publier L'Origine des espèces ?",
    ["Les cirripèdes", "Les vers de terre", "Les coléoptères", "Les pigeons"]],
  ["Which domestic animals did Darwin breed himself to explore how much variation artificial selection can produce?",
    ["Fancy pigeons", "Racing greyhounds", "Merino sheep", "Angora rabbits"],
    "Quels animaux domestiques Darwin a-t-il élevés lui-même pour mesurer l'ampleur des variations que peut produire la sélection artificielle ?",
    ["Des pigeons de fantaisie", "Des lévriers de course", "Des moutons mérinos", "Des lapins angoras"]],
  ["In which month of 1859 was On the Origin of Species first published?",
    ["November", "March", "September", "January"],
    "Au cours de quel mois de 1859 L'Origine des espèces a-t-il été publié pour la première fois ?",
    ["Novembre", "Mars", "Septembre", "Janvier"]],
  ["The full title of Darwin's 1859 book is On the Origin of Species by Means of what?",
    ["Natural Selection", "Divine Design", "Acquired Characters", "Sudden Mutations"],
    "Le titre complet du livre de Darwin de 1859 est De l'origine des espèces au moyen de quoi ?",
    ["La sélection naturelle", "Le dessein divin", "Les caractères acquis", "Les mutations soudaines"]],
  ["What is the very last word of On the Origin of Species?",
    ["Evolved", "Selected", "Created", "Survived"],
    "Quel est le tout dernier mot (en anglais) de L'Origine des espèces ?",
    ["Evolved (« ont évolué »)", "Selected (« sélectionnées »)", "Created (« créées »)", "Survived (« ont survécu »)"]],
  ["How many illustrations did the first edition of On the Origin of Species contain?",
    ["Just one, a branching diagram", "None at all", "About a dozen bird engravings", "Over a hundred colour plates"],
    "Combien d'illustrations comptait la première édition de L'Origine des espèces ?",
    ["Une seule, un diagramme ramifié", "Aucune", "Une douzaine de gravures d'oiseaux", "Plus d'une centaine de planches en couleur"]],
  ["Who coined the phrase \"survival of the fittest\", which Darwin later adopted?",
    ["Herbert Spencer", "Thomas Henry Huxley", "Francis Galton", "Charles Lyell"],
    "Qui a forgé l'expression « survie du plus apte », que Darwin a ensuite reprise ?",
    ["Herbert Spencer", "Thomas Henry Huxley", "Francis Galton", "Charles Lyell"]],
  ["Darwin predicted that a moth with an extraordinarily long tongue must pollinate which Madagascan orchid?",
    ["Angraecum sesquipedale", "Paphiopedilum rothschildianum", "Phalaenopsis amabilis", "Ophrys apifera"],
    "Darwin a prédit qu'un papillon de nuit à la trompe extraordinairement longue devait polliniser quelle orchidée de Madagascar ?",
    ["Angraecum sesquipedale", "Paphiopedilum rothschildianum", "Phalaenopsis amabilis", "Ophrys apifera"]],
  ["What is the full title of Darwin's 1871 book that developed his theory of sexual selection?",
    ["The Descent of Man, and Selection in Relation to Sex", "The Expression of the Emotions in Man and Animals", "The Variation of Animals and Plants under Domestication", "The Power of Movement in Plants"],
    "Quel est le titre complet du livre de 1871 dans lequel Darwin développe la sélection sexuelle ?",
    ["La Descendance de l'homme et la sélection sexuelle", "L'Expression des émotions chez l'homme et les animaux", "La Variation des animaux et des plantes à l'état domestique", "La Faculté motrice dans les plantes"]],
  ["On which small Galápagos island have Peter and Rosemary Grant measured wild finches every year since 1973?",
    ["Daphne Major", "Fernandina", "San Cristóbal", "Española"],
    "Sur quelle petite île des Galápagos Peter et Rosemary Grant mesurent-ils chaque année des pinsons sauvages depuis 1973 ?",
    ["Daphne Major", "Fernandina", "San Cristóbal", "Española"]],

  // --- Wallace and 1858 ---
  ["Which learned society heard the joint Darwin–Wallace papers on natural selection on 1 July 1858?",
    ["The Linnean Society of London", "The Royal Society", "The Geological Society of London", "The Zoological Society of London"],
    "Quelle société savante a entendu, le 1er juillet 1858, la présentation conjointe des textes de Darwin et Wallace sur la sélection naturelle ?",
    ["La Société linnéenne de Londres", "La Royal Society", "La Société géologique de Londres", "La Société zoologique de Londres"]],
  ["Which two scientists arranged the joint presentation of Darwin's and Wallace's ideas in 1858?",
    ["Charles Lyell and Joseph Hooker", "Thomas Huxley and Richard Owen", "Joseph Hooker and Asa Gray", "Charles Lyell and Adam Sedgwick"],
    "Quels deux scientifiques ont organisé la présentation conjointe des idées de Darwin et de Wallace en 1858 ?",
    ["Charles Lyell et Joseph Hooker", "Thomas Huxley et Richard Owen", "Joseph Hooker et Asa Gray", "Charles Lyell et Adam Sedgwick"]],
  ["What did the Linnean Society's president notoriously say about the year 1858 in his annual address?",
    ["It had not been marked by any striking discoveries", "It had overturned all of natural history", "It had proved the fixity of species", "It had been the society's most scandalous year"],
    "Qu'a déclaré, de façon restée célèbre, le président de la Société linnéenne au sujet de l'année 1858 dans son discours annuel ?",
    ["Qu'elle n'avait été marquée par aucune découverte frappante", "Qu'elle avait bouleversé toute l'histoire naturelle", "Qu'elle avait prouvé la fixité des espèces", "Qu'elle avait été la plus scandaleuse de la société"]],
  ["Which title did Alfred Russel Wallace give to his 1889 book defending natural selection?",
    ["Darwinism", "Island Life", "The Malay Archipelago", "Man's Place in the Universe"],
    "Quel titre Alfred Russel Wallace a-t-il donné à son livre de 1889 défendant la sélection naturelle ?",
    ["Le Darwinisme", "La Vie insulaire", "L'Archipel malais", "La Place de l'homme dans l'univers"]],

  // --- Lamarck and his critics ---
  ["In which 1809 work did Jean-Baptiste Lamarck set out his theory of the transformation of species?",
    ["Philosophie zoologique", "Recherches sur les ossemens fossiles", "Le Règne animal", "Systema Naturae"],
    "Dans quel ouvrage de 1809 Jean-Baptiste Lamarck a-t-il exposé sa théorie de la transformation des espèces ?",
    ["La Philosophie zoologique", "Les Recherches sur les ossemens fossiles", "Le Règne animal", "Le Systema Naturae"]],
  ["In the classic textbook version of Lamarckism, how did giraffes get their long necks?",
    ["By stretching for leaves and passing the longer neck on", "By random mutations sorted out by predators", "By females choosing the longest-necked males", "By hybridizing with long-necked camels"],
    "Dans la version classique du lamarckisme enseignée à l'école, comment les girafes ont-elles acquis leur long cou ?",
    ["En s'étirant vers les feuilles et en transmettant ce cou allongé", "Par des mutations aléatoires triées par les prédateurs", "Par le choix des mâles au plus long cou par les femelles", "Par hybridation avec des chameaux au long cou"]],
  ["Lamarck is credited, with Gottfried Treviranus, with popularizing which scientific term around 1802?",
    ["Biology", "Ecology", "Genetics", "Evolution"],
    "On attribue à Lamarck, avec Gottfried Treviranus, la popularisation de quel terme scientifique vers 1802 ?",
    ["La biologie", "L'écologie", "La génétique", "L'évolution"]],
  ["Which German biologist cut off the tails of mice over many generations to argue against the inheritance of acquired characteristics?",
    ["August Weismann", "Ernst Haeckel", "Hugo de Vries", "Theodor Schwann"],
    "Quel biologiste allemand a coupé la queue de souris sur de nombreuses générations pour réfuter l'hérédité des caractères acquis ?",
    ["August Weismann", "Ernst Haeckel", "Hugo de Vries", "Theodor Schwann"]],

  // --- Natural, artificial and sexual selection ---
  ["Cabbage, broccoli, cauliflower, kale and Brussels sprouts were all bred from which single wild species?",
    ["Brassica oleracea", "Brassica nigra", "Armoracia rusticana", "Sinapis arvensis"],
    "Le chou, le brocoli, le chou-fleur, le chou kale et le chou de Bruxelles descendent tous de quelle espèce sauvage unique ?",
    ["Brassica oleracea", "Brassica nigra", "Armoracia rusticana", "Sinapis arvensis"]],
  ["Which Soviet geneticist began breeding silver foxes for tameness in 1959, producing dog-like animals within decades?",
    ["Dmitry Belyaev", "Trofim Lysenko", "Nikolai Vavilov", "Theodosius Dobzhansky"],
    "Quel généticien soviétique a commencé en 1959 à sélectionner des renards argentés pour leur docilité, obtenant en quelques décennies des animaux semblables à des chiens ?",
    ["Dmitri Beliaïev", "Trofim Lyssenko", "Nikolaï Vavilov", "Theodosius Dobzhansky"]],
  ["Darwin wrote that the sight of a feather in which bird's tail made him feel sick?",
    ["A peacock", "A bird of paradise", "A lyrebird", "A pheasant"],
    "Darwin a écrit que la vue d'une plume de la queue de quel oiseau le rendait malade ?",
    ["Le paon", "L'oiseau de paradis", "L'oiseau-lyre", "Le faisan"]],
  ["Which mechanism, proposed by Ronald Fisher, explains exaggerated ornaments through a feedback loop between a male trait and female preference for it?",
    ["Runaway selection", "Kin selection", "Group selection", "Stabilizing selection"],
    "Quel mécanisme, proposé par Ronald Fisher, explique les ornements exagérés par une boucle de rétroaction entre un caractère masculin et la préférence des femelles pour celui-ci ?",
    ["La sélection d'emballement", "La sélection de parentèle", "La sélection de groupe", "La sélection stabilisante"]],
  ["Which Israeli biologist proposed the handicap principle in 1975?",
    ["Amotz Zahavi", "Robert Trivers", "John Maynard Smith", "William Hamilton"],
    "Quel biologiste israélien a proposé le principe du handicap en 1975 ?",
    ["Amotz Zahavi", "Robert Trivers", "John Maynard Smith", "William Hamilton"]],
  ["According to the handicap principle, why can a costly ornament be a reliable signal of quality?",
    ["Only high-quality individuals can afford to bear its cost", "It hides the bearer's weaknesses from rivals", "It is cheap to produce for every individual", "It is inherited only from the mother"],
    "Selon le principe du handicap, pourquoi un ornement coûteux peut-il être un signal fiable de qualité ?",
    ["Seuls les individus de qualité peuvent en supporter le coût", "Il dissimule les faiblesses du porteur aux rivaux", "Il ne coûte presque rien à produire", "Il n'est hérité que de la mère"]],
  ["In Malte Andersson's 1982 field experiment, males of which bird attracted more mates after their tails were artificially lengthened?",
    ["The long-tailed widowbird", "The superb lyrebird", "The resplendent quetzal", "The greater bird-of-paradise"],
    "Dans l'expérience de terrain de Malte Andersson en 1982, les mâles de quel oiseau ont attiré plus de partenaires après un allongement artificiel de leur queue ?",
    ["L'euplecte à longue queue", "Le ménure superbe", "Le quetzal resplendissant", "Le paradisier grand émeraude"]],
  ["Historically, babies of very low and very high birth weight had higher mortality. Which type of selection does this illustrate?",
    ["Stabilizing selection", "Directional selection", "Disruptive selection", "Sexual selection"],
    "Autrefois, les bébés de très faible et de très fort poids de naissance avaient une mortalité plus élevée. Quel type de sélection cela illustre-t-il ?",
    ["La sélection stabilisante", "La sélection directionnelle", "La sélection disruptive", "La sélection sexuelle"]],
  ["In evolutionary biology, what does an organism's \"fitness\" measure?",
    ["Its success in leaving offspring that survive to breed", "Its physical strength and stamina", "Its body size relative to its rivals", "The length of its own lifespan"],
    "En biologie évolutive, que mesure la « valeur sélective » (fitness) d'un organisme ?",
    ["Son succès à laisser des descendants qui se reproduisent", "Sa force physique et son endurance", "Sa taille par rapport à ses rivaux", "La durée de sa propre vie"]],

  // --- Drift, founder effects, bottlenecks and gene flow ---
  ["Genetic drift, the random change of allele frequencies, has its strongest effects in which populations?",
    ["Small populations", "Very large populations", "Asexual populations only", "Populations under strong selection"],
    "La dérive génétique, variation aléatoire des fréquences alléliques, a les effets les plus marqués dans quelles populations ?",
    ["Les petites populations", "Les très grandes populations", "Les populations asexuées seulement", "Les populations sous forte sélection"]],
  ["The Ellis–van Creveld syndrome, with extra fingers, is unusually common in which community, a textbook founder effect?",
    ["The Old Order Amish of Lancaster County", "The Basques of northern Spain", "The Sámi of Lapland", "The inhabitants of the remote Faroe Islands"],
    "Le syndrome d'Ellis-van Creveld, avec doigts surnuméraires, est particulièrement fréquent dans quelle communauté, exemple classique d'effet fondateur ?",
    ["Les amish du comté de Lancaster", "Les Basques du nord de l'Espagne", "Les Samis de Laponie", "Les habitants des îles Féroé"]],
  ["Which surprising result in the 1980s revealed how little genetic diversity cheetahs have?",
    ["Unrelated cheetahs accepted each other's skin grafts", "Cheetah cubs could breed with leopards", "All cheetahs shared the same coat spot pattern", "Cheetahs had lost their Y chromosome"],
    "Quel résultat surprenant a révélé dans les années 1980 la très faible diversité génétique des guépards ?",
    ["Des guépards non apparentés acceptaient les greffes de peau des autres", "Des petits de guépard pouvaient se reproduire avec des léopards", "Tous les guépards avaient le même motif de taches", "Les guépards avaient perdu leur chromosome Y"]],
  ["The cheetah's main population bottleneck is thought to date from around when?",
    ["The end of the last Ice Age", "The height of the Roman Empire", "The nineteenth century", "The extinction of the non-avian dinosaurs"],
    "De quand date approximativement le principal goulot d'étranglement génétique du guépard ?",
    ["La fin de la dernière glaciation", "L'apogée de l'Empire romain", "Le XIXe siècle", "L'extinction des dinosaures non aviens"]],
  ["Nineteenth-century hunting cut northern elephant seals down to roughly how many animals?",
    ["A hundred or fewer", "About ten thousand", "About fifty thousand", "About half a million"],
    "La chasse au XIXe siècle a réduit les éléphants de mer du Nord à environ combien d'individus ?",
    ["Une centaine ou moins", "Environ dix mille", "Environ cinquante mille", "Environ un demi-million"]],
  ["What effect does gene flow between populations usually have on their genetic differences?",
    ["It reduces them", "It increases them", "It has no effect at all", "It makes them permanent"],
    "Quel effet le flux génique entre populations a-t-il généralement sur leurs différences génétiques ?",
    ["Il les réduit", "Il les accroît", "Il n'a aucun effet", "Il les rend permanentes"]],
  ["Which Japanese geneticist proposed the neutral theory of molecular evolution in 1968?",
    ["Motoo Kimura", "Susumu Ohno", "Tomoko Ohta", "Kiyoshi Shiga"],
    "Quel généticien japonais a proposé la théorie neutraliste de l'évolution moléculaire en 1968 ?",
    ["Motoo Kimura", "Susumu Ohno", "Tomoko Ohta", "Kiyoshi Shiga"]],
  ["Which American geneticist introduced the metaphor of the \"adaptive landscape\" in 1932?",
    ["Sewall Wright", "Hermann Muller", "George Gaylord Simpson", "Thomas Hunt Morgan"],
    "Quel généticien américain a introduit en 1932 la métaphore du « paysage adaptatif » ?",
    ["Sewall Wright", "Hermann Muller", "George Gaylord Simpson", "Thomas Hunt Morgan"]],

  // --- Speciation ---
  ["What is speciation called when a population is split in two by a geographic barrier such as a mountain range?",
    ["Allopatric speciation", "Sympatric speciation", "Parapatric speciation", "Hybrid speciation"],
    "Comment appelle-t-on la spéciation qui se produit quand une population est coupée en deux par une barrière géographique, comme une chaîne de montagnes ?",
    ["La spéciation allopatrique", "La spéciation sympatrique", "La spéciation parapatrique", "La spéciation hybride"]],
  ["Which genetic event can create a new plant species in a single generation, a common route to sympatric speciation?",
    ["Polyploidy", "Crossing over", "Gene conversion", "Point mutation"],
    "Quel événement génétique peut créer une nouvelle espèce végétale en une seule génération, voie fréquente de spéciation sympatrique ?",
    ["La polyploïdie", "L'enjambement", "La conversion génique", "La mutation ponctuelle"]],
  ["Which North American insect, shifting from hawthorns to cultivated apple trees, is a classic case of speciation in progress?",
    ["The apple maggot fly", "The codling moth", "The Colorado potato beetle", "The emerald ash borer"],
    "Quel insecte nord-américain, passé des aubépines aux pommiers cultivés, est un cas classique de spéciation en cours ?",
    ["La mouche de la pomme", "Le carpocapse des pommes", "Le doryphore de la pomme de terre", "L'agrile du frêne"]],
  ["Which salamanders, forming a loop around California's Central Valley, are a famous ring species?",
    ["Ensatina salamanders", "Axolotls", "Hellbenders", "Eastern tiger salamanders"],
    "Quelles salamandres, qui forment une boucle autour de la Vallée centrale de Californie, sont un célèbre exemple d'espèce en anneau ?",
    ["Les salamandres Ensatina", "Les axolotls", "Les ménopomes", "Les salamandres tigrées de l'Est"]],
  ["Which songbird forms a ring species around the Tibetan Plateau, with the two ends of the ring meeting in Siberia without interbreeding?",
    ["The greenish warbler", "The common chiffchaff", "The house sparrow", "The barn swallow"],
    "Quel passereau forme une espèce en anneau autour du plateau tibétain, les deux extrémités de l'anneau se rencontrant en Sibérie sans se croiser ?",
    ["Le pouillot verdâtre", "Le pouillot véloce", "Le moineau domestique", "L'hirondelle rustique"]],
  ["Which biologist formulated the biological species concept, defining species by reproductive isolation?",
    ["Ernst Mayr", "Carl Linnaeus", "Georges Cuvier", "Stephen Jay Gould"],
    "Quel biologiste a formulé le concept biologique de l'espèce, qui définit les espèces par l'isolement reproductif ?",
    ["Ernst Mayr", "Carl von Linné", "Georges Cuvier", "Stephen Jay Gould"]],
  ["In speciation, what is \"reinforcement\"?",
    ["Selection against unfit hybrids that strengthens mating barriers", "The merging of two species back into one", "The doubling of a plant's chromosome sets", "A sudden burst of mutations after isolation"],
    "En matière de spéciation, qu'appelle-t-on le « renforcement » ?",
    ["La sélection contre des hybrides peu aptes, qui renforce l'isolement", "La fusion de deux espèces en une seule", "Le doublement des lots de chromosomes d'une plante", "Une poussée soudaine de mutations après l'isolement"]],

  // --- Modern synthesis ---
  ["Which biologist gave the modern synthesis its name with his 1942 book Evolution: The Modern Synthesis?",
    ["Julian Huxley", "Thomas Henry Huxley", "Aldous Huxley", "Andrew Huxley"],
    "Quel biologiste a donné son nom à la synthèse moderne avec son livre de 1942 Evolution: The Modern Synthesis ?",
    ["Julian Huxley", "Thomas Henry Huxley", "Aldous Huxley", "Andrew Huxley"]],
  ["Who wrote The Genetical Theory of Natural Selection, published in 1930?",
    ["Ronald Fisher", "J. B. S. Haldane", "Sewall Wright", "William Bateson"],
    "Qui a écrit The Genetical Theory of Natural Selection, publié en 1930 ?",
    ["Ronald Fisher", "J. B. S. Haldane", "Sewall Wright", "William Bateson"]],
  ["Which biologist is reputed to have said that the Creator must have \"an inordinate fondness for beetles\"?",
    ["J. B. S. Haldane", "Thomas Henry Huxley", "Charles Darwin", "Ernst Mayr"],
    "Quel biologiste aurait déclaré que le Créateur devait avoir « une prédilection démesurée pour les coléoptères » ?",
    ["J. B. S. Haldane", "Thomas Henry Huxley", "Charles Darwin", "Ernst Mayr"]],
  ["How does Theodosius Dobzhansky's famous 1973 essay title end: \"Nothing in biology makes sense except...\"?",
    ["In the light of evolution", "At the level of the gene", "Through the eyes of Darwin", "Under the microscope"],
    "Comment se termine le célèbre titre de l'essai de Theodosius Dobzhansky de 1973 : « Rien en biologie n'a de sens si ce n'est... » ?",
    ["À la lumière de l'évolution", "À l'échelle du gène", "À travers les yeux de Darwin", "Sous le microscope"]],

  // --- Punctuated equilibrium ---
  ["Who co-authored the 1972 paper on punctuated equilibrium with Stephen Jay Gould?",
    ["Niles Eldredge", "Richard Lewontin", "Richard Dawkins", "Edward O. Wilson"],
    "Qui a cosigné avec Stephen Jay Gould l'article de 1972 sur les équilibres ponctués ?",
    ["Niles Eldredge", "Richard Lewontin", "Richard Dawkins", "Edward O. Wilson"]],
  ["What pattern does the theory of punctuated equilibrium describe?",
    ["Long periods of stasis broken by brief bursts of speciation", "Slow, steady change at a constant rate", "Evolution driven by mass extinctions alone", "Species changing only through hybridization"],
    "Quel schéma la théorie des équilibres ponctués décrit-elle ?",
    ["De longues stases interrompues par de brèves phases de spéciation", "Un changement lent et régulier à vitesse constante", "Une évolution due aux seules extinctions de masse", "Des espèces ne changeant que par hybridation"]],
  ["Which model of evolution did punctuated equilibrium set itself against?",
    ["Phyletic gradualism", "Inheritance of acquired characters", "Saltationism", "Catastrophism"],
    "À quel modèle de l'évolution la théorie des équilibres ponctués s'est-elle opposée ?",
    ["Le gradualisme phylétique", "L'hérédité des caractères acquis", "Le saltationnisme", "Le catastrophisme"]],
  ["Gould and Lewontin's 1979 critique of adaptationism took its title from architectural features of which church?",
    ["St Mark's Basilica in Venice", "St Peter's Basilica in Rome", "Notre-Dame de Paris", "Hagia Sophia in Constantinople"],
    "La critique de l'adaptationnisme publiée par Gould et Lewontin en 1979 tire son titre d'éléments architecturaux de quelle église ?",
    ["La basilique Saint-Marc de Venise", "La basilique Saint-Pierre de Rome", "Notre-Dame de Paris", "Sainte-Sophie de Constantinople"]],

  // --- Coevolution and convergence ---
  ["The Red Queen hypothesis of endless coevolutionary arms races is named after a character from which book?",
    ["Through the Looking-Glass", "Alice's Adventures in Wonderland", "The Wonderful Wizard of Oz", "Gulliver's Travels"],
    "L'hypothèse de la Reine rouge, qui décrit une course aux armements coévolutive sans fin, doit son nom à un personnage de quel livre ?",
    ["De l'autre côté du miroir", "Alice au pays des merveilles", "Le Magicien d'Oz", "Les Voyages de Gulliver"]],
  ["Paul Ehrlich and Peter Raven's influential 1964 paper on coevolution focused on which pair of partners?",
    ["Butterflies and their food plants", "Bees and orchids", "Ants and their swollen-thorn acacias", "Fig wasps and figs"],
    "L'article influent de Paul Ehrlich et Peter Raven sur la coévolution, en 1964, portait sur quel couple de partenaires ?",
    ["Les papillons et leurs plantes-hôtes", "Les abeilles et les orchidées", "Les fourmis et les acacias à épines renflées", "Les guêpes du figuier et les figuiers"]],
  ["Common garter snakes locked in an arms race with rough-skinned newts have evolved resistance to which toxin?",
    ["Tetrodotoxin", "Batrachotoxin", "Saxitoxin", "Conotoxin"],
    "Les couleuvres rayées engagées dans une course aux armements avec les tritons rugueux ont développé une résistance à quelle toxine ?",
    ["La tétrodotoxine", "La batrachotoxine", "La saxitoxine", "La conotoxine"]],
  ["The camera-like eyes of octopuses and vertebrates, which evolved independently, are a textbook example of what?",
    ["Convergent evolution", "Genetic drift", "Artificial selection", "Sexual selection"],
    "Les yeux de type « appareil photo » des pieuvres et des vertébrés, apparus indépendamment, sont un exemple classique de quoi ?",
    ["L'évolution convergente", "La dérive génétique", "La sélection artificielle", "La sélection sexuelle"]],
  ["Which extinct Australian marsupial strikingly resembled placental wolves and dogs through convergent evolution?",
    ["The thylacine", "The Tasmanian devil", "The numbat", "The quoll"],
    "Quel marsupial australien disparu ressemblait de façon frappante aux loups et aux chiens placentaires par convergence évolutive ?",
    ["Le thylacine", "Le diable de Tasmanie", "Le numbat", "Le quoll"]],
  ["What name is given to the repeated, independent evolution of crab-like body forms among crustaceans?",
    ["Carcinisation", "Neoteny", "Paedomorphosis", "Cephalization"],
    "Quel nom donne-t-on à l'apparition répétée et indépendante de formes de crabe chez les crustacés ?",
    ["La carcinisation", "La néoténie", "La pédomorphose", "La céphalisation"]],

  // --- Vestigial structures and adaptive radiation ---
  ["The small pelvic bones buried in the bodies of whales are an example of what?",
    ["Vestigial structures", "Analogous structures", "Sexual ornaments", "Embryonic gill arches"],
    "Les petits os du bassin enfouis dans le corps des baleines sont un exemple de quoi ?",
    ["Des structures vestigiales", "Des structures analogues", "Des ornements sexuels", "Des arcs branchiaux embryonnaires"]],
  ["Cave-dwelling populations of the Mexican tetra fish have lost which organs over generations?",
    ["Their functional eyes", "Their lateral line organs", "Their gills", "Their fins"],
    "Les populations cavernicoles du poisson Astyanax mexicanus ont perdu quels organes au fil des générations ?",
    ["Leurs yeux fonctionnels", "Leurs organes de la ligne latérale", "Leurs branchies", "Leurs nageoires"]],
  ["Which flightless New Zealand bird keeps tiny vestigial wings, only a few centimetres long, hidden under its feathers?",
    ["The kiwi", "The kea", "The tūī", "The pūkeko"],
    "Quel oiseau néo-zélandais incapable de voler possède de minuscules ailes vestigiales, longues de quelques centimètres et cachées sous ses plumes ?",
    ["Le kiwi", "Le kéa", "Le tui", "Le pūkeko"]],
  ["Which second set of jaws, located in the throat, is thought to have helped cichlid fishes diversify so widely?",
    ["Pharyngeal jaws", "Mandibular jaws", "Hyoid jaws", "Labial jaws"],
    "Quelle seconde paire de mâchoires, située dans la gorge, aurait aidé les cichlidés à se diversifier autant ?",
    ["Les mâchoires pharyngiennes", "Les mâchoires mandibulaires", "Les mâchoires hyoïdes", "Les mâchoires labiales"]],
  ["Which Caribbean lizards evolved the same set of habitat specialists, or ecomorphs, independently on each of the Greater Antilles?",
    ["Anolis lizards", "Basilisk lizards", "Monitor lizards", "Chameleons"],
    "Quels lézards des Caraïbes ont produit indépendamment, sur chacune des Grandes Antilles, le même ensemble de spécialistes de l'habitat, ou écomorphes ?",
    ["Les anolis", "Les basilics", "Les varans", "Les caméléons"]],
  ["Which group of Hawaiian birds is a spectacular adaptive radiation from a single finch-like ancestor?",
    ["The Hawaiian honeycreepers", "The Hawaiian crows", "The Hawaiian geese", "The Hawaiian petrels"],
    "Quel groupe d'oiseaux d'Hawaï constitue une spectaculaire radiation adaptative issue d'un seul ancêtre ressemblant à un pinson ?",
    ["Les drépanis (passereaux hawaïens)", "Les corneilles d'Hawaï", "Les bernaches d'Hawaï", "Les pétrels d'Hawaï"]],

  // --- Peppered moth ---
  ["In which English city was the dark form of the peppered moth first recorded, in 1848?",
    ["Manchester", "London", "Birmingham", "Bristol"],
    "Dans quelle ville anglaise la forme sombre de la phalène du bouleau a-t-elle été signalée pour la première fois, en 1848 ?",
    ["Manchester", "Londres", "Birmingham", "Bristol"]],
  ["Which British scientist carried out the famous 1950s experiments on peppered moth predation?",
    ["Bernard Kettlewell", "Edmund Brisco Ford", "Michael Majerus", "Ronald Fisher"],
    "Quel scientifique britannique a mené les célèbres expériences des années 1950 sur la prédation de la phalène du bouleau ?",
    ["Bernard Kettlewell", "Edmund Brisco Ford", "Michael Majerus", "Ronald Fisher"]],
  ["Why did dark peppered moths become common in industrial Britain?",
    ["Birds spotted pale moths more easily on soot-darkened bark", "Soot chemically dyed the moths' wings", "Dark moths survived the colder city air", "Pale moths were poisoned by factory fumes"],
    "Pourquoi les phalènes du bouleau sombres sont-elles devenues fréquentes dans la Grande-Bretagne industrielle ?",
    ["Les oiseaux repéraient plus facilement les claires sur les troncs noircis", "La suie teignait chimiquement leurs ailes", "Les sombres résistaient mieux au froid urbain", "Les fumées des usines empoisonnaient les claires"]],
  ["In 2016, the dark carbonaria form of the peppered moth was traced to a transposon inserted in which gene?",
    ["Cortex", "Optix", "WntA", "Agouti"],
    "En 2016, la forme sombre carbonaria de la phalène du bouleau a été attribuée à un transposon inséré dans quel gène ?",
    ["Cortex", "Optix", "WntA", "Agouti"]],

  // --- Antibiotic resistance ---
  ["What does the letter M stand for in MRSA, the drug-resistant Staphylococcus aureus?",
    ["Methicillin", "Multiresistant", "Mutant", "Microbial"],
    "Que signifie la lettre M dans le sigle anglais MRSA, désignant le staphylocoque doré résistant ?",
    ["Méthicilline", "Multirésistant", "Mutant", "Microbien"]],
  ["Who warned in his 1945 Nobel lecture that underdosing with penicillin could breed resistant bacteria?",
    ["Alexander Fleming", "Howard Walter Florey", "Ernst Chain", "Selman Waksman"],
    "Qui a averti, dans sa conférence Nobel de 1945, qu'une dose insuffisante de pénicilline pouvait favoriser des bactéries résistantes ?",
    ["Alexander Fleming", "Howard Walter Florey", "Ernst Chain", "Selman Waksman"]],
  ["Which statement correctly describes how antibiotic resistance spreads in a bacterial population?",
    ["The drug kills susceptible cells, so resistant variants take over", "Bacteria deliberately learn to resist the drug", "The patient's body becomes immune to the drug", "The antibiotic turns harmless bacteria into resistant ones"],
    "Quelle affirmation décrit correctement la propagation de la résistance aux antibiotiques dans une population bactérienne ?",
    ["Le médicament tue les cellules sensibles et les résistantes prennent le dessus", "Les bactéries apprennent volontairement à résister", "Le corps du patient s'immunise contre le médicament", "L'antibiotique transforme les bactéries inoffensives en bactéries résistantes"]],
  ["How can bacteria pick up resistance genes directly from other species of bacteria?",
    ["By horizontal gene transfer", "By meiosis", "By ordinary binary fission alone", "By the founder effect"],
    "Comment des bactéries peuvent-elles acquérir directement des gènes de résistance d'autres espèces bactériennes ?",
    ["Par transfert horizontal de gènes", "Par la méiose", "Par la seule division binaire ordinaire", "Par l'effet fondateur"]],

  // --- Lenski's experiment ---
  ["How many replicate populations of E. coli did Richard Lenski's long-term evolution experiment start with in 1988?",
    ["Twelve", "Three", "Forty-eight", "One hundred"],
    "Avec combien de populations répliquées d'E. coli l'expérience d'évolution à long terme de Richard Lenski a-t-elle débuté en 1988 ?",
    ["Douze", "Trois", "Quarante-huit", "Cent"]],
  ["What new ability evolved in one of Lenski's E. coli populations after about 31,500 generations?",
    ["Feeding on citrate in the presence of oxygen", "Photosynthesis", "Resistance to every antibiotic", "Forming multicellular colonies with organs"],
    "Quelle nouvelle capacité est apparue dans l'une des populations d'E. coli de Lenski après environ 31 500 générations ?",
    ["Se nourrir de citrate en présence d'oxygène", "La photosynthèse", "La résistance à tous les antibiotiques", "Former des colonies multicellulaires dotées d'organes"]],
  ["What feature lets researchers \"replay\" evolution in the Lenski experiment?",
    ["Samples frozen every 500 generations can be revived", "The bacteria never mutate", "Each population is restarted every year", "All twelve populations are periodically mixed"],
    "Quelle particularité permet aux chercheurs de « rejouer » l'évolution dans l'expérience de Lenski ?",
    ["Des échantillons congelés toutes les 500 générations peuvent être ranimés", "Les bactéries ne mutent jamais", "Chaque population est relancée tous les ans", "Les douze populations sont mélangées régulièrement"]],

  // --- Hardy–Weinberg ---
  ["What was the profession of G. H. Hardy, co-discoverer of the Hardy–Weinberg principle in 1908?",
    ["Mathematician", "Physician", "Botanist", "Animal breeder"],
    "Quelle était la profession de G. H. Hardy, codécouvreur du principe de Hardy-Weinberg en 1908 ?",
    ["Mathématicien", "Médecin", "Botaniste", "Éleveur d'animaux"]],
  ["In the Hardy–Weinberg equation p² + 2pq + q² = 1, what does the term 2pq represent?",
    ["The frequency of heterozygotes", "The frequency of the dominant allele", "The frequency of recessive homozygotes", "The mutation rate"],
    "Dans l'équation de Hardy-Weinberg p² + 2pq + q² = 1, que représente le terme 2pq ?",
    ["La fréquence des hétérozygotes", "La fréquence de l'allèle dominant", "La fréquence des homozygotes récessifs", "Le taux de mutation"]],
  ["In a population at Hardy–Weinberg equilibrium where a recessive allele has a frequency of 0.1, what share of individuals are heterozygous carriers?",
    ["Eighteen per cent", "One per cent", "Ten per cent", "Eighty-one per cent"],
    "Dans une population à l'équilibre de Hardy-Weinberg où un allèle récessif a une fréquence de 0,1, quelle part des individus sont des porteurs hétérozygotes ?",
    ["Dix-huit pour cent", "Un pour cent", "Dix pour cent", "Quatre-vingt-un pour cent"]],

  // --- Kin selection and the selfish gene ---
  ["In Hamilton's rule, rB > C, what does r stand for?",
    ["Genetic relatedness between actor and recipient", "The rate of reproduction", "The risk of predation", "The number of rivals"],
    "Dans la règle de Hamilton, rB > C, que représente r ?",
    ["L'apparentement génétique entre l'acteur et le bénéficiaire", "Le taux de reproduction", "Le risque de prédation", "Le nombre de rivaux"]],
  ["J. B. S. Haldane reputedly quipped that he would lay down his life for two brothers or for how many cousins?",
    ["Eight", "Four", "Six", "Sixteen"],
    "J. B. S. Haldane aurait plaisanté qu'il donnerait sa vie pour deux frères ou pour combien de cousins ?",
    ["Huit", "Quatre", "Six", "Seize"]],
  ["Under the haplodiploid system of bees and ants, how closely related are full sister workers on average?",
    ["Three-quarters", "One-half", "One-quarter", "Seven-sixteenths"],
    "Dans le système haplodiploïde des abeilles et des fourmis, quel est en moyenne l'apparentement entre ouvrières sœurs ?",
    ["Trois quarts", "Une moitié", "Un quart", "Sept seizièmes"]],
  ["Which mammal lives in eusocial colonies with a single breeding queen, much like ants or bees?",
    ["The naked mole-rat", "The meerkat", "The prairie dog", "The African wild dog"],
    "Quel mammifère vit en colonies eusociales avec une seule reine reproductrice, un peu comme les fourmis ou les abeilles ?",
    ["Le rat-taupe nu", "Le suricate", "Le chien de prairie", "Le lycaon"]],
  ["Which word did Richard Dawkins coin in The Selfish Gene (1976) for a unit of cultural transmission?",
    ["Meme", "Gene pool", "Phenotype", "Allele"],
    "Quel mot Richard Dawkins a-t-il forgé dans Le Gène égoïste (1976) pour désigner une unité de transmission culturelle ?",
    ["Mème", "Pool génique", "Phénotype", "Allèle"]],
  ["What was the title of Richard Dawkins's 1982 sequel to The Selfish Gene, which argued that genes act beyond the body?",
    ["The Extended Phenotype", "The Blind Watchmaker", "Climbing Mount Improbable", "The Ancestor's Tale"],
    "Quel est le titre du livre de 1982 dans lequel Richard Dawkins prolonge Le Gène égoïste en montrant que les gènes agissent au-delà du corps ?",
    ["Le Phénotype étendu", "L'Horloger aveugle", "Climbing Mount Improbable", "Il était une fois nos ancêtres"]],
  ["Why is the sickle-cell allele common in parts of Africa despite causing disease in people with two copies?",
    ["Carriers with one copy are protected against malaria", "It was spread by a single royal family", "It improves tolerance of high altitude", "It protects against cholera in children"],
    "Pourquoi l'allèle de la drépanocytose est-il fréquent dans certaines régions d'Afrique, alors qu'il cause une maladie chez ceux qui en ont deux copies ?",
    ["Les porteurs d'une seule copie sont protégés contre le paludisme", "Il a été répandu par une seule famille royale", "Il améliore la tolérance à la haute altitude", "Il protège les enfants contre le choléra"]],

  // --- Evolution in public debate ---
  ["In which Tennessee town was the 1925 Scopes \"Monkey Trial\" held?",
    ["Dayton", "Memphis", "Nashville", "Chattanooga"],
    "Dans quelle ville du Tennessee s'est tenu en 1925 le « procès du singe » de John Scopes ?",
    ["Dayton", "Memphis", "Nashville", "Chattanooga"]],
  ["Which famous lawyer defended the teacher John Scopes in 1925?",
    ["Clarence Darrow", "William Jennings Bryan", "Oliver Wendell Holmes", "Louis Brandeis"],
    "Quel avocat célèbre a défendu l'enseignant John Scopes en 1925 ?",
    ["Clarence Darrow", "William Jennings Bryan", "Oliver Wendell Holmes", "Louis Brandeis"]],
  ["Which Tennessee law, banning the teaching of human evolution in public schools, did Scopes stand trial under?",
    ["The Butler Act", "The Comstock Act", "The Volstead Act", "The Mann Act"],
    "En vertu de quelle loi du Tennessee, interdisant l'enseignement de l'évolution humaine dans les écoles publiques, Scopes a-t-il été jugé ?",
    ["La loi Butler", "La loi Comstock", "La loi Volstead", "La loi Mann"]],
  ["Which bishop clashed with Thomas Henry Huxley over evolution at the famous 1860 Oxford debate?",
    ["Samuel Wilberforce", "William Paley", "John Henry Newman", "Charles James Blomfield"],
    "Quel évêque s'est opposé à Thomas Henry Huxley au sujet de l'évolution lors du célèbre débat d'Oxford en 1860 ?",
    ["Samuel Wilberforce", "William Paley", "John Henry Newman", "Charles James Blomfield"]],
  ["Which building hosted the 1860 British Association meeting where Huxley and Wilberforce debated evolution?",
    ["The Oxford University Museum of Natural History", "The Natural History Museum in London", "The Sheldonian Theatre in Cambridge", "Burlington House in London"],
    "Quel bâtiment a accueilli la réunion de la British Association de 1860 où Huxley et Wilberforce ont débattu de l'évolution ?",
    ["Le Muséum d'histoire naturelle de l'université d'Oxford", "Le Muséum d'histoire naturelle de Londres", "Le Sheldonian Theatre de Cambridge", "Burlington House à Londres"]],
  ["What nickname did Thomas Henry Huxley earn for his fierce public defence of Darwin's theory?",
    ["Darwin's Bulldog", "Darwin's Shadow", "The Devil's Chaplain", "The Bishop's Bane"],
    "Quel surnom Thomas Henry Huxley a-t-il gagné en défendant ardemment la théorie de Darwin ?",
    ["Le bouledogue de Darwin", "L'ombre de Darwin", "Le chapelain du diable", "Le fléau de l'évêque"]],

  // --- LUCA and phylogenetics ---
  ["What does the acronym LUCA stand for in evolutionary biology?",
    ["Last universal common ancestor", "Lineage under common adaptation", "Latest unified cellular archetype", "Living unicellular cell ancestor"],
    "Que signifie l'acronyme anglais LUCA en biologie évolutive ?",
    ["Dernier ancêtre commun universel", "Lignée soumise à une adaptation commune", "Dernier archétype cellulaire unifié", "Ancêtre cellulaire unicellulaire vivant"]],
  ["Which feature shared by nearly all living things is strong evidence that they descend from a single common ancestor?",
    ["A nearly universal genetic code", "The same number of chromosomes per cell", "An identical body plan", "The ability to photosynthesize"],
    "Quel caractère partagé par presque tous les êtres vivants est une preuve solide qu'ils descendent d'un ancêtre commun unique ?",
    ["Un code génétique quasi universel", "Le même nombre de chromosomes par cellule", "Un plan d'organisation identique", "La capacité de photosynthèse"]],
  ["Which German entomologist founded cladistics, or phylogenetic systematics?",
    ["Willi Hennig", "Ernst Haeckel", "Karl von Frisch", "August Weismann"],
    "Quel entomologiste allemand a fondé la cladistique, ou systématique phylogénétique ?",
    ["Willi Hennig", "Ernst Haeckel", "Karl von Frisch", "August Weismann"]],
  ["In cladistics, what is a shared derived character used to group organisms called?",
    ["A synapomorphy", "A plesiomorphy", "An autapomorphy", "A homoplasy"],
    "En cladistique, comment appelle-t-on un caractère dérivé partagé utilisé pour regrouper des organismes ?",
    ["Une synapomorphie", "Une plésiomorphie", "Une autapomorphie", "Une homoplasie"]],
  ["Why is the traditional group \"fish\" considered paraphyletic?",
    ["It leaves out tetrapods, which share the same common ancestor", "It contains animals with no common ancestor at all", "It includes only species that are now extinct", "It mixes plants and animals together"],
    "Pourquoi le groupe traditionnel des « poissons » est-il considéré comme paraphylétique ?",
    ["Il exclut les tétrapodes, qui partagent le même ancêtre commun", "Il réunit des animaux sans aucun ancêtre commun", "Il ne compte que des espèces éteintes", "Il mélange plantes et animaux"]],
  ["Which German biologist coined the word \"phylogeny\" in 1866 and drew early trees of life?",
    ["Ernst Haeckel", "Willi Hennig", "Matthias Schleiden", "Rudolf Virchow"],
    "Quel biologiste allemand a forgé le mot « phylogénie » en 1866 et dessiné les premiers arbres du vivant ?",
    ["Ernst Haeckel", "Willi Hennig", "Matthias Schleiden", "Rudolf Virchow"]],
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
  name: 'Evolutionary Biology & Natural Selection',
  nameFr: 'Biologie Évolutive et Sélection Naturelle',
  slug: SLUG,
  category: 'science',
  tags: ['evolution', 'biology'],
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

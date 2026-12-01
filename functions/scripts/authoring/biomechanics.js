const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'skeletal-and-muscular-biomechanics';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  [
    "Which mineral phase provides bone tissue with its compressive stiffness and rigidity?",
    [ "Carbonated hydroxyapatite crystals", "Calcium carbonate calcite deposits with high solubility", "Amorphous calcium phosphate granules without regular lattice", "Crystalline calcium oxalate monohydrate forming spicules" ],
    "Quelle phase minérale confère au tissu osseux sa rigidité et sa résistance à la compression ?",
    [ "Les cristaux d'hydroxyapatite carbonatée", "Les dépôts de calcite et carbonate de calcium très solubles", "Les granules de phosphate de calcium amorphe sans réseau régulier", "L'oxalate de calcium monohydraté formant de fines aiguilles" ]
  ],
  [
    "Which organic structural component provides bone with its tensile strength and fracture toughness?",
    [ "Type I collagen fibril scaffolding", "Type II collagen cross-linked network embedded in ground substance", "Elastin filaments providing high recoil throughout the lamellae", "Keratin protein sheets distributed within mature osteons" ],
    "Quel constituant organique structural confère à l'os sa résistance à la traction et sa ténacité ?",
    [ "L'échafaudage de fibrilles de collagène de type I", "Le réseau réticulé de collagène de type II de la substance fondamentale", "Les filaments d'élastine assurant une haute élasticité lamellaire", "Les feuillets de kératine distribués au sein des ostéons matures" ]
  ],
  [
    "How does cortical bone fundamentally differ in porosity and architecture from trabecular bone?",
    [ "Cortical bone has low porosity (5 to 10%) while trabecular bone has high porosity (50 to 90%)", "Cortical bone has high porosity (60 to 80%) while trabecular bone is virtually non-porous", "Cortical bone lacks mineral crystals whereas trabecular bone is completely calcified", "Cortical bone is organized into loose spicules while trabecular bone forms dense Haversian systems" ],
    "En quoi l'os cortical diffère-t-il fondamentalement de l'os trabéculaire sur le plan de la porosité ?",
    [ "L'os cortical a une faible porosité (5 à 10 %) alors que l'os trabéculaire est très poreux (50 à 90 %)", "L'os cortical a une porosité élevée (60 à 80 %) tandis que l'os trabéculaire n'a aucun pore au cours d'un effort fonctionnel prolongé", "L'os cortical est dépourvu de cristaux minéraux alors que l'os trabéculaire est totalement calcifié", "L'os cortical est constitué de spicules lâches alors que l'os trabéculaire forme des ostéons denses" ]
  ],
  [
    "What is the fundamental cylindrical structural unit of cortical bone aligned along the principal loading axis?",
    [ "An osteon containing concentric lamellae and a central vascular canal as measured under physiological conditions", "A trabecular packet with random collagen orientations and no blood vessels", "An interstitial lamella formed without any central neurovascular pathway", "A circumferential ring lacking cellular communication and canaliculi" ],
    "Quelle est l'unité structurale cylindrique fondamentale de l'os cortical alignée le long de l'axe de charge ?",
    [ "Un ostéon constitué de lamelles concentriques et d'un canal vasculaire central mesuré en conditions physiologiques normales", "Un paquet trabéculaire aux fibrilles aléatoires dépourvu de vaisseaux sanguins", "Une lamelle interstitielle formée sans aucun passage neurovasculaire interne", "Un anneau circonférentiel dépourvu de toute communication canaliculaire" ]
  ],
  [
    "What biomechanical role does the cement line surrounding an osteon play in cortical bone?",
    [ "It acts as a weak compliant boundary that arrests and deflects propagating microcracks", "It increases overall stiffness by fusing adjacent osteons into a monolithic block under standard physiological loading conditions", "It accelerates tensile fracture propagation directly into the central Haversian canal", "It prevents fluid flow through the canaliculi to reduce metabolic turnover" ],
    "Quel rôle biomécanique joue la ligne cémentante qui entoure chaque ostéon dans l'os cortical ?",
    [ "Elle agit comme une frontière souple qui stoppe ou dévie la propagation des microfissures", "Elle augmente la rigidité globale en fusionnant les ostéons adjacents en un bloc monolithique", "Elle accélère la propagation des fractures de traction vers le canal de Havers central", "Elle bloque la circulation liquidienne dans les canalicules pour réduire le métabolisme" ]
  ],
  [
    "Through which microscopic channels do osteocytic dendritic processes extend to sense fluid shear stress?",
    [ "Canaliculi extending through the calcified extracellular matrix", "Volkmann canals traversing perpendicular to the periosteum across multiple musculoskeletal planes of motion", "Haversian canals housing primary neurovascular bundles", "Sharpey fibers anchoring dense tendons to periosteum" ],
    "Par quels canaux microscopiques les prolongements dendritiques des ostéocytes perçoivent-ils les contraintes de cisaillement ?",
    [ "Les canalicules qui traversent la matrice extracellulaire calcifiée", "Les canaux de Volkmann qui traversent le périoste perpendiculairement", "Les canaux de Havers qui logent les faisceaux neurovasculaires principaux", "Les fibres de Sharpey qui ancrent les tendons denses dans le périoste" ]
  ],
  [
    "What structural fragments occupy the spaces between intact cylindrical osteons in mature cortical bone?",
    [ "Interstitial lamellae derived from partially remodeled remnants of previous osteons", "Woven bone patches remaining unorganized since early embryonic development during sustained functional physical exertion", "Cartilaginous remnants that failed to undergo endochondral ossification", "Acellular hydroxyapatite aggregates devoid of any collagen matrix" ],
    "Quels fragments structuraux comblent les espaces entre les ostéons cylindriques intacts dans l'os cortical adulte ?",
    [ "Des lamelles interstitielles issues de vestiges d'anciens ostéons remodelés", "Des îlots d'os réticulaire restés non organisés depuis le développement embryonnaire", "Des reliquats de cartilage hyalin n'ayant pas subi d'ossification endochondrale", "Des agrégats d'hydroxyapatite acellulaire sans matrice de collagène" ]
  ],
  [
    "How does primary woven bone mechanically compare to secondary lamellar bone?",
    [ "Woven bone has randomly oriented collagen fibers, lower mineralization, and isotropic weakness", "Woven bone possesses highly organized parallel sheets, greater stiffness, and high density within normal biological tissue boundaries", "Woven bone exhibits superior fatigue resistance and much slower deposition rates", "Woven bone is completely devoid of living osteocytes and vascular supply" ],
    "Comment l'os tissé primaire se compare-t-il mécaniquement à l'os lamellaire secondaire ?",
    [ "L'os tissé a des fibres de collagène désordonnées, une faible minéralisation et peu de résistance", "L'os tissé possède des feuillets parallèles très rigides et une densité minérale maximale au sein des limites biologiques du tissu sain", "L'os tissé montre une résistance à la fatigue supérieure et un taux de dépôt très lent", "L'os tissé est entièrement dépourvu d'ostéocytes vivants et de vascularisation" ]
  ],
  [
    "What critical biomechanical property does unbound and bound water confer to bone tissue?",
    [ "Viscous damping, hydraulic resistance to deformation, and toughness against brittle failure", "Immediate crystallization of calcium phosphate into brittle ceramic sheets", "Complete elimination of shear stress during physiological compressive loading", "Acceleration of crack propagation along collagen fiber interfaces" ],
    "Quelle propriété biomécanique essentielle l'eau confère-t-elle au tissu osseux ?",
    [ "Un amortissement visqueux, une résistance hydraulique et une protection contre la fragilité", "Une cristallisation immédiate du phosphate de calcium en plaques céramiques cassantes", "L'élimination totale des contraintes de cisaillement lors des charges physiologiques", "Une accélération de la rupture le long des interfaces des fibres de collagène" ]
  ],
  [
    "What alteration in collagen cross-linking contributes significantly to the increased brittleness of aged bone?",
    [ "Accumulation of non-enzymatic advanced glycation end-products such as pentosidine", "Depletion of enzymatic divalent immature cross-links with zero trivalent formation", "Excessive synthesis of compliant elastin fibrils displacing mineral crystals", "Transformation of triple-helical Type I tropocollagen into monomeric gelatin" ],
    "Quelle altération des liaisons du collagène contribue fortement à la fragilité accrue de l'os âgé ?",
    [ "L'accumulation de produits de glycation avancée non enzymatiques comme la pentosidine", "L'épuisement des liaisons immatures divalentes sans formation de pontages trivalents", "La synthèse excessive de fibrilles d'élastine souples déplaçant les cristaux minéraux", "La dénaturation du tropocollagène de type I en monomères de gélatine soluble" ]
  ],
  [
    "On a bone stress-strain curve, what parameter is quantified by the slope of the linear elastic region?",
    [ "Young's modulus of elasticity, reflecting material stiffness", "Ultimate plastic strain, reflecting ductility before complete failure occurs", "Modulus of resilience, measuring total plastic energy dissipation capacity", "Poisson's ratio, measuring transverse expansion under axial tensile stress" ],
    "Sur la courbe contrainte-déformation de l'os, que mesure la pente de la région élastique linéaire ?",
    [ "Le module d'élasticité de Young, qui reflète la rigidité du matériau", "La déformation plastique ultime, qui traduit la ductilité avant rupture finale", "Le module de résilience, qui mesure l'énergie plastique totale dissipée", "Le coefficient de Poisson, qui évalue l'expansion transversale sous traction axiale" ]
  ],
  [
    "What transition occurs at the yield point on the mechanical stress-strain curve of cortical bone?",
    [ "The boundary where reversible elastic deformation ends and irreversible microdamage begins", "The instant of catastrophic macroscopic bone separation and complete failure within normal biological tissue boundaries", "The point where mineral hydroxyapatite fully dissolves under mechanical pressure", "The threshold where compressive stresses spontaneously invert into tensile forces" ],
    "Quelle transition se produit au point de limite élastique sur la courbe contrainte-déformation de l'os ?",
    [ "La transition entre la déformation élastique réversible et le micro-endommagement plastique irréversible", "L'instant de la séparation macroscopique catastrophique et de la fracture complète de l'os au sein des limites biologiques du tissu sain", "Le point auquel les cristaux d'hydroxyapatite se dissolvent sous l'effet de la contrainte", "Le seuil où les contraintes de compression s'inversent spontanément en forces de traction" ]
  ],
  [
    "What mechanical property of bone is represented by the total integrated area beneath the complete stress-strain curve?",
    [ "Material toughness, measuring total energy absorption capacity prior to fracture as measured under physiological conditions", "Elastic compliance, measuring instantaneous reversible deformation per unit force", "Surface hardness, measuring resistance to localized scratch penetration or indentation", "Ultimate tensile strength, measuring maximum instantaneous stress sustained by osteons" ],
    "Quelle propriété mécanique de l'os correspond à l'aire totale située sous la courbe contrainte-déformation ?",
    [ "La ténacité du matériau, qui mesure l'énergie totale absorbée avant la fracture mesuré en conditions physiologiques normales", "La souplesse élastique, qui mesure la déformation réversible par unité de force appliquée", "La dureté superficielle, qui quantifie la résistance aux rayures ou à l'indentation", "La résistance ultime à la traction, qui évalue la contrainte instantanée maximale" ]
  ],
  [
    "Why is cortical bone characterized mechanically as an anisotropic material?",
    [ "Its mechanical properties and strength vary significantly depending on the direction of loading", "Its stiffness remains perfectly identical regardless of whether force is applied along or across osteons", "It deforms plastically at identical stress levels in both longitudinal tension and shear", "It maintains zero transverse strain when subjected to pure unconstrained axial compression" ],
    "Pourquoi l'os cortical est-il qualifié de matériau anisotrope sur le plan mécanique ?",
    [ "Ses propriétés mécaniques et sa résistance varient grandement selon la direction d'application de la charge", "Sa rigidité reste rigoureusement identique quelle que soit la direction axiale ou transversale de la force selon les différents plans anatomiques de mouvement", "Il subit des déformations plastiques à des seuils identiques en traction longitudinale et en cisaillement", "Il ne présente aucune déformation transversale lorsqu'il subit une compression axiale libre" ]
  ],
  [
    "In which loading mode is mature cortical bone strongest, and in which mode is it weakest?",
    [ "Strongest in longitudinal compression, intermediate in tension, and weakest in shear", "Strongest in transverse shear, intermediate in compression, and weakest in tension", "Strongest in longitudinal tension, intermediate in shear, and weakest in compression", "Equally strong across tension and shear, but remarkably weak under axial compression" ],
    "Dans quel mode de sollicitation l'os cortical adulte est-il le plus résistant, et dans lequel est-il le plus faible ?",
    [ "Le plus résistant en compression longitudinale, intermédiaire en traction et le plus faible en cisaillement", "Le plus résistant en cisaillement transversal, moyen en compression et très faible en traction au cours d'un effort fonctionnel prolongé", "Le plus résistant en traction longitudinale, moyen en cisaillement et très faible en compression", "Également résistant en traction et en cisaillement, mais particulièrement fragile en compression axiale" ]
  ],
  [
    "How does increasing the strain rate affect the mechanical behavior of cortical bone during rapid trauma?",
    [ "Bone exhibits a higher Young's modulus, greater ultimate strength, and absorbs more energy before fracture", "Bone becomes markedly more compliant, yielding at lower stresses and failing with extreme ductility within normal biological tissue boundaries", "Bone undergoes instantaneous thermal softening, reducing its fracture threshold substantially", "Bone loses its mineral crystal alignment, behaving as a purely linear Newtonian fluid" ],
    "De quelle manière une vitesse de déformation élevée modifie-t-elle le comportement mécanique de l'os cortical ?",
    [ "L'os présente un module de Young plus élevé, une plus grande résistance et absorbe plus d'énergie", "L'os devient nettement plus souple, subit un écoulement plastique précoce et casse à faible contrainte", "L'os subit un ramollissement thermique instantané qui réduit considérablement son seuil de rupture", "L'os perd l'orientation de ses cristaux minéraux et se comporte comme un fluide newtonien idéal" ]
  ],
  [
    "What viscoelastic phenomenon occurs when cortical bone is subjected to a sustained, constant physiological load?",
    [ "Progressive, time-dependent increase in strain known as creep deformation as measured under physiological conditions", "Exponential decay of internal strain while total stress increases monotonically over time", "Instantaneous recovery of original dimensions without any residual strain or damage", "Spontaneous recrystallization of hydroxyapatite along lines of sustained tensile stress" ],
    "Quel phénomène viscoélastique observe-t-on lorsque l'os cortical est soumis à une charge constante prolongée ?",
    [ "Une augmentation progressive de la déformation au fil du temps appelée fluage mesuré en conditions physiologiques normales", "Une diminution exponentielle de la déformation interne tandis que la contrainte augmente", "Un retour instantané aux dimensions d'origine sans aucune déformation résiduelle", "Une recristallisation spontanée de l'hydroxyapatite le long des lignes de traction" ]
  ],
  [
    "What viscoelastic response characterizes bone tissue held at a fixed, constant deformation over time?",
    [ "Progressive decline in internal resisting stress known as stress relaxation", "Continuous rise in internal resisting force until spontaneous microfracture occurs", "Complete permanent loss of mineral content within the strained osteons", "Linear increase in Young's modulus accompanied by thermal energy accumulation" ],
    "Quelle réponse viscoélastique caractérise le tissu osseux maintenu à un niveau de déformation constant ?",
    [ "Une diminution progressive de la contrainte interne résistante appelée relaxation de contrainte", "Une hausse continue de la force interne résistante jusqu'à la survenue d'une microfracture selon les différents plans anatomiques de mouvement", "Une perte irréversible et totale de la teneur minérale au sein des ostéons déformés", "Une élévation linéaire du module de Young accompagnée d'une accumulation d'énergie thermique" ]
  ],
  [
    "What does the hysteresis loop between loading and unloading curves demonstrate during cyclic bone strain?",
    [ "Mechanical energy is lost, dissipated primarily as internal heat within the matrix", "All absorbed mechanical energy is returned elastically with one hundred percent efficiency", "The bone matrix undergoes total chemical denaturing of its collagen triple helices", "The unloading curve shifts above the loading curve due to spontaneous energy generation" ],
    "Que démontre la boucle d'hystérésis entre les courbes de charge et de décharge lors d'une déformation cyclique ?",
    [ "Une perte d'énergie mécanique, principalement dissipée sous forme de chaleur interne", "Une restitution élastique intégrale de l'énergie absorbée avec un rendement de cent pour cent", "Une dénaturation chimique complète des triples hélices de collagène de la matrice", "Un déplacement de la courbe de décharge au-dessus de la courbe de charge par gain d'énergie" ]
  ],
  [
    "What does a Poisson's ratio of approximately zero point three to zero point four signify for cortical bone loaded in longitudinal compression?",
    [ "The bone expands laterally by thirty to forty percent of its longitudinal axial strain", "The bone decreases in total volume by sixty to seventy percent under axial force within normal biological tissue boundaries", "The bone generates transverse shear cracks immediately upon contact with any load", "The bone maintains perfectly zero lateral displacement under compressive forces" ],
    "Que signifie un coefficient de Poisson d'environ zéro virgule trois à zéro virgule quatre pour un os cortical comprimé longitudinalement ?",
    [ "L'os s'élargit latéralement d'une fraction égale à trente ou quarante pour cent de sa déformation axiale", "L'os réduit son volume global de soixante à soixante-dix pour cent sous l'effet de la force axiale appliquée", "L'os développe des fissures transversales de cisaillement dès la moindre mise en charge", "L'os ne subit aucun déplacement dimensionnel transversal lors de la compression" ]
  ],
  [
    "What core biomechanical principle is described by Wolff's law of bone transformation?",
    [ "Bone architecture and mass adapt dynamically to the mechanical loads placed upon them", "Bone mineralization proceeds independently of physical activity or muscular forces", "Bone tissue can only remodel during embryonic growth and ceases turnover in adults", "Bone strength is determined exclusively by genetic programming rather than functional strain" ],
    "Quel principe biomécanique fondamental est énoncé par la loi de transformation osseuse de Wolff ?",
    [ "L'architecture et la masse osseuses s'adaptent dynamiquement aux charges mécaniques appliquées", "La minéralisation osseuse se déroule indépendamment de l'activité physique et des forces musculaires", "Le tissu osseux ne se remodèle que durant la croissance embryonnaire et s'arrête à l'âge adulte", "La résistance osseuse découle uniquement du programme génétique sans influence des contraintes" ]
  ],
  [
    "According to Harold Frost's mechanostat theory, what happens when physiological bone strain falls below the lower threshold (disuse window)?",
    [ "Bone resorption exceeds formation, leading to net loss of bone mass as measured under physiological conditions", "Rapid lamellar bone deposition occurs to compensate for the lack of stimulation", "Mineral crystals enlarge significantly to prevent structural collapse of osteons", "Osteocytes enter permanent quiescence while cortical porosity drops to zero" ],
    "Selon la théorie du mécanostat d'Harold Frost, que se produit-il si la déformation descend sous le seuil inférieur ?",
    [ "La résorption osseuse dépasse la formation, provoquant une perte nette de masse osseuse mesuré en conditions physiologiques normales", "Un dépôt accéléré d'os lamellaire se produit pour compenser l'absence de sollicitation", "Les cristaux de minéraux augmentent de volume afin d'empêcher tout effondrement structural", "Les ostéocytes deviennent quiescents tandis que la porosité corticale chute à zéro" ]
  ],
  [
    "Which cell type embedded within the calcified bone matrix functions as the primary mechanosensor for mechanical strain?",
    [ "The osteocyte, sensing interstitial fluid shear stress along its dendritic network", "The multinucleated osteoclast, responding directly to tensile surface strains", "The active osteoblast, generating matrix solely in response to compressive hydrostatic pressure", "The chondrocyte, transmitting joint contact pressures into the cortical diaphysis" ],
    "Quel type cellulaire logé dans la matrice osseuse calcifiée agit comme le principal mécanocapteur des contraintes ?",
    [ "L'ostéocyte, qui détecte le cisaillement du fluide interstitiel le long de ses prolongements", "L'ostéoclaste multinucléé, qui répond directement aux tractions exercées en surface", "L'ostéoblaste actif, qui synthétise la matrice sous la seule pression hydrostatique", "Le chondrocyte, qui transmet les pressions de contact articulaire vers la diaphyse corticale" ]
  ],
  [
    "By what physical mechanism does macroscopic bone deformation trigger cellular signaling within osteocytic lacunae?",
    [ "Pumping of interstitial fluid through narrow canalicular spaces generates shear stress on cell membranes", "Direct piezoelectric vaporization of interstitial water within the Haversian canals within normal biological tissue boundaries", "Static hydrostatic compression crushing osteocytic nuclei without any fluid displacement", "Complete collapse of extracellular matrix channels blocking all molecular transport" ],
    "Par quel mécanisme physique la déformation macroscopique de l'os déclenche-t-elle la signalisation ostéocytaire ?",
    [ "L'écoulement de fluide interstitiel dans les canalicules étroits crée un cisaillement membranaire", "La vaporisation piézoélectrique de l'eau interstitielle au sein des canaux de Havers au sein des limites biologiques du tissu sain", "La compression hydrostatique statique qui écrase le noyau sans déplacement liquidien", "L'affaissement complet des conduits extracellulaires bloquant tout transport moléculaire" ]
  ],
  [
    "What electrokinetic phenomenon arises in bone tissue when electrolyte-rich fluid flows past charged matrix surfaces?",
    [ "Streaming potentials that generate microscopic electric fields across the tissue", "Spontaneous dielectric breakdown that fuses adjacent hydroxyapatite crystals together", "Direct galvanic current that dissolves the organic collagen scaffold under load", "Continuous electromagnetic induction that repels blood cells from Haversian canals" ],
    "Quel phénomène électrocinétique naît dans l'os lorsque le fluide riche en électrolytes longe la matrice chargée ?",
    [ "Des potentiels d'écoulement qui génèrent des champs électriques microscopiques dans le tissu", "Un claquage diélectrique spontané qui fusionne les cristaux d'hydroxyapatite adjacents en conditions physiologiques normales de charge", "Un courant galvanique direct qui hydrolyse la trame organique de fibres de collagène", "Une induction électromagnétique continue qui repousse les cellules sanguines des canaux" ]
  ],
  [
    "How does dynamic mechanical loading affect osteocyte secretion of the glycoprotein sclerostin?",
    [ "Loading downregulates sclerostin secretion, derepressing Wnt/beta-catenin signaling and stimulating bone formation", "Loading dramatically upregulates sclerostin secretion, inhibiting osteoblast differentiation and mineral deposition", "Loading triggers sclerostin cleavage into toxic peptides that activate osteoclastic bone resorption", "Loading has zero effect on sclerostin, which is modulated exclusively by parathyroid hormone levels" ],
    "Comment la mise en charge mécanique dynamique modifie-t-elle la sécrétion de sclérostine par les ostéocytes ?",
    [ "La charge diminue la sécrétion de sclérostine, libérant la voie Wnt/bêta-caténine et stimulant l'ostéoformation", "La charge augmente fortement la sécrétion de sclérostine, bloquant l'activité des ostéoblastes selon les différents plans anatomiques de mouvement", "La charge scinde la sclérostine en peptides qui stimulent la résorption osseuse par les ostéoclastes", "La charge ne modifie pas la sclérostine, qui dépend uniquement de l'hormone parathyroïdienne" ]
  ],
  [
    "Why does dynamic mechanical loading stimulate significantly more bone adaptation than static mechanical loading?",
    [ "Dynamic loading creates oscillatory interstitial fluid flow and cyclic fluid shear stress across osteocyte membranes", "Static loading generates higher cumulative strain energy that paralyzes osteoblast metabolic activity", "Dynamic loading heats the bone tissue to temperatures that melt mineral cross-links", "Static loading eliminates all bone collagen fibers through constant tensile creep" ],
    "Pourquoi la mise en charge dynamique stimule-t-elle bien plus l'adaptation osseuse que la charge statique ?",
    [ "La charge dynamique induit un flux liquidien oscillatoire et un cisaillement cyclique sur les ostéocytes", "La charge statique accumule une énergie de déformation qui paralyse le métabolisme ostéoblastique", "La charge dynamique élève la température interne jusqu'à fondre les pontages minéraux", "La charge statique détruit progressivement les fibres de collagène par un fluage excessif" ]
  ],
  [
    "What biological and structural sequence is initiated when repetitive mechanical strain produces microcracks in cortical bone?",
    [ "Osteocyte apoptosis adjacent to microdamage signals osteoclast recruitment for targeted bone resorption and replacement", "Immediate non-enzymatic cross-linking that seals microcracks without cell participation within normal biological tissue boundaries", "Hypertrophy of Sharpey fibers converting cortical bone into dense ligamentous tissue", "Spontaneous mineral dissolution along the entire length of the affected bone shaft" ],
    "Quelle séquence structurale et cellulaire est déclenchée par des microfissures de fatigue dans l'os cortical ?",
    [ "L'apoptose des ostéocytes voisins attire les ostéoclastes pour résorber et renouveler la zone endommagée", "Une réticulation non enzymatique immédiate qui colmate les fissures sans intervention cellulaire au sein des limites biologiques du tissu sain", "Une hypertrophie des fibres de Sharpey transformant le tissu cortical en structure ligamentaire", "Une dissolution minérale spontanée sur toute la longueur de la diaphyse concernée" ]
  ],
  [
    "What fracture pattern typically results when a long bone fails under pure uniaxial tensile loading?",
    [ "A clean transverse fracture line oriented perpendicular to the long axis of the bone", "A spiral fracture line with sharp helical edges running along the shaft under standard physiological loading conditions", "An oblique fracture line oriented at approximately forty-five degrees to the shaft", "A severely comminuted fracture with extensive cortical pulverization" ],
    "Quel profil de fracture observe-t-on typiquement lorsqu'un os long cède sous une traction uniaxiale pure ?",
    [ "Une fracture transversale nette orientée perpendiculairement au grand axe de l'os", "Une fracture spiroïde aux bords hélicoïdaux effilés le long de la diaphyse", "Une fracture oblique inclinée à environ quarante-cinq degrés par rapport à l'axe", "Une fracture comminutive complexe avec pulvérisation de multiples fragments corticaux" ]
  ],
  [
    "Which characteristic fracture geometry is produced when a long bone is subjected to excessive torsional loading?",
    [ "A spiral fracture running along a path oriented at forty-five degrees to the long axis", "A flat transverse fracture running straight across the narrowest diameter of the bone across multiple musculoskeletal planes of motion", "A central depression fracture with intact surrounding cortical margins", "An isolated avulsion of the periosteum leaving the underlying mineral matrix intact" ],
    "Quelle géométrie de fracture caractéristique résulte d'une torsion excessive appliquée à un os long ?",
    [ "Une fracture spiroïde dont le trait forme un angle de quarante-cinq degrés avec le grand axe", "Une fracture transversale plane traversant directement le plus petit diamètre de l'os", "Une fracture par enfoncement central préservant les rebords corticaux périphériques", "Un arrachement isolé du périoste laissant la trame minérale sous-jacente parfaitement intacte" ]
  ],
  [
    "What fracture morphology typically develops when cortical bone fails under pure compressive overload?",
    [ "An oblique fracture line driven along the planes of maximal shear stress as measured under physiological conditions", "A clean transverse fracture perpendicular to the principal loading vector", "A wide spiral fracture with multiple helical torsional fragments", "A localized greenstick fracture with plastic bending of the opposite cortex" ],
    "Quelle morphologie de fracture apparaît classiquement sous une surcharge en compression axiale pure ?",
    [ "Une fracture oblique se développant selon les plans de contrainte de cisaillement maximal mesuré en conditions physiologiques normales", "Une fracture transversale nette orientée perpendiculairement au vecteur de charge principal", "Une vaste fracture spiroïde comportant plusieurs fragments hélicoïdaux de torsion", "Une fracture en bois vert localisée avec incurvation plastique de la corticale opposée" ]
  ],
  [
    "When a long bone fails under three-point bending, what causes the formation of a characteristic butterfly fragment?",
    [ "Failure initiates on the tensile side, followed by compressive shear failure forming two diagonal fracture planes", "Pure tension acts symmetrically across both surfaces, pulling out an isolated triangular core within normal biological tissue boundaries", "Hydrostatic pressure inside the medullary canal blows out a wedge-shaped fragment of bone", "Excessive torsional shearing twists the center of the shaft into an isolated wedge" ],
    "Lors d'une fracture par flexion en trois points, quel mécanisme engendre le fragment en aile de papillon ?",
    [ "La rupture débute côté traction puis le côté en compression cède par cisaillement oblique", "Une tension pure et symétrique s'exerce sur les deux faces, expulsant un fragment triangulaire", "La pression hydrostatique du canal médullaire expulse violemment un coin osseux vers l'extérieur", "Un cisaillement de torsion excessif détache un fragment cunéiforme au centre de la diaphyse" ]
  ],
  [
    "Why are pediatric long bones prone to greenstick fractures rather than brittle comminuted failures?",
    [ "Lower mineral content and higher compliant collagen proportion allow substantial plastic deformation on the compression side", "Mature osteons are so densely packed that crack propagation is completely halted at cement lines under standard physiological loading conditions", "The presence of the medullary cavity prevents the development of tensile stresses during bending", "Pediatric bones contain pure liquid ground substance that lubricates moving microcracks" ],
    "Pourquoi les os longs des enfants subissent-ils des fractures en bois vert plutôt que des ruptures franches ?",
    [ "Une moindre minéralisation et plus de collagène autorisent une forte déformation plastique en compression", "Les ostéons matures sont si denses que toute fissure est immédiatement stoppée aux lignes cémentantes en conditions physiologiques normales de charge", "La présence de la cavité médullaire empêche l'apparition de toute contrainte de traction en flexion", "L'os pédiatrique contient une substance fondamentale purement liquide lubrifiant les microfissures" ]
  ],
  [
    "What mechanical loading condition is responsible for high-energy comminuted fractures with multiple fragments?",
    [ "High-velocity impact delivering extreme energy that exceeds the material capacity to dissipate it via a single crack", "Slow, sustained static loading over several days that promotes progressive creep deformation across multiple musculoskeletal planes of motion", "Low-amplitude cyclic vibration operating well below the material endurance limit", "Pure hydrostatic fluid pressurization acting uniformly across the entire periosteal surface" ],
    "Quelle condition de sollicitation mécanique est responsable des fractures comminutives à multiples fragments ?",
    [ "Un impact à haute vitesse libérant une énergie extrême qui dépasse la dissipation par une seule fissure", "Une charge statique lente appliquée sur plusieurs jours favorisant un fluage continu sans choc selon les différents plans anatomiques de mouvement", "Une vibration cyclique de faible amplitude située bien en dessous de la limite d'endurance", "Une mise en pression hydrostatique pure s'exerçant uniformément sur toute la surface périostique" ]
  ],
  [
    "How do bone fatigue or stress fractures develop in athletes or military recruits without acute trauma?",
    [ "Repetitive cyclic subcritical loading where microdamage accumulation outpaces biological osteoclastic-osteoblastic remodeling", "A single catastrophic impact exceeding the ultimate compressive strength of the cortical bone during sustained functional physical exertion", "Spontaneous biochemical dissolution of mineral crystals induced by acute muscle lactic acidosis", "Sudden genetic failure of osteocytes to express Type I collagen during physical exercise" ],
    "Comment les fractures de fatigue se développent-elles chez les sportifs sans traumatisme aigu initial ?",
    [ "La répétition de charges sous-critiques crée un micro-endommagement plus rapide que le remodelage réparateur", "Un impact traumatique unique et massif dépassant la résistance ultime en compression de l'os au cours d'un effort fonctionnel prolongé", "Une dissolution chimique brutale des cristaux minéraux provoquée par une acidose lactique musculaire", "Une défaillance génétique soudaine des ostéocytes qui cessent d'exprimer le collagène de type I" ]
  ],
  [
    "What biomechanical mechanism produces an avulsion fracture at an apophysis or joint insertion?",
    [ "High tensile forces transmitted through a tendon or ligament tear away its bony attachment site", "Excessive compressive impact crushing the underlying subchondral trabecular bone", "High hydrostatic joint fluid pressure blowing off the insertion footprint", "Rapid torsional rotation separating the periosteum from the unmineralized osteoid seam" ],
    "Quel mécanisme biomécanique produit une fracture par arrachement ou avulsion au niveau d'une apophyse ?",
    [ "Une forte traction transmise par un tendon ou un ligament arrache son site d'insertion osseuse", "Un choc direct en compression écrasant l'os trabéculaire sous-chondral sous-jacent", "Une pression hydrostatique intra-articulaire excessive décollant l'enthèse de son ancrage", "Une rotation en torsion rapide séparant le périoste de la couche d'ostéoïde non calcifiée" ]
  ],
  [
    "What are the three primary structural components of the extracellular matrix of articular cartilage?",
    [ "Water with mobile electrolytes, Type II collagen fibrillar network, and aggrecan proteoglycan aggregates", "Hydroxyapatite crystals, Type I collagen bundles, and insoluble elastin sheets under standard physiological loading conditions", "Dense osteon cylinders, cellular canaliculi, and lamellar calcium phosphate layers", "Keratin filaments, reticulin meshworks, and free hyaluronic acid polymers" ],
    "Quels sont les trois composants structuraux majeurs de la matrice extracellulaire du cartilage articulaire ?",
    [ "L'eau avec électrolytes mobiles, le réseau de collagène de type II et les protéoglycanes d'aggrécane", "Les cristaux d'hydroxyapatite, les faisceaux de collagène de type I et les feuillets d'élastine en conditions physiologiques normales de charge", "Les cylindres d'ostéons denses, les canalicules cellulaires et les dépôts de phosphate de calcium", "Les filaments de kératine, les réseaux de réticuline et les polymères d'acide hyaluronique libre" ]
  ],
  [
    "Why does articular cartilage possess a high intrinsic swelling pressure even in the unloaded resting state?",
    [ "Negatively charged sulfate and carboxyl groups on glycosaminoglycans create a high Donnan osmotic pressure", "Hydroxyapatite crystals continuously pump calcium ions into the extracellular fluid space across multiple musculoskeletal planes of motion", "Endothelial cells line the chondrocyte lacunae and actively secrete pressurized synovial fluid", "Tensile elastic recoiling of Type I collagen actively compresses the interstitial fluid" ],
    "Pourquoi le cartilage articulaire possède-t-il une forte pression de gonflement au repos sans charge ?",
    [ "Les groupements sulfate et carboxyle négatifs des glycosaminoglycanes créent une forte pression osmotique de Donnan", "Les cristaux d'hydroxyapatite pompent en permanence des ions calcium dans le milieu extracellulaire selon les différents plans anatomiques de mouvement", "Les cellules endothéliales des lacunes sécrètent activement du liquide synovial sous pression", "Le recul élastique des fibres de collagène de type I comprime énergiquement le liquide interstitiel" ]
  ],
  [
    "What mechanical element restrains the swelling pressure generated by aggrecan proteoglycans in healthy cartilage?",
    [ "Tensile prestress sustained by the cross-linked Type II collagen fibrillar meshwork", "Rigid compressive struts composed of carbonated hydroxyapatite mineral plates during sustained functional physical exertion", "High active contractile forces generated by chondrocyte actin-myosin filaments", "Dense lipid bilayer membranes coating the superficial articular boundary layer" ],
    "Quel élément mécanique s'oppose à la pression de gonflement générée par les protéoglycanes dans le cartilage ?",
    [ "La mise en précontrainte de traction du réseau tridimensionnel de collagène de type II", "Des entretoises rigides en compression composées de plaquettes d'hydroxyapatite", "Des forces contractiles actives développées par les filaments d'actomyosine des chondrocytes", "Une membrane lipidique dense tapissant la couche tangentielle superficielle du cartilage" ]
  ],
  [
    "In the biphasic theory formulated by Van C. Mow, how is articular cartilage mechanically modeled?",
    [ "As a mixture of an incompressible porous-permeable solid matrix and an interstitial fluid phase", "As a single-phase isotropic elastic solid governed strictly by linear Hookean elasticity within normal biological tissue boundaries", "As an inviscid Newtonian fluid completely enclosed within an impermeable elastic membrane", "As a rigid viscoelastic ceramic containing randomly dispersed gas microcavities" ],
    "Dans la théorie biphasique formulée par Van C. Mow, comment le cartilage articulaire est-il modélisé ?",
    [ "Comme un mélange d'une matrice solide poreuse-perméable et d'une phase fluide interstitielle", "Comme un solide élastique isotrope monophasique régi strictement par la loi de Hooke au sein des limites biologiques du tissu sain", "Comme un fluide newtonien non visqueux enfermé dans une membrane élastique imperméable", "Comme une céramique viscoélastique rigide renfermant des microcavités gazeuses dispersées" ]
  ],
  [
    "What proportion of the joint contact load is initially sustained by interstitial fluid pressurization during rapid loading?",
    [ "Over ninety percent of the total applied load, shielding the solid matrix from excessive strain", "Exactly fifty percent, with the solid matrix and fluid sharing load equally at all rates under standard physiological loading conditions", "Less than five percent, because fluid immediately drains out into the synovial cavity", "Zero percent, as fluids cannot sustain compressive normal stresses under any conditions" ],
    "Quelle proportion de la charge de contact articulaire est initialement supportée par la pressurisation du fluide ?",
    [ "Plus de quatre-vingt-dix pour cent de la charge, protégeant ainsi la matrice solide des contraintes", "Exactement cinquante pour cent, le fluide et la matrice solide partageant la charge à parts égales en conditions physiologiques normales de charge", "Moins de cinq pour cent, car le fluide s'échappe immédiatement dans la cavité synoviale", "Zéro pour cent, car les fluides ne peuvent supporter aucune contrainte normale de compression" ]
  ],
  [
    "How are collagen fibrils oriented in the superficial tangential zone of articular cartilage compared to the deep zone?",
    [ "Parallel to the joint surface in the superficial zone, and perpendicular to the subchondral bone in the deep zone", "Perpendicular to the surface in the superficial zone, and randomly disordered in the deep zone", "Oriented in concentric cylindrical rings in the superficial zone, and absent in the deep zone", "Uniformly oblique at forty-five degrees throughout all continuous histological depths" ],
    "Comment les fibrilles de collagène sont-elles orientées dans la zone superficielle par rapport à la zone profonde du cartilage ?",
    [ "Parallèles à la surface articulaire en zone superficielle et perpendiculaires à l'os en zone profonde", "Perpendiculaires à la surface articulaire en superficie et totalement désorganisées en profondeur", "En anneaux cylindriques concentriques en surface et complètement absentes dans la zone profonde", "Obliques à quarante-cinq degrés de manière uniforme à travers toutes les strates tissulaires" ]
  ],
  [
    "Why does the hydraulic permeability of articular cartilage decrease as compressive strain increases?",
    [ "Matrix consolidation compacts solid pores, dramatically increasing viscous drag against fluid exudation", "The interstitial water freezes into a rigid crystalline solid under physiological contact pressures during sustained functional physical exertion", "Chondrocytes actively plug the matrix pores by swelling up to ten times their initial volume", "Collagen fibrils dissolve into gelatin, forming an impermeable viscous barrier to water flow" ],
    "Pourquoi la perméabilité hydraulique du cartilage diminue-t-elle quand la déformation en compression augmente ?",
    [ "Le compactage de la matrice resserre les pores, freinant considérablement l'écoulement du fluide", "L'eau interstitielle gèle sous forme solide en raison des fortes pressions de contact physiologique", "Les chondrocytes bouchent les pores matriciels en augmentant brutalement de volume cellulaire", "Les fibrilles de collagène se transforment en gel imperméable bloquant tout passage de l'eau" ]
  ],
  [
    "How do chondrocytes in avascular adult articular cartilage receive their essential nutrients and remove metabolic waste?",
    [ "Through cyclic mechanical loading that pumps fluid, metabolites, and solutes into and out of the tissue", "Via direct capillary loops that penetrate into the superficial zone from the synovial membrane within normal biological tissue boundaries", "Through active phagocytosis of detached fragments of the subchondral cortical bone plate", "By transcellular transport through an extensive network of open osteon-like blood vessels" ],
    "Comment les chondrocytes du cartilage adulte avasculaire reçoivent-ils leurs nutriments essentiels ?",
    [ "Par les cycles de charge et décharge mécanique qui font circuler le fluide et les solutés", "Par des anses capillaires directes pénétrant la zone superficielle depuis la membrane synoviale", "Par la phagocytose active de fragments détachés de la plaque osseuse sous-chondrale", "Par un réseau étendu de vaisseaux sanguins ouverts semblables à des canaux d'ostéons" ]
  ],
  [
    "What is the typical coefficient of friction in healthy natural human synovial joints under physiological conditions?",
    [ "Extremely low, ranging between zero point zero zero one and zero point zero two", "Moderate, ranging between zero point two zero and zero point four zero under standard physiological loading conditions", "High, ranging between zero point six zero and zero point eight five", "Very high, exceeding one point two zero under heavy weight-bearing" ],
    "Quel est l'ordre de grandeur du coefficient de frottement d'une articulation synoviale humaine saine ?",
    [ "Extrêmement bas, se situant généralement entre zéro virgule zéro zéro un et zéro virgule zéro deux", "Modéré, oscillant habituellement entre zéro virgule deux zéro et zéro virgule quatre zéro en conditions physiologiques normales de charge", "Élevé, compris le plus souvent entre zéro virgule six zéro et zéro virgule huit cinq", "Très élevé, dépassant un virgule deux zéro lors des appuis unipodaux lourds" ]
  ],
  [
    "Which two biological macromolecules adsorbed to the cartilage surface are primarily responsible for boundary lubrication?",
    [ "Lubricin (PRG4) and hyaluronic acid", "Type I collagen and alkaline phosphatase", "Troponin C and tropomyosin polymers", "Myoglobin and serum albumin complexes" ],
    "Quelles macromolécules biologiques fixées à la surface du cartilage assurent la lubrification limite ?",
    [ "La lubricine (PRG4) et l'acide hyaluronique", "Le collagène de type I et la phosphatase alcaline", "La troponine C et les polymères de tropomyosine", "La myoglobine et les complexes de sérumalbumine" ]
  ],
  [
    "What defines the elastohydrodynamic lubrication regime in articulating synovial joints?",
    [ "Hydrodynamic fluid pressure deforms the compliant cartilage surfaces, maintaining a continuous separating fluid film", "Opposing cartilage surfaces make dry asperitic contact, shedding surface chondrocytes as dry rollers", "Synovial fluid undergoes shear-induced solid crystallization, forming microscopic ball bearings", "Joint contact forces squeeze all liquid out, relying entirely on electrostatic repulsion between dry bones" ],
    "Qu'est-ce qui caractérise le régime de lubrification élastohydrodynamique dans les articulations synoviales ?",
    [ "La pression du fluide déforme les surfaces cartilagineuses souples, maintenant un film liquide séparateur", "Les surfaces cartilagineuses sont en contact sec, détachant des cellules mortes qui roulent", "Le liquide synovial cristallise sous cisaillement pour former des microbilles solides entre les surfaces", "Les forces expulsent tout le liquide, ne laissant qu'une répulsion électrostatique à sec entre les os" ]
  ],
  [
    "How does squeeze-film lubrication protect cartilage surfaces during high instantaneous loads such as jumping landings?",
    [ "Viscous fluid resistance delays the rapid extrusion of synovial liquid from between the approaching surfaces", "Chondrocytes instantly produce mineral coatings that prevent mechanical surface contact within normal biological tissue boundaries", "The joint capsule contracts violently, widening the joint space before load application", "Cartilage surfaces melt reversibly into a frictionless gas cushion under impact" ],
    "Comment la lubrification par film comprimé protège-t-elle les surfaces lors d'impacts brusques à l'atterrissage ?",
    [ "La résistance visqueuse du liquide freine son expulsion hors de l'espace articulaire qui se resserre", "Les chondrocytes synthétisent instantanément une couche minérale empêchant tout contact physique au sein des limites biologiques du tissu sain", "La capsule articulaire se contracte vivement, élargissant l'interligne avant l'application du choc", "Les surfaces de cartilage se subliment de façon réversible en un coussin gazeux sans friction" ]
  ],
  [
    "What is the concept of weeping lubrication proposed by C.W. McCutchen for articular joints?",
    [ "Compressive loading squeezes pressurized interstitial fluid out of the porous cartilage matrix directly into the joint space", "Synovial fluid is continuously reabsorbed into subchondral capillaries to dehydrate the joint surfaces under standard physiological loading conditions", "Tears produced by mechanical abrasion lubricate the interface with fragmented collagen debris", "Chondrocytes weep lipid droplets through exocytosis under tensile ligament stretching" ],
    "Quel est le principe de la lubrification suintante proposé par C.W. McCutchen pour les articulations ?",
    [ "La compression expulse le fluide interstitiel sous pression de la matrice poreuse vers l'interligne articulaire", "Le liquide synovial est réabsorbé en continu par les capillaires sous-chondraux pour assécher la cavité en conditions physiologiques normales de charge", "Les déchirures créées par l'abrasion mécanique lubrifient le contact grâce aux débris de collagène", "Les chondrocytes sécrètent des gouttelettes de lipides par exocytose lors de la mise en tension" ]
  ],
  [
    "How does the viscosity of healthy synovial fluid behave as the shear rate increases during rapid joint articulation?",
    [ "Viscosity drops substantially due to the shear-thinning pseudoplastic alignment of hyaluronic acid chains", "Viscosity rises exponentially, solidifying into a rigid protective gel that locks the joint across multiple musculoskeletal planes of motion", "Viscosity remains strictly constant regardless of shear rate, conforming to ideal Newtonian behavior", "Viscosity fluctuates erratically due to turbulent cavitation bubbles forming in the capsule" ],
    "Comment varie la viscosité du liquide synovial sain lorsque la vitesse de cisaillement augmente ?",
    [ "La viscosité chute nettement par rhéofluidification grâce à l'alignement des chaînes d'acide hyaluronique", "La viscosité augmente exponentiellement, figeant le fluide en un gel rigide protecteur selon les différents plans anatomiques de mouvement", "La viscosité reste parfaitement constante quelle que soit la vitesse, selon la loi de Newton", "La viscosité fluctue de manière anarchique en raison de poches de cavitation gazeuses" ]
  ],
  [
    "In joint biomechanics, what does the term degrees of freedom specifically signify?",
    [ "The number of independent coordinates required to completely specify joint motion", "The maximum angular range of motion achieved before painful ligament impingement occurs", "The total number of muscles that cross and actively actuate a single musculoskeletal articulation", "The volume of synovial fluid contained within the joint capsule during dynamic high-speed movement" ],
    "En biomécanique articulaire, que désigne précisément l'expression degrés de liberté ?",
    [ "Le nombre de coordonnées indépendantes nécessaires pour décrire complètement le mouvement", "L'amplitude angulaire maximale permise avant que n'apparaisse un conflit ligamentaire douloureux", "Le nombre total de muscles qui traversent et mobilisent une articulation squelettique donnée", "Le volume de liquide synovial présent dans la cavité articulaire lors d'un mouvement actif" ]
  ],
  [
    "How many rotational degrees of freedom does a ball-and-socket synovial joint possess?",
    [ "Three rotational degrees of freedom as measured under physiological conditions", "One rotational degree of freedom restricted entirely to sagittal plane motion", "Two rotational degrees of freedom with complete locking against any axial rotation", "Six rotational degrees of freedom encompassing independent coupled orbital motions" ],
    "Combien de degrés de liberté en rotation une énarthrose possède-t-elle ?",
    [ "Trois degrés de liberté en rotation mesuré en conditions physiologiques normales", "Un seul degré de liberté en rotation strictement limité au plan anatomique sagittal", "Deux degrés de liberté en rotation avec un verrouillage complet de toute rotation axiale", "Six degrés de liberté en rotation comprenant des mouvements orbitaux couplés indépendants" ]
  ],
  [
    "Which anatomical joint is a classic single-degree-of-freedom hinge joint operating primarily in the sagittal plane?",
    [ "The humeroulnar joint of the elbow", "The radiocarpal joint of the distal wrist", "The first carpometacarpal joint of the human thumb", "The acromioclavicular joint of the shoulder girdle" ],
    "Quelle articulation anatomique constitue une ginglyme typique à un seul degré de liberté opérant dans le plan sagittal ?",
    [ "L'articulation huméro-ulnaire du coude", "L'articulation radio-carpienne du poignet distal", "L'articulation trapézo-métacarpienne du pouce humain", "L'articulation acromio-claviculaire de la ceinture scapulaire" ]
  ],
  [
    "Which joint represents a uniaxial pivot joint designed specifically for rotational motion about a longitudinal axis?",
    [ "The median atlantoaxial joint between atlas and dens", "The glenohumeral joint between scapula and humeral head", "The femorotibial joint between condyles and tibial plateau", "The talocrural joint between bimalleolar fork and talus" ],
    "Quelle articulation représente une trochoïde uniaxiale conçue pour la rotation autour d'un axe longitudinal ?",
    [ "L'articulation atlanto-axoïdienne médiane entre atlas et dent", "L'articulation gléno-humérale entre scapula et tête humérale", "L'articulation fémoro-tibiale entre condyles et plateau tibial", "L'articulation talo-crurale entre pince bimalléolaire et talus" ]
  ],
  [
    "How many degrees of freedom does a condyloid or ellipsoid joint possess?",
    [ "Two degrees of freedom, permitting flexion-extension and abduction-adduction", "Three degrees of freedom, permitting unrestricted free rotation about all orthogonal Cartesian axes", "One degree of freedom, restricting movement exclusively to pure translation along one plane", "Zero degrees of freedom, providing completely rigid ankylosis across adjacent carpals" ],
    "Combien de degrés de liberté une articulation condylienne possède-t-elle ?",
    [ "Deux degrés de liberté, autorisant flexion-extension et abduction-adduction", "Trois degrés de liberté, autorisant une libre rotation spatiale autour des trois axes cartésiens", "Un seul degré de liberté, limitant le déplacement à une translation linéaire dans un plan", "Zéro degré de liberté, réalisant une fusion osseuse rigide entre les os du carpe voisins" ]
  ],
  [
    "What geometric feature characterizes a saddle joint such as the first carpometacarpal joint of the human thumb?",
    [ "Opposing reciprocal surfaces that are concavoconvex, providing two primary rotational degrees of freedom", "Two flat planar facets that permit only multiaxial translational gliding motions within normal biological tissue boundaries", "A spherical head seating into an infinitely deep hemispherical acetabular cup", "A cylindrical peg rotating freely within an osteoligamentous ring structure" ],
    "Quelle caractéristique géométrique distingue une articulation en selle comme la trapézo-métacarpienne du pouce ?",
    [ "Des surfaces concavo-convexes emboîtées offrant deux degrés de liberté principaux en rotation", "Deux facettes planes autorisant uniquement des glissements multidirectionnels sans courbure au sein des limites biologiques du tissu sain", "Une tête sphérique venant s'emboîter dans une cavité osseuse hémisphérique profonde", "Un pivot cylindrique tournant librement dans un anneau ostéo-ligamentaire fermé" ]
  ],
  [
    "How is the instantaneous center of rotation defined during planar movement of a human joint?",
    [ "The unique point in space about which one body rotates relative to another at a specific instant in time", "The anatomical geometric centroid of the distal bone determined from static radiographic scans", "The fixed anatomical insertion site of the primary activating agonist muscle tendon", "The static mid-point of the joint capsule where intra-articular pressure is permanently zero" ],
    "Comment définit-on le centre instantané de rotation lors d'un mouvement articulaire plan ?",
    [ "Le point unique de l'espace autour duquel pivote un segment par rapport à un autre à un instant donné", "Le centre géométrique anatomique immuable du segment osseux calculé sur une radiographie statique", "Le point fixe d'ancrage anatomique du tendon du principal muscle agoniste mobilisateur", "Le point central fixe de la capsule articulaire où la pression de contact reste toujours nulle" ]
  ],
  [
    "What kinematics describe the obligatory screw-home mechanism during the terminal degrees of knee extension?",
    [ "External rotation of the tibia relative to the femur that locks the joint in full extension", "Pure anterior translation of the patella without any accompanying femoral rotation", "Internal rotation of the tibia relative to the femur that unlocks the joint into hyperextension", "Complete lateral dislocation of the medial meniscus away from the tibial plateau" ],
    "Quels mouvements décrivent le mécanisme de vissage terminal lors des derniers degrés d'extension du genou ?",
    [ "Une rotation externe automatique du tibia par rapport au fémur qui verrouille l'articulation en extension", "Une translation antérieure isolée de la patella sans aucune rotation fémorale associée selon les différents plans anatomiques de mouvement", "Une rotation interne du tibia par rapport au fémur qui déverrouille le genou en hyperextension", "Un déplacement latéral complet du ménisque médial hors de la surface du plateau tibial" ]
  ],
  [
    "Which structural collagen type forms the overwhelming majority of tendon dry mass?",
    [ "Densely packed parallel Type I collagen fibers", "Randomly branched Type II collagen meshworks throughout the core", "Thin pericellular Type IV basement membrane lattices surrounding tenocytes", "Disordered short Type X hypertrophic collagen fibrils near the sheath" ],
    "Quel type de collagène structural constitue l'immense majorité de la masse sèche d'un tendon ?",
    [ "Des fibres denses et parallèles de collagène de type I", "Des maillages ramifiés et lâches de collagène de type II dans le corps", "Des réseaux péricellulaires fins de collagène de type IV autour des ténocytes", "Des fibrilles courtes et désordonnées de collagène de type X près de la gaine" ]
  ],
  [
    "How does the architectural organization of collagen fibers in tendons differ from that in ligaments?",
    [ "Tendon fibers are arranged in nearly parallel bundles, whereas ligament fibers are slightly less parallel to resist multiaxial forces", "Tendon fibers form loose isotropic meshworks, whereas ligament fibers are strictly monolithic crystalline rods within normal biological tissue boundaries", "Tendons contain no elastin whatsoever, whereas ligaments are composed entirely of pure elastin protein", "Tendon fibers run in transverse spirals around bones, whereas ligament fibers run strictly perpendicular to joints" ],
    "En quoi l'organisation des fibres de collagène des tendons diffère-t-elle de celle des ligaments ?",
    [ "Les fibres tendineuses sont quasi parallèles, alors que celles des ligaments sont moins régulières face aux forces multiaxiales", "Les fibres tendineuses forment un feutrage isotrope lâche, alors que celles des ligaments sont des tiges cristallines au sein des limites biologiques du tissu sain", "Les tendons ne contiennent absolument aucune élastine, tandis que les ligaments sont formés d'élastine pure", "Les fibres des tendons s'enroulent en spirale autour de l'os, tandis que celles des ligaments sont perpendiculaires" ]
  ],
  [
    "What structural mechanism accounts for the low-stiffness toe region at the beginning of a tendon stress-strain curve?",
    [ "The straightening and uncrimping of wavy resting collagen fibrils under initial tensile loading", "Sudden rupture of covalent intermolecular cross-links connecting adjacent collagen molecules under standard physiological loading conditions", "Microscopic slipping and permanent tearing of tenocytes away from the extracellular matrix", "Spontaneous thermal denaturation of collagen triple helices during early deformation" ],
    "Quel mécanisme structural explique la zone dite d'orteil à faible pente au début de la traction d'un tendon ?",
    [ "Le déplissement et l'alignement des ondulations naturelles des fibrilles de collagène au repos", "La rupture brutale des liaisons covalentes intermoléculaires reliant les molécules de collagène", "Le glissement microscopique et le détachement irréversible des ténocytes de la matrice", "La dénaturation thermique spontanée des triples hélices de tropocollagène lors de l'effort" ]
  ],
  [
    "In which region of the tendon stress-strain curve do collagen fibrils stretch elastically without permanent damage?",
    [ "The linear region, characterized by uniform collagen fibril stretching and a constant tangent modulus", "The yield zone, where irreversible plastic microfailures begin accumulating throughout the tissue", "The failure zone, where gross macroscopic tearing occurs across all primary fascicles", "The toe region, where wavy fibers remain completely loose and unaligned with the load" ],
    "Dans quelle région de la courbe contrainte-déformation du tendon les fibrilles s'étirent-elles de manière réversible ?",
    [ "La région linéaire, caractérisée par un étirement élastique régulier et un module tangent constant mesuré en conditions physiologiques normales", "La zone d'écoulement, où des micro-ruptures plastiques irréversibles s'accumulent dans le tissu", "La zone de défaillance, où s'opère un déchirement macroscopique franc de l'ensemble des faisceaux", "La zone d'orteil, où les ondulations des fibres restent lâches et non encore alignées avec la charge" ]
  ],
  [
    "How does viscoelastic creep manifest clinically when a ligament is subjected to a constant tensile load over time?",
    [ "The ligament continues to slowly elongate over time despite the force remaining unchanged", "The internal tensile stress in the ligament doubles every minute under static force during sustained functional physical exertion", "The cross-sectional diameter of the ligament expands symmetrically by fifty percent", "The ligament instantly hardens into calcified bone tissue to arrest further stretching" ],
    "Comment le fluage viscoélastique se manifeste-t-il lorsqu'un ligament subit une charge de traction constante ?",
    [ "Le ligament continue de s'allonger lentement au fil du temps alors que la force reste inchangée", "La contrainte interne de traction du ligament double chaque minute sous l'effet de la charge", "Le diamètre de la section transversale du ligament augmente symétriquement de cinquante pour cent", "Le ligament se minéralise instantanément en tissu osseux rigide pour stopper l'étirement" ]
  ],
  [
    "What happens to the internal force in a tendon stretched to a fixed, constant length and held there for several minutes?",
    [ "The resisting force progressively decreases over time due to stress relaxation", "The resisting force rises exponentially until the tendon spontaneously ruptures", "The resisting force oscillates at a high frequency without ever changing its mean value", "The resisting force remains perfectly constant, showing zero time-dependent alteration" ],
    "Qu'advient-il de la force interne au sein d'un tendon étiré à une longueur fixe et maintenu immobile plusieurs minutes ?",
    [ "La force de résistance diminue progressivement au cours du temps par relaxation de contrainte", "La force résistante augmente de façon exponentielle jusqu'à la rupture spontanée du tendon au sein des limites biologiques du tissu sain", "La force de résistance oscille à très haute fréquence sans jamais modifier sa valeur moyenne", "La force résistante reste rigoureusement constante, sans aucune modification temporelle" ]
  ],
  [
    "How efficient is the Achilles tendon at storing and releasing elastic strain energy during running?",
    [ "Very efficient, returning approximately ninety to ninety-five percent of stored energy with only five to ten percent lost as heat", "Highly inefficient, dissipating over eighty percent of stored mechanical energy as thermal waste under standard physiological loading conditions", "Perfectly conservative, returning exactly one hundred percent of stored strain energy with zero thermal dissipation", "Inverted in action, generating twice as much mechanical energy on recoil as was invested during stretching" ],
    "Quelle est l'efficacité du tendon d'Achille pour emmagasiner et restituer l'énergie élastique lors de la course ?",
    [ "Très efficace, restituant environ 90 à 95 % de l'énergie avec seulement 5 à 10 % dissipés en chaleur", "Très inefficace, dissipant plus de quatre-vingts pour cent de l'énergie mécanique emmagasinée en conditions physiologiques normales de charge", "Parfaitement conservative, restituant exactement cent pour cent de l'énergie sans perte thermique", "Amplificatrice, restituant lors du recul élastique le double de l'énergie mécanique absorbée" ]
  ],
  [
    "How does a direct fibrocartilaginous enthesis reduce stress concentrations where a tendon or ligament inserts into bone?",
    [ "It creates a gradual stiffness gradient across four distinct histological zones as measured under physiological conditions", "It inserts fibers at an acute zero-degree angle directly into open bone marrow sinusoids", "It incorporates a fluid-filled synovial pocket that decouples all shear forces at the interface", "It fuses the tendon directly to the outer surface of articular cartilage without touching periosteum" ],
    "Comment une enthèse fibrocartilagineuse directe atténue-t-elle les concentrations de contraintes à l'insertion osseuse ?",
    [ "Elle établit un gradient de rigidité progressif à travers quatre zones histologiques distinctes mesuré en conditions physiologiques normales", "Elle insère directement les fibres de traction dans les sinusoïdes vasculaires de la moelle osseuse", "Elle interpose une poche synoviale liquidienne qui annule totalement les contraintes de cisaillement", "Elle fusionne le tendon directement avec le cartilage articulaire sans entrer en contact avec le périoste" ]
  ],
  [
    "Which three mechanical elements constitute A.V. Hill's classical phenomenological muscle model?",
    [ "The Contractile Component, Series Elastic Component, and Parallel Elastic Component", "The Viscous Damper, Fluid Reservoir, and Hydraulic Piston working in closed circuit", "The Rigid Strut, Elastic Spring, and Dry Friction Brake controlling deceleration", "The Piezoelectric Sensor, Magnetic Actuator, and Thermal Core generating power" ],
    "Quels sont les trois éléments mécaniques qui composent le modèle musculaire classique d'A.V. Hill ?",
    [ "Le composant contractile, le composant élastique série et le composant élastique parallèle", "L'amortisseur visqueux, le réservoir liquidien et le piston hydraulique en circuit fermé au cours d'un effort fonctionnel prolongé", "L'entretoise rigide, le ressort élastique et le patin de frottement sec de décélération", "Le capteur piézoélectrique, l'actionneur magnétique et le noyau thermique de puissance" ]
  ],
  [
    "What microscopic physiological mechanism corresponds to the active Contractile Component in Hill's model?",
    [ "Cyclic attachment, power strokes, and detachment of actin-myosin cross-bridges within sarcomeres", "Passive recoil of titin filaments resisting sarcomere overextension during heavy loading within normal biological tissue boundaries", "Hydrostatic pressure changes produced by sarcoplasmic reticulum calcium release pulses", "Elastic recoil of the surrounding collagenous epimysial sheath enclosing the fascicles" ],
    "Quel mécanisme physiologique microscopique correspond au composant contractile du modèle de Hill ?",
    [ "Le cycle de formation, de pivotement et de détachement des ponts d'actomyosine dans les sarcomères", "Le recul passif des filaments géants de titine résistant à l'étirement excessif du sarcomère au sein des limites biologiques du tissu sain", "Les variations de pression hydrostatique créées par la libération de calcium réticulaire", "Le rebond élastique de l'enveloppe de tissu conjonctif entourant le muscle (épimysium)" ]
  ],
  [
    "Which anatomical structures provide the primary compliance for the Series Elastic Component in a muscle-tendon unit?",
    [ "The tendon, aponeurosis, and structural elasticity within the myosin cross-bridge heads", "The epimysium, perimysium, and endomysium surrounding resting muscle fibers under standard physiological loading conditions", "The dense cortical bone plate located immediately beneath the periosteum", "The transverse tubular membrane system and sarcoplasmic reticulum cisternae" ],
    "Quelles structures anatomiques fournissent la souplesse du composant élastique série de l'unité musculo-tendineuse ?",
    [ "Le tendon, l'aponévrose d'insertion et l'élasticité intrinsèque des têtes de myosine", "L'épimysium, le périmysium et l'endomysium enveloppant les fibres musculaires au repos", "La plaque d'os cortical dense située directement sous la membrane du périoste", "Le système des tubules transverses et les citernes du réticulum sarcoplasmique" ]
  ],
  [
    "What is the primary mechanical role of the Parallel Elastic Component in skeletal muscle?",
    [ "To generate passive restorative tension when the muscle fiber is stretched beyond its resting length", "To generate active chemical force through the hydrolysis of adenosine triphosphate across multiple musculoskeletal planes of motion", "To rigidly lock the sarcomere at its minimal length to prevent complete filament shortening", "To conduct action potentials from the neuromuscular junction into the deep myofibrils" ],
    "Quel est le rôle mécanique principal du composant élastique parallèle dans le muscle strié ?",
    [ "Développer une tension passive de rappel lorsque la fibre musculaire est étirée au-delà du repos", "Produire une force chimique active grâce à l'hydrolyse de l'adénosine triphosphate selon les différents plans anatomiques de mouvement", "Verrouiller rigidement le sarcomère à sa longueur minimale pour empêcher tout raccourcissement", "Conduire les potentiels d'action depuis la jonction neuromusculaire vers les myofibrilles" ]
  ],
  [
    "Which giant intracellular protein acts as a bidirectional molecular spring responsible for early passive tension in sarcomeres?",
    [ "Titin (connectin), spanning from the Z-disc to the M-line of the sarcomere", "Dystrophin, linking subsarcolemmal actin to the transmembrane costamere complex", "Nebulin, running parallel to the thin actin filaments to regulate their length", "Desmin, forming intermediate filaments that interconnect adjacent Z-discs laterally" ],
    "Quelle protéine géante intracellulaire agit comme un ressort moléculaire responsable de la tension passive précoce ?",
    [ "La titine (ou connectine), qui s'étend du disque Z jusqu'à la ligne M du sarcomère", "La dystrophine, qui relie l'actine subsarcolemmale au complexe costamérique membranaire", "La nébuline, qui longe les filaments fins d'actine pour réguler avec précision leur longueur", "La desmine, qui forme les filaments intermédiaires reliant latéralement les disques Z voisins" ]
  ],
  [
    "During an isometric twitch contraction, why does active muscle tension lag slightly behind electrical sarcolemmal depolarization?",
    [ "Time is required for electromechanical delay including calcium release and taking up SEC slack as measured under physiological conditions", "The nerve action potential takes several seconds to travel down the motor axon to the endplate", "Muscle fibers must lengthen by twenty percent before cross-bridges can engage with actin filaments", "Cellular ATP stores must be completely exhausted before cross-bridges can generate tension" ],
    "Lors d'une secousse isométrique, pourquoi la tension musculaire retarde-t-elle sur la dépolarisation électrique ?",
    [ "Le délai électromécanique est requis pour la libération de calcium et la mise en tension du SEC mesuré en conditions physiologiques normales", "Le potentiel d'action met plusieurs secondes pour parcourir l'axone jusqu'à la plaque motrice", "Les fibres musculaires doivent s'allonger de vingt pour cent avant que les ponts ne s'engagent", "Les réserves d'ATP doivent s'épuiser totalement avant que les têtes de myosine ne génèrent une force" ]
  ],
  [
    "At what optimal sarcomere length is maximal active isometric tension produced in mammalian skeletal muscle?",
    [ "About two to two point two micrometres", "About zero point five to zero point eight micrometres with severe filament overlap", "About four point zero to four point five micrometres with minimal filament contact", "About eight to ten micrometres where passive connective tissue dominates the response" ],
    "À quelle longueur optimale de sarcomère la tension isométrique active maximale est-elle développée ?",
    [ "Environ deux à deux virgule deux micromètres", "Environ zéro virgule cinq à zéro virgule huit micromètre avec écrasement des filaments", "Environ quatre à quatre virgule cinq micromètres avec perte de contact des filaments", "Environ huit à dix micromètres où le tissu conjonctif passif domine totalement" ]
  ],
  [
    "Why does active tension decline linearly on the descending limb of the sarcomere length-tension curve?",
    [ "Progressive reduction in the spatial overlap between thick myosin filaments and thin actin filaments", "Collision and steric hindrance between opposing actin filaments entering the bare zone across multiple musculoskeletal planes of motion", "Deformation and structural buckling of the thick myosin filaments against adjacent Z-discs", "Depletion of calcium ions within the sarcoplasmic reticulum at lengthened muscle states" ],
    "Pourquoi la tension active diminue-t-elle de manière linéaire sur la branche descendante de la courbe longueur-tension ?",
    [ "La diminution progressive du chevauchement géométrique entre filaments épais et filaments fins", "La collision et l'encombrement stérique entre les filaments d'actine opposés au centre du sarcomère", "Le flambement structural et la déformation des filaments épais de myosine contre les disques Z", "L'épuisement prématuré des ions calcium dans le réticulum sarcoplasmique aux grandes longueurs" ]
  ],
  [
    "What biomechanical mechanism causes active force to drop on the ascending limb of the length-tension curve?",
    [ "Opposing actin filaments overlap and cause steric interference with cross-bridge binding", "Myosin cross-bridge heads detach permanently from actin due to excessive mechanical stretching", "Titin filaments rupture violently, destroying the structural symmetry of the sarcomeric lattice", "Calcium channels in the sarcoplasmic reticulum close completely under high hydrostatic pressure" ],
    "Quel mécanisme biomécanique fait chuter la force sur la branche ascendante de la courbe longueur-tension ?",
    [ "Le double chevauchement des filaments d'actine au centre gêne la fixation des têtes de myosine", "Les têtes de myosine se détachent définitivement de l'actine en raison d'un étirement trop fort", "Les filaments de titine se rompent violemment, détruisant la symétrie interne du sarcomère", "Les canaux calciques membranaires se ferment hermétiquement sous l'effet de la pression" ]
  ],
  [
    "What fundamental relationship between concentric muscle force and shortening velocity was formulated by A.V. Hill?",
    [ "A hyperbolic curve where concentric force decreases non-linearly as shortening velocity increases", "A linear relationship where force increases in direct proportion to shortening velocity within normal biological tissue boundaries", "An exponential curve where force remains perfectly constant until maximum velocity is reached", "A parabolic curve where maximal force is achieved exclusively at maximal shortening velocity" ],
    "Quelle relation fondamentale entre force concentrique et vitesse de raccourcissement a été formulée par A.V. Hill ?",
    [ "Une courbe hyperbolique où la force concentrique diminue de façon non linéaire quand la vitesse s'élève", "Une relation strictement linéaire où la force augmente en proportion directe de la vitesse au sein des limites biologiques du tissu sain", "Une courbe exponentielle où la force reste constante jusqu'à l'atteinte de la vitesse maximale", "Une fonction parabolique où la force maximale est atteinte uniquement à la vitesse maximale" ]
  ],
  [
    "Under what mechanical condition is the maximal shortening velocity of a contracting muscle attained?",
    [ "At zero external load as measured under physiological conditions", "At maximal isometric load, where muscle length remains perfectly constant", "During supramaximal eccentric lengthening against a heavy dropping weight", "At the exact midpoint between isometric force and zero velocity" ],
    "Dans quelle condition mécanique la vitesse maximale de raccourcissement d'un muscle est-elle atteinte ?",
    [ "À charge externe nulle mesuré en conditions physiologiques normales", "À la charge isométrique maximale, où la longueur musculaire reste constante", "Lors d'un allongement excentrique supramaximal s'opposant à une lourde masse", "Au point d'inflexion médian exact entre la force isométrique et la vitesse nulle" ]
  ],
  [
    "How does the maximum force produced during an active eccentric contraction compare to the maximum isometric force?",
    [ "Eccentric force can reach one point five to one point eight times the maximum isometric force", "Eccentric force is strictly limited to half of the maximal isometric force capacity across multiple musculoskeletal planes of motion", "Eccentric force drops to zero instantly because cross-bridges cannot bind during lengthening", "Eccentric force remains perfectly identical to the concentric force measured at Vmax" ],
    "Comment la force maximale développée en contraction excentrique se compare-t-elle à la force isométrique maximale ?",
    [ "La force excentrique peut atteindre un virgule cinq à un virgule huit fois la force isométrique maximale", "La force excentrique est strictement limitée à la moitié de la force isométrique maximale selon les différents plans anatomiques de mouvement", "La force excentrique chute à zéro car les ponts d'union ne peuvent pas s'accrocher en allongement", "La force excentrique reste rigoureusement identique à la force concentrique mesurée à Vmax" ]
  ],
  [
    "Why are eccentric muscle contractions metabolically more efficient than concentric contractions of equal force?",
    [ "Cross-bridges are forcibly detached by mechanical strain rather than requiring an ATP molecule for every release", "Eccentric actions bypass the troponin-tropomyosin complex, requiring zero calcium ions to cycle during sustained functional physical exertion", "Muscles utilize anaerobic glycolysis exclusively without consuming any cellular ATP during lengthening", "Glycogen stores are synthesized directly by mechanical stretching during eccentric deceleration" ],
    "Pourquoi les contractions musculaires excentriques consomment-elles beaucoup moins d'ATP que les concentriques de même force ?",
    [ "Les ponts d'union sont détachés mécaniquement par la traction sans consommer un ATP par détachement", "L'action excentrique contourne le complexe troponine-tropomyosine sans aucun ion calcium au cours d'un effort fonctionnel prolongé", "Le muscle utilise une glycolyse sans consommer aucune molécule d'ATP lors de l'allongement", "Les réserves de glycogène sont synthétisées directement par l'étirement mécanique des fibres" ]
  ],
  [
    "At approximately what percentage of maximal shortening velocity is peak mechanical power produced by human skeletal muscle?",
    [ "Around thirty to thirty-five percent of maximal velocity", "Exactly one hundred percent of maximal velocity at zero external load", "Below five percent of maximal velocity under near-isometric loading conditions", "Above ninety percent of maximal velocity during ballistic rapid unloading" ],
    "À quel pourcentage environ de la vitesse maximale la puissance mécanique maximale d'un muscle est-elle produite ?",
    [ "Autour de trente à trente-cinq pour cent de la vitesse maximale", "À cent pour cent de la vitesse maximale sous une charge totalement nulle", "À moins de cinq pour cent de la vitesse maximale sous une charge quasi isométrique", "À plus de quatre-vingt-dix pour cent de la vitesse maximale lors d'un délestage balistique" ]
  ],
  [
    "How does fiber orientation in a pennate muscle differ fundamentally from that in a fusiform muscle?",
    [ "Pennate fibers insert obliquely into a central tendon, whereas fusiform fibers run parallel to the line of action", "Pennate fibers run in concentric circular rings, whereas fusiform fibers crisscross at ninety degrees", "Pennate fibers are completely devoid of tendons, inserting directly into cortical bone through open pores", "Pennate fibers span the entire anatomical origin-to-insertion distance without any internal connective tissue" ],
    "En quoi l'orientation des fibres d'un muscle penné diffère-t-elle de celle d'un muscle fusiforme ?",
    [ "Les fibres pennées s'insèrent obliquement sur le tendon, alors que les fusiformes sont parallèles à l'axe", "Les fibres pennées forment des anneaux circulaires, alors que les fusiformes se croisent à angle droit", "Les fibres pennées sont dépourvues de tendon et s'insèrent directement dans les pores de l'os", "Les fibres pennées couvrent toute la distance origine-insertion sans aucun tissu conjonctif interne" ]
  ],
  [
    "Why is Physiological Cross-Sectional Area a superior predictor of maximum isometric muscle force compared to Anatomical Cross-Sectional Area?",
    [ "It accounts for the pennation angle, summing the cross-sectional areas of all fibers perpendicular to their long axes", "It measures the volume of the entire muscle belly including all fascial compartments and adipose tissue across multiple musculoskeletal planes of motion", "It isolates only the fast-twitch glycolytic fibers while excluding slow-twitch oxidative units", "It is measured exclusively at the narrowest point of the inserting distal tendon" ],
    "Pourquoi la section transversale physiologique prédit-elle mieux la force maximale que la section anatomique ?",
    [ "Elle prend en compte l'angle de pennation et coupe toutes les fibres perpendiculairement à leur axe", "Elle mesure le volume global du ventre musculaire incluant les aponévroses et le tissu adipeux selon les différents plans anatomiques de mouvement", "Elle ne retient que les fibres rapides glycolytiques en ignorant les fibres lentes oxydatives", "Elle est mesurée exclusivement à l'endroit le plus étroit du tendon terminal d'insertion" ]
  ],
  [
    "How does pennation angle mathematically affect the transmission of individual fiber force to the tendon?",
    [ "Force transmitted equals fiber force multiplied by the cosine of the pennation angle", "Force transmitted equals fiber force divided by the sine of the pennation angle", "Force transmitted increases exponentially as the pennation angle approaches ninety degrees", "Force transmitted is completely independent of the pennation angle due to fluid incompressibility" ],
    "De quelle manière l'angle de pennation affecte-t-il mathématiquement la force transmise au tendon ?",
    [ "La force transmise au tendon est égale à la force des fibres multipliée par le cosinus de l'angle", "La force transmise est égale à la force développée par les fibres divisée par le sinus de l'angle", "La force transmise augmente de façon exponentielle lorsque l'angle s'approche de quatre-vingt-dix degrés", "La force transmise est totalement indépendante de l'angle en raison de l'incompressibilité liquidienne" ]
  ],
  [
    "What biomechanical trade-off characterizes pennate muscle architecture compared to parallel-fibered muscle of equal volume?",
    [ "Greater maximal force production at the expense of reduced fiber excursion and lower maximal shortening velocity", "Vastly increased maximal shortening velocity at the expense of near-total loss of isometric force capacity within normal biological tissue boundaries", "Completely unrestricted joint range of motion accompanied by zero passive connective tissue tension", "Higher metabolic efficiency during resting states but immediate fatigue under any active contraction" ],
    "Quel compromis biomécanique caractérise l'architecture pennée par rapport à un muscle parallèle de même volume ?",
    [ "Une force maximale supérieure au prix d'une course de raccourcissement et d'une vitesse maximale réduites", "Une vitesse de contraction très accrue au détriment d'une perte quasi totale de force isométrique au sein des limites biologiques du tissu sain", "Une amplitude articulaire illimitée accompagnée d'une absence de tension passive conjonctive", "Une efficacité métabolique élevée au repos mais un épuisement immédiat à la moindre contraction" ]
  ],
  [
    "What happens to the pennation angle of muscle fibers during an active concentric contraction?",
    [ "The pennation angle increases as the muscle shortens and fibers bulge in thickness as measured under physiological conditions", "The pennation angle drops to zero degrees, aligning all fibers perfectly parallel with the tendon", "The pennation angle inverts into a negative orientation, pushing the tendon backward", "The pennation angle remains perfectly locked at its resting anatomical value throughout contraction" ],
    "Comment évolue l'angle de pennation des fibres musculaires lors d'une contraction concentrique active ?",
    [ "L'angle de pennation augmente à mesure que le muscle se raccourcit et s'épaissit mesuré en conditions physiologiques normales", "L'angle de pennation s'annule, alignant toutes les fibres parfaitement parallèles au tendon", "L'angle de pennation bascule vers une valeur négative, repoussant le tendon vers l'arrière", "L'angle de pennation demeure rigoureusement figé à sa valeur anatomique de repos" ]
  ],
  [
    "What is the typical value for specific tension in healthy human skeletal muscle?",
    [ "Approximately twenty to thirty newtons per square centimetre", "Approximately two to three newtons per square centimetre under standard conditions", "Approximately two hundred to three hundred newtons per square centimetre", "Over one thousand newtons per square centimetre during high-force isometric efforts" ],
    "Quelle est la valeur typique de la tension spécifique du muscle squelettique humain sain ?",
    [ "Environ vingt à trente newtons par centimètre carré", "Environ deux à trois newtons par centimètre carré en conditions physiologiques normales", "Environ deux cents à trois cents newtons par centimètre carré", "Plus de mille newtons par centimètre carré lors des efforts isométriques maximaux" ]
  ],
  [
    "What sequence of muscular actions defines the Stretch-Shortening Cycle during explosive human movements?",
    [ "An eccentric pre-stretch immediately followed by a rapid concentric contraction", "A prolonged isometric hold followed by passive muscle relaxation without movement", "A slow concentric contraction followed by an unresisted eccentric lengthening phase", "Two consecutive maximal concentric contractions separated by a ten-second rest pause" ],
    "Quel enchaînement d'actions musculaires définit le cycle étirement-détente lors des mouvements explosifs ?",
    [ "Un pré-étirement excentrique immédiatement suivi d'une contraction concentrique explosive", "Un maintien isométrique prolongé suivi d'un relâchement musculaire passif sans accélération", "Une contraction concentrique lente suivie d'une phase d'allongement excentrique libre", "Deux contractions concentriques maximales consécutives séparées par un repos de dix secondes" ]
  ],
  [
    "Which two primary mechanisms account for the potentiation of force and work during the concentric phase of the Stretch-Shortening Cycle?",
    [ "Elastic strain energy recoil from tendons and myotendinous structures combined with the stretch reflex", "Immediate cellular hypertrophy of myofibrils and instantaneous recruitment of glycogen granules within normal biological tissue boundaries", "Massive thermal expansion of sarcoplasmic water driving actin filaments past myosin", "Chemical transformation of Type I slow-twitch fibers into Type IIx ultra-fast fibers" ],
    "Quels sont les deux mécanismes majeurs à l'origine du gain de force lors de la phase concentrique du cycle étirement-détente ?",
    [ "La restitution de l'énergie élastique des tendons et l'activation du réflexe myotatique", "L'hypertrophie cellulaire immédiate des myofibrilles et la libération massive de glycogène", "La dilatation thermique de l'eau sarcoplasmique qui propulse l'actine le long de la myosine", "La conversion biochimique instantanée des fibres lentes de type I en fibres ultra-rapides IIx" ]
  ],
  [
    "According to Henneman's size principle, in what order are motor units recruited as muscular effort increases?",
    [ "Small, fatigue-resistant Type I motor units are recruited first, followed progressively by larger Type II units", "Large Type IIx units fire first to initiate motion, followed by smaller Type I units to maintain posture", "Motor units are recruited in completely random order based on localized nitric oxide concentrations", "All motor units within a muscle belly are activated simultaneously regardless of load magnitude" ],
    "Selon le principe de taille de Henneman, dans quel ordre les unités motrices sont-elles recrutées lors de l'effort ?",
    [ "Les petites unités de type I résistantes à la fatigue d'abord, puis progressivement les grandes de type II", "Les grandes unités rapides IIx d'abord pour lancer le geste, puis les petites unités lentes de type I", "Les unités motrices sont activées de façon purement aléatoire selon les flux locaux d'oxyde nitrique", "Toutes les unités motrices d'un muscle se contractent simultanément quelle que soit la force demandée" ]
  ],
  [
    "In addition to recruiting more motor units, what physiological mechanism grades muscle force at high contraction intensities?",
    [ "Rate coding, which increases the action potential firing frequency of active motor units", "Spontaneous multiplication of sarcomeres in series along existing myofibrils", "Opening of intercellular gap junctions allowing direct electrical coupling between muscle fibers", "Retrograde conduction of impulses back into the dorsal root ganglion to recruit sensory nerves" ],
    "En plus du recrutement d'unités motrices supplémentaires, quel mécanisme ajuste la force musculaire à haute intensité ?",
    [ "La modulation de fréquence d'impulsion, qui élève la cadence de décharge des unités actives", "La multiplication spontanée en quelques millisecondes des sarcomères en série des myofibrilles", "L'ouverture de jonctions communicantes reliant directement les fibres musculaires adjacentes", "La conduction antidromique vers le ganglion spinal recrutant les fibres sensitives afférentes" ]
  ],
  [
    "Which anatomical arrangement represents a first-class musculoskeletal lever system in the human body?",
    [ "The atlanto-occipital joint, where the fulcrum lies between the neck extensor effort and head weight load", "The biceps brachii flexing the elbow, where effort is applied between the elbow fulcrum and hand load", "The gastrocnemius plantarflexing the foot, where the body weight load lies between toes and Achilles effort", "The quadriceps extending the knee, where the load arm is permanently longer than the femur shaft" ],
    "Quel arrangement anatomique représente un levier du premier genre dans le corps humain ?",
    [ "L'articulation atlanto-occipitale, où l'appui est situé entre la force des muscles nucaux et le poids de la tête", "Le biceps brachial fléchissant le coude, où la force musculaire s'applique entre l'appui et la main au cours d'un effort fonctionnel prolongé", "Le gastrocnémien lors de la flexion plantaire, où le poids corporel s'applique entre l'appui et le tendon", "Le quadriceps fémoral étendant le genou, où le bras de levier de la charge dépasse la longueur du fémur" ]
  ],
  [
    "What defines a second-class lever, and what mechanical characteristic does it always possess?",
    [ "The load lies between the fulcrum and the effort, producing a mechanical advantage greater than one", "The effort lies between the fulcrum and the load, producing a mechanical advantage less than one within normal biological tissue boundaries", "The fulcrum lies between the effort and the load, producing a mechanical advantage equal to zero", "The load and effort are applied at the exact same location, eliminating all torque production" ],
    "Comment se définit un levier du deuxième genre, et quelle propriété possède-t-il toujours ?",
    [ "La charge se situe entre l'appui et l'effort, offrant un avantage mécanique supérieur à un", "L'effort musculaire est situé entre l'appui et la charge, conférant un avantage inférieur à un", "Le point d'appui est placé exactement entre l'effort et la charge, donnant un avantage nul", "La charge et l'effort sont appliqués au même point géométrique, annulant tout moment de force" ]
  ],
  [
    "Why are the vast majority of musculoskeletal levers in the human body third-class levers?",
    [ "They favor speed and range of motion at the distal extremity despite a mechanical advantage less than one as measured under physiological conditions", "They maximize brute mechanical lifting force while minimizing the metabolic energy required by muscle fibers", "They completely eliminate all joint reaction forces acting across articular cartilage surfaces", "They prevent muscles from ever having to undergo active shortening during functional movements" ],
    "Pourquoi la grande majorité des leviers articulaires humains sont-ils du troisième genre ?",
    [ "Ils favorisent la vitesse et l'amplitude de déplacement distal malgré un avantage mécanique inférieur à un", "Ils maximisent la force brute soulevée tout en minimisant l'énergie métabolique requise par les fibres", "Ils annulent complètement les forces de réaction articulaire agissant sur le cartilage", "Ils évitent aux muscles de devoir se raccourcir activement lors des mouvements fonctionnels" ]
  ],
  [
    "How does the moment arm of the biceps brachii tendon change as the elbow flexes from full extension to ninety degrees?",
    [ "It increases progressively, reaching its maximal perpendicular distance from the joint axis around ninety degrees", "It decreases continuously, reaching zero perpendicular distance at ninety degrees of elbow flexion across multiple musculoskeletal planes of motion", "It remains perfectly invariant across all elbow angles because tendons are inextensible structures", "It oscillates randomly based on the instantaneous velocity of concentric muscle contraction" ],
    "Comment évolue le bras de levier du tendon du biceps brachial lorsque le coude passe de l'extension à quatre-vingt-dix degrés ?",
    [ "Il augmente progressivement pour atteindre sa distance perpendiculaire maximale vers quatre-vingt-dix degrés", "Il diminue continuellement jusqu'à s'annuler totalement à quatre-vingt-dix degrés de flexion selon les différents plans anatomiques de mouvement", "Il reste rigoureusement constant à tous les angles articulaires car le tendon est inextensible", "Il oscille de façon aléatoire selon la vitesse instantanée de la contraction concentrique" ]
  ],
  [
    "Why is the compressive joint reaction force at the hip or knee during walking several times greater than body weight?",
    [ "Strong muscular contraction forces required to balance external moments exert huge compressive loads across the joint", "Atmospheric pressure pushes bones together with extreme force during bipedal standing during sustained functional physical exertion", "Gravitational acceleration increases by a factor of ten during dynamic gait movements", "Dense synovial fluid acts as a vacuum pump that pulls opposing cartilage surfaces together" ],
    "Pourquoi la force de réaction articulaire à la hanche lors de la marche vaut-elle plusieurs fois le poids du corps ?",
    [ "La forte contraction musculaire requise pour équilibrer les moments externes comprime l'articulation", "La pression atmosphérique plaque vigoureusement les extrémités osseuses les unes contre les autres au cours d'un effort fonctionnel prolongé", "L'accélération de la pesanteur est multipliée par dix lors des phases dynamiques de la marche", "Le liquide synovial agit comme une ventouse tirant avec force sur les cartilages articulaires" ]
  ],
  [
    "In normal human walking gait, what approximate percentage of the total gait cycle is spent in stance phase versus swing phase?",
    [ "About sixty percent in stance phase and forty percent in swing phase", "About twenty percent in stance phase and eighty percent in swing phase", "Exactly fifty percent in stance phase and fifty percent in swing phase", "About eighty-five percent in stance phase and fifteen percent in swing phase" ],
    "Lors de la marche humaine normale, quelle est la répartition temporelle entre phase d'appui et phase oscillante ?",
    [ "Environ soixante pour cent en phase d'appui et quarante pour cent en phase oscillante", "Environ vingt pour cent en phase d'appui et quatre-vingts pour cent en phase oscillante", "Exactement cinquante pour cent en appui et cinquante pour cent en phase oscillante", "Environ quatre-vingt-cinq pour cent en appui et quinze pour cent en phase oscillante" ]
  ],
  [
    "What happens to the period of double support as walking gait transitions into running?",
    [ "Double support disappears completely and is replaced by a flight phase where neither foot touches the ground", "Double support duration doubles to ensure joint stability at higher forward velocities", "Double support shifts exclusively to the terminal swing phase of the trailing limb", "Double support remains constant at twenty percent of the cycle regardless of running speed" ],
    "Qu'advient-il de la phase de double appui lors de la transition de la marche vers la course à pied ?",
    [ "Le double appui disparaît totalement et fait place à une phase de suspension sans contact au sol", "La durée du double appui double pour garantir la stabilité articulaire à haute vitesse", "Le double appui se déplace exclusivement vers la phase oscillante terminale du membre arrière", "Le double appui reste figé à vingt pour cent du cycle quelle que soit l'allure de course" ]
  ],
  [
    "How does the inverted pendulum model explain energy conservation during the stance phase of walking?",
    [ "Kinetic energy and gravitational potential energy exchange out of phase, minimizing mechanical work", "Chemical ATP energy is stored directly inside cortical bone crystals without any loss across multiple musculoskeletal planes of motion", "Gravitational potential energy remains completely constant throughout the entire step length", "Kinetic energy is totally converted into thermal energy through friction in the hip joint" ],
    "Comment le modèle du pendule inversé explique-t-il l'économie d'énergie lors de la phase d'appui de la marche ?",
    [ "L'énergie cinétique et l'énergie potentielle gravitationnelle s'échangent en opposition de phase", "L'énergie chimique de l'ATP est stockée directement dans les cristaux de l'os sans déperdition selon les différents plans anatomiques de mouvement", "L'énergie potentielle gravitationnelle reste parfaitement constante sur l'ensemble du pas", "L'énergie cinétique est intégralement transformée en chaleur par frottement intra-articulaire" ]
  ],
  [
    "In the spring-mass model of human running, what biological structures act collectively as the compliant leg spring?",
    [ "The elastic Achilles tendon, plantar fascia, and eccentric quadriceps-patellar tendon complex", "The rigid cortical shafts of the tibia and femur undergoing reversible bending during sustained functional physical exertion", "The synovial fluid pockets located within the bursae of the knee and ankle", "The interosseous membrane spanning between the radius and ulna of the forearm" ],
    "Dans le modèle masse-ressort de la course, quelles structures agissent comme le ressort élastique de la jambe ?",
    [ "Le tendon calcanéen, l'aponévrose plantaire et le complexe tendon patellaire-quadriceps", "Les diaphyses corticales rigides du tibia et du fémur subissant une flexion réversible", "Les poches de liquide synovial situées dans les bourses séreuses du genou et de la cheville", "La membrane interosseuse tendue entre le radius et l'ulna au niveau de l'avant-bras" ]
  ],
  [
    "Why does the vertical ground reaction force exhibit a characteristic bimodal curve during walking stance?",
    [ "The first peak reflects weight acceptance, followed by a midstance dip, and a second propulsion peak as measured under physiological conditions", "The first peak reflects toe-off, followed by a midswing impact, and a second heel strike peak", "The two peaks represent simultaneous heel strikes from both the left and right feet on a single force plate", "The dip occurs because gravitational acceleration drops to zero as the pelvis moves forward" ],
    "Pourquoi la force verticale de réaction au sol présente-t-elle un profil bimodal lors de l'appui de la marche ?",
    [ "Le premier pic traduit l'acceptation du poids, suivi d'un creux au milieu d'appui, puis d'un pic de propulsion mesuré en conditions physiologiques normales", "Le premier pic correspond à l'envol des orteils, suivi d'un choc au milieu de l'oscillation, puis de l'impact talon", "Les deux pics représentent les impacts simultanés du pied gauche et du pied droit sur la même plateforme", "Le creux s'explique par l'annulation de l'accélération de pesanteur lors de la progression du bassin" ]
  ]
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
  const frText = fr + ' ' + fo.join(' ');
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
  name: 'Skeletal & Muscular Biomechanics',
  nameFr: 'Biomécanique Squelettique et Musculaire',
  slug: SLUG,
  category: 'science',
  tags: ['biomechanics', 'physiology', 'physics'],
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

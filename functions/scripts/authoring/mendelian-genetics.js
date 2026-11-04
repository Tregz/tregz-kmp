const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'mendelian-genetics-and-inheritance';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Mendel's Experiments, Model Organism & 7 Characters
  ["In which Austrian monastery did Gregor Mendel conduct his foundational hybridization experiments between 1856 and 1863?",
    ["St. Thomas's Abbey in Brno (Brünn, Moravia, where he maintained experimental pea plots)", "Melk Abbey in Lower Austria", "Admont Abbey in Styria", "Klosterneuburg Monastery near Vienna"],
    "Dans quel monastère autrichien Gregor Mendel a-t-il mené ses expériences d'hybridation fondatrices entre 1856 et 1863 ?",
    ["L'abbaye Saint-Thomas de Brno (Brünn, Moravie, où il entretenait son jardin expérimental)", "L'abbaye de Melk en Basse-Autriche", "L'abbaye d'Admont en Styrie", "L'abbaye de Klosterneuburg près de Vienne"]],

  ["Which botanical species did Gregor Mendel choose as his primary model organism for studying inheritance patterns?",
    ["Pisum sativum (the common garden pea with distinct dichotomous traits and easy artificial crossing)", "Arabidopsis thaliana (thale cress)", "Phaseolus vulgaris (common bean)", "Zea mays (maize / corn)"],
    "Quelle espèce végétale Gregor Mendel a-t-il choisie comme modèle d'étude privilégié pour analyser les lois de l'hérédité ?",
    ["Pisum sativum (le pois cultivé de jardin aux caractères nets se prêtant à l'hybridation)", "Arabidopsis thaliana (l'arabette des dames)", "Phaseolus vulgaris (le haricot commun)", "Zea mays (le maïs cultivé)"]],

  ["Why was the garden pea particularly well-suited for Gregor Mendel's genetic breeding experiments?",
    ["It possesses clear discrete binary traits and naturally self-pollinates while allowing easy manual cross-pollination", "It produces extremely large polytene chromosomes easily visible under basic optical light microscopes", "It reproduces exclusively via apomictic asexual cloning without any meiotic recombination", "It requires several decades of vegetative growth before producing reproductive floral organs"],
    "Pourquoi le pois de jardin était-il particulièrement adapté aux expériences de croisement de Gregor Mendel ?",
    ["Il présente des caractères binaires nets et s'autoféconde naturellement tout en permettant l'hybridation manuelle", "Il possède de gigantesques chromosomes polytènes observables au microscope optique standard", "Il se reproduit uniquement par clonage apomictique sans recombinaison méiotique", "Il exige plusieurs décennies de croissance végétative avant de former ses premières fleurs"]],

  ["How many discrete phenotypic character pairs did Gregor Mendel systematically track across his pea experiments?",
    ["Seven distinct character pairs", "Twelve distinct character pairs tracked across distinct garden plots in the monastery grounds", "Four distinct character pairs", "Twenty-one distinct character pairs"],
    "Combien de paires de caractères phénotypiques distincts Gregor Mendel a-t-il systématiquement suivies chez le pois ?",
    ["Sept paires de caractères distincts", "Douze paires de caractères distincts observées au fil des saisons dans le jardin monastique", "Quatre paires de caractères distincts", "Vingt et une paires de caractères distincts"]],

  ["For seed shape in garden peas, which phenotype did Mendel discover to be dominant over wrinkled seeds?",
    ["Round (smooth) seeds", "Wrinkled seeds exhibiting reduced starch branching enzyme activity and elevated water retention", "Oval elongated seeds", "Angular seeds"],
    "Concernant la forme des graines chez le pois de jardin, quel phénotype Mendel a-t-il découvert être dominant sur la graine ridée ?",
    ["La graine ronde (lisse)", "La graine ridée présentant une activité réduite de l'enzyme de ramification de l'amidon", "La graine ovale allongée", "La graine anguleuse"]],

  ["Which seed albumen (cotyledon) color is dominant in Gregor Mendel's pea crosses?",
    ["Yellow cotyledons", "Green cotyledons which result from the persistent retention of chlorophyll during seed maturation", "Albino white cotyledons", "Speckled brown cotyledons"],
    "Quelle couleur de cotylédon (albumen de la graine) est dominante dans les croisements de pois de Mendel ?",
    ["Les cotylédons jaunes", "Les cotylédons verts résultant du maintien prolongé de la chlorophylle au cours du mûrissement", "Les cotylédons blancs albinos", "Les cotylédons mouchetés de brun"]],

  ["What flower color in Pisum sativum is dominant over white flowers in Mendelian inheritance?",
    ["Purple (violet) flowers governed by anthocyanin pigment synthesis", "White flowers", "Yellow flowers", "Pinkish-orange flowers"],
    "Quelle couleur de fleur chez Pisum sativum est dominante par rapport aux fleurs blanches dans l'hérédité mendélienne ?",
    ["Les fleurs violettes (pourpres) régies par la synthèse d'anthocyanes", "Les fleurs blanches", "Les fleurs jaunes", "Les fleurs roses pâles"]],

  ["What term designates parental lines that reliably produce offspring identical to themselves across successive self-pollinating generations?",
    ["True-breeding (pure-breeding) homozygous strains producing uniform identical progeny", "Recombinant hybrid varieties", "Allopolyploid cultivars", "Heterozygous marker lines"],
    "Quel terme désigne les lignées parentales qui produisent invariablement des descendants identiques à elles-mêmes par autofécondation ?",
    ["Les lignées pures (homozygotes) produisant une descendance phénotypiquement uniforme", "Les variétés hybrides recombinantes", "Les cultivars allopolyploïdes", "Les lignées marqueuses hétérozygotes"]],

  ["In classical genetics notation, what symbol designates the first generation of offspring resulting from a parental cross?",
    ["The F1 generation (first filial, designating the immediate direct hybrid offspring of parental crosses)", "The F2 generation", "The P1 generation", "The BC1 generation"],
    "Dans la notation génétique classique, quel symbole désigne la première génération de descendants issue d'un croisement parental ?",
    ["La génération F1 (première génération filiale, désignant la descendance directe des parents)", "La génération F2", "La génération P1", "La génération BC1"]],

  ["When Mendel cross-pollinated true-breeding round-seeded plants with true-breeding wrinkled-seeded plants, what phenotype appeared in the F1 generation?",
    ["One hundred percent round seeds", "Seventy-five percent round seeds and twenty-five percent wrinkled seeds across pods", "Fifty percent round and fifty percent wrinkled seeds", "An intermediate slightly dimpled seed phenotype"],
    "Quand Mendel a croisé des pois de lignée pure à graines rondes avec des pois de lignée pure à graines ridées, quel phénotype est apparu en F1 ?",
    ["Cent pour cent de graines rondes", "Soixante-quinze pour cent de graines rondes et vingt-cinq pour cent de graines ridées", "Cinquante pour cent de rondes et cinquante pour cent de ridées", "Un phénotype intermédiaire de graines légèrement bosselées"]],

  // 11-20: Law of Segregation & Monohybrid Crosses
  ["What phenotypic ratio did Gregor Mendel consistently observe in the F2 generation of all his monohybrid crosses?",
    ["A 3:1 ratio (three dominant phenotypes to one recessive phenotype in the progeny)", "A 9:3:3:1 ratio", "A 1:2:1 ratio", "A 1:1 ratio"],
    "Quel ratio phénotypique Gregor Mendel a-t-il constamment observé dans la génération F2 de tous ses croisements monohybrides ?",
    ["Un ratio 3:1 (trois phénotypes dominants pour un phénotype récessif chez les descendants)", "Un ratio 9:3:3:1", "Un ratio 1:2:1", "Un ratio 1:1"]],

  ["What underlying genotypic ratio corresponds to the classic 3:1 monohybrid phenotypic ratio in the F2 generation?",
    ["A 1:2:1 ratio (1 homozygous dominant : 2 heterozygous : 1 homozygous recessive)", "A 3:1 ratio (3 homozygous dominant : 1 homozygous recessive)", "A 2:2 ratio (2 homozygous dominant : 2 homozygous recessive)", "A 1:3 ratio (1 homozygous dominant : 3 heterozygous)"],
    "Quel ratio génotypique sous-jacent correspond au ratio phénotypique monohybride 3:1 de la génération F2 ?",
    ["Un ratio 1:2:1 (1 homozygote dominant : 2 hétérozygotes : 1 homozygote récessif)", "Un ratio 3:1 (3 homozygotes dominants : 1 homozygote récessif)", "Un ratio 2:2 (2 homozygotes dominants : 2 homozygotes récessifs)", "Un ratio 1:3 (1 homozygote dominant : 3 hétérozygotes)"]],

  ["What is Mendel's First Law of Inheritance formally called?",
    ["The Law of Segregation", "The Law of Independent Assortment of non-homologous chromosomes during metaphase", "The Law of Dominance and Recessiveness", "The Law of Uniformity of Gametes"],
    "Comment nomme-t-on formellement la première loi de l'hérédité de Mendel ?",
    ["La loi de ségrégation (disjonction des allèles)", "La loi de l'assortiment indépendant des chromosomes non homologues en métaphase", "La loi de dominance et récessivité", "La loi d'uniformité des gamètes"]],

  ["During which cellular process do the two alleles of a gene physically segregate from one another into separate gametes?",
    ["Meiosis (specifically during anaphase I when homologous maternal and paternal chromosomes separate)", "Mitosis during embryonic somatic tissue proliferation", "Cytokinesis during binary fission", "S-phase of interphase DNA synthesis"],
    "Au cours de quel processus cellulaire les deux allèles d'un gène se séparent-ils physiquement dans des gamètes distincts ?",
    ["La méiose (spécifiquement lors de l'anaphase I quand les chromosomes homologues se disjoignent)", "La mitose lors de la prolifération des tissus embryonnaires", "La cytodiérèse de la scission binaire", "La phase S de réplication de l'ADN lors de l'interphase"]],

  ["What type of genetic cross involves mating an organism of unknown dominant genotype with a homozygous recessive individual?",
    ["A test cross (backcross)", "A reciprocal cross designed to detect sex-linked or parent-of-origin maternal inheritance", "A dihybrid cross", "An outcross to wild populations"],
    "Quel type de croisement consiste à féconder un individu au phénotype dominant inconnu avec un individu homozygote récessif ?",
    ["Un test-cross (croisement-test ou backcross)", "Un croisement réciproque destiné à déceler une hérédité liée au sexe ou maternelle", "Un croisement dihybride", "Un croisement externe avec des populations sauvages"]],

  ["If a test cross between a purple-flowered pea plant and a white-flowered plant yields a 1:1 ratio of purple to white offspring, what is the genotype of the purple parent?",
    ["Heterozygous (Pp)", "Homozygous dominant (PP) carrying two fully functional alleles for pigment synthesis", "Homozygous recessive (pp)", "Hemizygous"],
    "Si un test-cross entre un pois à fleurs violettes et un pois à fleurs blanches donne 50 % de fleurs violettes et 50 % de fleurs blanches, quel est le génotype du parent violet ?",
    ["Hétérozygote (Pp)", "Homozygote dominant (PP) portant deux allèles pleinement fonctionnels de synthèse pigmentaire", "Homozygote récessif (pp)", "Hémizygote"]],

  ["Who invented the grid-based graphical diagram used by geneticists to predict the outcome of specific crosses?",
    ["Reginald Punnett (English geneticist who devised the Punnett square diagram in 1905)", "Thomas Hunt Morgan", "William Bateson", "Walter Sutton"],
    "Qui a inventé le tableau graphique en grille utilisé par les généticiens pour prédire le résultat des croisements ?",
    ["Reginald Punnett (généticien britannique qui a conçu le diagramme de l'échiquier en 1905)", "Thomas Hunt Morgan", "William Bateson", "Walter Sutton"]],

  ["What historical biological dogma did Mendel's particulate theory of inheritance decisively disprove?",
    ["Blending inheritance", "Spontaneous generation of living organisms from decaying organic substances", "Vitalism in physiological chemistry", "Preformationism and homunculus theories"],
    "Quel dogme biologique historique la théorie particulaire de l'hérédité de Mendel a-t-elle réfuté de manière décisive ?",
    ["L'hérédité par mélange (mélange irréversible des fluides héréditaires)", "La génération spontanée d'organismes vivants à partir de matière organique inerte", "Le vitalisme en chimie physiologique", "Le préformisme et la théorie de l'homoncule"]],

  ["What is the term for alternative nucleotide sequence variants of the same gene situated at a specific chromosomal locus?",
    ["Alleles", "Chromatids comprising the duplicated arms of mitotic chromosomes prior to anaphase", "Centromeres", "Telomeres"],
    "Quel est le terme désignant les versions alternatives d'un même gène situées à un locus chromosomique précis ?",
    ["Les allèles", "Les chromatides formant les bras répliqués des chromosomes mitotiques avant l'anaphase", "Les centromères", "Les télomères"]],

  ["What term defines an individual carrying two identical alleles for a specific gene locus?",
    ["Homozygote", "Heterozygote carrying two distinct functional or non-functional sequence variants", "Hemizygote", "Heterokaryon"],
    "Quel terme définit un individu possédant deux allèles identiques pour un locus génétique donné ?",
    ["Un homozygote", "Un hétérozygote possédant deux variants alléliques fonctionnels ou non distincts", "Un hémizygote", "Un hétérocaryon"]],

  // 21-30: Law of Independent Assortment & Dihybrid Crosses
  ["What is Mendel's Second Law of Inheritance formally called?",
    ["The Law of Independent Assortment", "The Law of Allelic Non-Interference during gametogenesis", "The Law of Factorial Additivity", "The Law of Reciprocal Recombination"],
    "Comment nomme-t-on formellement la deuxième loi de l'hérédité de Mendel ?",
    ["La loi de ségrégation indépendante (assortiment indépendant des caractères)", "La loi de non-interférence allélique au cours de la gamétogenèse", "La loi de l'additivité factorielle", "La loi de recombinaison réciproque"]],

  ["What classic phenotypic ratio did Mendel observe in the F2 generation of a dihybrid cross involving two unlinked heterozygous genes?",
    ["A 9:3:3:1 ratio", "A 1:1:1:1 ratio representing the outcome of a dihybrid test cross with a homozygous recessive tester", "A 3:1 ratio", "A 12:3:1 ratio"],
    "Quel ratio phénotypique classique Mendel a-t-il observé en F2 lors d'un croisement dihybride entre deux gènes hétérozygotes non liés ?",
    ["Un ratio 9:3:3:1", "Un ratio 1:1:1:1 représentant le résultat d'un croisement-test dihybride avec un testeur récessif", "Un ratio 3:1", "Un ratio 12:3:1"]],

  ["In a dihybrid cross (AaBb x AaBb) with complete dominance and unlinked genes, what fraction of F2 offspring displays both recessive phenotypes (aabb)?",
    ["One-sixteenth (1/16)", "Three-sixteenths (3/16) representing the frequency of recombinant non-parental single-recessive phenotypes", "Nine-sixteenths (9/16)", "One-quarter (1/4)"],
    "Dans un croisement dihybride (AaBb x AaBb) à dominance complète sans liaison génétique, quelle fraction de la F2 exprime les deux phénotypes récessifs (aabb) ?",
    ["Un seizième (1/16)", "Trois seizièmes (3/16) représentant la fréquence des phénotypes recombinés récessifs simples", "Neuf seizièmes (9/16)", "Un quart (1/4)"]],

  ["What phenotypic ratio is produced by a dihybrid test cross between a double heterozygote (AaBb) and a double homozygous recessive (aabb)?",
    ["A 1:1:1:1 ratio", "A 9:3:3:1 ratio characteristic of an F2 dihybrid self-fertilization cross", "A 3:3:1:1 ratio", "A 1:2:1 ratio"],
    "Quel ratio phénotypique est produit par un test-cross dihybride entre un double hétérozygote (AaBb) et un double récessif (aabb) ?",
    ["Un ratio 1:1:1:1", "Un ratio 9:3:3:1 caractéristique de la descendance d'une autofécondation dihybride en F2", "Un ratio 3:3:1:1", "Un ratio 1:2:1"]],

  ["What probability rule states that the likelihood of two independent events occurring simultaneously is the product of their individual probabilities?",
    ["The product rule (rule of multiplication for joint independent probabilities: P(A and B) = P(A) x P(B))", "The sum rule (rule of addition)", "The binomial expansion theorem", "The Hardy-Weinberg equilibrium theorem"],
    "Quelle règle de probabilité énonce que la probabilité de survenue conjointe de deux événements indépendants est le produit de leurs probabilités respectives ?",
    ["La règle de multiplication (règle du produit pour deux événements indépendants: P(A et B) = P(A) x P(B))", "La règle d'addition (règle de la somme)", "Le théorème d'expansion binomiale", "Le théorème d'équilibre de Hardy-Weinberg"]],

  ["What probability rule is used to calculate the likelihood of an outcome that can occur via two mutually exclusive pathways?",
    ["The sum rule (rule of addition)", "The multiplication rule for sequential independent conditional probabilities", "Bayes' theorem of posterior inference", "The coefficient of coincidence"],
    "Quelle règle de probabilité utilise-t-on pour calculer la probabilité d'un résultat pouvant se produire par deux voies mutuellement exclusives ?",
    ["La règle d'addition (règle de la somme)", "La règle de multiplication des probabilités conditionnelles indépendantes séquentielles", "Le théorème de Bayes d'inférence a posteriori", "Le coefficient de coïncidence"]],

  ["What meiotic event provides the physical cytological mechanism underlying Mendel's law of independent assortment?",
    ["The random orientation of non-homologous chromosome pairs at the metaphase I plate", "The degradation of cohesin complexes along sister chromatids during mitotic anaphase", "The enzymatic ligation of Okazaki fragments in DNA replication", "The condensation of chromatin fibers into heterochromatin"],
    "Quel événement méiotique constitue le mécanisme cytologique physique de la loi de l'assortiment indépendant de Mendel ?",
    ["L'orientation aléatoire des paires de chromosomes homologues sur le plan équatorial en métaphase I", "La dégradation des cohésines le long des chromatides sœurs lors de l'anaphase mitotique", "La ligature enzymatique des fragments d'Okazaki lors de la réplication", "La condensation des fibres de chromatine en hétérochromatine"]],

  ["Under what physical condition does Mendel's law of independent assortment fail to predict offspring ratios?",
    ["When genes reside in close physical proximity on the same chromosome (genetic linkage)", "When genes are located on completely different non-homologous autosomes in the genome", "When an organism is maintained in a strictly homozygous diploid state", "When both alleles are codominant with equal expression levels"],
    "Dans quelle condition physique la loi de l'assortiment indépendant de Mendel échoue-t-elle à prédire les ratios de la descendance ?",
    ["Quand les gènes sont situés à proximité physique étroite sur le même chromosome (liaison génétique)", "Quand les gènes sont situés sur des autosomes non homologues totalement distincts", "Quand l'organisme est maintenu à l'état diploïde strictement homozygote", "Quand les deux allèles sont codominants avec un niveau d'expression identique"]],

  ["How many distinct gamete genotypes can an organism with genotype AaBbCc produce through independent assortment?",
    ["Eight distinct gamete genotypes (2^3)", "Sixteen distinct gametes produced following multiple rounds of meiotic crossing over", "Six distinct gametes", "Four distinct gametes"],
    "Combien de génotypes de gamètes distincts un organisme de génotype AaBbCc peut-il produire par assortiment indépendant ?",
    ["Huit génotypes de gamètes distincts (2^3)", "Seize génotypes de gamètes produits à la suite de crossing-over méiotiques multiples", "Six génotypes de gamètes", "Quatre génotypes de gamètes"]],

  ["What is the total number of distinct squares in a Punnett square modeling a trihybrid cross (AaBbCc x AaBbCc)?",
    ["A total of 64 squares", "A total of 16 squares representing the standard Punnett grid for a standard dihybrid cross", "A total of 256 squares", "A total of 32 squares"],
    "Quel est le nombre total de cases dans un échiquier de Punnett modélisant un croisement trihybride (AaBbCc x AaBbCc) ?",
    ["Un total de 64 cases", "Un total de 16 cases représentant la grille standard utilisée pour un croisement dihybride", "Un total de 256 cases", "Un total de 32 cases"]],

  // 31-40: Incomplete Dominance, Codominance, Multiple Alleles & Lethality
  ["What genetic phenomenon occurs when a heterozygous organism displays an intermediate phenotype blended between both homozygous phenotypes?",
    ["Incomplete dominance (partial dominance where heterozygotes show an intermediate blended phenotype)", "Codominance", "Complete recessiveness", "Overdominance (heterozygote advantage)"],
    "Quel phénomène génétique se produit lorsqu'un hétérozygote exprime un phénotype intermédiaire entre les deux phénotypes parentaux homozygotes ?",
    ["La dominance incomplète (dominance partielle où l'hétérozygote présente un phénotype intermédiaire)", "La codominance", "La récessivité complète", "La superdominance (avantage hétérozygote)"]],

  ["What classic plant model demonstrates incomplete dominance when true-breeding red-flowered and white-flowered strains produce pink F1 flowers?",
    ["Mirabilis jalapa (four o'clock plant)", "Antirrhinum majus or garden peas where flower color exhibits absolute Mendelian complete dominance", "Pisum sativum", "Zea mays"],
    "Quelle plante classique illustre la dominance incomplète lorsque des lignées pures à fleurs rouges et blanches produisent des fleurs roses en F1 ?",
    ["Mirabilis jalapa (la belle-de-nuit)", "Pisum sativum où la coloration florale obéit à une dominance mendélienne stricte", "Solanum tuberosum", "Triticum aestivum"]],

  ["What phenotypic ratio appears in the F2 generation of a monohybrid cross exhibiting incomplete dominance?",
    ["A 1:2:1 ratio (1 red : 2 pink : 1 white)", "A 3:1 ratio typical of complete dominance with an indistinguishable heterozygous phenotype", "A 9:3:3:1 ratio", "A 1:1 ratio"],
    "Quel ratio phénotypique apparaît dans la génération F2 d'un croisement monohybride présentant une dominance incomplète ?",
    ["Un ratio 1:2:1 (1 rouge : 2 roses : 1 blanc)", "Un ratio 3:1 typique de la dominance complète où l'hétérozygote est indifférenciable de l'homozygote", "Un ratio 9:3:3:1", "Un ratio 1:1"]],

  ["What genetic term describes the simultaneous, distinct expression of both alleles in a heterozygote without blending?",
    ["Codominance (both alleles simultaneously and distinctly expressed in the heterozygote without blending)", "Incomplete dominance", "Polygenic epistasis", "Variable expressivity"],
    "Quel terme génétique décrit l'expression conjointe et distincte des deux allèles chez un hétérozygote sans fusion phénotypique ?",
    ["La codominance (les deux allèles s'expriment simultanément et nettement chez l'hétérozygote sans fusion)", "La dominance incomplète", "L'épistasie polygénique", "L'expressivité variable"]],

  ["In the human ABO blood group system, what relationship exists between the I^A and I^B alleles?",
    ["They are codominant with each other and both dominant over the i allele", "The I^A allele is completely dominant over I^B while both are recessive to the null i allele", "They exhibit incomplete dominance producing an intermediate blood type", "They are duplicates residing at two distinct autosomal loci"],
    "Dans le système des groupes sanguins humains ABO, quelle relation régit les allèles I^A et I^B ?",
    ["Ils sont codominants entre eux et tous deux dominants sur l'allèle récessif i", "L'allèle I^A est dominant sur l'allèle I^B et tous deux sont récessifs devant l'allèle i", "Ils présentent une dominance incomplète produisant un agglutinogène intermédiaire", "Ils sont des duplications siégeant sur deux loci autosomiques distincts"]],

  ["What enzymatic activity is encoded by the I^A allele in the ABO blood group gene locus?",
    ["An alpha-1,3-N-acetylgalactosaminyltransferase", "An alpha-1,3-galactosyltransferase adding terminal D-galactose residues to the H substance", "A beta-glucuronidase hydrolyzing surface membrane lipids", "A neuraminidase removing sialic acid caps from erythrocyte glycoproteins"],
    "Quelle activité enzymatique est codée par l'allèle I^A du locus des groupes sanguins ABO ?",
    ["Une alpha-1,3-N-acétylgalactosaminyltransférase", "Une alpha-1,3-galactosyltransférase greffant un D-galactose terminal sur la substance H", "Une bêta-glucuronidase clivant les lipides de surface membranaires", "Une neuraminidase détachant les acides sialiques des glycoprotéines érythrocytaires"]],

  ["What phenotypic ratio is observed among surviving adult offspring in crosses between mice heterozygous for the lethal yellow coat allele (Ay/A x Ay/A)?",
    ["Two yellow to one agouti (2:1)", "Three yellow to one agouti (3:1) expected in a standard monohybrid cross with complete post-natal viability", "One yellow, two agouti, one albino (1:2:1)", "One yellow to one agouti (1:1)"],
    "Quel ratio phénotypique observe-t-on parmi la progéniture viable issue du croisement de souris hétérozygotes à pelage jaune léthal (Ay/A x Ay/A) ?",
    ["Deux jaunes pour un agouti (2:1)", "Trois jaunes pour un agouti (3:1) attendu lors d'un croisement monohybride classique sans mortalité in utero", "Un jaune, deux agoutis, un albinos (1:2:1)", "Un jaune pour un agouti (1:1)"]],

  ["What genetic metric describes the proportion of individuals carrying a particular genotype who actually manifest the associated phenotype?",
    ["Penetrance", "Expressivity reflecting the quantitative severity or qualitative range of phenotypic manifestation", "Heritability", "Pleiotropy"],
    "Quel paramètre génétique désigne la proportion d'individus porteurs d'un génotype donné qui expriment effectivement le phénotype associé ?",
    ["La pénétrance", "L'expressivité qui quantifie le degré ou la sévérité de la manifestation phénotypique", "L'héritabilité", "La pléiotropie"]],

  ["What term defines the variable degree or severity with which a specific genotype is manifested among individuals exhibiting the phenotype?",
    ["Expressivity", "Penetrance measuring the binary all-or-none statistical frequency of phenotypic manifestation", "Epistasis", "Anticipation"],
    "Quel terme définit la variabilité d'intensité ou de sévérité avec laquelle un génotype donné se manifeste chez les individus atteints ?",
    ["L'expressivité", "La pénétrance mesurant la proportion statistique tout-ou-rien d'expression du phénotype", "L'épistasie", "L'anticipation"]],

  ["What term designates an environmentally induced non-hereditary phenotype that closely resembles a phenotype caused by a specific genetic mutation?",
    ["A phenocopy", "A pleiotropy arising from widespread biochemical disruption caused by a single mutant enzyme", "A heteroplasmy", "A genocopy"],
    "Quel terme désigne une modification phénotypique induite par l'environnement qui simule fidèlement le phénotype causé par une mutation génétique ?",
    ["Une phénocopie", "Une pléiotropie résultant de perturbations biochimiques disséminées induites par une enzyme", "Une hétéroplasmie", "Une génocopie"]],

  // 41-50: Gene Interactions: Epistasis & Pleiotropy
  ["What genetic phenomenon occurs when the phenotypic expression of an allele at one gene locus masks or modifies alleles at a separate locus?",
    ["Epistasis (where an allele at one gene locus alters or completely masks phenotypic expression at another locus)", "Pleiotropy", "Dominance between alleles at a single locus", "Polyploidy"],
    "Quel phénomène génétique se produit lorsque l'expression phénotypique d'un allèle à un locus masque ou modifie l'expression d'un autre locus ?",
    ["L'épistasie (l'allèle d'un locus masque ou altère complètement l'expression phénotypique d'un second locus)", "La pléiotropie", "La dominance intralocus entre deux allèles", "La polyploïdie"]],

  ["What modified dihybrid phenotypic ratio characterizes recessive epistasis, famously illustrated by Labrador retriever coat color determination?",
    ["A 9:3:4 ratio (black : brown : yellow)", "A 12:3:1 ratio characteristic of dominant epistasis in summer squash fruit pigmentation", "A 9:7 ratio", "A 15:1 ratio"],
    "Quel ratio phénotypique dihybride modifié caractérise l'épistasie récessive, illustrée par la robe des chiens Labrador ?",
    ["Un ratio 9:3:4 (noir : chocolat : sable/jaune)", "Un ratio 12:3:1 caractéristique de l'épistasie dominante observée pour la couleur des courges d'été", "Un ratio 9:7", "Un ratio 15:1"]],

  ["In Labrador retriever coat genetics, what gene locus exhibits recessive epistasis over the black/brown eumelanin locus (B/b)?",
    ["The E/e locus (melanocortin 1 receptor, MC1R) governing pigment deposition in hair shafts", "The agouti signaling protein locus controlling the temporal switch between pigment polymers", "The tyrosinase albino locus", "The piebald spotting locus"],
    "Chez le retriever du Labrador, quel locus exerce une épistasie récessive sur le locus eumélanique noir/chocolat (B/b) ?",
    ["Le locus E/e (récepteur MC1R) contrôlant le dépôt du pigment dans la tige du poil", "Le locus agouti régissant la bascule temporelle entre la synthèse d'eumélanine et de phéomélanine", "Le locus albinos de la tyrosinase", "Le locus panaché piebald"]],

  ["What phenotypic ratio in an F2 dihybrid cross indicates duplicate recessive epistasis (complementary gene interaction)?",
    ["A 9:7 ratio", "A 9:3:3:1 ratio typical of independent assortment without epistatic enzymatic interactions", "A 15:1 ratio", "A 13:3 ratio"],
    "Quel ratio phénotypique en F2 dihybride signale une épistasie récessive double (gènes complémentaires) ?",
    ["Un ratio 9:7", "Un ratio 9:3:3:1 typique de l'assortiment indépendant sans interactions biochimiques épistatiques", "Un ratio 15:1", "Un ratio 13:3"]],

  ["What classic example of duplicate recessive epistasis (9:7 ratio) was documented by William Bateson and Reginald Punnett in 1906?",
    ["Purple vs white flower color in sweet peas (Lathyrus odoratus)", "Comb morphology in domestic fowl governed by walnut, rose, pea, and single comb alleles", "Seed capsule shape in shepherd's purse (Capsella bursa-pastoris)", "Coat color in domestic mice"],
    "Quel exemple classique d'épistasie récessive double (ratio 9:7) a été documenté par Bateson et Punnett en 1906 ?",
    ["La coloration pourpre ou blanche des fleurs chez le pois de senteur (Lathyrus odoratus)", "La crête des poules régie par les allèles crête en rose, crête en pois et crête simple", "La forme des capsules de graines chez la bourse-à-pasteur (Capsella bursa-pastoris)", "La coloration du pelage chez la souris"]],

  ["What genetic phenomenon occurs when a single gene mutation produces multiple seemingly unrelated phenotypic effects across diverse organ systems?",
    ["Pleiotropy (a single gene mutation producing diverse and multiple seemingly unrelated phenotypic effects)", "Polygenic inheritance", "Genetic heterogeneity", "Variable expressivity"],
    "Quel phénomène génétique se produit lorsqu'une seule mutation génétique provoque de multiples effets phénotypiques disparates dans divers organes ?",
    ["La pléiotropie (une seule mutation génétique provoquant des manifestations phénotypiques multiples et variées)", "L'hérédité polygénique", "L'hétérogénéité génétique", "L'expressivité variable"]],

  ["Which human disorder exemplifies pleiotropy due to a point mutation in the fibrillin-1 (FBN1) gene causing skeletal, ocular, and cardiovascular anomalies?",
    ["Marfan syndrome", "Huntington's chorea caused by unstable polyglutamine tract expansions in huntingtin", "Achondroplasia", "Cystic fibrosis"],
    "Quelle maladie humaine illustre la pléiotropie par une mutation du gène de la fibrilline-1 (FBN1) touchant le squelette, les yeux et le cœur ?",
    ["Le syndrome de Marfan", "La chorée de Huntington causée par l'expansion instable de triplets CAG dans la huntingtine", "L'achondroplasie", "La mucoviscidose"]],

  ["What human autosomal recessive disease displays pleiotropy where phenylalanine hydroxylase deficiency causes cognitive deficits, hypopigmentation, and a mousy odor?",
    ["Phenylketonuria (PKU)", "Alkaptonuria resulting from homogentisate 1,2-dioxygenase deficiency causing dark urine", "Tay-Sachs disease", "Galactosemia"],
    "Quelle maladie autosomique récessive humaine illustre la pléiotropie lorsqu'un déficit en phénylalanine hydroxylase entraîne retard mental et hypopigmentation ?",
    ["La phénylcétonurie (PCU)", "L'alcaptonurie due au déficit en homogentisate 1,2-dioxygénase causant une urine foncée", "La maladie de Tay-Sachs", "La galactosémie congénitale"]],

  ["What term defines complex phenotypic traits, such as human height or skin color, that are governed by the cumulative effects of multiple distinct genes?",
    ["Polygenic (quantitative) traits", "Pleiotropic traits arising from wide systemic actions of an individual catalytic enzyme", "Epistatic monogenic traits", "Sex-linked traits"],
    "Quel terme définit les traits phénotypiques continus, comme la taille humaine ou la pigmentation cutanée, régis par l'effet cumulatif de multiples gènes ?",
    ["Les caractères polygéniques (ou quantitatifs)", "Les traits pléiotropiques résultant des ramifications systémiques d'une seule enzyme", "Les caractères monogéniques épistatiques", "Les traits liés au sexe"]],

  ["What bell-shaped statistical curve typically describes the population distribution of polygenic quantitative traits?",
    ["A Gaussian (normal) distribution", "A Poisson distribution characterizing rare sporadic stochastic events in large cohorts", "A bimodal distribution", "An exponential decay distribution"],
    "Quelle courbe statistique en cloche décrit typiquement la distribution d'un trait quantitatif polygénique au sein d'une population ?",
    ["Une distribution gaussienne (normale)", "Une distribution de Poisson caractérisant les événements stochastiques rares dans une cohorte", "Une distribution bimodale", "Une distribution exponentielle"]],

  // 51-65: Chromosomal Basis of Inheritance & Sex Linkage
  ["Which two scientists independently proposed the Chromosome Theory of Inheritance in 1902-1903?",
    ["Walter Sutton and Theodor Boveri (the Sutton-Boveri chromosome theory of inheritance, 1902-1903)", "James Watson and Francis Crick", "Thomas Hunt Morgan and Alfred Sturtevant", "William Bateson and Wilhelm Johannsen"],
    "Quels sont les deux scientifiques qui ont proposé indépendamment la théorie chromosomique de l'hérédité en 1902-1903 ?",
    ["Walter Sutton et Theodor Boveri (théorie chromosomique de l'hérédité de Sutton-Boveri, 1902-1903)", "James Watson et Francis Crick", "Thomas Hunt Morgan et Alfred Sturtevant", "William Bateson et Wilhelm Johannsen"]],

  ["Which model organism did Thomas Hunt Morgan adopt in 1908 at Columbia University's famed Fly Room?",
    ["Drosophila melanogaster (the common fruit fly, offering short generation times and prolific offspring)", "Caenorhabditis elegans", "Neurospora crassa (red bread mold)", "Mus musculus (house mouse)"],
    "Quel organisme modèle Thomas Hunt Morgan a-t-il adopté en 1908 dans sa célèbre « Fly Room » de l'université Columbia ?",
    ["Drosophila melanogaster (la mouche du vinaigre, offrant un cycle de vie court et une descendance féconde)", "Caenorhabditis elegans", "Neurospora crassa (la moisissure rouge du pain)", "Mus musculus (la souris domestique)"]],

  ["What spontaneous mutant phenotype discovered by Morgan in 1910 provided the first direct experimental proof of sex-linked inheritance?",
    ["White-eyed male fly (w mutant)", "Vestigial-winged fly bearing severely truncated non-functional flight appendages", "Yellow body cuticle mutant", "Bar eye duplication mutant"],
    "Quel mutant spontané découvert par Morgan en 1910 a fourni la première démonstration expérimentale de l'hérédité liée au sexe ?",
    ["Le mâle aux yeux blancs (mutant white)", "La drosophile aux ailes vestigiales présentant des moignons alaires non fonctionnels", "Le mutant au corps jaune (yellow)", "Le mutant aux yeux réduits (Bar)"]],

  ["In mammalian sex determination, what master regulatory gene on the Y chromosome initiates testicular differentiation?",
    ["The SRY gene (Sex-determining Region Y)", "The DAX1 gene on the X chromosome antagonizing male gonadal development programs", "The SOX9 gene located on autosome 17", "The androgen receptor (AR) gene"],
    "Dans la détermination du sexe chez les mammifères, quel gène clé situé sur le chromosome Y enclenche la différenciation testiculaire ?",
    ["Le gène SRY (Sex-determining Region Y)", "Le gène DAX1 porté par le chromosome X régulant négativement la différenciation mâle", "Le gène SOX9 situé sur l'autosome 17", "Le gène du récepteur aux androgènes (AR)"]],

  ["What chromosomal sex-determination system operates in birds, butterflies, and certain reptiles where the female is the heterogametic sex?",
    ["The ZW sex-determination system (females are ZW, males are ZZ)", "The XY system where mammalian males represent the heterogametic sex producing two gamete classes", "The X0 sex-determination system", "The haplodiploid system"],
    "Quel système de détermination chromosomique du sexe fonctionne chez les oiseaux et lépidoptères où la femelle est le sexe hétérogamétique ?",
    ["Le système ZW (femelles ZW, mâles ZZ)", "Le système XY où les mâles de mammifères représentent le sexe hétérogamétique", "Le système X0", "Le système haplodiploïde"]],

  ["In an X-linked recessive disorder such as hemophilia A, what proportion of sons born to a carrier mother (X^A X^a) will inherit the condition?",
    ["Fifty percent of sons (50%)", "One hundred percent of sons (100%) who invariably inherit the mutant maternal X chromosome and express the trait", "Twenty-five percent of sons (25%)", "Zero percent of sons (0%)"],
    "Pour une maladie récessive liée à l'X comme l'hémophilie A, quelle proportion des fils d'une mère conductrice (X^A X^a) développera l'affection ?",
    ["Cinquante pour cent des fils (50 %)", "Cent pour cent des fils (100 %) qui héritent invariablement du chromosome X maternel muté", "Vingt-cinq pour cent des fils (25 %)", "Zéro pour cent des fils (0 %)"]],

  ["Why are males far more frequently affected by X-linked recessive disorders than females?",
    ["Males are hemizygous for the X chromosome with no homologous allele to compensate for a deleterious mutation", "Males experience accelerated transcriptional rates of X-linked chromatin in non-gonadal tissues", "The Y chromosome actively silences DNA repair enzymes during post-meiotic maturation", "Spermatogenesis introduces higher rates of transversion point mutations"],
    "Pourquoi les hommes sont-ils bien plus fréquemment touchés par les maladies récessives liées au chromosome X que les femmes ?",
    ["Les hommes sont hémizygotes pour l'X et ne possèdent pas de second allèle pour compenser la mutation", "Les hommes subissent un taux de transcription accéléré sur la chromatine de l'X", "Le chromosome Y inactive les complexes de réparation de l'ADN lors de la méiose", "La spermatogenèse génère des taux considérablement accrus de transversions"]],

  ["What genetic term describes the inheritance pattern where an affected father transmits an X-linked trait to his carrier daughters, who then pass it to their affected sons?",
    ["Criss-cross inheritance", "Holandric inheritance restricted strictly to direct patrilineal male-to-male transmission", "Matroclinous maternal cytoplasmic inheritance", "Pseudosomal inheritance"],
    "Quel terme génétique décrit le mode de transmission où un père affecté transmet une tare liée à l'X à ses filles conductrices, qui la transmettent à leurs fils ?",
    ["L'hérédité en quinconce (criss-cross inheritance)", "L'hérédité holandrique strictement cantonnée à la descendance mâle de père en fils", "L'hérédité matrocline cytoplasmique", "L'hérédité pseudoautosomique"]],

  ["What human X-linked muscular dystrophy results from frameshift or nonsense mutations in the largest known human gene?",
    ["Duchenne muscular dystrophy (DMD)", "Becker muscular dystrophy preserving a partially functional shortened dystrophin protein", "Myotonic dystrophy type 1", "Emery-Dreifuss muscular dystrophy"],
    "Quelle myopathie humaine liée au chromosome X résulte de mutations tronquantes dans le plus long gène du génome humain ?",
    ["La myopathie de Duchenne (DMD)", "La myopathie de Becker conservant une dystrophine tronquée partiellement active", "La dystrophie myotonique de type 1", "La dystrophie musculaire d'Emery-Dreifuss"]],

  ["Who formulated the hypothesis of dosage compensation via random X-chromosome inactivation in female mammalian somatic cells?",
    ["Mary Lyon (Lyonization)", "Barbara McClintock through her pioneering discoveries of mobile transposable elements in maize", "Nettie Stevens", "Rosalind Franklin"],
    "Qui a formulé l'hypothèse de la compensation de dose par inactivation aléatoire d'un chromosome X chez les femelles de mammifères ?",
    ["Mary Lyon (lyonisation)", "Barbara McClintock grâce à ses découvertes sur les éléments transposables chez le maïs", "Nettie Stevens", "Rosalind Franklin"]],

  ["What dense, heterochromatic microscopic structure represents the transcriptionally silenced X chromosome in mammalian female somatic cell nuclei?",
    ["A Barr body (condensed, facultatively heterochromatic silenced X chromosome against the nuclear envelope)", "A Cajal body", "A nucleolus organizer region", "A lampbrush chromosome"],
    "Quelle structure microscopique hétérochromatique dense représente le chromosome X inactivé dans le noyau des cellules femelles de mammifères ?",
    ["Le corpuscule de Barr (masse d'hétérochromatine facultative plaquée contre l'enveloppe nucléaire)", "Le corps de Cajal", "La région organisatrice nucléolaire", "Le chromosome en écouvillon"]],

  ["What long non-coding RNA (lncRNA) is expressed exclusively from the inactive X chromosome to initiate transcriptional silencing?",
    ["XIST (X-inactive specific transcript)", "TSIX long non-coding RNA transcribed antisense to antagonize and prevent silencing", "HOTAIR lncRNA", "MALAT1 lncRNA"],
    "Quel long ARN non codant (lncARN) est transcrit exclusivement par le chromosome X inactif pour déclencher son extinction transcriptionnelle ?",
    ["XIST (X-inactive specific transcript)", "TSIX transcrit en sens inverse pour antagoniser l'extinction sur le chromosome actif", "L'ARN non codant HOTAIR", "L'ARN nucléaire MALAT1"]],

  ["Why are calico and tortoiseshell coat patterns in domestic cats almost exclusively observed in females?",
    ["The fur pigmentation gene is X-linked, and random X-inactivation generates orange and black somatic cell clones in heterozygotes", "Testosterone directly downregulates the transcription of follicular pigment deposition enzymes", "The Y chromosome carries an epistatic repressor of follicular pigment formation", "Calico coloration requires two distinct paternal Y chromosomes"],
    "Pourquoi la robe calico (écaille de tortue tricolore) des chats domestiques est-elle observée presque exclusivement chez les femelles ?",
    ["Le gène de coloration est lié à l'X et l'inactivation aléatoire crée une mosaïque clonale noire et rousse", "La testostérone inhibe la transcription des enzymes de dépôt pigmentaire des mélanocytes", "Le chromosome Y porte un répresseur épistatique de la mélanogenèse folliculaire", "Le patron tricolore requiert la présence conjointe de deux chromosomes Y"]],

  ["What term defines traits encoded by genes situated strictly on the non-recombining portion of the Y chromosome?",
    ["Holandric (Y-linked) traits", "Sex-influenced traits whose dominance relationships flip depending on ambient sex hormones", "Sex-limited traits", "Pseudoautosomal traits"],
    "Quel terme qualifie les caractères déterminés par des gènes situés exclusivement sur la région spécifique du chromosome Y ?",
    ["Les caractères holandriques (liés à l'Y)", "Les caractères influencés par le sexe dont la dominance s'inverse selon le statut hormonal", "Les caractères limités à un sexe", "Les caractères pseudoautosomiques"]],

  ["What homologous regions located at the tips of the X and Y chromosomes allow them to pair and cross over during male meiosis?",
    ["Pseudoautosomal regions (PAR1 and PAR2)", "Centromeric alpha-satellite arrays anchoring the kinetochore protein machinery", "Subtelomeric retrotransposon clusters", "Heterochromatic satIII arrays"],
    "Quelles régions homologues situées aux extrémités des chromosomes X et Y leur permettent de s'apparier et d'échanger du matériel en méiose mâle ?",
    ["Les régions pseudoautosomiques (PAR1 et PAR2)", "Les blocs hétérochromatiques centromériques d'alpha-satellites ancrant le kinétochore", "Les télomères terminaux", "Les séquences microsatellites d'hétérochromatine péri-centromérique"]],

  // 66-75: Genetic Linkage, Recombination & Gene Mapping
  ["Who constructed the world's very first genetic linkage map in 1913 as an undergraduate student in Morgan's lab?",
    ["Alfred Sturtevant (constructing the first six-gene linkage map on the Drosophila X chromosome in 1913)", "Hermann Joseph Muller", "George Beadle", "Edward Tatum"],
    "Qui a dressé la toute première carte génétique de liaison en 1913 alors qu'il était étudiant dans le laboratoire de Morgan ?",
    ["Alfred Sturtevant (dressant la première carte de six gènes liés sur le chromosome X de la drosophile en 1913)", "Hermann Joseph Muller", "George Beadle", "Edward Tatum"]],

  ["What physical unit of genetic map distance corresponds to a one percent recombination frequency between two gene loci?",
    ["A centimorgan (cM, or map unit)", "A base pair (bp) representing physical internucleotide phosphodiester distance", "A kilobase (kb)", "An angstrom (Å)"],
    "Quelle unité de distance sur une carte génétique correspond à une fréquence de recombinaison de un pour cent entre deux loci ?",
    ["Le centimorgan (cM ou unité de carte)", "La paire de bases (pb) mesurant l'intervalle physique internucléotidique sur l'ADN", "Le kilobase (kb)", "L'angström (Å)"]],

  ["During which substage of meiotic prophase I do homologous non-sister chromatids undergo reciprocal genetic crossing over?",
    ["Pachytene (pachynema)", "Diplotene during which desynapsis leaves chiasmata visible between bivalent arms", "Leptotene", "Zygotene"],
    "Au cours de quelle sous-phase de la prophase I de méiose les chromatides non-sœurs homologues réalisent-elles le crossing-over ?",
    ["Le pachytène", "Le diplotène au cours duquel la désynapsis laisse apparaître les chiasmas sur les bivalents", "Le leptotène", "Le zygotène"]],

  ["What is the theoretical maximum recombination frequency detectable between two genes situated on the same chromosome in standard linkage crosses?",
    ["Fifty percent (50%, indistinguishable from independent assortment)", "One hundred percent (100%) resulting from obligatory crossing over across all four meiotic chromatids simultaneously", "Seventy-five percent (75%)", "Twenty-five percent (25%)"],
    "Quelle est la fréquence maximale théorique de recombinaison mesurable entre deux gènes d'un même chromosome lors d'un croisement ?",
    ["Cinquante pour cent (50 %, valeur indiscernable de la ségrégation indépendante)", "Cent pour cent (100 %) résultant d'échanges réciproques obligatoires sur les quatre chromatides du bivalent", "Soixante-quinze pour cent (75 %)", "Vingt-cinq pour cent (25 %)"]],

  ["In a three-point test cross involving three linked genes, which phenotypic class of offspring occurs with the lowest frequency?",
    ["The double-crossover class", "The non-recombinant parental class which preserves intact maternal and paternal chromosomes", "The single-crossover class between genes 1 and 2", "The single-crossover class between genes 2 and 3"],
    "Dans un croisement-test à trois points pour trois gènes liés, quelle classe phénotypique de descendants présente la plus faible fréquence ?",
    ["La classe issue d'un double crossing-over", "La classe parentale non recombinée préservant intacte l'association alléliques parentale", "La classe issue d'un simple crossing-over entre les loci 1 et 2", "La classe issue d'un simple crossing-over entre les loci 2 et 3"]],

  ["How is the coefficient of coincidence (c.o.c.) calculated in genetic linkage mapping experiments?",
    ["Observed double crossovers divided by expected double crossovers (coefficient of coincidence, c.o.c.)", "Expected double crossovers divided by total offspring count", "Recombination frequency multiplied by total progeny size", "Single crossovers divided by double crossovers"],
    "Comment calcule-t-on le coefficient de coïncidence dans les analyses de liaison génétique chez les eucaryotes ?",
    ["Nombre de doubles crossing-over observés divisé par le nombre théorique attendu (coefficient de coïncidence)", "Nombre de doubles crossing-over attendus divisé par le nombre total de descendants", "Fréquence de recombinaison multipliée par la taille de la fratrie", "Nombre de simples crossing-over divisé par les doubles crossing-over"]],

  ["What genetic phenomenon describes the physical suppression of a second crossing over event in the vicinity of an existing crossover?",
    ["Chromosomal interference (I = 1 - c.o.c.)", "Negative epistasis reducing the fitness of double mutant recombinant haploid gametes", "Meiotic drive biasing gametic transmission", "Centromeric suppression"],
    "Quel terme désigne la réduction de probabilité de survenue d'un second crossing-over au voisinage immédiat d'un premier ?",
    ["L'interférence chromosomique (I = 1 - c.o.c.)", "L'épistasie négative altérant la viabilité des recombinants diploïdes", "La dérive méiotique biaisant la ségrégation", "La suppression centromérique"]],

  ["What microscopically visible X-shaped cytological junctions mark physical crossover sites between homologous chromatids during diplotene?",
    ["Chiasmata", "Kinetochores serving as multiprotein complexes assembling on centromeric alpha-satellite DNA", "Synaptonemal complexes", "Spindle pole centrosomes"],
    "Quelles jonctions en X observables au microscope marquent les sites physiques d'enjambement entre chromatides au diplotène ?",
    ["Les chiasmas", "Les kinétochores servant de plateformes d'assemblage protéique sur l'ADN centromérique", "Les complexes synaptonémaux", "Les centrosomes des pôles fusoriaux"]],

  ["If two linked genes A and B exhibit a recombination frequency of 14%, how far apart are they on a genetic linkage map?",
    ["Fourteen centimorgans (14 cM)", "Twenty-eight centimorgans (28 cM) calculated after adjusting for reciprocal single-crossover gametes", "Seven centimorgans (7 cM)", "Zero point fourteen base pairs (0.14 bp)"],
    "Si deux gènes liés A et B présentent une fréquence de recombinaison de 14 %, quelle est leur distance sur la carte génétique ?",
    ["Quatorze centimorgans (14 cM)", "Vingt-huit centimorgans (28 cM) calculés après correction des gamètes issus d'échanges simples", "Sept centimorgans (7 cM)", "Zéro virgule quatorze paire de bases (0,14 pb)"]],

  ["Which linkage phase configuration describes an individual whose homologous chromosomes carry both dominant alleles together on one homolog (AB/ab)?",
    ["Coupling (cis configuration)", "Repulsion (trans configuration) where dominant and recessive alleles reside on alternate homologs", "Hemizygous configuration", "Syntenic inversion configuration"],
    "Quelle configuration de phase de liaison qualifie un individu portant les deux allèles dominants sur le même chromosome homologue (AB/ab) ?",
    ["En couplage (configuration cis)", "En répulsion (configuration trans) où les allèles dominants sont séparés sur les deux homologues", "En configuration hémizygote", "En configuration d'inversion synténique"]],

  // 76-85: Pedigree Analysis, Human Heredity & Non-Mendelian Extensions
  ["In standard medical genetic pedigrees, what geometric shapes designate unaffected males and females, respectively?",
    ["Squares represent males and circles represent females", "Circles represent males and squares represent females across all clinical genetic charts", "Diamonds represent males and ovals represent females", "Triangles represent males and hexagons represent females"],
    "Dans les arbres généalogiques médicaux standards, quelles formes géométriques désignent respectivement les hommes et les femmes sains ?",
    ["Les carrés désignent les hommes et les cercles les femmes", "Les cercles désignent les hommes et les carrés les femmes sur toutes les chartes cliniques", "Les losanges désignent les hommes et les ovales les femmes", "Les triangles désignent les hommes et les hexagones les femmes"]],

  ["What does a double horizontal line connecting a male and a female symbolize in a clinical genetic pedigree?",
    ["A consanguineous union (mating between biological relatives)", "A marriage that produced dizygotic non-identical twin offspring", "A divorced or legally separated couple", "A union where both partners carry balanced translocations"],
    "Que symbolise une double ligne horizontale reliant un homme et une femme dans un arbre généalogique médical ?",
    ["Une union consanguine (croisement entre apparentés biologiques)", "Un mariage ayant donné naissance à des jumeaux dizygotes non identiques", "Un couple divorcé ou séparé", "Une union dont les deux conjoints portent une translocation équilibrée"]],

  ["What hallmark inheritance pattern in human pedigrees features affected individuals in every generation without skipping, affecting both sexes equally?",
    ["Autosomal dominant inheritance (e.g., Huntington disease)", "Autosomal recessive inheritance characterized by transmission from unaffected carrier parents", "X-linked recessive inheritance", "Mitochondrial maternal transmission"],
    "Quel mode de transmission génétique se caractérise par des sujets atteints à chaque génération sans saut, touchant hommes et femmes avec égale fréquence ?",
    ["L'hérédité autosomique dominante (ex. chorée de Huntington)", "L'hérédité autosomique récessive caractérisée par des parents hétérozygotes sains", "L'hérédité récessive liée au chromosome X", "La transmission maternelle mitochondriale"]],

  ["What is the recurrence risk for the offspring of two unaffected carrier parents (heterozygotes) for an autosomal recessive condition like cystic fibrosis?",
    ["Twenty-five percent (25%, or 1 in 4 chance)", "Fifty percent (50%) representing the probability of inheriting at least one mutant carrier allele", "Seventy-five percent (75%)", "Zero percent (0%)"],
    "Quel est le risque de récurrence chez un enfant dont les deux parents sont conducteurs sains d'une maladie autosomique récessive comme la mucoviscidose ?",
    ["Vingt-cinq pour cent (25 %, soit 1 risque sur 4)", "Cinquante pour cent (50 %) représentant la probabilité d'hériter d'au moins un allèle muté", "Soixante-quinze pour cent (75 %)", "Zéro pour cent (0 %)"]],

  ["What non-Mendelian inheritance pattern is transmitted exclusively through the maternal lineage to all offspring of an affected mother?",
    ["Mitochondrial inheritance", "Autosomal dominant inheritance with high incomplete penetrance across successive sibships", "X-linked dominant inheritance", "Holandric transmission"],
    "Quel mode de transmission non mendélien est transmis exclusivement par la lignée maternelle à tous les enfants d'une femme atteinte ?",
    ["L'hérédité mitochondriale", "L'hérédité autosomique dominante à pénétrance incomplète dans les fratries", "L'hérédité dominante liée au chromosome X", "L'hérédité holandrique"]],

  ["What genetic phenomenon describes the progressive increase in severity or earlier age of disease onset across successive generations due to repeat expansions?",
    ["Genetic anticipation (earlier age of onset and increasing symptom severity in successive generations)", "Epigenetic imprinting", "Mosaicism resulting from mitotic somatic mutations", "Pseudodominance"],
    "Quel phénomène génétique décrit l'aggravation ou la survenue plus précoce d'une affection au fil des générations par expansion de triplets répétés ?",
    ["L'anticipation génétique (survenue plus précoce et sévérité accrue des symptômes au fil des générations)", "L'empreinte épigénétique", "Le mosaïcisme somatique post-zygotique", "La pseudodominance"]],

  ["Which neurological disease is caused by an expanded CAG trinucleotide repeat tract encoding an elongated polyglutamine stretch in huntingtin?",
    ["Huntington's disease", "Fragile X syndrome caused by CGG repeat expansion in the 5' untranslated region of FMR1", "Friedreich's ataxia caused by intronic GAA expansion", "Spinocerebellar ataxia type 6"],
    "Quelle maladie neurologique est causée par l'expansion de répétitions trinucléotidiques CAG codant un segment polyglutamine dans la huntingtine ?",
    ["La maladie de Huntington", "Le syndrome de l'X fragile causé par une expansion de triplets CGG dans le gène FMR1", "L'ataxie de Friedreich causée par des répétitions introniques GAA", "L'ataxie spinocérébelleuse de type 6"]],

  ["What epigenetic mechanism causes certain genes to be expressed from only one allele depending on whether it was inherited from the father or mother?",
    ["Genomic imprinting", "Random X-chromosome inactivation during early blastocyst development", "Maternal effect inheritance", "Paramutation"],
    "Quel mécanisme épigénétique entraîne l'expression exclusive d'un seul allèle en fonction de son origine parentale paternelle ou maternelle ?",
    ["L'empreinte génomique parentale", "L'inactivation aléatoire du chromosome X lors du développement précoce du blastocyste", "L'hérédité à effet maternel", "La paramutation"]],

  ["What two distinct congenital syndromes can result from a microdeletion of chromosome 15q11-q13, depending on whether it is inherited paternally or maternally?",
    ["Prader-Willi syndrome (paternal deletion) and Angelman syndrome (maternal deletion)", "Down syndrome and Turner syndrome arising from distinct meiotic non-disjunction errors", "Williams syndrome and DiGeorge syndrome", "Cri-du-chat syndrome and Wolf-Hirschhorn syndrome"],
    "Quels sont les deux syndromes distincts qui résultent d'une microdélétion en 15q11-q13 selon qu'elle est transmise par le père ou par la mère ?",
    ["Le syndrome de Prader-Willi (délétion paternelle) et le syndrome d'Angelman (délétion maternelle)", "Le syndrome de Down et le syndrome de Turner issus d'erreurs de non-disjonction méiotique", "Le syndrome de Williams et le syndrome de DiGeorge", "Le syndrome du cri du chat et le syndrome de Wolf-Hirschhorn"]],

  ["What condition occurs when an individual inherits both copies of a homologous chromosome pair from the same parent rather than one from each?",
    ["Uniparental disomy (UPD)", "Robertsonian translocation involving centric fusion of two acrocentric chromosomes", "Aneuploid monosomy", "Polyploid endoreduplication"],
    "Quelle anomalie survient lorsqu'un individu hérite des deux exemplaires d'un chromosome homologue du même parent au lieu d'un de chaque ?",
    ["L'isodisomie ou hétérodisomie uniparentale (UPD)", "La translocation robertsonienne associant la fusion de deux chromosomes acrocentriques", "La monosomie aneuploïde", "L'endoreduplication polyploïde"]],

  // 86-95: Population Genetics Foundations, Hardy-Weinberg & Rediscovery
  ["In what year did Hugo de Vries, Carl Correns, and Erich von Tschermak independently rediscover Gregor Mendel's forgotten principles of heredity?",
    ["In the year 1900", "In the year 1865 when Mendel originally presented his paper to the Natural History Society of Brünn", "In the year 1910 when Morgan published fly linkage data", "In the year 1953"],
    "En quelle année Hugo de Vries, Carl Correns et Erich von Tschermak ont-ils redécouvert indépendamment les lois de Mendel ?",
    ["En l'an 1900", "En l'an 1865 quand Mendel a présenté ses travaux à la Société d'histoire naturelle de Brünn", "En l'an 1910 lorsque Morgan a publié ses données de liaison", "En l'an 1953"]],

  ["Which English geneticist coined the scientific terms genetics (1905), allele, homozygote, and heterozygote?",
    ["William Bateson", "Wilhelm Johannsen who introduced the terms gene, genotype, and phenotype in 1909", "Francis Galton", "Ronald Fisher"],
    "Quel biologiste britannique a forgé les termes scientifiques « génétique » (1905), « allèle », « homozygote » et « hétérozygote » ?",
    ["William Bateson", "Wilhelm Johannsen qui a introduit les notions de gène, génotype et phénotype en 1909", "Francis Galton", "Ronald Fisher"]],

  ["Which Danish botanist coined the foundational biological terms gene, genotype, and phenotype in 1909?",
    ["Wilhelm Johannsen", "Hugo de Vries who proposed the mutation theory of evolution based on Oenothera", "Carl Correns", "Theodor Boveri"],
    "Quel botaniste danois a forgé les termes biologiques fondamentaux « gène », « génotype » et « phénotype » en 1909 ?",
    ["Wilhelm Johannsen", "Hugo de Vries qui a proposé la théorie des mutations à partir d'Oenothera lamarckiana", "Carl Correns", "Theodor Boveri"]],

  ["What fundamental equation expresses genotype frequencies in an ideal non-evolving diploid population under Hardy-Weinberg equilibrium?",
    ["The equation p^2 + 2pq + q^2 = 1", "The relationship p + q = 2pq relating homozygous and heterozygous allelic frequencies", "The expansion p^3 + 3p^2q + 3pq^2 + q^3 = 1", "The equation (p - q)^2 = 1"],
    "Quelle équation fondamentale relie les fréquences génotypiques dans une population idéale selon l'équilibre de Hardy-Weinberg ?",
    ["L'équation p^2 + 2pq + q^2 = 1", "La formule p + q = 2pq reliant les proportions d'allèles sauvages et variants", "Le développement p^3 + 3p^2q + 3pq^2 + q^3 = 1", "L'expression (p - q)^2 = 1"]],

  ["In the Hardy-Weinberg equation, what genotype frequency is represented by the term 2pq?",
    ["The frequency of heterozygous individuals (Aa)", "The frequency of homozygous dominant individuals (AA) in the breeding gene pool", "The frequency of homozygous recessive individuals (aa)", "The mutation rate per generation"],
    "Dans l'équation de Hardy-Weinberg, quelle fréquence génotypique est représentée par le terme 2pq ?",
    ["La fréquence des individus hétérozygotes (Aa)", "La fréquence des individus homozygotes dominants (AA) au sein du pool génique", "La fréquence des individus homozygotes récessifs (aa)", "Le taux de mutation par génération"]],

  ["Which assumption is strictly required for a population to remain in theoretical Hardy-Weinberg equilibrium?",
    ["Random mating (panmixia where any individual has equal probability of mating with any opposite-sex partner)", "High rates of directional natural selection", "A small population size prone to rapid stochastic allele fixation", "High net inward migration of individuals from adjacent demes"],
    "Quelle hypothèse est strictement indispensable pour qu'une population demeure à l'équilibre de Hardy-Weinberg ?",
    ["La panmixie (accouplements purement aléatoires où chaque individu a une probabilité égale de s'accoupler)", "Une sélection naturelle intense favorisant les allèles avantageux", "Une taille d'échantillon réduite favorisant une dérive génétique rapide", "Un flux migratoire important depuis des populations adjacentes"]],

  ["If an autosomal recessive metabolic disorder affects 1 in 10,000 newborns (q^2 = 0.0001), what is the estimated carrier frequency (2pq) in the population?",
    ["Approximately 2% (0.0198, or ~1 in 50 individuals)", "Approximately 0.01% (1 in 10,000 individuals carrying identical pathogenic alleles)", "Approximately 10%", "Approximately 0.1%"],
    "Si une maladie autosomique récessive touche 1 nouveau-né sur 10 000 (q^2 = 0,0001), quelle est la fréquence des hétérozygotes conducteurs (2pq) ?",
    ["Environ 2 % (0,0198, soit environ 1 personne sur 50)", "Environ 0,01 % (1 personne sur 10 000 portant l'allèle récessif à l'état homozygote)", "Environ 10 %", "Environ 0,1 %"]],

  ["What evolutionary mechanism causes unpredictable fluctuations in allele frequencies from generation to generation in small populations?",
    ["Genetic drift", "Gene flow occurring through stable gametic exchange between neighboring demes", "Balanced disruptive selection", "Epistatic hitchhiking"],
    "Quel mécanisme évolutif provoque des fluctuations aléatoires des fréquences alléliques au fil des générations dans les petites populations ?",
    ["La dérive génétique", "Le flux génique découlant d'échanges réguliers de gamètes entre populations voisines", "La sélection disruptive équilibrée", "L'auto-stop génétique épistatique"]],

  ["What intellectual synthesis in the 1930s and 1940s reconciled Mendelian particulate genetics with Darwinian gradual natural selection?",
    ["The Modern Synthesis (Neo-Darwinism)", "The neutral theory of molecular evolution formulated by Motoo Kimura in 1968", "Epigenetic neo-Lamarckism", "Saltationism"],
    "Quelle synthèse conceptuelle des années 1930-1940 a réconcilié la génétique mendélienne et la sélection naturelle darwinienne ?",
    ["La synthèse moderne de l'évolution (néodarwinisme)", "La théorie neutraliste de l'évolution moléculaire formulée par Kimura en 1968", "Le néolamarckisme épigénétique", "La théorie saltatoire des macromutations"]],

  ["Which population geneticist demonstrated mathematically in 1918 that continuous polygenic variation is completely compatible with Mendelian inheritance?",
    ["Ronald A. Fisher", "Sewall Wright who formulated the shifting balance theory of adaptive genetic landscapes", "J.B.S. Haldane", "Theodosius Dobzhansky"],
    "Quel généticien des populations a démontré mathématiquement en 1918 que la variation polygénique continue découle directement des lois de Mendel ?",
    ["Ronald A. Fisher", "Sewall Wright qui a conçu la théorie des paysages adaptatifs et des équilibres mouvants", "J.B.S. Haldane", "Theodosius Dobzhansky"]],

  // 96-100: Cytogenetics & Chromosomal Variations in Heredity
  ["What cytogenetic term describes an abnormal chromosome number resulting from meiotic nondisjunction of homologous pairs or sister chromatids?",
    ["Aneuploidy", "Euploidy referring to integral multiples of the basic haploid chromosome complement", "Polyploidy", "Heteroplasmy"],
    "Quel terme de cytogénétique désigne un nombre anormal de chromosomes résultant d'une non-disjonction méiotique ?",
    ["L'aneuploïdie", "L'euploïdie désignant des multiples exacts du jeu haploïde de base d'un organisme", "La polyploïdie", "L'hétéroplasmie"]],

  ["What human chromosomal aneuploidy, characterized by karyotype 47,XXY, causes hypogonadism, gynecomastia, and reduced fertility in phenotypic males?",
    ["Klinefelter syndrome", "Turner syndrome characterized by a 45,X karyotype in phenotypic females", "Jacob syndrome (47,XYY)", "Triple X syndrome (47,XXX)"],
    "Quelle aneuploïdie humaine caractérisée par un caryotype 47,XXY provoque hypogonadisme et stérilité chez des individus de phénotype masculin ?",
    ["Le syndrome de Klinefelter", "Le syndrome de Turner caractérisé par un caryotype 45,X chez une femme", "Le syndrome 47,XYY", "Le syndrome triple X (47,XXX)"]],

  ["What type of chromosomal rearrangement involves the fusion of the long arms of two acrocentric chromosomes (such as 14 and 21) at their centromeres?",
    ["A Robertsonian translocation", "A reciprocal balanced translocation between non-homologous metacentric chromosomes", "A pericentric inversion", "A paracentric inversion"],
    "Quel réarrangement chromosomique consiste en la fusion des bras longs de deux chromosomes acrocentriques (comme le 14 et le 21) à leur centromère ?",
    ["Une translocation robertsonienne", "Une translocation réciproque équilibrée entre deux chromosomes métacentriques", "Une inversion péricentrique", "Une inversion paracentrique"]],

  ["What chromosomal deletion on the short arm of chromosome 5 (5p-) causes a high-pitched mewing cry, microcephaly, and intellectual disability in infants?",
    ["Cri-du-chat syndrome", "Wolf-Hirschhorn syndrome resulting from a terminal deletion of the short arm of chromosome 4", "Smith-Magenis syndrome (17p11.2 deletion)", "DiGeorge syndrome (22q11.2 deletion)"],
    "Quelle délétion sur le bras court du chromosome 5 (5p-) provoque chez le nourrisson un cri plaintif aigu analogue à un miaulement et un retard mental ?",
    ["Le syndrome du cri du chat", "Le syndrome de Wolf-Hirschhorn résultant d'une délétion terminale du bras court du chromosome 4", "Le syndrome de Smith-Magenis (délétion en 17p11.2)", "Le syndrome de DiGeorge (délétion en 22q11.2)"]],

  ["What cytogenetic aberration is formed by a balanced reciprocal translocation t(9;22)(q34;q11) creating the BCR-ABL1 fusion oncogene in chronic myeloid leukemia?",
    ["The Philadelphia chromosome", "The fragile X chromosome exhibiting cytogenetic fragility under folate-deficient culture conditions", "A ring chromosome 20", "An isochromosome 17q"],
    "Quelle anomalie cytogénétique résulte de la translocation réciproque t(9;22)(q34;q11) générant le gène chimérique BCR-ABL1 dans la leucémie myéloïde chronique ?",
    ["Le chromosome Philadelphie", "Le chromosome X fragile présentant une cassure visible sur milieu carencé en acide folique", "Le chromosome en anneau 20", "L'isochromosome 17q"]]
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
  name: 'Mendelian Genetics & Inheritance',
  nameFr: 'Génétique Mendélienne et Hérédité',
  slug: SLUG,
  category: 'science',
  tags: ['genetics', 'heredity'],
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

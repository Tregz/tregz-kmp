const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'immunology-and-white-blood-cells';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Innate vs adaptive immunity ---
  ["Which branch of the immune system reacts within minutes to hours and needs no prior exposure to a microbe?",
    ["Innate immunity", "Adaptive immunity", "Herd immunity", "Passive immunity"],
    "Quelle branche du système immunitaire réagit en quelques minutes ou heures sans exposition préalable au microbe ?",
    ["L'immunité innée", "L'immunité adaptative", "L'immunité collective", "L'immunité passive"]],
  ["A newborn protected by antibodies received from its mother has which type of immunity?",
    ["Natural passive immunity", "Natural active immunity", "Artificial active immunity", "Artificial passive immunity"],
    "Un nouveau-né protégé par les anticorps reçus de sa mère bénéficie de quel type d'immunité ?",
    ["L'immunité passive naturelle", "L'immunité active naturelle", "L'immunité active artificielle", "L'immunité passive artificielle"]],
  ["Toll-like receptors, which sense microbial molecules, are named after a gene first identified in which animal?",
    ["The fruit fly", "The house mouse", "The zebrafish", "The roundworm C. elegans"],
    "Les récepteurs de type Toll, qui détectent les molécules microbiennes, doivent leur nom à un gène identifié d'abord chez quel animal ?",
    ["La drosophile", "La souris domestique", "Le poisson-zèbre", "Le ver C. elegans"]],
  ["Interferons, discovered in 1957, were named for their ability to do what?",
    ["Interfere with viral replication", "Interrupt blood clotting", "Intercept allergens in the nose", "Interconnect nerve cells"],
    "Les interférons, découverts en 1957, doivent leur nom à leur capacité à faire quoi ?",
    ["Interférer avec la réplication virale", "Interrompre la coagulation", "Intercepter les allergènes dans le nez", "Interconnecter les neurones"]],

  // --- White blood cells: general ---
  ["In the word leukocyte, what does the Greek root leukos mean?",
    ["White", "Blood", "Defender", "Small"],
    "Dans le mot leucocyte, que signifie la racine grecque leukos ?",
    ["Blanc", "Sang", "Défenseur", "Petit"]],
  ["What is the normal range of white blood cells in a healthy adult, per microlitre of blood?",
    ["About 4,000 to 11,000", "About 400 to 1,100", "About 40,000 to 110,000", "About 4 to 6 million"],
    "Quelle est la plage normale de globules blancs chez un adulte en bonne santé, par microlitre de sang ?",
    ["Environ 4 000 à 11 000", "Environ 400 à 1 100", "Environ 40 000 à 110 000", "Environ 4 à 6 millions"]],
  ["Which type of white blood cell is the most abundant in human blood?",
    ["Neutrophils", "Lymphocytes", "Monocytes", "Eosinophils"],
    "Quel type de globule blanc est le plus abondant dans le sang humain ?",
    ["Les neutrophiles", "Les lymphocytes", "Les monocytes", "Les éosinophiles"]],
  ["Roughly what share of circulating white blood cells are neutrophils in a healthy adult?",
    ["About 60 percent", "About 5 percent", "About 25 percent", "About 95 percent"],
    "Quelle part environ des globules blancs circulants sont des neutrophiles chez un adulte en bonne santé ?",
    ["Environ 60 pour cent", "Environ 5 pour cent", "Environ 25 pour cent", "Environ 95 pour cent"]],
  ["Which white blood cells are the least numerous in normal blood?",
    ["Basophils", "Neutrophils", "Lymphocytes", "Monocytes"],
    "Quels globules blancs sont les moins nombreux dans un sang normal ?",
    ["Les basophiles", "Les neutrophiles", "Les lymphocytes", "Les monocytes"]],
  ["Which three white blood cells are grouped together as granulocytes?",
    ["Neutrophils, eosinophils and basophils", "Lymphocytes, monocytes and neutrophils", "Macrophages, basophils and NK cells", "Eosinophils, monocytes and B cells"],
    "Quels trois globules blancs sont regroupés sous le nom de granulocytes ?",
    ["Les neutrophiles, éosinophiles et basophiles", "Les lymphocytes, monocytes et neutrophiles", "Les macrophages, basophiles et cellules NK", "Les éosinophiles, monocytes et lymphocytes B"]],
  ["Neutrophils can cast out sticky nets made of what material to trap microbes?",
    ["Their own DNA", "Collagen fibres", "Keratin", "Cellulose"],
    "Les neutrophiles peuvent projeter des filets collants faits de quel matériau pour piéger les microbes ?",
    ["Leur propre ADN", "Des fibres de collagène", "De la kératine", "De la cellulose"]],
  ["When monocytes leave the blood and settle in tissues, what do they mainly become?",
    ["Macrophages", "Mast cells", "Plasma cells", "Platelets"],
    "Lorsque les monocytes quittent le sang pour s'installer dans les tissus, que deviennent-ils surtout ?",
    ["Des macrophages", "Des mastocytes", "Des plasmocytes", "Des plaquettes"]],
  ["What does the Greek-derived word macrophage literally mean?",
    ["Big eater", "Large cell", "Killer body", "Long arm"],
    "Que signifie littéralement le mot d'origine grecque macrophage ?",
    ["Gros mangeur", "Grande cellule", "Corps tueur", "Long bras"]],
  ["A high eosinophil count in a blood test most often points to which conditions?",
    ["Parasitic infections or allergies", "Bacterial pneumonia", "Iron-deficiency anaemia", "Kidney stones"],
    "Un taux élevé d'éosinophiles dans une prise de sang évoque le plus souvent quelles affections ?",
    ["Des parasitoses ou des allergies", "Une pneumonie bactérienne", "Une anémie par carence en fer", "Des calculs rénaux"]],
  ["Which German scientist named mast cells, believing their packed granules meant they were well fed?",
    ["Paul Ehrlich", "Rudolf Virchow", "Robert Koch", "Emil von Behring"],
    "Quel scientifique allemand nomma les mastocytes, croyant que leurs granules abondants signifiaient qu'ils étaient bien nourris ?",
    ["Paul Ehrlich", "Rudolf Virchow", "Robert Koch", "Emil von Behring"]],
  ["Which cells, derived from activated B lymphocytes, pour out antibodies in large quantities?",
    ["Plasma cells", "Mast cells", "Kupffer cells", "Schwann cells"],
    "Quelles cellules, issues des lymphocytes B activés, sécrètent des anticorps en grande quantité ?",
    ["Les plasmocytes", "Les mastocytes", "Les cellules de Kupffer", "Les cellules de Schwann"]],
  ["The B in B cell originally referred to which organ, found in birds?",
    ["The bursa of Fabricius", "The beak", "The bone marrow of the wing", "The brood patch"],
    "Le B de lymphocyte B désignait à l'origine quel organe, propre aux oiseaux ?",
    ["La bourse de Fabricius", "Le bec", "La moelle osseuse de l'aile", "La plaque incubatrice"]],
  ["Which surface marker identifies cytotoxic T cells, which kill infected cells directly?",
    ["CD8", "CD4", "CD19", "CD34"],
    "Quel marqueur de surface identifie les lymphocytes T cytotoxiques, qui tuent directement les cellules infectées ?",
    ["CD8", "CD4", "CD19", "CD34"]],
  ["Which cell type did Ralph Steinman discover in 1973, earning a share of the 2011 Nobel Prize?",
    ["Dendritic cells", "Natural killer cells", "Mast cells", "Regulatory T cells"],
    "Quel type cellulaire Ralph Steinman découvrit-il en 1973, ce qui lui valut une part du prix Nobel 2011 ?",
    ["Les cellules dendritiques", "Les cellules NK", "Les mastocytes", "Les lymphocytes T régulateurs"]],
  ["What unusual circumstance surrounded Ralph Steinman's 2011 Nobel Prize?",
    ["He had died three days before it was announced", "He refused to accept it", "It was his second Nobel Prize", "He shared it with his own son"],
    "Quelle circonstance inhabituelle entoura le prix Nobel 2011 de Ralph Steinman ?",
    ["Il était mort trois jours avant l'annonce", "Il refusa de l'accepter", "C'était son deuxième prix Nobel", "Il le partagea avec son propre fils"]],
  ["Langerhans cells are dendritic cells found in which tissue?",
    ["The epidermis of the skin", "The islets of the pancreas", "The liver", "The retina"],
    "Les cellules de Langerhans sont des cellules dendritiques présentes dans quel tissu ?",
    ["L'épiderme de la peau", "Les îlots du pancréas endocrine", "Le foie", "La rétine"]],
  ["Natural killer cells specialise in destroying which targets?",
    ["Virus-infected and tumour cells", "Bacteria in the gut", "Worn-out red blood cells", "Parasitic worms"],
    "Les cellules tueuses naturelles (NK) sont spécialisées dans la destruction de quelles cibles ?",
    ["Les cellules infectées par un virus et les cellules tumorales", "Les bactéries de l'intestin", "Les globules rouges usés", "Les vers parasites"]],
  ["What is the medical name for a cancer of the blood-forming tissues that floods the blood with abnormal white cells?",
    ["Leukaemia", "Melanoma", "Sarcoma", "Glioma"],
    "Quel est le nom médical d'un cancer des tissus hématopoïétiques qui inonde le sang de globules blancs anormaux ?",
    ["La leucémie", "Le mélanome", "Le sarcome", "Le gliome"]],

  // --- Phagocytosis and pioneers ---
  ["In 1882, Élie Metchnikoff first observed phagocytosis after pushing thorns into which transparent animals?",
    ["Starfish larvae", "Frog tadpoles", "Zebrafish embryos", "Jellyfish polyps"],
    "En 1882, Élie Metchnikoff observa la phagocytose après avoir planté des épines dans quels animaux transparents ?",
    ["Des larves d'étoile de mer", "Des têtards de grenouille", "Des embryons de poisson-zèbre", "Des polypes de méduse"]],
  ["The very first Nobel Prize in Physiology or Medicine, in 1901, rewarded Emil von Behring's serum therapy against which disease?",
    ["Diphtheria", "Cholera", "Tuberculosis", "Malaria"],
    "Le tout premier prix Nobel de physiologie ou médecine, en 1901, récompensa la sérothérapie d'Emil von Behring contre quelle maladie ?",
    ["La diphtérie", "Le choléra", "La tuberculose", "Le paludisme"]],
  ["What is it called when antibodies or complement proteins coat a microbe so that phagocytes engulf it more easily?",
    ["Opsonisation", "Agglutination", "Precipitation", "Haemolysis"],
    "Comment appelle-t-on le fait que des anticorps ou du complément enrobent un microbe pour faciliter sa capture par les phagocytes ?",
    ["L'opsonisation", "L'agglutination", "La précipitation", "L'hémolyse"]],

  // --- Inflammation and fever ---
  ["Which Roman writer recorded the four cardinal signs of inflammation: rubor, calor, tumor and dolor?",
    ["Aulus Cornelius Celsus", "Pliny the Elder", "Vitruvius", "Marcus Terentius Varro"],
    "Quel auteur romain consigna les quatre signes cardinaux de l'inflammation : rubor, calor, tumor et dolor ?",
    ["Aulus Cornelius Celsus", "Pline l'Ancien", "Vitruve", "Varron"]],
  ["Among the cardinal signs of inflammation, what does the Latin word calor mean?",
    ["Heat", "Redness", "Swelling", "Pain"],
    "Parmi les signes cardinaux de l'inflammation, que signifie le mot latin calor ?",
    ["La chaleur", "La rougeur", "Le gonflement", "La douleur"]],
  ["Which fifth sign of inflammation, often credited to Rudolf Virchow, means loss of function?",
    ["Functio laesa", "Pallor", "Rigor mortis", "Livor"],
    "Quel cinquième signe de l'inflammation, souvent attribué à Rudolf Virchow, désigne la perte de fonction ?",
    ["Functio laesa", "Pallor", "Rigor mortis", "Livor"]],
  ["Which region of the brain raises the body's temperature set point during a fever?",
    ["The hypothalamus", "The cerebellum", "The hippocampus", "The pituitary gland"],
    "Quelle région du cerveau relève la température de consigne du corps lors d'une fièvre ?",
    ["L'hypothalamus", "Le cervelet", "L'hippocampe", "L'hypophyse"]],
  ["What are fever-inducing substances called?",
    ["Pyrogens", "Mutagens", "Allergens", "Carcinogens"],
    "Comment appelle-t-on les substances qui provoquent la fièvre ?",
    ["Les pyrogènes", "Les mutagènes", "Les allergènes", "Les cancérogènes"]],
  ["Aspirin and ibuprofen lower fever by blocking the production of which signalling molecules?",
    ["Prostaglandins", "Histamines", "Immunoglobulins", "Interferons"],
    "L'aspirine et l'ibuprofène font baisser la fièvre en bloquant la production de quelles molécules de signalisation ?",
    ["Les prostaglandines", "Les histamines", "Les immunoglobulines", "Les interférons"]],

  // --- Complement ---
  ["The complement system got its name because it complements the action of what?",
    ["Antibodies", "Red blood cells", "Hormones", "Vitamins"],
    "Le système du complément doit son nom au fait qu'il complète l'action de quoi ?",
    ["Des anticorps", "Des globules rouges", "Des hormones", "Des vitamines"]],
  ["What does the complement system's membrane attack complex do?",
    ["Punches pores in microbial membranes", "Glues platelets together", "Copies antibody genes", "Carries oxygen to tissues"],
    "Que fait le complexe d'attaque membranaire du système du complément ?",
    ["Il perce des pores dans la membrane des microbes", "Il colle les plaquettes entre elles", "Il copie les gènes des anticorps", "Il apporte l'oxygène aux tissus"]],
  ["Which Belgian scientist, Nobel laureate in 1919, pioneered the study of complement?",
    ["Jules Bordet", "Albert Calmette", "Charles Richet", "Camille Guérin"],
    "Quel scientifique belge, prix Nobel 1919, fut un pionnier de l'étude du complément ?",
    ["Jules Bordet", "Albert Calmette", "Charles Richet", "Camille Guérin"]],

  // --- Lymphoid organs ---
  ["In 1961, which scientist showed that removing the thymus from newborn mice crippled their immunity?",
    ["Jacques Miller", "Peter Medawar", "Niels Jerne", "Baruch Blumberg"],
    "En 1961, quel scientifique montra que l'ablation du thymus chez des souriceaux nouveau-nés ruinait leur immunité ?",
    ["Jacques Miller", "Peter Medawar", "Niels Jerne", "Baruch Blumberg"]],
  ["In which part of the abdomen does the spleen lie?",
    ["The upper left", "The upper right", "The lower left", "The lower right"],
    "Dans quelle partie de l'abdomen se trouve la rate ?",
    ["En haut à gauche", "En haut à droite", "En bas à gauche", "En bas à droite"]],
  ["People without a spleen are especially vulnerable to which infections?",
    ["Encapsulated bacteria such as pneumococcus", "Fungal skin infections", "Intestinal worms", "Viral warts"],
    "Les personnes sans rate sont particulièrement vulnérables à quelles infections ?",
    ["Les bactéries encapsulées comme le pneumocoque", "Les mycoses cutanées", "Les vers intestinaux", "Les verrues virales"]],

  // --- Antibodies ---
  ["A typical antibody molecule is shaped like which letter?",
    ["The letter Y", "The letter T", "The letter X", "The letter H"],
    "Une molécule d'anticorps typique a la forme de quelle lettre ?",
    ["La lettre Y", "La lettre T", "La lettre X", "La lettre H"]],
  ["How many polypeptide chains make up a basic antibody unit?",
    ["Four: two heavy and two light", "Two: one heavy and one light", "Six: three heavy and three light", "Eight: four heavy and four light"],
    "Combien de chaînes polypeptidiques forment une unité d'anticorps de base ?",
    ["Quatre : deux lourdes et deux légères", "Deux : une lourde et une légère", "Six : trois lourdes et trois légères", "Huit : quatre lourdes et quatre légères"]],
  ["How many classes of antibodies do humans produce?",
    ["Five", "Three", "Seven", "Nine"],
    "Combien de classes d'anticorps l'être humain produit-il ?",
    ["Cinq", "Trois", "Sept", "Neuf"]],
  ["Which antibody class is the only one able to cross the placenta?",
    ["IgG", "IgM", "IgA", "IgE"],
    "Quelle classe d'anticorps est la seule à pouvoir traverser le placenta ?",
    ["IgG", "IgM", "IgA", "IgE"]],
  ["Which antibody class is made first in a new infection and circulates as a five-unit pentamer?",
    ["IgM", "IgG", "IgD", "IgE"],
    "Quelle classe d'anticorps est produite en premier lors d'une nouvelle infection et circule sous forme de pentamère ?",
    ["IgM", "IgG", "IgD", "IgE"]],
  ["Which antibody class dominates in tears, saliva and breast milk?",
    ["IgA", "IgM", "IgG", "IgD"],
    "Quelle classe d'anticorps domine dans les larmes, la salive et le lait maternel ?",
    ["IgA", "IgM", "IgG", "IgD"]],
  ["What is the antibody-rich first milk produced in the days after birth called?",
    ["Colostrum", "Foremilk", "Hindmilk", "Transitional milk"],
    "Comment appelle-t-on le premier lait, riche en anticorps, produit dans les jours suivant la naissance ?",
    ["Le colostrum", "Le lait de début de tétée", "Le lait de fin de tétée", "Le lait de transition"]],
  ["Which antibody class sits on mast cells and triggers allergic reactions?",
    ["IgE", "IgA", "IgG", "IgD"],
    "Quelle classe d'anticorps se fixe sur les mastocytes et déclenche les réactions allergiques ?",
    ["IgE", "IgA", "IgG", "IgD"]],

  // --- Vaccination history ---
  ["Which English aristocrat promoted smallpox variolation in Britain after seeing it practised in Constantinople?",
    ["Lady Mary Wortley Montagu", "Florence Nightingale", "Ada Lovelace", "Mary Shelley"],
    "Quelle aristocrate anglaise promut la variolisation en Grande-Bretagne après l'avoir vue pratiquée à Constantinople ?",
    ["Lady Mary Wortley Montagu", "Florence Nightingale", "Ada Lovelace", "Mary Shelley"]],
  ["How was variolation traditionally performed in China?",
    ["By blowing powdered scabs into the nose", "By drinking boiled cow's milk", "By wearing amulets of bone", "By bathing in hot springs"],
    "Comment la variolisation était-elle traditionnellement pratiquée en Chine ?",
    ["En insufflant des croûtes en poudre dans le nez", "En buvant du lait de vache bouilli", "En portant des amulettes en os", "En se baignant dans des sources chaudes"]],
  ["Which enslaved West African man taught Cotton Mather about variolation, leading to its use in Boston in 1721?",
    ["Onesimus", "Crispus Attucks", "Olaudah Equiano", "Prince Hall"],
    "Quel homme réduit en esclavage, originaire d'Afrique de l'Ouest, enseigna la variolisation à Cotton Mather, menant à son usage à Boston en 1721 ?",
    ["Onésime", "Crispus Attucks", "Olaudah Equiano", "Prince Hall"]],
  ["In 1796, Edward Jenner inoculated which eight-year-old boy with cowpox?",
    ["James Phipps", "Joseph Meister", "John Hunter", "Thomas Dimsdale"],
    "En 1796, Edward Jenner inocula la vaccine à quel garçon de huit ans ?",
    ["James Phipps", "Joseph Meister", "John Hunter", "Thomas Dimsdale"]],
  ["What was the name of the cow that infected milkmaid Sarah Nelmes, the source of Jenner's cowpox in 1796?",
    ["Blossom", "Daisy", "Buttercup", "Clover"],
    "Comment s'appelait la vache qui contamina la trayeuse Sarah Nelmes, source de la vaccine de Jenner en 1796 ?",
    ["Blossom", "Daisy", "Buttercup", "Clover"]],
  ["The word vaccine comes from the Latin vacca, meaning what?",
    ["Cow", "Cure", "Needle", "Empty"],
    "Le mot vaccin vient du latin vacca, qui signifie quoi ?",
    ["Vache", "Remède", "Aiguille", "Vide"]],
  ["Who proposed extending the word vaccination to all immunisations, in honour of Jenner?",
    ["Louis Pasteur", "Robert Koch", "Joseph Lister", "Claude Bernard"],
    "Qui proposa d'étendre le mot vaccination à toutes les immunisations, en hommage à Jenner ?",
    ["Louis Pasteur", "Robert Koch", "Joseph Lister", "Claude Bernard"]],
  ["Pasteur's first laboratory-weakened vaccine, around 1879, protected against which disease?",
    ["Chicken cholera", "Rabies", "Smallpox", "Diphtheria"],
    "Le premier vaccin atténué en laboratoire par Pasteur, vers 1879, protégeait contre quelle maladie ?",
    ["Le choléra des poules", "La rage", "La variole", "La diphtérie"]],
  ["Pasteur's famous public trial at Pouilly-le-Fort in 1881 tested a vaccine against which disease of sheep?",
    ["Anthrax", "Rabies", "Foot-and-mouth disease", "Scrapie"],
    "Le célèbre essai public de Pasteur à Pouilly-le-Fort, en 1881, testait un vaccin contre quelle maladie du mouton ?",
    ["La maladie du charbon", "La rage", "La fièvre aphteuse", "La tremblante"]],
  ["In 1885, which nine-year-old Alsatian boy was the first person to receive Pasteur's rabies vaccine?",
    ["Joseph Meister", "James Phipps", "Émile Roux", "Louis Martin"],
    "En 1885, quel garçon alsacien de neuf ans fut le premier à recevoir le vaccin antirabique de Pasteur ?",
    ["Joseph Meister", "James Phipps", "Émile Roux", "Louis Martin"]],
  ["Which scientist developed the oral, live-attenuated polio vaccine given on a sugar cube?",
    ["Albert Sabin", "Jonas Salk", "Maurice Hilleman", "Max Theiler"],
    "Quel scientifique mit au point le vaccin oral vivant atténué contre la polio, donné sur un morceau de sucre ?",
    ["Albert Sabin", "Jonas Salk", "Maurice Hilleman", "Max Theiler"]],
  ["Which strategy, vaccinating the contacts surrounding each new case, was key to eradicating smallpox?",
    ["Ring vaccination", "Mass vaccination of infants only", "Oral vaccination", "Seasonal vaccination"],
    "Quelle stratégie, consistant à vacciner l'entourage de chaque nouveau cas, fut décisive pour éradiquer la variole ?",
    ["La vaccination en anneau", "La vaccination de masse des seuls nourrissons", "La vaccination orale", "La vaccination saisonnière"]],
  ["In which year did the World Health Organization declare smallpox eradicated?",
    ["In 1980", "In 1967", "In 1958", "In 1991"],
    "En quelle année l'Organisation mondiale de la santé déclara-t-elle la variole éradiquée ?",
    ["En 1980", "En 1967", "En 1958", "En 1991"]],
  ["Who was the last person to catch smallpox naturally, in Somalia in 1977?",
    ["Ali Maow Maalin", "James Phipps", "Janet Parker", "Mary Mallon"],
    "Qui fut la dernière personne à contracter naturellement la variole, en Somalie en 1977 ?",
    ["Ali Maow Maalin", "James Phipps", "Janet Parker", "Mary Mallon"]],
  ["Besides smallpox, which cattle disease was declared eradicated in 2011?",
    ["Rinderpest", "Foot-and-mouth disease", "Bovine tuberculosis", "Mad cow disease"],
    "Outre la variole, quelle maladie du bétail fut déclarée éradiquée en 2011 ?",
    ["La peste bovine", "La fièvre aphteuse", "La tuberculose bovine", "La maladie de la vache folle"]],
  ["Because measles is so contagious, roughly what share of a population must be immune to maintain herd immunity?",
    ["About 95 percent", "About 40 percent", "About 20 percent", "About 65 percent"],
    "La rougeole étant très contagieuse, quelle part environ d'une population doit être immunisée pour maintenir l'immunité collective ?",
    ["Environ 95 pour cent", "Environ 40 pour cent", "Environ 20 pour cent", "Environ 65 pour cent"]],

  // --- Allergies and anaphylaxis ---
  ["Which chemical released by mast cells causes the itching, swelling and runny nose of an allergy?",
    ["Histamine", "Serotonin", "Dopamine", "Melatonin"],
    "Quelle substance libérée par les mastocytes provoque les démangeaisons, l'œdème et le nez qui coule d'une allergie ?",
    ["L'histamine", "La sérotonine", "La dopamine", "La mélatonine"]],
  ["Which Austrian paediatrician coined the word allergy in 1906?",
    ["Clemens von Pirquet", "Theodor Billroth", "Karl Landsteiner", "Sigmund Freud"],
    "Quel pédiatre autrichien inventa le mot allergie en 1906 ?",
    ["Clemens von Pirquet", "Theodor Billroth", "Karl Landsteiner", "Sigmund Freud"]],
  ["Which French physiologist coined the term anaphylaxis and won the 1913 Nobel Prize for studying it?",
    ["Charles Richet", "Claude Bernard", "Émile Roux", "Alexandre Yersin"],
    "Quel physiologiste français inventa le terme anaphylaxie et reçut le prix Nobel 1913 pour l'avoir étudiée ?",
    ["Charles Richet", "Claude Bernard", "Émile Roux", "Alexandre Yersin"]],
  ["Which drug, delivered by auto-injectors such as the EpiPen, is the first-line treatment for anaphylaxis?",
    ["Epinephrine (adrenaline)", "Diphenhydramine (Benadryl)", "Salbutamol", "Hydrocortisone"],
    "Quel médicament, administré par des stylos auto-injecteurs comme l'EpiPen, est le traitement de première intention de l'anaphylaxie ?",
    ["L'adrénaline (épinéphrine)", "La diphénhydramine (Benadryl)", "Le salbutamol", "L'hydrocortisone"]],
  ["The 2015 LEAP trial showed that what reduces peanut allergy in high-risk infants?",
    ["Eating peanut early in infancy", "Avoiding peanut until age five", "Taking vitamin C daily", "Breastfeeding until age three"],
    "L'essai LEAP de 2015 a montré que quoi réduit l'allergie à l'arachide chez les nourrissons à risque ?",
    ["Manger de l'arachide tôt dans la petite enfance", "Éviter l'arachide jusqu'à cinq ans", "Prendre de la vitamine C chaque jour", "Allaiter jusqu'à trois ans"]],

  // --- Autoimmune diseases ---
  ["Which term did Paul Ehrlich coin for the body's supposed refusal to attack itself?",
    ["Horror autotoxicus", "Vis medicatrix naturae", "Primum non nocere", "Mens sana in corpore sano"],
    "Quel terme Paul Ehrlich forgea-t-il pour désigner le refus supposé du corps de s'attaquer lui-même ?",
    ["Horror autotoxicus", "Vis medicatrix naturae", "Primum non nocere", "Mens sana in corpore sano"]],
  ["In type 1 diabetes, the immune system destroys which cells?",
    ["Insulin-making beta cells of the pancreas", "Liver cells", "Kidney filtering units", "Fat cells"],
    "Dans le diabète de type 1, le système immunitaire détruit quelles cellules ?",
    ["Les cellules bêta du pancréas qui fabriquent l'insuline", "Les cellules du foie", "Les unités filtrantes du rein", "Les cellules graisseuses"]],
  ["In multiple sclerosis, the immune system attacks which structure?",
    ["The myelin sheath around nerve fibres", "The cartilage of joints", "The thyroid gland", "The pigment cells of the skin"],
    "Dans la sclérose en plaques, le système immunitaire attaque quelle structure ?",
    ["La gaine de myéline des fibres nerveuses", "Le cartilage des articulations", "La glande thyroïde", "Les cellules pigmentaires de la peau"]],
  ["Rheumatoid arthritis chiefly attacks the lining of which structures?",
    ["The joints", "The blood vessels", "The intestines", "The airways"],
    "La polyarthrite rhumatoïde attaque surtout la membrane de quelles structures ?",
    ["Les articulations", "Les vaisseaux sanguins", "Les intestins", "Les voies respiratoires"]],
  ["Which autoimmune disease is known for a butterfly-shaped rash across the cheeks and nose?",
    ["Systemic lupus erythematosus", "Psoriasis", "Vitiligo", "Scleroderma"],
    "Quelle maladie auto-immune est connue pour une éruption en ailes de papillon sur les joues et le nez ?",
    ["Le lupus érythémateux disséminé", "Le psoriasis", "Le vitiligo", "La sclérodermie"]],
  ["The disease lupus takes its name from the Latin word for which animal?",
    ["Wolf", "Butterfly", "Fox", "Bear"],
    "La maladie appelée lupus tire son nom du mot latin désignant quel animal ?",
    ["Le loup", "Le papillon", "Le renard", "L'ours"]],

  // --- Immunodeficiency ---
  ["HIV mainly infects and depletes which immune cells?",
    ["CD4 helper T cells", "CD8 killer T cells", "B cells", "Neutrophils"],
    "Le VIH infecte et détruit principalement quelles cellules immunitaires ?",
    ["Les lymphocytes T auxiliaires CD4", "Les lymphocytes T tueurs CD8", "Les lymphocytes B", "Les neutrophiles"]],
  ["A person with HIV is classed as having AIDS when their CD4 count falls below roughly how many cells per microlitre?",
    ["About 200", "About 1,500", "About 5,000", "About 10,000"],
    "Une personne séropositive est considérée comme atteinte du sida lorsque son taux de CD4 passe sous environ combien de cellules par microlitre ?",
    ["Environ 200", "Environ 1 500", "Environ 5 000", "Environ 10 000"]],
  ["Which two French scientists shared the 2008 Nobel Prize for discovering HIV?",
    ["Françoise Barré-Sinoussi and Luc Montagnier", "François Jacob and Jacques Monod", "Jean Dausset and Jean Hamburger", "Pierre and Marie Curie"],
    "Quels deux scientifiques français partagèrent le prix Nobel 2008 pour la découverte du VIH ?",
    ["Françoise Barré-Sinoussi et Luc Montagnier", "François Jacob et Jacques Monod", "Jean Dausset et Jean Hamburger", "Pierre et Marie Curie"]],
  ["The Berlin patient was cured of HIV by a stem-cell transplant from a donor with a mutation in which gene?",
    ["CCR5", "BRCA1", "CFTR", "TP53"],
    "Le « patient de Berlin » fut guéri du VIH par une greffe de cellules souches d'un donneur porteur d'une mutation de quel gène ?",
    ["CCR5", "BRCA1", "CFTR", "TP53"]],
  ["David Vetter, the Texas bubble boy who lived in a sterile plastic isolator, died in 1984 after receiving what?",
    ["A bone marrow transplant from his sister", "An experimental vaccine", "A heart transplant", "A course of antibiotics"],
    "David Vetter, l'« enfant bulle » texan qui vivait dans un isolateur stérile en plastique, mourut en 1984 après avoir reçu quoi ?",
    ["Une greffe de moelle osseuse de sa sœur", "Un vaccin expérimental", "Une greffe de cœur", "Une cure d'antibiotiques"]],

  // --- Blood groups and transfusion ---
  ["In which year did Karl Landsteiner discover the ABO blood groups?",
    ["In 1901", "In 1865", "In 1928", "In 1953"],
    "En quelle année Karl Landsteiner découvrit-il les groupes sanguins ABO ?",
    ["En 1901", "En 1865", "En 1928", "En 1953"]],
  ["The Rh blood group factor is named after which animal used in its discovery?",
    ["The rhesus macaque", "The rabbit", "The common chimpanzee", "The horse"],
    "Le facteur Rh des groupes sanguins doit son nom à quel animal utilisé lors de sa découverte ?",
    ["Le macaque rhésus", "Le lapin", "Le chimpanzé commun", "Le cheval"]],
  ["Which blood type is traditionally called the universal recipient for red cell transfusions?",
    ["AB positive", "O negative", "AB negative", "A positive"],
    "Quel groupe sanguin est traditionnellement appelé receveur universel pour les transfusions de globules rouges ?",
    ["AB positif", "O négatif", "AB négatif", "A positif"]],
  ["Which ABO blood group is the most common worldwide?",
    ["Group O", "Group A", "Group B", "Group AB"],
    "Quel groupe sanguin ABO est le plus répandu dans le monde ?",
    ["Le groupe O", "Le groupe A", "Le groupe B", "Le groupe AB"]],
  ["Which rare blood phenotype, first described in India in 1952, lacks the H antigen?",
    ["The Bombay phenotype", "The Duffy-null phenotype", "The Kell phenotype", "The Rh-null phenotype"],
    "Quel phénotype sanguin rare, décrit pour la première fois en Inde en 1952, est dépourvu de l'antigène H ?",
    ["Le phénotype Bombay", "Le phénotype Duffy nul", "Le phénotype Kell", "Le phénotype Rh nul"]],
  ["Which British obstetrician performed the first recorded human-to-human blood transfusion, in 1818?",
    ["James Blundell", "William Harvey", "John Snow", "Joseph Lister"],
    "Quel obstétricien britannique réalisa la première transfusion sanguine connue d'humain à humain, en 1818 ?",
    ["James Blundell", "William Harvey", "John Snow", "Joseph Lister"]],

  // --- Transplants and immunosuppression ---
  ["Why did the first successful kidney transplant, in Boston in 1954, escape rejection?",
    ["Donor and recipient were identical twins", "The kidney was frozen first", "The patient received ciclosporin", "The donor was a pig"],
    "Pourquoi la première greffe de rein réussie, à Boston en 1954, échappa-t-elle au rejet ?",
    ["Le donneur et le receveur étaient de vrais jumeaux", "Le rein avait d'abord été congelé", "Le patient avait reçu de la ciclosporine", "Le donneur était un porc"]],
  ["The immunosuppressant ciclosporin, which transformed organ transplantation, was isolated from what?",
    ["A soil fungus", "A sea sponge", "A rainforest vine", "Snake venom"],
    "L'immunosuppresseur ciclosporine, qui a transformé la transplantation d'organes, a été isolé à partir de quoi ?",
    ["Un champignon du sol", "Une éponge marine", "Une liane tropicale", "Un venin de serpent"]],

  // --- Monoclonal antibodies ---
  ["To make monoclonal antibodies in 1975, Georges Köhler and César Milstein fused B cells with what?",
    ["Myeloma cancer cells", "Red blood cells", "Yeast cells", "Bacteria"],
    "Pour fabriquer des anticorps monoclonaux en 1975, Georges Köhler et César Milstein fusionnèrent des lymphocytes B avec quoi ?",
    ["Des cellules cancéreuses de myélome", "Des globules rouges", "Des levures", "Des bactéries"]],
  ["Who shared the 1984 Nobel Prize in Physiology or Medicine with Köhler and Milstein?",
    ["Niels Jerne", "Susumu Tonegawa", "Baruj Benacerraf", "Rolf Zinkernagel"],
    "Qui partagea le prix Nobel de physiologie ou médecine 1984 avec Köhler et Milstein ?",
    ["Niels Jerne", "Susumu Tonegawa", "Baruj Benacerraf", "Rolf Zinkernagel"]],
  ["Monoclonal antibody drugs such as rituximab and adalimumab share which name ending?",
    ["The suffix -mab", "The suffix -nib", "The suffix -pril", "The suffix -olol"],
    "Les anticorps monoclonaux thérapeutiques comme le rituximab et l'adalimumab partagent quelle terminaison ?",
    ["Le suffixe -mab", "Le suffixe -nib", "Le suffixe -pril", "Le suffixe -olol"]],
  ["Which monoclonal antibody, sold as Humira, was for years the world's best-selling drug?",
    ["Adalimumab", "Trastuzumab", "Rituximab", "Bevacizumab"],
    "Quel anticorps monoclonal, vendu sous le nom d'Humira, fut des années durant le médicament le plus vendu au monde ?",
    ["L'adalimumab", "Le trastuzumab", "Le rituximab", "Le bévacizumab"]],

  // --- Cancer immunotherapy and cytokines ---
  ["Which 1890s New York surgeon, often called the father of cancer immunotherapy, injected bacteria into tumours?",
    ["William Coley", "William Halsted", "Harvey Cushing", "William Osler"],
    "Quel chirurgien new-yorkais des années 1890, souvent appelé le père de l'immunothérapie du cancer, injectait des bactéries dans les tumeurs ?",
    ["William Coley", "William Halsted", "Harvey Cushing", "William Osler"]],
  ["James Allison and Tasuku Honjo shared the 2018 Nobel Prize for a cancer therapy that works how?",
    ["By releasing brakes on the immune system", "By starving tumours of blood", "By heating tumours with lasers", "By blocking tumour hormones"],
    "James Allison et Tasuku Honjo partagèrent le prix Nobel 2018 pour une thérapie du cancer qui agit comment ?",
    ["En levant les freins du système immunitaire", "En privant les tumeurs de sang", "En chauffant les tumeurs au laser", "En bloquant les hormones tumorales"]],
  ["Tasuku Honjo's Nobel-winning research centred on which immune checkpoint protein?",
    ["PD-1", "CTLA-4", "CD19", "HER2"],
    "Les recherches de Tasuku Honjo, couronnées par le Nobel, portaient sur quelle protéine de point de contrôle immunitaire ?",
    ["PD-1", "CTLA-4", "CD19", "HER2"]],
  ["The first checkpoint inhibitor, ipilimumab, was approved in 2011 against which cancer?",
    ["Melanoma", "Leukaemia", "Pancreatic cancer", "Glioblastoma"],
    "Le premier inhibiteur de point de contrôle, l'ipilimumab, fut autorisé en 2011 contre quel cancer ?",
    ["Le mélanome", "La leucémie", "Le cancer du pancréas", "Le glioblastome"]],
  ["Which former US president announced in 2015 that immunotherapy had cleared his metastatic melanoma?",
    ["Jimmy Carter", "George H. W. Bush", "Bill Clinton", "Gerald Ford"],
    "Quel ancien président américain annonça en 2015 que l'immunothérapie avait fait disparaître son mélanome métastatique ?",
    ["Jimmy Carter", "George H. W. Bush", "Bill Clinton", "Gerald Ford"]],
  ["In CAR-T therapy, what is genetically engineered to hunt down cancer?",
    ["The patient's own T cells", "A harmless virus", "Donor red blood cells", "Bacteria from the gut"],
    "Dans la thérapie CAR-T, qu'est-ce qui est modifié génétiquement pour traquer le cancer ?",
    ["Les propres lymphocytes T du patient", "Un virus inoffensif", "Des globules rouges de donneur", "Des bactéries intestinales"]],
  ["What is a cytokine storm?",
    ["A runaway release of immune signals", "A sudden drop in white cells", "An allergy to blood transfusions", "A burst of fever-free infection"],
    "Qu'est-ce qu'un orage cytokinique ?",
    ["Une libération incontrôlée de signaux immunitaires", "Une chute brutale des globules blancs", "Une allergie aux transfusions", "Une infection soudaine sans fièvre"]],
  ["Tocilizumab, used to calm cytokine release syndrome, blocks which cytokine?",
    ["Interleukin-6", "Interleukin-2", "Interferon gamma", "Erythropoietin"],
    "Le tocilizumab, utilisé contre le syndrome de libération de cytokines, bloque quelle cytokine ?",
    ["L'interleukine 6", "L'interleukine 2", "L'interféron gamma", "L'érythropoïétine"]],

  // --- mRNA vaccines ---
  ["Katalin Karikó and Drew Weissman won the 2023 Nobel Prize for work that made which vaccines possible?",
    ["The mRNA vaccines against COVID-19", "The HPV vaccines", "The oral polio vaccines", "The malaria vaccines"],
    "Katalin Karikó et Drew Weissman ont reçu le prix Nobel 2023 pour des travaux qui ont rendu possibles quels vaccins ?",
    ["Les vaccins à ARNm contre la COVID-19", "Les vaccins contre le HPV", "Les vaccins oraux contre la polio", "Les vaccins contre le paludisme"]],
  ["Which modified building block did Karikó and Weissman put into mRNA to stop it from triggering inflammation?",
    ["Pseudouridine", "Thymidine", "Methionine", "Caffeine"],
    "Quel composant modifié Karikó et Weissman ont-ils introduit dans l'ARNm pour l'empêcher de déclencher une inflammation ?",
    ["La pseudouridine", "La thymidine", "La méthionine", "La caféine"]]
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
  name: 'Immunology & White Blood Cells',
  nameFr: 'Immunologie et Globules Blancs',
  slug: SLUG,
  category: 'science',
  tags: ['medicine', 'immunology'],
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

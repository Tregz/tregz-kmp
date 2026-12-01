const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'pharmacology-and-drug-mechanisms';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Pharmacokinetics (ADME): Absorption, Bioavailability & Distribution (Q1 - Q13) ---
  [
    "What pharmacological parameter represents the fraction of an administered drug dose that reaches the systemic circulation unchanged?",
    [
      "Bioavailability",
      "Systemic clearance",
      "Volume of distribution",
      "Elimination half-life"
    ],
    "Quel paramètre pharmacologique représente la fraction d'une dose de médicament qui atteint la circulation générale sous forme inchangée ?",
    [
      "La biodisponibilité",
      "La clairance systémique",
      "Le volume de distribution",
      "La demi-vie d'élimination"
    ]
  ],
  [
    "Which route of drug administration provides an intrinsic bioavailability of 100 percent by completely bypassing physiological absorption barriers?",
    [
      "Intravenous injection",
      "Oral capsule ingestion",
      "Subcutaneous injection",
      "Transdermal patch delivery"
    ],
    "Quelle voie d'administration confère une biodisponibilité intrinsèque de 100 % en contournant totalement les barrières d'absorption ?",
    [
      "L'injection intraveineuse",
      "L'ingestion de gélules orales",
      "L'injection sous-cutanée",
      "Le dispositif transdermique"
    ]
  ],
  [
    "What physiological phenomenon causes orally administered drugs to undergo extensive metabolic degradation in the gut wall and liver before entering systemic circulation?",
    [
      "First-pass hepatic metabolism",
      "Enterohepatic recirculation",
      "Passive renal tubular reabsorption",
      "Extensive plasma protein binding"
    ],
    "Quel phénomène physiologique entraîne la dégradation métabolique précoce d'un médicament oral dans l'intestin et le foie avant la circulation générale ?",
    [
      "L'effet de premier passage hépatique",
      "Le cycle entéro-hépatique",
      "La réabsorption tubulaire passive",
      "La liaison aux protéines plasmatiques"
    ]
  ],
  [
    "What does an apparent volume of distribution (Vd) that far exceeds total body water indicate about the bodily disposition of a drug?",
    [
      "Extensive sequestration in peripheral tissues and lipid reservoirs",
      "Strict physical confinement within the intravascular plasma space",
      "Rapid and exclusive clearance through renal glomerular filtration",
      "Complete inability of the drug molecule to penetrate cellular membranes"
    ],
    "Qu'indique un volume apparent de distribution (Vd) très supérieur au volume d'eau corporelle totale sur la répartition d'un médicament ?",
    [
      "Une séquestration massive dans les tissus périphériques et les lipides",
      "Un confinement physique strict au sein du seul compartiment plasmatique",
      "Une élimination rapide et exclusive par filtration glomérulaire rénale",
      "Une incapacité totale de la molécule à traverser les membranes cellulaires"
    ]
  ],
  [
    "Which circulating plasma protein serves as the primary high-capacity binding reservoir for acidic and neutral pharmaceutical agents in human blood?",
    [
      "Serum albumin",
      "Alpha-1-acid glycoprotein",
      "Gamma globulin",
      "Circulating transferrin"
    ],
    "Quelle protéine plasmatique circulante constitue le réservoir de liaison prépondérant pour les principes actifs acides et neutres dans le sang humain ?",
    [
      "L'albumine sérique",
      "L'alpha-1-glycoprotéine acide",
      "La gammaglobuline",
      "La transferrine circulante"
    ]
  ],
  [
    "Which circulating plasma glycoprotein predominantly binds basic (cationic) therapeutic drugs such as lidocaine and propranolol?",
    [
      "Alpha-1-acid glycoprotein",
      "Serum albumin",
      "Beta-2-microglobulin",
      "Plasma transcortin"
    ],
    "Quelle glycoprotéine plasmatique circulante fixe préférentiellement les principes actifs médicamenteux basiques comme la lidocaïne et le propranolol ?",
    [
      "L'alpha-1-glycoprotéine acide",
      "L'albumine sérique",
      "La bêta-2-microglobuline",
      "La transcortine plasmatique"
    ]
  ],
  [
    "According to the free drug hypothesis, which molecular fraction in blood plasma is pharmacologically active and able to cross cellular membranes?",
    [
      "The unbound (free) drug fraction",
      "The albumin-bound macromolecular complex",
      "The liposomal micellar aggregate",
      "The glucuronidated conjugate fraction"
    ],
    "Selon l'hypothèse du principe actif libre, quelle fraction moléculaire plasmatique est pharmacologiquement active et capable de franchir les membranes ?",
    [
      "La fraction médicamenteuse libre non liée",
      "Le complexe macromoléculaire lié à l'albumine",
      "L'agrégat sous forme de micelles liposomales",
      "La fraction conjuguée sous forme de glucuronide"
    ]
  ],
  [
    "Which specialized histological barrier structures restrict paracellular penetration of hydrophilic drugs between brain capillary endothelial cells?",
    [
      "Continuous intercellular tight junctions",
      "Fenestrated endothelial capillary pores",
      "Discontinuous vascular basement laminae",
      "Epithelial communicating gap junctions"
    ],
    "Quelles structures histologiques spécialisées restreignent la diffusion paracellulaire des molécules hydrophiles entre les cellules endothéliales cérébrales ?",
    [
      "Les jonctions serrées intercellulaires continues",
      "Les pores fenestrés des capillaires endothéliaux",
      "Les lames basales vasculaires discontinues",
      "Les jonctions communicantes de type nexus"
    ]
  ],
  [
    "Which ATP-binding cassette transporter acts at the blood-brain barrier and intestinal epithelium to actively pump xenobiotics back out of cells?",
    [
      "P-glycoprotein (MDR1)",
      "Organic anion transporter 1",
      "Facilitated glucose transporter 1",
      "Sodium-iodide symporter"
    ],
    "Quel transporteur de la superfamille ABC rejette activement les xénobiotiques hors des cellules endothéliales à la barrière hémato-encéphalique ?",
    [
      "La glycoprotéine P (MDR1)",
      "Le transporteur d'anions organiques 1",
      "Le transporteur facilité de glucose 1",
      "Le symporteur sodium-iode"
    ]
  ],
  [
    "What fundamental pharmacokinetic parameter is quantified by measuring the area under the plasma concentration-time curve (AUC)?",
    [
      "Total systemic drug exposure over time",
      "Peak instantaneous drug concentration",
      "Time delay prior to therapeutic onset",
      "Rate constant of tissue redistribution"
    ],
    "Quel paramètre pharmacocinétique fondamental mesure l'aire sous la courbe (ASC) de la concentration plasmatique en fonction du temps ?",
    [
      "L'exposition systémique totale au principe actif",
      "La concentration plasmatique maximale au pic",
      "Le délai de latence avant le début de l'effet",
      "La constante de vitesse de redistribution tissulaire"
    ]
  ],
  [
    "Why does sublingually administered nitroglycerin relieve acute angina pectoris much more rapidly than an ingested oral formulation?",
    [
      "Venous drainage from the oral floor bypasses hepatic portal clearance",
      "Gastric hydrochloric acid instantly inactivates organic nitrates",
      "Salivary amylase bioactivates the prodrug into functional nitric oxide",
      "Sublingual capillaries transport the molecule directly to coronary myocytes"
    ],
    "Pourquoi la trinitrine sublinguale soulage-t-elle l'angine de poitrine bien plus rapidement qu'une formulation administrée par voie orale déglutie ?",
    [
      "Le drainage veineux du plancher buccal évite le premier passage hépatique",
      "L'acidité chlorhydrique de l'estomac détruit instantanément les nitrates",
      "L'amylase salivaire bioactive la prodrogue en monoxyde d'azote gazeux",
      "Les capillaires sublinguaux acheminent la molécule directement aux myocytes"
    ]
  ],
  [
    "What physicochemical phenomenon causes weakly basic drugs to become selectively concentrated inside acidic lysosomes and gastric fluids?",
    [
      "Ion trapping following chemical protonation",
      "Active receptor-mediated endocytosis",
      "Passive lipophilic dissolution in lipid rafts",
      "Covalent cross-linking to lysosomal enzymes"
    ],
    "Quel phénomène physico-chimique pousse les bases faibles à s'accumuler préférentiellement dans les lysosomes acides et le suc gastrique ?",
    [
      "Le piégeage ionique consécutif à la protonation",
      "L'endocytose active médiée par des récepteurs",
      "La dissolution lipophile passive dans les radeaux",
      "La réticulation covalente aux enzymes lysosomales"
    ]
  ],
  [
    "In classical pharmacokinetics, how is the apparent volume of distribution (Vd) calculated from an intravenous dose and initial plasma concentration (C0)?",
    [
      "The administered dose divided by the initial plasma concentration",
      "The administered dose multiplied by the initial plasma concentration",
      "The systemic clearance divided by the elimination rate constant",
      "The area under the plasma curve divided by the administered dose"
    ],
    "En pharmacocinétique classique, comment calcule-t-on le volume apparent de distribution (Vd) à partir de la dose intraveineuse et de la concentration C0 ?",
    [
      "La dose administrée divisée par la concentration plasmatique initiale",
      "La dose administrée multipliée par la concentration plasmatique initiale",
      "La clairance systémique divisée par la constante d'élimination",
      "L'aire sous la courbe plasmatique divisée par la dose administrée"
    ]
  ],

  // --- Metabolism (Phase I & II) & Cytochrome P450 (Q14 - Q22) ---
  [
    "Which primary biochemical reaction types comprise Phase I drug metabolism by creating or unmasking functional polar groups?",
    [
      "Oxidation, reduction, and hydrolysis",
      "Glucuronidation, sulfation, and methylation",
      "Acetylation, methylation, and ribosylation",
      "Glutathione conjugation and peptide coupling"
    ],
    "Quelles réactions biochimiques principales définissent le métabolisme de phase I en créant ou démasquant des groupements fonctionnels polaires ?",
    [
      "L'oxydation, la réduction et l'hydrolyse",
      "La glucuroconjugaison, la sulfatation et la méthylation",
      "L'acétylation, la méthylation et la ribosylation",
      "La conjugaison au glutathion et le couplage peptidique"
    ]
  ],
  [
    "Which superfamily of microsomal hemoproteins localized in the smooth endoplasmic reticulum catalyzes most Phase I drug oxidations?",
    [
      "Cytochrome P450 monooxygenases",
      "Mitochondrial monoamine oxidases",
      "Cytosolic alcohol dehydrogenases",
      "Flavin-containing monooxygenases"
    ],
    "Quelle superfamille d'hémoprotéines microsomales du réticulum endoplasmique lisse catalyse la majorité des oxydations de phase I ?",
    [
      "Les monooxygénases du cytochrome P450",
      "Les monoamine oxydases mitochondriales",
      "Les alcool déshydrogénases cytosoliques",
      "Les flavine-monooxygénases microsomales"
    ]
  ],
  [
    "Which human hepatic Cytochrome P450 enzyme is responsible for metabolizing the largest variety and proportion of clinical medications?",
    [
      "CYP3A4",
      "CYP2D6",
      "CYP1A2",
      "CYP2E1"
    ],
    "Quelle enzyme hépatique humaine du cytochrome P450 assure le métabolisme de la plus large proportion de médicaments prescrits en clinique ?",
    [
      "Le CYP3A4",
      "Le CYP2D6",
      "Le CYP1A2",
      "Le CYP2E1"
    ]
  ],
  [
    "Which Cytochrome P450 isozyme exhibits marked genetic polymorphism, segregating populations into poor, intermediate, extensive, and ultrarapid metabolizers?",
    [
      "CYP2D6",
      "CYP3A4",
      "CYP2E1",
      "CYP1A1"
    ],
    "Quelle isoenzyme du cytochrome P450 présente un polymorphisme génétique prononcé séparant les individus en métaboliseurs lents, intermédiaires ou ultrarapides ?",
    [
      "Le CYP2D6",
      "Le CYP3A4",
      "Le CYP2E1",
      "Le CYP1A1"
    ]
  ],
  [
    "What term designates a pharmacologically inactive precursor molecule that requires metabolic enzymatic transformation in vivo to generate its therapeutic active drug?",
    [
      "A prodrug",
      "An antimetabolite",
      "An allosteric regulator",
      "A xenobiotic substrate"
    ],
    "Quel terme désigne une molécule précurseur inactive qui exige une transformation enzymatique in vivo pour libérer le principe actif thérapeutique ?",
    [
      "Une prodrogue",
      "Un antimétabolite",
      "Un régulateur allostérique",
      "Un substrat xénobiotique"
    ]
  ],
  [
    "Which hepatic enzyme bioactivates the prodrug codeine into its significantly more potent analgesic active metabolite, morphine?",
    [
      "CYP2D6",
      "CYP3A4",
      "CYP1A2",
      "CYP2C9"
    ],
    "Quelle enzyme hépatique assure la bioactivation de la codéine en son métabolite analgésique nettement plus puissant, la morphine ?",
    [
      "Le CYP2D6",
      "Le CYP3A4",
      "Le CYP1A2",
      "Le CYP2C9"
    ]
  ],
  [
    "Which natural chemical constituents in grapefruit juice act as mechanism-based irreversible inhibitors of intestinal CYP3A4, raising oral drug bioavailability?",
    [
      "Furanocoumarins (such as bergamottin)",
      "Ascorbic acid and citric acid salts",
      "Water-soluble citrus pectin fibers",
      "Anthocyanin flavonoid pigments"
    ],
    "Quels constituants naturels du jus de pamplemousse agissent comme inhibiteurs irréversibles du CYP3A4 intestinal, augmentant la biodisponibilité de certains médicaments ?",
    [
      "Les furanocoumarines (comme la bergamottine)",
      "L'acide ascorbique et les sels d'acide citrique",
      "Les fibres d'origine pectique hydrosolubles",
      "Les pigments flavonoïdes de type anthocyanine"
    ]
  ],
  [
    "Which enzyme superfamily catalyzes the transfer of glucuronic acid onto xenobiotics to enhance water solubility during Phase II drug conjugation?",
    [
      "UDP-glucuronosyltransferases (UGT)",
      "Glutathione S-transferases (GST)",
      "Cytosolic sulfotransferases (SULT)",
      "Arylamine N-acetyltransferases (NAT)"
    ],
    "Quelle superfamille d'enzymes catalyse le transfert d'acide glucuronique sur les xénobiotiques pour accroître leur hydrosolubilité lors de la phase II ?",
    [
      "Les UDP-glucuronosyltransférases (UGT)",
      "Les glutathion S-transférases (GST)",
      "Les sulfotransférases cytosoliques (SULT)",
      "Les arylamine N-acétyltransférases (NAT)"
    ]
  ],
  [
    "Which genetically polymorphic Phase II enzyme determines whether tuberculosis patients are classified as slow or rapid acetylators of isoniazid?",
    [
      "N-acetyltransferase 2 (NAT2)",
      "Thiopurine S-methyltransferase (TPMT)",
      "Catechol-O-methyltransferase (COMT)",
      "Glutathione peroxidase 1 (GPX1)"
    ],
    "Quelle enzyme de phase II génétiquement polymorphe détermine si les patients tuberculeux sont qualifiés d'acétyleurs lents ou rapides pour l'isoniazide ?",
    [
      "La N-acétyltransférase 2 (NAT2)",
      "La thiopurine S-méthyltransférase (TPMT)",
      "La catéchol-O-méthyltransférase (COMT)",
      "La glutathion peroxydase 1 (GPX1)"
    ]
  ],

  // --- Elimination, Clearance & Kinetics (Q23 - Q32) ---
  [
    "In first-order elimination kinetics, what happens to the absolute rate of drug removal as plasma concentration declines?",
    [
      "The rate of elimination decreases proportionally with concentration",
      "The rate of elimination remains completely fixed and constant",
      "Elimination stops entirely until tubular secretion is triggered",
      "The elimination rate accelerates exponentially as clearance rises"
    ],
    "Dans une cinétique d'élimination de premier ordre, comment évolue la vitesse absolue d'élimination lorsque la concentration plasmatique diminue ?",
    [
      "La vitesse d'élimination diminue proportionnellement à la concentration",
      "La vitesse d'élimination demeure strictement fixe et constante",
      "L'élimination s'arrête complètement jusqu'à la sécrétion tubulaire",
      "La vitesse d'élimination augmente exponentiellement avec la clairance"
    ]
  ],
  [
    "Which operational characteristic distinguishes zero-order elimination kinetics, as observed during ethanol metabolism or phenytoin toxicity?",
    [
      "A constant amount of drug is cleared per unit of time",
      "A constant fraction of drug is cleared per unit of time",
      "Systemic clearance increases linearly with administered dose",
      "Elimination half-life remains identical across all concentration ranges"
    ],
    "Quelle caractéristique opérationnelle distingue la cinétique d'élimination d'ordre zéro, observée avec l'éthanol ou lors d'un surdosage de phénytoïne ?",
    [
      "Une quantité constante de principe actif est épurée par unité de temps",
      "Une fraction constante de principe actif est épurée par unité de temps",
      "La clairance systémique s'accroît proportionnellement à la dose administrée",
      "La demi-vie d'élimination reste identique quelle que soit la concentration"
    ]
  ],
  [
    "How is the elimination half-life (t1/2) mathematically related to apparent volume of distribution (Vd) and systemic clearance (CL) in first-order kinetics?",
    [
      "Directly proportional to volume of distribution and inversely proportional to clearance",
      "Inversely proportional to volume of distribution and directly proportional to clearance",
      "Directly proportional to both volume of distribution and systemic clearance",
      "Inversely proportional to both volume of distribution and systemic clearance"
    ],
    "Comment la demi-vie d'élimination (t1/2) est-elle mathématiquement reliée au volume de distribution (Vd) et à la clairance (CL) en cinétique d'ordre un ?",
    [
      "Directement proportionnelle au volume et inversement proportionnelle à la clairance",
      "Inversement proportionnelle au volume et directement proportionnelle à la clairance",
      "Directement proportionnelle à la fois au volume et à la clairance systémique",
      "Inversement proportionnelle à la fois au volume et à la clairance systémique"
    ]
  ],
  [
    "Approximately how many elimination half-lives of repeated, regular maintenance dosing are required for a drug to reach steady-state plasma concentration?",
    [
      "About four to five half-lives",
      "Exactly one half-life",
      "Between ten and twelve half-lives",
      "More than twenty half-lives"
    ],
    "Environ combien de demi-vies d'élimination sous posologie d'entretien régulière sont nécessaires pour qu'un médicament atteigne son état d'équilibre plasmatique ?",
    [
      "Environ quatre à cinq demi-vies",
      "Exactement une seule demi-vie",
      "Entre dix et douze demi-vies",
      "Plus de vingt demi-vies"
    ]
  ],
  [
    "What is the clinical pharmacotherapeutic rationale for administering a loading dose of a medication with a long half-life?",
    [
      "To rapidly attain target therapeutic plasma levels without waiting for multiple half-lives",
      "To permanently saturate hepatic Phase I metabolic enzymes to prolong biological efficacy",
      "To completely prevent renal tubular secretion of the therapeutic drug molecule",
      "To permanently displace endogenous albumin ligands across all vascular compartments"
    ],
    "Quelle est la justification thérapeutique de l'administration d'une dose de charge pour un médicament possédant une longue demi-vie d'élimination ?",
    [
      "Atteindre rapidement le plateau thérapeutique sans attendre plusieurs demi-vies",
      "Saturer durablement les enzymes de phase I pour prolonger l'action biologique",
      "Empêcher totalement l'excrétion tubulaire rénale de la molécule active",
      "Déplacer de façon irréversible les ligands physiologiques fixés à l'albumine"
    ]
  ],
  [
    "Which three distinct physiological mechanisms govern net renal drug clearance across the human nephron?",
    [
      "Glomerular filtration, active tubular secretion, and passive tubular reabsorption",
      "Glomerular filtration, macula densa phagocytosis, and loop of Henle proteolysis",
      "Proximal endocytosis, collecting duct pinocytosis, and podocyte exocytosis",
      "Mesangial cell conjugation, distal peritubular pinocytosis, and ureteral diffusion"
    ],
    "Quels sont les trois mécanismes physiologiques distincts qui régissent la clairance rénale nette d'un principe actif dans le néphron humain ?",
    [
      "La filtration glomérulaire, la sécrétion tubulaire active et la réabsorption tubulaire",
      "La filtration glomérulaire, la phagocytose maculaire et la protéolyse de l'anse de Henle",
      "L'endocytose proximale, la pinocytose du canal collecteur et l'exocytose des podocytes",
      "La conjugaison mésangiale, la pinocytose péritubulaire et la diffusion uétérale"
    ]
  ],
  [
    "Why does intravenous sodium bicarbonate infusion hasten the urinary excretion of acidic drugs like aspirin during acute toxic poisoning?",
    [
      "Urine alkalinization ionizes salicylate, trapping it in the lumen by preventing reabsorption",
      "Bicarbonate precipitates salicylate into an insoluble crystal aggregate in collecting ducts",
      "Sodium ions directly displace salicylate from circulating serum albumin binding pockets",
      "Bicarbonate stimulates renal blood flow and accelerates glomerular filtration tenfold"
    ],
    "Pourquoi la perfusion intraveineuse de bicarbonate de soude accélère-t-elle l'élimination urinaire de l'aspirine en cas d'intoxication aiguë ?",
    [
      "L'alcalinisation ionise les salicylés et les piège dans l'urine en bloquant la réabsorption",
      "Le bicarbonate fait précipiter les salicylés sous forme cristalline dans les canaux collecteurs",
      "Les ions sodium détachent directement les salicylés de leurs sites de fixation sur l'albumine",
      "Le bicarbonate augmente le flux sanguin rénal et décuple le débit de filtration glomérulaire"
    ]
  ],
  [
    "Which physicochemical factor prevents an unbound drug molecule from being cleared by passive glomerular filtration at the renal corpuscle?",
    [
      "Large molecular weight exceeding approximately sixty kilodaltons",
      "Strong negative charge on an ultra-small inorganic ion",
      "High chemical solubility in neutral aqueous solutions",
      "Absence of active basolateral organic cation transporters"
    ],
    "Quel facteur physico-chimique empêche une molécule libre d'être épurée par filtration glomérulaire passive au niveau du corpuscule rénal ?",
    [
      "Un poids moléculaire élevé dépassant environ soixante kilodaltons",
      "Une forte charge négative portée par un très petit ion inorganique",
      "Une solubilité chimique élevée dans les solutions aqueuses neutres",
      "L'absence de transporteurs basolatéraux d'ions organiques cationiques"
    ]
  ],
  [
    "How is total systemic clearance (CL) conceptually defined in clinical pharmacokinetic calculations?",
    [
      "The theoretical volume of plasma completely cleared of drug per unit of time",
      "The absolute mass of parent drug molecule excreted unchanged in urine each day",
      "The time interval required to decrease systemic plasma concentration by one half",
      "The percentage of total administered drug bound to circulating plasma proteins"
    ],
    "Comment définit-on conceptuellement la clairance systémique totale (CL) lors des calculs pharmacocinétiques cliniques ?",
    [
      "Le volume théorique de plasma totalement épuré du médicament par unité de temps",
      "La masse absolue de principe actif inchangé éliminée dans les urines chaque jour",
      "L'intervalle de temps nécessaire pour réduire la concentration plasmatique de moitié",
      "Le pourcentage de la dose administrée lié de façon réversible aux protéines du sang"
    ]
  ],
  [
    "Which enzymatic reaction carried out by distal intestinal microflora enables the enterohepatic recycling of drugs excreted in bile?",
    [
      "Hydrolysis of glucuronide conjugates by bacterial beta-glucuronidases",
      "Oxidation of hydroxylated metabolites by microbial Cytochrome P450 enzymes",
      "Decarboxylation of amino acid adducts by anaerobic colonic peptidases",
      "Sulfation of lipophilic aglycones by bacterial sulfotransferase transferases"
    ],
    "Quelle réaction enzymatique réalisée par le microbiote intestinal permet le recyclage entéro-hépatique de molécules éliminées dans la bile ?",
    [
      "L'hydrolyse des dérivés glucuroconjugués par les bêta-glucuronidases bactériennes",
      "L'oxydation des métabolites par des enzymes bactériennes du cytochrome P450",
      "La décarboxylation des adduits peptidiques par les peptidases anaérobies du côlon",
      "La sulfatation des aglycones lipophiles par des sulfotransférases bactériennes"
    ]
  ],

  // --- Pharmacodynamics: Agonism, Antagonism & Receptor Curves (Q33 - Q45) ---
  [
    "In receptor theory, what defines a full agonist at a specific pharmacological receptor subtype?",
    [
      "A ligand that elicits the maximum achievable biological response of the effector system",
      "A ligand that blocks endogenous binding without altering baseline receptor signaling",
      "A ligand that binds preferentially to stabilize only the inactive receptor conformation",
      "A ligand that requires an allosteric cofactor to produce any measurable cellular event"
    ],
    "En pharmacodynamie, qu'est-ce qui caractérise un agoniste entier sur un récepteur pharmacologique donné ?",
    [
      "Un ligand qui déclenche la réponse biologique maximale possible du système effecteur",
      "Un ligand qui bloque la liaison endogène sans modifier le signal de base du récepteur",
      "Un ligand qui stabilise préférentiellement la seule conformation inactive du récepteur",
      "Un ligand qui exige la présence d'un cofacteur allostérique pour déclencher un effet"
    ]
  ],
  [
    "How does a partial agonist behave pharmacodynamically when administered in the presence of a saturating concentration of a full agonist?",
    [
      "It acts functionally as a competitive antagonist, attenuating the maximal response",
      "It synergistically amplifies the overall maximal response beyond one hundred percent",
      "It irreversibly inactivates the receptor population through covalent phosphorylation",
      "It converts the cell-surface receptor into a catalytic intracellular tyrosine kinase"
    ],
    "Comment se comporte un agoniste partiel lorsqu'il est administré en présence d'une concentration saturante d'un agoniste entier ?",
    [
      "Il agit fonctionnellement comme un antagoniste compétitif, diminuant la réponse maximale",
      "Il amplifie l'effet maximal de façon synergique au-delà de cent pour cent de la réponse",
      "Il inactive irréversiblement la population de récepteurs par phosphorylation covalente",
      "Il convertit le récepteur membranaire en une tyrosine kinase intracellulaire catalytique"
    ]
  ],
  [
    "What physiological effect is produced by an inverse agonist upon binding to a receptor displaying constitutive basal signaling activity?",
    [
      "It reduces receptor signaling activity below its spontaneous basal baseline level",
      "It increases receptor signaling to the maximum achievable biological capacity",
      "It preserves basal signaling intact while preventing competitive full agonist binding",
      "It immediately internalizes the receptor without altering baseline downstream phosphorylation"
    ],
    "Quel effet physiologique produit un agoniste inverse lorsqu'il se lie à un récepteur démontrant une activité basale constitutive ?",
    [
      "Il abaisse le niveau de signalisation du récepteur sous son niveau basal spontané",
      "Il élève la signalisation du récepteur jusqu'à la capacité biologique maximale possible",
      "Il préserve le signal basal intact tout en bloquant l'accès à l'agoniste entier compétitif",
      "Il internalise immédiatement le récepteur sans modifier l'état de phosphorylation de base"
    ]
  ],
  [
    "Which graphical modification describes the action of a reversible competitive antagonist on an agonist concentration-response curve?",
    [
      "It shifts the curve rightward to higher concentrations without reducing maximal efficacy",
      "It depresses the maximal ceiling response (Emax) without altering the EC50 concentration",
      "It shifts the curve horizontally leftward while doubling the slope coefficient",
      "It produces a non-parallel downward depression of both potency and ceiling response"
    ],
    "Quelle modification graphique traduit l'effet d'un antagoniste compétitif réversible sur la courbe concentration-réponse d'un agoniste ?",
    [
      "Il déplace la courbe vers la droite vers de plus fortes concentrations sans altérer l'Emax",
      "Il abaisse la réponse maximale (Emax) sans modifier la concentration efficace CE50",
      "Il déplace la courbe parallèlement vers la gauche en doublant le coefficient de pente",
      "Il provoque un affaissement non parallèle de la puissance et de l'efficacité maximale"
    ]
  ],
  [
    "How does an irreversible non-competitive antagonist modify an agonist dose-response curve in a system devoid of spare receptors?",
    [
      "It progressively depresses maximal achievable efficacy (Emax) without curve parallelism",
      "It shifts the curve to lower agonist concentrations with zero modification of Emax",
      "It shifts the entire curve horizontally to the left by an order of magnitude",
      "It transforms the sigmoidal logarithmic curve into an instantaneous linear threshold"
    ],
    "Comment un antagoniste non compétitif irréversible modifie-t-il la courbe dose-réponse d'un agoniste en l'absence de récepteurs de réserve ?",
    [
      "Il abaisse progressivement l'efficacité maximale (Emax) sans préserver le parallélisme",
      "Il translate la courbe vers de plus faibles concentrations d'agoniste sans toucher à l'Emax",
      "Il déplace l'ensemble de la courbe horizontalement vers la gauche d'un ordre de grandeur",
      "Il convertit la courbe sigmoïde logarithmique en une réponse linéaire instantanée"
    ]
  ],
  [
    "What is the fundamental pharmacological distinction between drug potency and drug efficacy?",
    [
      "Potency reflects the concentration needed for an effect, while efficacy reflects maximal response",
      "Potency measures ceiling biological response, while efficacy reflects speed of tissue uptake",
      "Potency depends strictly on hepatic metabolism, while efficacy depends only on renal excretion",
      "Potency characterizes therapeutic window width, while efficacy determines drug elimination half-life"
    ],
    "Quelle est la distinction pharmacologique fondamentale entre la puissance et l'efficacité d'un principe actif ?",
    [
      "La puissance dépend de la concentration requise, tandis que l'efficacité mesure l'effet maximal",
      "La puissance mesure l'effet biologique maximal, tandis que l'efficacité reflète la vitesse tissulaire",
      "La puissance dépend du métabolisme hépatique, tandis que l'efficacité dépend de l'excrétion rénale",
      "La puissance caractérise la marge thérapeutique, tandis que l'efficacité dicte la demi-vie d'élimination"
    ]
  ],
  [
    "What does the median effective concentration (EC50) represent on a graded in vitro concentration-response curve?",
    [
      "The concentration of agonist that produces fifty percent of its maximal biological effect",
      "The administered drug dose that causes lethal toxicity in fifty percent of experimental animals",
      "The concentration at which exactly fifty percent of circulating drug is bound to serum albumin",
      "The threshold concentration where adverse off-target events emerge in fifty percent of patients"
    ],
    "Que représente la concentration efficace médiane (CE50) sur une courbe concentration-réponse graduée in vitro ?",
    [
      "La concentration d'agoniste produisant cinquante pour cent de l'effet biologique maximal",
      "La dose administrée provoquant une toxicité létale chez cinquante pour cent des animaux testés",
      "La concentration à laquelle exactement la moitié du médicament est liée à l'albumine sérique",
      "La concentration seuil d'apparition d'effets indésirables chez cinquante pour cent des sujets"
    ]
  ],
  [
    "What receptor-effector concept explains how a full agonist can elicit a maximal tissue response (Emax) while occupying only a minor fraction of available receptors?",
    [
      "Spare receptors (receptor reserve) coupled to downstream amplification cascades",
      "Irreversible covalent ligand attachment to plasma membrane lipid raft domains",
      "Extremely slow drug dissociation kinetics blocking endocytic receptor internalization",
      "Spontaneous receptor homodimerization occurring independently of agonist occupancy"
    ],
    "Quel concept explique qu'un agoniste puisse déclencher la réponse tissulaire maximale (Emax) en n'occupant qu'une faible fraction des récepteurs ?",
    [
      "Des récepteurs de réserve couplés à des cascades d'amplification intracellulaires",
      "Une fixation covalente irréversible du ligand aux microdomaines lipidiques membranaires",
      "Une dissociation extrêmement lente bloquant l'internalisation des récepteurs par endocytose",
      "Une homodimérisation spontanée des récepteurs indépendante de l'occupation par l'agoniste"
    ]
  ],
  [
    "How does a positive allosteric modulator (PAM) influence signaling at a target receptor?",
    [
      "It binds to an allosteric site to enhance orthosteric agonist affinity or efficacy without activating the receptor alone",
      "It binds directly inside the orthosteric active site to trigger full ion conductance in the absence of endogenous agonist",
      "It irreversibly phosphorylates intracellular serine residues to prevent receptor internalization and degradation",
      "It cleaves endogenous inhibitory subunits to maintain continuous receptor activation indefinitely"
    ],
    "Comment un modulateur allostérique positif (PAM) modifie-t-il la signalisation d'un récepteur cible ?",
    [
      "Il se lie à un site allostérique pour accroître l'affinité ou l'efficacité de l'agoniste sans activer le récepteur seul",
      "Il se lie dans le site orthostérique pour déclencher une conductance ionique maximale en l'absence de ligand",
      "Il phosphoryle irréversiblement des sérines intracellulaires pour empêcher l'internalisation du récepteur",
      "Il clive les sous-unités régulatrices inhibitrices pour maintenir une activation continue du récepteur"
    ]
  ],
  [
    "How is the therapeutic index (TI) of a pharmaceutical substance conventionally calculated in experimental pharmacology?",
    [
      "Median toxic dose (TD50) divided by median effective dose (ED50)",
      "Median effective dose (ED50) divided by median toxic dose (TD50)",
      "Peak plasma concentration (Cmax) divided by volume of distribution (Vd)",
      "Systemic clearance (CL) multiplied by elimination half-life (t1/2)"
    ],
    "Comment calcule-t-on traditionnellement l'indice thérapeutique (IT) d'une substance en pharmacologie expérimentale ?",
    [
      "La dose toxique 50 (DT50) divisée par la dose efficace 50 (DE50)",
      "La dose efficace 50 (DE50) divisée par la dose toxique 50 (DT50)",
      "La concentration plasmatique maximale (Cmax) divisée par le volume (Vd)",
      "La clairance systémique (CL) multipliée par la demi-vie d'élimination (t1/2)"
    ]
  ],
  [
    "Which cardiovascular agent possesses a notoriously narrow therapeutic window, mandating routine therapeutic drug monitoring to prevent life-threatening arrhythmias?",
    [
      "Digoxin",
      "Amoxicillin",
      "Metformin",
      "Atorvastatin"
    ],
    "Quel médicament cardiovasculaire possède une marge thérapeutique notoirement étroite, exigeant un suivi biologique pour prévenir des arythmies mortelles ?",
    [
      "La digoxine",
      "L'amoxicilline",
      "La metformine",
      "L'atorvastatine"
    ]
  ],
  [
    "What term describes a rapid, acute decrease in drug responsiveness occurring after only a few repeated doses administered within a short timeframe?",
    [
      "Tachyphylaxis",
      "Pharmacokinetic tolerance",
      "Receptor upregulation",
      "Idiosyncratic toxicity"
    ],
    "Quel terme désigne une diminution rapide et aiguë de la réponse à un médicament survenant après seulement quelques doses rapprochées ?",
    [
      "La tachyphylaxie",
      "La tolérance pharmacocinétique",
      "La régulation positive des récepteurs",
      "La toxicité idiosyncrasique"
    ]
  ],
  [
    "Which cytosolic protein binds to agonist-activated, GRK-phosphorylated GPCRs to uncouple them from heterotrimeric G proteins and target them for endocytosis?",
    [
      "Beta-arrestin",
      "Calmodulin",
      "Adenylyl cyclase",
      "Phospholipase D"
    ],
    "Quelle protéine cytosolique se lie aux RCPG phosphorylés par les GRK pour les découpler des protéines G et déclencher leur internalisation ?",
    [
      "La bêta-arrestine",
      "La calmoduline",
      "L'adénylate cyclase",
      "La phospholipase D"
    ]
  ],

  // --- Receptor Superfamilies & Intracellular Signaling (Q46 - Q56) ---
  [
    "How many hydrophobic alpha-helical transmembrane domains span the lipid bilayer in the universal architecture of G-protein coupled receptors (GPCRs)?",
    [
      "Seven transmembrane helices",
      "Four transmembrane helices",
      "Twelve transmembrane helices",
      "Two transmembrane helices"
    ],
    "Combien d'hélices alpha transmembranaires hydrophobes traversent la bicouche lipidique dans l'architecture universelle des récepteurs couplés aux protéines G ?",
    [
      "Sept hélices transmembranaires",
      "Quatre hélices transmembranaires",
      "Douze hélices transmembranaires",
      "Deux hélices transmembranaires"
    ]
  ],
  [
    "Which intracellular second messenger is generated from ATP when ligand engagement triggers the Gs protein-adenylyl cyclase cascade?",
    [
      "Cyclic adenosine monophosphate (cAMP)",
      "Inositol 1,4,5-trisphosphate (IP3)",
      "Guanosine diphosphate (GDP)",
      "Nicotinamide adenine dinucleotide"
    ],
    "Quel second messager intracellulaire est produit à partir de l'ATP lorsque le ligand active la cascade protéine Gs-adénylate cyclase ?",
    [
      "L'adénosine monophosphate cyclique (AMPc)",
      "L'inositol 1,4,5-trisphosphate (IP3)",
      "Le guanosine diphosphate (GDP)",
      "Le nicotinamide adénine dinucléotide"
    ]
  ],
  [
    "What immediate enzymatic consequence occurs inside target cells when an extracellular agonist binds to a Gi protein-coupled receptor?",
    [
      "Inhibition of adenylyl cyclase, lowering cytosolic cAMP levels",
      "Activation of adenylyl cyclase, raising cytosolic cAMP levels",
      "Hydrolysis of membrane PIP2 into IP3 and diacylglycerol",
      "Direct autophosphorylation of catalytic tyrosine domains"
    ],
    "Quelle conséquence enzymatique immédiate survient dans la cellule lorsqu'un agoniste se lie à un récepteur couplé à une protéine Gi ?",
    [
      "L'inhibition de l'adénylate cyclase, réduisant le taux d'AMPc cytosolique",
      "L'activation de l'adénylate cyclase, élevant le taux d'AMPc cytosolique",
      "L'hydrolyse du PIP2 membranaire en IP3 et en diacylglycérol",
      "L'autophosphorylation directe de résidus enzymatiques tyrosine"
    ]
  ],
  [
    "Which membrane-associated enzyme is stimulated by activated Gq-alpha subunits to cleave phosphatidylinositol 4,5-bisphosphate into IP3 and DAG?",
    [
      "Phospholipase C-beta",
      "Phospholipase A2",
      "Phosphodiesterase 4",
      "Protein kinase A"
    ],
    "Quelle enzyme membranaire est stimulée par la sous-unité Gq-alpha activée pour cliver le phosphatidylinositol 4,5-bisphosphate en IP3 et DAG ?",
    [
      "La phospholipase C-bêta",
      "La phospholipase A2",
      "La phosphodiestérase 4",
      "La protéine kinase A"
    ]
  ],
  [
    "What primary physiological event is triggered when second messenger IP3 diffuses across the cytosol and binds its receptor on the smooth endoplasmic reticulum?",
    [
      "Release of sequestered calcium ions into the cytosol",
      "Immediate closure of voltage-gated potassium channels",
      "Nuclear translocation of cyclic AMP response element-binding protein",
      "Enzymatic degradation of diacylglycerol by lipid kinases"
    ],
    "Quel événement physiologique majeur déclenche l'IP3 lorsqu'il diffuse dans le cytosol et se lie à ses récepteurs sur le réticulum endoplasmique ?",
    [
      "La libération d'ions calcium séquestrés vers le cytosol",
      "La fermeture immédiate des canaux potassiques dépendants du voltage",
      "La translocation nucléaire de la protéine de liaison à l'élément de réponse à l'AMPc",
      "La dégradation enzymatique du diacylglycérol par des kinases lipidiques"
    ]
  ],
  [
    "Which ion predominantly rushes into the muscle cell through the open pore of the nicotinic acetylcholine receptor, depolarizing the motor endplate?",
    [
      "Sodium influx",
      "Chloride efflux",
      "Potassium influx",
      "Magnesium uptake"
    ],
    "Quel ion pénètre massivement dans la cellule musculaire par le pore ouvert du récepteur nicotinique de l'acétylcholine, dépolarisant la plaque motrice ?",
    [
      "L'influx d'ions sodium",
      "L'efflux d'ions chlorure",
      "L'influx d'ions potassium",
      "La captation de magnésium"
    ]
  ],
  [
    "Which ion traverses the central ionotropic pore of an activated GABA-A receptor to hyperpolarize the post-synaptic neuronal membrane?",
    [
      "Chloride ions",
      "Calcium ions",
      "Potassium ions",
      "Sodium ions"
    ],
    "Quel ion traverse le pore ionotrope central du récepteur GABA-A activé pour hyperpolariser la membrane neuronale postsynaptique ?",
    [
      "Les ions chlorure",
      "Les ions calcium",
      "Les ions potassium",
      "Les ions sodium"
    ]
  ],
  [
    "Which divalent cation lodges within the channel pore of the ionotropic NMDA glutamate receptor at resting membrane potentials until voltage-dependent relief occurs?",
    [
      "Magnesium",
      "Barium",
      "Zinc",
      "Manganese"
    ],
    "Quel cation bivalent obstrue le pore du récepteur ionotrope NMDA du glutamate aux potentiels membranaires de repos jusqu'à dépolarisation suffisante ?",
    [
      "Le magnésium",
      "Le baryum",
      "Le zinc",
      "Le manganèse"
    ]
  ],
  [
    "What initial structural and biochemical event occurs immediately upon ligand binding to the extracellular domain of receptor tyrosine kinases such as EGFR?",
    [
      "Receptor homodimerization followed by autophosphorylation on cytoplasmic tyrosine residues",
      "Cleavage of a tethered peptide sequence followed by heterotrimeric G-protein coupling",
      "Opening of a non-selective pentameric ion pore permeable to monovalent cations",
      "Dissociation of heat shock chaperone proteins followed by direct nuclear translocation"
    ],
    "Quel événement structural et biochimique initial suit la fixation du ligand sur le domaine extracellulaire des récepteurs à activité tyrosine kinase comme l'EGFR ?",
    [
      "L'homodimérisation du récepteur suivie de l'autophosphorylation de résidus tyrosine cytoplasmiques",
      "Le clivage d'un peptide d'ancrage suivi du couplage à une protéine G hétérotrimérique",
      "L'ouverture d'un pore ionique pentamérique non sélectif perméable aux cations monovalents",
      "La dissociation de protéines chaperonnes suivie d'une translocation nucléaire directe"
    ]
  ],
  [
    "Where is the unliganded glucocorticoid receptor located within the cell prior to hormone binding, activation, and nuclear translocation?",
    [
      "In the cytoplasm complexed with molecular chaperone heat shock proteins",
      "Embedded in the outer mitochondrial membrane attached to cytochrome c",
      "Inside the nucleolus physically bound to double-stranded ribosomal DNA",
      "Inserted into the outer lipid monolayer of the plasma membrane"
    ],
    "Où réside le récepteur des glucocorticoïdes avant la fixation de l'hormone, son activation et sa translocation vers le noyau ?",
    [
      "Dans le cytoplasme complexé à des protéines chaperonnes de choc thermique",
      "Inséré dans la membrane externe des mitochondries et fixé au cytochrome c",
      "Dans le nucléole lié physiquement aux séquences d'ADN ribosomique",
      "Ancré dans le feuillet externe de la membrane plasmique cellulaire"
    ]
  ],
  [
    "Which intracellular second messenger accumulates in vascular smooth muscle cells when sildenafil selectively inhibits phosphodiesterase type 5 (PDE5)?",
    [
      "Cyclic guanosine monophosphate (cGMP)",
      "Inositol 1,4,5-trisphosphate (IP3)",
      "Cyclic adenosine diphosphate ribose",
      "Diacylglycerol (DAG)"
    ],
    "Quel second messager intracellulaire s'accumule dans les cellules musculaires lisses vasculaires lorsque le sildénafil inhibe sélectivement la PDE5 ?",
    [
      "Le guanosine monophosphate cyclique (GMPc)",
      "L'inositol 1,4,5-trisphosphate (IP3)",
      "Le ribose-adénosine diphosphate cyclique",
      "Le diacylglycérol (DAG)"
    ]
  ],

  // --- Cardiovascular & Renal Pharmacology (Q57 - Q70) ---
  [
    "Which receptor antagonism explains how propranolol exerts negative inotropic and negative chronotropic effects on the myocardium?",
    [
      "Competitive blockade of cardiac beta-1 adrenergic receptors",
      "Selective blockade of vascular alpha-1 adrenergic receptors",
      "Blockade of cardiac voltage-gated fast sodium channels",
      "Inhibition of sarcoplasmic reticulum ryanodine receptors"
    ],
    "Quel antagonisme de récepteurs explique l'effet inotrope et chronotrope négatif exercé par le propranolol sur le myocarde ?",
    [
      "Le blocage compétitif des récepteurs bêta-1 adrénergiques cardiaques",
      "Le blocage sélectif des récepteurs alpha-1 adrénergiques vasculaires",
      "Le blocage des canaux sodiques rapides voltage-dépendants cardiaques",
      "L'inhibition des récepteurs ryanodine du réticulum sarcoplasmique"
    ]
  ],
  [
    "Which clinically utilized beta-blocker exhibits pronounced cardioselectivity for beta-1 over beta-2 adrenergic receptors at standard therapeutic dosages?",
    [
      "Atenolol",
      "Propranolol",
      "Timolol",
      "Nadolol"
    ],
    "Quel bêtabloquant utilisé en clinique fait preuve d'une cardiosélectivité marquée pour les récepteurs bêta-1 par rapport aux bêta-2 aux doses usuelles ?",
    [
      "L'aténolol",
      "Le propranolol",
      "Le timolol",
      "Le nadolol"
    ]
  ],
  [
    "By what primary mechanism of action do ACE inhibitors such as enalapril lower systemic blood pressure while increasing circulating bradykinin?",
    [
      "Inhibition of the enzymatic conversion of angiotensin I to angiotensin II",
      "Selective competitive antagonism at angiotensin II type 1 (AT1) receptors",
      "Direct pharmacological stimulation of adrenal cortical aldosterone production",
      "Acceleration of the enzymatic degradation of circulating vasodilatory kinins"
    ],
    "Par quel mécanisme d'action principal les inhibiteurs de l'ECA comme l'énalapril abaissent-ils la pression artérielle tout en augmentant la bradykinine ?",
    [
      "L'inhibition de la conversion enzymatique de l'angiotensine I en angiotensine II",
      "L'antagonisme compétitif sélectif des récepteurs AT1 de l'angiotensine II",
      "La stimulation pharmacologique directe de la sécrétion surrénalienne d'aldostérone",
      "L'accélération de la dégradation enzymatique des kinines vasodilatatrices circulantes"
    ]
  ],
  [
    "Which vasoactive inflammatory peptide accumulates in pulmonary tissues during ACE inhibitor therapy to cause a frequent and bothersome dry cough?",
    [
      "Bradykinin",
      "Circulating renin",
      "Endothelin-1",
      "Neuropeptide Y"
    ],
    "Quel peptide vasoactif s'accumule dans le tissu pulmonaire lors d'un traitement par IEC, provoquant une toux sèche rebelle caractéristique ?",
    [
      "La bradykinine",
      "La rénine circulante",
      "L'endothéline-1",
      "Le neuropeptide Y"
    ]
  ],
  [
    "Which vascular receptor is selectively blocked by losartan to suppress angiotensin II-mediated arterial vasoconstriction and aldosterone secretion?",
    [
      "Angiotensin II type 1 (AT1) receptor",
      "Angiotensin II type 2 (AT2) receptor",
      "Vascular endothelin ETA receptor",
      "Arterial alpha-2 adrenergic receptor"
    ],
    "Quel récepteur vasculaire est bloqué sélectivement par le losartan pour supprimer la vasoconstriction et la sécrétion d'aldostérone induites par l'angiotensine II ?",
    [
      "Le récepteur AT1 de l'angiotensine II",
      "Le récepteur AT2 de l'angiotensine II",
      "Le récepteur ETA de l'endothéline vasculaire",
      "Le récepteur alpha-2 adrénergique artériel"
    ]
  ],
  [
    "Which transmembrane ion channel in vascular smooth muscle is blocked by amlodipine to elicit systemic arteriolar vasodilation?",
    [
      "L-type voltage-gated calcium channels",
      "Ryanodine calcium release channels",
      "ATP-sensitive inward potassium channels",
      "Amiloride-sensitive epithelial sodium channels"
    ],
    "Quel canal ionique membranaire du muscle lisse vasculaire est bloqué par l'amlodipine pour provoquer une vasodilatation artériolaire systémique ?",
    [
      "Les canaux calciques voltage-dépendants de type L",
      "Les canaux ryanodine de libération du calcium",
      "Les canaux potassiques dépendants de l'ATP",
      "Les canaux sodiques épithéliaux sensibles à l'amiloride"
    ]
  ],
  [
    "Why are the non-dihydropyridine calcium channel blockers verapamil and diltiazem clinically distinguished from amlodipine in cardiac therapeutics?",
    [
      "They exert prominent depressant actions on sinoatrial node automaticity and AV nodal conduction",
      "They provoke profound reflex peripheral vasoconstriction without affecting vascular tone",
      "They selectively open vascular potassium channels without blocking transmembrane calcium entry",
      "They stimulate cardiac myocyte adenylate cyclase to markedly augment contractility"
    ],
    "Pourquoi les inhibiteurs calciques non dihydropyridiniques comme le vérapamil et le diltiazem sont-ils distingués de l'amlodipine en cardiologie ?",
    [
      "Ils exercent un effet dépresseur marqué sur l'automatisme sinusal et la conduction auriculo-ventriculaire",
      "Ils provoquent une vasoconstriction réflexe intense sans modifier le tonus vasculaire périphérique",
      "Ils ouvrent sélectivement les canaux potassiques sans bloquer l'entrée membranaire de calcium",
      "Ils stimulent l'adénylate cyclase des myocytes cardiaques pour accroître la contractilité"
    ]
  ],
  [
    "Which rate-limiting enzyme in hepatic cholesterol biosynthesis is competitively inhibited by statins such as atorvastatin and rosuvastatin?",
    [
      "HMG-CoA reductase",
      "Squalene monooxygenase",
      "Cholesterol 7-alpha-hydroxylase",
      "Lecithin-cholesterol acyltransferase"
    ],
    "Quelle enzyme limitante de la synthèse hépatique du cholestérol est inhibée de manière compétitive par les statines comme l'atorvastatine ?",
    [
      "L'HMG-CoA réductase",
      "La squalène monooxygénase",
      "La cholestérol 7-alpha-hydroxylase",
      "La lécithine-cholestérol acyltransférase"
    ]
  ],
  [
    "Which integral membrane transport enzyme is inhibited by digoxin, leading to increased intracellular calcium and augmented cardiac inotropy?",
    [
      "Sodium-potassium ATPase (Na+/K+ pump)",
      "Sarcoplasmic reticulum calcium pump (SERCA2a)",
      "Sarcolemmal sodium-calcium exchanger (NCX1)",
      "Gastric proton-potassium ATPase pump"
    ],
    "Quelle enzyme de transport membranaire est inhibée par la digoxine, augmentant le calcium intracellulaire et la force de contraction myocardique ?",
    [
      "La pompe sodium-potassium ATPase (Na+/K+)",
      "La pompe calcique SERCA2a du réticulum",
      "L'échangeur sodium-calcium NCX1 sarcolemmique",
      "La pompe à protons ATPase gastrique"
    ]
  ],
  [
    "Which apical transport protein in the thick ascending limb of the loop of Henle is targeted and inhibited by furosemide?",
    [
      "Sodium-potassium-two chloride cotransporter (NKCC2)",
      "Thiazide-sensitive sodium-chloride cotransporter (NCC)",
      "Amiloride-sensitive epithelial sodium channel (ENaC)",
      "Renal sodium-glucose linked cotransporter 2 (SGLT2)"
    ],
    "Quel transporteur apical de la branche large ascendante de l'anse de Henle est ciblé et inhibé par le furosémide ?",
    [
      "Le cotransporteur sodium-potassium-deux chlorures (NKCC2)",
      "Le cotransporteur sodium-chlorure sensible aux thiazidiques (NCC)",
      "Le canal sodique épithélial sensible à l'amiloride (ENaC)",
      "Le cotransporteur sodium-glucose rénal de type 2 (SGLT2)"
    ]
  ],
  [
    "In which specific nephron segment does hydrochlorothiazide exert its primary diuretic action by inhibiting sodium and chloride reabsorption?",
    [
      "Distal convoluted tubule",
      "Thick ascending limb of Henle",
      "Proximal convoluted tubule",
      "Medullary collecting duct"
    ],
    "Dans quel segment précis du néphron l'hydrochlorothiazide exerce-t-il son action diurétique en bloquant la réabsorption de sodium et de chlore ?",
    [
      "Le tubule contourné distal",
      "La branche large ascendante de Henle",
      "Le tubule contourné proximal",
      "Le canal collecteur médullaire"
    ]
  ],
  [
    "What is the molecular pharmacological mechanism of action of the potassium-sparing diuretic spironolactone in cortical collecting tubules?",
    [
      "Competitive antagonism of intracellular mineralocorticoid (aldosterone) receptors",
      "Direct physical blockade of luminal epithelial sodium channels (ENaC)",
      "Enzymatic inhibition of renal carbonic anhydrase isozyme type II",
      "Allosteric stimulation of basolateral sodium-potassium ATPase pumps"
    ],
    "Quel est le mécanisme pharmacologique moléculaire du diurétique épargneur de potassium spironolactone dans le tubule collecteur cortical ?",
    [
      "L'antagonisme compétitif des récepteurs intracellulaires des minéralocorticoïdes",
      "L'occlusion physique directe des canaux sodiques épithéliaux apicaux (ENaC)",
      "L'inhibition enzymatique de l'anhydrase carbonique rénale de type II",
      "La stimulation allostérique de la pompe sodium-potassium ATPase basolatérale"
    ]
  ],
  [
    "Through which biochemical intermediate do organic nitrates like isosorbide dinitrate stimulate guanylyl cyclase to induce venodilation and reduce cardiac preload?",
    [
      "Nitric oxide radical (NO)",
      "Prostacyclin (PGI2)",
      "Hydrogen sulfide gas",
      "Carbon monoxide gas"
    ],
    "Par quel intermédiaire biochimique les dérivés nitrés stimulent-ils la guanylate cyclase pour induire une veinodilatation et réduire la précharge ?",
    [
      "Le radical monoxyde d'azote (NO)",
      "La prostacycline (PGI2)",
      "Le sulfure d'hydrogène gazeux",
      "Le monoxyde de carbone gazeux"
    ]
  ],
  [
    "Which renal transport protein is selectively inhibited by empagliflozin, promoting urinary glucose excretion and improving cardiovascular outcomes?",
    [
      "Sodium-glucose linked cotransporter 2 (SGLT2)",
      "Sodium-glucose linked cotransporter 1 (SGLT1)",
      "Facilitated glucose transporter 4 (GLUT4)",
      "Renal sodium-hydrogen exchanger 3 (NHE3)"
    ],
    "Quel transporteur rénal est sélectivement inhibé par l'empagliflozine, favorisant la glycosurie urinaire et réduisant les accidents cardiovasculaires ?",
    [
      "Le cotransporteur sodium-glucose de type 2 (SGLT2)",
      "Le cotransporteur sodium-glucose de type 1 (SGLT1)",
      "Le transporteur facilité de glucose de type 4 (GLUT4)",
      "L'échangeur sodium-proton rénal de type 3 (NHE3)"
    ]
  ],

  // --- Autonomic Pharmacology (Q71 - Q80) ---
  [
    "Which autonomic receptor subtype is competitively blocked by atropine to treat severe bradycardia and dry pulmonary secretions?",
    [
      "Muscarinic acetylcholine receptors",
      "Nicotinic neuromuscular receptors",
      "Alpha-1 adrenergic receptors",
      "Beta-2 adrenergic receptors"
    ],
    "Quel sous-type de récepteur autonome est bloqué de façon compétitive par l'atropine pour traiter la bradycardie et tarir les sécrétions ?",
    [
      "Les récepteurs muscariniques de l'acétylcholine",
      "Les récepteurs nicotiniques neuromusculaires",
      "Les récepteurs alpha-1 adrénergiques",
      "Les récepteurs bêta-2 adrénergiques"
    ]
  ],
  [
    "Which synaptic enzyme is reversibly carbamylated and inhibited by neostigmine to treat myasthenia gravis and reverse neuromuscular blockade?",
    [
      "Acetylcholinesterase",
      "Choline acetyltransferase",
      "Dopamine beta-hydroxylase",
      "Catechol-O-methyltransferase"
    ],
    "Quelle enzyme synaptique est carbamylée et inhibée réversiblement par la néostigmine pour traiter la myasthénie et lever un curare ?",
    [
      "L'acétylcholinestérase",
      "La choline acétyltransférase",
      "La dopamine bêta-hydroxylase",
      "La catéchol-O-méthyltransférase"
    ]
  ],
  [
    "What is the pharmacological rationale for administering donepezil to patients with mild-to-moderate Alzheimer's disease?",
    [
      "Reversible inhibition of central acetylcholinesterase, elevating cerebral acetylcholine concentrations",
      "Irreversible competitive antagonism at ionotropic NMDA glutamate receptors to prevent excitotoxicity",
      "Enzymatic dissolution of cerebral neurofibrillary tangles composed of hyperphosphorylated tau proteins",
      "Direct pharmacological stimulation of dopamine synthesis in the nigrostriatal motor pathway"
    ],
    "Quelle est la justification pharmacologique de l'administration de donépézil aux patients atteints de la maladie d'Alzheimer ?",
    [
      "L'inhibition réversible de l'acétylcholinestérase centrale, élevant l'acétylcholine cérébrale",
      "L'antagonisme compétitif irréversible des récepteurs NMDA pour prévenir l'excitotoxicité",
      "La dissolution enzymatique des dégénérescences neurofibrillaires composées de protéine tau",
      "La stimulation pharmacologique directe de la synthèse de dopamine dans la voie striée"
    ]
  ],
  [
    "Which vascular receptor is selectively antagonized by prazosin to relax arteriolar resistance vessels and alleviate benign prostatic hyperplasia?",
    [
      "Alpha-1 adrenergic receptor",
      "Alpha-2 adrenergic receptor",
      "Beta-1 adrenergic receptor",
      "Muscarinic M3 receptor"
    ],
    "Quel récepteur vasculaire est sélectivement antagonisé par la prazosine pour relâcher les artérioles et soulager l'hyperplasie bénigne de la prostate ?",
    [
      "Le récepteur alpha-1 adrénergique",
      "Le récepteur alpha-2 adrénergique",
      "Le récepteur bêta-1 adrénergique",
      "Le récepteur muscarinique M3"
    ]
  ],
  [
    "What central mechanism explains how the antihypertensive agent clonidine lowers systemic sympathetic outflow and arterial blood pressure?",
    [
      "Agonism at presynaptic alpha-2 adrenergic receptors in the brainstem medullary vasomotor center",
      "Competitive blockade of postsynaptic alpha-1 adrenergic receptors on vascular smooth muscle",
      "Direct chemical stimulation of carotid sinus baroreceptor sodium channels",
      "Permanent depletion of norepinephrine storage vesicles in postganglionic sympathetic terminals"
    ],
    "Quel mécanisme central explique comment l'antihypertenseur clonidine diminue le tonus sympathique et abaisse la pression artérielle ?",
    [
      "L'agonisme des récepteurs alpha-2 adrénergiques présynaptiques dans le tronc cérébral",
      "Le blocage compétitif des récepteurs alpha-1 postsynaptiques du muscle lisse vasculaire",
      "La stimulation chimique directe des canaux sodiques des barorécepteurs carotidiens",
      "L'épuisement irréversible des vésicules de noradrénaline des terminaisons sympathiques"
    ]
  ],
  [
    "Which intracellular signaling cascade triggers airway smooth muscle relaxation when albuterol binds to bronchial beta-2 receptors?",
    [
      "Gs protein coupling stimulating adenylyl cyclase, raising intracellular cAMP and activating PKA",
      "Gq protein coupling stimulating phospholipase C, raising intracellular IP3 and cytosolic calcium",
      "Gi protein coupling inhibiting adenylyl cyclase, lowering cAMP and closing potassium channels",
      "Direct ligand-dependent opening of a pentameric chloride channel causing hyperpolarization"
    ],
    "Quelle cascade de signalisation déclenche la bronchodilatation lorsque le salbutamol se lie aux récepteurs bêta-2 bronchiques ?",
    [
      "Le couplage à la protéine Gs activant l'adénylate cyclase, élevant l'AMPc et activant la PKA",
      "Le couplage à la protéine Gq activant la phospholipase C, élevant l'IP3 et le calcium cytosolique",
      "Le couplage à la protéine Gi inhibant l'adénylate cyclase, réduisant l'AMPc et fermant le potassium",
      "L'ouverture directe dépendante du ligand d'un pore chlorure provoquant une hyperpolarisation"
    ]
  ],
  [
    "Why does the depolarizing neuromuscular blocker succinylcholine cause transient muscle fasciculations before flaccid skeletal muscle paralysis?",
    [
      "It acts as a persistent agonist that depolarizes the motor endplate before desensitizing it",
      "It causes an abrupt explosive leakage of calcium through the sarcoplasmic ryanodine receptor",
      "It competitively blocks postjunctional sodium channels without ever altering membrane potential",
      "It triggers immediate complete exocytosis of all presynaptic acetylcholine storage vesicles"
    ],
    "Pourquoi le curare dépolarisant succinylcholine provoque-t-il des fasciculations musculaires transitoires avant la paralysie motrice flasque ?",
    [
      "Il agit comme un agoniste persistant qui dépolarise la plaque motrice avant de la désensibiliser",
      "Il provoque une fuite brutale et massive de calcium par le récepteur ryanodine du réticulum",
      "Il bloque les canaux sodiques postsynaptiques sans modifier initialement le potentiel",
      "Il déclenche l'exocytose immédiate et totale de toutes les vésicules synaptiques présynaptiques"
    ]
  ],
  [
    "How does the non-depolarizing agent rocuronium produce skeletal muscle relaxation during clinical general anesthesia and tracheal intubation?",
    [
      "Competitive antagonism at postjunctional nicotinic acetylcholine receptors at the motor endplate",
      "Presynaptic enzymatic inhibition of motor neuronal choline acetyltransferase synthesis",
      "Direct physical blockade of voltage-gated potassium channels along transverse T-tubules",
      "Allosteric opening of postsynaptic chloride channels causing intense sustained hyperpolarization"
    ],
    "Comment le curare non dépolarisant rocuronium produit-il la paralysie musculaire squelettique requise lors de l'anesthésie générale ?",
    [
      "Par antagonisme compétitif des récepteurs nicotiniques postsynaptiques de la plaque motrice",
      "Par inhibition enzymatique présynaptique de la choline acétyltransférase neuronale",
      "Par occlusion physique directe des canaux potassiques le long des tubules transverses",
      "Par ouverture allostérique de canaux chlorure postsynaptiques provoquant une hyperpolarisation"
    ]
  ],
  [
    "Which presynaptic neurotropic protein complex is enzymatically cleaved by botulinum neurotoxin to block acetylcholine exocytosis?",
    [
      "SNARE core proteins (including SNAP-25, syntaxin, and synaptobrevin)",
      "High-affinity choline reuptake symporters",
      "Voltage-gated P/Q-type calcium channel alpha subunits",
      "Synaptic vesicle vesicular acetylcholine transporters"
    ],
    "Quel complexe protéique présynaptique est clivé par la toxine botulique pour empêcher l'exocytose de l'acétylcholine aux jonctions motrices ?",
    [
      "Les protéines du complexe SNARE (dont SNAP-25, la syntaxine et la synaptobrévine)",
      "Les symporteurs de recapture de haute affinité de la choline",
      "Les sous-unités alpha des canaux calciques dépendants du voltage de type P/Q",
      "Les transporteurs vésiculaires d'acétylcholine des vésicules synaptiques"
    ]
  ],
  [
    "By what chemical mechanism do organophosphate nerve agents and insecticides cause a life-threatening cholinergic crisis?",
    [
      "Covalent phosphorylation of the active-site catalytic serine of acetylcholinesterase",
      "Reversible electrostatic blockade of the ionotropic channel pore of muscarinic receptors",
      "Competitive displacement of calcium ions from the presynaptic active release zone",
      "Enzymatic hydrolysis of postganglionic parasympathetic neurotransmitter storage vesicles"
    ],
    "Par quel mécanisme chimique les insecticides organophosphorés provoquent-ils une crise cholinergique aiguë potentiellement mortelle ?",
    [
      "La phosphorylation covalente de la sérine catalytique du site actif de l'acétylcholinestérase",
      "L'obstruction électrostatique réversible du pore ionique des récepteurs muscariniques",
      "Le déplacement compétitif des ions calcium de la zone active de libération présynaptique",
      "L'hydrolyse enzymatique des vésicules de stockage des neurotransmetteurs parasympathiques"
    ]
  ],

  // --- Antimicrobials & Chemotherapy (Q81 - Q90) ---
  [
    "Which essential bacterial enzymes are covalently acylated and inactivated by beta-lactam antibiotics to halt cell wall peptidoglycan cross-linking?",
    [
      "Penicillin-binding proteins (transpeptidases)",
      "Bacterial DNA topoisomerases and gyrases",
      "Ribosomal peptidyl transferase enzymes",
      "Dihydropteroate synthase enzymes"
    ],
    "Quelles enzymes bactériennes sont acylées et inactivées par les bêta-lactamines pour empêcher la réticulation du peptidoglycane de la paroi ?",
    [
      "Les protéines de liaison aux pénicillines (transpeptidases)",
      "Les ADN topoisomérases et les gyrases bactériennes",
      "Les enzymes peptidyl transférases ribosomiques",
      "Les enzymes dihydroptéroate synthases bactériennes"
    ]
  ],
  [
    "What is the clinical pharmacological rationale for co-formulating clavulanic acid with amoxicillin?",
    [
      "Clavulanic acid acts as a suicide inhibitor of bacterial beta-lactamases, preserving amoxicillin",
      "Clavulanic acid accelerates the rate of amoxicillin diffusion across the mammalian blood-brain barrier",
      "Clavulanic acid acts as an allosteric agonist on host immunoglobulin Fc receptors",
      "Clavulanic acid neutralizes insoluble antibiotic crystals in human renal collecting tubules"
    ],
    "Quelle est la justification pharmacologique de l'association de l'acide clavulanique à l'amoxicilline en thérapeutique anti-infectieuse ?",
    [
      "L'acide clavulanique agit comme un inhibiteur suicide des bêta-lactamases, protégeant l'amoxicilline",
      "L'acide clavulanique accélère le passage de l'amoxicilline à travers la barrière cérébrale",
      "L'acide clavulanique agit comme un agoniste allostérique des récepteurs Fc des immunoglobulines",
      "L'acide clavulanique neutralise les dépôts de cristaux d'antibiotique dans les tubules rénaux"
    ]
  ],
  [
    "To which specific chemical moiety on bacterial cell wall peptidoglycan precursors does vancomycin bind to inhibit transglycosylation?",
    [
      "The D-alanyl-D-alanine terminal dipeptide",
      "The N-acetylglucosamine repeating sugar core",
      "The meso-diaminopimelic acid bridge",
      "The lipopolysaccharide lipid A anchor"
    ],
    "À quel motif chimique spécifique des précurseurs du peptidoglycane la vancomycine se lie-t-elle pour inhiber la transglycosylation ?",
    [
      "Le dipeptide terminal D-alanyl-D-alanine",
      "Le motif glucidique répété de N-acétylglucosamine",
      "Le pont d'acide méso-diaminopimélique",
      "L'ancre lipidique A du lipopolysaccharide"
    ]
  ],
  [
    "Which ribosomal structure is targeted by aminoglycosides such as gentamicin, inducing codon misreading and bactericidal membrane disruption?",
    [
      "The bacterial 30S ribosomal subunit",
      "The bacterial 50S ribosomal subunit",
      "The eukaryotic 40S ribosomal subunit",
      "The eukaryotic 60S ribosomal subunit"
    ],
    "Quelle structure ribosomique est ciblée par les aminosides comme la gentamicine, provoquant des erreurs de lecture et un effet bactéricide ?",
    [
      "La sous-unité ribosomique 30S bactérienne",
      "La sous-unité ribosomique 50S bactérienne",
      "La sous-unité ribosomique 40S eucaryote",
      "La sous-unité ribosomique 60S eucaryote"
    ]
  ],
  [
    "Which ribosomal target is reversibly bound by macrolide antibiotics like azithromycin to inhibit bacterial protein translation elongation?",
    [
      "The bacterial 50S ribosomal subunit",
      "The bacterial 30S ribosomal subunit",
      "The bacterial RNA polymerase core",
      "The DNA topoisomerase II enzyme"
    ],
    "Quelle cible ribosomique est liée de façon réversible par les macrolides comme l'azithromycine pour bloquer l'élongation de la traduction bactérienne ?",
    [
      "La sous-unité ribosomique 50S bactérienne",
      "La sous-unité ribosomique 30S bactérienne",
      "Le cœur de l'ARN polymérase bactérienne",
      "L'enzyme ADN topoisomérase II"
    ]
  ],
  [
    "Which bacterial enzymes essential for relieving DNA topological supercoiling during replication are inhibited by fluoroquinolones like ciprofloxacin?",
    [
      "DNA gyrase and topoisomerase IV",
      "DNA ligase and replicative helicase",
      "RNA primase and ribonuclease H",
      "Single-stranded DNA binding proteins"
    ],
    "Quelles enzymes bactériennes indispensables pour relâcher le surenroulement de l'ADN pendant la réplication sont inhibées par la ciprofloxacine ?",
    [
      "L'ADN gyrase et la topoisomérase IV",
      "L'ADN ligase et l'hélicase réplicative",
      "L'ARN primase et la ribonucléase H",
      "Les protéines de fixation à l'ADN simple brin"
    ]
  ],
  [
    "Which enzymatic step in bacterial de novo folate biosynthesis is competitively inhibited by sulfonamides such as sulfamethoxazole?",
    [
      "Dihydropteroate synthase",
      "Dihydrofolate reductase",
      "Ribonucleotide reductase",
      "Thymidylate synthase"
    ],
    "Quelle étape enzymatique de la biosynthèse de novo des folates chez les bactéries est inhibée de façon compétitive par les sulfamides ?",
    [
      "La dihydroptéroate synthase",
      "La dihydrofolate réductase",
      "La ribonucléotide réductase",
      "La thymidylate synthase"
    ]
  ],
  [
    "Which enzyme in microbial folate metabolism is selectively inhibited by trimethoprim, acting synergistically with sulfamethoxazole in co-trimoxazole?",
    [
      "Bacterial dihydrofolate reductase",
      "Bacterial dihydropteroate synthase",
      "Bacterial ribonucleotide reductase",
      "Mammalian dihydrofolate reductase"
    ],
    "Quelle enzyme du métabolisme microbien des folates est sélectivement inhibée par le triméthoprime, en synergie avec le sulfaméthoxazole ?",
    [
      "La dihydrofolate réductase bactérienne",
      "La dihydroptéroate synthase bactérienne",
      "La ribonucléotide réductase bactérienne",
      "La dihydrofolate réductase des mammifères"
    ]
  ],
  [
    "Which fungal Cytochrome P450-dependent enzyme is selectively inhibited by fluconazole, halting the biosynthesis of fungal membrane ergosterol?",
    [
      "Lanosterol 14-alpha demethylase (CYP51)",
      "Squalene epoxidase monooxygenase",
      "Beta-1,3-glucan cell wall synthase",
      "Chitin synthase transferase type II"
    ],
    "Quelle enzyme dépendante du cytochrome P450 fongique est sélectivement inhibée par le fluconazole, bloquant la synthèse de l'ergostérol membranaire ?",
    [
      "La lanostérol 14-alpha déméthylase (CYP51)",
      "La squalène époxydase monooxygénase",
      "La bêta-1,3-glucane synthase pariétale",
      "La chitine synthase de type II"
    ]
  ],
  [
    "How does the polyene antifungal amphotericin B disrupt fungal plasma membranes to cause rapid, lethal ion leakage?",
    [
      "It binds to membrane ergosterol, aggregating into transmembrane pores that leak potassium and magnesium",
      "It competitively blocks nuclear import proteins required for fungal transcription factor shuttling",
      "It irreversibly acetylates mitochondrial ATP synthase complexes, halting oxidative phosphorylation",
      "It enzymatically digests extracellular structural mannoprotein fibrils in the outer fungal cell wall"
    ],
    "Comment l'antifongique polyène amphotéricine B détruit-il les membranes fongiques pour provoquer une fuite ionique létale ?",
    [
      "Elle se lie à l'ergostérol et s'agrège en pores transmembranaires laissant fuir le potassium",
      "Elle bloque de façon compétitive les importines nécessaires au transfert des facteurs de transcription",
      "Elle acétyle irréversiblement les complexes de l'ATP synthase mitochondriale fongique",
      "Elle digère enzymatiquement les fibrilles de mannoprotéines dans la paroi externe du champignon"
    ]
  ],

  // --- CNS, Analgesics & Toxicology/Antidotes (Q91 - Q100) ---
  [
    "Which enzyme system is inhibited by traditional nonsteroidal anti-inflammatory drugs (NSAIDs) like ibuprofen to suppress pro-inflammatory prostanoids?",
    [
      "Cyclooxygenase (both COX-1 and COX-2)",
      "The 5-lipoxygenase enzyme system",
      "Cytosolic phospholipase A2 enzymes",
      "Microsomal prostaglandin E synthases"
    ],
    "Quel système enzymatique est inhibé par les anti-inflammatoires non stéroïdiens classiques comme l'ibuprofène pour bloquer les prostanoïdes ?",
    [
      "La cyclooxygénase (à la fois COX-1 et COX-2)",
      "Le système de la 5-lipoxygénase",
      "Les enzymes phospholipases A2 cytosoliques",
      "Les prostaglandines E synthases microsomales"
    ]
  ],
  [
    "How does aspirin fundamentally differ from other traditional NSAIDs in its molecular mechanism of cyclooxygenase inhibition?",
    [
      "It irreversibly acetylates a catalytic serine residue within the cyclooxygenase channel",
      "It chelates catalytic heme iron atoms within the active site of cyclooxygenase enzymes",
      "It acts strictly as an allosteric non-covalent competitive inhibitor of prostanoid receptors",
      "It directly hydrolyzes arachidonic acid before metabolic oxygenation can be initiated"
    ],
    "En quoi l'aspirine diffère-t-elle fondamentalement des autres AINS dans son mécanisme moléculaire d'inhibition des cyclooxygénases ?",
    [
      "Elle acétyle irréversiblement une sérine catalytique dans le canal des cyclooxygénases",
      "Elle chélate les atomes de fer héminique au sein du site catalytique des cyclooxygénases",
      "Elle agit strictement comme un inhibiteur allostérique non covalent des récepteurs",
      "Elle hydrolyse directement l'acide arachidonique avant toute réaction d'oxygénation"
    ]
  ],
  [
    "Which intracellular signaling mechanism is activated when morphine binds to mu-opioid receptors on primary afferent and projection pain neurons?",
    [
      "Gi protein coupling that inhibits adenylyl cyclase, closes calcium channels, and opens potassium channels",
      "Gs protein coupling that stimulates adenylyl cyclase, elevating cAMP and depolarizing nociceptors",
      "Gq protein coupling that activates phospholipase C, mobilizing endoplasmic reticulum calcium spikes",
      "Direct ligand-gated opening of a non-selective cation channel permeable to extracellular sodium"
    ],
    "Quel mécanisme de signalisation est déclenché lorsque la morphine se lie aux récepteurs opioïdes mu sur les neurones nociceptifs ?",
    [
      "Le couplage à la protéine Gi inhibant l'adénylate cyclase, fermant le calcium et ouvrant le potassium",
      "Le couplage à la protéine Gs stimulant l'adénylate cyclase, augmentant l'AMPc et dépolarisant",
      "Le couplage à la protéine Gq activant la phospholipase C, libérant le calcium du réticulum",
      "L'ouverture directe par le ligand d'un pore cationique non sélectif perméable au sodium"
    ]
  ],
  [
    "Which neurotransmitter transport protein is selectively inhibited by fluoxetine to prolong synaptic monoaminergic signaling in major depression?",
    [
      "Serotonin reuptake transporter (SERT)",
      "Norepinephrine reuptake transporter (NET)",
      "Dopamine active reuptake transporter (DAT)",
      "Vesicular monoamine transporter type 2 (VMAT2)"
    ],
    "Quel transporteur de neurotransmetteur est sélectivement inhibé par la fluoxétine pour prolonger le signal synaptique dans la dépression ?",
    [
      "Le transporteur de recapture de la sérotonine (SERT)",
      "Le transporteur de recapture de la noradrénaline (NET)",
      "Le transporteur actif de la dopamine (DAT)",
      "Le transporteur vésiculaire des monoamines de type 2 (VMAT2)"
    ]
  ],
  [
    "How do benzodiazepines like diazepam allosterically modulate the GABA-A receptor channel complex in the central nervous system?",
    [
      "Positive allosteric modulation that increases the opening frequency of the chloride channel in response to GABA",
      "Direct orthosteric agonism that locks the central chloride pore open independently of endogenous GABA",
      "Negative allosteric modulation that prolongs the open duration of postjunctional sodium channels",
      "Competitive blockade of astrocytic GABA reuptake transporters, raising extracellular neurotransmitter levels"
    ],
    "Comment les benzodiazépines comme le diazépam modulent-elles le récepteur-canal GABA-A dans le système nerveux central ?",
    [
      "Par modulation allostérique positive augmentant la fréquence d'ouverture du canal chlorure sous l'effet du GABA",
      "Par agonisme orthostérique direct maintenant le pore chlorure ouvert sans nécessité de GABA endogène",
      "Par modulation allostérique négative prolongeant la durée d'ouverture des canaux sodiques postsynaptiques",
      "Par blocage compétitif des transporteurs astrocytaires de recapture du GABA, élevant le taux synaptique"
    ]
  ],
  [
    "Which pure competitive opioid receptor antagonist is administered as an emergency clinical antidote to reverse life-threatening respiratory arrest?",
    [
      "Naloxone",
      "Naltrexone",
      "Buprenorphine",
      "Methadone"
    ],
    "Quel antagoniste compétitif pur des récepteurs opioïdes est administré en urgence pour lever une dépression respiratoire mortelle par surdosage ?",
    [
      "La naloxone",
      "La naltrexone",
      "La buprénorphine",
      "La méthadone"
    ]
  ],
  [
    "Which competitive antagonist binds specifically to the benzodiazepine recognition site on the GABA-A receptor to reverse sedation?",
    [
      "Flumazenil",
      "Physostigmine",
      "Dantrolene",
      "Dexmedetomidine"
    ],
    "Quel antagoniste compétitif spécifique du site des benzodiazépines sur le récepteur GABA-A est utilisé pour lever la sédation induite ?",
    [
      "Le flumazénil",
      "La physostigmine",
      "Le dantrolène",
      "La dexmédétomidine"
    ]
  ],
  [
    "Why is intravenous N-acetylcysteine administered as an antidote following an acute toxic overdose of acetaminophen (paracetamol)?",
    [
      "It serves as a cysteine precursor to replenish hepatic glutathione stores, neutralizing the toxic metabolite NAPQI",
      "It directly binds and chelates parent acetaminophen molecules, accelerating their precipitation in the bile duct",
      "It irreversibly inactivates Cytochrome P450 2E1 to permanently prevent all intestinal paracetamol absorption",
      "It competitively blocks renal proximal tubular reabsorption, inducing immediate forced alkaline diuresis"
    ],
    "Pourquoi la N-acétylcystéine est-elle administrée comme antidote à la suite d'une intoxication aiguë au paracétamol ?",
    [
      "Elle fournit de la cystéine pour reconstituer le glutathion hépatique et neutraliser le métabolite réactif NAPQI",
      "Elle chélate directement le paracétamol circulant en provoquant sa précipitation rapide dans la bile",
      "Elle inactive irréversiblement le CYP2E1 pour stopper définitivement l'absorption digestive du principe actif",
      "Elle bloque compétitivement la réabsorption tubulaire proximale, induisant une diurèse alcaline forcée"
    ]
  ],
  [
    "What is the specific therapeutic objective of administering pralidoxime in conjunction with atropine during acute organophosphate poisoning?",
    [
      "To chemically reactivate phosphorylated acetylcholinesterase before irreversible enzyme aging occurs",
      "To competitively antagonize postsynaptic muscarinic acetylcholine receptors throughout autonomic ganglia",
      "To directly bind and sequester circulating organophosphate molecules within the intravascular space",
      "To accelerate the hepatic glucuronidation of organophosphate metabolites via phase II conjugations"
    ],
    "Quel est l'objectif thérapeutique spécifique de l'administration de pralidoxime associée à l'atropine lors d'une intoxication aux organophosphorés ?",
    [
      "Réactiver chimiquement l'acétylcholinestérase phosphorylée avant le phénomène irréversible de vieillissement",
      "Antagoniser de façon compétitive les récepteurs muscariniques postsynaptiques dans tous les ganglions",
      "Chélater directement les molécules d'organophosphorés circulant dans le compartiment intravasculaire",
      "Accélérer la glucuroconjugaison hépatique des dérivés organophosphorés par les enzymes de phase II"
    ]
  ],
  [
    "Which positively charged chemical antidote is administered intravenously to neutralize the systemic anticoagulant activity of unfractionated heparin?",
    [
      "Protamine sulfate",
      "Vitamin K1 (Phytomenadione)",
      "Idarucizumab",
      "Aminocaproic acid"
    ],
    "Quel antidote chimique de charge positive est administré par voie intraveineuse pour neutraliser l'effet anticoagulant de l'héparine non fractionnée ?",
    [
      "Le sulfate de protamine",
      "La vitamine K1 (phytoménadione)",
      "L'idarucizumab",
      "L'acide aminocaproïque"
    ]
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
  name: 'Pharmacology & Drug Mechanisms',
  nameFr: 'Pharmacologie et Mécanismes Thérapeutiques',
  slug: SLUG,
  category: 'science',
  tags: ['pharmacology', 'medicine'],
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

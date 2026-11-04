const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'microbiology-and-bacterial-strains';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Bacterial Morphology, Cytology & Cell Wall
  ["What differential staining technique, developed by Hans Christian Gram in 1884, classifies bacteria into two broad structural groups?",
    ["The Gram stain, based on cell wall peptidoglycan thickness and crystal violet retention", "The Ziehl-Neelsen acid-fast stain for mycobacterial mycolic acid retention in waxy lipid cell envelopes", "The Schaeffer-Fulton endospore staining method using malachite green", "The Fontana silver impregnation stain for delicate spirochetes"],
    "Quelle technique de coloration différentielle mise au point en 1884 sépare les bactéries en deux groupes structuraux majeurs ?",
    ["La coloration de Gram, reposant sur l'épaisseur du peptidoglycane et la rétention du cristal violet", "La coloration acido-résistante de Ziehl-Neelsen ciblant les acides mycoliques de la paroi cireuse lipidique", "La coloration d'endospores de Schaeffer-Fulton utilisant le vert de malachite", "L'imprégnation argentique de Fontana révélant les spirochètes délicats"]],

  ["What alternating disaccharide polymer cross-linked by short oligopeptides constitutes the structural backbone of the bacterial murein sacculus?",
    ["Peptidoglycan (alternating N-acetylglucosamine and N-acetylmuramic acid chains)", "Lipopolysaccharide (lipid A, core oligosaccharide, and repeating O-antigen polysaccharide chains)", "Teichoic acid (ribitol phosphate polymer)", "Alginate (mannuronic acid and guluronic acid block copolymer)"],
    "Quel hétéropolymère réticulé par de courts peptides forme le squelette rigide du sacculus bactérien ?",
    ["Le peptidoglycane (chaînes alternées de N-acétylglucosamine et d'acide N-acétylmuramique)", "Le lipopolysaccharide (lipide A, cœur oligosaccharidique et chaînes polyosidiques de l'antigène O)", "L'acide teichoïque (polymère de ribitol phosphate)", "L'alginate (copolymère d'acides mannuronique et guluronique)"]],

  ["Which enzymes, targeted by beta-lactam antibiotics, catalyze the final transpeptidation cross-linking of peptidoglycan stem peptides?",
    ["Penicillin-binding proteins (PBPs, exhibiting transpeptidase activity)", "Topoisomerases II and IV relieving supercoiling torsional strain during transcription and replication", "DNA-directed RNA polymerases", "Bacterial aminoacyl-tRNA synthetases"],
    "Quelles enzymes catalysent la transpeptidation terminale reliant les chaînes peptidiques du peptidoglycane et sont la cible des bêta-lactamines ?",
    ["Les protéines de liaison à la pénicilline (PLP ou PBP, dotées d'activité transpeptidase)", "Les topoisomérases II et IV de relaxation de l'ADN relâchant les supertours lors de la réplication", "Les ARN polymérases dépendantes de l'ADN", "Les aminoacyl-ARNt synthétases bactériennes"]],

  ["What anionic glycerol or ribitol phosphate polymers are anchored exclusively within the thick cell walls of Gram-positive bacteria?",
    ["Teichoic acids and lipoteichoic acids, contributing to cell wall charge and divalent cation binding", "Lipopolysaccharides, forming the asymmetric outer membrane leaflet permeability barrier to hydrophobic solutes", "Porin proteins, forming hydrophilic transmembrane diffusion channels", "Lipooligosaccharides, mediating mucosal adherence in mucosal pathogens"],
    "Quels polymères anioniques de glycérol ou ribitol phosphate sont ancrés dans la paroi épaisse des bactéries à Gram positif ?",
    ["Les acides teichoïques et lipoteichoïques, maintenant la charge pariétale et chélatant les cations", "Les lipopolysaccharides, constituant le feuillet externe de la membrane externe imperméable aux solutés", "Les porines membranaires, formant des canaux hydrophiles de diffusion passive", "Les lipooligosaccharides, facilitant l'adhésion sur les muqueuses respiratoires"]],

  ["What toxic component embedded in the outer membrane of Gram-negative bacteria acts as a potent endotoxin and pyrogen?",
    ["Lipid A, the hydrophobic anchor moiety of lipopolysaccharide (LPS)", "Dipicolinic acid, complexed with calcium in resting bacterial endospores", "Flagellin, the globular protein monomer of the helical filament", "Peptidoglycan monomer fragments released during cell wall synthesis"],
    "Quelle fraction hydrophobe du lipopolysaccharide (LPS) de la membrane externe des bactéries Gram-négatives agit comme endotoxine pyrogène ?",
    ["Le lipide A, le domaine d'ancrage hydrophobe et toxique du lipopolysaccharide", "L'acide dipicolinique, complexé au calcium dans les endospores bactériennes", "La flagelline, la sous-unité protéique globulaire constituant le filament", "Les muropeptides solubles relargués lors du renouvellement de la paroi"]],

  ["What fluid-filled compartment lies between the inner cytoplasmic membrane and the outer membrane in Gram-negative bacteria?",
    ["The periplasmic space (or periplasm), containing hydrolytic enzymes, chaperones, and transport systems", "The nucleoid region, containing condensed circular genomic DNA chromosomes and associated architecture proteins", "The carboxysome organelle, encapsulating RuBisCO enzymes for carbon fixation", "The gas vesicle matrix, providing buoyant flotation in photosynthetic cyanobacteria"],
    "Quel compartiment aqueux sépare la membrane plasmique interne de la membrane externe chez les bactéries à Gram négatif ?",
    ["L'espace périplasmique (ou périplasme), abritant des hydrolases, des chaperons et des transporteurs", "La région du nucléoïde, contenant le chromosome circulaire condensé et les protéines architecturales associées", "Le carboxysome, séquestrant les molécules de RuBisCO pour la fixation du CO2", "La vacuole gazeuse, assurant la flottabilité des cyanobactéries aquatiques"]],

  ["What specialized protein channels span the outer membrane of Gram-negative bacteria to allow passive diffusion of small hydrophilic nutrients?",
    ["Porins (such as OmpF and OmpC in Escherichia coli)", "ATP-binding cassette (ABC) primary active transporters", "Proton-translocating F-type ATP synthases", "Type IV secretion channel complexes"],
    "Quelles protéines canaux trimériques de la membrane externe des Gram-négatifs permettent la diffusion passive de petites molécules hydrophiles ?",
    ["Les porines (comme OmpF et OmpC chez Escherichia coli)", "Les transporteurs actifs primaires à cassette ABC", "Les ATP synthases membranaires de type F", "Les complexes de sécrétion de macromolécules de type IV"]],

  ["What gelatinous or mucous polysaccharide layer outer envelope protects bacteria from phagocytosis and desiccation?",
    ["The bacterial capsule (or glycocalyx, such as the K-antigen in Escherichia coli)", "The crystalline S-layer comprised of self-assembling protein or glycoprotein two-dimensional lattice arrays", "The peptidoglycan murein sacculus polymer", "The plasma membrane phospholipid bilayer"],
    "Quelle enveloppe glucidique externe protège certaines bactéries contre la phagocytose par les macrophages et la dessiccation ?",
    ["La capsule bactérienne (ou glycocalyx, correspondant à l'antigène capsulaire K)", "La couche S paracristalline formée de glycoprotéines auto-assemblées en réseau bidimensionnel protecteur", "Le sacculus de peptidoglycane formant l'exosquelette rigide", "La bicouche phospholipidique de la membrane cytoplasmique interne"]],

  ["Which bacterial genus naturally lacks a rigid peptidoglycan cell wall and incorporates host sterols into its flexible plasma membrane?",
    ["Mycoplasma (such as Mycoplasma pneumoniae)", "Mycobacterium (such as Mycobacterium tuberculosis)", "Streptococcus (such as Streptococcus pyogenes)", "Pseudomonas (such as Pseudomonas aeruginosa)"],
    "Quel genre bactérien est naturellement dépourvu de paroi de peptidoglycane et incorpore des stérols dans sa membrane plasmique ?",
    ["Le genre Mycoplasma (comme Mycoplasma pneumoniae)", "Le genre Mycobacterium (comme Mycobacterium tuberculosis)", "Le genre Streptococcus (comme Streptococcus pyogenes)", "Le genre Pseudomonas (comme Pseudomonas aeruginosa)"]],

  ["What monomolecular crystalline envelope, consisting of self-assembling protein or glycoprotein subunits, coats the exterior of many bacteria and archaea?",
    ["The S-layer (surface layer), functioning in structural protection and molecular sieving", "The biofilm extracellular polymeric substance (EPS) matrix enclosing structured bacterial macro-colonies", "The periplasmic peptidoglycan gel matrix", "The hyaluronic acid slime layer envelope"],
    "Quelle nappe paracristalline monomoléculaire de protéines ou glycoprotéines tapisse la périphérie de nombreuses bactéries et archées ?",
    ["La couche S (surface layer), participant à la protection et au tamisage moléculaire", "La matrice extracellulaire polysaccharidique (EPS) des biofilms matures protégeant les macrocolonies", "Le gel périplasmique entourant la mince couche de peptidoglycane", "Le feutrage d'acide hyaluronique constituant la couche muqueuse externe"]],

  // 11-20: Appendages & Motility
  ["What multi-protein rotary molecular motor drives the locomotion of flagellated bacteria across liquid environments?",
    ["The bacterial flagellum basal body (stator MotA/MotB and rotor MS/C rings powered by proton-motive force)", "The actomyosin contractile ring complex driving eukaryotic cytokinesis and amoeboid pseudopod contraction", "The kinesin microtubule-walking molecular motor", "The dynein axonemal sliding doublet machinery"],
    "Quel moteur moléculaire rotatif ancré dans les enveloppes propulse les bactéries flagellées dans les milieux liquides ?",
    ["Le corps basal du flagelle bactérien (stator MotA/MotB et rotor anneaux MS/C mû par force proton-motrice)", "Le complexe de l'anneau contractile acto-myosique assurant la cytocinèse et la contraction chez les eucaryotes", "Le moteur moléculaire de kinésine marchant sur microtubules", "L'appareil de glissement d'axonème ciliaire à dynéine"]],

  ["What alternating swimming pattern characterizes the chemotactic behavior of peritrichously flagellated bacteria like Escherichia coli?",
    ["Runs (counterclockwise flagellar rotation forming a coherent bundle) and tumbles (clockwise rotation causing reorientation)", "Continuous clockwise rotation interrupted by retrograde cellular contractions and passive Stokes Brownian drift phases", "Synchronous gliding motility driven by focal adhesion complexes", "Helical corkscrew burrowing powered by internal endoflagella"],
    "Quel comportement alterné caractérise la chimiotaxie d'une bactérie péritriche comme Escherichia coli en milieu liquide ?",
    ["La course rectiligne (rotation antihoraire en faisceau) et la culbute (rotation horaire désorganisant le faisceau)", "Une rotation horaire ininterrompue entrecoupée de contractions rétrogrades et de phases de dérive brownienne passive", "Une motilité par glissement continu entretenue par des adhésions focales", "Une reptation hélicoïdale en tire-bouchon propulsée par des endoflagelles"]],

  ["What energy source powers the rotation of the bacterial flagellar motor in most neutral-pH terrestrial bacteria?",
    ["The proton-motive force (transmembrane proton gradient Delta p), driving H+ flux through MotA/MotB", "Direct hydrolysis of cytoplasmic adenosine triphosphate (ATP) molecules by dedicated hexameric transport motors", "The sodium-motive force (transmembrane Na+ gradient) in marine vibrios", "High-energy phosphoenolpyruvate group translocation transfer"],
    "Quelle source d'énergie alimente directement la rotation du moteur flagellaire chez la plupart des bactéries à pH neutre ?",
    ["La force proton-motrice (gradient de protons Delta p), via le flux d'ions H+ dans MotA/MotB", "L'hydrolyse directe de molécules d'adénosine triphosphate (ATP) cytoplasmique par des moteurs hexamériques", "La force sodium-motrice (gradient d'ions Na+) chez les vibrions marins alcaliphiles", "Le transfert de groupements phosphate à haut potentiel via le phosphoénolpyruvate"]],

  ["What specialized surface appendages mediate twitching motility across solid substrates through cycles of pilus extension, tethering, and retraction?",
    ["Type IV pili (powered by hexameric ATPases PilB for extension and PilT for retraction)", "Sex pili (mediating plasmid conjugative transfer across specialized mating pairs between donor and recipient cells)", "Common fimbriae (Type I pili mediating mannose-sensitive adherence)", "Curli fibers (amyloid-like fibers mediating biofilm adherence)"],
    "Quels appendices filamenteux permettent la mobilité par saccades (twitching motility) par extension et rétraction successives ?",
    ["Les pili de type IV (actionnés par les ATPases hexamériques PilB pour l'extension et PilT pour la rétraction)", "Les pili sexuels (responsables de l'appariement lors de la conjugaison plasmidique entre cellules donneuse et réceptrice)", "Les fimbriae communes (pili de type I responsables de l'adhésion mannose-dépendante)", "Les fibres curli (fibres amyloïdes bactériennes assurant la cohésion du biofilm)"]],

  ["What rigid helical protein polymer forms the external propelling filament of the bacterial flagellum?",
    ["Flagellin (encoded by the fliC gene, organized in an 11-protofilament cylinder)", "Tubulin (forming alpha and beta heterodimer hollow tubules that assemble into eukaryotic mitotic spindles)", "Actin (forming microfilaments with barbed and pointed ends)", "Pilin (assembled via the chaperone-usher secretion pathway)"],
    "Quel polymère protéique hélicoïdal constitue le filament externe rigide propulseur du flagelle bactérien ?",
    ["La flagelline (codée par le gène fliC et polymérisée en un cylindre de 11 protofilaments)", "La tubuline (formant des tubules creux d'hétérodimères alpha et bêta constituant le fuseau mitotique eucaryote)", "L'actine (formant des microfilaments polarisés avec extrémités barbues)", "La piline (sécrétée et assemblée par la machinerie chaperon-usher)"]],

  ["What sensory transduction system allows motile bacteria to detect chemical gradients and modulate flagellar motor switching?",
    ["Methyl-accepting chemotaxis proteins (MCPs) coupled to the histidine kinase CheA and response regulator CheY", "G-protein coupled receptors coupled to cyclic AMP second messenger cascades and downstream serine/threonine protein kinases", "Receptor tyrosine kinases triggering downstream MAP kinase cascades", "Phosphoenolpyruvate carbohydrate phosphotransferase sugar permeases"],
    "Quel système de transduction sensorielle permet aux bactéries mobiles de détecter les gradients chimiques et de réguler leurs culbutes ?",
    ["Les protéines de chimiotaxie acceptrices de méthyle (MCP) couplées à l'histidine kinase CheA et CheY", "Les récepteurs couplés aux protéines G relayés par l'adénylate cyclase et les cascades de protéines kinases A", "Les récepteurs à activité tyrosine kinase activant les cascades MAP kinases", "Les perméases glucidiques du système phosphotransférase à phosphoénolpyruvate"]],

  ["What flagellar arrangement features a single flagellum located strictly at one pole of the bacterial cell?",
    ["Monotrichous polar flagellation (as observed in Pseudomonas aeruginosa)", "Lophotrichous polar flagellation (a tuft of multiple flagella at one pole)", "Amphitrichous flagellation (single or multiple flagella at both opposite poles)", "Peritrichous flagellation (flagella distributed uniformly all over the cell surface)"],
    "Comment qualifie-t-on la disposition flagellaire caractérisée par un unique flagelle inséré à l'un des pôles cellulaires ?",
    ["Une ciliature polaire monotriche (telle qu'observée chez Pseudomonas aeruginosa)", "Une ciliature polaire lophotriche (une touffe de plusieurs flagelles à un pôle)", "Une ciliature amphitriche (un ou plusieurs flagelles insérés aux deux pôles opposés)", "Une ciliature péritriche (des flagelles répartis sur toute la surface de la cellule)"]],

  ["What specialized internal flagella, situated in the periplasmic space between inner and outer membranes, propel spirochetes with a corkscrew motion?",
    ["Endoflagella (or axial filaments, as in Treponema pallidum and Borrelia burgdorferi)", "Paracrystalline S-layer glycoprotein spirals encasing the entire perimeter of cell envelopes", "Extracellular curli amyloid fibers", "Type IV bundle-forming pili"],
    "Quels flagelles internes logés dans l'espace périplasmique confèrent aux spirochètes leur mobilité ondulatoire en tire-bouchon ?",
    ["Les endoflagelles (ou filaments axiaux, caractéristiques de Treponema et Borrelia)", "Les spirales glycoprotéiques de la couche S paracristalline ceinturant tout le périmètre cellulaire", "Les fibres amyloïdes externes de type curli", "Les pili de type IV formant des faisceaux contractiles"]],

  ["What short, hair-like proteinaceous surface projections enable uropathogenic Escherichia coli to adhere tightly to urinary epithelium?",
    ["Fimbriae (or Type 1 and P pili, bearing adhesin tip proteins like FimH and PapG)", "Flagella, generating hydrodynamic thrust against fluid flow through continuous helical rotation", "Endoflagella, rotating within the periplasmic space", "Bacteriophage tail spikes, hydrolyzing surface polysaccharides"],
    "Quels appendices filamenteux courts et nombreux permettent aux souches uropathogènes d'Escherichia coli d'adhérer à l'épithélium vésical ?",
    ["Les fimbriae (ou pili de type 1 et P, porteurs d'adhésines distales comme FimH et PapG)", "Les flagelles, fournissant la poussée hydrodynamique contre le flux urinaire par rotation hélicoïdale continue", "Les endoflagelles périplasmiques, assurant une motilité hélicoïdale interne", "Les spicules caudaux de bactériophages, dégradant les récepteurs polysaccharidiques"]],

  ["What amyloid-like extracellular protein fibers assembled by enteric bacteria contribute to cellular aggregation and biofilm matrix structure?",
    ["Curli fibers (encoded by the csg gene operon)", "Cellulose polysaccharide fibrils organized into rigid protective plant cell wall networks", "Flagellin flagellar fragments", "Colicin bactericidal filaments"],
    "Quelles fibres amyloïdes protéiques extracellulaires synthétisées par les entérobactéries participent à l'agrégation et au biofilm ?",
    ["Les fibres curli (codées par les opérons csgA et csgB)", "Les microfibrilles polysaccharidiques de cellulose organisées en réseaux pariétaux rigides", "Les fragments de flagelline détachés des flagelles", "Les filaments bactéricides de colicines membranaires"]],

  // 21-30: Bacterial Genome, Plasmids & Mobile Elements
  ["What dense, non-membrane-bound cytoplasmic region contains the compacted bacterial chromosome?",
    ["The nucleoid (or bacterial nuclear body)", "The periplasmic compartment containing hydrolytic and nutrient binding proteins", "The carboxysome inclusion body", "The magnetosome lipid-bound organelle"],
    "Quelle région cytoplasmique dépourvue de membrane nucléaire renferme le chromosome bactérien condensé ?",
    ["Le nucléoïde (ou appareil nucléaire bactérien)", "Le compartiment périplasmique contenant les hydrolases et protéines de capture de nutriments", "Le corps d'inclusion du carboxysome", "L'organelle membranaire du magnétosome"]],

  ["Which bacterial topoisomerase introduces negative supercoils into double-stranded DNA to relieve torsional strain during transcription and replication?",
    ["DNA gyrase (a type II topoisomerase consisting of GyrA and GyrB subunits)", "DNA topoisomerase I, relaxing negative supercoils without ATP hydrolysis via transient single-strand nicks", "DNA ligase, forming covalent phosphodiester bonds", "DNA polymerase III holoenzyme, synthesizing leading and lagging strands"],
    "Quelle topoisomérase bactérienne de type II introduit des supertours négatifs dans l'ADN double brin pour relâcher les tensions de torsion ?",
    ["L'ADN gyrase (une topoisomérase II constituée des sous-unités GyrA et GyrB)", "L'ADN topoisomérase I, relâchant les supertours négatifs sans ATP via une coupure monocaténaire transitoire", "L'ADN ligase, catalysant la formation de liaisons phosphodiester", "L'ADN polymérase III, répliquant les brins précoce et retardé"]],

  ["What small, autonomously replicating extrachromosomal circular DNA molecules frequently carry antibiotic resistance genes in bacteria?",
    ["Plasmids", "Prophages", "Transposons", "Integrons"],
    "Quelles petites molécules d'ADN bicaténaire circulaire extrachromosomiques se répliquent de manière autonome et portent souvent des résistances ?",
    ["Les plasmides", "Les prophages", "Les transposons", "Les intégrons"]],

  ["What active partition system ensures that low-copy-number plasmids are faithfully segregated to both daughter cells during cell division?",
    ["The ParABS plasmid partitioning system (ParA ATPase, ParB DNA-binding protein, and parS centromere-like site)", "The FtsZ tubulin-like contractile divisome ring orchestrating cytokinesis at the cellular division site", "The MinCDE oscillation gradient machinery", "The RecA homologous recombination protein filament"],
    "Quel système actif de partitionnement garantit la ségrégation fidèle des plasmides à faible nombre de copies lors de la division ?",
    ["Le système ParABS (l'ATPase ParA, la protéine ParB et le site parS pseudo-centromérique)", "L'anneau contractile du divisome formé par la tubuline bactérienne FtsZ orchestrant la division au septum", "Le système de positionnement de l'anneau par gradient d'oscillation MinCDE", "Le filament de recombinaison homologue formé par la protéine RecA"]],

  ["What discrete genetic elements can mobilize and transpose from one genomic location to another via a transposase enzyme?",
    ["Transposons (and insertion sequences, IS elements)", "Pathogenicity islands lacking terminal inverted repeats", "Ribosomal RNA operons (rrn loci)", "Bacterial promoter-operator regulons"],
    "Quels éléments génétiques discrets sont capables de se déplacer et de s'insérer en d'autres sites génomiques grâce à une transposase ?",
    ["Les transposons (et les séquences d'insertion, éléments IS)", "Les îlots de pathogénicité dépourvus de répétitions inversées terminales", "Les opérons codant les ARN ribosomiques (loci rrn)", "Les régulons bactériens régis par un opérateur commun"]],

  ["What genetic assembly platform captures and expresses exogenous gene cassettes through site-specific recombination catalyzed by the IntI integrase?",
    ["An integron (comprising an intI gene, attI attachment site, and Pc promoter)", "A conjugative transfer operon (tra regulon encoding the type IV secretion pilus assembly)", "A bacterial restriction-modification gene cassette", "A CRISPR spacer-repeat adaptive immune array"],
    "Quelle plateforme génétique capture et exprime des cassettes de gènes par recombinaison spécifique grâce à l'intégrase IntI ?",
    ["Un intégron (constitué du gène intI, du site attI et d'un promoteur commun Pc)", "Un opéron de transfert conjugatif bactérien (régulon tra codant l'assemblage du pilus de sécrétion type IV)", "Une cassette de gènes du système de restriction-modification", "Un réseau de séquences répétées CRISPR et d'espaceurs antiviraux"]],

  ["What large genomic regions, acquired via horizontal gene transfer, encode virulence determinants and show distinct G+C content from the core genome?",
    ["Pathogenicity islands (PAIs, often flanked by tRNA genes and direct repeats)", "Housekeeping metabolic gene operons encoding universal core biosynthetic enzymes", "Prophage satellite cryptic plasmids", "Ribosomal protein gene clusters"],
    "Quelles régions génomiques étendues acquises par transfert horizontal portent des gènes de virulence et diffèrent par leur taux de G+C ?",
    ["Les îlots de pathogénicité (souvent bordés de gènes d'ARNt et de répétitions directes)", "Les opérons de gènes de ménage codant le métabolisme central et les enzymes universelles de biosynthèse", "Les plasmides cryptiques satellites associés aux bactériophages", "Les grappes de gènes codant les protéines ribosomiques structurales"]],

  ["What histone-like nucleoid-associated proteins contribute to condensing and organizing the bacterial chromosome into topological looped domains?",
    ["Nucleoid-associated proteins (NAPs, such as HU, IHF, H-NS, and Fis)", "Histone H1, H2A, H2B, H3, and H4 octamers wrapping eukaryotic chromosomal chromatin into nucleosomes", "Cohesin and condensin structural maintenance rings", "Single-stranded DNA-binding proteins (SSB)"],
    "Quelles petites protéines basiques bactériennes s'associent à l'ADN pour compacter le chromosome en domaines topologiques en boucles ?",
    ["Les protéines associées au nucléoïde (PAN ou NAP, comme HU, IHF, H-NS et Fis)", "Les octamères d'histones eucaryotes H1, H2A, H2B, H3 et H4 enroulant l'ADN chromosomique en nucléosomes", "Les complexes annulaires de cohésine et de condensine eucaryotes", "Les protéines de liaison à l'ADN simple brin (SSB)"]],

  ["What bacterial topoisomerase decatenates (untangles) interlocking circular daughter chromosomes following bidirectional genomic replication?",
    ["DNA topoisomerase IV (composed of ParC and ParE subunits)", "DNA topoisomerase I (omega protein relaxing transcription-induced negative supercoils)", "DNA gyrase (GyrA2GyrB2 heterotetramer)", "Bacterial RecBCD helicase-nuclease complex"],
    "Quelle topoisomérase bactérienne sépare et déconcatène les deux chromosomes circulaires fils enchevêtrés en fin de réplication ?",
    ["L'ADN topoisomérase IV (constituée des sous-unités ParC et ParE)", "L'ADN topoisomérase I (protéine oméga relâchant les supertours négatifs induits par la transcription)", "L'ADN gyrase (hétérotétramère GyrA2GyrB2)", "Le complexe hélicase-nucléase RecBCD de recombinaison"]],

  ["What bacterial genetic system enforces plasmid retention by killing plasmid-free segregant daughter cells through an unstable antitoxin and stable toxin?",
    ["Toxin-antitoxin (TA) addiction modules (such as CcdA/CcdB and Hok/Sok systems)", "Restriction-modification endonucleases and methyltransferases protecting genomic sites against phage invasion", "CRISPR-Cas adaptive immunity complexes", "The stringent response alarmone synthesis relay"],
    "Quel système génétique plasmidique d'addiction élimine les cellules filles ayant perdu le plasmide grâce à un poison stable et un antidote labile ?",
    ["Les modules toxine-antitoxine (TA, comme les systèmes CcdA/CcdB et Hok/Sok)", "Les enzymes de restriction associées aux méthyltransférases protectrices immunisant contre l'invasion phagique", "Les complexes immunitaires adaptatifs bactériens CRISPR-Cas", "Le relais de synthèse des alarmones de la réponse stringente"]],

  // 31-40: Horizontal Gene Transfer
  ["What mechanism of horizontal gene transfer involves direct cell-to-cell contact and transfer of single-stranded DNA through a multiprotein bridge?",
    ["Bacterial conjugation (mediated by a Type IV secretion system and relaxosome complex)", "Natural genetic transformation from free environmental DNA fragments via membrane competence translocators", "Bacteriophage-mediated generalized transduction", "Electroporation via high-voltage membrane destabilization"],
    "Quel mécanisme de transfert génétique horizontal exige un contact physique direct et le transfert d'un brin d'ADN via un pont multiprotéique ?",
    ["La conjugaison bactérienne (médiée par un système de sécrétion de type IV et un relaxosome)", "La transformation génétique naturelle à partir d'ADN libre dissous via les translocateurs membranaires de compétence", "La transduction généralisée médiée par un bactériophage", "L'électroporation par déstabilisation membranaire sous haut voltage"]],

  ["What specialized enzyme makes a site-specific single-stranded nick at the origin of transfer (oriT) to initiate conjugative DNA transfer?",
    ["A relaxase (such as TraI, forming a covalent 5'-phosphotyrosine relaxosome intermediate)", "A restriction endonuclease (such as EcoRI, generating staggered cohesive sticky ends)", "A transposase (such as TnpA)", "A site-specific integrase (such as IntI)"],
    "Quelle enzyme spécialisée clive un brin unique d'ADN au niveau de l'origine de transfert (oriT) pour initier le transfert conjugatif ?",
    ["La relaxase (comme TraI, formant une liaison covalente 5'-phosphotyrosine avec l'ADN)", "Une endonucléase de restriction (comme EcoRI, générant des extrémités cohésives débordantes)", "Une transposase spécifique (comme TnpA)", "Une intégrase spécifique de site (comme IntI)"]],

  ["What mechanism of horizontal gene transfer involves the active uptake and stable chromosomal integration of naked extracellular DNA fragments?",
    ["Natural transformation (mediated by Com competence proteins, such as in Streptococcus pneumoniae)", "Bacterial conjugation through conjugative pili bridging donor and recipient cytoplasm", "Specialized viral transduction by lysogenic temperate phages", "Outer membrane vesicle budding and endocytosis"],
    "Quel mode de transfert génétique horizontal consiste en la capture active et l'intégration chromosomique d'ADN libre dans l'environnement ?",
    ["La transformation naturelle (médiée par les protéines de compétence Com, comme chez le pneumocoque)", "La conjugaison bactérienne par pili sexuels de transfert reliant les cytoplasmes donneur et receveur", "La transduction spécialisée par des phages tempérés lysogènes", "Le bourgeonnement et la fusion de vésicules de membrane externe"]],

  ["Which bacteriophage-mediated process mistakenly packages random fragments of host bacterial chromosome into phage heads instead of viral DNA?",
    ["Generalized transduction (as carried out by phages P1 in Escherichia coli or P22 in Salmonella)", "Specialized transduction (involving lambda phage excision adjacent to attB)", "Bacterial conjugation through the conjugative mating junction", "Lysogenic conversion encoding bacterial exotoxins"],
    "Quel mécanisme de transfert génétique viral encapside accidentellement des fragments quelconques d'ADN bactérien dans la capside du phage ?",
    ["La transduction généralisée (comme celle assurée par le phage P1 ou P22)", "La transduction spécialisée (faisant intervenir l'excision du phage lambda près d'attB)", "La conjugaison plasmidique via la jonction de conjugaison", "La conversion lysogénique conférant l'expression d'exotoxines"]],

  ["What mechanism of horizontal gene transfer occurs when a temperate prophage excises imprecisely from the bacterial chromosome along with adjacent host genes?",
    ["Specialized transduction (such as lambda phage carrying gal or bio operons)", "Generalized transduction packaging random chromosomal debris into pseudo-virion capsules", "Natural competence transformation through Com channels", "Electroporative high-voltage DNA plasmid transformation"],
    "Quel mode de transfert survient lorsqu'un prophage tempéré s'excise imparfaitement en emportant des gènes bactériens adjacents au site d'insertion ?",
    ["La transduction spécialisée (comme le phage lambda emportant les opérons gal ou bio)", "La transduction généralisée empaquetant des fragments aléatoires du chromosome dans la capside virale", "La transformation par compétence naturelle via les canaux Com", "La transformation plasmidique induite par électroporation artificielle"]],

  ["What cellular physiological state, regulated by pheromones or nutrient starvation, permits bacteria to bind and import extracellular DNA?",
    ["Natural genetic competence (regulated by ComA/ComK cascades in Bacillus subtilis)", "The stationary phase stringent arrest state induced by alarmone nucleotide accumulation", "The SOS DNA repair hypermutable response", "The sporulation forespore engulfment phase"],
    "Quel état physiologique régulé par des phéromones ou la carence nutritionnelle autorise une bactérie à capturer et internaliser de l'ADN exogène ?",
    ["La compétence génétique naturelle (régulée par la cascade ComA/ComK chez Bacillus subtilis)", "L'état d'arrêt métabolique de phase stationnaire sous réponse stringente et accumulation d'alarmones", "La réponse SOS hypermutable de réparation des cassures de l'ADN", "La phase d'englobement de la préspore lors de la sporulation"]],

  ["What bacterial strain designation describes an Escherichia coli cell carrying the F factor integrated directly into its main circular chromosome?",
    ["An Hfr strain (High frequency of recombination strain)", "An F+ male donor strain carrying an autonomous episome", "An F- female recipient strain devoid of sex factors", "An F' (F-prime) strain carrying chromosomal donor genes"],
    "Quelle dénomination désigne une souche d'Escherichia coli dont le facteur de fertilité F est intégré de façon stable dans le chromosome ?",
    ["Une souche Hfr (souche à haute fréquence de recombinaison)", "Une souche F+ mâle donneuse portant le facteur F sous forme autonome", "Une souche F- femelle réceptrice dépourvue de facteur F", "Une souche F prime portant des gènes chromosomiques sur le plasmide"]],

  ["What adaptive bacterial defense system cuts foreign bacteriophage or plasmid DNA using RNA-guided Cas endonucleases?",
    ["The CRISPR-Cas system (Clustered Regularly Interspaced Short Palindromic Repeats)", "The restriction-modification system using type II restriction enzymes and protective methyltransferases", "The RecBCD homologous recombination repair pathway", "The mismatch repair MutS/MutL excision pathway"],
    "Quel système bactérien d'immunité adaptative clive l'ADN étranger de bactériophages ou plasmides grâce à des nucléases guidées par ARN ?",
    ["Le système CRISPR-Cas (Clustered Regularly Interspaced Short Palindromic Repeats)", "Le système de restriction-modification utilisant des enzymes de type II et des méthyltransférases protectrices", "La voie de réparation par recombinaison homologue RecBCD", "La voie de correction des mésappariements post-réplicatifs MutS/MutL"]],

  ["What host defense system protects bacterial DNA from cleavage by its own restriction endonucleases?",
    ["DNA methylation of specific recognition sequences by cognate DNA methyltransferases", "Chromatin histone compaction shielding DNA target sites from enzymatic endonuclease attack and cleavage", "Supercoiling by topoisomerase IV hiding recognition sequences", "Single-stranded DNA binding by SSB protective filaments"],
    "Quel mécanisme protecteur protège l'ADN génomique bactérien contre l'attaque de ses propres endonucléases de restriction ?",
    ["La méthylation des séquences cibles par des ADN méthyltransférases spécifiques", "La condensation chromatinienne par des histones masquant les sites cibles contre l'attaque des endonucléases", "Le surenroulement par la topoisomérase IV masquant les séquences", "La fixation de protéines SSB protectrices sur l'ADN simple brin"]],

  ["What phenomenon describes the acquisition of new phenotypic traits (such as diphtheria toxin production) by a bacterium due to a lysogenic prophage?",
    ["Lysogenic conversion (or phage conversion)", "Generalized horizontal transformation via naked environmental DNA uptake", "Homologous transposon insertion", "Bacterial conjugative retrotransfer"],
    "Quel phénomène désigne l'acquisition d'un nouveau caractère phénotypique (comme la toxine diphtérique) par lysogénie d'un prophage ?",
    ["La conversion lysogénique (ou conversion phagique)", "La transformation horizontale généralisée via l'import actif d'ADN libre dissous", "L'insertion homologue de transposons réplicatifs", "Le rétrotransfert plasmidique conjugatif"]],

  // 41-50: Bacterial Metabolism & Energetics
  ["What primary glycolytic pathway in Escherichia coli breaks down glucose to two pyruvate molecules with a net yield of 2 ATP and 2 NADH?",
    ["The Embden-Meyerhof-Parnas (EMP) pathway", "The Entner-Doudoroff (ED) alternative pathway", "The oxidative pentose phosphate (PPP) pathway", "The glyoxylate bypass shortcut cycle"],
    "Quelle voie principale de glycolyse chez Escherichia coli dégrade le glucose en deux pyruvates avec un gain net de 2 ATP et 2 NADH ?",
    ["La voie d'Embden-Meyerhof-Parnas (EMP)", "La voie alternative d'Entner-Doudoroff (ED)", "La voie oxydative des pentoses phosphates (PPP)", "Le cycle de dérivation du glyoxylate"]],

  ["What alternative glycolytic pathway, commonly used by Pseudomonas species, yields only 1 net ATP, 1 NADH, and 1 NADPH per glucose molecule?",
    ["The Entner-Doudoroff (ED) pathway, utilizing 2-keto-3-deoxy-6-phosphogluconate (KDPG) aldolase", "The Embden-Meyerhof-Parnas classical glycolytic pathway yielding two net ATP and two NADH per glucose", "The Wood-Ljungdahl reductive acetyl-CoA carbon pathway", "The Calvin-Benson-Bassham photosynthetic cycle"],
    "Quelle voie glycolytique alternative employée par les Pseudomonas produit un gain net de seulement 1 ATP, 1 NADH et 1 NADPH par glucose ?",
    ["La voie d'Entner-Doudoroff (ED), utilisant l'aldolase du 2-céto-3-désoxy-6-phosphogluconate (KDPG)", "La voie glycolytique classique d'Embden-Meyerhof-Parnas produisant deux ATP et deux NADH par mole de glucose", "La voie réductrice de l'acétyl-CoA de Wood-Ljungdahl", "Le cycle de fixation photosynthétique de Calvin-Benson-Bassham"]],

  ["What metabolic bypass allows bacteria growing on acetate or fatty acids to replenish TCA cycle intermediates without losing carbon as CO2?",
    ["The glyoxylate shunt (or glyoxylate bypass, employing isocitrate lyase and malate synthase)", "The Entner-Doudoroff pathway of glucose oxidation utilizing 2-keto-3-deoxy-6-phosphogluconate aldolase cleavage", "The mixed acid fermentation pathway of enterobacteria", "The stickland reaction fermentation of amino acid pairs"],
    "Quel shunt métabolique permet aux bactéries croissant sur acétate d'alimenter le cycle de Krebs sans perdre de carbone sous forme de CO2 ?",
    ["Le shunt du glyoxylate (faisant intervenir l'isocitrate lyase et la malate synthase)", "La voie d'Entner-Doudoroff d'oxydation alternative du glucose utilisant le clivage catalytique du KDPG aldolase", "La fermentation acide mixte caractéristique des entérobactéries", "La réaction de désamination couplée de Stickland pour les acides aminés"]],

  ["What type of anaerobic fermentation, carried out by Escherichia coli and Salmonella, produces lactate, acetate, succinate, ethanol, H2, and CO2?",
    ["Mixed acid fermentation (yielding a positive methyl red test)", "Butanediol (2,3-butanediol) fermentation (yielding a positive Voges-Proskauer test)", "Homolactic fermentation (yielding exclusively lactic acid)", "Alcoholic fermentation (yielding ethanol and carbon dioxide)"],
    "Quel type de fermentation anaérobie produit un mélange d'acides formique, acétique, lactique et succinique chez Escherichia coli ?",
    ["La fermentation acide mixte (donnant une réaction positive au rouge de méthyle)", "La fermentation 2,3-butanediolique (donnant un test de Voges-Proskauer positif)", "La fermentation homolactique (produisant exclusivement du lactate)", "La fermentation alcoolique classique produisant éthanol et CO2"]],

  ["What end product of butanediol fermentation is oxidized to diacetyl and detected in the classic Voges-Proskauer diagnostic test?",
    ["Acetoin (acetyl methyl carbinol)", "Pyruvate generated by glycolytic Embden-Meyerhof oxidation", "Formaldehyde", "Glyceraldehyde"],
    "Quel intermédiaire neutre de la fermentation butylèneglycolique réagit dans le test diagnostique de Voges-Proskauer après oxydation en diacétyle ?",
    ["L'acétoïne (acétylméthylcarbinol)", "Le pyruvate issu de l'oxydation glycolytique d'Embden-Meyerhof", "Le formaldéhyde", "Le glycéraldéhyde"]],

  ["What metal-containing enzyme complex catalyzes the reduction of atmospheric dinitrogen (N2) to ammonia (NH3) in diazotrophic bacteria?",
    ["Nitrogenase (consisting of the MoFe protein and Fe protein, irreversibly inhibited by O2)", "Nitrate reductase (reducing nitrate to nitrite in anaerobic respiration using molybdenum cofactor)", "Urease (hydrolyzing urea to carbon dioxide and ammonia)", "Hydrogenase (catalyzing reversible oxidation of molecular H2)"],
    "Quel complexe enzymatique à cofacteur métallique catalyse la réduction de l'azote atmosphérique (N2) en ammoniac (NH3) chez les bactéries fixatrices ?",
    ["La nitrogénase (constituée d'une protéine à Mo-Fe et d'une protéine à Fe, détruite par l'O2)", "La nitrate réductase (réduisant le nitrate en nitrite en anaérobiose grâce à un cofacteur à molybdène)", "L'uréase (hydrolysant l'urée en ammoniac et dioxyde de carbone)", "L'hydrogénase (catalysant l'oxydation réversible du dihydrogène H2)"]],

  ["What differentiated, thick-walled cells in filamentous cyanobacteria maintain an anaerobic environment for oxygen-sensitive nitrogenase enzymes?",
    ["Heterocysts", "Akinetes", "Hormogonia", "Carboxysomes"],
    "Quelles cellules différenciées à paroi épaisse des cyanobactéries filamenteuses créent un microenvironnement anoxique pour fixer l'azote ?",
    ["Les hétérocystes", "Les akinètes", "Les hormogonies", "Les carboxysomes"]],

  ["What terminal electron acceptor is reduced to nitrite, nitric oxide, nitrous oxide, and dinitrogen during dissimilatory bacterial denitrification?",
    ["Nitrate (NO3-)", "Sulfate (SO4 2-)", "Ferric iron (Fe3+)", "Fumarate"],
    "Quel accepteur terminal d'électrons est réduit en nitrite, monoxyde d'azote, oxyde nitreux puis N2 lors de la dénitrification respiratoire ?",
    ["Le nitrate (NO3-)", "Le sulfate (SO4 2-)", "Le fer ferrique (Fe3+)", "Le fumarate"]],

  ["Which physiological group of obligate chemolithoautotrophic bacteria oxidizes ammonia (NH3) to nitrite (NO2-)?",
    ["Ammonia-oxidizing bacteria (such as Nitrosomonas)", "Nitrite-oxidizing bacteria (such as Nitrobacter)", "Sulfate-reducing bacteria (such as Desulfovibrio)", "Methanotrophic bacteria (such as Methylococcus)"],
    "Quel groupe physiologique de bactéries chimiolithotrophes oxyde l'ammoniac (NH3) en nitrite (NO2-) au cours de la nitrification ?",
    ["Les bactéries nitritantes ou ammoniaco-oxydantes (comme Nitrosomonas)", "Les bactéries nitratantes ou nitrito-oxydantes (comme Nitrobacter)", "Les bactéries sulfato-réductrices (comme Desulfovibrio)", "Les bactéries méthanotrophes (comme Methylococcus)"]],

  ["Which bacterial genus of obligately anaerobic sporing bacilli obtains energy through the coupled fermentation of amino acid pairs (the Stickland reaction)?",
    ["Clostridium (such as Clostridium sporogenes)", "Bacillus (such as Bacillus subtilis)", "Lactobacillus (such as Lactobacillus acidophilus)", "Corynebacterium (such as Corynebacterium glutamicum)"],
    "Quel genre bactérien anaérobie strict tire son énergie de la fermentation couplée de paires d'acides aminés (réaction de Stickland) ?",
    ["Le genre Clostridium (comme Clostridium sporogenes)", "Le genre Bacillus (comme Bacillus subtilis)", "Le genre Lactobacillus (comme Lactobacillus acidophilus)", "Le genre Corynebacterium (comme Corynebacterium glutamicum)"]],

  // 51-60: Bacterial Growth, Physiology & Stress Responses
  ["What tubulin homolog protein polymerizes into a contractile ring at mid-cell to orchestrate bacterial binary fission cytokinesis?",
    ["FtsZ (Filamenting temperature-sensitive mutant Z)", "MreB (actin homolog determining rod shape)", "Crescentin (intermediate filament homolog in Caulobacter)", "MinC (inhibitor of division septum assembly)"],
    "Quelle protéine bactérienne homologue de la tubuline polymérise au milieu de la cellule pour former l'anneau contractile de division ?",
    ["FtsZ (Filamenting temperature-sensitive mutant Z)", "MreB (homologue de l'actine maintenant la forme en bâtonnet)", "La crescentine (homologue des filaments intermédiaires chez Caulobacter)", "MinC (inhibiteur de l'assemblage de l'anneau de division)"]],

  ["What dynamic protein oscillation system in Escherichia coli prevents FtsZ ring assembly at cell poles, ensuring division occurs precisely at mid-cell?",
    ["The MinCDE system (MinC/MinD pole-to-pole oscillation driven by MinE stimulation)", "The nucleoid occlusion system mediated by SlmA binding to conserved SBS chromosomal sequence motifs", "The ParABS plasmid segregation machinery", "The ClpXP ATP-dependent chaperone-protease complex"],
    "Quel système oscillatoire protéique empêche la polymérisation de FtsZ aux pôles pour positionner la division exactement au centre cellulaire ?",
    ["Le système MinCDE (oscillation pôle à pôle de MinC/MinD sous contrôle de MinE)", "Le système d'occlusion du nucléoïde médié par la protéine SlmA fixée sur des motifs chromosomiques SBS", "La machinerie de ségrégation plasmidique ParABS", "Le complexe chaperon-protéase ATP-dépendant ClpXP"]],

  ["What phase of bacterial population growth in closed batch culture exhibits constant, maximal, logarithmic cell doubling?",
    ["The exponential phase (or log phase)", "The lag phase (metabolic adaptation without division)", "The stationary phase (growth rate equals death rate)", "The death phase (logarithmic decline in viable cells)"],
    "Quelle phase de la courbe de croissance bactérienne en milieu fermé non renouvelé présente un taux de division maximal et constant ?",
    ["La phase exponentielle (ou phase logarithmique)", "La phase de latence (adaptation métabolique sans division)", "La phase stationnaire (le taux de croissance compense la mortalité)", "La phase de déclin (mortalité exponentielle des cellules viables)"]],

  ["What specialized alarmone nucleotides mediate the bacterial stringent response during amino acid starvation and uncharged tRNA accumulation?",
    ["Guanosine tetraphosphate and pentaphosphate ((p)ppGpp, synthesized by RelA and SpoT)", "Cyclic adenosine monophosphate (cAMP, synthesized by adenylate cyclase in response to glucose depletion)", "Cyclic di-GMP (c-di-GMP, regulating motility and biofilm switches)", "Nicotinamide adenine dinucleotide phosphate (NADPH)"],
    "Quels nucléotides alarmones synthétisés par RelA déclenchent la réponse stringente lors d'une carence aiguë en acides aminés ?",
    ["Le tétraphosphate et pentaphosphate de guanosine ((p)ppGpp, synthétisés par RelA et SpoT)", "L'adénosine monophosphate cyclique (AMPc, produit par l'adénylate cyclase en réponse à la baisse de glucose)", "Le di-GMP cyclique (c-di-GMP, régulant la bascule motilité-biofilm)", "Le nicotinamide adénine dinucléotide phosphate (NADPH)"]],

  ["Which alternative sigma factor directs RNA polymerase to transcribe heat-shock response chaperone and protease genes in Escherichia coli?",
    ["Sigma 32 (encoded by the rpoH gene)", "Sigma 70 (encoded by rpoD, the primary housekeeping sigma factor)", "Sigma 54 (encoded by rpoN, involved in nitrogen assimilation)", "Sigma 38 (encoded by rpoS, governing general stationary-phase stress)"],
    "Quel facteur sigma alternatif dirige l'ARN polymérase vers la transcription des chaperons et protéases du choc thermique chez Escherichia coli ?",
    ["Le facteur sigma 32 (codé par le gène rpoH)", "Le facteur sigma 70 (codé par rpoD, facteur sigma de ménage principal)", "Le facteur sigma 54 (codé par rpoN, impliqué dans le métabolisme azoté)", "Le facteur sigma 38 (codé par rpoS, facteur général de phase stationnaire)"]],

  ["Which transcriptional repressor undergoes auto-cleavage stimulated by RecA filaments during the bacterial SOS DNA damage response?",
    ["The LexA repressor protein", "The LacI lactose operon repressor", "The TrpR tryptophan aporepressor", "The Fur ferric uptake regulator"],
    "Quel répresseur transcriptionnel subit un auto-clivage catalysé par le filament RecA lors de l'activation de la réponse SOS aux dommages de l'ADN ?",
    ["La protéine répressive LexA", "Le répresseur de l'opéron lactose LacI", "L'aporépresseur du tryptophane TrpR", "Le régulateur d'assimilation du fer Fur"]],

  ["What two-component global regulatory system senses and responds to oxidative stress induced by hydrogen peroxide in enteric bacteria?",
    ["The OxyR hydrogen peroxide sensor (forming an activating intramolecular disulfide bond)", "The SoxRS superoxide-responsive transcription factor system sensing redox-cycling compounds", "The ArcAB two-component anoxia redox sensor system", "The PhoPQ low-magnesium virulence regulatory system"],
    "Quel régulateur transcriptionnel bactérien s'active par formation d'un pont disulfure pour déclencher la réponse au peroxyde d'hydrogène ?",
    ["Le facteur de réponse OxyR (activé par un pont disulfure intramoléculaire)", "Le système régulateur SoxRS répondant au radical superoxyde et aux agents générateurs de radicaux libres", "Le système redox à deux composants ArcAB sensible à l'anoxie", "Le système de virulence PhoPQ activé par les faibles teneurs en Mg2+"]],

  ["What master transcriptional regulator controls the bacterial catabolite repression response when glucose is exhausted, in complex with cyclic AMP?",
    ["Catabolite activator protein (CAP, or cAMP receptor protein, CRP)", "The galactose operon repressor GalR regulating transcription in response to intracellular galactose", "The glucose-specific phosphotransferase enzyme IIA", "The glycerol-3-phosphate repressor GlpR"],
    "Quelle protéine régulatrice forme un complexe avec l'AMP cyclique pour lever la répression catabolique en l'absence de glucose ?",
    ["La protéine activatrice des catabolites (CAP ou CRP, récepteur de l'AMPc)", "Le répresseur transcriptionnel de l'opéron galactose GalR régulant la transcription selon le galactose", "L'enzyme IIA spécifique du glucose du système phosphotransférase", "Le répresseur de l'utilisation du glycérol GlpR"]],

  ["What cellular morphogenetic protein, homologous to actin, forms dynamic sub-membrane helical tracks that guide elongasome peptidoglycan synthesis in rod-shaped bacteria?",
    ["MreB (actin homolog determining cylindrical cell diameter)", "FtsZ (tubulin homolog forming the cytokinetic division ring)", "MinD (membrane-binding ATPase of the Min pole oscillation system)", "DivIVA (curvature-sensing protein targeting cell poles)"],
    "Quel homologue bactérien de l'actine forme des filaments hélicoïdaux sous la membrane pour guider la synthèse de paroi des bacilles ?",
    ["MreB (homologue de l'actine contrôlant la forme cylindrique)", "FtsZ (homologue de la tubuline formant l'anneau de division cellulaire)", "MinD (ATPase membranaire du système oscillatoire de division)", "DivIVA (protéine reconnaissant la courbure membranaire aux pôles)"]],

  ["What physiological state describes bacterial cells that enter a reversible low-metabolic state of dormancy tolerant to lethal concentrations of antibiotics?",
    ["Bacterial persister cells (or persisters)", "Irreversibly dead lysed spheroplasts", "Exponentially growing competent cells", "Endospore exosporium germlings"],
    "Quel état phénotypique réversible désigne les cellules bactériennes dormantes tolérant de fortes doses d'antibiotiques sans mutation génétique ?",
    ["Les cellules persistantes (persister cells)", "Les sphéroplastes lysés irréversiblement morts", "Les cellules compétentes en phase exponentielle active", "Les germes végétatifs issus de l'exosporium"]],

  // 61-70: Endospores & Dormancy
  ["Which two prominent bacterial genera form highly resilient endospores capable of surviving extreme heat, radiation, and chemical disinfectants?",
    ["Bacillus and Clostridium (Gram-positive firmicutes)", "Escherichia and Salmonella (Gram-negative enteric bacilli)", "Mycobacterium and Corynebacterium (actinobacteria)", "Pseudomonas and Vibrio (Gram-negative gamma-proteobacteria)"],
    "Quels sont les deux genres bactériens majeurs de bacilles à Gram positif capables de former des endospores ultrarésistantes ?",
    ["Les genres Bacillus et Clostridium (bactéries à Gram positif de l'embranchement des Bacillota)", "Les genres Escherichia et Salmonella (entérobactéries à Gram négatif)", "Les genres Mycobacterium et Corynebacterium (actinobactéries à paroi cireuse)", "Les genres Pseudomonas et Vibrio (gamma-protéobactéries aquatiques)"]],

  ["What chemical compound, complexed with divalent calcium ions, accumulates in the endospore core to promote extreme heat resistance and DNA dehydration?",
    ["Calcium dipicolinate (pyridine-2,6-dicarboxylic acid complexed with Ca2+)", "Poly-beta-hydroxybutyrate (PHB) carbon reserve granules accumulating in cytoplasmic inclusion bodies", "Inorganic polyphosphate (volutin) inclusion granules", "Trehalose osmoprotectant disaccharide crystals"],
    "Quel composé chimique complexé au calcium s'accumule dans le cytoplasme déshydraté de l'endospore pour lui conférer sa thermorésistance ?",
    ["Le dipicolinate de calcium (acide pyridine-2,6-dicarboxylique complexé au Ca2+)", "Le poly-bêta-hydroxybutyrate (PHB) formant des granules de réserve carbonée dans des inclusions cytoplasmiques", "Le polyphosphate inorganique sous forme de granules de volutine", "Le tréhalose formant des inclusions vitreuses protectrices"]],

  ["What specialized group of small proteins saturates and condenses DNA in the endospore core, protecting it from UV radiation and enzymatic cleavage?",
    ["Small acid-soluble spore proteins (SASPs, inducing a conformational shift to B-to-A-like DNA)", "Histone-like HU family nucleoid condensation proteins organizing vegetative bacterial chromosomes", "Single-stranded DNA binding proteins (SSBs)", "Molecular heat-shock chaperones DnaK and GroEL"],
    "Quelles petites protéines basiques saturent l'ADN dans le cœur de la spore pour le protéger contre les rayons ultraviolets et la chaleur ?",
    ["Les petites protéines acido-solubles de spore (SASP, induisant une conformation proche de l'ADN-A)", "Les protéines associées au nucléoïde de la famille HU structurant le chromosome en phase végétative", "Les protéines de fixation à l'ADN simple brin (SSB)", "Les chaperons de choc thermique DnaK et GroEL"]],

  ["What morphological event marks Stage II of endospore formation in Bacillus subtilis?",
    ["Asymmetric division yielding a smaller forespore and a larger mother cell", "Engulfment of the forespore by the mother cell membrane, creating a unique double-membrane boundary", "Synthesis of the thick peptidoglycan cortex layer", "Deposition of the multi-layered proteinaceous spore coat"],
    "Quel événement morphologique caractérise le stade II de la sporulation bactérienne chez Bacillus subtilis ?",
    ["La division cellulaire asymétrique séparant une petite préspore d'une grande cellule mère", "L'englobement complet de la préspore par la membrane de la cellule mère créant une double enveloppe membranaire", "La synthèse de la paroi épaisse de peptidoglycane du cortex de spore", "Le dépôt des tuniques protéiques pluristratifiées autour du cortex"]],

  ["What cascade of alternative sigma factors sequentially directs transcription in the forespore and mother cell during sporulation?",
    ["Sigma F and Sigma G in the forespore; Sigma E and Sigma K in the mother cell", "Sigma 70, Sigma 32, Sigma 54, and Sigma 38 governing standard vegetative housekeeping transcription", "Sigma A, Sigma B, Sigma C, and Sigma D", "Sigma H, Sigma S, Sigma M, and Sigma P"],
    "Quelle cascade de facteurs sigma régule successivement l'expression des gènes dans la préspore et dans la cellule mère lors de la sporulation ?",
    ["Sigma F et Sigma G dans la préspore ; Sigma E et Sigma K dans la cellule mère", "Sigma 70, Sigma 32, Sigma 54 et Sigma 38 dans le cytoplasme commun dirigeant la transcription végétative", "Sigma A, Sigma B, Sigma C et Sigma D lors de la phase végétative", "Sigma H, Sigma S, Sigma M et Sigma P lors de la réponse au stress acide"]],

  ["What thick, modified peptidoglycan layer is deposited between the inner and outer forespore membranes to maintain spore core dehydration?",
    ["The spore cortex, containing specialized muramic-delta-lactam residues", "The proteinaceous outer spore coat layer shielding against enzymatic lysis and chemical disinfectants", "The balloon-like lipid-rich exosporium envelope", "The germ cell wall identical to vegetative peptidoglycan"],
    "Quelle couche épaisse de peptidoglycane modifiée est déposée autour de la préspore pour maintenir la déshydratation du cœur ?",
    ["Le cortex de spore, caractérisé par des résidus de muramique-delta-lactame", "La tunique de spore protéique imperméable aux agents chimiques, aux détergents et aux enzymes lytiques", "L'exosporium externe riche en lipides et en glycoprotéines", "La paroi de la cellule germinale identique au peptidoglycane végétatif"]],

  ["What multi-layered external structure, composed of heavily cross-linked, cysteine-rich proteins, shields the endospore from enzymatic and chemical lysis?",
    ["The spore coat (inner and outer coat layers)", "The spore core cytoplasm", "The peptidoglycan cortex", "The inner forespore membrane"],
    "Quelle enveloppe externe pluristratifiée formée de protéines riches en ponts disulfures protège la spore contre les enzymes lytiques et les solvants ?",
    ["La tunique de la spore (tunique interne et externe)", "Le cytoplasme central déshydraté du cœur de spore", "Le cortex de peptidoglycane lâche et déshydratant", "La membrane interne dérivée de la préspore"]],

  ["What balloon-like outermost accessory envelope encloses the spore coat in certain species, such as Bacillus anthracis and Bacillus cereus?",
    ["The exosporium (a balloon-like paracrystalline glycoprotein layer)", "The bacterial glycocalyx capsule envelope", "The outer periplasmic membrane bilayer", "The peptidoglycan murein sacculus envelope"],
    "Quelle structure externe accessoire en forme de sac lâche entoure les tuniques chez Bacillus anthracis et Bacillus cereus ?",
    ["L'exosporium (une enveloppe glycoprotéique paracristalline)", "La capsule bactérienne polysaccharidique classique", "La bicouche lipidique de la membrane externe périplasmique", "Le sacculus rigide de peptidoglycane végétatif"]],

  ["What physiological process converts a dormant bacterial endospore back into an actively metabolizing vegetative cell upon sensing nutrient germinants?",
    ["Germination (triggered by nutrient receptors GerA, GerB, and GerK)", "Sporulation (triggered by starvation sensor kinase Spo0A)", "Transduction (mediated by temperate bacteriophage infection)", "Competence (triggered by quorum sensing ComX pheromones)"],
    "Quel processus physiologique réactive une endospore dormante en cellule végétative en réponse à des nutriments germinants ?",
    ["La germination (déclenchée par les récepteurs de nutriments GerA, GerB et GerK)", "La sporulation (déclenchée par l'activation du régulateur maître Spo0A)", "La transduction (provoquée par l'infection d'un phage tempéré)", "La compétence (déclenchée par la phéromone de quorum sensing ComX)"]],

  ["What master transcriptional regulator, when phosphorylated through a multicomponent phosphorelay, initiates the bacterial sporulation developmental program?",
    ["Spo0A (the master sporulation response regulator)", "FtsZ (the cytokinetic contractile tubulin ring)", "RecA (the homologous recombination and SOS sensor)", "DnaA (the replication initiation initiator protein)"],
    "Quel régulateur maître de transcription, activé par phosphorylation via un phosphorelais, déclenche le programme de sporulation chez Bacillus ?",
    ["Spo0A (le régulateur de réponse maître de la sporulation)", "FtsZ (la protéine formant l'anneau de division)", "RecA (le filament déclenchant la réponse SOS)", "DnaA (la protéine d'initiation de la réplication de l'ADN)"]],

  // 71-80: Biofilms, Quorum Sensing & Community Behavior
  ["What hydrated self-produced matrix encloses and anchors bacterial communities within a structured biofilm?",
    ["Extracellular polymeric substances (EPS, composed of polysaccharides, proteins, lipids, and extracellular DNA)", "The peptidoglycan murein sacculus network", "The lipopolysaccharide endotoxin bilayer", "The crystalline surface S-layer lattice"],
    "Quelle matrice hydratée auto-produite englobe et protège les bactéries regroupées au sein d'un biofilm mature ?",
    ["Les substances polymériques extracellulaires (EPS, faites de polysaccharides, protéines, lipides et eDNA)", "Le réseau de peptidoglycane du sacculus pariétal", "La bicouche d'endotoxines de lipopolysaccharide", "Le réseau cristallin monomoléculaire de la couche S"]],

  ["What density-dependent cell-cell communication mechanism coordinates collective bacterial gene expression via diffusible autoinducer signaling molecules?",
    ["Quorum sensing (QS)", "Chemotactic run-and-tumble regulation", "Bacterial catabolite carbon repression", "Transmembrane proton-motive phosphorylation"],
    "Quel mécanisme de communication intercellulaire permet aux bactéries de coordonner l'expression de leurs gènes en fonction de leur densité de population ?",
    ["Le quorum sensing (détection du quorum par auto-inducteurs)", "La régulation chimiotactique de course et culbute", "La répression catabolique bactérienne par le glucose", "La phosphorylation oxydative dépendante de la force proton-motrice"]],

  ["What class of small diffusible autoinducers is classically utilized by Gram-negative Proteobacteria for intraspecies quorum sensing?",
    ["Acyl-homoserine lactones (AHLs, synthesized by LuxI-family synthases and bound by LuxR receptors)", "Autoinducing peptides (AIPs, small post-translationally modified oligopeptides)", "Cyclic di-GMP second messenger nucleotides", "Guanosine tetraphosphate alarmone molecules"],
    "Quelle famille d'auto-inducteurs diffusibles est utilisée par les bactéries à Gram négatif pour le quorum sensing intraspécifique ?",
    ["Les acyl-homosérine lactones (AHL, produites par les enzymes LuxI et fixées par les récepteurs LuxR)", "Les peptides auto-inducteurs (AIP, courts oligopeptides modifiés)", "Les nucléotides second messager di-GMP cyclique", "Les molécules d'alarmones de tétraphosphate de guanosine"]],

  ["What class of autoinducers mediates quorum sensing communication in Gram-positive bacteria, typically detected via membrane histidine kinases?",
    ["Autoinducing oligopeptides (AIPs, detected by two-component signal transduction systems)", "Acyl-homoserine lactones (AHLs with fatty acyl chains)", "Autoinducer-2 (AI-2, a furanosyl borate diester)", "Volatile short-chain fatty acids (isovalerate and butyrate)"],
    "Quel type de molécules signal régit la communication par quorum sensing chez les bactéries à Gram positif via des systèmes à deux composants ?",
    ["Les peptides auto-inducteurs (AIP, reconnus par des récepteurs histidine kinases membranaires)", "Les acyl-homosérine lactones (AHL à chaîne acyle variable)", "L'auto-inducteur 2 (AI-2, un ester boraté de furanosyl)", "Les acides gras volatils à chaîne courte (acétate et butyrate)"]],

  ["What universal furanosyl borate diester signal molecule, synthesized by the LuxS enzyme, mediates interspecies bacterial quorum sensing?",
    ["Autoinducer-2 (AI-2)", "Acyl-homoserine lactone (AHL)", "Pseudomonas quinolone signal (PQS)", "Competence-stimulating peptide (CSP)"],
    "Quel ester boraté universel synthétisé par l'enzyme LuxS sert de signal de communication interespèce entre bactéries Gram-positives et négatives ?",
    ["L'auto-inducteur 2 (AI-2)", "L'acyl-homosérine lactone (AHL)", "Le signal quinolone de Pseudomonas (PQS)", "Le peptide stimulateur de compétence (CSP)"]],

  ["What bacterial second messenger nucleotide controls the phenotypic developmental switch between motile planktonic single cells and sessile biofilm lifestyle?",
    ["Bis-(3'-5')-cyclic dimeric guanosine monophosphate (cyclic di-GMP, c-di-GMP)", "Cyclic adenosine monophosphate (cAMP)", "Guanosine tetraphosphate (ppGpp)", "Inositol 1,4,5-trisphosphate (IP3)"],
    "Quel second messager nucléotidique bactérien régule la transition entre le mode de vie mobile planctonique et l'état sessile en biofilm ?",
    ["Le di-GMP cyclique (c-di-GMP, produit par les diguanylate cyclases)", "L'adénosine monophosphate cyclique (AMPc)", "Le tétraphosphate de guanosine (ppGpp)", "L'inositol 1,4,5-trisphosphate (IP3)"]],

  ["Which enzyme family synthesizes cyclic di-GMP from two GTP molecules, promoting biofilm formation and exopolysaccharide synthesis?",
    ["Diguanylate cyclases (bearing a conserved GGDEF protein domain)", "Phosphodiesterases (bearing EAL or HD-GYP catalytic domains)", "Adenylyl cyclases (synthesizing cyclic AMP)", "Ribonucleotide reductases (reducing ribonucleotides to deoxyribonucleotides)"],
    "Quelle famille d'enzymes caractérisée par un domaine GGDEF synthétise le c-di-GMP à partir de deux molécules de GTP pour induire le biofilm ?",
    ["Les diguanylate cyclases (dotées d'un domaine catalytique conservé GGDEF)", "Les phosphodiestérases (dotées d'un domaine EAL ou HD-GYP)", "Les adénylate cyclases (synthétisant l'AMP cyclique régulateur)", "Les ribonucléotide réductases (produisant les désoxyribonucléotides)"]],

  ["What component of the extracellular polymeric matrix in biofilms is increasingly recognized as providing structural scaffolding and can be degraded by DNase I?",
    ["Extracellular DNA (eDNA, released via autolysis or active vesicular shedding)", "Peptidoglycan oligomers", "Flagellar basal bodies", "Capsular teichoic acids"],
    "Quel composant de la matrice des biofilms sert de charpente filamenteuse et peut être digéré par la désoxyribonucléase I (DNase I) ?",
    ["L'ADN extracellulaire (eDNA, issu de l'autolyse ou de vésicules membranaires)", "Les oligomères solubles de peptidoglycane", "Les corps basaux flagellaires résiduels", "Les acides teichoïques membranaires"]],

  ["What coordinated multicellular behavior allows flagellated bacteria to rapidly migrate across semi-solid surfaces as coordinated rafts of elongated hyper-flagellated cells?",
    ["Swarming motility (as exhibited by Proteus mirabilis on agar plates)", "Twitching motility (driven by type IV pilus retraction)", "Gliding motility (driven by focal adhesion treadmilling)", "Swimming motility (individual planktonic cells in liquid)"],
    "Quel mode de déplacement collectif rapide permet à des bactéries hyperflagellées d'envahir une gélose sous forme de vagues concentriques en essaim ?",
    ["L'essaimage (swarming motility, typique de Proteus mirabilis)", "La motilité par saccades (twitching motility médiée par les pili IV)", "Le glissement par adhérence focale (gliding motility)", "La nage planctonique individuelle en phase liquide libre"]],

  ["What specialized subpopulation of cells inside a biofilm displays phenotypic antibiotic tolerance without genetic mutations by slowing metabolism to near-zero?",
    ["Persister cells (displaying antibiotic tolerance rather than genetic resistance)", "Auxotrophic mutants (requiring specific exogenous amino acids)", "Competent transformants (actively taking up naked extracellular DNA)", "Conjugative transconjugants (expressing F-pilus transfer apparatus)"],
    "Quelle sous-population phénotypiquement dormante au sein d'un biofilm survit aux antibiotiques bactéricides sans acquérir de mutation génétique ?",
    ["Les cellules persistantes (qui expriment une tolérance phénotypique et non une résistance génétique)", "Les mutants auxotrophes (exigeant un apport nutritionnel externe)", "Les transformants compétents (internalisant l'ADN dissous)", "Les transconjuguants (exprimant l'appareil de conjugaison)"]],

  // 81-90: Antimicrobial Mechanisms & Antibiotic Resistance
  ["What class of bactericidal antibiotics contains a four-membered cyclic amide ring that mimics the D-Ala-D-Ala terminus of peptidoglycan precursors?",
    ["Beta-lactam antibiotics (penicillins, cephalosporins, carbapenems, and monobactams)", "Aminoglycoside antibiotics (streptomycin, gentamicin, and amikacin)", "Fluoroquinolone antibiotics (ciprofloxacin and levofloxacin)", "Macrolide antibiotics (erythromycin, clarithromycin, and azithromycin)"],
    "Quelle classe d'antibiotiques bactéricides comporte un hétérocycle à quatre atomes imitant l'extrémité D-Ala-D-Ala du précurseur de paroi ?",
    ["Les antibiotiques bêta-lactamines (pénicillines, céphalosporines, carbapénèmes et monobactames)", "Les aminosides (streptomycine, gentamicine et amikacine)", "Les fluoroquinolones (ciprofloxacine et lévofloxacine)", "Les macrolides (érythromycine, clarithromycine et azithromycine)"]],

  ["What bacterial enzymes confer resistance to beta-lactam antibiotics by hydrolyzing the cyclic amide bond of the four-membered ring?",
    ["Beta-lactamases (such as TEM-1, AmpC, and carbapenemases like KPC and NDM-1)", "Aminoglycoside phosphotransferases", "Chloramphenicol acetyltransferases", "DNA topoisomerase IV decatenases"],
    "Quelles enzymes bactériennes hydrolysent la liaison amide du cycle bêta-lactame pour inactiver ces antibiotiques majeurs ?",
    ["Les bêta-lactamases (comme TEM-1, AmpC, et les carbapénémases KPC et NDM-1)", "Les aminoglycoside phosphotransférases", "Les chloramphénicol acétyltransférases", "Les décaténases de l'ADN topoisomérase IV"]],

  ["Which antibiotic class binds irreversibly to the 30S ribosomal subunit, causing mistranslation of mRNA and defective bacterial membrane proteins?",
    ["Aminoglycosides (such as gentamicin, tobramycin, and amikacin)", "Macrolides (such as erythromycin and azithromycin)", "Lincosamides (such as clindamycin)", "Tetracyclines (such as doxycycline and minocycline)"],
    "Quelle classe d'antibiotiques se lie irréversiblement à la sous-unité ribosomique 30S en induisant des erreurs de lecture du code génétique ?",
    ["Les aminosides (comme la gentamicine, la tobramycine et l'amikacine)", "Les macrolides (comme l'érythromycine et l'azithromycine)", "Les lincosamides (comme la clindamycine)", "Les tétracyclines (comme la doxycycline et la minocycline)"]],

  ["What antibiotic class inhibits bacterial protein synthesis by reversibly binding to the 50S ribosomal subunit to block peptide exit channel elongation?",
    ["Macrolides (such as erythromycin, clarithromycin, and azithromycin)", "Aminoglycosides (such as streptomycin and kanamycin)", "Polymyxins (such as colistin and polymyxin B)", "Rifamycins (such as rifampicin and rifabutin)"],
    "Quelle famille d'antibiotiques bloque la synthèse protéique en se liant réversiblement à la sous-unité 50S pour obstruer le canal de sortie peptidique ?",
    ["Les macrolides (comme l'érythromycine, la clarithromycine et l'azithromycine)", "Les aminosides (comme la streptomycine et la kanamycine)", "Les polymyxines (comme la colistine et la polymyxine B)", "Les rifamycines (comme la rifampicine et la rifabutine)"]],

  ["What synthetic bactericidal antibiotic class targets bacterial DNA gyrase and topoisomerase IV, trapping topoisomerase-DNA cleavage complexes?",
    ["Fluoroquinolones (such as ciprofloxacin, levofloxacin, and moxifloxacin)", "Glycopeptides (such as vancomycin and teicoplanin)", "Sulfonamides (such as sulfamethoxazole)", "Streptogramins (such as quinupristin-dalfopristin)"],
    "Quelle classe d'antibiotiques synthétiques cible l'ADN gyrase et la topoisomérase IV en bloquant les complexes de clivage de l'ADN ?",
    ["Les fluoroquinolones (comme la ciprofloxacine, la lévofloxacine et la moxifloxacine)", "Les glycopeptides (comme la vancomycine et la teicoplanine)", "Les sulfamides (comme le sulfaméthoxazole)", "Les streptogramines (comme la quinupristine-dalfopristine)"]],

  ["What antibiotic inhibits bacterial transcription by binding directly to the beta subunit of DNA-dependent RNA polymerase?",
    ["Rifampicin (or rifampin)", "Ciprofloxacin", "Chloramphenicol", "Vancomycin"],
    "Quel antibiotique inhibe spécifiquement la transcription bactérienne en se fixant sur la sous-unité bêta de l'ARN polymérase ?",
    ["La rifampicine (ou rifampine)", "La ciprofloxacine", "Le chloramphénicol", "La vancomycine"]],

  ["What glycopeptide antibiotic binds specifically to the D-Ala-D-Ala dipeptide terminus of lipid II, preventing cell wall peptidoglycan polymer elongation?",
    ["Vancomycin", "Penicillin G", "Ampicillin", "Aztreonam"],
    "Quel antibiotique glycopeptidique se lie spécifiquement au dipeptide D-Ala-D-Ala du lipide II pour bloquer l'élongation de la paroi ?",
    ["La vancomycine", "La pénicilline G", "L'ampicilline", "L'aztréonam"]],

  ["What biochemical modification of peptidoglycan precursors confers high-level vancomycin resistance in enterococci (VRE)?",
    ["Replacement of the terminal D-alanine with D-lactate (D-Ala-D-Lac, reducing vancomycin binding affinity by 1000-fold)", "Methylation of 23S ribosomal RNA adenine residues by Erm methyltransferases", "Active extrusion of vancomycin through tripartite RND efflux pumps", "Hydrolysis of the glycopeptide heptapeptide core by specialized amidases"],
    "Quelle modification biochimique confère une résistance de haut niveau à la vancomycine chez les entérocoques (VRE) ?",
    ["Le remplacement du D-alanine terminal par du D-lactate (D-Ala-D-Lac, diminuant l'affinité d'un facteur 1000)", "La méthylation des résidus d'adénine de l'ARN 23S par les méthyltransférases Erm", "L'extrusion active de la vancomycine par des pompes d'efflux de la famille RND", "L'hydrolyse du squelette heptapeptidique par des amidases spécialisées"]],

  ["What acquired gene in Methicillin-Resistant Staphylococcus aureus (MRSA) encodes an alternative penicillin-binding protein with ultra-low beta-lactam affinity?",
    ["The mecA gene, encoding penicillin-binding protein 2a (PBP2a)", "The blaTEM gene, encoding TEM-1 class A beta-lactamase", "The vanA gene cluster, encoding D-Ala-D-Lac ligase", "The tetM gene, encoding ribosomal protection proteins"],
    "Quel gène acquis par le staphylocoque doré résistant à la méticilline (SARM) code une protéine de liaison à très faible affinité pour les bêta-lactamines ?",
    ["Le gène mecA, codant la protéine de liaison à la pénicilline 2a (PLP2a ou PBP2a)", "Le gène blaTEM, codant une bêta-lactamase de classe A", "L'opéron vanA, codant une ligase synthétisant du D-Ala-D-Lac", "Le gène tetM, codant une protéine de protection ribosomique"]],

  ["What major family of tripartite multidrug efflux pumps in Gram-negative bacteria spans both the inner and outer membranes to expel antibiotics?",
    ["The Resistance-Nodulation-Division (RND) family (such as the AcrAB-TolC pump in Escherichia coli)", "The Major Facilitator Superfamily (MFS) single-membrane transporters", "The ATP-binding cassette (ABC) primary active efflux pumps", "The Small Multidrug Resistance (SMR) proton antiport family"],
    "Quelle grande famille de pompes d'efflux tripartites traverse les deux membranes des Gram-négatifs pour expulser les antibiotiques ?",
    ["La famille RND (Resistance-Nodulation-Division, comme le complexe AcrAB-TolC d'Escherichia coli)", "La superfamille des transporteurs facilitateurs majeurs (MFS)", "Les pompes d'efflux primaires à cassette de liaison à l'ATP (ABC)", "La famille des petits transporteurs de multirésistance (SMR)"]],

  // 91-100: Model Organisms & Pathogenic Strains
  ["Which laboratory workhorse bacterium, isolated from a diphtheria convalescent patient in 1922, serves as the primary model organism of molecular biology?",
    ["Escherichia coli K-12", "Bacillus subtilis 168", "Pseudomonas putida KT2440", "Salmonella enterica serovar Typhimurium LT2"],
    "Quelle bactérie modèle isolée en 1922 chez un patient convalescent est devenue l'organisme de référence de la biologie moléculaire ?",
    ["Escherichia coli souche K-12", "Bacillus subtilis souche 168", "Pseudomonas putida souche KT2440", "Salmonella enterica sérovar Typhimurium LT2"]],

  ["What foodborne enterohemorrhagic Escherichia coli serotype produces Shiga toxins (Stx1 and Stx2) and causes hemolytic uremic syndrome?",
    ["Escherichia coli O157:H7", "Escherichia coli O104:H4", "Escherichia coli O26:H11", "Escherichia coli O111:H8"],
    "Quel sérotype d'Escherichia coli entérohémorragique produit des shigatoxines et provoque le syndrome hémolytique et urémique ?",
    ["Escherichia coli O157:H7", "Escherichia coli O104:H4", "Escherichia coli O26:H11", "Escherichia coli O111:H8"]],

  ["What waxy lipid component, comprising very long-chain beta-hydroxy fatty acids, gives the cell wall of Mycobacterium tuberculosis its acid-fast character?",
    ["Mycolic acids (forming an impermeable lipid-rich mycomembrane barrier)", "Teichoic and lipoteichoic acids", "Peptidoglycan murein polymers", "Lipopolysaccharide O-antigen chains"],
    "Quel acide gras à très longue chaîne ramifiée confère à la paroi de Mycobacterium tuberculosis son acido-alcoolo-résistance caractéristique ?",
    ["Les acides mycoliques (constituant la mycomembrane hydrophobe protectrice)", "Les acides teichoïques et lipoteichoïques", "Les polymères de peptidoglycane murein", "Les chaînes antigéniques O du lipopolysaccharide"]],

  ["Which bacterium uses the cell surface protein ActA to polymerize host cell actin into rocket comets, propelling itself through host cytoplasm and into adjacent cells?",
    ["Listeria monocytogenes", "Shigella flexneri", "Rickettsia prowazekii", "Salmonella enterica"],
    "Quelle bactérie pathogène utilise sa protéine de surface ActA pour polymériser l'actine de l'hôte en comètes et se propulser d'une cellule à l'autre ?",
    ["Listeria monocytogenes", "Shigella flexneri", "Rickettsia prowazekii", "Salmonella enterica"]],

  ["What powerful bacterial metalloprotease neurotoxin, produced by Clostridium botulinum, cleaves SNARE proteins to block acetylcholine release and cause flaccid paralysis?",
    ["Botulinum neurotoxin (BoNT, cleaving SNAP-25, syntaxin, or synaptobrevin)", "Tetanus toxin (TeNT, blocking inhibitory glycine and GABA release)", "Diphtheria toxin (inhibiting protein synthesis via EF-2 ADP-ribosylation)", "Cholera toxin (activating Gs alpha to cause massive cyclic AMP elevation)"],
    "Quelle neurotoxine produite par Clostridium botulinum clive les protéines SNARE, inhibant la libération d'acétylcholine pour provoquer une paralysie flasque ?",
    ["La toxine botulique (BoNT, clivant SNAP-25, la syntaxine ou la synaptobrévine)", "La toxine tétanique (TeNT, bloquant la libération de glycine et de GABA)", "La toxine diphtérique (bloquant le facteur d'élongation EF-2 par ADP-ribosylation)", "La toxine cholérique (activant la sous-unité Gs pour stimuler l'adénylate cyclase)"]],

  ["What curved Gram-negative gastric pathogen produces copious amounts of urease to neutralize stomach acid and colonize the human stomach epithelium?",
    ["Helicobacter pylori", "Campylobacter jejuni", "Vibrio cholerae", "Pseudomonas aeruginosa"],
    "Quelle bactérie hélicoïdale produit une abondante uréase pour neutraliser l'acidité gastrique et coloniser la muqueuse de l'estomac ?",
    ["Helicobacter pylori", "Campylobacter jejuni", "Vibrio cholerae", "Pseudomonas aeruginosa"]],

  ["What opportunistic pathogen produces pyocyanin and a thick alginate exopolysaccharide capsule, causing chronic lung infections in cystic fibrosis patients?",
    ["Pseudomonas aeruginosa", "Staphylococcus aureus", "Burkholderia cepacia", "Klebsiella pneumoniae"],
    "Quel bacille opportuniste produit de la pyocyanine et une abondante capsule d'alginate lors des infections pulmonaires chez les patients atteints de mucoviscidose ?",
    ["Pseudomonas aeruginosa", "Staphylococcus aureus", "Burkholderia cepacia", "Klebsiella pneumoniae"]],

  ["What classical experiment, conducted in 1928 using virulent S and avirulent R strains of Streptococcus pneumoniae, demonstrated the transforming principle?",
    ["Griffith's transformation experiment", "Avery-MacLeod-McCarty enzyme digestion experiment", "Hershey-Chase blender radioisotope experiment", "Meselson-Stahl semi-conservative replication experiment"],
    "Quelle expérience historique menée en 1928 sur des souches R et S de pneumocoque a mis en évidence le principe transformant ?",
    ["L'expérience de Frederick Griffith sur la transformation bactérienne", "L'expérience d'Avery, MacLeod et McCarty d'identification de l'ADN", "L'expérience de Hershey et Chase au mélangeur avec radio-isotopes", "L'expérience de Meselson et Stahl démontrant la réplication semi-conservative"]],

  ["Which Gram-positive model bacterium undergoes asymmetric sporulation and serves as the reference organism for bacterial cell biology in firmicutes?",
    ["Bacillus subtilis", "Escherichia coli", "Streptomyces coelicolor", "Myxococcus xanthus"],
    "Quelle bactérie modèle à Gram positif forme des endospores et sert de référence pour la biologie cellulaire des firmicutes ?",
    ["Bacillus subtilis", "Escherichia coli", "Streptomyces coelicolor", "Myxococcus xanthus"],
    ],

  ["What filamentous soil actinobacterium produces over two-thirds of all clinically useful natural antibiotics and undergoes complex multicellular differentiation?",
    ["Streptomyces (such as Streptomyces coelicolor and Streptomyces griseus)", "Mycobacterium (such as Mycobacterium smegmatis)", "Actinomyces (such as Actinomyces israelii)", "Nocardia (such as Nocardia asteroides)"],
    "Quel genre d'actinobactéries filamenteuses du sol produit plus des deux tiers des antibiotiques naturels d'intérêt médical ?",
    ["Le genre Streptomyces (comme Streptomyces coelicolor et Streptomyces griseus)", "Le genre Mycobacterium (comme Mycobacterium smegmatis)", "Le genre Actinomyces (comme Actinomyces israelii)", "Le genre Nocardia (comme Nocardia asteroides)"]],
];

// Invariant tests
if (Q.length !== 100) throw new Error(`Expected 100 questions, got ${Q.length}`);

const seenEn = new Set();
const seenFr = new Set();
const upper = /^\p{Lu}/u;

for (let i = 0; i < Q.length; i++) {
  const [en, eo, fr, fo] = Q[i];
  if (!en || !fr) throw new Error(`Q${i + 1}: missing inquiry`);
  if (!Array.isArray(eo) || eo.length !== 4) throw new Error(`Q${i + 1}: EN options must have length 4`);
  if (!Array.isArray(fo) || fo.length !== 4) throw new Error(`Q${i + 1}: FR options must have length 4`);
  if (new Set(eo).size !== 4) throw new Error(`Q${i + 1}: duplicate EN options`);
  if (new Set(fo).size !== 4) throw new Error(`Q${i + 1}: duplicate FR options`);
  for (const opt of eo) {
    if (!upper.test(opt)) throw new Error(`Q${i + 1}: EN option '${opt}' not capitalized`);
  }
  for (const opt of fo) {
    if (!upper.test(opt)) throw new Error(`Q${i + 1}: FR option '${opt}' not capitalized`);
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
  name: 'Microbiology & Bacterial Strains',
  nameFr: 'Microbiologie et Souches Bactériennes',
  slug: SLUG,
  category: 'science',
  tags: ['microbiology', 'bacteria'],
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

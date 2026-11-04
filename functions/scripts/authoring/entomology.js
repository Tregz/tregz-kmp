const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'entomology-and-insect-diversity';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Insect Anatomy & Morphology
  ["What three primary tagmata comprise the segmented body of an adult insect?",
    ["The head, thorax, and abdomen", "The cephalothorax, mesothorax, and abdomen", "The prosoma, opisthosoma, and telson", "The caput, thorax, and pygidium"],
    "Quels sont les trois tagmes majeurs constituant le corps segmenté d'un insecte adulte ?",
    ["La tête, le thorax et l'abdomen", "Le céphalothorax, le mésothorax et l'abdomen", "Le prosome, l'opisthosome et le telson", "Le caput, le thorax et le pygidium"]],

  ["Which segment of the insect thorax bears the first pair of legs and never bears wings in any living insect order?",
    ["The prothorax (bearing forelegs only)", "The mesothorax (bearing forewings and middle legs)", "The metathorax (bearing hindwings and hindlegs)", "The propodeum (fused abdominal segment in apocritans)"],
    "Quel segment thoracique de l'insecte porte la première paire de pattes et ne porte jamais d'ailes chez les insectes actuels ?",
    ["Le prothorax (portant uniquement les pattes antérieures)", "Le mésothorax (portant les ailes antérieures et pattes médianes)", "Le métathorax (portant les ailes postérieures et pattes postérieures)", "Le propodéum (segment abdominal fusionné des hyménoptères apocrites)"]],

  ["What specialized sensory structures, consisting of hexagonal optical units called ommatidia, dominate the insect head?",
    ["Compound eyes (composed of hundreds to thousands of individual ommatidia)", "Simple median ocelli (sensing light intensity and horizon orientation)", "Antennal sensilla placodea (detecting volatile pheromones)", "Labial palps (bearing tactile and gustatory receptors)"],
    "Quelles structures visuelles complexes composées de sous-unités optiques appelées ommatidies dominent la tête des insectes ?",
    ["Les yeux composés (constitués de centaines à des milliers d'ommatidies)", "Les ocelles simples médians (mesurant l'intensité lumineuse et l'horizon)", "Les sensilles placodes antennaires (détectant les phéromones volatiles)", "Les palpes labiaux (porteurs de chémorécepteurs gustatifs et tactiles)"]],

  ["What mouthpart adaptation allows adult butterflies and moths (Lepidoptera) to siphon liquid floral nectar?",
    ["A coiled proboscis formed by the elongated, interlocking galeae of the maxillae", "A piercing-sucking stylet bundle derived from elongated mandibles and maxillae inside a labial sheath", "A sponge-like labellum formed by pseudotracheae on the modified labium", "Chewing mandibles equipped with heavily sclerotized dentes"],
    "Quelle adaptation buccale permet aux papillons adultes (lépidoptères) d'aspirer le nectar liquide au fond des corolles florales ?",
    ["Une trompe spiralée (proboscis) formée par l'emboîtement des deux galéas des maxilles", "Un faisceau de stylets piqueurs-suceurs dérivés des mandibules et maxilles guidé par une gouttière labiale", "Un labellum spongieux parcouru de pseudotrachées chez les mouches lécheuses", "Des mandibules broyeuses munies de fortes dents chitineuses sclérifiées"]],

  ["What morphological term describes the raptorial foreleg adaptation specialized for seizing prey, as seen in praying mantises?",
    ["Raptorial legs (characterized by spiny, folding femurs and tibiae)", "Fossorial legs (flattened and heavily spaded for digging and burrowing through subterranean soil substrates)", "Saltatorial legs (enlarged muscular hindlegs for jumping)", "Natatorial legs (flattened and fringed with setae for swimming)"],
    "Quel terme morphologique désigne les pattes antérieures préhensiles adaptées à la capture des proies chez les mantes religieuses ?",
    ["Les pattes ravisseuses (munies de fémurs et tibias épineux repliables)", "Les pattes fouisseuses (élargies en pelles robustes et dentées pour creuser les galeries souterraines)", "Les pattes saltatoires (fémurs postérieurs musclés pour le saut)", "Les pattes natatoires (aplaties et bordées de soies pour nager)"]],

  ["What antennal morphological type features a distinct elbow-like bend between an elongated scape and a multi-segmented flagellum?",
    ["Geniculate antennae (as observed in ants, bees, and weevils)", "Plumose antennae (feather-like, as in male silk moths and midges)", "Pectinate antennae (comb-like, bearing lateral tooth projections)", "Moniliform antennae (bead-like, as in termites and ground beetles)"],
    "Quel type d'antennes présente une articulation coudée nette entre un long scape basal et un flagelle articulé ?",
    ["Les antennes coudées ou géniculées (typiques des fourmis et des charançons)", "Les antennes plumeuses (garnies de verticilles de soies chez les papillons de nuit)", "Les antennes pectinées (disposées en peigne avec prolongements latéraux)", "Les antennes moniliformes (formées d'articles ronds en chapelet comme chez les termites)"]],

  ["What specialized sensory receptor located within the second antennal segment (pedicel) detects vibrations, air currents, and sound in insects?",
    ["Johnston's organ (a chordotonal organ monitoring flagellar movement)", "The subgenual organ (sensing ground substrate vibrations in the tibia)", "The tympanal organ (detecting airborne sound waves on the abdomen or leg)", "The Haller's organ (olfactory pit structure found on tick tarsi)"],
    "Quel organe sensoriel chordotonal situé dans le pédicelle (deuxième article antennaire) mesure les vibrations et courants d'air ?",
    ["L'organe de Johnston (mesurant les déflexions mécaniques du flagelle)", "L'organe sous-génual (détectant les vibrations du substrat dans le tibia)", "L'organe tympanique (captant les ondes sonores aériennes sur l'abdomen ou le tibia)", "L'organe de Haller (fossette sensorielle olfactive des tarses de tiques)"]],

  ["What paired abdominal sensory appendages, located on the eleventh segment in crickets, roaches, and earwigs, detect wind currents and vibrations?",
    ["Cerci (bearing filiform sensory setae sensitive to slight air displacements)", "Styles (small unsegmented sensory appendages on male abdominal sterna monitoring copulatory alignment)", "Paraprocts (paired ventral sclerites surrounding the anal opening)", "Epiprocts (the dorsal terminal tergite covering the supra-anal plate)"],
    "Quels appendices sensoriels pairs situés à l'extrémité postérieure de l'abdomen détectent les courants d'air chez les grillons et blattes ?",
    ["Les cerques (garnis de soies mécanoréceptrices sensibles aux déplacements d'air)", "Les styles (petits appendices articulés ventraux des sternites abdominaux guidant l'accouplement)", "Les paraproctes (sclérites latéraux entourant l'ouverture anale)", "L'épiprocte (plaque sclérifiée dorsale fermant le dernier segment abdominal)"]],

  ["What structural modification of the hindlegs gives grasshoppers and fleas exceptional jumping performance?",
    ["Saltatorial legs, featuring enlarged metafemurs containing the resilin-powered semi-lunar process", "Cursorial legs, featuring slender elongate podomeres and claws optimized for high-speed terrestrial sprinting", "Fossorial legs, featuring broad heavily dentate protibiae for burrowing", "Gressorial legs, featuring standard subequal segments for slow ambulation"],
    "Quelle adaptation morphologique des pattes postérieures confère aux criquets et aux puces leur exceptionnelle détente au saut ?",
    ["Les pattes saltatoires, dotées de fémurs postérieurs renflés et d'articulations à résiline élastique", "Les pattes cursoires, grêles et allongées aux tarses articulés optimisés pour le sprint rapide au sol", "Les pattes fouisseuses, aplaties et dentées pour creuser les galeries", "Les pattes ambulatoires simples, aux articles réguliers pour la marche lente"]],

  ["What anatomical plate covers the dorsal surface of an insect abdominal or thoracic body segment?",
    ["A tergum (or tergite, the dorsal sclerotized plate)", "A sternum (or sternite, the ventral sclerotized plate)", "A pleuron (the lateral membranous or sclerotized region)", "An epimeron (the posterior division of the pleural sclerite)"],
    "Quel terme anatomique désigne la plaque chitineuse rigide recouvrant la face dorsale d'un segment chez l'insecte ?",
    ["Le tergite (ou tergum, la plaque dorsale sclérifiée)", "Le sternite (ou sternum, la plaque ventrale durcie)", "Le pleurite (ou région pleurale, la paroi latérale membraneuse)", "L'épimère (la division postérieure du sclérite pleural)"]],

  // 11-20: Cuticle, Exoskeleton & Molting
  ["What nitrogenous polysaccharide polymer, consisting of beta-(1,4)-linked N-acetylglucosamine units, forms the core of the insect cuticle?",
    ["Chitin (embedded in a cross-linked matrix of structural cuticular proteins)", "Cellulose (beta-(1,4)-linked D-glucose residues forming crystalline microfibrils in plant cell walls)", "Keratin (cysteine-rich coiled-coil structural protein)", "Peptidoglycan (alternating NAG and NAM disaccharide chains)"],
    "Quel polymère azoté linéaire d'unités N-acétylglucosamine constitue l'armature fibreuse de la cuticule des insectes ?",
    ["La chitine (insérée dans une matrice de protéines cuticulaires réticulées)", "La cellulose (polymère végétal de molécules de D-glucose formant des microfibrilles dans les parois)", "La kératine (protéine fibreuse riche en ponts disulfures des vertébrés)", "Le peptidoglycane (hétéropolymère bactérien alternant NAG et NAM)"]],

  ["What biochemical tanning process cross-links cuticular proteins with quinones to harden and darken the insect exoskeleton?",
    ["Sclerotization (mediated by N-acetyldopamine and N-beta-alanyldopamine quinones)", "Keratinization (formation of extensive disulfide cystine bridges across epithelial intermediate filaments)", "Biomineralization (calcification via calcium carbonate impregnation)", "Lignification (deposition of complex phenylpropanoid polymers)"],
    "Quel processus biochimique de tannage réticule les protéines avec des quinones pour durcir et assombrir l'exosquelette après la mue ?",
    ["La sclérotisation (assurée par les quinones dérivées de la N-acétyldopamine)", "La kératinisation (formation de nombreux ponts disulfures intracellulaires entre filaments intermédiaires)", "La biominéralisation (dépôt dense de cristaux de carbonate de calcium)", "La lignification (imprégnation de polymères phénoliques dans la paroi)"]],

  ["What specialized rubber-like protein in the insect exoskeleton exhibits near-perfect elasticity (~97% energy return) to power flight and jumping?",
    ["Resilin (a polymeric elastomeric protein with dityrosine cross-links)", "Arthropodin (untanned water-soluble cuticular matrix protein forming the soft endocuticular ground substance)", "Sclerotin (heavily tanned, rigid insoluble structural protein)", "Collagen (triple-helical extracellular structural protein)"],
    "Quelle protéine élastique exceptionnelle stocke et restitue environ 97 % de l'énergie mécanique lors du saut des puces et du vol ?",
    ["La résiline (protéine élastomère réticulée par des liaisons dityrosine)", "L'arthropodine (protéine cuticulaire soluble non tannée de la matrice formant la trame de l'endocuticule)", "La sclérotine (protéine tannée rigide et hydrophobe de l'exocuticule)", "Le collagène (protéine en triple hélice de la matrice extracellulaire)"]],

  ["What outermost, non-chitinous layer of the insect cuticle is impregnated with cuticular hydrocarbons to prevent lethal desiccation?",
    ["The epicuticle (composed of cement, wax, and cuticulin layers)", "The exocuticle (heavily sclerotized and darkened outer procuticle)", "The endocuticle (flexible, unsclerotized inner procuticle layer)", "The basement membrane (underlying the single epidermal cell layer)"],
    "Quelle couche la plus externe de la cuticule, dépourvue de chitine et riche en cires d'hydrocarbures, prévient la déshydratation ?",
    ["L'épicuticule (composée d'une couche de cément, de cires et de cuticuline)", "L'exocuticule (zone externe sclérifiée et tannée de la procuticule)", "L'endocuticule (zone interne souple et non tannée de la procuticule)", "La lame basale (supportant l'assise unicellulaire de l'épiderme)"]],

  ["What cellular layer secretes all the overlying structural components of the insect exoskeleton and the molting fluid?",
    ["The epidermis (a single-cell-thick epithelial layer of ectodermal origin)", "The fat body (functioning in lipid storage and metabolic homeostasis)", "The endoderm (forming the epithelial lining of the midgut)", "The hypodermis mesenchyme (forming loose sub-cuticular connective tissue)"],
    "Quelle couche cellulaire unique d'origine ectodermique sécrète la cuticule et le liquide de mue chez les insectes ?",
    ["L'épiderme (une assise épithéliale monocouche reposant sur la membrane basale)", "Le corps gras (assurant le stockage des lipides et le métabolisme)", "L'endoderme (formant l'épithélium digestif de l'intestin moyen)", "Le tissu conjonctif mésenchymateux sous-jacent lâche"]],

  ["What steroid hormone, synthesized in the prothoracic glands, triggers apolysis and initiates the molting cycle in insects?",
    ["The steroid 20-hydroxyecdysone (the active molting hormone derived from ecdysone)", "Juvenile hormone III (maintaining larval characters during molts)", "Adipokinetic hormone (mobilizing lipid reserves during flight)", "Diapause hormone (inducing developmental arrest in embryonic eggs)"],
    "Quelle hormone stéroïde synthétisée par les glandes prothoraciques déclenche l'apolyse et amorce le processus de la mue ?",
    ["La 20-hydroxyecdysone (l'hormone active de mue dérivée de l'ecdysone)", "L'hormone juvénile III (maintenant les caractères larvaires au fil des mues)", "L'hormone adipocinétique (mobilisant les lipides lors des phases de vol)", "L'hormone de diapause (provoquant l'arrêt du développement embryonnaire)"]],

  ["What sesquiterpenoid hormone, produced by the corpora allata, prevents metamorphosis and maintains immature larval characteristics?",
    ["Juvenile hormone (JH)", "Ecdysone prohormone secreted by the prothoracic glands", "Bursicon", "Eclosion hormone"],
    "Quelle hormone sesquiterpénoïde sécrétée par les corps allates inhibe la métamorphose et maintient le stade larvaire ?",
    ["L'hormone juvénile (JH)", "L'ecdysone (prohormone sécrétée par les glandes prothoraciques)", "La bursicone", "L'hormone d'éclosion"]],

  ["What neuropeptide hormone acts on the newly emerged adult insect cuticle to stimulate post-ecdysial sclerotization and wing expansion?",
    ["Bursicon (the tanning and wing-expansion neuropeptide)", "Prothoracicotropic hormone (PTTH)", "Crustacean cardioactive peptide (CCAP)", "Pigment dispersing factor (PDF)"],
    "Quel neuropeptide déclenche le tannage cuticulaire (sclérotisation) et l'étalement des ailes après l'émergence de l'adulte ?",
    ["La bursicone (neurohormone stimulant la sclérotisation et l'expansion alaire)", "L'hormone prothoracicotrope (PTTH stimulant les glandes prothoraciques)", "Le peptide cardioactif des crustacés (CCAP régulant le comportement d'exuviation)", "Le facteur de dispersion des pigments (PDF contrôlant les rythmes circadiens)"]],

  ["What is the precise term for the physical shedding and cast-off of the old exoskeleton at the climax of the molting cycle?",
    ["Ecdysis (shedding the shed exuviae)", "Apolysis (the detachment of the epidermis from the old cuticle)", "Sclerotization (chemical tanning of the new cuticle)", "Histolysis (breakdown of larval tissues inside the pupa)"],
    "Quel terme désigne l'étape mécanique précise où l'insecte s'extrait de son ancienne cuticule rejetée sous forme d'exuvie ?",
    ["L'exuviation ou ecdysis (l'expulsion de la vieille cuticule devenue exuvie)", "L'apolyse (le décollement de l'épiderme de l'ancienne cuticule)", "La sclérotisation (le durcissement chimique de la cuticule néoformée)", "L'histolyse (la fonte des tissus larvaires au sein de la chrysalide)"]],

  ["What is the discarded shed exoskeleton left behind after an insect completes ecdysis called?",
    ["An exuvia (or exuviae)", "A puparium", "A cocoon", "A chrysalis"],
    "Comment nomme-t-on la dépouille cuticulaire vide abandonnée par l'insecte à l'issue de chaque mue ?",
    ["L'exuvie", "Le puparium", "Le cocon", "La chrysalide"]],

  // 21-30: Respiration, Circulation & Excretion
  ["What network of branching internal air-filled tubules delivers oxygen directly to insect tissues without relying on blood pigment?",
    ["The tracheal system (branching into microscopic fluid-tipped tracheoles)", "A closed vascular capillary network with hemoglobin operating under high hydrodynamic systemic blood pressure", "A pulmonary book lung system enclosed in ventral chambers", "A branchial gill counter-current circulation network"],
    "Quel réseau tubulaire interne ramifié amène directement l'oxygène aux tissus sans dépendre d'un pigment respiratoire sanguin ?",
    ["Le système trachéen (se ramifiant en trachéoles microscopiques terminales)", "Un réseau vasculaire clos de capillaires sanguins à hémoglobine fonctionnant sous haute pression artérielle", "Un système de poumons en feuillets logés dans des cavités ventrales", "Un appareil branchial à contre-courant baigné par l'hémolymphe"]],

  ["What lateral muscular openings along the insect thorax and abdomen allow atmospheric air to enter the tracheal trunk system?",
    ["Spiracles (valved respiratory spiracular openings)", "Ostia (valved openings in the tubular dorsal heart)", "Coelomic pores (releasing excretory coelomic fluid)", "Blastopores (embryonic invaginations of the archenteron)"],
    "Quelles ouvertures latérales valvulées disposées sur le thorax et l'abdomen permettent à l'air de pénétrer dans les troncs trachéens ?",
    ["Les stigmates respiratoires (ou spiracles, munis de valves de fermeture)", "Les ostioles (orifices valvulés du vaisseau dorsal cardiaque)", "Les pores cœlomiques (évacuant les sécrétions du liquide cœlomique)", "Les blastopores (invaginations embryonnaires du tube digestif)"]],

  ["What helical spiral thickenings of cuticular chitin prevent tracheal tubes from collapsing under negative pressure during ventilation?",
    ["Taenidia (spiral cuticular ridges lining tracheae)", "Peritrophic rings (lining the midgut epithelium)", "Apophyses (internal skeletal ridges for muscle attachment)", "Suture apodemes (grooved invaginations of the exoskeleton)"],
    "Quels épaississements cuticulaires hélicoïdaux en spirale empêchent l'écrasement des conduits trachéens lors de la respiration ?",
    ["Les ténidies (bourrelets spiralés de cuticule tapissant la lumière des trachées)", "Les anneaux péritrophiques (entourant l'épithélium de l'intestin moyen)", "Les apophyses (replis squelettiques internes servant d'insertion musculaire)", "Les apodèmes (invaginations de la cuticule assurant la rigidité)"]],

  ["What type of circulatory system, lacking closed capillaries and bathed directly by hemolymph, characterizes all insects?",
    ["An open circulatory system (with a dorsal vessel discharging into the hemocoel)", "A closed high-pressure systemic capillary network with endothelial lining and localized muscular hearts", "A dual-circuit pulmonary and systemic closed vascular bed", "A lacunar hydrostatic coelomic cavity without contractile vessels"],
    "Quel type d'appareil circulatoire, dépourvu de réseau capillaire clos et baignant directement les organes, caractérise les insectes ?",
    ["Un appareil circulatoire ouvert (où le vaisseau dorsal pompe l'hémolymphe dans l'hémocœle)", "Un système circulatoire clos à haute pression avec endothélium continu et cœurs branchiaux spécialisés", "Un double circuit fermé séparant la circulation pulmonaire et générale", "Une cavité cœlomique hydrostatique sans aucun vaisseau contractile"]],

  ["What clear or greenish circulating fluid fills the insect hemocoel, transporting nutrients, hormones, and waste products but lacking oxygen transport in most species?",
    ["Hemolymph (containing specialized immune hemocytes)", "Whole blood (rich in enucleated erythrocyte discs)", "Coelomic lymph (rich in amoebocytes and chloragogen cells)", "Chyle (lipid-rich lymphatic fluid absorbed by intestinal lacteals)"],
    "Quel liquide circulant remplit la cavité corporelle de l'insecte pour transporter nutriments et hormones sans transporter d'oxygène ?",
    ["L'hémolymphe (contenant des cellules immunitaires appelées hémocytes)", "Le sang hématologique (riche en érythrocytes anucléés transporteurs d'O2)", "La lymphe cœlomique (peuplée de cellules amiboïdes et de chloragocytes)", "Le chyle intestinal (émulsion lipidique absorbée par les vaisseaux chylifères)"]],

  ["What blind-ended tubular excretory organs, located at the junction between the midgut and hindgut, extract metabolic wastes from hemolymph?",
    ["Malpighian tubules (secreting primary urine into the hindgut)", "Nephridia (ciliated tubules draining into external nephridiopores)", "Antennal glands (green glands filtering fluid in the head)", "Coxal glands (excretory organs opening at the leg bases)"],
    "Quels tubes excréteurs aveugles insérés à la jonction entre l'intestin moyen et postérieur filtrent les déchets de l'hémolymphe ?",
    ["Les tubes de Malpighi (sécrétant l'urine primaire vers le rectum)", "Les néphridies (tubules ciliés débouchant à l'extérieur par des néphridiopores)", "Les glandes antennaires (glandes vertes éliminant l'ammoniac)", "Les glandes coxales (organes excréteurs situés à la base des hanches)"]],

  ["What non-toxic, insoluble nitrogenous waste product is predominantly excreted by terrestrial insects to conserve precious water?",
    ["Uric acid (precipitating as insoluble crystals in the rectum)", "Urea (requiring moderate water volume for excretion)", "Ammonia (highly toxic gas excreted only by aquatic organisms)", "Creatinine (byproduct of vertebrate muscle creatine phosphate)"],
    "Quel déchet azoté principal insoluble et non toxique est excrété sous forme pâteuse par les insectes terrestres pour économiser l'eau ?",
    ["L'acide urique (précipitant sous forme de cristaux solides dans le rectum)", "L'urée (déchet hydrosoluble exigeant une perte hydrique modérée)", "L'ammoniac (métabolite toxique excrété uniquement en milieu aquatique)", "La créatinine (produit de dégradation musculaire des vertébrés)"]],

  ["What non-cellular semi-permeable envelope, secreted by midgut cells, encloses the food bolus to protect the intestinal epithelium from abrasion and pathogens?",
    ["The peritrophic membrane (composed of chitin and peritrophin proteins)", "The basement lamella (underlying epithelial cell layers and providing structural anchoring to visceral muscles)", "The cuticular intima (lining foregut and hindgut cavities)", "The mucilage biofilm (harboring symbiotic gut microbiota)"],
    "Quelle membrane acellulaire semi-perméable entoure le bol alimentaire pour protéger l'épithélium de l'intestin moyen contre l'abrasion ?",
    ["La membrane péritrophique (faite d'un maillage de chitine et de péritrophines)", "La lame basale (soutenant les cellules épithéliales de l'intestin et ancrant les fibres musculaires lisses)", "L'intima cuticulaire (tapissant l'intestin antérieur et postérieur)", "Le feutrage muqueux (hébergeant la flore bactérienne commensale)"]],

  ["What physiological organ in desert tenebrionid beetles closely associates Malpighian tubules with the rectal wall to extract water from fecal pellets?",
    ["The cryptonephridial system (generating an osmotic gradient to extract atmospheric and rectal vapor)", "The rectal tracheal basket (ventilating aquatic rectal gills through rhythmic pumping of fresh lake water)", "The midgut gastric caeca (absorbing digested simple sugars)", "The proventriculus gizzard (grinding dry food particles)"],
    "Quel complexe anatomique associant les tubes de Malpighi à la paroi rectale permet aux coléoptères du désert d'assécher leurs fèces ?",
    ["Le système cryptonéphridien (créant un gradient osmotique puissant de réabsorption d'eau)", "La corbeille branchiale rectale (assurant les échanges gazeux chez les naïades par pompage d'eau douce)", "Les caecums gastriques de l'intestin moyen (absorbant les nutriments)", "Le gésier du proventricule (broyant mécaniquement les aliments secs)"]],

  ["What multifunctional insect metabolic organ, analogous to the vertebrate liver and adipose tissue, stores glycogen, lipids, and synthesizes vitellogenin?",
    ["The fat body (corpus adiposum)", "The prothoracic gland", "The corpus cardiacum", "The pericardial nephrocyte array"],
    "Quel organe métabolique diffus des insectes, analogue au foie et au tissu adipeux des vertébrés, stocke les réserves et produit la vitellogénine ?",
    ["Le corps gras (corpus adiposum)", "La glande prothoracique", "Le corps cardiaque", "Le tissu des néphrocytes péricardiques"]],

  // 31-40: Nervous System, Sensory Organs & Communication
  ["What ventral chain of paired, segmental nerve nodes connected by longitudinal connectives constitutes the insect central nervous system?",
    ["The ventral nerve cord (composed of thoracic and abdominal ganglia)", "The dorsal hollow nerve cord (characteristic of chordates and vertebrates enclosing the central spinal canal)", "The diffuse sub-epidermal nerve net (characteristic of cnidarians)", "The circumesophageal vascular plexus ring"],
    "Quelle chaîne nerveuse ventrale ganglionnaire segmentée relie le cerveau aux différents segments du corps chez les insectes ?",
    ["La chaîne nerveuse ventrale (formée de ganglions thoraciques et abdominaux)", "Le cordon nerveux dorsal creux (caractéristique fondamentale des chordés entourant le canal épendymaire)", "Le réseau nerveux diffus sous-épidermique (propre aux cnidaires)", "Le plexus nerveux circum-œsophagien périvasculaire"],
    ],

  ["What dorsal brain region in insects receives visual sensory inputs from the compound eyes and ocelli?",
    ["The protocerebrum (containing the optic lobes and mushroom bodies)", "The deutocerebrum (innervating the antennae)", "The tritocerebrum (innervating the labrum and stomatogastric system)", "The subesophageal ganglion (innervating the mouthparts)"],
    "Quelle partie dorsale du cerveau de l'insecte traite les informations visuelles provenant des yeux composés et des ocelles ?",
    ["Le protocérébron (abritant les lobes optiques et les corps pédonculés)", "Le deutocérébron (innervant les antennes et traitant l'olfaction)", "Le tritocérébron (innervant le labre et le système stomatogastrique)", "Le ganglion sous-œsophagien (coordonnant les pièces buccales)"]],

  ["What prominent paired neurophil centers in the protocerebrum are essential for learning, olfactory memory, and spatial orientation in insects?",
    ["Mushroom bodies (corpora pedunculata)", "The central complex (central body)", "The antennal lobes (glomerular olfactory centers)", "The subesophageal neural bridge"],
    "Quelles structures paires du protocérébron jouent un rôle primordial dans l'apprentissage, la mémoire et l'intégration sensorielle ?",
    ["Les corps pédonculés (corpora pedunculata ou mushroom bodies)", "Le complexe central (corps central régulant la marche et le vol)", "Les lobes antennaires (centres glomérulaires du traitement olfactif)", "Le pont neural commissural sous-œsophagien"]],

  ["What acoustic membrane organs, located on crickets' foretibiae or cicadas' abdomens, vibrate in response to airborne sound waves?",
    ["Tympanal organs (consisting of a thinned cuticular membrane and chordotonal sensilla)", "Johnston's pedicellar organs (sensing air friction, flight speed, and sound vibrations against antennal flagella)", "Sensilla trichodea (tactile bristles distributed across the tarsi)", "Slit sensilla (sensing cuticular strain in arachnid joints)"],
    "Quels organes auditifs membranaires situés sur le tibia antérieur des grillons ou l'abdomen des cigales perçoivent les sons aériens ?",
    ["Les organes tympaniques (constitués d'une membrane cuticulaire et de sensilles chordotonales)", "Les organes de Johnston (détectant les vibrations de l'air, la vitesse de vol et les sons sur le flagelle)", "Les sensilles trichodes (soies articulées sensibles au contact tactile)", "Les fentes sensorielles (mesurant les déformations de l'exosquelette)"]],

  ["What chemical messenger, first chemically isolated from the silkworm moth Bombyx mori by Adolf Butenandt in 1959, was the first identified pheromone?",
    ["Bombykol ((10E,12Z)-hexadeca-10,12-dien-1-ol, attracting male silk moths)", "Disparlure (the gypsy moth sex attractant mediating female-finding behavior over vast forest landscapes)", "Formic acid (the defensive trail chemical of formicine ants)", "Geraniol (the honeybee Nasonov worker attractant)"],
    "Quelle substance chimique isolée en 1959 chez le ver à soie Bombyx mori par Adolf Butenandt fut la première phéromone identifiée ?",
    ["Le bombykol (alcool terpénique attirant les mâles sur plusieurs kilomètres)", "Le disparlure (phéromone sexuelle du bombyx disparate guidant le mâle à travers les massifs forestiers)", "L'acide formique (composé défensif des fourmis formicines)", "Le géraniol (composant de la glande de Nasonov chez l'abeille)"]],

  ["What acoustic mechanism, used by grasshoppers and crickets, generates sound by rubbing two specialized body parts together?",
    ["Stridulation (rubbing a plectrum scraper across a file-like pars stridens)", "Tymbal resonance (buckling ribbed chitinous membranes via fast muscles in cicadas)", "Wing fanning percussion (drumming wingtips against dry bark)", "Tremulation (vibrating the entire body substrate without airborne sound)"],
    "Quel mécanisme de production sonore consiste à frotter une arête aiguë (plectrum) contre une rangée de crêtes chitineuses (archet) ?",
    ["La stridulation (frottement d'un grattoir sur une râpe stridulante)", "La cymbalisation (déformation de membranes sonores chez les cigales)", "La percussion alaire (frappe rapide des ailes contre le substrat)", "La trémulation (vibration du corps entier transmise par le support)"]],

  ["What specialized ribbed chitinous membranes, vibrated by high-frequency internal muscles, produce the loud acoustic calls of male cicadas?",
    ["Tymbals (located laterally on the first abdominal segment)", "Stridulatory files (located along the hind femoral carinae)", "Tympanic covers (shielding internal chordotonal sensilla)", "Tracheal acoustic resonance bags (expanding in the prothorax)"],
    "Quelles membranes chitineuses convexes déformées par de puissants muscles abdominaux produisent le chant sonore des cigales mâles ?",
    ["Les cymbales (ou timbales, situées de part et d'autre du premier segment abdominal)", "Les râpes stridulantes (situées le long de la face interne des fémurs)", "Les opercules tympaniques (protégeant les récepteurs acoustiques)", "Les sacs aériens résonateurs (dilatations internes du tronc trachéen)"]],

  ["What biochemical reaction, catalyzed by luciferase, generates cold bioluminescent flashes in the light organs of fireflies (Lampyridae)?",
    ["The oxidation of luciferin in the presence of ATP, magnesium ions, and molecular oxygen", "The chemiluminescent hydrolysis of hydrogen peroxide by peroxidase enzymes within localized lysosomal vesicles", "The phosphorescent photo-activation of green fluorescent protein by UV light", "The catalytic cleavage of uric acid crystals by urate oxidase"],
    "Quelle réaction enzymatique produit les éclairs lumineux froids dans les organes photogènes des lucioles (lampyridés) ?",
    ["L'oxydation de la luciférine catalysée par la luciférase en présence d'ATP, de magnésium et d'O2", "L'hydrolyse chimiluminescente du peroxyde d'hydrogène par des peroxydases dans des vésicules lysosomales", "L'émission fluorescente stimulée de la protéine GFP sous excitation ultraviolette", "Le clivage catalytique de cristaux d'acide urique par l'urate oxydase"]],

  ["What specialized sensory hairs distributed over the insect cuticle detect air movements, mechanical deflection, and physical touch?",
    ["Sensilla trichodea (mechanoreceptive articulated hair sensilla)", "Sensilla basiconica (peg-like olfactory chemoreceptors)", "Sensilla coeloconica (pit-organs sensing temperature and carbon dioxide)", "Campaniform sensilla (oval stress-sensing domes in cuticular plates)"],
    "Quelles soies articulées innervées disséminées sur la cuticule mesurent les légers déplacements d'air et les contacts mécaniques ?",
    ["Les sensilles trichodes (poils sensoriels mécanorécepteurs articulés)", "Les sensilles basiconiques (chémorécepteurs olfactifs en forme de cônes)", "Les sensilles cœloconiques (fossettes sensibles à la température et au CO2)", "Les sensilles campaniformes (dômes cuticulaires mesurant les torsions)"]],

  ["What term defines a chemical signal released by an organism that benefits the receiver while being detrimental to the emitter (e.g., predator tracking prey scent)?",
    ["A kairomone", "An allomone (benefiting the emitter, such as defensive sprays)", "A synomone (benefiting both emitter and receiver in mutualisms)", "A primer pheromone (inducing long-term physiological changes)"],
    "Comment nomme-t-on une substance sémiochimique émise par une espèce qui profite au receveur à l'insu ou au détriment de l'émetteur ?",
    ["Une kairomone (permettant à un prédateur ou parasitoïde de localiser sa proie)", "Une allomone (bénéfique pour l'émetteur, comme les venins ou répulsifs)", "Une synomone (bénéfique à la fois pour l'émetteur et le récepteur)", "Une phéromone d'amorçage (modifiant la physiologie à long terme)"]],

  // 41-50: Metamorphosis & Life Cycles
  ["What broad developmental pattern, observed in beetles, flies, butterflies, and bees, features complete metamorphosis with an intermediate pupal stage?",
    ["Holometabolous development (complete metamorphosis: egg, larva, pupa, adult)", "Hemimetabolous development (incomplete metamorphosis: egg, nymph, adult)", "Ametabolous development (direct development without structural change)", "Paurometabolous development (gradual metamorphosis sharing terrestrial niche)"],
    "Quel type de développement post-embryonnaire caractérise les coléoptères, lépidoptères, diptères et hyménoptères avec stade nymphal ?",
    ["Le développement holométabole (métamorphose complète : œuf, larve, nymphe, adulte)", "Le développement hémimétabole (métamorphose incomplète : œuf, nymphe, adulte)", "Le développement amétabole (développement direct sans métamorphose)", "Le développement paurométabole (métamorphose graduelle dans un même habitat)"]],

  ["What developmental pattern, seen in true bugs, grasshoppers, and mantises, features nymphs that resemble miniature wingless adults?",
    ["Hemimetabolous development (incomplete or gradual metamorphosis)", "Holometabolous development (complete metamorphosis)", "Ametabolous development (primitive wingless hexapods)", "Cryptometabolous development (metamorphosis occurring within the eggshell)"],
    "Quel mode de développement présente des juvéniles (nymphes) ressemblant aux adultes et acquérant progressivement leurs ailes ?",
    ["Le développement hémimétabole (métamorphose incomplète ou progressive)", "Le développement holométabole (métamorphose complète avec métamorphose interne)", "Le développement amétabole (caractéristique des insectes primitifs aptères)", "Le développement cryptométabole (métamorphose achevée à l'intérieur de l'œuf)"]],

  ["What primitive developmental pattern, seen in silverfish (Zygentoma), features no distinct morphological metamorphosis beyond sexual maturation?",
    ["Ametabolous development (young emerge as miniature replicas of adults and continue molting as adults)", "Holometabolous development featuring complete structural reorganization and an intermediate encased pupal stage", "Hemimetabolous development with aquatic naiad stages", "Heterometabolous development with distinct pupation"],
    "Quel mode de développement archaïque sans métamorphose caractérise les lépismes (poissons d'argent), qui muent même après l'état adulte ?",
    ["Le développement amétabole (les jeunes sont identiques aux adultes hormis la maturité sexuelle)", "Le développement holométabole avec réorganisation tissulaire complète et métamorphose au stade chrysalide", "Le développement hémimétabole avec des stades aquatiques naïades", "Le développement hétérométabole avec formation d'une nymphe protégée"]],

  ["What discrete clusters of embryonic progenitor cells inside a holometabolous larva proliferate during pupation to form adult appendages and organs?",
    ["Imaginal discs (forming adult eyes, legs, wings, and antennae)", "Blastoderm cells (forming embryonic germ layers)", "Fat body trophocytes (mobilizing stored triglycerides)", "Ecdysial imaginal glands (secreting steroid molting hormones)"],
    "Quels amas cellulaires indifférenciés présents dans la larve se développent lors de la nymphose pour former les pattes, ailes et yeux de l'adulte ?",
    ["Les disques imaginaux (qui édifient les appendices de l'imago adulte)", "Les cellules du blastoderme (à l'origine des feuillets embryonnaires)", "Les trophocytes du corps gras (mobilisant les réserves lipidiques)", "Les glandes imaginales d'ecdysis (sécrétant les hormones de mue)"]],

  ["What specialized stage of metamorphosis in Lepidoptera is marked by a hardened, immobile casing commonly called a chrysalis?",
    ["The pupa (or obtect chrysalis)", "The instar larva (caterpillar)", "The imago (sexually mature adult butterfly)", "The prepupa (quiescent wandering larva)"],
    "Quel stade intermédiaire de métamorphose immobile et encapsulé dans une cuticule durcie est appelé chrysalide chez les papillons ?",
    ["La nymphe (ou chrysalide obtectée)", "La larve au dernier stade (chenille)", "L'imago (l'adulte volant sexuellement mature)", "La pré-nymphe (la larve errante au repos tissant son abri)"]],

  ["What winged developmental sub-adult stage, unique to mayflies (Ephemeroptera), emerges from the water before molting into the true adult imago?",
    ["The subimago (or dun, a winged pre-adult with dull cloudy wings)", "The naiad (the aquatic gill-bearing nymph)", "The prepupa (the resting benthic larva)", "The pharate adult (the adult still encased in pupal cuticle)"],
    "Quel stade ailé intermédiaire unique aux éphémères émerge de l'eau avant de muer une ultime fois en imago adulte reproducteur ?",
    ["Le subimago (stade ailé transitoire aux ailes mates et cillées)", "La naïade (stade juvénile aquatique muni de trachéobranchies)", "La prénymphe (stade benthique au repos avant émergence)", "L'adulte pharate (l'insecte achevé encore emprisonné dans l'exuvie)"]],

  ["What developmental phenomenon, exhibited by blister beetles (Meloidae), features dramatic morphological shifts between active triungulin and sedentary grub larvae?",
    ["Hypermetamorphosis (passing through multiple distinct larval morphs)", "Neoteny (retaining larval morphological features throughout adult life while achieving full reproductive capacity)", "Parthenogenesis (asexual reproduction without fertilization)", "Paedogenesis (larval reproduction before adult transformation)"],
    "Quel phénomène de métamorphose complexe chez les méloïdés voit se succéder des formes larvaires très différentes (trianguline mobile puis larve sédentaire) ?",
    ["L'hypermétamorphose (succession de types larvaires morphologiquement distincts)", "La néoténie (maintien de caractères larvaires chez l'adulte reproducteur capable d'engendrer une descendance)", "La parthénogenèse (reproduction asexuée sans fécondation par un mâle)", "La pédogenèse (reproduction précoce à l'état larvaire)"]],

  ["What genetically programmed state of developmental arrest and suppressed metabolic activity allows insects to survive harsh seasonal extremes?",
    ["Diapause (facultative or obligate dormancy governed by photoperiod and hormones)", "Quiescence (immediate, non-programmed slowing of metabolism directly driven by ambient low temperatures)", "Cryobiosis (complete freeze-tolerance via ice-nucleating proteins)", "Torpor (short-term diurnal metabolic reduction)"],
    "Quel arrêt programmé du développement associé à un ralentissement métabolique permet aux insectes de traverser l'hiver ou la saison sèche ?",
    ["La diapause (dormance régulée génétiquement par la photopériode et les hormones)", "La quiescence (ralentissement métabolique immédiat et réversible sous l'effet direct du refroidissement)", "La cryobiose (tolérance à la congélation par des agents antigels)", "La torpeur (léthargie nocturne de courte durée)"]],

  ["What reproductive mode, seen in aphids and stick insects, produces viable offspring from unfertilized eggs without male genetic contribution?",
    ["Parthenogenesis (thelytoky producing females, or arrhenotoky producing males)", "Haplodiploidy (sexual differentiation based on chromosome count, producing haploid males and diploid females)", "Polyembryony (multiple embryos arising from a single zygote)", "Hermaphroditism (bearing functional male and female gonads)"],
    "Quel mode de reproduction asexuée fréquent chez les pucerons et phasmes permet le développement d'œufs non fécondés par un mâle ?",
    ["La parthénogenèse (thélytoque produisant des femelles, ou arrhénotoque produisant des mâles)", "L'haplodiploïdie (détermination sexuelle selon le nombre de lots chromosomiques produisant mâles et femelles)", "La polyembryonie (clivage d'un œuf fécondé unique en dizaines de larves)", "L'hermaphroditisme (possession simultanée des deux gonades fonctionnelles)"]],

  ["What term defines the sexually mature, fully winged adult stage of an insect following metamorphosis?",
    ["The imago", "The instar", "The nymph", "The pupa"],
    "Quel terme désigne le stade adulte terminal, sexuellement mature et pourvu d'ailes fonctionnelles, issu de la métamorphose ?",
    ["L'imago", "Le stade larvaire (instar)", "La nymphe", "La chrysalide"]],

  // 51-60: Insect Orders & Phylogeny - Major Holometabola
  ["What mega-diverse insect order, comprising over 400,000 described species, is characterized by hardened protective forewings called elytra?",
    ["Coleoptera (beetles and weevils)", "Lepidoptera (butterflies and moths)", "Diptera (true flies and mosquitoes)", "Hymenoptera (ants, bees, and wasps)"],
    "Quel ordre d'insectes colossal, comptant plus de 400 000 espèces décrites, est caractérisé par des ailes antérieures durcies appelées élytres ?",
    ["Les coléoptères (scarabées, charançons et chrysomèles)", "Les lépidoptères (papillons diurnes et nocturnes)", "Les diptères (mouches, moustiques et taons)", "Les hyménoptères (abeilles, fourmis et guêpes)"]],

  ["What structural wing adaptation defines the order Diptera, where hindwings are reduced to club-like gyroscopic balancing organs?",
    ["Halteres (oscillating sensory halteres providing gyroscopic balance in flight)", "Elytra (heavily sclerotized protective wing covers protecting the delicate membranous hind flight wings)", "Hemelytra (partially leathery, partially membranous forewings)", "Tegmina (leathery protective forewings in Orthoptera)"],
    "Quelle adaptation alaire définit l'ordre des diptères, dont les ailes postérieures sont réduites à des massues gyroscopiques oscillantes ?",
    ["Les haltères ou balanciers (organes gyroscopiques oscillants guidant le vol)", "Les élytres (ailes antérieures durcies et protectrices abritant les ailes membraneuses postérieures de vol)", "Les hémélytres (ailes antérieures mi-coriaces mi-membraneuses)", "Les tegminas (ailes antérieures parcheminées protectrices)"]],

  ["What microscopic hook-like structures fasten the forewings and hindwings together in flight across the order Hymenoptera?",
    ["Hamuli (small hooks on the costal margin of the hindwing grasping the forewing)", "Frenula (bristles linking wings in Lepidoptera to coordinate synchronous aerodynamic strokes in flight)", "Juga (basal lobes locking wings in primitive moths)", "Pterostigmata (dense pigmented cells dampening wing vibrations)"],
    "Quels petits crochets chitineux situés sur le bord d'attaque des ailes postérieures solidarisent les deux paires d'ailes chez les hyménoptères ?",
    ["Les hamules (crochets d'accrochage reliant l'aile arrière à l'aile avant en vol)", "Le frenulum (soie rigide maintenant les ailes chez les papillons pour synchroniser la voilure en vol)", "Le jugum (lobe basal de couplage alaire des papillons archaïques)", "Le ptérostigma (cellule cuticulaire alourdie stabilisant la voilure)"]],

  ["What insect order is characterized by microscopic overlapping scales covering the wings and body, and a coiled feeding proboscis?",
    ["Lepidoptera (butterflies and moths)", "Trichoptera (caddisflies, bearing hairy wings)", "Neuroptera (lacewings, bearing reticulate wings)", "Mecoptera (scorpionflies, bearing beak-like rostra)"],
    "Quel ordre d'insectes présente des ailes et un corps recouverts d'écailles microscopiques imbriquées et une trompe spiralée suceuse ?",
    ["Les lépidoptères (papillons de jour et papillons de nuit)", "Les trichoptères (porte-bois aux ailes recouvertes de poils)", "Les névroptères (chrysopes aux ailes membraneuses réticulées)", "Les mécoptères (mouches scorpions au rostre prolongé en bec)"]],

  ["What massive beetle family, commonly called weevils or snout beetles, contains over 80,000 species bearing prolonged rostra and geniculate antennae?",
    ["Curculionidae (weevils and bark beetles)", "Staphylinidae (rove beetles, featuring short elytra)", "Carabidae (ground predatory beetles)", "Chrysomelidae (leaf-feeding beetles)"],
    "Quelle immense famille de coléoptères (les charançons), riche de 80 000 espèces, présente une tête prolongée en rostre et des antennes coudées ?",
    ["Les curculionidés (charançons et scolytes)", "Les staphylinidés (coléoptères aux élytres courts découvrant l'abdomen)", "Les carabidés (coléoptères carnassiers terrestres coureurs)", "Les chrysomélidés (coléoptères phytophages foliaires)"]],

  ["What family of beetles, known as rove beetles, is characterized by exceptionally short elytra that leave most abdominal segments exposed?",
    ["Staphylinidae", "Scarabaeidae (lamellicorn scarab beetles)", "Cerambycidae", "Buprestidae"],
    "Quelle famille de coléoptères (les staphylins) possède des élytres très courts laissant à nu la majorité des segments de l'abdomen ?",
    ["Les staphylinidés", "Les scarabaéidés (scarabées lamellicornes)", "Les cérambycidés", "Les buprestidés"]],

  ["What insect order includes aquatic larvae that build elaborate portable protective cases out of sand grains, pebbles, or twigs bound with silk?",
    ["Trichoptera (caddisflies)", "Plecoptera (stoneflies)", "Megaloptera (alderflies and dobsonflies)", "Ephemeroptera (mayflies)"],
    "Quel ordre d'insectes possède des larves aquatiques (porte-bois ou traîne-bûche) confectionnant des fourreaux protecteurs de soie et débris ?",
    ["Les trichoptères (frisettes et phryganes)", "Les plécoptères (perles aquatiques des torrents froids)", "Les mégaloptères (sialis et corydales géantes)", "Les éphéméroptères (éphémères aux naïades fouisseuses)"]],

  ["What insect order includes lacewings, antlions, and mantidflies, whose carnivorous larvae often construct conical pitfall traps in dry sand?",
    ["Neuroptera (net-winged insects)", "Diptera (true flies)", "Hymenoptera (wasps and sawflies)", "Coleoptera (beetles)"],
    "Quel ordre d'insectes comprend les chrysopes et fourmilions dont les larves carnassières creusent des pièges en entonnoir dans le sable sec ?",
    ["Les névroptères (insectes aux ailes finement réticulées)", "Les diptères (mouches et moustiques)", "Les hyménoptères (fourmis et guêpes fouisseuses)", "Les coléoptères (scarabées et carabes sabulicoles)"]],

  ["What suborder of Hymenoptera, including sawflies and horntails, lacks the characteristic constricted wasp-waist (petiole)?",
    ["Symphyta (broad-waisted sawflies, whose larvae resemble caterpillars)", "Apocrita (narrow-waisted wasps, ants, and bees bearing a petiole that allows extreme metasomal mobility)", "Aculeata (stinging wasps, bees, and ants with modified ovipositors)", "Parasitica (parasitoid wasps with slender piercing ovipositors)"],
    "Quel sous-ordre d'hyménoptères primitifs (les tenthrèdes) ne possède pas d'étranglement entre le thorax et l'abdomen (taille de guêpe) ?",
    ["Les symphytes (mouches à scie dont les larves sont des fausses-chenilles)", "Les apocrites (hyménoptères à taille de guêpe munis d'un pétiole facilitant l'orientation de l'aiguillon)", "Les aculéates (hyménoptères dotés d'un aiguillon venimeux)", "Les térébrants (guêpes parasitoïdes munies d'une tarière de ponte)"]],

  ["What morphological structure forms the slender waist (petiole) between the thorax and abdomen in apocritan Hymenoptera?",
    ["The constriction between the first abdominal segment (propodeum, fused to thorax) and the second abdominal segment", "The narrow mobile joint between the prothorax and mesothorax allowing independent rotation of the prothoracic shield", "The slender neck segment connecting the head to the prothorax", "The terminal articulation between the seventh and eighth abdominal segments"],
    "Quelle structure anatomique constitue la taille de guêpe (pétiole) reliant le thorax et l'abdomen chez les hyménoptères apocrites ?",
    ["L'étranglement entre le premier segment abdominal (propodéum, soudé au thorax) et le deuxième segment", "L'articulation mobile entre le prothorax et le mésothorax permettant la rotation libre du bouclier prothoracique", "Le rétrécissement cervical reliant la tête au premier segment thoracique", "L'articulation terminale entre les derniers segments abdominaux"]],

  // 61-70: Insect Orders & Phylogeny - Hemipteroid & Basal Groups
  ["What insect order, commonly known as true bugs, possesses piercing-sucking mouthparts and forewings modified into hemelytra?",
    ["Hemiptera (including stink bugs, cicadas, aphids, and bed bugs)", "Orthoptera (including grasshoppers and crickets)", "Thysanoptera (thrips, bearing fringed wings)", "Psocodea (barklice and true lice)"],
    "Quel ordre d'insectes (les punaises et pucerons) est caractérisé par un rostre piqueur-suceur et des hémélytres ?",
    ["Les hémiptères (comprenant les punaises, cigales et pucerons)", "Les orthoptères (comprenant les criquets, sauterelles et grillons)", "Les thrips ou thysanoptères (aux ailes bordées de longs cils)", "Les psocoptères et phthiraptères (poux broyeurs et suceurs)"]],

  ["What insect order, containing dragonflies and damselflies, features aquatic nymphs with an extendable prehensile labial mask?",
    ["Odonata (divided into Anisoptera dragonflies and Zygoptera damselflies)", "Ephemeroptera (mayflies bearing three terminal caudal filaments and delicate membranous veined wings)", "Plecoptera (stoneflies inhabiting clean mountain streams)", "Meganeura (extinct giant Carboniferous griffenflies)"],
    "Quel ordre d'insectes prédateurs aériens (libellules et demoiselles) possède des naïades aquatiques munies d'un masque labial préhensile ?",
    ["Les odonates (séparés en anisoptères ou libellules et zygoptères ou demoiselles)", "Les éphéméroptères (éphémères pourvus de trois filaments caudaux et d'ailes membraneuses réticulées)", "Les plécoptères (perles aquatiques bio-indicatrices d'eau pure)", "Les méganeures (griffons géants du Carbonifère supérieur)"]],

  ["What anatomical difference distinguishes dragonflies (Anisoptera) from damselflies (Zygoptera) at rest?",
    ["Dragonflies hold their wings horizontally spread at rest, whereas damselflies fold them closed along the abdomen", "Dragonflies have widely separated compound eyes, whereas damselflies have eyes touching dorsally along the head midline", "Dragonflies have aquatic nymphs, whereas damselflies have terrestrial larvae", "Dragonflies possess halteres, whereas damselflies retain four equal wings"],
    "Quelle différence morphologique permet de distinguer au repos les libellules (anisoptères) des demoiselles (zygoptères) ?",
    ["Les libellules gardent leurs ailes étalées à l'horizontale, tandis que les demoiselles les replient le long du corps", "Les libellules ont les yeux très écartés, alors que ceux des demoiselles se touchent dorsalement au sommet de la tête", "Les libellules ont des larves aquatiques, alors que celles des demoiselles vivent en terre humide", "Les libellules possèdent des haltères, alors que les demoiselles ont quatre ailes identiques"]],

  ["What insect order, including grasshoppers, crickets, and katydids, is characterized by saltatorial hindlegs and leathery tegmina forewings?",
    ["Orthoptera (suborders Caelifera short-horned and Ensifera long-horned)", "Mantodea (mantises bearing raptorial forelegs and a triangular mobile head specialized for ambush predation)", "Phasmatodea (stick and leaf camouflage insects)", "Dermaptera (earwigs bearing abdominal forceps pincers)"],
    "Quel ordre d'insectes comprend les criquets, sauterelles et grillons aux pattes postérieures sauteuses et ailes antérieures en tegminas ?",
    ["Les orthoptères (divisés en caelifères à antennes courtes et ensifères à antennes longues)", "Les mantoptères (mantes religieuses aux pattes ravisseuses antérieures et tête mobile d'affût carnassier)", "Les phasmoptères (phasmes bâtons et feuilles mimétiques)", "Les dermaptères (perce-oreilles munis de cerques en pinces)"]],

  ["What insect order comprises stick and leaf insects renowned for extreme crypsis mimicking vegetation?",
    ["Phasmatodea (or Phasmida)", "Mantophasmatodea (heelwalkers)", "Grylloblattodea (ice crawlers)", "Embioptera (webspinners)"],
    "Quel ordre d'insectes phytophages regroupe les phasmes bâtons et phasmes feuilles champions du camouflage mimétique ?",
    ["Les phasmoptères (ou phasmatodés)", "Les mantophasmatodés (gladiateurs marcheurs sur talons)", "Les grylloblattodés (grillons des glaciers d'altitude)", "Les embioptères (tisseurs de soie des crevasses rocheuses)"]],

  ["What insect order, formerly considered a distinct order, is now phylogenetically classified as social cockroaches within Blattodea?",
    ["Isoptera (termites, forming wood-digesting eusocial colonies)", "Zoraptera (ground-dwelling cryptic micro-insects)", "Thysanura (primitive wingless silverfish)", "Strepsiptera (twisted-wing endoparasites)"],
    "Quel ordre historique d'insectes xylophages est désormais classé phylogénétiquement comme un groupe de blattes eusociales (Blattodea) ?",
    ["Les isoptères (les termites, bâtisseurs de termitières coloniales)", "Les zoraptères (micro-insectes détritivores des litières forestières)", "Les thysanoures (lépismes archaïques aptères)", "Les strepsiptères (parasites endogènes d'insectes à ailes vrillées)"]],

  ["What insect order features prominent unsegmented forceps-like cerci at the tip of the abdomen, used for defense, prey handling, and wing folding?",
    ["Dermaptera (earwigs)", "Collembola (springtails)", "Diplura (two-pronged bristletails)", "Raphidioptera (snakeflies)"],
    "Quel ordre d'insectes présente à l'apex de son abdomen de puissants cerques en forme de pince (forceps) défensifs ?",
    ["Les dermaptères (les forficules ou perce-oreilles)", "Les collemboles (dotés d'une furca de saut abdominale)", "Les diploures (hexapodes aveugles à cerques terminaux)", "Les raphidioptères (mouches serpents au prothorax très allongé)"]],

  ["What suborder of Hemiptera contains aphids, scales, whiteflies, and psyllids, renowned for piercing plant phloem and transmitting viruses?",
    ["Sternorrhyncha (with rostrum emerging between the front procoxae)", "Heteroptera (true bugs with hemelytra, piercing rostra, and defensive metathoracic scent gland reservoirs)", "Auchenorrhyncha (cicadas, spittlebugs, and planthoppers)", "Coleorrhyncha (moss bugs of Gondwanan distribution)"],
    "Quel sous-ordre d'hémiptères regroupe les pucerons, cochenilles et aleurodes piqueurs de sève élaborée et vecteurs viraux ?",
    ["Les sternorrhynches (dont le rostre s'insère ventralement entre les hanches antérieures)", "Les hétéroptères (punaises terrestres et aquatiques aux hémélytres et glandes odoriférantes métathoraciques)", "Les auchénorrhynches (cigales, cicadelles et cercopes sauteurs)", "Les coléorrhynches (punaises reliques des mousses australes)"]],

  ["What minute, slender insects constitute the order Thysanoptera, bearing narrow wings fringed with long setae and piercing-rasping mouthparts?",
    ["Thrips (vectoring tospoviruses like tomato spotted wilt virus)", "Barklice (feeding on fungi and tree lichen encrustations using specialized maxillary lacinia picking chisels)", "Fleas (ectoparasitic siphonapterans lacking wings)", "Booklice (wingless domestic indoor pests)"],
    "Quels minuscules insectes composent l'ordre des thysanoptères, munis d'ailes étroites bordées de longues franges de soies ?",
    ["Les thrips (ravageurs de cultures transmettant des tospovirus végétaux)", "Les psoques (vivant sur les écorces d'arbres et mangeurs de lichens à l'aide de laciniae mandibulaires dures)", "Les puces (siphonaptères hématophages aptères sauteurs)", "Les poux des livres (micro-insectes détritivores d'amidon)"]],

  ["What basal wingless hexapod group, historically grouped with insects, possesses entognathous (internalized) mouthparts and a jumping furcula?",
    ["Collembola (springtails, possessing a ventral collophore and furcula)", "Zygentoma (silverfish, true ectognathous insects bearing three terminal caudal filaments and silver scales)", "Archaeognatha (jumping bristletails with monocondylic mandibles)", "Odonata (the most basal winged true pterygotes)"],
    "Quel groupe d'hexapodes primitifs édaphiques possède des pièces buccales internalisées (entognathes) et une furca abdominale sauteuse ?",
    ["Les collemboles (dotés d'un collophore ventral et d'une furca repliée)", "Les zygentomes (poissons d'argent aux pièces buccales apparentes et corps couvert d'écailles argentées)", "Les archéognathes (hexapodes sauteurs à mandibules monocondyliennes)", "Les odonates (premiers insectes ptérygotes à ailes fonctionnelles)"]],

  // 71-80: Social Insects & Eusociality
  ["What three essential criteria define true eusociality in animals as formulated by E. O. Wilson and C. D. Michener?",
    ["Cooperative brood care, overlapping adult generations, and reproductive division of labor into castes", "Solitary nest building, communal foraging, and aggregate hibernation clusters without reproductive skew", "Parental provisioning of offspring, nest sharing, and cannibalism of sick individuals", "Group territorial defense, synchronous egg hatching, and monomorphic morphology"],
    "Quels sont les trois critères fondamentaux définissant l'eusocialité chez les insectes selon E. O. Wilson ?",
    ["Le soin coopératif au couvain, le chevauchement de générations et la division du travail en castes", "La nidification solitaire, l'alimentation collective et l'hibernation en essaim sans division du travail", "Le nourrissage parental, le partage passif d'abris et le cannibalisme des malades", "La défense territoriale de groupe, la ponte synchronisée et le monomorphisme strict"]],

  ["What genetic sex-determination mechanism in Hymenoptera results in females sharing 75% of their genes with sisters, favoring altruism via kin selection?",
    ["Haplodiploidy (males develop from unfertilized haploid eggs, females from fertilized diploid eggs)", "XY chromosomal heterogamety (males XY, females XX, standard mammalian and dipteran chromosomal sex control)", "ZW chromosomal heterogamety (females ZW, males ZZ)", "Environmental temperature-dependent sex determination"],
    "Quel mode de détermination génétique du sexe chez les hyménoptères confère aux sœurs 75 % de gènes communs, favorisant l'altruisme ouvrier ?",
    ["L'haplodiploïdie (les mâles sont haploïdes et issus d'œufs vierges, les femelles diploïdes fécondées)", "Le système chromosomique XY classique (mâles hétérogamétiques XY, femelles XX chez les diptères et mammifères)", "Le système chromosomique ZW (femelles hétérogamétiques ZW, mâles homogamétiques ZZ)", "La détermination thermique environnementale du sexe dans le couvain"]],

  ["What famous communication dance, decoded by Karl von Frisch, allows honeybee foragers to communicate the distance and direction to nectar sources?",
    ["The waggle dance (indicating solar angle through figure-eight orientation and distance through waggle duration)", "The circular round dance (signaling nearby food located in the immediate vicinity without specifying solar angle)", "The tremor dance (demanding immediate venom gland discharge from guard bees)", "The grooming shake dance (signaling parasitic Varroa mite infestation)"],
    "Quelle danse codée, décryptée par Karl von Frisch chez l'abeille domestique, transmet la direction et la distance d'une source nectarifère ?",
    ["La danse frétillante en huit (indiquant l'angle solaire par l'axe et l'éloignement par la durée)", "La danse en rond simple (signalant un gisement de nourriture proche de la ruche sans préciser l'angle solaire)", "La danse saccadée d'alarme (ordonnant aux gardiennes d'attaquer l'intrus)", "La danse vibratoire de toilettage (signalant la présence de parasites acariens)"]],

  ["What substance, secreted by hypopharyngeal glands of worker nurse bees, determines whether a female larva develops into a fertile queen?",
    ["Royal jelly (rich in the protein royalactin and 10-hydroxy-2-decenoic acid)", "Propolis (resinous tree sap harvested by foraging workers to coat hive walls and inhibit microbial growth)", "Beebread (fermented pollen and nectar paste for developing workers)", "Wax scale secretion (synthesized by abdominal sternal wax glands)"],
    "Quelle substance riche en royalactine sécrétée par les glandes nourricières des ouvrières induit la différenciation d'une reine fertile ?",
    ["La gelée royale (riche en royalactine et en acide 10-hydroxy-2-décénoïque)", "La propolis (résine végétale antiseptique servant à calfater la ruche et aseptiser les rayons d'élevage)", "Le pain d'abeille (mélange de pollen fermenté et de miel pour ouvrières)", "La cire cirière (sécrétée par les glandes ventrales de l'abdomen)"]],

  ["What multi-species ant colonies, such as the Argentine ant Linepithema humile, form vast continuous supercolonies lacking intra-specific territorial aggression?",
    ["Supercolonies (unicolonial populations spanning thousands of kilometers without territorial fighting)", "Monogynous solitary colonies with strict boundary patrols", "Temporary parasitic raiding colonies capturing slave pupae", "Arboreal weaver ant territories defending individual tree crowns"],
    "Quel terme désigne d'immenses réseaux de fourmilières interconnectées (comme la fourmi d'Argentine) sans agressivité intraspécifique entre nids ?",
    ["Les supercolonies (populations unicoloniales sans rivalité territoriale sur des milliers de kilomètres)", "Les nids monogynes territoriaux patrouillant férocement leurs limites", "Les colonies esclavagistes pillant les cocons des nids voisins", "Les territoires arboricoles exclusifs de fourmis tisserandes sur un arbre"]],

  ["What caste-differentiated subterranean insects cultivate symbiotic fungal gardens (Termitomyces) on chewed plant matter to digest cellulose?",
    ["Macrotermitinae termites (fungus-growing higher termites)", "Leafcutter ants of the genus Atta and Acromyrmex", "Ambrosia beetles of the subfamily Scolytinae", "Bumblebees storing honeydew nectar in wax pots"],
    "Quels insectes sociaux tropicaux entretiennent des meules de champignons symbiotiques (Termitomyces) pour prédigérer la cellulose végétale ?",
    ["Les termites champignonnistes (sous-famille des Macrotermitinae)", "Les fourmis coupeuses de feuilles des genres Atta et Acromyrmex", "Les scolytes du bois creusant des galeries à champignons ambrosia", "Les bourdons sauvages empotant le miellat dans des cellules de cire"]],

  ["What social hymenopteran workers build complex paper nests using masticated plant wood fibers mixed with salivary proteins?",
    ["Paper wasps and hornets (Vespidae, such as Polistes and Vespa)", "Carpenter bees (Xylocopa, tunneling solitary chambers into wood)", "Leafcutter bees (Megachilidae, cutting neat circular leaf discs)", "Stingless meliponine bees (building nests out of cerumen wax)"],
    "Quels hyménoptères sociaux fabriquent des nids aériens en papier mâché à partir de fibres de bois malaxées avec leur salive ?",
    ["Les guêpes maçonnes et frelons (Vespidae, comme Polistes et Vespa)", "Les abeilles charpentières (Xylocopa, creusant des galeries dans le bois)", "Les abeilles coupeuses de feuilles (Megachilidae, découpant des rondelles de feuilles)", "Les mélipones sans dard (édifiant des structures en cérumen cireux)"]],

  ["What aggressive nomadic predatory behavior characterizes army ants (Eciton) and driver ants (Dorylus) that lack permanent stationary nests?",
    ["Column and swarm raiding (marching through tropical forests and forming temporary bivouacs out of workers' bodies)", "Underground grain harvesting and deep subterranean seed caching", "Fungus garden chamber excavation and subterranean leaf harvesting", "Slave raiding on neighboring related Formica colonies"],
    "Quel comportement de prédation collective nomade caractérise les fourmis légionnaires (Eciton et Dorylus) dépourvues de fourmilière fixe ?",
    ["Les raids massifs en colonnes et les bivouacs vivants constitués par les corps entrelacés des ouvrières", "La moisson nocturne de graines de graminées stockées dans des greniers", "La culture de meules fongiques géantes dans des chambres souterraines", "Le pillage exclusif des nids d'autres espèces pour asservir leurs ouvrières"]],

  ["What social parasitic strategy is practiced by slave-making ants like Polyergus, which raid foreign colonies to steal pupae that rear their brood?",
    ["Dulosis (or slave-making social parasitism)", "Inquilinism (living harmlessly inside a host queen's nest chamber)", "Cleptobiosis (stealing food stores from neighboring colonies)", "Trophallaxis (direct oral exchange of liquid food between individuals)"],
    "Quel comportement parasitaire des fourmis amazones (Polyergus) consiste à piller les nids d'autres fourmis pour en faire leurs ouvrières esclaves ?",
    ["L'esclavagisme ou dulose (pillage systématique des cocons d'espèces hôtes)", "L'inquilinisme (cohabitation pacifique d'une reine parasite sans ouvrières)", "La cleptobiose (maraudage furtif des réserves alimentaires voisines)", "La trophallaxie (l'échange trophique de nourriture liquide de bouche à bouche)"]],

  ["What mutual liquid food exchange between colony nestmates distributes nutrients, hormones, and chemical identity signals throughout the colony?",
    ["Trophallaxis (stomodeal oral exchange or proctodeal anal exchange)", "Allogrooming (mutual body surface cleaning)", "Stigmergy (indirect environmental coordination via nest modifications)", "Tandem running (leading a naive nestmate to a newly discovered resource)"],
    "Quel échange réciproque de nourriture liquide régurgitée de jabot à bouche diffuse nutriments et signaux chimiques dans toute la colonie ?",
    ["La trophallaxie (échange stomodéal buccal ou proctodéal anal de liquide nourricier)", "L'allotoilettage (léchage mutuel des téguments assurant l'hygiène)", "La contractilité musculaire de stigmergie (construction indirecte guidée)", "La course en tandem (guidage physique d'une ouvrière naïve vers une source)"]],

  // 81-90: Ecological Roles & Plant-Insect Interactions
  ["What reciprocal evolutionary dynamic between flowering angiosperms and insect pollinators drove the explosive diversification of both groups since the Cretaceous?",
    ["Insect-plant coevolution (mutualistic adaptations in floral morphology and insect pollinating organs)", "Competitive exclusion (progressive elimination of herbivorous lineages)", "Antagonistic arms races leading exclusively to plant extinctions", "Convergent evolution toward non-reproductive wind pollination"],
    "Quelle dynamique évolutive réciproque entre plantes à fleurs et insectes pollinisateurs a provoqué leur radiation conjointe au Crétacé ?",
    ["La coévolution plantes-insectes (adaptations mutuelles des pièces florales et pollinisatrices)", "L'exclusion compétitive systématique des insectes herbivores broyeurs", "La course aux armements antagoniste provoquant l'extinction des plantes", "La convergence évolutive vers une pollinisation anémophile par le vent"]],

  ["What legendary coevolutionary prediction did Charles Darwin make regarding the Malagasy star orchid Angraecum sesquipedale, which has a 30-cm nectar spur?",
    ["That a giant hawk moth with a 30-centimeter proboscis must exist to pollinate it (later discovered as Xanthopan morganii)", "That hummingbirds must visit Madagascar to siphon the deep floral nectar", "That the long floral spur was a non-functional evolutionary vestige", "That the flower must be self-pollinating and requires no insect pollinator"],
    "Quelle prédiction célèbre Charles Darwin a-t-il formulée au sujet de l'orchidée comète malgache dotée d'un éperon nectarifère de 30 cm ?",
    ["L'existence d'un papillon sphinx géant pourvu d'une trompe de 30 cm pour la polliniser (Xanthopan praedicta)", "La présence indispensable de colibris nectarivores sur l'île de Madagascar", "Le caractère résiduel non fonctionnel de l'éperon issu d'une mutation neutre", "L'autofécondation exclusive de l'orchidée sans aucune aide animale"]],

  ["What defensive chemical strategy, known as Batesian mimicry, allows a harmless edible insect to deter predators?",
    ["Evolving deceptive resemblance to a distasteful, toxic, or venomous aposematic model species", "Developing identical warning coloration shared by multiple mutually unpalatable species", "Camouflaging perfectly against background vegetation or tree bark", "Releasing volatile blinding sprays when handled by vertebrate predators"],
    "Quelle stratégie mimétique permet à un insecte inoffensif et comestible d'échapper aux prédateurs en imitant une espèce toxique ?",
    ["Le mimétisme batésien (imitation visuelle trompeuse d'un modèle toxique ou dangereux)", "Le mimétisme müllérien (convergence de livrées d'avertissement entre espèces toutes toxiques)", "La crypse mimétique (dissimulation sur l'écorce ou le feuillage ambiant)", "L'automimétisme (dissimulation de la tête par de faux yeux caudaux)"]],

  ["What defensive mimicry system occurs when two or more unrelated unpalatable, toxic insect species evolve shared warning coloration to reinforce predator learning?",
    ["Müllerian mimicry (mutualistic convergence on shared aposematic warning signals)", "Batesian mimicry (parasitic imitation by an edible mimic)", "Wasmannian mimicry (mimicking nestmates to enter ant colonies)", "Peckhamian aggressive mimicry (mimicking prey to lure victims)"],
    "Quel système mimétique voit deux ou plusieurs espèces toxiques distinctes adopter la même livrée d'avertissement pour renforcer l'apprentissage des prédateurs ?",
    ["Le mimétisme müllérien (convergence mutuelle vers un signal d'avertissement commun)", "Le mimétisme batésien (imitation frauduleuse par une espèce comestible)", "Le mimétisme wasmannien (imitation chimique pour infiltrer les termitières)", "Le mimétisme agressif de Peckham (imitation d'une proie pour attirer les victimes)"]],

  ["What conspicuous warning coloration (such as red-and-black or yellow-and-black patterns) signals toxicity or unpalatability to visual predators?",
    ["Aposematism (aposematic coloration)", "Crypsis (camouflage blending into surroundings)", "Countershading (dark dorsal and light ventral coloration)", "Disruptive coloration (breaking up body outlines)"],
    "Quel terme désigne la livrée d'avertissement aux contrastes vifs (jaune/noir, rouge/noir) signalant la toxicité aux prédateurs ?",
    ["L'aposématisme (coloration aposématique d'avertissement)", "La crypse (coloration mimétique d'effacement dans le milieu)", "L'ombrage inversé (coloration dorsale foncée et ventrale claire)", "La coloration disruptive (rupture visuelle des contours du corps)"]],

  ["What specialized insects lay eggs on or inside living host insects, whose developing larvae inevitably kill the host from the inside out?",
    ["Parasitoids (such as ichneumonid and braconid wasps and tachinid flies)", "True parasites (which exploit their hosts without killing them)", "Hyperparasites (feeding solely on dead host carcasses)", "Obligate kleptoparasites (stealing food gathered by other foraging insects)"],
    "Quels insectes pondent dans ou sur un hôte vivant dont la larve dévore méthodiquement les tissus jusqu'à la mort de l'hôte ?",
    ["Les parasitoïdes (comme les guêpes ichneumonides, braconides et mouches tachinaires)", "Les parasites vrais (qui exploitent l'hôte de façon prolongée sans le tuer)", "Les nécrophages (qui consomment exclusivement des cadavres d'insectes morts)", "Les cleptoparasites stricts (qui dérobent la nourriture amassée par autrui)"]],

  ["What symbiotic virus family, carried inside the ovaries of parasitic wasps, suppresses host caterpillar immune defenses during oviposition?",
    ["Polydnaviruses (PDVs, double-stranded DNA viruses integrated into the wasp genome)", "Baculoviruses (polyhedrosis viruses used in biological pest control)", "Iridoviruses (causing shimmering blue structural color in infected larvae)", "Rhabdoviruses (single-stranded RNA plant and animal viruses)"],
    "Quelle famille de virus symbiotiques intégrés au génome des guêpes parasitoïdes désarme le système immunitaire de la chenille parasitée ?",
    ["Les polydnavirus (PDV, virus à ADN double brin intégrés aux chromosomes de la guêpe)", "Les baculovirus (virus provoquant des polyédroses mortelles chez les ravageurs)", "Les iridovirus (engendrant une coloration bleutée iridescente chez les larves)", "Les rhabdovirus (virus enveloppés à ARN simple brin infectant les plantes)"]],

  ["What abnormal plant tissue outgrowths are induced by specialized insects (such as cynipid wasps and cecidomyiid gall midges) to house and nourish larvae?",
    ["Plant galls (cecidia)", "Witches' brooms (caused by phytoplasma bacteria)", "Epiphytic nodules (storing symbiotic nitrogen-fixing rhizobia)", "Myrmecophytic domatia (naturally hollow stems housing ant colonies)"],
    "Quelles excroissances tumorales végétales abritant et nourrissant les larves sont induites par des guêpes cynipidés ou cécidomyies ?",
    ["Les galles végétales (ou cécidies)", "Les balais de sorcière (proliférations désordonnées causées par des phytoplasmes)", "Les nodosités racinaires (abritant les bactéries rhizobiums fixatrices d'azote)", "Les domaties myrmécophiles (cavités naturelles préformées abritant les fourmis)"]],

  ["What chemical class of plant secondary metabolites, accumulated by monarch butterfly caterpillars from milkweed plants, confers chemical defense against birds?",
    ["Cardenolides (cardiac glycosides that inhibit the Na+/K+-ATPase pump)", "Cyanogenic glycosides (releasing toxic hydrogen cyanide upon crushing)", "Pyrethrins (neurotoxic monoterpene esters targeting voltage-gated sodium channels)", "Tannins (polyphenolic astringent compounds precipitating digestive proteins)"],
    "Quelle classe de métabolites secondaires séquestrée par la chenille du monarque sur les asclépiades rend le papillon toxique pour les oiseaux ?",
    ["Les cardénolides (hétérosides cardiotoniques bloquant la pompe Na+/K+-ATPase)", "Les hétérosides cyanogènes (libérant du cyanure d'hydrogène toxique au broyage)", "Les pyréthrines (esters monoterpéniques paralysant les canaux sodium)", "Les tanins condensés (composés polyphénoliques précipitant les enzymes digestives)"]],

  ["What lipid- and protein-rich seed appendages, called elaiosomes, incentivize ants to collect and disperse seeds in the mutualism termed myrmecochory?",
    ["Elaiosomes (nutrient-dense fleshy structures eaten by ant larvae)", "Arils (fleshy pulp covers surrounding fruit seeds for birds)", "Caruncles (hard warty outgrowths on spurge seed coats)", "Pappi (feathery bristles enabling aerodynamic wind dispersal)"],
    "Quels appendices de graines riches en lipides (élaïosomes) incitent les fourmis à transporter et disséminer les graines (myrmécochorie) ?",
    ["Les élaïosomes (excroissances nutritives charnues consommées par les larves)", "Les arilles (enveloppes pulpeuses entourant les graines pour les oiseaux)", "Les caroncules (protubérances cuticulaires dures des euphorbes)", "Les pappus (aigrettes de soies légères assurant l'envol anémophile)"]],

  // 91-100: Medical, Agricultural & Forensic Entomology
  ["Which genus of mosquitoes acts as the exclusive obligate biological vector for transmitting human malaria parasites (Plasmodium species)?",
    ["Anopheles (such as Anopheles gambiae and Anopheles funestus)", "Aedes (transmitting yellow fever, dengue, and Zika viruses)", "Culex (transmitting West Nile virus and lymphatic filariasis)", "Mansonia (transmitting Brugia malayi filarial worms)"],
    "Quel genre de moustiques constitue le vecteur biologique exclusif des parasites du paludisme humain (Plasmodium) ?",
    ["Le genre Anopheles (comme Anopheles gambiae et Anopheles funestus)", "Le genre Aedes (vecteur de la fièvre jaune, de la dengue et du chikungunya)", "Le genre Culex (vecteur du virus du Nil occidental et de la filariose)", "Le genre Mansonia (vecteur de la filariose de Malaisie)"]],

  ["Which daytime-biting mosquito species transmits dengue, chikungunya, Zika virus, and yellow fever worldwide?",
    ["Aedes aegypti (and the invasive Asian tiger mosquito Aedes albopictus)", "Anopheles stephensi (urban malaria mosquito vector)", "Culex pipiens (common northern house mosquito)", "Culiseta annulata (banded marsh mosquito)"],
    "Quelle espèce de moustique urbain diurne transmet la dengue, le virus Zika, le chikungunya et la fièvre jaune ?",
    ["Aedes aegypti (ainsi que le moustique tigre asiatique Aedes albopictus)", "Anopheles stephensi (moustique urbain transmettant le paludisme)", "Culex pipiens (le moustique commun domestique du nord)", "Culiseta annulata (le grand moustique annelé des zones humides)"]],

  ["Which blood-sucking flies of the genus Glossina transmit African trypanosomiasis (sleeping sickness) in sub-Saharan Africa?",
    ["Tsetse flies (Glossina species)", "Black flies (Simulium species transmitting onchocerciasis)", "Sand flies (Phlebotomus species transmitting leishmaniasis)", "Horse flies (Tabanus species transmitting tularemia)"],
    "Quelles mouches hématophages d'Afrique subsaharienne transmettent la trypanosomiase humaine africaine (maladie du sommeil) ?",
    ["Les mouches tsé-tsé (genre Glossina)", "Les simulies (moucherons noirs du genre Simulium transmettant l'onchocercose)", "Les phlébotomes (petits moucherons velus transmettant les leishmanioses)", "Les taons (grands diptères hématophages du genre Tabanus)"]],

  ["Which true bugs, commonly known as kissing bugs (subfamily Triatominae), transmit Chagas disease caused by Trypanosoma cruzi?",
    ["Triatomine assassin bugs (such as Triatoma infestans and Rhodnius prolixus)", "Bed bugs (Cimex lectularius, which do not transmit Chagas)", "Assassin bugs of the genus Reduvius (feeding purely on insects)", "Ambush bugs of the subfamily Phymatinae (predators on flowers)"],
    "Quelles punaises hématophages appelées réduves ou triatomes transmettent la maladie de Chagas causée par Trypanosoma cruzi ?",
    ["Les punaises triatomes (comme Triatoma infestans et Rhodnius prolixus)", "Les punaises de lit (Cimex lectularius, non vectrices de Chagas)", "Les réduves prédatrices du genre Reduvius (chassant d'autres insectes)", "Les punaises embusquées des fleurs de la sous-famille des Phymatinae)"]],

  ["What agricultural pest insect, known as the desert locust (Schistocerca gregaria), transforms from a solitary grasshopper into devastating swarms?",
    ["The desert locust (Schistocerca gregaria, undergoing phase polyphenism driven by serotonin)", "The migratory locust (Locusta migratoria, restricted to temperate grasslands)", "The Rocky Mountain locust (Melanoplus spretus, extinct since 1902)", "The red locust (Nomadacris septemfasciata, confined to African floodplains)"],
    "Quel ravageur agricole mondial passe d'une phase solitaire paisible à une phase grégaire ravageuse sous l'effet de la sérotonine ?",
    ["Le criquet pèlerin (Schistocerca gregaria, subissant un polyphénisme de phase sous sérotonine)", "Le criquet migrateur (Locusta migratoria, vivant dans les prairies tempérées)", "Le criquet des Montagnes Rocheuses (Melanoplus spretus, disparu depuis 1902)", "Le criquet nomade (Nomadacris septemfasciata, des plaines inondables africaines)"]],

  ["What primary insect family arrives first on a deceased corpse, providing critical evidence for estimating the minimum post-mortem interval (PMI)?",
    ["Blow flies (Calliphoridae, arriving within minutes to lay eggs in natural orifices)", "Flesh flies (Sarcophagidae, depositing live larvae)", "Hide beetles (Dermestidae, consuming dry skin and hair in late stages)", "Rove beetles (Staphylinidae, preying on other insect larvae on the corpse)"],
    "Quelle famille de diptères nécrophages colonise en premier les cadavres pour estimer le délai post-mortem (PMI) en entomologie médico-légale ?",
    ["Les mouches bleues et vertes de la viande (Calliphoridae, arrivant en quelques minutes)", "Les mouches grises de la viande (Sarcophagidae, déposant des larves vivantes)", "Les dermestes des cadavres (Dermestidae, dévorant la peau et les tissus desséchés)", "Les staphylins prédateurs (Staphylinidae, chassant les asticots sur le corps)"]],

  ["What genetic pest management strategy releases millions of factory-reared, radiation-sterilized male insects to crash wild pest populations?",
    ["The Sterile Insect Technique (SIT, pioneered by Edward F. Knipling against the screwworm fly)", "CRISPR gene drive homing endonuclease deployment", "Bacillus thuringiensis endotoxin crop transformation", "Pheromone disruption mating trap deployment"],
    "Quelle méthode de lutte biologique éradique les ravageurs par le lâcher massif de millions de mâles stérilisés aux rayons gamma ?",
    ["La technique de l'insecte stérile (TIS, mise au point par Edward F. Knipling)", "Le forçage génétique par endonucléases de guidage CRISPR", "La transgenèse de plantes exprimant les endotoxines de Bacillus thuringiensis", "Le piégeage de confusion sexuelle par phéromones de synthèse"]],

  ["What soil bacterium produces crystalline Cry and Cyt endotoxin proteins widely utilized in organic sprays and genetically engineered Bt crops?",
    ["Bacillus thuringiensis (Bt)", "Bacillus subtilis", "Agrobacterium tumefaciens", "Pseudomonas syringae"],
    "Quelle bactérie tellurique produit des cristaux d'endotoxines protéiques Cry et Cyt toxiques pour les chenilles et utilisée en OGM ?",
    ["Bacillus thuringiensis (bactérie Bt)", "Bacillus subtilis", "Agrobacterium tumefaciens", "Pseudomonas syringae"]],

  ["What invasive North American beetle species, accidentally introduced to Europe in the 19th century, is a notorious defoliator of potato crops?",
    ["The Colorado potato beetle (Leptinotarsa decemlineata)", "The emerald ash borer (Agrilus planipennis)", "The spotted lanternfly (Lycorma delicatula)", "The Japanese beetle (Popillia japonica)"],
    "Quel coléoptère chrysomélidé rayé originaire d'Amérique du Nord est un redoutable ravageur défoliateur des cultures de pomme de terre ?",
    ["Le doryphore de la pomme de terre (Leptinotarsa decemlineata)", "L'agrile du frêne (Agrilus planipennis, bupreste xylophage invasif)", "Le fulgore tacheté (Lycorma delicatula, hémiptère ravageur d'arbres)", "Le hanneton japonais (Popillia japonica, scarabée polyphage)"]],

  ["What parasitic mite is the single greatest threat to Western honeybee (Apis mellifera) colonies worldwide by vectoring deformed wing virus?",
    ["Varroa destructor (the ectoparasitic Varroa mite)", "Acarapis woodi (the honeybee tracheal mite)", "Tropilaelaps clareae (Asian brood mite)", "Nosema ceranae (microsporidian fungal parasite)"],
    "Quel acarien ectoparasite constitue la menace la plus dévastatrice pour les colonies d'abeilles en transmettant le virus des ailes déformées ?",
    ["L'acarien Varroa destructor (parasitant les nymphes et abeilles adultes)", "L'acarien Acarapis woodi (acarien microscopique des trachées de l'abeille)", "L'acarien Tropilaelaps clareae (acarien asiatique du couvain)", "La microsporidie Nosema ceranae (champignon intracellulaire de l'intestin)"]],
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
  name: 'Entomology & Insect Diversity',
  nameFr: 'Entomologie et Diversité des Insectes',
  slug: SLUG,
  category: 'science',
  tags: ['entomology', 'insects'],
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

const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'molecular-biology-and-rna-translation';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // =========================================================================
  // TOPIC 1: Central Dogma & Information Flow (Questions 1-7)
  // =========================================================================
  [
    "What core principle of molecular biology did Francis Crick propose in 1958 regarding sequence information transfer?",
    [
      "Sequence information flows from nucleic acids to protein, but cannot flow from protein to nucleic acid",
      "Genetic instructions flow freely and reversibly between cellular nucleic acids and polypeptides",
      "Every protein sequence is directly reverse-transcribed into messenger RNA during severe cellular stress",
      "Cellular enzymes translate amino acid sequences into double-stranded genomic DNA sequences during repair"
    ],
    "Quel principe fondamental Francis Crick a-t-il proposé en 1958 concernant le transfert de l'information de séquence ?",
    [
      "L'information de séquence circule des acides nucléiques vers les protéines sans retour possible depuis les protéines",
      "Les instructions génétiques circulent librement et de manière réversible entre acides nucléiques et polypeptides",
      "Chaque séquence protéique est directement rétro-transcrite en ARN messager en cas de stress cellulaire",
      "Les enzymes cellulaires traduisent les séquences d'acides aminés en séquences d'ADN génomique au cours de la réparation"
    ]
  ],
  [
    "Which enzyme discovery by Howard Temin and David Baltimore in 1970 established an exception to the original DNA-to-RNA flow?",
    [
      "Reverse transcriptase",
      "DNA polymerase I of bacteria",
      "Ribonuclease H of retroviruses",
      "Polynucleotide kinase of phages"
    ],
    "Quelle découverte enzymatique réalisée par Howard Temin et David Baltimore en 1970 a établi une exception au flux initial ADN vers ARN ?",
    [
      "La transcriptase inverse",
      "L'ADN polymérase I bactérienne",
      "La ribonucléase H rétrovirale",
      "La polynucléotide kinase phagique"
    ]
  ],
  [
    "Which enzymatic activity allows positive-sense single-stranded RNA viruses to replicate their genome without a DNA intermediate?",
    [
      "RNA-dependent RNA polymerase",
      "DNA-dependent RNA polymerase",
      "Terminal deoxynucleotidyl transferase",
      "Polyadenylate nucleotidyltransferase"
    ],
    "Quelle activité enzymatique permet aux virus à ARN simple brin de répliquer leur génome sans intermédiaire d'ADN ?",
    [
      "L'ARN polymérase ARN-dépendante",
      "L'ADN polymérase dépendante de l'ADN",
      "La transférase désoxynucléotidique terminale",
      "La polyadénylate nucléotidyltransférase"
    ]
  ],
  [
    "Why do infectious prions not violate the sequence-based Central Dogma of Molecular Biology?",
    [
      "They induce conformational change in existing host proteins without transferring genetic sequence information",
      "They reverse-translate their amino acid sequence into short regulatory microRNA duplexes",
      "They replicate their infectious polypeptide chains using host mitochondrial ribosomes",
      "They directly alter the base sequences of genomic DNA via covalent nucleotide transamination"
    ],
    "Pourquoi les prions infectieux ne violent-ils pas le dogme central de la biologie moléculaire basé sur la séquence ?",
    [
      "Ils induisent un changement conformationnel chez des protéines existantes sans transférer de séquence génétique",
      "Ils rétro-traduisent leur séquence d'acides aminés en courts duplex d'ARN régulateurs",
      "Ils répliquent leurs chaînes polypeptidiques infectieuses en utilisant les ribosomes mitochondriaux",
      "Ils modifient directement la séquence de bases de l'ADN génomique par transamination covalente"
    ]
  ],
  [
    "Which sequence information transfer was explicitly declared impossible in Francis Crick's 1970 restatement of the Central Dogma?",
    [
      "Protein to nucleic acid",
      "RNA to DNA intermediate",
      "RNA to another RNA strand",
      "DNA to nascent protein"
    ],
    "Quel transfert d'information de séquence Francis Crick a-t-il explicitement déclaré impossible dans sa révision de 1970 ?",
    [
      "D'une protéine vers un acide nucléique",
      "D'un ARN vers un intermédiaire d'ADN génomique",
      "D'un ARN vers un autre brin d'ARN",
      "D'un ADN vers une protéine naissante"
    ]
  ],
  [
    "Under non-physiological in vitro conditions with neomycin or elevated magnesium, ribosomes can occasionally translate which unexpected template?",
    [
      "Single-stranded DNA",
      "Double-stranded genomic DNA",
      "Pure glycogen polymers",
      "Cellular lipid bilayers"
    ],
    "Dans des conditions in vitro non physiologiques avec néomycine ou magnésium élevé, que peuvent exceptionnellement traduire les ribosomes ?",
    [
      "De l'ADN simple brin",
      "De l'ADN génomique double brin",
      "De longs polymères de glycogène",
      "Des bicouches lipidiques cellulaires"
    ]
  ],
  [
    "How does post-transcriptional RNA editing by cytidine or adenosine deaminases affect genetic information flow?",
    [
      "It alters individual nucleotides in the mRNA transcript, producing a protein sequence not directly encoded by genomic DNA",
      "It converts messenger RNA into double-stranded circular DNA plasmids within the nucleolus",
      "It completely stops ribosomal translation by destroying all transfer RNA molecules",
      "It deletes all promoter regions from genomic DNA following the completion of transcription"
    ],
    "Comment l'édition post-transcriptionnelle de l'ARN par des désaminases affecte-t-elle le flux d'information génétique ?",
    [
      "Elle modifie des nucléotides dans l'ARNm, produisant une protéine dont la séquence diffère du patron génomique",
      "Elle convertit l'ARN messager en plasmides d'ADN circulaires double brin au sein du nucléole",
      "Elle interrompt la traduction ribosomique en détruisant l'ensemble des molécules d'ARN de transfert",
      "Elle supprime tous les promoteurs de l'ADN génomique dès que la transcription cellulaire s'achève"
    ]
  ],

  // =========================================================================
  // TOPIC 2: Diversity & Structure of RNA (Questions 8-17)
  // =========================================================================
  [
    "Which iconic two-dimensional configuration does transfer RNA adopt due to internal complementary base pairing?",
    [
      "A cloverleaf structure",
      "A continuous triple helix",
      "An open beta-barrel sheet",
      "A perfect spherical hairpin"
    ],
    "Quelle configuration bidimensionnelle emblématique l'ARN de transfert adopte-t-il grâce à ses appariements internes ?",
    [
      "Une structure en feuille de trèfle",
      "Une triple hélice continue",
      "Un feuillet ouvert en tonneau bêta",
      "Une épingle à cheveux sphérique parfaite"
    ]
  ],
  [
    "What three-dimensional shape does tRNA fold into as determined by X-ray crystallography?",
    [
      "An L-shaped tertiary structure",
      "A hollow spherical capsule",
      "A straight linear rod shape",
      "A planar hexagonal folded beta-sheet"
    ],
    "Quelle forme tridimensionnelle l'ARN de transfert adopte-t-il, telle que révélée par la cristallographie aux rayons X ?",
    [
      "Une conformation tertiaire en forme de L",
      "Une capsule sphérique creuse",
      "Un bâtonnet linéaire parfaitement rectiligne",
      "Un feuillet hexagonal plan plissé"
    ]
  ],
  [
    "Which conserved trinucleotide sequence is present at the 3' terminus of all mature functional tRNAs for amino acid attachment?",
    [
      "The CCA sequence",
      "The UAA sequence",
      "The AUG sequence",
      "The GAU sequence"
    ],
    "Quelle séquence trinucléotidique conservée se trouve à l'extrémité 3' de tout ARNt fonctionnel pour l'attachement de l'acide aminé ?",
    [
      "La séquence CCA",
      "La séquence UAA",
      "La séquence AUG",
      "La séquence GAU"
    ]
  ],
  [
    "Which modified nucleoside, containing a saturated pyrimidine ring, characterizes the D-loop of transfer RNA?",
    [
      "Dihydrouridine",
      "Pseudouridine",
      "Inosine nucleotide",
      "The modified 7-methylguanosine"
    ],
    "Quel nucléoside modifié, caractérisé par un cycle pyrimidine saturé, donne son nom à la boucle D de l'ARN de transfert ?",
    [
      "La dihydrouridine",
      "La pseudouridine",
      "Le nucléoside inosine",
      "La 7-méthylguanosine"
    ]
  ],
  [
    "Which unusual modified base, formed by C-C glycosidic isomerization of uridine, characterizes the T-loop of tRNA?",
    [
      "Pseudouridine",
      "Queuosine base",
      "Ribothymidine",
      "Wybutosine base"
    ],
    "Quelle base modifiée inhabituelle, issue de l'isomérisation C-glycosidique de l'uridine, caractérise la boucle T de l'ARNt ?",
    [
      "La pseudouridine",
      "La base queuosine",
      "La ribothymidine",
      "La base wybutosine"
    ]
  ],
  [
    "What is the primary role of box C/D small nucleolar RNAs (snoRNAs) in eukaryotic cells?",
    [
      "Directing site-specific 2'-O-methylation of ribosomal RNA",
      "Guiding site-specific pseudouridylation of spliceosomal snRNAs",
      "Cleaving polyadenylated messenger RNAs during cellular apoptosis",
      "Adding 7-methylguanosine caps to nascent transcripts"
    ],
    "Quel est le rôle principal des petits ARN nucléolaires (snoARN) de type boîte C/D dans les cellules eucaryotes ?",
    [
      "Guider la 2'-O-méthylation site-spécifique de l'ARN ribosomique",
      "Guider la pseudouridylation site-spécifique des snARN du spliceosome",
      "Cliver les ARN messagers polyadénylés lors de l'apoptose cellulaire",
      "Ajouter la coiffe 7-méthylguanosine aux transcrits naissants"
    ]
  ],
  [
    "Which post-transcriptional modification of pre-rRNA is guided by eukaryotic box H/ACA snoRNAs?",
    [
      "Pseudouridylation",
      "Ribose 2'-O-methylation",
      "Guanine N7-methylation",
      "Adenosine deamination to inosine"
    ],
    "Quelle modification post-transcriptionnelle des pré-ARNr est guidée par les snoARN à boîte H/ACA chez les eucaryotes ?",
    [
      "La pseudouridylation",
      "La 2'-O-méthylation du ribose",
      "La N7-méthylation de la guanine",
      "La désamination de l'adénosine en inosine"
    ]
  ],
  [
    "Which class of small non-coding RNAs forms the core ribonucleoprotein particles (snRNPs U1, U2, U4, U5, U6) of the major spliceosome?",
    [
      "Small nuclear RNAs",
      "Small interfering RNAs",
      "MicroRNAs of the cytoplasm",
      "PIWI-interacting RNAs of germline"
    ],
    "Quelle classe de petits ARN non codants forme les particules ribonucléoprotéiques (snRNP U1, U2, U4, U5, U6) du spliceosome majeur ?",
    [
      "Les petits ARN nucléaires",
      "Les petits ARN interférents",
      "Les microARN cytoplasmiques",
      "Les ARN interagissant avec PIWI de la lignée germinale"
    ]
  ],
  [
    "What biochemical reaction is catalyzed by the ribonucleoprotein enzyme ribonuclease P (RNase P)?",
    [
      "Endonucleolytic cleavage of the 5' precursor leader sequence of pre-tRNAs",
      "Addition of adenine residues to the 3' terminus of mature messenger RNAs",
      "Removal of intervening intron sequences from ribosomal RNA precursors",
      "Hydrolytic enzymatic destruction of viral double-stranded ribonucleic acids"
    ],
    "Quelle réaction biochimique est catalysée par l'enzyme ribonucléoprotéique ribonucléase P (RNase P) ?",
    [
      "Le clivage endonucléolytique de la séquence guide située en 5' des pré-ARNt",
      "L'addition de résidus d'adénine à l'extrémité 3' des ARN messagers matures",
      "L'élimination des introns intercalaires au sein des précurseurs d'ARNr",
      "La destruction hydrolytique enzymatique des acides ribonucléiques viraux"
    ]
  ],
  [
    "Which external nucleotide cofactor is required by group I catalytic introns to initiate self-splicing via transesterification?",
    [
      "A free guanosine nucleoside or nucleotide",
      "An adenosine triphosphate molecule",
      "A cyclic cytidine monophosphate",
      "A nicotinamide adenine dinucleotide phosphate cofactor"
    ],
    "Quel cofacteur nucléotidique externe est requis par les introns auto-épissables de groupe I pour amorcer la transestérification ?",
    [
      "Une guanosine libre sous forme de nucléoside ou nucléotide",
      "Une molécule d'adénosine triphosphate",
      "Une cytidine monophosphate cyclique",
      "Un dinucléotide nicotinamide-adénine sous forme réduite ou oxydée"
    ]
  ],

  // =========================================================================
  // TOPIC 3: Transcription Mechanisms (Prokaryotic & Eukaryotic) (Questions 18-32)
  // =========================================================================
  [
    "What component must bind to the bacterial core RNA polymerase (alpha2, beta, beta', omega) to enable specific promoter recognition?",
    [
      "A sigma factor",
      "A rho factor helicase",
      "An elongation factor complex",
      "A clamp loader protein"
    ],
    "Quel composant doit s'associer au cœur de l'ARN polymérase bactérienne (alpha2, bêta, bêta', oméga) pour reconnaître spécifiquement un promoteur ?",
    [
      "Un facteur sigma",
      "Une hélicase facteur rho",
      "Un complexe de facteurs d'élongation",
      "Une protéine de chargeur d'anneau"
    ]
  ],
  [
    "Which two conserved hexanucleotide regions in bacterial promoters are recognized by the primary housekeeping factor sigma 70?",
    [
      "The -10 and -35 consensus boxes",
      "The -25 and -80 enhancer elements",
      "The +1 and +10 downstream boxes",
      "The -50 and -100 upstream islands"
    ],
    "Quelles sont les deux régions hexanucléotidiques conservées des promoteurs bactériens reconnues par le facteur sigma 70 ?",
    [
      "Les boîtes consensus situées à -10 et -35",
      "Les éléments amplificateurs situés à -25 et -80",
      "Les boîtes aval situées précisément à +1 et +10",
      "Les îlots régulateurs en amont situés à -50 et -100"
    ]
  ],
  [
    "What is the consensus nucleotide sequence of the bacterial -10 promoter element known as the Pribnow box?",
    [
      "TATAAT",
      "TTGACA",
      "CAATCC",
      "GGGCGG"
    ],
    "Quelle est la séquence nucléotidique consensus de l'élément de promoteur bactérien situé à -10, appelé boîte de Pribnow ?",
    [
      "TATAAT",
      "TTGACA",
      "CAATCC",
      "GGGCGG"
    ]
  ],
  [
    "Which alternative bacterial sigma factor is induced during heat shock to redirect RNA polymerase to molecular chaperone genes?",
    [
      "Sigma 32 (RpoH)",
      "Sigma 54 (RpoN)",
      "Sigma 28 (FliA)",
      "Sigma 38 (RpoS)"
    ],
    "Quel facteur sigma alternatif est induit lors d'un choc thermique pour rediriger l'ARN polymérase vers les gènes des chaperons ?",
    [
      "Le facteur sigma 32 (RpoH)",
      "Le facteur sigma 54 (RpoN)",
      "Le facteur sigma 28 (FliA)",
      "Le facteur sigma 38 (RpoS)"
    ]
  ],
  [
    "What physical transformation marks the transition from the closed pre-initiation complex to the open promoter complex?",
    [
      "Melting of approximately 11 to 15 base pairs of DNA around the transcription start site to form a transcription bubble",
      "Dissociation of the RNA polymerase holoenzyme complex from the eukaryotic chromatin fiber across chromosomes",
      "Covalent cleavage of the phosphate backbone at the first codon of the gene",
      "Attachment of the small ribosomal subunit to the double-stranded DNA template"
    ],
    "Quelle transformation physique caractérise le passage du complexe fermé de pré-initiation au complexe ouvert du promoteur ?",
    [
      "L'ouverture d'environ 11 à 15 paires de bases d'ADN autour du site d'initiation pour créer la bulle de transcription",
      "La dissociation complète du complexe de l'ARN polymérase loin de la fibre de chromatine eucaryote condensée",
      "Le clivage covalent du squelette phosphodiester au premier codon du gène",
      "L'attachement de la petite sous-unité ribosomique sur la double hélice d'ADN matrice"
    ]
  ],
  [
    "What happens during abortive initiation by RNA polymerase before promoter escape?",
    [
      "The enzyme synthesizes and releases short transcripts of 2 to 10 nucleotides repeatedly",
      "The enzyme degrades the genomic promoter sequence through hydrolytic exonuclease activity",
      "The enzyme permanently detaches from the chromosome and must be re-synthesized",
      "The enzyme irreversibly cross-links its active site to the template purine bases"
    ],
    "Que se passe-t-il durant l'initiation abortive de l'ARN polymérase avant qu'elle n'échappe au promoteur ?",
    [
      "L'enzyme synthétise et libère de façon répétée de courts transcrits de 2 à 10 nucléotides",
      "L'enzyme dégrade la séquence du promoteur génomique par une activité exonucléase",
      "L'enzyme se détache irréversiblement du chromosome et doit être re-synthétisée",
      "L'enzyme ponte chimiquement son site actif aux bases puriques du brin matrice"
    ]
  ],
  [
    "What structural feature of the nascent RNA transcript triggers intrinsic (Rho-independent) termination in bacteria?",
    [
      "A stable GC-rich hairpin followed by a run of uracil residues",
      "A repeating polyadenylation signal followed by an exon junction",
      "An unstructured single-stranded segment rich in cytosine residues",
      "A pseudoknot structure recognized by the ribosomal small subunit"
    ],
    "Quel élément structural du transcrit naissant déclenche la terminaison intrinsèque (indépendante de Rho) chez les bactéries ?",
    [
      "Une épingle à cheveux riche en GC suivie d'une série de résidus d'uracile",
      "Un signal de polyadénylation répété suivi d'une jonction exonique",
      "Un segment simple brin non structuré et très riche en résidus de cytosine",
      "Un pseudonœud tertiaire immédiatement reconnu par la petite sous-unité ribosomique"
    ]
  ],
  [
    "Which enzymatic activity does the hexameric Rho factor use to translocate along the nascent RNA and dissociate the elongation complex?",
    [
      "ATP-dependent RNA helicase activity",
      "GTP-dependent peptidyl transferase activity",
      "Endoribonucleolytic 3' exonuclease activity",
      "S-adenosylmethionine methyltransferase activity"
    ],
    "Quelle activité enzymatique le facteur hexamérique Rho utilise-t-il pour se déplacer sur l'ARN naissant et libérer le complexe d'élongation ?",
    [
      "Une activité ARN hélicase dépendante de l'ATP",
      "Une activité peptidyltransférase dépendante du GTP",
      "Une activité endoribonucléolytique 3' exonucléase",
      "Une activité méthyltransférase dépendante de la SAM"
    ]
  ],
  [
    "Which primary RNA products are synthesized by eukaryotic RNA Polymerase I in the nucleolus?",
    [
      "The 28S, 18S, and 5.8S ribosomal RNAs",
      "All transfer RNAs and 5S ribosomal RNA",
      "Pre-messenger RNAs and microRNAs",
      "Small nuclear RNAs U1, U2, and U5"
    ],
    "Quels ARN majeurs sont synthétisés par l'ARN polymérase I eucaryote au sein du nucléole ?",
    [
      "Les précurseurs des ARNr 28S, 18S et 5,8S",
      "L'ensemble des ARNt et l'ARNr 5S",
      "Les ARN pré-messagers et les microARN",
      "Les petits ARN nucléaires U1, U2 et U5 du spliceosome"
    ]
  ],
  [
    "Which class of RNA transcripts is synthesized by eukaryotic RNA Polymerase II?",
    [
      "Messenger RNAs and most microRNAs",
      "Transfer RNAs and 5S ribosomal RNA",
      "The large 45S ribosomal RNA precursor",
      "Mitochondrial transfer RNAs exclusively"
    ],
    "Quelle classe de transcrits d'ARN est synthétisée par l'ARN polymérase II chez les eucaryotes ?",
    [
      "Les ARN messagers et la plupart des microARN",
      "Les ARN de transfert et l'ARN ribosomique 5S",
      "Le grand précurseur 45S des ARN ribosomiques",
      "Les ARN de transfert mitochondriaux exclusivement"
    ]
  ],
  [
    "Which small structural and catalytic RNAs are transcribed by eukaryotic RNA Polymerase III?",
    [
      "Transfer RNAs, 5S ribosomal RNA, and U6 snRNA",
      "Messenger RNAs, 18S rRNA, and 28S rRNA",
      "Long non-coding RNAs and histone pre-mRNAs",
      "Only small nucleolar box C/D guide RNAs"
    ],
    "Quels petits ARN structuraux et catalytiques sont transcrits par l'ARN polymérase III eucaryote ?",
    [
      "Les ARN de transfert, l'ARNr 5S et le snARN U6",
      "Les ARN messagers, l'ARNr 18S et l'ARNr 28S",
      "Les longs ARN non codants et les pré-ARNm d'histones",
      "Les seuls ARN guides snoARN à boîte C/D"
    ]
  ],
  [
    "Which eukaryotic RNA polymerase is exquisitely sensitive to low concentrations of the death cap toxin alpha-amanitin?",
    [
      "RNA Polymerase II",
      "RNA Polymerase I",
      "RNA Polymerase III",
      "Mitochondrial RNA polymerase"
    ],
    "Quelle ARN polymérase eucaryote est extrêmement sensible à de très faibles concentrations d'alpha-amanitine de l'amanite phalloïde ?",
    [
      "L'ARN polymérase II",
      "L'ARN polymérase I",
      "L'ARN polymérase III",
      "L'ARN polymérase mitochondriale"
    ]
  ],
  [
    "What is the conserved heptapeptide consensus repeat found in the carboxyl-terminal domain (CTD) of eukaryotic RNA Polymerase II?",
    [
      "Tyr-Ser-Pro-Thr-Ser-Pro-Ser",
      "Gly-Ala-Val-Leu-Ile-Pro-Phe",
      "Asp-Glu-Lys-Arg-His-Asn-Gln",
      "Met-Cys-Trp-Phe-Tyr-Val-Leu"
    ],
    "Quel est le motif heptapeptidique consensus répété dans le domaine C-terminal (CTD) de l'ARN polymérase II eucaryote ?",
    [
      "Tyr-Ser-Pro-Thr-Ser-Pro-Ser",
      "Gly-Ala-Val-Leu-Ile-Pro-Phe",
      "Asp-Glu-Lys-Arg-His-Asn-Gln",
      "Met-Cys-Trp-Phe-Tyr-Val-Leu"
    ]
  ],
  [
    "What molecular event is triggered by the phosphorylation of Serine 5 within the RNA Pol II CTD repeats by TFIIH during initiation?",
    [
      "Recruitment of the capping enzyme complex to the nascent 5' end",
      "Cleavage of the transcript at the 3' polyadenylation site",
      "Complete dissociation of the polymerase from the DNA template",
      "Recruitment of the large ribosomal subunit to the transcription site"
    ],
    "Quel événement moléculaire est déclenché par la phosphorylation de la sérine 5 du CTD de l'ARN Pol II par TFIIH à l'initiation ?",
    [
      "Le recrutement du complexe d'enzymes de coiffe à l'extrémité 5' naissante",
      "Le clivage du transcrit au site de polyadénylation situé en 3'",
      "La dissociation complète de la polymérase de sa matrice d'ADN",
      "Le recrutement de la grande sous-unité ribosomique sur le site de transcription"
    ]
  ],
  [
    "During transcriptional elongation by RNA Pol II, which CTD residue becomes heavily phosphorylated to recruit splicing and 3'-end processing factors?",
    [
      "Serine 2",
      "Threonine 4",
      "Tyrosine 1",
      "Proline 3"
    ],
    "Durant l'élongation transcriptionnelle par l'ARN Pol II, quel résidu du CTD est phosphorylé pour recruter les facteurs d'épissage et de maturation 3' ?",
    [
      "La sérine 2",
      "La thréonine 4",
      "La tyrosine 1",
      "La proline 3"
    ]
  ],

  // =========================================================================
  // TOPIC 4: Pre-mRNA Processing (Questions 33-42)
  // =========================================================================
  [
    "What unusual chemical linkage connects the 7-methylguanosine cap to the first nucleotide of eukaryotic pre-mRNA?",
    [
      "A 5'-to-5' triphosphate bridge",
      "A 3'-to-5' phosphodiester bond",
      "A 2'-to-5' phosphorothioate link",
      "A direct peptide-ester linkage"
    ],
    "Quelle liaison chimique inhabituelle relie la coiffe 7-méthylguanosine au premier nucléotide du pré-ARNm eucaryote ?",
    [
      "Un pont triphosphate reliant les positions 5' et 5'",
      "Une liaison phosphodiester classique entre les positions 3' et 5'",
      "Un pont phosphorothioate entre les carbones 2' et 5'",
      "Une liaison ester peptidique directe sans atome de phosphore"
    ]
  ],
  [
    "Which universal cellular methyl donor provides the methyl group for the enzymatic creation of the m7G cap by guanine-N7 methyltransferase?",
    [
      "S-adenosylmethionine (SAM)",
      "Tetrahydrofolate (THF)",
      "Methylcobalamin (vitamin B12)",
      "Betaine (trimethylglycine)"
    ],
    "Quel donneur universel de méthyle fournit le groupe méthyle pour la formation enzymatique de la coiffe m7G par la guanine-N7 méthyltransférase ?",
    [
      "La S-adénosylméthionine (SAM)",
      "Le tétrahydrofolate (THF)",
      "La méthylcobalamine (vitamine B12)",
      "La bétaïne (triméthylglycine)"
    ]
  ],
  [
    "Which protein complex binds the 5' cap in the nucleus to facilitate pre-mRNA processing and nuclear export?",
    [
      "The Cap-Binding Complex (CBC)",
      "The eukaryotic Initiation Factor 4E (eIF4E)",
      "The Signal Recognition Particle (SRP)",
      "The Poly(A)-Binding Protein (PABP)"
    ],
    "Quel complexe protéique se lie à la coiffe 5' dans le noyau pour faciliter la maturation du pré-ARNm et son export nucléaire ?",
    [
      "Le complexe de liaison à la coiffe (CBC)",
      "Le facteur d'initiation eucaryote 4E (eIF4E)",
      "La particule de reconnaissance du signal (SRP)",
      "La protéine de liaison à la queue poly(A) (PABP)"
    ]
  ],
  [
    "Which eukaryotic translation initiation factor directly recognizes and binds the 5' m7G cap in the cytoplasm?",
    [
      "The cap-binding factor eIF4E",
      "The initiator delivery factor eIF2",
      "The multimeric scaffold factor eIF3",
      "The ribosome-joining GTPase eIF5B"
    ],
    "Quel facteur d'initiation de la traduction eucaryote reconnaît et lie directement la coiffe 5' m7G dans le cytoplasme ?",
    [
      "Le facteur de coiffe eIF4E",
      "Le facteur d'initiation eIF2",
      "Le grand complexe échafaudage eIF3",
      "La GTPase d'assemblage eIF5B"
    ]
  ],
  [
    "What conserved hexanucleotide sequence in eukaryotic pre-mRNA is recognized by CPSF to position 3' cleavage and polyadenylation?",
    [
      "AAUAAA",
      "UUUAUU",
      "GGAGGA",
      "AUGUAA"
    ],
    "Quelle séquence hexanucléotidique conservée du pré-ARNm eucaryote est reconnue par le facteur CPSF pour positionner le clivage et la polyadénylation ?",
    [
      "AAUAAA",
      "UUUAUU",
      "GGAGGA",
      "AUGUAA"
    ]
  ],
  [
    "What type of sequence element located downstream of the cleavage site is recognized by the cleavage stimulation factor (CstF)?",
    [
      "A GU-rich or U-rich sequence element",
      "An adenine-only tract of 200 residues",
      "A strict GC-rich palindromic hairpin",
      "A Kozak consensus sequence element"
    ],
    "Quel type d'élément de séquence situé en aval du site de clivage est reconnu par le facteur de stimulation du clivage (CstF) ?",
    [
      "Un élément riche en résidus GU ou riche en uraciles",
      "Une séquence homogène d'environ 200 adénines consécutives",
      "Une épingle à cheveux palindromique riche en GC",
      "Un élément de séquence consensus de Kozak"
    ]
  ],
  [
    "How does nuclear poly(A) polymerase (PAP) synthesize the polyadenylate tail on pre-mRNA?",
    [
      "It sequentially adds adenine residues to the 3' end in a template-independent manner using ATP",
      "It copies a long stretch of polythymidine residues present on the antisense genomic DNA template strand",
      "It splices pre-existing polyadenylate polymers directly onto the cleaved transcript",
      "It uses cyclic AMP precursors to generate branched adenine rings along the intron"
    ],
    "Comment la poly(A) polymérase (PAP) nucléaire synthétise-t-elle la queue polyadénylée sur le pré-ARNm ?",
    [
      "Elle ajoute successivement des résidus d'adénine en 3' sans matrice en consommant de l'ATP",
      "Elle recopie une longue séquence de polythymidines présente sur le brin d'ADN matrice génomique",
      "Elle fusionne des polymères de polyadénylate préexistants sur le transcrit clivé",
      "Elle utilise de l'AMP cyclique pour former des ramifications d'adénines sur l'intron"
    ]
  ],
  [
    "What structural role does cytoplasmic Poly(A)-Binding Protein (PABP) play in mRNA translation?",
    [
      "It interacts with eIF4G to circularize the mRNA into a closed loop that stimulates translation initiation",
      "It cleaves the poly(A) tail to immediately trigger rapid messenger RNA degradation",
      "It blocks the entry of incoming aminoacyl-tRNAs into the ribosomal aminoacyl site during translation",
      "It binds directly to the Shine-Dalgarno sequence to prevent 70S ribosome formation"
    ],
    "Quel rôle structural la protéine cytoplasmique de liaison au poly(A) (PABP) joue-t-elle dans la traduction de l'ARNm ?",
    [
      "Elle interagit avec eIF4G pour circulariser l'ARNm en boucle fermée et stimuler l'initiation",
      "Elle clive la queue poly(A) pour déclencher la dégradation rapide de l'ARN messager par des exonucléases",
      "Elle bloque l'entrée des ARNt aminoacylés dans le site ribosomal correspondant",
      "Elle se lie directement à la séquence de Shine-Dalgarno pour empêcher l'assemblage 70S"
    ]
  ],
  [
    "Which processive 5'-to-3' exoribonuclease degrades decapped eukaryotic mRNAs in the cytoplasm?",
    [
      "XRN1",
      "Dis3",
      "Drosha",
      "RNase H"
    ],
    "Quelle exoribonucléase 5' vers 3' processive dégrade les ARN messagers eucaryotes après décoiffage dans le cytoplasme ?",
    [
      "XRN1",
      "Dis3",
      "Drosha",
      "La RNase H"
    ]
  ],
  [
    "How does the 3' end processing of metazoan replication-dependent canonical histone mRNAs differ from virtually all other eukaryotic mRNAs?",
    [
      "They lack a poly(A) tail and instead terminate in a conserved stem-loop structure",
      "They possess two consecutive polyadenylate tails separated by an internal non-coding intron",
      "They are capped at both their 5' and 3' termini with 7-methylguanosine",
      "They are converted into circular double-stranded RNAs within the nucleolus"
    ],
    "En quoi la maturation de l'extrémité 3' des ARNm d'histones réplication-dépendants diffère-t-elle de celle des autres ARNm eucaryotes ?",
    [
      "Ils ne possèdent pas de queue poly(A) et se terminent par une structure conservée en tige-boucle",
      "Ils possèdent deux queues poly(A) consécutives séparées par un intron interne non codant",
      "Ils sont pourvus d'une coiffe 7-méthylguanosine à leurs deux extrémités 5' et 3'",
      "Ils sont convertis en ARN circulaires double brin au sein du nucléole cellulaire"
    ]
  ],

  // =========================================================================
  // TOPIC 5: Splicing & The Spliceosome (Questions 43-54)
  // =========================================================================
  [
    "Which consensus dinucleotides define the canonical 5' and 3' ends of standard eukaryotic introns according to the Chambon rule?",
    [
      "GU at the 5' splice site and AG at the 3' splice site",
      "AU at the 5' splice site and GC at the 3' splice site",
      "CA at the 5' splice site and UG at the 3' splice site",
      "GA at the 5' splice site and CU at the 3' splice site"
    ],
    "Quels dinucléotides consensus définissent les extrémités canoniques 5' et 3' des introns eucaryotes selon la règle de Chambon ?",
    [
      "GU au site d'épissage 5' et AG au site d'épissage 3'",
      "AU au site d'épissage 5' et GC au site d'épissage 3'",
      "CA au site d'épissage 5' et UG au site d'épissage 3'",
      "GA au site d'épissage 5' et CU au site d'épissage 3'"
    ]
  ],
  [
    "Which nucleophile attacks the 5' splice site phosphodiester bond during the first transesterification step of pre-mRNA splicing?",
    [
      "The 2'-hydroxyl group of the invariant branch point adenosine",
      "The 3'-hydroxyl group of the upstream exon's terminal guanine",
      "The 5'-triphosphate of the incoming small nuclear RNA",
      "An activated hydroxyl ion from a coordinated water molecule"
    ],
    "Quel nucléophile attaque la liaison phosphodiester du site d'épissage 5' lors de la première transestérification de l'épissage ?",
    [
      "Le groupe 2'-hydroxyle de l'adénosine conservée du point de branchement",
      "Le groupe 3'-hydroxyle de la guanine terminale située sur l'exon amont donneur",
      "L'extrémité 5'-triphosphate du petit ARN nucléaire entrant",
      "Un ion hydroxyle activé issu d'une molécule d'eau coordonnée"
    ]
  ],
  [
    "What unique chemical bond characterizes the branched lariat intermediate formed during pre-mRNA splicing?",
    [
      "A 2'-to-5' phosphodiester bond",
      "A 3'-to-5' phosphoanhydride link",
      "A 1'-to-4' glycosidic linkage",
      "A disulfide crosslink between bases"
    ],
    "Quelle liaison chimique unique caractérise l'intermédiaire ramifié en lasso (lariat) formé durant l'épissage du pré-ARNm ?",
    [
      "Une liaison 2'-5' phosphodiester",
      "Une liaison 3'-5' phosphoanhydride",
      "Une liaison 1'-4' glycosidique",
      "Un pont disulfure entre les bases"
    ]
  ],
  [
    "What occurs during the second transesterification reaction of nuclear pre-mRNA splicing?",
    [
      "The 3'-hydroxyl of the 5' exon attacks the 3' splice site, ligating exons and releasing the lariat intron",
      "The branch point adenosine attacks the 5' cap, releasing the intact upstream exon",
      "The U1 snRNP hydrolyzes the lariat loop into single nucleoside monophosphates",
      "The 3' poly(A) tail is cleaved off and rapidly degraded by the nuclear exosome complex enzymes"
    ],
    "Que se passe-t-il lors de la seconde réaction de transestérification de l'épissage des pré-ARNm nucléaires ?",
    [
      "Le 3'-OH de l'exon 5' attaque le site 3', ligaturant les exons et libérant le lasso",
      "L'adénosine du point de branchement attaque la coiffe 5', libérant l'exon amont",
      "La snRNP U1 hydrolyse la boucle du lasso en nucléosides monophosphates libres",
      "La queue poly(A) en 3' est clivée et dégradée rapidement par l'exosome nucléaire cellulaire"
    ]
  ],
  [
    "What is the initial role of the U1 snRNP during spliceosome assembly?",
    [
      "Base pairing with the 5' splice site consensus sequence",
      "Cleaving the downstream 3' exon junction site",
      "Hydrolyzing the branch point 2'-5' phosphodiester bond",
      "Attaching the poly(A) tail to the released intron intermediate"
    ],
    "Quel est le rôle initial de la snRNP U1 lors de l'assemblage du spliceosome ?",
    [
      "S'apparier par complémentarité de bases avec le site d'épissage 5'",
      "Cliver le site de jonction de l'exon situé en 3' en aval",
      "Hydrolyser la liaison phosphodiester 2'-5' du point de branchement",
      "Fixer la queue poly(A) sur l'intron excisé après sa libération"
    ]
  ],
  [
    "How does the U2 snRNP recognize the branch site to activate the branch point adenosine for nucleophilic attack?",
    [
      "It base-pairs with sequences surrounding the branch point, causing the invariant adenosine to bulge out",
      "It methylates the branch adenosine at the N6 position to create a reactive radical",
      "It cleaves the intron backbone immediately adjacent to the branch point adenosine",
      "It forms a covalent crosslink with the 7-methylguanosine cap of the pre-mRNA"
    ],
    "Comment la snRNP U2 reconnaît-elle le site de branchement pour activer l'adénosine en vue de l'attaque nucléophile ?",
    [
      "Elle s'apparie aux séquences entourant le site, faisant saillir l'adénosine hors de l'hélice",
      "Elle méthyle l'adénosine de branchement en position N6 pour créer un radical réactif",
      "Elle coupe le squelette de l'intron immédiatement à côté de l'adénosine cible",
      "Elle forme un pont covalent direct avec la coiffe 7-méthylguanosine du pré-ARNm"
    ]
  ],
  [
    "Which pre-assembled tri-snRNP complex joins the pre-spliceosome to form the fully assembled spliceosomal B complex?",
    [
      "The U4/U6.U5 tri-snRNP",
      "The U1/U2.U3 tri-snRNP",
      "The U7/U11.U12 tri-snRNP",
      "The U2/U4.U6 tri-snRNP"
    ],
    "Quel complexe pré-assemblé tri-snRNP rejoint le pré-spliceosome pour former le complexe d'assemblage B complet ?",
    [
      "Le complexe tri-snRNP U4/U6.U5",
      "Le complexe tri-snRNP U1/U2.U3",
      "Le complexe tri-snRNP U7/U11.U12",
      "Le complexe tri-snRNP U2/U4.U6"
    ]
  ],
  [
    "What remodeling event converts the spliceosome into its catalytically active conformation (complex B*)?",
    [
      "Release of U1 and U4 snRNPs, allowing U6 snRNA to pair with U2 snRNA and form the catalytic core",
      "Phosphorylation of all snRNP proteins by protein kinase C to induce subunit dissociation",
      "Hydrolysis of the pre-mRNA 5' cap to release the upstream exon from chromatin",
      "Complete replacement of all snRNA molecules with mature ribosomal 18S and 28S structural RNAs"
    ],
    "Quel remodelage structural convertit le spliceosome en sa conformation catalytiquement active (complexe B*) ?",
    [
      "La libération de U1 et U4, permettant à U6 de s'apparier à U2 pour former le cœur catalytique",
      "La phosphorylation de toutes les protéines snRNP par la PKC pour dissocier les sous-unités",
      "L'hydrolyse de la coiffe 5' du pré-ARNm pour détacher l'exon en amont de la chromatine",
      "Le remplacement intégral de tous les snARN par les ARN ribosomiques 18S et 28S"
    ]
  ],
  [
    "What structural feature of the spliceosome's active site proves that it operates as a metalloribozyme?",
    [
      "Catalytic magnesium ions are coordinated exclusively by conserved residues of U6 and U2 snRNAs",
      "The transesterification reactions are catalyzed by the active site of a conserved serine protease",
      "Only ribosomal proteins in the spliceosome possess hydrolytic activity towards RNA",
      "Splicing occurs via an inorganic iron-sulfur cluster embedded in the Sm protein ring"
    ],
    "Quelle caractéristique structurale du site actif du spliceosome prouve qu'il fonctionne comme un métalloribozyme ?",
    [
      "Les ions magnésium catalytiques sont coordonnés par les résidus conservés des snARN U6 et U2",
      "Les réactions de transestérification sont catalysées par le site actif d'une sérine protéase",
      "Seules les protéines ribosomiques du complexe présentent une activité hydrolytique",
      "L'épissage se produit grâce à un centre fer-soufre logé dans l'anneau de protéines Sm"
    ]
  ],
  [
    "Which mode of alternative splicing involves the inclusion of an exon in some mRNA transcripts and its complete exclusion in others?",
    [
      "Cassette exon skipping",
      "Intron retention throughout the whole transcript",
      "Alternative 5' cap addition by cytoplasmic enzymes",
      "Trans-translation mediated by tmRNA molecules"
    ],
    "Quel mode d'épissage alternatif implique l'inclusion d'un exon dans certains transcrits et son exclusion complète dans d'autres ?",
    [
      "Le saut d'exon (exon cassette)",
      "La rétention d'intron sur toute la longueur du transcrit",
      "L'addition alternative de coiffe 5' par des enzymes cytosoliques",
      "La trans-traduction médiée par des molécules d'ARNtm"
    ]
  ],
  [
    "What is the primary function of serine/arginine-rich (SR) proteins in alternative pre-mRNA splicing?",
    [
      "Binding exonic splicing enhancers (ESEs) to promote splice site recognition by spliceosomal factors",
      "Degrading excised intron lariats in the cytoplasm via 5'-to-3' exonuclease activity",
      "Adding polyadenylate tails to alternatively spliced messenger RNA isoforms",
      "Dephosphorylating RNA Polymerase II to terminate transcription prematurely"
    ],
    "Quelle est la fonction principale des protéines riches en sérine et arginine (protéines SR) dans l'épissage alternatif ?",
    [
      "Se lier aux amplificateurs d'épissage exoniques (ESE) pour stimuler la reconnaissance des sites d'épissage",
      "Dégrader les introns en lasso excisés dans le cytoplasme par une activité exonucléase 5' vers 3'",
      "Ajouter des queues polyadénylées aux différentes isoformes d'ARN messager issues de l'épissage",
      "Déphosphoryler l'ARN polymérase II pour provoquer l'arrêt prématuré de la transcription"
    ]
  ],
  [
    "How do heterogeneous nuclear ribonucleoproteins (hnRNPs) typically affect alternative splice site selection?",
    [
      "They bind exonic or intronic splicing silencers to block spliceosome assembly at nearby splice sites",
      "They actively recruit the U4/U6.U5 tri-snRNP to cryptic splice junctions",
      "They synthesize 7-methylguanosine caps at alternative start positions",
      "They catalyze the unwinding of double-stranded DNA downstream of promoters"
    ],
    "Comment les ribonucléoprotéines nucléaires hétérogènes (hnRNP) influencent-elles le choix des sites d'épissage ?",
    [
      "Elles se lient aux silencieux d'épissage exoniques ou introniques pour réprimer l'accès du spliceosome",
      "Elles recrutent activement le complexe tri-snRNP U4/U6.U5 sur les jonctions cryptiques",
      "Elles synthétisent des coiffes 7-méthylguanosine à des sites d'initiation alternatifs",
      "Elles catalysent le déroulement de la double hélice d'ADN en aval des promoteurs"
    ]
  ],

  // =========================================================================
  // TOPIC 6: The Genetic Code & tRNA Charging (Questions 55-66)
  // =========================================================================
  [
    "How many consecutive nucleotides constitute a single codon encoding an amino acid in messenger RNA?",
    [
      "Three nucleotides",
      "Two nucleotides",
      "Four nucleotides",
      "Six nucleotides"
    ],
    "Combien de nucléotides consécutifs constituent un codon codant un acide aminé dans l'ARN messager ?",
    [
      "Trois nucléotides",
      "Deux nucléotides",
      "Quatre nucléotides",
      "Six nucléotides"
    ]
  ],
  [
    "What is meant by the statement that the universal genetic code is degenerate or redundant?",
    [
      "Multiple distinct codons can encode the same single amino acid",
      "A single triplet codon can code for several different amino acids simultaneously",
      "Codon meanings change randomly during each round of cell division",
      "Some codons consist of modified purines that cannot be read by ribosomes"
    ],
    "Que signifie l'affirmation selon laquelle le code génétique universel est dégénéré ou redondant ?",
    [
      "Plusieurs codons distincts peuvent coder un même acide aminé",
      "Un unique codon triplet peut coder plusieurs acides aminés différents en même temps",
      "La signification des codons se modifie de manière aléatoire à chaque division",
      "Certains codons contiennent des bases puriques modifiées illisibles par le ribosome"
    ]
  ],
  [
    "Which codon serves as the universal translation start signal in both prokaryotes and eukaryotes, encoding methionine?",
    [
      "AUG",
      "UAA",
      "UGA",
      "UGG"
    ],
    "Quel codon sert de signal d'initiation quasi-universel de la traduction chez les procaryotes et les eucaryotes en codant la méthionine ?",
    [
      "AUG",
      "UAA",
      "UGA",
      "UGG"
    ]
  ],
  [
    "Which triplet combinations represent the three standard nonsense or stop codons in the standard genetic code?",
    [
      "UAA, UAG, and UGA",
      "UAU, UAC, and UGG",
      "AAA, AAG, and AGA",
      "UUC, UUA, and UUG"
    ],
    "Quelles combinaisons de triplets représentent les trois codons non-sens ou codons stop du code génétique standard ?",
    [
      "UAA, UAG et UGA",
      "UAU, UAC et UGG",
      "AAA, AAG et AGA",
      "UUC, UUA et UUG"
    ]
  ],
  [
    "Under what condition is the standard stop codon UGA recoded to insert selenocysteine into a nascent polypeptide?",
    [
      "In the presence of a specific downstream SECIS hairpin stem-loop element in the mRNA",
      "When the cellular concentration of free cysteine falls below critical physiological thresholds",
      "Whenever the ribosome encounters a run of three consecutive proline residues",
      "During periods of extreme heat shock that denature standard release factor proteins"
    ],
    "À quelle condition le codon stop standard UGA est-il réassigné pour insérer une sélénocystéine dans le polypeptide naissant ?",
    [
      "En présence d'un élément structural tige-boucle spécifique SECIS situé en aval dans l'ARNm",
      "Quand la concentration intracellulaire en cystéine libre chute sous le seuil physiologique",
      "Chaque fois que le ribosome rencontre une série de trois résidus consécutifs de proline",
      "Durant un choc thermique sévère provoquant la dénaturation des facteurs de libération"
    ]
  ],
  [
    "Which unusual amino acid is genetically encoded by the stop codon UAG in certain methanogenic archaea via a PYLIS element?",
    [
      "Pyrrolysine",
      "Selenocysteine",
      "Hydroxyproline",
      "Phosphoserine"
    ],
    "Quel acide aminé rare est génétiquement codé par le codon stop UAG chez certaines archées méthanogènes grâce à un élément PYLIS ?",
    [
      "La pyrrolysine",
      "La sélénocystéine",
      "L'hydroxyproline",
      "La phosphosérine"
    ]
  ],
  [
    "What intermediate molecule is formed in the first step of amino acid activation catalyzed by an aminoacyl-tRNA synthetase?",
    [
      "An aminoacyl-adenylate (aminoacyl-AMP) with release of pyrophosphate",
      "An aminoacyl-guanylate (aminoacyl-GMP) with consumption of GTP",
      "A phosphorylated transfer RNA molecule with release of orthophosphate",
      "A dipeptide intermediate linked directly to a coenzyme A cofactor"
    ],
    "Quel intermédiaire moléculaire est formé lors de la première étape d'activation par une aminoacyl-ARNt synthétase ?",
    [
      "Un aminoacyl-adénylate (aminoacyl-AMP) avec libération de pyrophosphate inorganique",
      "Un aminoacyl-guanylate (aminoacyl-GMP) avec consommation simultanée d'une molécule de GTP",
      "Une molécule d'ARN de transfert phosphorylée avec libération d'orthophosphate libre",
      "Un intermédiaire dipeptidique directement conjugué au coenzyme A cellulaire"
    ]
  ],
  [
    "To which hydroxyl group on the terminal ribose of tRNA does a Class I aminoacyl-tRNA synthetase initially attach the amino acid?",
    [
      "To the 2'-hydroxyl group, before transesterification to 3'-OH",
      "Directly to the 3'-hydroxyl group in a single irreversible step",
      "To the 5'-phosphate group forming a phosphoanhydride bond",
      "To the 1'-carbon atom, displacing the adenine nucleobase"
    ],
    "Sur quel groupe hydroxyle du ribose terminal de l'ARNt une aminoacyl-ARNt synthétase de classe I greffe-t-elle initialement l'acide aminé ?",
    [
      "Sur le 2'-hydroxyle, avant transestérification ultérieure vers le 3'-OH",
      "Directement sur le 3'-hydroxyle en une seule étape irréversible",
      "Sur le phosphate 5' en établissant une liaison phosphoanhydride",
      "Sur le carbone 1' du cycle en déplaçant la base adénine libre"
    ]
  ],
  [
    "How does the double-sieve editing mechanism of isoleucyl-tRNA synthetase achieve high fidelity against valine mischarging?",
    [
      "The activation site rejects larger amino acids, while a separate editing site hydrolyzes smaller misactivated valines",
      "The enzyme hydrolyzes all correctly charged aminoacyl-tRNAs once before ribosomal entry",
      "The ribosome actively rejects any tRNA molecule carrying an incorrect amino acid at the A site",
      "The synthetase requires two molecules of ATP for every single amino acid activation event"
    ],
    "Comment le mécanisme de relecture à double tamis de l'isoleucyl-ARNt synthétase élimine-t-il les erreurs avec la valine ?",
    [
      "Le site d'activation exclut les acides aminés plus grands, et le site d'édition hydrolyse la valine plus petite",
      "L'enzyme hydrolyse une première fois tous les ARNt correctement chargés avant l'entrée dans le ribosome",
      "Le ribosome expulse activement tout ARNt porteur d'un acide aminé non conforme au site A",
      "La synthétase consomme obligatoirement deux molécules d'ATP pour chaque événement d'activation"
    ]
  ],
  [
    "According to Francis Crick's wobble hypothesis, at which codon position does relaxed non-Watson-Crick base pairing occur?",
    [
      "At the third nucleotide position of the codon (the 3' end)",
      "At the first nucleotide position of the codon (the 5' end)",
      "At the central second nucleotide position of the codon",
      "Uniformly across all three codon positions during translation"
    ],
    "Selon l'hypothèse du flottement (wobble) de Francis Crick, à quelle position du codon l'appariement non canonique a-t-il lieu ?",
    [
      "À la troisième position nucléotidique du codon (l'extrémité 3')",
      "À la première position nucléotidique du codon (l'extrémité 5')",
      "À la deuxième position nucléotidique centrale du codon",
      "De manière indifférenciée sur les trois nucléotides du codon"
    ]
  ],
  [
    "Which three bases in mRNA can the modified nucleoside inosine (I), when located at the first position of the tRNA anticodon, base-pair with?",
    [
      "Uracil, cytosine, and adenine",
      "Guanine, cytosine, and thymine",
      "Adenine, guanine, and uracil",
      "Only uracil and guanine"
    ],
    "Avec quelles trois bases de l'ARNm le nucléoside modifié inosine (I), situé en première position de l'anticodon, peut-il s'apparier ?",
    [
      "L'uracile, la cytosine et l'adénine",
      "La guanine, la cytosine et la thymine",
      "L'adénine, la guanine et l'uracile",
      "Uniquement l'uracile et la guanine"
    ]
  ],
  [
    "How does the genetic code of human mitochondria differ from the standard universal genetic code regarding the UGA triplet?",
    [
      "UGA codes for tryptophan instead of functioning as a stop codon",
      "UGA codes for arginine instead of functioning as a stop codon",
      "UGA functions as the universal translation initiation signal",
      "UGA codes for proline instead of functioning as a stop codon"
    ],
    "En quoi le code génétique des mitochondries humaines diffère-t-il du code standard concernant le triplet UGA ?",
    [
      "UGA code le tryptophane au lieu d'agir comme un codon stop",
      "UGA code l'arginine au lieu d'agir comme un codon stop",
      "UGA sert de signal universel pour l'initiation de la traduction",
      "UGA code la proline au lieu d'agir comme un codon stop"
    ]
  ],

  // =========================================================================
  // TOPIC 7: Ribosome Architecture & Translation Mechanics (Questions 67-82)
  // =========================================================================
  [
    "What are the sedimentation coefficients of the two subunits that assemble into the intact 70S bacterial ribosome?",
    [
      "The 50S large subunit and 30S small subunit",
      "The 60S large subunit and 40S small subunit",
      "The 40S large subunit and 30S small subunit",
      "The 55S large subunit and 25S small subunit"
    ],
    "Quels sont les coefficients de sédimentation des deux sous-unités constituant le ribosome bactérien fonctionnel 70S ?",
    [
      "La grande sous-unité 50S et la petite sous-unité 30S",
      "La grande sous-unité 60S et la petite sous-unité 40S",
      "La grande sous-unité 40S et la petite sous-unité 30S",
      "La grande sous-unité 55S et la petite sous-unité 25S"
    ]
  ],
  [
    "What are the two ribosomal subunits that comprise the cytosolic 80S ribosome in eukaryotic cells?",
    [
      "The 60S large subunit and 40S small subunit",
      "The 50S large subunit and 30S small subunit",
      "The 70S large subunit and 20S small subunit",
      "The 50S large subunit and 40S small subunit"
    ],
    "Quelles sont les deux sous-unités ribosomiques qui composent le ribosome cytosolique 80S des cellules eucaryotes ?",
    [
      "La grande sous-unité 60S et la petite sous-unité 40S",
      "La grande sous-unité 50S et la petite sous-unité 30S",
      "La grande sous-unité 70S et la petite sous-unité 20S",
      "La grande sous-unité 50S et la petite sous-unité 40S"
    ]
  ],
  [
    "Which four ribosomal RNA species are present in the eukaryotic cytosolic 80S ribosome?",
    [
      "The 28S, 18S, 5.8S, and 5S rRNAs",
      "The 23S, 16S, and 5S rRNAs",
      "The 28S, 16S, and 5S rRNAs",
      "The 30S, 20S, 10S, and 5S rRNAs"
    ],
    "Quels sont les quatre ARN ribosomiques présents dans le ribosome cytosolique 80S des eucaryotes ?",
    [
      "Les ARNr 28S, 18S, 5,8S et 5S",
      "Les ARNr 23S, 16S et 5S",
      "Les ARNr 28S, 16S et 5S",
      "Les ARNr 30S, 20S, 10S et 5S"
    ]
  ],
  [
    "What are the names and functional orders of the three tRNA-binding sites on the translating ribosome?",
    [
      "The A (aminoacyl), P (peptidyl), and E (exit) sites",
      "The D (donor), A (acceptor), and T (termination) sites",
      "The I (initiation), E (elongation), and R (release) sites",
      "The S (start), M (middle), and E (end) sites"
    ],
    "Quels sont les noms et rôles fonctionnels des trois sites de liaison des ARNt sur le ribosome en cours de traduction ?",
    [
      "Les sites A (aminoacyl), P (peptidyl) et E (sortie)",
      "Les sites D (donneur), A (accepteur) et T (terminaison)",
      "Les sites I (initiation), E (élongation) et R (libération)",
      "Les sites S (départ), M (milieu) et E (fin)"
    ]
  ],
  [
    "Which component of the ribosome directly catalyzes peptide bond formation between incoming amino acids?",
    [
      "The 23S or 28S ribosomal RNA of the large subunit acting as a ribozyme",
      "A conserved ribosomal protein L27 with an essential catalytic histidine",
      "The elongation factor EF-Tu through coordinated GTP hydrolysis",
      "The terminal adenosine of the 5S ribosomal RNA acting as a transferase"
    ],
    "Quel composant du ribosome catalyse directement la formation de la liaison peptidique entre les acides aminés ?",
    [
      "L'ARN ribosomique 23S ou 28S de la grande sous-unité agissant comme un ribozyme",
      "Une protéine ribosomique L27 hautement conservée possédant une histidine catalytique",
      "Le facteur d'élongation EF-Tu par l'intermédiaire de l'hydrolyse d'une molécule de GTP",
      "L'adénosine terminale de l'ARN ribosomique 5S agissant comme une transférase"
    ]
  ],
  [
    "Which conserved adenine nucleotides in 16S rRNA flip out to monitor codon-anticodon base pairing in the small subunit A site?",
    [
      "Adenines A1492 and A1493",
      "Adenines A2602 and A2603",
      "Adenines A530 and A531",
      "Adenines A1067 and A1068"
    ],
    "Quels nucléotides d'adénine conservés de l'ARNr 16S basculent pour vérifier la géométrie du couple codon-anticodon au site A ?",
    [
      "Les adénines A1492 et A1493",
      "Les adénines A2602 et A2603",
      "Les adénines A530 et A531",
      "Les adénines A1067 et A1068"
    ]
  ],
  [
    "With which ribosomal RNA sequence does the bacterial Shine-Dalgarno consensus sequence (AGGAGG) base-pair during initiation?",
    [
      "The 3' anti-Shine-Dalgarno sequence of 16S rRNA",
      "The conserved catalytic loop of 23S rRNA",
      "The 5' terminal hairpin of 5S rRNA",
      "The variable decoding stem of 18S rRNA"
    ],
    "Avec quelle région de l'ARN ribosomique la séquence de Shine-Dalgarno bactérienne (AGGAGG) s'apparie-t-elle à l'initiation ?",
    [
      "La séquence anti-Shine-Dalgarno située en 3' de l'ARNr 16S",
      "La boucle catalytique conservée de l'ARNr 23S",
      "L'épingle à cheveux terminale 5' de l'ARNr 5S",
      "La tige de décodage variable de l'ARNr 18S"
    ]
  ],
  [
    "Which consensus sequence surrounds the functional AUG start codon to optimize translation initiation in eukaryotic mRNAs?",
    [
      "The Kozak consensus sequence",
      "The Pribnow consensus sequence",
      "The Shine-Dalgarno motif",
      "The Goldberg-Hogness element"
    ],
    "Quelle séquence consensus encadre le codon d'initiation AUG pour optimiser l'initiation de la traduction dans les ARNm eucaryotes ?",
    [
      "La séquence consensus de Kozak",
      "La séquence consensus de Pribnow",
      "Le motif de Shine-Dalgarno",
      "L'élément de Goldberg-Hogness"
    ]
  ],
  [
    "Which multisubunit initiation factor complex binds the 5' cap and unwinds secondary structure during eukaryotic translation initiation?",
    [
      "The eIF4F complex",
      "The eIF2 ternary complex",
      "The eIF3 scaffolding core",
      "The eIF5B GTPase complex"
    ],
    "Quel complexe multiprotéique d'initiation lie la coiffe 5' et déroule les structures secondaires chez les eucaryotes ?",
    [
      "Le complexe eIF4F",
      "Le complexe ternaire eIF2",
      "Le complexe d'échafaudage eIF3",
      "Le complexe GTPase eIF5B"
    ]
  ],
  [
    "Which elongation factor binds GTP and delivers aminoacyl-tRNA to the ribosomal A site during translation elongation?",
    [
      "EF-Tu in bacteria and eEF1A in eukaryotes",
      "EF-G in bacteria and eEF2 in eukaryotes",
      "IF2 in bacteria and eIF5B in eukaryotes",
      "RF3 in bacteria and eRF3 in eukaryotes"
    ],
    "Quel facteur d'élongation lie le GTP et achemine l'aminoacyl-ARNt au site A du ribosome durant l'élongation de la traduction ?",
    [
      "EF-Tu chez les bactéries et eEF1A chez les eucaryotes",
      "EF-G chez les bactéries et eEF2 chez les eucaryotes",
      "IF2 chez les bactéries et eIF5B chez les eucaryotes",
      "RF3 chez les bactéries et eRF3 chez les eucaryotes"
    ]
  ],
  [
    "What molecular movement is driven by the GTPase elongation factor EF-G (eEF2 in eukaryotes) during translation?",
    [
      "Translocation of the mRNA and tRNAs by one codon through the ribosome",
      "Dissociation of the large ribosomal subunit from the mRNA template",
      "Cleavage of the nascent polypeptide chain from peptidyl-tRNA",
      "Delivery of the release factor into the ribosomal peptidyl site"
    ],
    "Quel déplacement moléculaire est provoqué par le facteur d'élongation GTPase EF-G (eEF2 chez les eucaryotes) lors de la traduction ?",
    [
      "La translocation de l'ARNm et des ARNt d'exactement un codon dans le ribosome",
      "La dissociation de la grande sous-unité ribosomique loin du messager",
      "Le clivage de la chaîne polypeptidique naissante portée par l'ARNt peptidylé",
      "L'acheminement du facteur de terminaison directement dans le site peptidyl"
    ]
  ],
  [
    "Which single release factor in eukaryotes recognizes all three stop codons (UAA, UAG, and UGA) to trigger translation termination?",
    [
      "The eukaryotic release factor eRF1",
      "The GTPase class II factor eRF3",
      "The bacterial stop factor RF1",
      "The bacterial stop factor RF2"
    ],
    "Quel facteur unique de terminaison reconnaît les trois codons stop (UAA, UAG et UGA) chez les eucaryotes ?",
    [
      "Le facteur de libération eRF1",
      "Le facteur GTPase de classe II eRF3",
      "Le facteur bactérien de terminaison RF1",
      "Le facteur bactérien de terminaison RF2"
    ]
  ],
  [
    "Which two class I release factors in bacteria recognize stop codons to terminate translation?",
    [
      "RF1 recognizing UAA and UAG, and RF2 recognizing UAA and UGA",
      "RF1 recognizing UGA only, and RF2 recognizing UAA only",
      "RF1 recognizing UAG only, and RF2 recognizing UAA only",
      "RF1 recognizing AUG only, and RF2 recognizing UGA only"
    ],
    "Quels deux facteurs de terminaison de classe I chez les bactéries reconnaissent les codons stop ?",
    [
      "RF1 reconnaissant UAA et UAG, et RF2 reconnaissant UAA et UGA",
      "RF1 reconnaissant UGA seul, et RF2 reconnaissant UAA seul",
      "RF1 reconnaissant UAG seul, et RF2 reconnaissant UAA seul",
      "RF1 reconnaissant AUG seul, et RF2 reconnaissant UGA seul"
    ]
  ],
  [
    "How do release factors trigger the release of the completed polypeptide chain at a stop codon?",
    [
      "They orient a water molecule into the peptidyl transferase center to hydrolyze the peptidyl-tRNA ester bond",
      "They enzymatically degrade the 3' CCA terminal adenosine of the transfer RNA",
      "They phosphorolytically cleave the N-terminal methionine residue from the protein",
      "They phosphorylate the nascent peptide to induce electrostatic repulsion from the ribosome tunnel"
    ],
    "Comment les facteurs de terminaison provoquent-ils la libération du polypeptide achevé au niveau d'un codon stop ?",
    [
      "Ils positionnent une molécule d'eau dans le centre peptidyltransférase pour hydrolyser la liaison ester",
      "Ils dégradent enzymatiquement l'adénosine terminale CCA de l'ARN de transfert",
      "Ils clivent par phosphorolyse le résidu de méthionine N-terminal de la protéine",
      "Ils phosphorylent le peptide naissant pour provoquer sa répulsion hors du canal ribosomique"
    ]
  ],
  [
    "Which bacterial factor works cooperatively with EF-G to disassemble the post-termination 70S ribosome into subunits?",
    [
      "Ribosome recycling factor (RRF)",
      "Initiation factor 1 (IF1)",
      "Elongation factor Ts (EF-Ts)",
      "Trigger factor chaperone"
    ],
    "Quel facteur bactérien agit avec EF-G pour dissocier le ribosome post-terminaison 70S en ses sous-unités ?",
    [
      "Le facteur de recyclage du ribosome (RRF)",
      "Le facteur d'initiation 1 (IF1)",
      "Le facteur d'élongation Ts (EF-Ts)",
      "Le chaperon facteur déclencheur"
    ]
  ],
  [
    "Which essential ATP-binding cassette protein mediates ribosome subunit splitting and recycling in eukaryotic cells?",
    [
      "The ABCE1 recycling ATPase",
      "The eIF5B ribosome GTPase",
      "The eEF2 elongation kinase",
      "The Dcp2 decapping enzyme"
    ],
    "Quelle protéine à cassette de liaison à l'ATP (ABC) assure la séparation et le recyclage des sous-unités ribosomiques chez les eucaryotes ?",
    [
      "L'ATPase de recyclage ABCE1",
      "La GTPase ribosomique eIF5B",
      "La kinase d'élongation eEF2",
      "L'enzyme de décoiffage Dcp2"
    ]
  ],

  // =========================================================================
  // TOPIC 8: Co-Translational Targeting, Folding & Surveillance (Questions 83-92)
  // =========================================================================
  [
    "What structural feature at the amino terminus of a nascent protein targets it to the endoplasmic reticulum or bacterial plasma membrane?",
    [
      "A hydrophobic signal peptide",
      "A hydrophilic polyhistidine tract",
      "A branched polysaccharide glycan",
      "A terminal polylysine basic tail"
    ],
    "Quelle caractéristique structurale à l'extrémité amino-terminale d'une protéine naissante la cible vers le réticulum endoplasmique ?",
    [
      "Un peptide signal hydrophobe",
      "Un segment polyhistidine hydrophile",
      "Un glycane polyosidique ramifié",
      "Une queue basique de polylysines"
    ]
  ],
  [
    "What ribonucleoprotein complex binds the hydrophobic signal peptide as it emerges from the ribosome and halts elongation?",
    [
      "The Signal Recognition Particle (SRP)",
      "The Spliceosomal U5 snRNP",
      "The Nuclear Pore Complex (NPC)",
      "The Chaperonin GroEL complex"
    ],
    "Quel complexe ribonucléoprotéique reconnaît le peptide signal hydrophobe à la sortie du ribosome et suspend temporairement l'élongation ?",
    [
      "La particule de reconnaissance du signal (SRP)",
      "La petite snRNP U5 du spliceosome",
      "Le complexe du pore nucléaire (NPC)",
      "Le complexe chaperon GroEL"
    ]
  ],
  [
    "Through which conserved aqueous protein-conducting channel in the endoplasmic reticulum membrane do nascent polypeptides translocate?",
    [
      "The Sec61 complex translocon",
      "The Tim23 mitochondrial channel",
      "The Tom40 outer membrane pore",
      "The Bax apoptotic pore complex"
    ],
    "À travers quel canal aqueux conservé de la membrane du réticulum endoplasmique les polypeptides naissants sont-ils transloqués ?",
    [
      "Le translocon du complexe Sec61",
      "Le canal mitochondrial Tim23",
      "Le pore membranaire externe Tom40",
      "Le complexe de pore apoptotique Bax"
    ]
  ],
  [
    "Which molecular chaperone system binds short hydrophobic patches on emerging nascent polypeptide chains in an ATP-dependent cycle?",
    [
      "Hsp70 (DnaK in bacteria)",
      "Hsp90 (HtpG in bacteria)",
      "Caspase 3 protease",
      "Protein disulfide isomerase"
    ],
    "Quel système de chaperons moléculaires se lie aux motifs hydrophobes des chaînes naissantes selon un cycle dépendant de l'ATP ?",
    [
      "Hsp70 (DnaK chez les bactéries)",
      "Hsp90 (HtpG chez les bactéries)",
      "La protéase caspase 3",
      "La protéine disulfure isomérase"
    ]
  ],
  [
    "Which large double-ring barrel-like chaperonin encapsulates unfolded proteins to allow isolated folding in bacteria?",
    [
      "The GroEL-GroES complex",
      "The 20S proteasome core",
      "The signal peptidase complex",
      "The trigger factor dimer"
    ],
    "Quelle grande chaperonine en tonneau à deux anneaux isole les protéines dépliées pour leur repliement chez les bactéries ?",
    [
      "Le complexe GroEL-GroES",
      "Le cœur catalytique 20S du protéasome",
      "Le complexe peptidase du signal",
      "Le dimère du facteur déclencheur"
    ]
  ],
  [
    "What triggers the degradation of an mRNA via the nonsense-mediated decay (NMD) pathway in mammalian cells?",
    [
      "A premature stop codon located more than 50 to 55 nucleotides upstream of an exon junction complex (EJC)",
      "Absence of a 7-methylguanosine cap at the 5' terminus of the mature transcript",
      "The presence of two or more Shine-Dalgarno sequences within an open reading frame",
      "Removal of the internal polyadenylate tract by the mitochondrial degradosome"
    ],
    "Qu'est-ce qui déclenche la dégradation d'un ARNm par la voie du non-sens (NMD) dans les cellules de mammifères ?",
    [
      "Un codon stop prématuré situé à plus de 50 à 55 nucléotides en amont d'un complexe de jonction d'exons (EJC)",
      "L'absence complète de coiffe 7-méthylguanosine à l'extrémité 5' du transcrit mature",
      "La présence inhabituelle d'au moins deux séquences Shine-Dalgarno dans la phase ouverte",
      "L'élimination du segment polyadénylé interne par le dégradosome mitochondrial"
    ]
  ],
  [
    "Which essential RNA helicase plays a central coordinating role in recognizing premature termination during nonsense-mediated decay?",
    [
      "The UPF1 RNA helicase",
      "The XRN1 exoribonuclease",
      "The Dicer endoribonuclease",
      "The eIF4A translation helicase"
    ],
    "Quelle ARN hélicase essentielle joue un rôle central dans la détection des terminaisons prématurées lors de la NMD ?",
    [
      "L'ARN hélicase UPF1",
      "L'exoribonucléase XRN1",
      "L'endoribonucléase Dicer",
      "L'hélicase de traduction eIF4A"
    ]
  ],
  [
    "Which ribonuclease III enzyme cleaves long double-stranded RNA precursors into short 21-23 nucleotide siRNA duplexes during RNA interference?",
    [
      "Dicer",
      "Drosha",
      "Argonaute 2",
      "Cas9"
    ],
    "Quelle enzyme ribonucléase III clive les précurseurs d'ARN double brin en courts fragments pARNi de 21 à 23 nucléotides lors de l'ARN interférence ?",
    [
      "Dicer",
      "Drosha",
      "Argonaute 2",
      "Cas9"
    ]
  ],
  [
    "Which core protein component of the RNA-induced silencing complex (RISC) directly cleaves target mRNA complementary to the guide siRNA?",
    [
      "Argonaute 2 (Ago2)",
      "TRBP protein",
      "Drosha endonuclease",
      "Exportin 5 transporter"
    ],
    "Quel composant protéique central du complexe RISC clive directement l'ARNm cible complémentaire du pARNi guide ?",
    [
      "Argonaute 2 (Ago2)",
      "La protéine TRBP",
      "L'endonucléase Drosha",
      "Le transporteur exportine 5"
    ]
  ],
  [
    "What is the primary function of cytoplasmic processing bodies (P-bodies) in eukaryotic cells?",
    [
      "Sites of messenger RNA storage, decapping, and 5'-to-3' exonucleolytic decay",
      "Sites of active ribosomal translation and nascent polypeptide chain folding",
      "Organelles dedicated to double-stranded DNA replication and repair",
      "Nuclear compartments for assembling small nuclear ribonucleoproteins"
    ],
    "Quelle est la fonction principale des corps de traitement (corps P) cytoplasmiques dans les cellules eucaryotes ?",
    [
      "Des sites de stockage, de décoiffage et de dégradation 5' vers 3' des ARN messagers",
      "Des lieux de traduction ribosomique active et de repliement des chaînes naissantes",
      "Des organites spécialisés dans la réplication et la réparation de l'ADN double brin",
      "Des compartiments nucléaires dédiés à l'assemblage des petites ribonucléoprotéines"
    ]
  ],

  // =========================================================================
  // TOPIC 9: Landmark Historical Discoveries (Questions 93-100)
  // =========================================================================
  [
    "Which synthetic polyribonucleotide did Marshall Nirenberg and Heinrich Matthaei use in 1961 to decipher the first triplet codon (UUU for phenylalanine)?",
    [
      "Poly-uridylic acid (poly-U)",
      "Poly-adenylic acid (poly-A)",
      "Poly-cytidylic acid (poly-C)",
      "Poly-guanylic acid (poly-G)"
    ],
    "Quel polyribonucléotide synthétique Marshall Nirenberg et Heinrich Matthaei ont-ils utilisé en 1961 pour déchiffrer le premier codon triplet (UUU pour la phénylalanine) ?",
    [
      "L'acide polyuridylique (poly-U)",
      "L'acide polyadénylique (poly-A)",
      "L'acide polycytidylique (poly-C)",
      "L'acide polyguanylique (poly-G)"
    ]
  ],
  [
    "How did Har Gobind Khorana establish that the genetic code consists of three-letter triplets using synthetic RNA polymers?",
    [
      "By translating alternating repeating copolymers such as poly-UG and poly-UAC to determine peptide sequence patterns",
      "By crystallizing the 70S bacterial ribosome bound to synthetic phenylalanyl-tRNA",
      "By isolating radioactively labeled amber suppressor tRNA from bacteriophage T4",
      "By using chemical sequencing to read the complete nucleotide sequence of yeast tRNA-Ala"
    ],
    "Comment Har Gobind Khorana a-t-il démontré que le code génétique fonctionne par triplets en utilisant des polymères synthétiques d'ARN ?",
    [
      "En traduisant des copolymères répétitifs alternés comme poly-UG et poly-UAC pour analyser la séquence des peptides",
      "En cristallisant le ribosome bactérien 70S lié à un ARNt chargé en phénylalanine",
      "En isolant un ARNt suppresseur d'ambre marqué radioactivement chez le bactériophage T4",
      "En utilisant le séquençage chimique pour lire la séquence complète de l'ARNt d'alanine de levure"
    ]
  ],
  [
    "Which fundamental hypothesis regarding protein synthesis was confirmed by Sydney Brenner, François Jacob, and Matthew Meselson in 1961?",
    [
      "Ribosomes are stable, non-specialized translation machines programmed by unstable messenger RNA",
      "Each distinct cellular protein is synthesized by an individual, genetically dedicated ribosome",
      "Transfer RNAs carry genetic instructions directly from chromosomal genes without any RNA intermediary",
      "Ribosomes replicate their own internal ribosomal RNA genomes during each cell division"
    ],
    "Quelle hypothèse fondamentale sur la synthèse protéique a été confirmée par Sydney Brenner, François Jacob et Matthew Meselson en 1961 ?",
    [
      "Les ribosomes sont des machines stables non spécialisées programmées par un ARN messager instable",
      "Chaque protéine cellulaire est synthétisée par un ribosome distinct dédié génétiquement",
      "Les ARN de transfert transmettent directement l'information génétique sans intermédiaire d'ARN",
      "Les ribosomes répliquent leurs propres génomes d'ARN ribosomique à chaque cycle cellulaire"
    ]
  ],
  [
    "How did Francis Crick, Leslie Barnett, Sydney Brenner, and Alice Watts-Tobin prove the triplet nature of the genetic code in 1961?",
    [
      "By showing that combinations of three insertions or three deletions in the T4 rIIB cistron restored the reading frame",
      "By sequencing the complete genomic DNA of bacteriophage phi-X174 using dideoxy chain termination",
      "By purifying the first bacterial aminoacyl-tRNA synthetase enzyme using affinity chromatography",
      "By synthesizing the first recombinant DNA plasmid capable of expressing human insulin"
    ],
    "Comment Francis Crick, Leslie Barnett, Sydney Brenner et Alice Watts-Tobin ont-ils prouvé la nature trinucléotidique du code en 1961 ?",
    [
      "En montrant que la combinaison de trois insertions ou trois délétions dans le cistron rIIB de T4 restaurait le cadre de lecture",
      "En séquençant l'intégralité du génome du bactériophage phi-X174 par la méthode des didésoxynucléotides",
      "En purifiant la première enzyme aminoacyl-ARNt synthétase bactérienne par chromatographie d'affinité",
      "En synthétisant le premier plasmide d'ADN recombinant capable d'exprimer l'insuline humaine"
    ]
  ],
  [
    "What breakthrough conclusion was reached when Thomas Steitz, Ada Yonath, and Venkatraman Ramakrishnan solved high-resolution ribosome crystal structures?",
    [
      "The peptidyl transferase center is composed entirely of ribosomal RNA with no protein side chains within 18 angstroms",
      "The ribosomal small subunit contains a catalytic zinc finger that hydrolyzes aminoacyl-tRNA esters",
      "The mRNA decoding channel is formed exclusively by five ribosomal proteins without any rRNA contact",
      "Peptide bond formation is driven by direct ATP hydrolysis by ribosomal protein L10"
    ],
    "Quelle conclusion capitale a été tirée des structures cristallographiques à haute résolution du ribosome résolues par Steitz, Yonath et Ramakrishnan ?",
    [
      "Le centre peptidyltransférase est formé uniquement d'ARNr sans chaîne latérale protéique à moins de 18 angströms",
      "La petite sous-unité ribosomique contient un doigt de zinc catalytique hydrolysant les esters d'ARNt",
      "Le canal de décodage de l'ARNm est formé exclusivement de cinq protéines sans contact avec l'ARNr",
      "La formation de la liaison peptidique est propulsée par hydrolyse directe d'ATP par la protéine L10"
    ]
  ],
  [
    "For which 1998 discovery did Andrew Fire and Craig Mello receive the 2006 Nobel Prize in Physiology or Medicine?",
    [
      "RNA interference through gene silencing by double-stranded RNA in Caenorhabditis elegans",
      "The isolation of the first human retrovirus and its reverse transcriptase enzyme",
      "The discovery of split genes and pre-mRNA splicing in eukaryotic adenoviruses",
      "The enzymatic synthesis of circular DNA plasmids in mammalian cell extracts"
    ],
    "Pour quelle découverte de 1998 Andrew Fire et Craig Mello ont-ils reçu le prix Nobel de physiologie ou médecine en 2006 ?",
    [
      "L'ARN interférence par extinction génique via des ARN double brin chez Caenorhabditis elegans",
      "L'isolement du premier rétrovirus humain et de son enzyme transcriptase inverse",
      "La découverte des gènes morcelés et de l'épissage des pré-ARNm chez les adénovirus eucaryotes",
      "La synthèse enzymatique de plasmides d'ADN circulaires dans des extraits de cellules de mammifères"
    ]
  ],
  [
    "Which intermediate RNA adaptor molecule was discovered by Mahlon Hoagland and Paul Zamecnik in 1957, confirming Crick's adaptor hypothesis?",
    [
      "Soluble RNA, later known as transfer RNA (tRNA)",
      "Heterogeneous nuclear RNA, later known as pre-mRNA",
      "Small nuclear RNA, later known as U1 snRNA",
      "Double-stranded microRNA duplex precursor"
    ],
    "Quelle molécule adaptatrice d'ARN intermédiaire a été découverte par Mahlon Hoagland et Paul Zamecnik en 1957, confirmant l'hypothèse de Crick ?",
    [
      "L'ARN soluble, désigné plus tard sous le nom d'ARN de transfert (ARNt)",
      "L'ARN nucléaire hétérogène, désigné plus tard sous le nom de pré-ARNm",
      "Le petit ARN nucléaire, désigné plus tard sous le nom de snARN U1",
      "Le précurseur en duplex de microARN double brin cytoplasmique"
    ]
  ],
  [
    "Which experimental technique did Marshall Nirenberg and Philip Leder introduce in 1964 to assign 54 triplet codons using trinucleotides and nitrocellulose filters?",
    [
      "The triplet-directed ribosome binding assay",
      "Dideoxynucleotide chain-termination sequencing",
      "Southern blot hybridization with radioactive probes",
      "Two-dimensional polyacrylamide gel electrophoresis"
    ],
    "Quelle technique expérimentale Marshall Nirenberg et Philip Leder ont-ils introduite en 1964 pour assigner 54 codons triplets sur filtres de nitrocellulose ?",
    [
      "Le test de liaison au ribosome dirigé par des trinucléotides",
      "Le séquençage par terminaison de chaîne aux didésoxynucléotides",
      "L'hybridation sur buvardage de Southern avec sondes radioactives",
      "L'électrophorèse bidimensionnelle sur gel de polyacrylamide"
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
  name: 'Molecular Biology & RNA Translation',
  nameFr: "Biologie Moléculaire et Traduction de l'ARN",
  slug: SLUG,
  category: 'science',
  tags: ['biology', 'molecular-biology', 'genetics'],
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

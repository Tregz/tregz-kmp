const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'mineralogy-and-gemstone-formations';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  [
    "What is the formal scientific definition of a mineral in geology?",
    [
      "A naturally occurring inorganic solid with a definite chemical composition and ordered internal structure",
      "Any naturally occurring crystalline or amorphous rock formed within the Earth's crust",
      "A solid organic compound produced exclusively by biological geological processes",
      "Any synthetic or natural crystalline substance having a uniform chemical makeup"
    ],
    "Quelle est la définition scientifique formelle d'un minéral en géologie ?",
    [
      "Un solide inorganique d'origine naturelle doté d'une composition chimique définie et d'une structure ordonnée",
      "Toute roche cristalline ou amorphe d'origine naturelle formée au sein de la croûte terrestre",
      "Un composé organique solide produit exclusivement par des processus géologiques biologiques",
      "Toute substance cristalline synthétique ou naturelle possédant une composition chimique uniforme"
    ]
  ],
  [
    "Why is naturally formed volcanic obsidian glass classified as a mineraloid rather than a true mineral?",
    [
      "It lacks an ordered repetitive internal crystalline atomic lattice",
      "Its bulk chemical composition varies too widely across different lava flows",
      "It contains excessive traces of organic carbon from ancient plant matter",
      "It is formed exclusively in subaqueous oceanic cooling environments"
    ],
    "Pourquoi le verre volcanique d'obsidienne naturelle est-il classé comme minéraloïde plutôt que comme véritable minéral ?",
    [
      "Il ne possède pas de réseau atomique cristallin interne ordonné et répétitif",
      "Sa composition chimique globale varie trop d'une coulée de lave à l'autre",
      "Il renferme des traces excessives de carbone organique issu de débris végétaux",
      "Il se forme exclusivement dans des environnements de refroidissement sous-marins"
    ]
  ],
  [
    "Which naturally occurring native element is liquid at standard room temperature and pressure, making it an exceptional mineraloid?",
    [
      "Native mercury",
      "Native bismuth",
      "Native gallium",
      "Native tellurium"
    ],
    "Quel élément natif naturel est liquide à température et pression ambiantes, ce qui en fait un minéraloïde exceptionnel ?",
    [
      "Le mercure natif",
      "Le bismuth natif",
      "Le gallium natif",
      "Le tellure natif"
    ]
  ],
  [
    "What term describes minerals that share identical chemical formulas but possess fundamentally different crystal structures, such as diamond and graphite?",
    [
      "Polymorphs",
      "Pseudomorphs",
      "Isomorphs",
      "Metamicts"
    ],
    "Quel terme désigne des minéraux qui partagent une formule chimique identique mais possèdent des structures cristallines différentes, comme le diamant et le graphite ?",
    [
      "Les polymorphes",
      "Les pseudomorphes",
      "Les isomorphes",
      "Les métamictes"
    ]
  ],
  [
    "Which pair of calcium carbonate (CaCO3) minerals demonstrates polymorphism?",
    [
      "Calcite and aragonite",
      "Dolomite and siderite",
      "Anhydrite and gypsum",
      "Fluorite and apatite"
    ],
    "Quelle paire de minéraux de carbonate de calcium (CaCO3) illustre le polymorphisme ?",
    [
      "La calcite et l'aragonite",
      "La dolomite et la sidérite",
      "L'anhydrite et le gypse",
      "La fluorite et l'apatite"
    ]
  ],
  [
    "What is the smallest repeating spatial arrangement of atoms that displays the full symmetry of a crystal called?",
    [
      "A unit cell",
      "A coordination polyhedron",
      "A lattice node",
      "A crystal habit"
    ],
    "Comment appelle-t-on le plus petit arrangement spatial répétitif d'atomes qui présente la symétrie complète d'un cristal ?",
    [
      "Une maille élémentaire",
      "Un polyèdre de coordination",
      "Un nœud de réseau",
      "Un habitus cristallin"
    ]
  ],
  [
    "What phenomenon occurs when one mineral replaces another chemically while retaining the external crystal geometry of the original mineral?",
    [
      "Pseudomorphism",
      "Polymorphism",
      "Isomorphism",
      "Epitaxy"
    ],
    "Quel phénomène se produit lorsqu'un minéral en remplace chimiquement un autre tout en conservant la géométrie cristalline externe d'origine ?",
    [
      "Le pseudomorphisme",
      "Le polymorphisme",
      "L'isomorphisme",
      "L'épitaxie"
    ]
  ],
  [
    "What term describes the outward geometric shape or characteristic aggregate appearance that a mineral typically develops as it grows?",
    [
      "Crystal habit",
      "Twinning plane",
      "Cleavage system",
      "Parting plane"
    ],
    "Quel terme décrit la forme géométrique externe ou l'apparence caractéristique d'agrégat qu'un minéral développe lors de sa croissance ?",
    [
      "L'habitus cristallin",
      "Le plan de macle",
      "Le système de clivage",
      "Le plan de partition"
    ]
  ],
  [
    "Which crystal habit is characterized by rounded, grape-like or kidney-shaped hemispherical clusters, commonly seen in malachite and hematite?",
    [
      "Botryoidal",
      "Acicular",
      "Dendritic branching",
      "Lamellar"
    ],
    "Quel habitus cristallin est caractérisé par des amas hémisphériques arrondis en forme de grappe de raisin ou de rein, typiques de la malachite et de l'hématite ?",
    [
      "Botryoïdal",
      "Aciculaire",
      "Dendritique",
      "Lamellaire"
    ]
  ],
  [
    "Which crystal habit consists of slender, needle-like or hair-like crystals, such as those found in rutile inclusions?",
    [
      "Acicular",
      "Tabular prisms",
      "Equant grains",
      "Platy sheets"
    ],
    "Quel habitus cristallin consiste en cristaux effilés en forme d'aiguille ou de cheveu, comme ceux observés dans les inclusions de rutile ?",
    [
      "Aciculaire",
      "Tabulaire",
      "Équidimensionnel",
      "Lamellaire"
    ]
  ],
  [
    "How many fundamental crystal systems exist into which all crystalline minerals are categorized?",
    [
      "Seven crystal systems",
      "Fourteen crystal systems",
      "Six crystal systems",
      "Thirty-two crystal systems"
    ],
    "Combien de systèmes cristallins fondamentaux regroupent l'ensemble des minéraux cristallisés ?",
    [
      "Sept systèmes cristallins",
      "Quatorze systèmes cristallins",
      "Six systèmes cristallins",
      "Trente-deux systèmes cristallins"
    ]
  ],
  [
    "Which crystal system features three mutually perpendicular axes of equal length, giving it the highest degree of symmetry?",
    [
      "The isometric or cubic system",
      "The tetragonal crystal system",
      "The orthorhombic dipyramidal system",
      "The hexagonal prism system"
    ],
    "Quel système cristallin comporte trois axes de même longueur perpendiculaires entre eux, lui conférant le plus haut degré de symétrie ?",
    [
      "Le système cubique ou isométrique",
      "Le système quadratique ou tétragonal",
      "Le système orthorhombique",
      "Le système hexagonal"
    ]
  ],
  [
    "Which famous gemstone crystallizes in the isometric (cubic) system?",
    [
      "Diamond",
      "Emerald",
      "Ruby",
      "Topaz"
    ],
    "Quelle gemme célèbre cristallise dans le système cubique ou isométrique ?",
    [
      "Le diamant",
      "L'émeraude",
      "Le rubis",
      "La topaze"
    ]
  ],
  [
    "In which crystal system do minerals possess three mutually perpendicular axes where two are equal in length and the vertical c-axis is of different length?",
    [
      "The tetragonal system",
      "The monoclinic system",
      "The triclinic system",
      "The trigonal system"
    ],
    "Dans quel système cristallin les minéraux possèdent-ils trois axes perpendiculaires dont deux de même longueur et un axe vertical de longueur différente ?",
    [
      "Le système quadratique ou tétragonal",
      "Le système monoclinique",
      "Le système triclinique",
      "Le système trigonal"
    ]
  ],
  [
    "Which mineral crystallizes in the tetragonal system and is frequently used as a radiometric geochronometer due to its uranium content?",
    [
      "Zircon",
      "Beryl",
      "Corundum",
      "Tourmaline"
    ],
    "Quel minéral cristallise dans le système quadratique et sert fréquemment de géochronomètre radiométrique grâce à son uranium ?",
    [
      "Le zircon",
      "Le béryl",
      "Le corindon",
      "La tourmaline"
    ]
  ],
  [
    "Which crystal system possesses three mutually perpendicular axes that are all unequal in length?",
    [
      "The orthorhombic system",
      "The monoclinic system",
      "The isometric system",
      "The triclinic system"
    ],
    "Quel système cristallin possède trois axes perpendiculaires entre eux qui sont tous de longueurs inégales ?",
    [
      "Le système orthorhombique",
      "Le système monoclinique",
      "Le système isométrique",
      "Le système triclinique"
    ]
  ],
  [
    "Which crystal system has three axes of unequal length with two axes intersecting at ninety degrees and the third inclined at an oblique angle?",
    [
      "The monoclinic system",
      "The triclinic system",
      "The orthorhombic system",
      "The hexagonal system"
    ],
    "Quel système cristallin comporte trois axes de longueurs inégales avec deux axes perpendiculaires et un troisième axe incliné à angle oblique ?",
    [
      "Le système monoclinique",
      "Le système triclinique",
      "Le système orthorhombique",
      "Le système hexagonal"
    ]
  ],
  [
    "Which crystal system exhibits the lowest degree of symmetry, with three axes of unequal length intersecting at three mutually oblique, non-right angles?",
    [
      "The triclinic system",
      "The monoclinic system",
      "The trigonal system",
      "The tetragonal system"
    ],
    "Quel système cristallin présente le plus bas degré de symétrie, avec trois axes inégaux se coupant selon trois angles obliques sans angle droit ?",
    [
      "Le système triclinique",
      "Le système monoclinique",
      "Le système trigonal",
      "Le système quadratique"
    ]
  ],
  [
    "Which popular opaque blue-green phosphate gemstone crystallizes in the triclinic system?",
    [
      "Turquoise",
      "Lapis lazuli",
      "Malachite",
      "Jadeite"
    ],
    "Quelle pierre gemme opaque bleu-vert de la famille des phosphates cristallise dans le système triclinique ?",
    [
      "La turquoise",
      "Le lapis-lazuli",
      "La malachite",
      "La jadéite"
    ]
  ],
  [
    "What is an intergrowth of two or more crystals of the same species sharing specific lattice orientations across a symmetrical boundary called?",
    [
      "A crystal twin",
      "A solid solution",
      "A zoned aggregate",
      "An inclusions cluster"
    ],
    "Comment appelle-t-on l'édifice de plusieurs cristaux d'une même espèce partageant une orientation selon un plan de symétrie défini ?",
    [
      "Une macle cristalline",
      "Une solution solide",
      "Un agrégat zoné",
      "Un groupe d'inclusions"
    ]
  ],
  [
    "Who devised the scratch hardness scale in 1812 that remains standard in mineralogy and gemology?",
    [
      "Friedrich Mohs",
      "James Dwight Dana",
      "René Just Haüy",
      "Norman L. Bowen"
    ],
    "Qui a conçu en 1812 l'échelle de dureté par rayure qui demeure une référence en minéralogie et gemmologie ?",
    [
      "Friedrich Mohs",
      "James Dwight Dana",
      "René Just Haüy",
      "Norman L. Bowen"
    ]
  ],
  [
    "Which mineral defines a hardness of 1 on the Mohs scale, being soft enough to be easily scratched by a human fingernail?",
    [
      "Talc",
      "Gypsum",
      "Calcite",
      "Graphite"
    ],
    "Quel minéral définit la dureté 1 sur l'échelle de Mohs, étant assez tendre pour être rayé par l'ongle humain ?",
    [
      "Le talc",
      "Le gypse",
      "La calcite",
      "Le graphite"
    ]
  ],
  [
    "Which common mineral has a Mohs hardness of 7, serving as a vital threshold because airborne dust particles can scratch softer minerals?",
    [
      "Quartz",
      "Orthoclase feldspar",
      "Topaz",
      "Apatite"
    ],
    "Quel minéral commun a une dureté de 7 sur l'échelle de Mohs, seuil déterminant car les poussières atmosphériques rayent les minéraux plus tendres ?",
    [
      "Le quartz",
      "Le feldspath orthose",
      "La topaze",
      "L'apatite"
    ]
  ],
  [
    "What is the Mohs hardness of corundum, the mineral species that encompasses both ruby and sapphire?",
    [
      "Nine on the Mohs scale",
      "Eight on the Mohs scale",
      "Seven on the Mohs scale",
      "Ten on the Mohs scale"
    ],
    "Quelle est la dureté sur l'échelle de Mohs du corindon, l'espèce minérale qui comprend le rubis et le saphir ?",
    [
      "Neuf sur l'échelle de Mohs",
      "Huit sur l'échelle de Mohs",
      "Sept sur l'échelle de Mohs",
      "Dix sur l'échelle de Mohs"
    ]
  ],
  [
    "What property describes the tendency of a mineral to break smoothly along specific crystallographic planes of structural atomic weakness?",
    [
      "Cleavage",
      "Fracture",
      "Parting",
      "Tenacity"
    ],
    "Quelle propriété décrit la tendance d'un minéral à se fendre nettement selon des plans cristallographiques de faiblesse atomique ?",
    [
      "Le clivage",
      "La fracture",
      "La partition",
      "La ténacité"
    ]
  ],
  [
    "How many planes of perfect octahedral cleavage does diamond possess, allowing gem cutters to cleave rough crystals cleanly?",
    [
      "Four distinct cleavage planes",
      "Two orthogonal cleavage planes",
      "Six dodecahedral cleavage planes",
      "Three rhombohedral cleavage planes"
    ],
    "Combien de plans de clivage octaédrique parfait le diamant possède-t-il, permettant aux tailleurs de fendre les cristaux bruts ?",
    [
      "Quatre plans de clivage distincts",
      "Deux plans de clivage orthogonaux",
      "Six plans de clivage dodécaédriques",
      "Trois plans de clivage rhomboédriques"
    ]
  ],
  [
    "Which sheet silicate mineral exhibits perfect basal cleavage in one direction, allowing it to split into paper-thin, flexible sheets?",
    [
      "Muscovite mica",
      "Tremolite amphibole",
      "Enstatite pyroxene",
      "Kyanite aluminosilicate"
    ],
    "Quel silicate en feuillets possède un clivage basal parfait dans une direction, lui permettant de se séparer en feuilles très minces et flexibles ?",
    [
      "Le mica muscovite",
      "L'amphibole trémolite",
      "Le pyroxène enstatite",
      "Le disthène aluminosilicate"
    ]
  ],
  [
    "What curved, shell-like fracture surface with smooth concentric ridges is typical of quartz, glass, and obsidian when broken?",
    [
      "Conchoidal fracture",
      "Fibrous or splintery fracture",
      "Hackly jagged fracture",
      "Uneven earthy fracture"
    ],
    "Quelle cassure courbe en forme de coquille aux crêtes concentriques lisses est typique du quartz, du verre et de l'obsidienne ?",
    [
      "La cassure conchoïdale",
      "La cassure esquilleuse",
      "La cassure hachée",
      "La cassure terreuse"
    ]
  ],
  [
    "What mineral property describes its resistance to bending, breaking, crushing, or tearing, such as being malleable, sectile, or brittle?",
    [
      "Tenacity",
      "Hardness",
      "Cleavage",
      "Cohesion"
    ],
    "Quelle propriété minérale décrit la résistance à la flexion, à la rupture ou à l'écrasement, comme le fait d'être malléable ou cassant ?",
    [
      "La ténacité",
      "La dureté",
      "Le clivage",
      "La cohésion"
    ]
  ],
  [
    "Which native metal exhibits exceptional malleability and ductility, allowing a single gram to be beaten into a sheet covering nearly one square metre?",
    [
      "Native gold",
      "Native copper",
      "Native iron",
      "Native platinum"
    ],
    "Quel métal natif présente une malléabilité et une ductilité exceptionnelles, permettant d'étirer un seul gramme en une feuille d'environ un mètre carré ?",
    [
      "L'or natif",
      "Le cuivre natif",
      "Le fer natif",
      "Le platine natif"
    ]
  ],
  [
    "What is the streak of a mineral in diagnostic testing?",
    [
      "The color of its finely powdered residue when rubbed across an unglazed porcelain plate",
      "The play of surface colors produced by light interference along thin internal cracks",
      "The trail of luminescence emitted when the mineral is exposed to shortwave ultraviolet light",
      "The change in body color observed when viewed under polarized transmitted light"
    ],
    "Qu'est-ce que le trait d'un minéral en analyse diagnostique ?",
    [
      "La couleur de sa poudre fine frottée sur une plaque de porcelaine non émaillée",
      "Le jeu de couleurs de surface produit par interférence lumineuse dans des fissures internes",
      "La traînée de luminescence émise lorsque le minéral est exposé aux ultraviolets courts",
      "Le changement de teinte observé lors d'un examen en lumière transmise polarisée"
    ]
  ],
  [
    "Although pyrite is brassy yellow in color, what distinctive streak color does it leave on an unglazed porcelain streak plate?",
    [
      "Greenish-black to brownish-black",
      "Bright metallic brassy yellow",
      "Chalky white to pale gray",
      "Deep reddish-brown to dark brown"
    ],
    "Bien que la pyrite soit jaune laiton, quelle couleur distinctive de trait laisse-t-elle sur une plaque de porcelaine ?",
    [
      "Noir verdâtre à noir brunâtre",
      "Jaune doré métallique éclatant",
      "Blanc crayeux pur",
      "Brun rougeâtre profond"
    ]
  ],
  [
    "Which iron oxide mineral, often appearing silvery-black or metallic in specular form, always yields a diagnostic reddish-brown streak?",
    [
      "Hematite",
      "Magnetite",
      "Goethite",
      "Ilmenite"
    ],
    "Quel minéral d'oxyde de fer, souvent noir argenté ou métallique à l'état spéculaire, donne toujours un trait brun rougeâtre diagnostique ?",
    [
      "L'hématite",
      "La magnétite",
      "La goethite",
      "L'ilménite"
    ]
  ],
  [
    "Which type of luster describes minerals that shine with the brilliant, fiery optical reflection characteristic of diamond?",
    [
      "Adamantine luster",
      "Vitreous luster",
      "Resinous luster",
      "Pearly luster"
    ],
    "Quel type d'éclat décrit les minéraux qui brillent d'un reflet optique éclatant et vif caractéristique du diamant ?",
    [
      "L'éclat adamantin",
      "L'éclat vitreux",
      "L'éclat résineux",
      "L'éclat nacré"
    ]
  ],
  [
    "What is the most common luster among rock-forming silicate minerals, resembling the reflective sheen of broken glass?",
    [
      "Vitreous luster",
      "Submetallic or earthy luster",
      "Silky fibrous luster",
      "Greasy or waxy luster"
    ],
    "Quel est l'éclat le plus commun parmi les silicates formant les roches, rappelant le reflet du verre brisé ?",
    [
      "L'éclat vitreux",
      "L'éclat terreux",
      "L'éclat soyeux",
      "L'éclat cireux"
    ]
  ],
  [
    "What optical phenomenon is famously demonstrated by clear crystals of Iceland spar (optical calcite), producing a doubled image of text viewed through it?",
    [
      "Strong birefringence or double refraction",
      "Anomalous dispersion of spectral colors",
      "Total internal reflection across facets",
      "Surface asterism caused by silk inclusions"
    ],
    "Quel phénomène optique est illustré par les cristaux transparents de spat d'Islande (calcite optique), dédoublant un texte vu à travers ?",
    [
      "Une forte biréfringence ou double réfraction",
      "Une dispersion chromatique anomale",
      "Une réflexion totale interne",
      "Un astérisme de surface causé par des inclusions"
    ]
  ],
  [
    "Which mineral property is determined by comparing the weight of a mineral specimen in air to its weight when suspended in distilled water?",
    [
      "Specific gravity",
      "Refractive index",
      "Relative hardness",
      "Optical dispersion"
    ],
    "Quelle propriété minérale est déterminée en comparant le poids d'un échantillon dans l'air à son poids immergé dans l'eau distillée ?",
    [
      "La densité relative ou gravité spécifique",
      "L'indice de réfraction",
      "La dureté relative",
      "La dispersion optique"
    ]
  ],
  [
    "What is the phenomenon where a mineral absorbs invisible ultraviolet radiation and re-emits it as visible light of a longer wavelength?",
    [
      "Fluorescence",
      "Phosphorescence",
      "Thermoluminescence",
      "Triboluminescence"
    ],
    "Quel phénomène se produit lorsqu'un minéral absorbe des ultraviolets invisibles et les réémet sous forme de lumière visible de plus grande longueur d'onde ?",
    [
      "La fluorescence",
      "La phosphorescence",
      "La thermoluminescence",
      "La triboluminescence"
    ]
  ],
  [
    "Which halide mineral gave its name to the optical phenomenon of fluorescence due to its vivid blue glow under UV light?",
    [
      "Fluorite",
      "Halite",
      "Sylvite",
      "Cryolite"
    ],
    "Quel minéral d'halogénure a donné son nom au phénomène de fluorescence en raison de sa lueur bleue sous lumière ultraviolette ?",
    [
      "La fluorite",
      "La halite",
      "La sylvine",
      "La cryolite"
    ]
  ],
  [
    "What optical property describes a mineral's ability to separate white light into its spectral component colors, creating the 'fire' seen in faceted gems?",
    [
      "Dispersion",
      "Birefringence",
      "Pleochroism",
      "Polarization"
    ],
    "Quelle propriété optique décrit la capacité d'un minéral à décomposer la lumière blanche en ses couleurs spectrales, créant les « feux » des gemmes ?",
    [
      "La dispersion",
      "La biréfringence",
      "Le pléochroïsme",
      "La polarisation"
    ]
  ],
  [
    "What fundamental building block forms the structural framework of all silicate minerals?",
    [
      "A silicon-oxygen tetrahedron with one silicon cation surrounded by four oxygen anions",
      "A silicon-oxygen octahedron with one silicon cation surrounded by six oxygen anions",
      "A planar triangular unit composed of one silicon cation linked to three oxygen atoms",
      "A cubic cage composed of alternating silicon and oxygen atoms in equal proportions"
    ],
    "Quel édifice structural fondamental constitue la base de tous les minéraux silicatés ?",
    [
      "Un tétraèdre silicium-oxygène formé d'un cation silicium entouré de quatre anions oxygène",
      "Un octaèdre silicium-oxygène formé d'un cation silicium entouré de six anions oxygène",
      "Une unité triangulaire plane composée d'un cation silicium lié à trois atomes d'oxygène",
      "Une cage cubique composée d'atomes alternés de silicium et d'oxygène en proportions égales"
    ]
  ],
  [
    "Which silicate subclass, also known as orthosilicates, consists of completely isolated SiO4 tetrahedra bonded only by interstitial metal cations?",
    [
      "Nesosilicates",
      "Sorosilicates",
      "Cyclosilicates",
      "Inosilicates"
    ],
    "Quelle sous-classe de silicates, également appelée orthosilicates, consiste en tétraèdres de SiO4 isolés liés uniquement par des cations métalliques ?",
    [
      "Les nésosilicates",
      "Les sorosilicates",
      "Les cyclosilicates",
      "Les inosilicates"
    ]
  ],
  [
    "Which pair of minerals belongs to the nesosilicate (isolated tetrahedra) subclass?",
    [
      "Olivine and garnet",
      "Beryl and tourmaline",
      "Augite and hornblende",
      "Quartz and orthoclase"
    ],
    "Quelle paire de minéraux appartient à la sous-classe des nésosilicates à tétraèdres isolés ?",
    [
      "L'olivine et le grenat",
      "Le béryl et la tourmaline",
      "L'augite et la hornblende",
      "Le quartz et l'orthose"
    ]
  ],
  [
    "Which silicate subclass features paired silica tetrahedra sharing a single bridging oxygen atom, with an Si2O7 structural unit?",
    [
      "Sorosilicates",
      "Phyllosilicates",
      "Tectosilicates",
      "Inosilicates"
    ],
    "Quelle sous-classe de silicates présente des tétraèdres associés par paires partageant un atome d'oxygène pontant avec un motif Si2O7 ?",
    [
      "Les sorosilicates",
      "Les phyllosilicates",
      "Les tectosilicates",
      "Les inosilicates"
    ]
  ],
  [
    "Which silicate subclass consists of closed ring structures of three, four, or six tetrahedra sharing two oxygen atoms per tetrahedron?",
    [
      "Cyclosilicates",
      "Nesosilicates",
      "Phyllosilicates",
      "Tectosilicates"
    ],
    "Quelle sous-classe de silicates est formée d'anneaux fermés de trois, quatre ou six tétraèdres partageant chacun deux oxygènes ?",
    [
      "Les cyclosilicates",
      "Les nésosilicates",
      "Les phyllosilicates",
      "Les tectosilicates"
    ]
  ],
  [
    "Which precious gemstone species, boasting six-membered silica rings with chemical formula Be3Al2Si6O18, is a classic cyclosilicate?",
    [
      "Beryl",
      "Spinel",
      "Chrysoberyl",
      "Topaz"
    ],
    "Quelle espèce de gemme précieuse, possédant des anneaux de silice à six membres et de formule Be3Al2Si6O18, est un cyclosilicate classique ?",
    [
      "Le béryl",
      "Le spinelle",
      "Le chrysobéryl",
      "La topaze"
    ]
  ],
  [
    "How do pyroxenes and amphiboles differ structurally within the inosilicate (chain silicate) subclass?",
    [
      "Pyroxenes are single-chain silicates while amphiboles are double-chain silicates",
      "Pyroxenes are ring silicates while amphiboles form continuous three-dimensional frameworks",
      "Pyroxenes contain sheet layers while amphiboles consist of isolated tetrahedra",
      "Pyroxenes are hydrated silicates while amphiboles are strictly anhydrous silicates"
    ],
    "En quoi les pyroxènes et les amphiboles diffèrent-ils structuralement au sein des inosilicates ou silicates en chaîne ?",
    [
      "Les pyroxènes sont des silicates à chaîne simple tandis que les amphiboles sont à chaîne double",
      "Les pyroxènes sont des silicates en anneaux tandis que les amphiboles forment des réseaux tridimensionnels",
      "Les pyroxènes contiennent des feuillets tandis que les amphiboles sont constitués de tétraèdres isolés",
      "Les pyroxènes sont des silicates hydratés tandis que les amphiboles sont strictement anhydres"
    ]
  ],
  [
    "Which silicate subclass features continuous two-dimensional sheets of tetrahedra sharing three bridging oxygens, imparting basal cleavage?",
    [
      "Phyllosilicates",
      "Tectosilicates",
      "Sorosilicates",
      "Nesosilicates"
    ],
    "Quelle sous-classe de silicates présente des feuillets bidimensionnels de tétraèdres partageant trois oxygènes pontants, conférant un clivage basal ?",
    [
      "Les phyllosilicates",
      "Les tectosilicates",
      "Les sorosilicates",
      "Les nésosilicates"
    ]
  ],
  [
    "Which mineral group represents tectosilicates, where every single oxygen atom is shared between adjacent tetrahedra in a 3D framework?",
    [
      "Feldspars and quartz",
      "Micas and chlorites",
      "Pyroxenes and olivines",
      "Garnets and epidotes"
    ],
    "Quel groupe minéral représente les tectosilicates, où chaque atome d'oxygène est partagé entre tétraèdres adjacents dans un réseau 3D ?",
    [
      "Les feldspaths et le quartz",
      "Les micas et les chlorites",
      "Les pyroxènes et les olivines",
      "Les grenats et les épidotes"
    ]
  ],
  [
    "Which mineral family is the most abundant group in the Earth's continental crust, comprising over fifty percent of its total volume?",
    [
      "The feldspar family",
      "The quartz family",
      "The pyroxene family",
      "The carbonate family"
    ],
    "Quelle famille de minéraux est la plus abondante dans la croûte continentale terrestre, représentant plus de cinquante pour cent de son volume ?",
    [
      "La famille des feldspaths",
      "La famille du quartz",
      "La famille des pyroxènes",
      "La famille des carbonates"
    ]
  ],
  [
    "To which non-silicate mineral class do both ruby and sapphire belong chemically?",
    [
      "The oxide class",
      "The silicate class",
      "The carbonate class",
      "The aluminate class"
    ],
    "À quelle classe minérale non silicatée le rubis et le saphir appartiennent-ils chimiquement ?",
    [
      "La classe des oxydes",
      "La classe des silicates",
      "La classe des carbonates",
      "La classe des aluminates"
    ]
  ],
  [
    "What is the primary chemical formula of the oxide mineral corundum?",
    [
      "Al2O3",
      "SiO2",
      "BeAl2O4",
      "MgAl2O4"
    ],
    "Quelle est la formule chimique principale du minéral d'oxyde corindon ?",
    [
      "Al2O3",
      "SiO2",
      "BeAl2O4",
      "MgAl2O4"
    ]
  ],
  [
    "Which vibrant green copper carbonate hydroxide mineral has been prized as an ornamental stone and pigment since antiquity?",
    [
      "Malachite",
      "Azurite",
      "Chrysocolla",
      "Dioptase"
    ],
    "Quel minéral de carbonate de cuivre basique d'un vert éclatant est apprécié comme pierre ornementale et pigment depuis l'Antiquité ?",
    [
      "La malachite",
      "L'azurite",
      "La chrysocolle",
      "Le dioptase"
    ]
  ],
  [
    "Which deep blue carbonate mineral frequently occurs alongside green malachite in oxidized copper ore deposits?",
    [
      "Azurite",
      "Lapis lazuli",
      "Sodalite",
      "Dumortierite"
    ],
    "Quel minéral de carbonate bleu profond se rencontre fréquemment aux côtés de la malachite verte dans les zones d'oxydation du cuivre ?",
    [
      "L'azurite",
      "Le lapis-lazuli",
      "La sodalite",
      "La dumortiérite"
    ]
  ],
  [
    "What is the common name for iron disulfide (FeS2), a sulfide mineral famous for its brassy metallic luster that led to it being called fool's gold?",
    [
      "Pyrite",
      "Chalcopyrite",
      "Pyrrhotite",
      "Marcasite"
    ],
    "Quel est le nom commun du disulfure de fer (FeS2), minéral sulfuré à l'éclat métallique jaune laiton surnommé « l'or des fous » ?",
    [
      "La pyrite",
      "La chalcopyrite",
      "La pyrrhotite",
      "La marcassite"
    ]
  ],
  [
    "Which lead sulfide mineral crystallizes in metallic silver cubes with perfect cubic cleavage and serves as the world's primary ore of lead?",
    [
      "Galena",
      "Sphalerite",
      "Cinnabar",
      "Stibnite"
    ],
    "Quel sulfure de plomb cristallise en cubes gris métallique à clivage cubique parfait et constitue le principal minerai de plomb ?",
    [
      "La galène",
      "La sphalérite",
      "Le cinabre",
      "La stibine"
    ]
  ],
  [
    "Which sulfate mineral occurs as both fine-grained alabaster and giant transparent crystals known as selenite?",
    [
      "Gypsum",
      "Barite",
      "Celestine",
      "Anhydrite"
    ],
    "Quel minéral sulfaté se présente aussi bien sous forme d'albâtre à grain fin que de grands cristaux transparents appelés sélénite ?",
    [
      "Le gypse",
      "La barytine",
      "La célestine",
      "L'anhydrite"
    ]
  ],
  [
    "What is the mineralogical name for ordinary table salt, a halide mineral that crystallizes in perfect cubes with a salty taste?",
    [
      "Halite",
      "Sylvite",
      "Fluorite",
      "Carnallite"
    ],
    "Quel est le nom minéralogique du sel de table, un halogénure qui cristallise en cubes parfaits au goût salé ?",
    [
      "La halite",
      "La sylvine",
      "La fluorite",
      "La carnallite"
    ]
  ],
  [
    "Which red mercury sulfide mineral (HgS) was historically ground to produce the vivid artistic pigment vermilion?",
    [
      "Cinnabar",
      "Realgar",
      "Crocoite",
      "Cuprite"
    ],
    "Quel sulfure de mercure rouge (HgS) était traditionnellement broyé pour fabriquer le pigment vermillon ?",
    [
      "Le cinabre",
      "Le réalgar",
      "La crocoïte",
      "La cuprite"
    ]
  ],
  [
    "Which magnesium-aluminium oxide gemstone (MgAl2O4) was historically confused with ruby, as in the famous Black Prince's Ruby in the British Crown Jewels?",
    [
      "Spinel",
      "Chrysoberyl",
      "Tourmaline",
      "Garnet"
    ],
    "Quelle gemme d'oxyde de magnésium et d'aluminium (MgAl2O4) a longtemps été confondue avec le rubis, comme le « Rubis du Prince Noir » des joyaux de la Couronne ?",
    [
      "Le spinelle",
      "Le chrysobéryl",
      "La tourmaline",
      "Le grenat"
    ]
  ],
  [
    "What is a pegmatite in igneous geology?",
    [
      "An intrusive igneous rock with exceptionally large interlocking crystals formed during late-stage magma cooling",
      "A volcanic pyroclastic rock formed by explosive gaseous eruptions at the surface",
      "A fine-grained basaltic rock that cools rapidly upon contact with seawater on the ocean floor",
      "A dense ultramafic mantle rock composed almost entirely of olivine and pyroxene"
    ],
    "Qu'est-ce qu'une pegmatite en géologie magmatique ?",
    [
      "Une roche magmatique intrusive à très grands cristaux imbriqués formée lors du refroidissement tardif d'un magma",
      "Une roche pyroclastique volcanique formée par des éruptions gazeuses explosives en surface",
      "Une roche basaltique à grain fin qui refroidit rapidement au contact de l'eau sur le plancher océanique",
      "Une roche mantellique ultramafique dense composée presque exclusivement d'olivine et de pyroxène"
    ]
  ],
  [
    "Why do giant, gem-quality crystals of beryl, tourmaline, and spodumene concentrate within granitic pegmatites?",
    [
      "Water-rich residual melts lower viscosity and concentrate incompatible rare elements like lithium, beryllium, and boron",
      "Extreme hydrostatic pressures compress standard rock-forming elements into dense gem lattices",
      "High-temperature shock waves trigger rapid simultaneous crystallization across the entire magma chamber",
      "Continuous tectonic shearing dissolves common feldspars while precipitating refractory silicate minerals"
    ],
    "Pourquoi de grands cristaux gemmes de béryl, tourmaline et spodumène se concentrent-ils dans les pegmatites granitiques ?",
    [
      "Des bains résiduels riches en eau réduisent la viscosité et concentrent des éléments incompatibles comme le lithium, le béryllium et le bore",
      "Des pressions hydrostatiques extrêmes compriment les minéraux courants en réseaux cristallins très denses",
      "Des ondes de choc à haute température déclenchent une cristallisation simultanée dans toute la chambre magmatique",
      "Un cisaillement tectonique continu dissout les feldspaths communs tout en précipitant les silicates réfractaires"
    ]
  ],
  [
    "What is the pink-to-violet gem variety of the pyroxene mineral spodumene, first discovered in California in 1902?",
    [
      "Kunzite",
      "Hiddenite",
      "Morganite",
      "Tanzanite"
    ],
    "Quelle est la variété gemme rose à violette du pyroxène spodumène, découverte en Californie en 1902 ?",
    [
      "La kunzite",
      "L'hiddenite",
      "La morganite",
      "La tanzanite"
    ]
  ],
  [
    "Which green gem variety of spodumene is colored by chromium trace elements?",
    [
      "Hiddenite",
      "Kunzite",
      "Chrome diopside",
      "Peridot"
    ],
    "Quelle variété gemme verte de spodumène doit sa couleur à des traces de chrome ?",
    [
      "L'hiddenite",
      "La kunzite",
      "Le diopside",
      "Le péridot"
    ]
  ],
  [
    "What mineral group, prized in pegmatites, displays extreme chemical complexity and commonly exhibits dramatic concentric color zoning, as in 'watermelon' crystals?",
    [
      "Tourmaline",
      "Beryl",
      "Topaz",
      "Spodumene"
    ],
    "Quel groupe minéral des pegmatites présente une extrême complexité chimique et offre souvent une zonation concentrique spectaculaire dite « melon d'eau » ?",
    [
      "La tourmaline",
      "Le béryl",
      "La topaze",
      "Le spodumène"
    ]
  ],
  [
    "What neon-blue, copper-bearing variety of tourmaline, discovered in Brazil in 1989, commands some of the highest per-carat prices in gemology?",
    [
      "Paraíba tourmaline",
      "Rubellite",
      "Indicolite",
      "Dravite"
    ],
    "Quelle variété de tourmaline bleu néon cuprifère, découverte au Brésil en 1989, atteint des prix record au carat en gemmologie ?",
    [
      "La tourmaline Paraíba",
      "La rubellite",
      "L'indicolite",
      "La dravite"
    ]
  ],
  [
    "Which silicate gemstone species commonly forms rich yellow, orange, or imperial reddish crystals in pegmatites and has a Mohs hardness of 8?",
    [
      "Topaz",
      "Spessartine",
      "Heliodor",
      "Chrysoberyl"
    ],
    "Quelle espèce de gemme silicatée forme couramment de riches cristaux jaunes, orangés ou impériaux dans les pegmatites et a une dureté de 8 ?",
    [
      "La topaze",
      "La spessartine",
      "L'héliodore",
      "Le chrysobéryl"
    ]
  ],
  [
    "What geological term describes fluid-filled cavities or pockets inside pegmatites where well-terminated crystals grow unimpeded into open space?",
    [
      "Miarolitic cavities or pockets",
      "Vesicles of scoria",
      "Amygdules of basalt",
      "Xenoliths of peridotite"
    ],
    "Quel terme géologique désigne les poches ou cavités remplies de fluide dans les pegmatites où les cristaux terminés croissent librement ?",
    [
      "Les cavités ou poches miarolitiques",
      "Les vésicules de scorie",
      "Les amygdales de basalte",
      "Les xénolithes de péridotite"
    ]
  ],
  [
    "What beryllium aluminate mineral (BeAl2O4), distinct from beryl, forms exceptionally hard gemstones including cat's-eye and alexandrite?",
    [
      "Chrysoberyl",
      "Phenakite",
      "Euclase",
      "Taaffeite"
    ],
    "Quel minéral d'aluminate de béryllium (BeAl2O4), distinct du béryl, forme des gemmes très dures dont l'œil-de-chat et l'alexandrite ?",
    [
      "Le chrysobéryl",
      "La phénakite",
      "L'euclase",
      "La taafféite"
    ]
  ],
  [
    "Which variety of tourmaline is celebrated for its deep pink-to-ruby-red coloration caused by manganese?",
    [
      "Rubellite",
      "Verdelite",
      "Schorl",
      "Achroite"
    ],
    "Quelle variété de tourmaline est réputée pour sa coloration rose foncé à rouge rubis due au manganèse ?",
    [
      "La rubellite",
      "La verdélite",
      "Le schorl",
      "L'achroïte"
    ]
  ],
  [
    "At what minimum depth beneath continental cratonic roots are natural diamonds synthesized under high pressures and temperatures?",
    [
      "At depths of about one hundred and fifty kilometres or more",
      "At depths of about twenty to thirty kilometres in the upper crust",
      "At depths of about five kilometres within granitic magma chambers",
      "At depths of about seventy kilometres beneath mid-ocean spreading ridges"
    ],
    "À quelle profondeur minimale sous les racines des cratons continentaux les diamants naturels se forment-ils à haute pression et haute température ?",
    [
      "À des profondeurs d'environ cent cinquante kilomètres ou plus",
      "À des profondeurs d'environ vingt à trente kilomètres dans la croûte supérieure",
      "À des profondeurs d'environ cinq kilomètres dans les chambres magmatiques granitiques",
      "À des profondeurs d'environ soixante-dix kilomètres sous les dorsales médio-océaniques"
    ]
  ],
  [
    "What type of volcanic conduit rapidly transports diamonds from the upper mantle to the Earth's surface before they can invert into graphite?",
    [
      "Kimberlite pipes",
      "Basaltic lava tubes",
      "Andesitic stratovolcano vents",
      "Rhyolitic caldera fractures"
    ],
    "Quel type de conduit volcanique transporte rapidement les diamants du manteau supérieur vers la surface avant qu'ils ne se transforment en graphite ?",
    [
      "Les cheminées de kimberlite",
      "Les tunnels de lave basaltique",
      "Les cheminées de stratovolcans andésitiques",
      "Les fractures de caldeira rhyolitique"
    ]
  ],
  [
    "Why must kimberlite magma ascend at supersonic or near-supersonic speeds to deliver intact gem diamonds to the upper crust?",
    [
      "To prevent the metastable diamond carbon lattice from graphitizing under lower pressures at high temperatures",
      "To prevent diamond crystals from dissolving completely into water vapor in the atmosphere",
      "To prevent oxygen gas from burning diamonds into carbon dioxide inside the volcanic plume",
      "To prevent mechanical crushing caused by tectonic collisions along the continental margin"
    ],
    "Pourquoi le magma de kimberlite doit-il remonter à une vitesse proche du mur du son pour préserver les cristaux de diamant ?",
    [
      "Pour empêcher le réseau de carbone métastable du diamant de se graphitiser à basse pression et haute température",
      "Pour empêcher les cristaux de diamant de se dissoudre complètement dans la vapeur d'eau atmosphérique",
      "Pour empêcher l'oxygène gazeux de consumer les diamants en dioxyde de carbone dans le panache",
      "Pour empêcher le broyage mécanique provoqué par les collisions tectoniques le long de la marge"
    ]
  ],
  [
    "What are old, thick, and mechanically stable portions of continental lithosphere beneath which diamond-bearing mantle keels reside called?",
    [
      "Cratons",
      "Orogens",
      "Rift valleys",
      "Accretionary prisms"
    ],
    "Comment appelle-t-on les fragments anciens, épais et stables de la lithosphère continentale sous lesquels s'étendent les racines diamantifères du manteau ?",
    [
      "Les cratons",
      "Les orogènes",
      "Les rifts continentaux",
      "Les prismes d'accrétion"
    ]
  ],
  [
    "What is the geological term for fragments of foreign upper mantle rock, such as peridotite or eclogite, carried up inside kimberlite magma?",
    [
      "Xenoliths",
      "Phenocrysts",
      "Porphyroblasts",
      "Amygdules"
    ],
    "Quel terme géologique désigne les fragments de roche étrangère du manteau supérieur, comme la péridotite ou l'éclogite, transportés par la kimberlite ?",
    [
      "Les xénolithes",
      "Les phénocristaux",
      "Les porphyroblastes",
      "Les amygdales"
    ]
  ],
  [
    "Besides kimberlite, which other potassic volcanic rock pipe is renowned for hosting commercial diamond deposits, such as the Argyle mine in Australia?",
    [
      "Lamproite",
      "Carbonatite",
      "Komatiite",
      "Basanite"
    ],
    "Outre la kimberlite, quelle roche volcanique potassique est réputée pour héberger des gisements de diamant, comme la mine d'Argyle en Australie ?",
    [
      "La lamproïte",
      "La carbonatite",
      "La komatiite",
      "La basanite"
    ]
  ],
  [
    "Which trace element impurity substitutes into the diamond lattice to produce vivid yellow 'canary' diamonds?",
    [
      "Nitrogen",
      "Boron",
      "Hydrogen",
      "Phosphorus"
    ],
    "Quel élément trace en impureté se substitue dans le réseau du diamant pour produire des diamants jaune vif dits « canari » ?",
    [
      "L'azote",
      "Le bore",
      "L'hydrogène",
      "Le phosphore"
    ]
  ],
  [
    "Which trace element impurity imparts an electric blue color to diamonds and makes them type IIb semiconductors, as exemplified by the Hope Diamond?",
    [
      "Boron",
      "Cobalt",
      "Nickel",
      "Vanadium"
    ],
    "Quel élément trace confère une couleur bleu électrique aux diamants et en fait des semi-conducteurs de type IIb, à l'exemple du diamant Hope ?",
    [
      "Le bore",
      "Le cobalt",
      "Le nickel",
      "Le vanadium"
    ]
  ],
  [
    "Which high-pressure polymorph of silica, found in meteorite impact craters, proves extreme shock pressures alongside microdiamonds?",
    [
      "Stishovite",
      "Tridymite",
      "Cristobalite",
      "Chalcedony"
    ],
    "Quel polymorphe de silice de très haute pression, trouvé dans les cratères météoritiques, atteste de pressions de choc extrêmes aux côtés de microdiamants ?",
    [
      "La stishovite",
      "La tridymite",
      "La cristobalite",
      "La calcédoine"
    ]
  ],
  [
    "What is carbonado, also known as black diamond?",
    [
      "A porous, polycrystalline aggregate of diamond, graphite, and amorphous carbon found in alluvial deposits",
      "A single large cubic diamond crystal heavily fractured and irradiated in industrial reactors",
      "A synthetic diamond produced exclusively by chemical vapor deposition techniques",
      "A pseudomorph of coal replaced by microcrystalline quartz inside sedimentary basins"
    ],
    "Qu'est-ce que le carbonado, également appelé diamant noir ?",
    [
      "Un agrégat polycristallin poreux de diamant, de graphite et de carbone amorphe trouvé en alluvions",
      "Un grand cristal de diamant cubique lourdement fracturé et irradié dans des réacteurs industriels",
      "Un diamant synthétique produit exclusivement par des techniques de dépôt chimique en phase vapeur",
      "Un pseudomorphe de charbon remplacé par du quartz microcristallin dans des bassins sédimentaires"
    ]
  ],
  [
    "What unique geological situation allows world-famous emeralds to form in the hydrothermal veins of Muzo and Chivor in Colombia?",
    [
      "Hydrothermal brines leach beryllium from sedimentary shales and react with chromium-rich black organic shales",
      "Granitic pegmatite magmas intrude directly into chromium-bearing ultramafic serpentinite rocks",
      "Regional metamorphic heating of basaltic ocean crust drives emerald crystallization along shear zones",
      "Deep mantle kimberlite diatremes explosively shatter beryl-bearing dolomitic limestones"
    ],
    "Quelle situation géologique unique permet aux émeraudes réputées de Muzo et Chivor en Colombie de se former dans des veines hydrothermales ?",
    [
      "Des saumures hydrothermales lessivent le béryllium de schistes et réagissent avec des schistes noirs organiques riches en chrome",
      "Des magmas de pegmatite granitique pénètrent directement dans des serpentinites ultramafiques riches en chrome",
      "Le réchauffement métamorphique régional de la croûte basaltique engendre l'émeraude dans des zones de cisaillement",
      "Des cheminées de kimberlite mantelliques pulvérisent des calcaires dolomitiques riches en béryl"
    ]
  ],
  [
    "Under what metamorphic conditions do gem-quality rubies form in the famed Mogok Stone Tract of Myanmar?",
    [
      "Contact and regional metamorphism of clay-bearing dolomitic limestones into marbles poor in silica",
      "Hydrothermal alteration of granitic batholiths during late-stage pegmatite crystallization",
      "High-pressure subduction of oceanic pelagic sediments into blueschist and eclogite facies",
      "Rapid surface precipitation from alkaline thermal geysers in active volcanic fields"
    ],
    "Dans quelles conditions métamorphiques les rubis réputés de Mogok au Myanmar se forment-ils ?",
    [
      "Le métamorphisme de contact et régional de calcaires dolomitiques argileux en marbres pauvres en silice",
      "L'altération hydrothermale de batholites granitiques lors de la cristallisation tardive des pegmatites",
      "La subduction à haute pression de sédiments océaniques pélagiques dans le faciès des schistes bleus et éclogites",
      "La précipitation rapide en surface issue de geysers thermaux alcalins dans des zones volcaniques actives"
    ]
  ],
  [
    "Which trichroic blue-violet zoisite gemstone was discovered in 1967 in the Merelani Hills of Tanzania in metamorphic graphite-gneiss beds?",
    [
      "Tanzanite",
      "Tsavorite",
      "Benitoite",
      "Lazulite"
    ],
    "Quelle gemme de zoïsite bleu-violette trichroïque a été découverte en 1967 dans les collines de Merelani en Tanzanie au sein de gneiss à graphite ?",
    [
      "La tanzanite",
      "La tsavorite",
      "La bénitoïte",
      "La lazulite"
    ]
  ],
  [
    "Which vivid green grossular garnet variety was discovered in East Africa and is colored by chromium and vanadium?",
    [
      "Tsavorite",
      "Demantoid",
      "Uvarovite",
      "Spessartine"
    ],
    "Quelle variété de grenat grossulaire d'un vert intense a été découverte en Afrique de l'Est et doit sa couleur au chrome et au vanadium ?",
    [
      "La tsavorite",
      "Le démantoïde",
      "L'uvarovite",
      "La spessartine"
    ]
  ],
  [
    "What secondary geological deposit forms when weather-resistant, dense gem minerals erode from parent rocks and concentrate in riverbeds?",
    [
      "A placer or alluvial gravel deposit",
      "An epigenetic hydrothermal vein network",
      "A stratiform sedimentary evaporite deposit",
      "A contact metamorphic skarn zone"
    ],
    "Quel gisement géologique secondaire se forme lorsque des minéraux gemmes denses et résistants s'érodent et se concentrent dans les lits de rivières ?",
    [
      "Un gisement alluvionnaire ou placer",
      "Un réseau de veines hydrothermales",
      "Un gisement d'évaporite stratiforme",
      "Un skarn de métamorphisme de contact"
    ]
  ],
  [
    "Why do gems such as corundum, zircon, topaz, and chrysoberyl frequently accumulate together in alluvial placer gravels?",
    [
      "They possess both high chemical resistance to weathering and elevated specific gravity",
      "They are naturally buoyant and float downstream until caught in slow-moving lake deltas",
      "They dissolve in acidic river waters and recrystallize spontaneously on sand bars",
      "They form exclusively through chemical precipitation from warm river sediment waters"
    ],
    "Pourquoi des gemmes telles que le corindon, le zircon, la topaze et le chrysobéryl s'accumulent-elles souvent dans les graviers alluvionnaires ?",
    [
      "Ils possèdent à la fois une grande résistance chimique à l'altération et une densité relative élevée",
      "Ils sont naturellement légers et flottent vers l'aval jusqu'à se déposer dans les deltas lacustres",
      "Ils se dissolvent dans les eaux acides des cours d'eau puis recristallisent spontanément sur les bancs",
      "Ils se forment exclusivement par précipitation chimique à partir des eaux des sédiments fluviaux"
    ]
  ],
  [
    "How does precious opal form in sedimentary environments such as the Great Artesian Basin of Coober Pedy, Australia?",
    [
      "Silica-rich groundwater seeps into fissures and cavities, slowly depositing regular arrays of sub-microscopic spheres",
      "Deep pegmatitic fluids boil rapidly in subterranean caverns, leaving behind crystalline quartz coatings",
      "Volcanic ash beds are fused by metamorphic contact heat from basaltic dykes into amorphous glass",
      "Microscopic marine radiolarians and diatoms are compressed under glacial ice sheets into dense silicate gel"
    ],
    "Comment l'opale noble se forme-t-elle dans des bassins sédimentaires comme celui de Coober Pedy en Australie ?",
    [
      "Des eaux souterraines riches en silice s'infiltrent dans des cavités et déposent des empilements réguliers de sphères sub-microscopiques",
      "Des fluides de pegmatite profonds entrent en ébullition et laissent des revêtements de quartz cristallisé",
      "Des lits de cendres volcaniques sont vitrifiés par la chaleur de dykes basaltiques en verre amorphe",
      "Des radiolaires et diatomées marins microscopiques sont comprimés sous des glaciers en gel de silice"
    ]
  ],
  [
    "What is the physical cause of the vivid play-of-color in precious opal?",
    [
      "Diffraction of visible light passing through regularly packed sub-microscopic silica spheres",
      "Light interference between thin layers of twinning planes within the potassium feldspar lattice",
      "Scattering of light by randomly dispersed needle-like rutile inclusions throughout the gem",
      "Surface reflection from microscopic air bubbles trapped during volcanic cooling"
    ],
    "Quelle est la cause physique du jeu de couleurs spectaculaire de l'opale noble ?",
    [
      "La diffraction de la lumière visible traversant des empilements réguliers de sphères de silice sub-microscopiques",
      "L'interférence de la lumière entre les fines lamelles de macles du réseau de feldspath potassique",
      "La diffusion de la lumière par des aiguilles de rutile orientées de façon aléatoire dans la gemme",
      "La réflexion en surface causée par des bulles d'air microscopiques piégées lors du refroidissement"
    ]
  ],
  [
    "What calcium-silicate contact metamorphic rock, formed where magma intrudes carbonate rock, often hosts garnets, diopside, and idocrase?",
    [
      "A skarn",
      "A pegmatite",
      "A greisen",
      "A kimberlite"
    ],
    "Quelle roche métamorphique de contact calco-silicatée, formée lors de l'intrusion de magma dans des carbonates, abrite souvent des grenats et du diopside ?",
    [
      "Un skarn",
      "Une pegmatite",
      "Un greisen",
      "Une kimberlite"
    ]
  ],
  [
    "Which purple variety of macrocrystalline quartz owes its color to trace amounts of iron irradiated by natural surrounding radioactivity?",
    [
      "Amethyst",
      "Citrine",
      "Prasiolite",
      "Ametrine"
    ],
    "Quelle variété violette de quartz macrocristallin doit sa couleur à des traces de fer irradiées par la radioactivité naturelle ambiante ?",
    [
      "L'améthyste",
      "La citrine",
      "La prasiolite",
      "L'amétrine"
    ]
  ],
  [
    "What trace metal ion (chromophore) substitutes for aluminium in corundum to impart the intense red color of ruby?",
    [
      "Chromium (Cr3+)",
      "Iron (Fe2+)",
      "Titanium (Ti4+)",
      "Manganese (Mn2+)"
    ],
    "Quel ion métallique trace (chromophore) se substitue à l'aluminium dans le corindon pour lui donner la couleur rouge intense du rubis ?",
    [
      "Le chrome (Cr3+)",
      "Le fer (Fe2+)",
      "Le titane (Ti4+)",
      "Le manganèse (Mn2+)"
    ]
  ],
  [
    "What electronic mechanism produces the velvety blue color of sapphire in iron- and titanium-doped corundum?",
    [
      "Intervalence charge transfer between iron (Fe2+) and titanium (Ti4+) ions",
      "Direct crystal field splitting within isolated manganese (Mn3+) cations",
      "Fluorescence emission caused by natural radioactive decay of thorium",
      "Bragg diffraction of light from nanoscale hollow tubes aligned in the lattice"
    ],
    "Quel mécanisme électronique produit la couleur bleu velouté du saphir dans le corindon dopé au fer et au titane ?",
    [
      "Le transfert de charge intervalence entre les ions fer (Fe2+) et titane (Ti4+)",
      "La séparation du champ cristallin au sein de cations isolés de manganèse (Mn3+)",
      "L'émission de fluorescence provoquée par la désintégration radioactive du thorium",
      "La diffraction de Bragg de la lumière sur des tubes nanométriques creux alignés"
    ]
  ],
  [
    "What optical phenomenon causes a star-like pattern to appear on the curved surface of a cabochon ruby or sapphire?",
    [
      "Asterism",
      "Chatoyancy",
      "Adularescence",
      "Aventurescence"
    ],
    "Quel phénomène optique fait apparaître un motif étoilé à la surface bombée d'un rubis ou d'un saphir taillé en cabochon ?",
    [
      "L'astérisme",
      "La chatoyance",
      "L'adularescence",
      "L'aventurescence"
    ]
  ],
  [
    "Which mineral inclusion, aligned along three crystallographic axes at sixty degrees in corundum, produces six-rayed asterism?",
    [
      "Rutile silk (titanium dioxide)",
      "Zircon halo micro-crystals",
      "Apatite rounded prisms",
      "Magnetite octagonal grains"
    ],
    "Quelle inclusion minérale, orientée selon trois axes cristallographiques à soixante degrés dans le corindon, produit l'astérisme à six branches ?",
    [
      "La soie de rutile (dioxyde de titane)",
      "Les micro-cristaux de zircon à halo",
      "Les prismes arrondis d'apatite",
      "Les grains octogonaux de magnétite"
    ]
  ],
  [
    "What narrow band of light resembling a cat's eye is exhibited across the dome of certain cabochon gems, notably chrysoberyl?",
    [
      "Chatoyancy",
      "Asterism",
      "Labradorescence",
      "Pleochroism"
    ],
    "Quel fin bandeau lumineux rappelant l'œil d'un chat traverse le dôme de certaines gemmes en cabochon, notamment le chrysobéryl ?",
    [
      "La chatoyance",
      "L'astérisme",
      "La labradorescence",
      "Le pléochroïsme"
    ]
  ],
  [
    "What cause gives alexandrite its dramatic 'emerald by day, ruby by night' color change under differing light sources?",
    [
      "A delicate transmission balance in chromium absorption between red and green spectral wavelengths",
      "A reversible photochemical reaction between titanium and iron triggered by infrared heat",
      "Fluorescent emission of red light excited solely by incandescent filament light bulbs",
      "Twinning plane shifts within the orthorhombic crystal lattice driven by temperature changes"
    ],
    "Quelle cause donne à l'alexandrite son spectaculaire changement de couleur « émeraude le jour, rubis la nuit » selon l'éclairage ?",
    [
      "Un équilibre subtil de transmission dans l'absorption du chrome entre les longueurs d'onde rouges et vertes",
      "Une réaction photochimique réversible entre le titane et le fer déclenchée par la chaleur infrarouge",
      "Une émission fluorescente de lumière rouge excitée uniquement par les lampes à incandescence",
      "Des déplacements de plans de macles dans le réseau orthorhombique sous l'effet de la température"
    ]
  ],
  [
    "What optical property causes a crystal to exhibit different colors when viewed along different crystallographic directions under polarized light?",
    [
      "Pleochroism",
      "Dispersion",
      "Iridescence",
      "Luminescence"
    ],
    "Quelle propriété optique amène un cristal à présenter différentes couleurs lorsqu'il est observé selon différentes directions cristallographiques ?",
    [
      "Le pléochroïsme",
      "La dispersion",
      "L'iridescence",
      "La luminescence"
    ]
  ],
  [
    "What gemological instrument uses the critical angle of total internal reflection to measure a gemstone's refractive index (RI)?",
    [
      "A gemological refractometer",
      "A hydrostatic balance",
      "A polariscope",
      "A dichroscope"
    ],
    "Quel instrument gemmologique utilise l'angle limite de réflexion totale pour mesurer l'indice de réfraction d'une gemme ?",
    [
      "Le réfractomètre gemmologique",
      "La balance hydrostatique",
      "Le polariscope",
      "Le dichroscope"
    ]
  ],
  [
    "What instrument utilizes two crossed polarizing filters to determine whether a gemstone is isotropic (singly refractive) or anisotropic (doubly refractive)?",
    [
      "A polariscope",
      "A refractometer",
      "A spectroscope",
      "A chelsea filter"
    ],
    "Quel instrument utilise deux filtres polarisants croisés pour déterminer si une gemme est isotrope ou anisotrope ?",
    [
      "Le polariscope",
      "Le réfractomètre",
      "Le spectroscope",
      "Le filtre de Chelsea"
    ]
  ],
  [
    "Which optical phenomenon, seen in moonstone feldspar, creates a billowy, bluish-white light sheen beneath the surface?",
    [
      "Adularescence",
      "Labradorescence",
      "Aventurescence",
      "Opalescence"
    ],
    "Quel phénomène optique, observé dans la pierre de lune feldspathique, crée un reflet soyeux blanc bleuté ondulant sous la surface ?",
    [
      "L'adularescence",
      "La labradorescence",
      "L'aventurescence",
      "L'opalescence"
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
  name: 'Mineralogy & Gemstone Formations',
  nameFr: 'Minéralogie et Formation des Gemmes',
  slug: SLUG,
  category: 'science',
  tags: ['geology', 'mineralogy', 'gemology'],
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

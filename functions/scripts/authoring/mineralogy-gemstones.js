const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'mineralogy-and-gemstone-formations';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Mineral Criteria, Crystallography & Mohs Scale
  ["What formal scientific definition establishes whether a naturally occurring solid substance qualifies as a true mineral?",
    ["It must be a naturally occurring, inorganic solid with a definite chemical composition and an ordered internal crystalline structure", "It must be an organic compound formed through biological enzymatic cellular precipitation in shallow sedimentary ocean basins", "It must melt into liquid magma at temperatures below five hundred degrees Celsius at sea level atmospheric pressure", "It must contain elemental silicon and aluminum within a three-dimensional covalent lattice framework"],
    "Quelle définition formelle établit si un solide naturel répond aux critères d'un véritable minéral ?",
    ["C'est un solide inorganique naturel possédant une composition chimique définie et une structure cristalline ordonnée", "C'est un composé organique formé par précipitation biologique cellulaire active dans l'eau des bassins sédimentaires marins", "C'est une substance fondant en magma à une température inférieure à 500 degrés Celsius sous pression normale", "C'est un matériau contenant obligatoirement du silicium et de l'aluminium en réseau covalent"]],

  ["Which mineral defines hardness level 1 (the softest benchmark mineral) on Friedrich Mohs' relative scratch hardness scale?",
    ["Talc, a hydrous magnesium phyllosilicate sheet mineral easily scratched by a fingernail", "Gypsum, a hydrous calcium sulfate monoclinic mineral scratched by a copper coin", "Calcite, a calcium carbonate trigonal mineral with perfect rhombohedral cleavage", "Fluorite, a calcium fluoride cubic halide mineral scratched by a steel pocketknife"],
    "Quel minéral définit le niveau de dureté 1 (le plus tendre) sur l'échelle de dureté de Mohs ?",
    ["Le talc, un phyllosilicate de magnésium hydraté rayable facilement à l'ongle", "Le gypse, un sulfate de calcium hydraté monoclinique rayable au cuivre", "La calcite, un carbonate de calcium trigonal au clivage rhomboédrique parfait", "La fluorine, un halogénure cubique de fluorure de calcium rayable à la lame d'acier"]],

  ["Which mineral defines hardness level 10 (the hardest naturally occurring mineral) on the Mohs hardness scale?",
    ["Diamond, composed of tetrahedrally coordinated carbon atoms bonded by sp3 hybridized covalent bonds", "Corundum, composed of densely close-packed aluminum oxide octahedra displaying a Mohs scratch hardness of nine", "Topaz, an aluminum nesosilicate mineral containing fluorine and hydroxyl anions at hardness eight", "Quartz, a framework silicon dioxide tectosilicate displaying conchoidal fracture at hardness seven"],
    "Quel minéral définit le niveau de dureté 10 (le plus dur des minéraux naturels) sur l'échelle de Mohs ?",
    ["Le diamant, constitué d'atomes de carbone en réseau tétraédrique à liaisons covalentes sp3", "Le corindon, constitué d'octaèdres d'oxyde d'aluminium denses et compacts présentant une dureté de Mohs égale à neuf", "La topaze, un nésosilicate d'aluminium fluoré et hydroxylé de dureté Mohs huit", "Le quartz, un tectosilicate de dioxyde de silicium à cassure conchoïdale de dureté sept"]],

  ["How many fundamental crystal systems categorize all three-dimensional periodic space lattices in mineral crystallography?",
    ["Seven crystal systems (cubic, tetragonal, orthorhombic, hexagonal, trigonal, monoclinic, triclinic)", "Fourteen crystal systems matching the complete set of distinct three-dimensional space inversion point groups", "Thirty-two crystal systems corresponding to unique crystallographic Bravais space groups", "Two hundred and thirty crystal systems classified by screw axes and glide reflection planes"],
    "Combien de systèmes cristallins fondamentaux regroupent l'ensemble des réseaux cristallins en minéralogie ?",
    ["Sept systèmes cristallins (cubique, quadratique, orthorhombique, hexagonal, trigonal, monoclinique, triclinique)", "Quatorze systèmes cristallins correspondant à l'ensemble complet des groupes ponctuels d'inversion spatiale tridimensionnelle", "Trente-deux systèmes cristallins associés aux réseaux d'espace de Bravais", "Deux cent trente systèmes cristallins classés selon leurs axes hélicoïdaux et plans de glissement"]],

  ["How many unique Bravais space lattices exist across the seven crystal systems in three-dimensional Euclidean space?",
    ["Fourteen Bravais lattices", "Seven primitive unit lattices", "Thirty-two crystallographic lattices", "Two hundred and thirty point lattices"],
    "Combien de réseaux de Bravais tridimensionnels distincts existent au sein des sept systèmes cristallins ?",
    ["Quatorze réseaux de Bravais", "Sept réseaux unitaires primitifs", "Trente-deux réseaux cristallographiques", "Deux cent trente réseaux ponctuels"]],

  ["What set of three integers (h, k, l) defines the spatial orientation of crystal faces and lattice planes relative to crystallographic axes?",
    ["Miller indices", "Bravais vectors", "Pauling coordination numbers", "Euler rotational angles"],
    "Quel triplet d'entiers (h, k, l) définit l'orientation spatiale des faces cristallines et des plans réticulaires ?",
    ["Les indices de Miller", "Les vecteurs de Bravais", "Les nombres de coordination de Pauling", "Les angles de rotation d'Euler"]],

  ["What fundamental physical equation relates the angle of X-ray diffraction theta to the spacing d between crystal lattice planes?",
    ["Bragg's law: n * lambda = 2 * d * sin(theta)", "Snell's law: n_1 * sin(theta_1) = n_2 * sin(theta_2)", "The Beer-Lambert law: A = epsilon * c * l", "Curie's law: chi = C / T"],
    "Quelle loi physique fondamentale relie l'angle de diffraction des rayons X thêta à la distance réticulaire d ?",
    ["La loi de Bragg : n * lambda = 2 * d * sin(thêta)", "La loi de Snell-Descartes : n_1 * sin(thêta_1) = n_2 * sin(thêta_2)", "La loi de Beer-Lambert : A = epsilon * c * l", "La loi de Curie : chi = C / T"]],

  ["What property describes the tendency of a crystal to split cleanly along definite structural crystallographic planes of weak bonding?",
    ["Cleavage", "Conchoidal fracture", "Specific gravity heft", "Malleable tenacity"],
    "Quelle propriété décrit la tendance d'un cristal à se fendre nettement selon des plans réticulaires de moindre cohésion ?",
    ["Le clivage", "La cassure conchoïdale", "La densité relative", "La ténacité malléable"]],

  ["What type of smooth, curved, shell-like fracture surface is characteristically exhibited by broken quartz and natural obsidian glass?",
    ["Conchoidal fracture", "Basal micaceous cleavage", "Octahedral stepped parting", "Hackly fibrous rupture"],
    "Quel type de cassure lisse, incurvée et striée comme une coquille caractérise le quartz et le verre volcanique d'obsidienne ?",
    ["La cassure conchoïdale", "Le clivage basal micacé", "Le plan de partition octaédrique", "La rupture fibreuse déchiquetée"]],

  ["What diagnostic mineral testing procedure observes the color of a mineral's finely pulverized powder rubbed across unglazed porcelain?",
    ["The streak test", "The flame ionization test", "The hydrochloric acid fizz test", "The specific gravity hydrostatic test"],
    "Quelle procédure diagnostique observe la couleur de la poudre fine d'un minéral frotté sur une plaque de porcelaine ?",
    ["Le test du trait (ou trace)", "Le test de flamme par ionisation", "Le test d'effervescence à l'acide", "Le test de densité hydrostatique"]],

  // 11-20: Optical Properties & Gemology
  ["What optical phenomenon causes a single ray of unpolarized light entering an anisotropic crystal like calcite to split into two polarized rays?",
    ["Birefringence (double refraction)", "Total internal chromatic reflection", "Diffuse Rayleigh scattering", "Optical circular dispersion"],
    "Quel phénomène optique divise un rayon lumineux pénétrant dans un cristal anisotrope comme la calcite en deux rayons polarisés ?",
    ["La biréfringence (double réfraction)", "La réflexion totale chromatique", "La diffusion de Rayleigh", "La dispersion circulaire optique"]],

  ["Which variety of transparent, optical-grade calcite famously demonstrated double refraction to Erasmus Bartholin in 1669?",
    ["Iceland spar (optical calcite)", "Dogtooth spar calcite", "Stalactitic travertine", "Chalk limestone"],
    "Quelle variété de calcite optique transparente a permis à Erasmus Bartholin de découvrir la double réfraction en 1669 ?",
    ["Le spath d'Islande", "La calcite en dents de chien", "Le travertin stalactitique", "La craie sédimentaire"]],

  ["What optical property causes a gem mineral to display different colors when viewed along different crystallographic directions under polarized light?",
    ["Pleochroism (dichroism or trichroism)", "Fluorescent mineral phosphorescence emission", "Triboluminescent flashing", "Paramagnetic Faraday rotation"],
    "Quelle propriété optique fait apparaître différentes couleurs selon l'orientation cristallographique d'observation ?",
    ["Le pléochroïsme (dichroïsme ou trichroïsme)", "La phosphorescence minérale fluorescente rémanente", "Le rayonnement triboluminescent", "La rotation de Faraday paramagnétique"]],

  ["Which trichroic gemstone, discovered in the Merelani Hills of Tanzania in 1967, exhibits sapphire-blue, purple, and burgundy hues?",
    ["Tanzanite, a vanadiferous variety of zoisite", "Tsavorite, a green variety of grossular garnet", "Benitoite, a barium titanium cyclosilicate", "Alexandrite, a chrysoberyl changing color under incandescent lamps"],
    "Quelle gemme trichroïque, découverte en Tanzanie en 1967, présente des teintes bleu saphir, pourpre et bordeaux selon l'axe d'observation ?",
    ["La tanzanite, une variété vanadifère de zoïsite", "La tsavorite, une variété verte de grenat grossulaire", "La bénitoïte, un cyclosilicate de baryum et titane", "L'alexandrite, un chrysobéryl changeant de couleur sous la lampe"]],

  ["Which rare variety of chrysoberyl exhibits the celebrated alexandrite effect, appearing emerald-green in daylight and ruby-red under incandescent light?",
    ["Alexandrite, colored by trace chromium (Cr3+) ions in octahedral coordination", "Cymophane, displaying a sharp, silvery chatoyant cat's eye light band across its cabochon dome", "Heliodor, colored yellow by trivalent ferric iron impurities", "Goshenite, the completely colorless pure beryl end-member"],
    "Quelle variété rare de chrysobéryl apparaît vert émeraude à la lumière du jour et rouge rubis sous une lampe à incandescence ?",
    ["L'alexandrite, colorée par des traces de chrome (Cr3+) en coordination octaédrique", "Le cymophane, montrant une ligne chatoyante argentée brillante en œil-de-chat sur son dôme", "L'héliodore, coloré en jaune par des impuretés de fer ferrique", "La goshénite, le pôle pur totalement incolore du béryl"]],

  ["What optical phenomenon creates a bright, sharp slit of light resembling a feline pupil across polished cabochon gemstones like chrysoberyl?",
    ["Chatoyancy (the cat's eye effect), caused by light reflecting off dense parallel needle inclusions", "Asterism, caused by intersecting three-dimensional microscopic rutile needle networks within the stone", "Adularescence, produced by light scattering from exsolution lamellae", "Labradorescence, generated by diffraction across sub-microscopic plagioclase lamellae"],
    "Quel effet optique produit une fente lumineuse étroite semblable à une pupille de félin sur un cabochon comme le chrysobéryl ?",
    ["La chatoyance (effet œil-de-chat), due à la réflexion sur des inclusions d'aiguilles parallèles", "L'astérisme, causé par l'entrecroisement tridimensionnel régulier d'aiguilles microscopiques de rutile", "L'adularescence, produite par la diffusion lumineuse sur des lamelles d'exsolution", "La labradorescence, générée par la diffraction sur des feuillets de plagioclase"]],

  ["What star-like optical effect is displayed by star sapphires and star rubies when illuminated by a point light source?",
    ["Asterism, caused by light reflection from microscopic rutile (silk) needles intersecting at 60-degree angles", "Aventurinescence, caused by bright optical reflections from macroscopic green fuchsite mica flakes dispersed in quartz", "Opalescence, produced by diffraction from ordered arrays of sub-microscopic silica spheres", "Tenebrescence, where minerals darken reversibly upon exposure to ultraviolet radiation"],
    "Quel effet optique étoilé apparaît sur les saphirs et rubis étoilés sous un faisceau lumineux ponctuel ?",
    ["L'astérisme, produit par la réflexion sur des aiguilles de rutile orientées à 60 degrés", "L'aventurinescence, produite par des reflets brillants sur des paillettes de mica fuchsite vertes dispersées", "L'opalescence, causée par la diffraction sur des billes de silice amorphe ordonnées", "La ténébrescence, où le minéral fonce réversiblement sous un rayonnement ultraviolet"]],

  ["What unique optical phenomenon produces the spectral play-of-color flashing across the surface of precious opal?",
    ["Diffraction of visible light passing through closely packed, ordered arrays of microscopic amorphous silica spheres", "Total internal chromatic reflection from dense networks of microscopic planar cleavage fractures within the silica", "Rayleigh scattering from dissolved colloidal copper nanoparticles", "Fluorescent emission triggered by ambient cosmic ray radiation"],
    "Quel phénomène optique produit les feux spectraux chatoyants à la surface de l'opale noble ?",
    ["La diffraction de la lumière visible par un empilement régulier de billes de silice microscopiques", "La réflexion totale interne chromatique sur des réseaux denses de plans de clivage microscopiques internes", "La diffusion de Rayleigh sur des nanoparticules colloïdales de cuivre métallique", "L'émission fluorescente stimulée par le rayonnement cosmique ambiant"]],

  ["What gemstone optical property describes the separation of white light into its constituent spectral colors due to wavelength-dependent refractive indices?",
    ["Dispersion (fire), with diamond exhibiting a high value of 0.044", "Birefringence, measured as the numerical difference between refractive indices", "Luminescence, measured by the spectral decay half-life of emitted photons", "Specific gravity, measured by the Archimedean fluid displacement method"],
    "Quelle propriété optique des gemmes sépare la lumière blanche en ses couleurs spectrales selon la longueur d'onde ?",
    ["La dispersion (le feu), le diamant présentant une valeur élevée de 0,044", "La biréfringence, définie comme l'écart numérique entre les indices de réfraction", "La luminescence, mesurée par la demi-vie de décroissance des photons émis", "La densité relative, mesurée par la poussée d'Archimède dans l'eau"]],

  ["What shimmering bluish-white floating optical luster is characteristic of moonstone feldspar?",
    ["Adularescence, caused by light scattering between alternating microscopic lamellae of orthoclase and albite", "Labradorescence, caused by complex optical interference across sub-microscopic exsolution lamellae in plagioclase", "Schiller effect, produced by sub-microscopic iron-bearing ilmenite plates in hypersthene", "Silky luster, produced by dense fibrous asbestos or gypsum chrysotile bundles"],
    "Quel éclat optique flottant blanc bleuté est caractéristique de la pierre de lune (feldspath) ?",
    ["L'adularescence, causée par la diffusion lumineuse entre lamelles alternées d'orthose et d'albite", "La labradorescence, causée par l'interférence optique complexe sur des lamelles d'exsolution submicroscopiques", "L'effet Schiller, causé par des plaquettes submicroscopiques d'ilménite dans l'hypersthène", "L'éclat soyeux, produit par des faisceaux fibreux d'amiante ou de gypse"]],

  // 21-30: Silicate Classification & Crystal Chemistry
  ["What fundamental coordination polyhedron forms the basic building block of all silicate minerals, comprising over 90 percent of Earth's crust?",
    ["The silicon-oxygen tetrahedron [SiO4]4-, with a central silicon cation surrounded by four oxygen anions", "The aluminum-oxygen octahedron [AlO6]9-, with a central aluminum cation and six oxygens", "The magnesium-oxygen cube [MgO8]12-, coordinating divalent magnesium with eight oxygens", "The carbonate planar triangle [CO3]2-, coordinating central carbon with three coplanar oxygens"],
    "Quel polyèdre de coordination fondamental forme la brique de base de tous les minéraux silicatés de la croûte ?",
    ["Le tétraèdre silicium-oxygène [SiO4]4-, un silicium central entouré de quatre anions oxygène", "L'octaèdre aluminium-oxygène [AlO6]9-, un aluminium central entouré de six oxygènes", "Le cube magnésium-oxygène [MgO8]12-, un magnésium divalent entouré de huit oxygènes", "Le triangle plan carbonate [CO3]2-, un carbone central entouré de trois oxygènes coplanaires"]],

  ["Which subclass of silicates (nesosilicates or orthosilicates) features completely independent (SiO4)4- tetrahedra connected only by intervening cations?",
    ["Nesosilicates, exemplified by the olivine group (forsterite-fayalite) and garnet group", "Inosilicates, exemplified by continuous single-chain pyroxene and double-chain amphibole structures", "Phyllosilicates, exemplified by micas, talc, chlorite, and kaolinite clays", "Tectosilicates, exemplified by quartz, alkali feldspars, and plagioclase feldspars"],
    "Quelle sous-classe de silicates (nésosilicates) comporte des tétraèdres (SiO4)4- isolés reliés uniquement par des cations intermédiaires ?",
    ["Les nésosilicates, illustrés par le groupe de l'olivine (forstérite-fayalite) et les grenats", "Les inosilicates, illustrés par les structures continues de pyroxènes à chaîne simple et d'amphiboles", "Les phyllosilicates, illustrés par les micas, le talc, la chlorite et les argiles", "Les tectosilicates, illustrés par le quartz, les feldspaths alcalins et plagioclases"]],

  ["Which mineral group represents a classic continuous solid solution series between magnesium-rich forsterite (Mg2SiO4) and iron-rich fayalite (Fe2SiO4)?",
    ["The olivine group (peridot)", "The complex borosilicate tourmaline group", "The feldspar group", "The pyroxene group"],
    "Quel groupe minéral forme une solution solide continue entre la forstérite magnésienne (Mg2SiO4) et la fayalite ferrifère (Fe2SiO4) ?",
    ["Le groupe de l'olivine (péridot)", "Le groupe des borosilicates complexes de tourmaline", "Le groupe des feldspaths", "Le groupe des pyroxènes"]],

  ["Which three common metamorphic minerals share the identical chemical formula Al2SiO5, forming a celebrated polymorphic aluminosilicate trio?",
    ["Kyanite, sillimanite, and andalusite", "Zircon, sphene, and regional metamorphic staurolite", "Beryl, cordierite, and benitoite", "Topaz, tourmaline, and spodumene"],
    "Quels sont les trois minéraux métamorphiques polymorphes partageant la même formule chimique Al2SiO5 ?",
    ["Le disthène (cyanite), la sillimanite et l'andalousite", "Le zircon, le sphène et la staurotide métamorphique régionale", "Le béryl, la cordiérite et la bénitoïte", "La topaze, la tourmaline et le spodumène"]],

  ["Which subclass of silicates (cyclosilicates) features silicon-oxygen tetrahedra linked into closed circular rings, such as (Si6O18)12-?",
    ["Cyclosilicates, exemplified by beryl (Be3Al2Si6O18) and the tourmaline supergroup", "Sorosilicates, exemplified by epidote and zoisite featuring paired tetrahedra", "Inosilicates, exemplified by augite, diopside, jadeite, and enstatite", "Phyllosilicates, characterized by infinite two-dimensional sheets of hexagonal tetrahedra"],
    "Quelle sous-classe de silicates (cyclosilicates) présente des tétraèdres associés en anneaux fermés comme (Si6O18)12- ?",
    ["Les cyclosilicates, illustrés par le béryl (Be3Al2Si6O18) et les tourmalines", "Les sorosilicates, illustrés par l'épidote et la zoïsite à tétraèdres associés par paires", "Les inosilicates, illustrés par l'augite, le diopside, la jadéite et l'enstatite", "Les phyllosilicates, caractérisés par des feuillets bidimensionnels infinis de tétraèdres"]],

  ["What structural distinction differentiates pyroxene chain silicates from amphibole chain silicates in mineralogy?",
    ["Pyroxenes consist of single silicate chains with ~90-degree cleavage, while amphiboles consist of double chains with ~120-degree cleavage", "Pyroxenes consist of closed six-membered hexagonal rings, while amphiboles feature isolated tetrahedra linked by cations", "Pyroxenes contain essential hydroxyl groups (OH), whereas amphiboles are completely anhydrous", "Pyroxenes possess sheet-like basal cleavage, while amphiboles lack cleavage entirely"],
    "Quelle distinction structurale sépare les pyroxènes des amphiboles au sein des silicates en chaîne ?",
    ["Les pyroxènes forment des chaînes simples à clivage à ~90°, les amphiboles des chaînes doubles à clivage à ~120°", "Les pyroxènes forment des anneaux fermés à six sommets, tandis que les amphiboles possèdent des tétraèdres isolés", "Les pyroxènes contiennent des hydroxyles (OH), alors que les amphiboles sont strictement anhydres", "Les pyroxènes possèdent un clivage basal en feuillets, alors que les amphiboles n'ont aucun clivage"]],

  ["Which subclass of silicates (phyllosilicates) features infinite two-dimensional planar sheets of tetrahedra, imparting perfect basal cleavage?",
    ["Phyllosilicates, exemplified by muscovite, biotite, talc, and serpentine", "Tectosilicates, exemplified by cristobalite, tridymite, quartz, and coesite", "Nesosilicates, exemplified by grossular, pyrope, almandine, and spessartine", "Sorosilicates, exemplified by lawsonite, hemimorphite, and vesuvianite"],
    "Quelle sous-classe de silicates (phyllosilicates) forme des feuillets plans continus conférant un clivage parfait ?",
    ["Les phyllosilicates, illustrés par la muscovite, la biotite, le talc et la serpentine", "Les tectosilicates, illustrés par la cristobalite, la tridymite, le quartz et la coésite", "Les nésosilicates, illustrés par le grossulaire, le pyrope, l'almandin et la spessartine", "Les sorosilicates, illustrés par la lawsonite, l'hémimorphite et la vésuvianite"]],

  ["Which subclass of silicates (tectosilicates) features a fully three-dimensional framework where every oxygen atom is shared between adjacent tetrahedra?",
    ["Tectosilicates (framework silicates), comprising quartz and the feldspar group", "Inosilicates (chain silicates), comprising wollastonite, rhodonite, and pectolite", "Cyclosilicates (ring silicates), comprising axinite, beryl, and tourmaline", "Nesosilicates (island silicates), comprising olivine, zircon, and sphene"],
    "Quelle sous-classe de silicates (tectosilicates) forme un réseau tridimensionnel où chaque oxygène est partagé par deux tétraèdres ?",
    ["Les tectosilicates (silicates en charpente), comprenant le quartz et les feldspaths", "Les inosilicates (silicates en chaîne), comprenant la wollastonite, la rhodonite et la pectolite", "Les cyclosilicates (silicates cycliques), comprenant l'axinite, le béryl et la tourmaline", "Les nésosilicates (silicates insulaires), comprenant l'olivine, le zircon et le sphène"]],

  ["Which mineral group is the single most abundant mineral group in Earth's crust, constituting roughly 60 percent of the crustal volume?",
    ["The feldspar group (including alkali feldspars and plagioclase feldspars)", "The quartz group (including amethyst, citrine, and chalcedony)", "The mica group (including muscovite, phlogopite, and biotite)", "The carbonate group (including calcite, aragonite, and dolomite)"],
    "Quel groupe minéral est le plus abondant de la croûte terrestre, constituant environ 60 % de son volume ?",
    ["Le groupe des feldspaths (feldspaths alcalins et plagioclases)", "Le groupe du quartz (comprenant l'améthyste, la citrine et la calcédoine)", "Le groupe des micas (comprenant la muscovite, la phlogopite et la biotite)", "Le groupe des carbonates (comprenant la calcite, l'aragonite et la dolomite)"]],

  ["What continuous solid solution series in the feldspar group spans from sodium-rich albite (NaAlSi3O8) to calcium-rich anorthite (CaAl2Si2O8)?",
    ["The plagioclase feldspar series", "The alkali feldspar series", "The feldspathoid series", "The zeolite aluminosilicate series"],
    "Quelle série de solution solide continue des feldspaths s'étend de l'albite sodique (NaAlSi3O8) à l'anorthite calcique (CaAl2Si2O8) ?",
    ["La série des feldspaths plagioclases", "La série des feldspaths alcalins", "La série des feldspathoïdes", "La série des zéolites aluminosilicatées"]],

  // 31-40: Non-Silicate Mineral Classes
  ["Which non-silicate mineral class includes uncombined elemental minerals such as diamond, graphite, gold, silver, sulfur, and copper?",
    ["Native elements", "Oxides and hydroxides", "Carbonates and borates", "Sulfides and sulfosalts"],
    "Quelle classe de minéraux regroupe les éléments purs non combinés comme le diamant, le graphite, l'or, l'argent, le soufre et le cuivre ?",
    ["Les éléments natifs", "Les oxydes et hydroxydes", "Les carbonates et borates", "Les sulfures et sulfosels"]],

  ["What polymorphic relationship connects diamond and graphite, which possess radically different physical properties despite identical chemical formulas (pure carbon)?",
    ["Allotropy (or polymorphism), where identical chemical composition crystallizes into distinct crystal structures", "Isomorphism, where distinct and unrelated chemical compositions crystallize into virtually identical crystal structures", "Epitaxy, where one crystalline phase overgrows a substrate with matching lattice parameters", "Pseudomorphism, where a mineral alters chemically while preserving the external geometric crystal shape"],
    "Quelle relation cristallographique unit le diamant et le graphite, aux propriétés opposées malgré une formule chimique identique (carbone pur) ?",
    ["L'allotropie (ou polymorphisme), une composition identique cristallisant en structures distinctes", "L'isomorphisme, des compositions chimiques distinctes et indépendantes adoptant un réseau cristallin identique", "L'épitaxie, une phase cristalline croissant en continuité sur un réseau support identique", "Le pseudomorphisme, un minéral altéré chimiquement conservant la géométrie externe originelle"]],

  ["Which mineral class features metal cations combined with oxygen anions, including corundum (Al2O3), spinel (MgAl2O4), and hematite (Fe2O3)?",
    ["Oxides", "Silicates", "Halides", "Phosphates"],
    "Quelle classe minérale rassemble les cations métalliques combinés à l'oxygène, comme le corindon, le spinelle et l'hématite ?",
    ["Les oxydes", "Les silicates", "Les halogénures", "Les phosphates"]],

  ["What mineral formula and crystal system define corundum, the host mineral for precious ruby and sapphire gems?",
    ["Al2O3 (aluminum oxide) in the trigonal (hexagonal scalenohedral) crystal system", "Be3Al2Si6O18 (beryllium aluminum silicate) in the hexagonal system", "MgAl2O4 (magnesium aluminum oxide) in the isometric cubic system", "BeAl2O4 (beryllium aluminate) in the orthorhombic crystal system"],
    "Quelle formule chimique et quel système cristallin définissent le corindon, minéral hôte du rubis et du saphir ?",
    ["Al2O3 (oxyde d'aluminium) dans le système cristallin trigonal", "Be3Al2Si6O18 (silicate d'aluminium et de béryllium) dans le système hexagonal", "MgAl2O4 (oxyde de magnésium et d'aluminium) dans le système cubique", "BeAl2O4 (aluminate de béryllium) dans le système orthorhombique"]],

  ["Which mineral class is characterized by the triangular planar carbonate radical (CO3)2-, exemplified by calcite, aragonite, and malachite?",
    ["Carbonates", "Sulfates", "Tungstates", "Arsenates"],
    "Quelle classe minérale est caractérisée par le groupement anionique plan (CO3)2-, comme la calcite, l'aragonite et la malachite ?",
    ["Les carbonates", "Les sulfates", "Les tungstates", "Les arséniates"]],

  ["Which mineral class contains metal cations combined with sulfur (S2-), including pyrite (FeS2), galena (PbS), cinnabar (HgS), and sphalerite (ZnS)?",
    ["Sulfides", "Sulfates", "Halides", "Borates"],
    "Quelle classe minérale associe des cations métalliques au soufre (S2-), comme la pyrite, la galène, le cinabre et la sphaérite ?",
    ["Les sulfures", "Les sulfates", "Les halogénures", "Les borates"]],

  ["What mineral class features metal cations bonded to sulfate radicals (SO4)2-, exemplified by gypsum (CaSO4·2H2O) and barite (BaSO4)?",
    ["Sulfates", "Sulfides", "Molybdates", "Vanadates"],
    "Quelle classe minérale associe des métaux au radical sulfate (SO4)2-, comme le gypse (CaSO4·2H2O) et la baryte (BaSO4) ?",
    ["Les sulfates", "Les sulfures", "Les molybdates", "Les vanadates"]],

  ["Which mineral class is defined by halogen anions (F-, Cl-, Br-, I-) combined with alkali and alkaline earth cations, such as halite and fluorite?",
    ["Halides", "Oxides", "Silicates", "Nitrates"],
    "Quelle classe minérale réunit des anions halogènes (F-, Cl-, Br-, I-) et des cations alcalins, comme la halite et la fluorine ?",
    ["Les halogénures", "Les oxydes", "Les silicates", "Les nitrates"]],

  ["Which mineral class is defined by tetrahedral phosphate units (PO4)3-, exemplified by the apatite supergroup and turquoise?",
    ["Phosphates", "Carbonates", "Tectosilicates", "Hydroxides"],
    "Quelle classe minérale est caractérisée par l'anion tétraédrique (PO4)3-, comme le supergroupe de l'apatite et la turquoise ?",
    ["Les phosphates", "Les carbonates", "Les tectosilicates", "Les hydroxydes"]],

  ["What bright green copper carbonate hydroxide mineral Cu2CO3(OH)2 characteristically forms banded botryoidal crusts in oxidation zones of copper deposits?",
    ["Malachite", "Azurite", "Chrysocolla", "Dioptase"],
    "Quel carbonate basique de cuivre Cu2CO3(OH)2 vert vif forme des croûtes mamelonnées caractéristiques dans les zones d'oxydation ?",
    ["La malachite", "L'azurite", "La chrysocolle", "La dioptase"]],

  // 41-50: Diamond Formation & Kimberlite Pipes
  ["In what geological environment do natural gem-quality diamonds crystallize deep within Earth's interior?",
    ["In the upper mantle beneath ancient continental cratons at depths greater than 150 km and pressures exceeding 4.5 to 6 GPa", "Inside shallow granitic magma chambers located within continental collision orogenic belts at depths of two to five kilometers", "Along oceanic spreading ridges where basaltic magma chills rapidly against sub-zero polar seawater", "Within regional contact metamorphic aureoles adjacent to volcanic basaltic dike intrusions"],
    "Dans quel environnement géologique les diamants naturels cristallisent-ils dans les profondeurs de la Terre ?",
    ["Dans le manteau sous les cratons anciens à plus de 150 km de profondeur et sous plus de 4,5 à 6 GPa", "Dans des chambres magmatiques granitiques continentales peu profondes situées entre deux et cinq kilomètres", "Le long des dorsales océaniques où le basalte se refroidit au contact de l'eau polaire", "Dans les auréoles de métamorphisme de contact bordant des dykes basaltiques"]],

  ["What volatile-rich, potassic ultramafic igneous rock erupts from the mantle at supersonic velocities, carrying diamond xenocrysts to the surface in carrot-shaped pipes?",
    ["Kimberlite (and orangeite)", "Volcanic quartz-rich felsic rhyolite", "Andesite", "Komatiite"],
    "Quelle roche magmatique ultramafique potassique très volatile monte à vitesse supersonique en cheminées diamantifères ?",
    ["La kimberlite (et l'orangéite)", "La rhyolite felsique volcanique riche en silice", "L'andésite", "La komatiite"]],

  ["Why must diamond-bearing kimberlitic magmas ascend from the mantle to Earth's surface within a few hours to days?",
    ["To prevent diamonds from graphitizing into thermodynamically stable graphite under lower crustal temperatures and pressures", "To allow dissolved mantle carbon dioxide gas to crystallize into octahedral diamond crystals during atmospheric decompression", "To prevent radioactive uranium in the mantle from melting the diamond crystal lattice", "To avoid spontaneous oxidation of diamond into gaseous carbon monoxide upon contact with groundwater"],
    "Pourquoi le magma kimberlitique doit-il remonter du manteau jusqu'à la surface en seulement quelques heures ou jours ?",
    ["Pour empêcher le diamant de se transformer en graphite stable aux faibles pressions et hautes températures", "Pour permettre au dioxyde de carbone dissous dans le manteau de cristalliser en octaèdres lors de la décompression", "Pour empêcher l'uranium radioactif du manteau de fondre le réseau cristallin du diamant", "Pour éviter l'oxydation spontanée du diamant en monoxyde de carbone au contact de l'eau"]],

  ["What ancient, tectonically stable continental regions possess the thick lithospheric keels (cratonic roots) necessary for diamond formation and preservation?",
    ["Archean cratons (such as the Kaapvaal, Siberian, Slave, and Superior cratons)", "Active Cenozoic volcanic oceanic island arc systems located along subduction zones", "Young continental rift valleys like the Baikal Rift", "Oceanic abyssal plains underlain by young Jurassic basalt"],
    "Quelles régions continentales très anciennes et stables possèdent les racines lithosphériques épaisses requises pour le diamant ?",
    ["Les cratons archéens (comme ceux du Kaapvaal, de Sibérie, des Esclaves et du Supérieur)", "Les arcs insulaires volcaniques océaniques cénozoïques situés le long des zones de subduction", "Les rifts continentaux jeunes comme le rift du lac Baïkal", "Les plaines abyssales sous-tendues par des basaltes jurassiques"]],

  ["What mineral inclusion found trapped inside natural diamonds provided proof of the deepest known origin (super-deep diamonds from the transition zone and lower mantle)?",
    ["Bridgmanite (perovskite-structured MgSiO3) and ferropericlase", "Hydrothermal low-temperature quartz and muscovite mica flakes", "Halite and sylvite evaporite crystals", "Low-temperature kaolinite clay platelets"],
    "Quel minéral piégé en inclusion dans des diamants a prouvé une origine mantellique ultra-profonde (manteau inférieur) ?",
    ["La bridgmanite (MgSiO3 de structure pérovskite) et la ferropériclase", "Des paillettes hydrothermales de basse température de quartz et de mica muscovite", "Des cristaux de sel gemme (halite) et de sylvite", "Des plaquettes d'argile kaolinite de basse température"]],

  ["What structural carbon impurity produces the intense yellow color in Type Ib and Type Ia Cape diamonds?",
    ["Nitrogen atoms substituting for carbon in the crystal lattice", "Boron atoms substituting for carbon and creating electron holes", "Hydrogen molecules trapped in interstitial vacant octahedral cavities", "Sulfur clusters replacing pairs of adjacent carbon atoms"],
    "Quelle impureté d'atomes de substitution produit la teinte jaune vive des diamants de type Ia et Ib ?",
    ["Des atomes d'azote se substituant au carbone dans le réseau cristallin", "Des atomes de bore créant des trous électroniques dans le réseau", "Des molécules d'hydrogène piégées dans des cavités octaédriques vacantes", "Des agrégats de soufre remplaçant des paires d'atomes de carbone"]],

  ["What trace element impurity imparts a vivid blue color to rare Type IIb diamonds, such as the famous Hope Diamond?",
    ["Boron, which creates an electronic acceptor state that absorbs red light", "Cobalt, which generates intense, deep royal-blue crystal field absorption bands", "Copper, which coordinates with tetrahedral carbon vacancies", "Titanium, which induces blue valence charge transfer transitions"],
    "Quel élément trace d'impureté confère sa couleur bleu vif aux rares diamants de type IIb comme le diamant Hope ?",
    ["Le bore, qui crée un niveau accepteur électronique absorbant la lumière rouge", "Le cobalt, qui génère de profondes bandes d'absorption de champ cristallin bleu royal intenses", "Le cuivre, qui se coordonne aux lacunes tétraédriques du carbone", "Le titane, qui induit des transferts de charge de valence vers le bleu"]],

  ["What physical mechanism generates the pink, red, and brown colors in Type IIa diamonds like the Pink Star diamond?",
    ["Plastic deformation of the crystal lattice causing glide planes and optical defect color centers", "Trace chromium atoms substituting directly into carbon tetrahedral sites during mantle crystallization", "Sub-microscopic iron oxide particulate inclusions dispersed through the stone", "Irradiation by high-energy cosmic rays during modern alluvial weathering"],
    "Quel mécanisme physique produit les couleurs rose, rouge et brune des diamants de type IIa comme le Pink Star ?",
    ["Une déformation plastique du réseau créant des plans de glissement et centres colorés", "Des traces de chrome se substituant directement aux atomes de carbone tétraédriques dans le manteau", "Des particules d'oxyde de fer submicroscopiques dispersées dans la pierre", "Une irradiation par les rayons cosmiques lors de l'altération alluviale"]],

  ["What industrial and synthetic method grows gem-quality diamonds from diamond seed plates under pressures exceeding 5 GPa and temperatures of ~1500°C?",
    ["High-Pressure High-Temperature (HPHT) synthesis", "Chemical Vapor Deposition (CVD) at sub-atmospheric vacuum", "Hydrothermal autoclave crystallization from alkaline solutions", "Flux-fusion skull melting using radiofrequency induction"],
    "Quel procédé industriel produit des diamants de synthèse de qualité gemme sous plus de 5 GPa et environ 1 500 °C ?",
    ["La synthèse haute pression haute température (HPHT)", "Le dépôt chimique en phase vapeur (CVD) sous vide partiel", "La croissance hydrothermale en autoclave sous milieu alcalin", "La fusion en creuset froid par induction radiofréquence"]],

  ["What modern diamond synthesis method deposits carbon atom by atom from a hydrocarbon methane gas plasma onto substrate wafers in a vacuum chamber?",
    ["Chemical Vapor Deposition (CVD)", "High-Pressure High-Temperature (HPHT) anvil press", "Flame fusion Verneuil torch crystallization", "Czochralski crystal pulling from a molten seed"],
    "Quel procédé moderne de synthèse dépose le carbone atome par atome à partir d'un plasma de méthane sous vide ?",
    ["Le dépôt chimique en phase vapeur (CVD)", "La presse à enclumes haute pression haute température (HPHT)", "La fusion à la flamme par chalumeau de Verneuil", "Le tirage de monocristaux en bain fondu de Czochralski"]],

  // 51-60: Pegmatites, Hydrothermal Gems & Beryl Varieties
  ["What late-stage, volatile-rich granitic igneous rock features extraordinarily coarse-grained crystals, serving as the primary source for gem tourmalines, beryls, and topaz?",
    ["A granitic pegmatite", "An alkaline basalt lava flow", "A peridotite mantle xenolith", "A rhyolitic obsidian dome"],
    "Quelle roche magmatique résiduelle très riche en volatils possède des cristaux géants et constitue la source majeure de tourmalines, béryls et topazes ?",
    ["Une pegmatite granitique", "Une coulée de lave basaltique alcaline", "Une xénolite mantellique de péridotite", "Un dôme d'obsidienne rhyolitique"]],

  ["What chemical formula and cyclosilicate structure characterize the beryl mineral species?",
    ["Be3Al2Si6O18 (beryllium aluminum cyclosilicate)", "Al2SiO4(F,OH)2 (aluminosilicate with fluorine)", "BeAl2O4 (beryllium aluminate oxide)", "Na(Li,Al)3Al6(BO3)3Si6O18(OH)4 (complex borosilicate)"],
    "Quelle formule chimique et quelle structure de cyclosilicate caractérisent l'espèce minérale du béryl ?",
    ["Be3Al2Si6O18 (cyclosilicate d'aluminium et de béryllium)", "Al2SiO4(F,OH)2 (nésosilicate d'aluminium fluoré)", "BeAl2O4 (aluminate d'aluminium et de béryllium)", "Na(Li,Al)3Al6(BO3)3Si6O18(OH)4 (borosilicate complexe)"]],

  ["What trace element chromophore replaces aluminum in octahedral coordination to impart the lush green color of gem emerald?",
    ["Chromium (Cr3+) and vanadium (V3+)", "Iron (Fe2+) and titanium (Ti4+)", "Manganese (Mn3+) and cobalt (Co2+)", "Copper (Cu2+) and nickel (Ni2+)"],
    "Quel élément chromophore se substitue à l'aluminium en site octaédrique pour donner sa couleur verte à l'émeraude ?",
    ["Le chrome (Cr3+) et le vanadium (V3+)", "Le fer (Fe2+) et le titane (Ti4+)", "Le manganèse (Mn3+) et le cobalt (Co2+)", "Le cuivre (Cu2+) et le nickel (Ni2+)"]],

  ["Why are natural emeralds geochemically rare, requiring unusual geological juxtapositions to crystallize?",
    ["Beryllium is concentrated in felsic crustal pegmatite melts, whereas chromium resides in ultramafic oceanic or mantle rocks", "Beryllium decomposes spontaneously into helium gas isotopes whenever exposed to circulating ambient groundwater fluids", "Chromium and aluminum cannot physically occupy the same crystallographic unit cell", "Beryl crystals dissolve instantly in any fluid containing dissolved silica"],
    "Pourquoi l'émeraude est-elle géochimiquement rare et exige-t-elle des contextes géologiques exceptionnels pour se former ?",
    ["Le béryllium est concentré dans les magmas felsiques crustaux, tandis que le chrome réside dans les roches ultramafiques", "Le béryllium se désintègre spontanément en isotopes d'hélium gazeux dès qu'il entre en contact avec l'eau souterraine", "Le chrome et l'aluminium ne peuvent physiquement coexister dans la même maille", "Les cristaux de béryl se dissolvent immédiatement dans les fluides riches en silice"]],

  ["Which world-renowned emerald mining region in Colombia hosts unique sedimentary hydrothermal emeralds formed in black bituminous shales without pegmatites?",
    ["Muzo and Chivor in the Eastern Cordillera of the Colombian Andes", "The Minas Gerais pegmatite district in the Brazilian shield", "The Mogok Stone Tract in the Shan metamorphic belt of Myanmar", "The Ural emerald belt along the Asbest shear zone in Russia"],
    "Quel district minier de Colombie produit des émeraudes réputées dans des schistes noirs hydrothermaux sans apport de pegmatite ?",
    ["Muzo et Chivor dans la Cordillère orientale des Andes colombiennes", "Le district pegmatitique de Minas Gerais dans le bouclier brésilien", "La vallée de Mogok dans la ceinture métamorphique de Birmanie", "La ceinture de l'Oural le long de la zone de cisaillement d'Asbest en Russie"]],

  ["Which variety of beryl displays a pale blue to cyan color produced by divalent and trivalent iron impurities substituting into the crystal lattice?",
    ["Aquamarine", "Morganite", "Heliodor", "Bixbite (red beryl)"],
    "Quelle variété de béryl présente une couleur bleu clair à cyan causée par des impuretés de fer ferreux et ferrique ?",
    ["L'aigue-marine", "La morganite", "L'héliodore", "La bixbite (béryl rouge)"]],

  ["Which delicate pink to peach variety of beryl is colored by trace divalent manganese (Mn2+) ions?",
    ["Morganite", "Aquamarine", "Goshenite", "Tsavorite"],
    "Quelle variété de béryl rose tendre à pêche est colorée par des traces de manganèse divalent (Mn2+) ?",
    ["La morganite", "L'aigue-marine", "La goshénite", "La tsavorite"]],

  ["Which exceptionally rare red variety of beryl, colored by trivalent manganese (Mn3+), is found exclusively in volcanic rhyolites of Utah's Wah Wah Mountains?",
    ["Red beryl (bixbite)", "Rubellite tourmaline", "Imperial topaz", "Padparadscha corundum"],
    "Quelle variété de béryl rouge vif colorée par le manganèse Mn3+ se trouve dans les rhyolites des monts Wah Wah en Utah ?",
    ["Le béryl rouge (bixbite)", "La tourmaline rubellite", "La topaze impériale", "Le corindon padparadscha"]],

  ["Which complex cyclosilicate mineral group includes elbaite, schorl, and dravite, famous for its trigonal hemimorphic crystals displaying vibrant color zoning?",
    ["The tourmaline group", "The hexagonal cyclosilicate beryl group", "The garnet group", "The pyroxene group"],
    "Quel groupe de cyclosilicates comprend l'elbaïte, le schorl et la dravite, réputé pour ses prismes trigonaux zonés en couleur ?",
    ["Le groupe des tourmalines", "Le groupe des cyclosilicates hexagonaux de béryl", "Le groupe des grenats", "Le groupe des pyroxènes"]],

  ["Which legendary neon-blue to green variety of elbaite tourmaline, discovered in Paraíba, Brazil, in 1989, owes its electric color to trace copper and manganese?",
    ["Paraíba tourmaline", "Indicolite tourmaline", "Rubellite tourmaline", "Watermelon tourmaline"],
    "Quelle variété mythique de tourmaline elbaïte bleu néon découverte au Brésil en 1989 doit son éclat au cuivre et au manganèse ?",
    ["La tourmaline Paraíba", "La tourmaline indicolite", "La tourmaline rubellite", "La tourmaline melon d'eau"]],

  // 61-70: Corundum (Ruby & Sapphire) & Metamorphic Gems
  ["What trace element replaces aluminum in the corundum crystal lattice to produce the vibrant red color of gem ruby?",
    ["Chromium (Cr3+), occupying distorted octahedral sites", "Iron (Fe3+) coupled with titanium (Ti4+) intervalence charge transfer", "Cobalt (Co2+) substituting into tetrahedral coordination cavities", "Copper (Cu2+) combined with lead (Pb2+) interstitial color centers"],
    "Quel élément trace remplace l'aluminium dans le corindon pour donner la couleur rouge écarlate du rubis ?",
    ["Le chrome (Cr3+), occupant des sites octaédriques déformés", "Le fer (Fe3+) couplé au titane (Ti4+) par transfert de charge", "Le cobalt (Co2+) logé dans des cavités tétraédriques", "Le cuivre (Cu2+) combiné au plomb (Pb2+) en centres colorés"]],

  ["What electronic mechanism between adjacent iron and titanium cations produces the vivid royal blue color in blue sapphire?",
    ["Intervalence charge transfer (Fe2+ + Ti4+ -> Fe3+ + Ti3+) driven by absorption of red and yellow photons", "Isolated ligand-to-metal electronic charge transfer within pure aluminum vacancies in the corundum lattice", "Fluorescent emission stimulated by radioactive decay of trace thorium", "Rayleigh scattering of blue wavelengths from microscopic rutile needles"],
    "Quel mécanisme électronique entre fer et titane produit le bleu saphir éclatant du corindon bleu ?",
    ["Le transfert de charge par intervalence (Fe2+ + Ti4+ -> Fe3+ + Ti3+) absorbant le rouge", "Le transfert de charge électronique ligand-métal au sein de lacunes d'aluminium pur dans le corindon", "Une émission fluorescente stimulée par la désintégration de thorium", "La diffusion de Rayleigh de la lumière bleue sur des aiguilles de rutile"]],

  ["What rare and highly prized pinkish-orange variety of corundum derives its name from the Sinhalese word for 'lotus blossom'?",
    ["Padparadscha sapphire", "Imperial sapphire", "Rubellite corundum", "Kashmir cornflower sapphire"],
    "Quelle variété rare et précieuse de corindon rose-orangé tire son nom du mot cinghalais signifiant fleur de lotus ?",
    ["Le saphir padparadscha", "Le saphir impérial", "Le corindon rubellite", "Le saphir bleu de Ceylan"]],

  ["In what metamorphic geological host rock did the world's most famous historic rubies, such as those from the Mogok Valley in Myanmar, crystallize?",
    ["Metamorphosed pure marine limestones (marbles) formed during continental collisional orogeny", "Alkaline flood basalt flows erupted across oceanic plateau provinces", "Hydrated serpentine peridotites located within subduction trench mélanges", "Deep marine black shales enriched in organic carbon and pyrite nodules"],
    "Dans quelle roche métamorphique les plus célèbres rubis historiques de Mogok en Birmanie ont-ils cristallisé ?",
    ["Des calcaires marins purs métamorphisés en marbres lors d'une orogenèse continentale", "Des coulées de basaltes alcalins épanchées sur des plateaux océaniques", "Des serpentinites hydratées au cœur de mélanges de subduction", "Des schistes noirs marins profonds riches en matière organique et pyrite"]],

  ["Why are marble-hosted rubies exceptionally low in iron impurities, resulting in intense red ultraviolet fluorescence under daylight?",
    ["The original marine sedimentary limestone protolith contained virtually no iron, preventing iron from quenching ruby fluorescence", "High metamorphic temperatures boil off iron atoms as volatile ferric chloride vapor", "Iron atoms are preferentially absorbed into diamonds during regional granulite facies events", "Marble contains active organic chelating enzymes that remove all metallic iron cations"],
    "Pourquoi les rubis issus de marbres sont-ils très pauvres en fer, ce qui décuple leur fluorescence rouge vif au soleil ?",
    ["Le calcaire sédimentaire d'origine ne contenait presque pas de fer, évitant l'extinction de fluorescence", "La température métamorphique vaporise le fer sous forme de chlorure ferrique volatil", "Le fer est préférentiellement absorbé par les diamants lors du métamorphisme de haut grade", "Le marbre contient des chélatants organiques qui éliminent les cations de fer"]],

  ["Which historic high-altitude Himalayan sapphire locality in India produced velvety cornflower-blue sapphires with minute tourmaline inclusions?",
    ["The Zanskar Range in Kashmir (Padar district)", "The Ratnapura alluvial gravel beds in Sri Lanka", "The Pailin volcanic field in Cambodia", "The New England basalt sapphire fields in Australia"],
    "Quel gisement himalayen historique d'altitude en Inde a produit des saphirs bleu bleuet veloutés légendaires ?",
    ["Le district de Padar au Cachemire dans la chaîne de Zanskar", "Les alluvions gemmifères de Ratnapura au Sri Lanka", "Les champs basaltiques de Pailin au Cambodge", "Les gisements volcaniques de Nouvelle-Angleterre en Australie"]],

  ["Which aluminum nesosilicate mineral Al2SiO4(F,OH)2, forming orthorhombic prismatic crystals at hardness 8, produces the prized orange-pink Imperial variety in Ouro Preto, Brazil?",
    ["Topaz", "Spinel", "Grossular garnet", "Spodumene"],
    "Quel nésosilicate d'aluminium Al2SiO4(F,OH)2 de dureté 8 produit la variété précieuse topaze impériale rose orangé à Ouro Preto au Brésil ?",
    ["La topaze", "Le spinelle", "Le grenat grossulaire", "Le spodumène"]],

  ["Which isometric oxide mineral MgAl2O4 was historically confused with ruby, famously exemplified by the Black Prince's Ruby set in the British Imperial State Crown?",
    ["Red spinel", "Red almandine garnet", "Red bixbite beryl", "Red imperial zircon"],
    "Quel oxyde cubique MgAl2O4 a été historiquement confondu avec le rubis, comme sur la couronne impériale britannique (Black Prince's Ruby) ?",
    ["Le spinelle rouge", "Le grenat almandin rouge", "Le béryl bixbite rouge", "Le zircon impérial rouge"]],

  ["What two distinct mineral species are both culturally and commercially termed 'jade'?",
    ["Jadeite (a pyroxene inosilicate) and nephrite (an amphibole inosilicate)", "Chrysoberyl (an oxide) and benitoite (a cyclosilicate)", "Serpentine (a phyllosilicate) and prehnite (an inosilicate)", "Malachite (a carbonate) and turquoise (a phosphate)"],
    "Quelles sont les deux espèces minérales distinctes commercialisées et reconnues sous le nom de jade ?",
    ["La jadéite (pyroxène inosilicate) et la néphrite (amphibole inosilicate)", "Le chrysobéryl (oxyde) et la bénitoïte (cyclosilicate)", "La serpentine (phyllosilicate) et la prehnite (inosilicate)", "La malachite (carbonate) et la turquoise (phosphate)"]],

  ["In what tectonic environment does precious jadeite (NaAlSi2O6) form, requiring high pressure and low temperature conditions?",
    ["In subduction zones where oceanic crust undergoes high-pressure, low-temperature blueschist facies metamorphism", "In shallow continental volcanic calderas during explosive rhyolitic ash eruptions", "Along mid-ocean spreading ridges under low-pressure hydrothermal hydrothermal vents", "In contact metamorphic skarns adjacent to high-temperature basaltic lava flows"],
    "Dans quel environnement tectonique la jadéite (NaAlSi2O6) cristallise-t-elle sous haute pression et basse température ?",
    ["Dans les zones de subduction métamorphisées dans le faciès des schistes bleus", "Dans les caldeiras volcaniques lors d'éruptions rhyolitiques explosives", "Le long des dorsales médio-océaniques autour des sources hydrothermales", "Dans les skarns de métamorphisme de contact bordant des laves basaltiques"]],

  // 71-80: Garnet Supergroup & Crystal Chemistry
  ["What is the general chemical formula for the garnet group of nesosilicates, crystallizing in the isometric (cubic) system?",
    ["X3Y2(SiO4)3, where X is a divalent cation (Ca, Mg, Fe, Mn) and Y is a trivalent cation (Al, Fe, Cr)", "XYSi2O6, where X and Y are alkali and alkaline earth cations in single chains", "X3Y2Si6O18, where six-membered rings coordinate with divalent transition metals", "XY2(AlSi3O10)(OH)2, forming two-dimensional sheet silicates with interlayer potassium"],
    "Quelle formule chimique générale régit le groupe des grenats (nésosilicates) cristallisant dans le système cubique ?",
    ["X3Y2(SiO4)3, où X est un cation divalent (Ca, Mg, Fe, Mn) et Y un cation trivalent (Al, Fe, Cr)", "XYSi2O6, où X et Y sont des cations alcalins disposés en chaînes simples", "X3Y2Si6O18, où des anneaux à six sommets coordonnent des métaux divalents", "XY2(AlSi3O10)(OH)2, formant des feuillets bidimensionnels à potassium"]],

  ["Which pyralspite garnet species Mg3Al2(SiO4)3 is characteristically blood-red and forms in high-pressure mantle peridotites and eclogites?",
    ["Pyrope garnet", "Grossular garnet", "Andradite garnet", "Uvarovite garnet"],
    "Quel grenat de la série pyralspite Mg3Al2(SiO4)3 est rouge sang et cristallise dans les péridotites et éclogites du manteau ?",
    ["Le grenat pyrope", "Le grenat grossulaire", "Le grenat andradite", "Le grenat ouvarovite"]],

  ["Which iron-rich garnet Fe3Al2(SiO4)3 is the most common garnet species in regional metamorphic schists and gneisses?",
    ["Almandine garnet", "Spessartine garnet", "Grossular garnet", "Demantoid garnet"],
    "Quel grenat ferrifère Fe3Al2(SiO4)3 est l'espèce la plus répandue dans les schistes et gneiss métamorphiques régionaux ?",
    ["Le grenat almandin", "Le grenat spessartine", "Le grenat grossulaire", "Le grenat démantoïde"]],

  ["Which manganese-rich garnet Mn3Al2(SiO4)3 displays an intense mandarin-orange color and occurs in granitic pegmatites and manganese skarns?",
    ["Spessartine garnet", "Uvarovite garnet", "Pyrope garnet", "Melanite garnet"],
    "Quel grenat riche en manganèse Mn3Al2(SiO4)3 présente une couleur orange mandarine vive dans les pegmatites granitiques ?",
    ["Le grenat spessartine", "Le grenat ouvarovite", "Le grenat pyrope", "Le grenat mélanite"]],

  ["Which ugrandite garnet species Ca3Al2(SiO4)3 includes the celebrated green tsavorite gemstone colored by vanadium and chromium?",
    ["Grossular garnet", "Pyrope garnet", "Almandine garnet", "Spessartine garnet"],
    "Quel grenat de la série ugrandite Ca3Al2(SiO4)3 comprend la tsavorite verte colorée par le vanadium et le chrome ?",
    ["Le grenat grossulaire", "Le grenat pyrope", "Le grenat almandin", "Le grenat spessartine"]],

  ["Which rare, brilliant green variety of andradite garnet Ca3Fe2(SiO4)3 from the Ural Mountains exhibits higher dispersion than diamond (0.057)?",
    ["Demantoid garnet", "Tsavorite garnet", "Hessonite garnet", "Rhodolite garnet"],
    "Quelle variété rare et éclatante de grenat andradite vert d'Oural présente une dispersion supérieure à celle du diamant (0,057) ?",
    ["Le grenat démantoïde", "Le grenat tsavorite", "Le grenat hessonite", "Le grenat rhodolite"]],

  ["What diagnostic curved, fibrous mineral inclusion of chrysotile asbestos ('horsetail inclusion') identifies an authentic Russian demantoid garnet?",
    ["A horsetail inclusion composed of curved fibrous chrysotile threads radiating from a chromite crystal", "A three-phase inclusion containing brine, carbon dioxide gas, and a halite daughter crystal", "A straight silk lattice of rutile needles intersecting at ninety-degree perpendicular angles", "A dendritic manganese oxide moss pattern growing along basal cleavage fractures"],
    "Quelle inclusion fibreuse typique en queue de cheval (chrysotile) identifie formellement un grenat démantoïde de l'Oural ?",
    ["Une inclusion en queue de cheval composée de fibres courbes rayonnant d'un cristal de chromite", "Une inclusion triphasée contenant de la saumure, du gaz CO2 et un cube de sel gemme", "Un réseau de soies de rutile rectilignes s'entrecroisant à angle droit", "Une dendrite d'oxyde de manganèse en mousse se développant le long des plans de clivage"]],

  ["Which vivid emerald-green garnet species Ca3Cr2(SiO4)3 forms sparkling druses of tiny dodecahedral crystals in chromite deposits?",
    ["Uvarovite garnet", "Topazolite garnet", "Almandine garnet", "Pyrope garnet"],
    "Quel grenat vert émeraude Ca3Cr2(SiO4)3 forme de scintillantes druses de petits dodécaèdres dans les gisements de chromite ?",
    ["Le grenat ouvarovite", "Le grenat topazolite", "Le grenat almandin", "Le grenat pyrope"]],

  ["What popular purple-red intermediate garnet gemstone represents an isomorphic mixture of pyrope and almandine in an approximate 2:1 ratio?",
    ["Rhodolite garnet", "Hessonite garnet", "Malaia garnet", "Tsavorite garnet"],
    "Quel grenat rouge violacé très prisé correspond à un mélange isomorphe de pyrope et d'almandin dans un rapport 2:1 environ ?",
    ["Le grenat rhodolite", "Le grenat hessonite", "Le grenat malaia", "Le grenat tsavorite"]],

  ["What causes the rare color-change phenomenon observed in certain garnets from Madagascar and East Africa, shifting from blue-green to purple-red?",
    ["Trace vanadium and chromium impurities balanced with low transmission windows in the green and red spectral regions", "Natural radioactive beta-particle emission from trapped monazite micro-inclusions", "Progressive solar heating altering the structural oxidation state of iron cations during observation", "Reversible structural phase transitions between cubic and tetragonal crystal classes under warm light"],
    "Quelle est la cause du changement de couleur bleu-vert à rouge pourpre de certains grenats de Madagascar ?",
    ["Des traces de vanadium et de chrome combinées à des fenêtres de transmission dans le vert et le rouge", "Une émission radioactive de particules bêta par des micro-inclusions de monazite", "Un échauffement solaire modifiant l'état d'oxydation des cations de fer au cours de la mesure", "Des transitions structurales réversibles entre les systèmes cubique et quadratique"]],

  // 81-90: Quartz Varieties, Chalcedony & Secondary Gems
  ["What polymorph of silicon dioxide (SiO2) is stable under Earth surface ambient conditions, forming trigonal prismatic crystals terminated by rhombohedra?",
    ["Alpha-quartz (low quartz)", "Beta-cristobalite", "Coesite", "Stishovite"],
    "Quel polymorphe du dioxyde de silicium (SiO2) est stable aux conditions ambiantes de surface sous forme de prismes trigonaux ?",
    ["Le quartz alpha (quartz de basse température)", "La cristobalite bêta", "La coésite", "La stishovite"]],

  ["What ultra-high-pressure polymorph of silica with rutile octahedral coordination (where silicon is coordinated by six oxygens) forms during meteorite impacts?",
    ["Stishovite", "Tridymite", "Chalcedony", "Opal-CT"],
    "Quel polymorphe de silice de très haute pression à coordination octaédrique (silicium hexacoordonné) naît des impacts météoritiques ?",
    ["La stishovite", "La tridymite", "La calcédoine", "L'opale-CT"]],

  ["What produces the purple to violet color in natural gem amethyst quartz?",
    ["Trace ferric iron (Fe3+) substituting for silicon, followed by natural ionizing irradiation creating color centers (Fe4+)", "Trace manganese cations replacing silicon in tetrahedral sites without radiation", "Microscopic copper inclusions dispersed uniformly through the crystal lattice", "Charge transfer between titanium and cobalt in oxygen vacancies"],
    "Quelle est l'origine de la couleur violette de l'améthyste naturelle ?",
    ["Du fer ferrique (Fe3+) irradié par la radioactivité naturelle créant des centres colorés (Fe4+)", "Du manganèse se substituant au silicium dans les sites tétraédriques sans radiation", "Des inclusions microscopiques de cuivre réparties uniformément dans le réseau", "Un transfert de charge entre le titane et le cobalt au sein de lacunes d'oxygène"]],

  ["What microcrystalline and cryptocrystalline fibrous variety of quartz forms nodules and geodes in volcanic and sedimentary rocks?",
    ["Chalcedony (including agate and jasper)", "Pegmatitic smoky quartz", "Rock crystal quartz", "Metamorphic quartzite"],
    "Quelle variété microcristalline fibreuse de quartz forme des géodes et nodules rubanés dans les roches volcaniques ?",
    ["La calcédoine (comprenant l'agate et le jaspe)", "Le quartz enfumé pegmatitique", "Le cristal de roche transparent", "Le quartzite métamorphique"]],

  ["What cryptocrystalline chalcedony variety features concentric, rhythmic banding of different colors deposited in volcanic gas vesicle cavities?",
    ["Agate", "Obsidian", "Flint", "Chert"],
    "Quelle variété de calcédoine présente des bandes concentriques rythmées de diverses couleurs déposées dans d'anciennes vésicules volcaniques ?",
    ["L'agate", "L'obsidienne", "Le silex", "Le chert"]],

  ["What mineraloid consists of hydrated amorphous silica spheres arranged in regular or irregular arrays with 3 to 21 percent water (SiO2·nH2O)?",
    ["Opal", "Quartz", "Zircon", "Spinel"],
    "Quel minéraloïde est constitué de billes de silice amorphe hydratée contenant de 3 à 21 % d'eau (SiO2·nH2O) ?",
    ["L'opale", "Le quartz", "Le zircon", "Le spinelle"]],

  ["Which country produces over 90 percent of the global supply of precious opal, famously sourced from Coober Pedy, Lightning Ridge, and Mintabie?",
    ["Australia", "Brazil", "Ethiopia", "Mexico"],
    "Quel pays produit plus de 90 % de l'offre mondiale d'opale noble, notamment à Coober Pedy et Lightning Ridge ?",
    ["L'Australie", "Le Brésil", "L'Éthiopie", "Le Mexique"]],

  ["Which hydrous copper aluminum phosphate mineral CuAl6(PO4)4(OH)8·4H2O forms cryptocrystalline sky-blue nodules in arid weathering zones?",
    ["Turquoise", "Lapis lazuli", "Malachite", "Chrysocolla"],
    "Quel phosphate hydraté de cuivre et d'aluminium CuAl6(PO4)4(OH)8·4H2O forme des nodules bleu ciel dans les zones d'altération arides ?",
    ["La turquoise", "Le lapis-lazuli", "La malachite", "La chrysocolle"]],

  ["What metamorphic rock prized since antiquity consists predominantly of the feldspathoid lazurite, together with calcite and sparkling golden pyrite specks?",
    ["Lapis lazuli", "Sodalite rock", "Unakite granite", "Tiger's eye quartz"],
    "Quelle roche métamorphique prisée depuis l'Antiquité est formée de lazurite bleue, de calcite blanche et de paillettes dorées de pyrite ?",
    ["Le lapis-lazuli", "La sodalite massive", "Le granite unakite", "Le quartz œil-de-tigre"]],

  ["What yellow-green pyroxene gemstone (LiAlSi2O6) forms transparent prismatic crystals in lithium-rich pegmatites alongside lilac kunzite?",
    ["Hiddenite", "Diopside", "Augite", "Enstatite"],
    "Quel pyroxène gemme jaune-vert (LiAlSi2O6) cristallise dans les pegmatites lithinifères aux côtés de la kunzite lilas ?",
    ["L'hiddénite", "Le diopside", "L'augite", "L'enstatite"]],

  // 91-100: Metamict Minerals, Placer Deposits & Gem Treatments
  ["What geological process describes the progressive breakdown of a mineral's crystalline lattice into an amorphous state due to self-irradiation from radioactive decay?",
    ["Metamictization, famously observed in uranium- and thorium-bearing zircon", "Hydrothermal leaching of alkali feldspars into kaolinite clay", "Dolomitization of shallow marine biogenic carbonate muds", "Exsolution unmixing of homogeneous solid solutions during slow cooling"],
    "Quel processus détruit progressivement le réseau cristallin d'un minéral par auto-irradiation radioactive interne ?",
    ["La métamictisation, observée dans les zircons riches en uranium et thorium", "Le lessivage hydrothermal des feldspaths en kaolinite", "La dolomitisation des boues carbonatées marines", "L'exsolution d'une solution solide au cours du refroidissement"]],

  ["Why is zircon (ZrSiO4) indispensable in geochronology for dating Earth's oldest rocks and continental crust evolution?",
    ["Zircon incorporates uranium into its crystal lattice while strongly rejecting lead during crystallization, functioning as a closed U-Pb radiometric clock", "Zircon undergoes spontaneous nuclear fusion that produces helium gas at a constant linear rate", "Zircon contains trapped atmospheric carbon-14 that remains stable for billions of years", "Zircon crystals exclusively form during geomagnetic dipole polarity reversal transitions"],
    "Pourquoi le zircon (ZrSiO4) est-il l'outil roi de la géochronologie pour dater les plus vieilles roches de la croûte ?",
    ["Le zircon incorpore l'uranium et rejette le plomb lors de sa croissance, formant un géochronomètre U-Pb étanche", "Le zircon réalise une fusion nucléaire spontanée libérant de l'hélium à vitesse constante", "Le zircon contient du carbone 14 atmosphérique piégé stable sur des milliards d'années", "Les cristaux de zircon ne se forment que lors des inversions magnétiques globales"]],

  ["What oldest known terrestrial fragments of Earth's crust, dated to approximately 4.4 billion years ago, were discovered in the Jack Hills of Western Australia?",
    ["Detrital zircon crystals", "Detrital diamond crystals", "Volcanic basalt pillow lavas", "Fossilized stromatolite mounds"],
    "Quels plus anciens fragments connus de la croûte terrestre, datés de 4,4 milliards d'années, ont été trouvés dans les Jack Hills en Australie ?",
    ["Des cristaux de zircon détritique", "Des cristaux de diamant détritique", "Des laves en coussins de basalte", "Des monticules de stromatolites fossiles"]],

  ["What type of secondary sedimentary mineral deposit forms when heavy, weathering-resistant minerals like gold, diamond, ruby, and sapphire concentrate in river gravels?",
    ["A placer deposit (alluvial gem gravel)", "An evaporite salt pan basin", "A banded iron formation (BIF)", "A contact metamorphic skarn"],
    "Quel gisement sédimentaire secondaire concentre les minéraux denses et inaltérables comme l'or, le diamant et le saphir dans les rivières ?",
    ["Un gisement alluvionnaire de type placer", "Un bassin d'évaporites de saline", "Une formation ferrifère rubanée (BIF)", "Un skarn de métamorphisme de contact"]],

  ["Which island nation in the Indian Ocean is historically celebrated as the 'Island of Gems' (Ratna Dweepa) for its extraordinarily rich alluvial gem gravels (illam)?",
    ["Sri Lanka", "Madagascar", "Iceland", "Cyprus"],
    "Quelle nation insulaire de l'océan Indien est historiquement surnommée l'Île aux Gemmes pour ses alluvions gemmifères (illam) ?",
    ["Le Sri Lanka", "Madagascar", "L'Islande", "Chypre"]],

  ["What standard gemological enhancement heating process dissolves rutile silk needles and diffuses iron and titanium to enhance the blue color of sapphires?",
    ["Thermal heat treatment in oxidizing or reducing furnaces at temperatures of 1200°C to 1800°C", "Gamma-ray nuclear reactor irradiation at cryogenic temperatures", "Hydrothermal autoclave acid leaching in pressurized quartz bombs", "Surface waxing with organic polymer resins at boiling water temperatures"],
    "Quel traitement thermique dissout les aiguilles de rutile et diffuse le fer et le titane pour intensifier le bleu des saphirs ?",
    ["Le traitement thermique en four réducteur ou oxydant entre 1 200 °C et 1 800 °C", "L'irradiation en réacteur nucléaire à température cryogénique", "Le lessivage acide en autoclave hydrothermal sous pression", "L'imprégnation de cire polymère à température d'ébullition"]],

  ["What beryllium treatment technique, introduced in the early 2000s, diffuses light beryllium atoms into corundum crystal lattices to create orange and yellow colors?",
    ["Beryllium lattice diffusion treatment", "Lead glass fracture filling", "Cobalt surface coating", "Paraffin oil clarity enhancement"],
    "Quel procédé de diffusion apparu dans les années 2000 diffuse du béryllium dans le corindon pour créer des teintes orange et jaune ?",
    ["Le traitement par diffusion thermique de béryllium", "Le remplissage de fractures au verre de plomb", "L'enduction de surface au cobalt", "L'imprégnation d'huile de paraffine"]],

  ["What clarity enhancement treatment introduces high-refractive-index molten lead glass into heavily fractured ruby crystals to mask cracks?",
    ["Lead-glass fracture filling", "Aniline dye staining", "Polymer resin coating", "Thermal laser drilling"],
    "Quel traitement de clarté injecte du verre de plomb fondu de haut indice de réfraction dans les fissures d'un rubis pour les masquer ?",
    ["Le remplissage des fractures au verre de plomb", "La teinture à l'aniline colorée", "Le vernissage par résine polymère", "Le perçage thermique au laser"]],

  ["Which historical laboratory technique, patented by Auguste Verneuil in 1902, was the first commercially successful method to synthesize rubies and sapphires?",
    ["The flame-fusion (Verneuil) process, dropping powdered alumina through an oxyhydrogen flame", "The hydrothermal growth process inside steel autoclaves", "The flux-melt growth method using lithium molybdate solvents", "The floating-zone laser crystal pulling technique"],
    "Quel procédé historique breveté par Auguste Verneuil en 1902 fut le premier à synthétiser des rubis et saphirs à l'échelle industrielle ?",
    ["Le procédé de fusion à la flamme de Verneuil faisant chuter de l'alumine dans une flamme", "Le procédé hydrothermale en autoclave d'acier", "La méthode par dissolution en fondant de molybdate de lithium", "La technique de tirage laser en zone flottante"]],

  ["What optical instrument uses the critical angle of total internal reflection to measure the refractive index of flat-polished gemstones accurately?",
    ["A gemological refractometer", "A polariscope with crossed polarizing filters", "A hydrostatic specific gravity balance", "A diffraction grating spectroscope"],
    "Quel instrument mesure l'indice de réfraction d'une gemme polie en utilisant l'angle critique de réflexion totale interne ?",
    ["Le réfractomètre gemmologique", "Le polariscope à filtres polarisants croisés", "La balance hydrostatique de densité relative", "Le spectroscope à réseau de diffraction"]]
];

if (Q.length !== 100) throw new Error(`Expected 100 questions, got ${Q.length}`);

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
  tags: ['minerals', 'geology'],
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

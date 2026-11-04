const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'biochemistry-and-enzymatic-catalysis';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // 1-10: Fundamental Concepts of Catalysis & Active Sites
  ["How do biological enzymes accelerate the rate of chemical reactions without altering overall thermodynamic equilibrium?",
    ["By lowering the activation energy barrier of the transition state", "By shifting the chemical equilibrium constant toward products", "By increasing the net standard Gibbs free energy change of the reaction", "By raising the thermal kinetic energy of reactant substrate molecules"],
    "Comment les enzymes biologiques accélèrent-elles les réactions chimiques sans modifier l'équilibre thermodynamique global ?",
    ["En abaissant la barrière d'énergie d'activation de l'état de transition", "En déplaçant la constante d'équilibre chimique vers les produits", "En augmentant la variation d'énergie libre standard de Gibbs de la réaction", "En élevant l'énergie cinétique thermique des molécules de substrat"]],

  ["Which thermodynamic parameter remains completely unchanged when an uncatalyzed reaction is accelerated by an enzyme?",
    ["The standard Gibbs free energy change of the reaction", "The Gibbs free energy of activation for the forward step", "The rate constant of the catalyzed forward reaction", "The half-life of the transition state complex"],
    "Quel paramètre thermodynamique demeure strictement inchangé lorsqu'une réaction non catalysée est accélérée par une enzyme ?",
    ["La variation d'énergie libre standard de Gibbs de la réaction", "L'énergie libre d'activation de Gibbs pour l'étape directe", "La constante de vitesse de la réaction directe catalysée", "La demi-vie du complexe de l'état de transition"]],

  ["Which model of enzyme-substrate binding, proposed by Daniel Koshland in 1958, posits that the enzyme active site undergoes conformational realignment upon binding its substrate?",
    ["The induced-fit model", "The lock-and-key model", "The concerted symmetry model", "The sequential displacement model"],
    "Quel modèle de liaison enzyme-substrat, proposé par Daniel Koshland en 1958, postule que le site actif subit un réarrangement conformationnel lors de la fixation du substrat ?",
    ["Le modèle de l'ajustement induit", "Le modèle de la clé et de la serrure", "Le modèle concerté de symétrie", "Le modèle du déplacement séquentiel"]],

  ["According to transition state theory first applied to enzymology by Linus Pauling, what is the primary determinant of enzymatic catalytic power?",
    ["Preferential and tighter binding to the transition state compared to the ground state substrate", "Rapid covalent immobilization of reacting substrate molecules on peripheral allosteric regulatory domains", "Electrostatically repelling product molecules from entering nearby hydration shells", "Maintaining an inflexible crystalline geometry throughout catalytic turnover"],
    "Selon la théorie de l'état de transition appliquée à l'enzymologie par Linus Pauling, quel est le déterminant fondamental du pouvoir catalytique d'une enzyme ?",
    ["Une affinité préférentielle et plus forte pour l'état de transition que pour le substrat à l'état fondamental", "L'immobilisation covalente rapide des réactifs sur des domaines régulateurs allostériques périphériques de l'enzyme", "La répulsion électrostatique des produits hors des couches d'hydratation environnantes", "Le maintien d'une géométrie cristalline rigide tout au long du cycle catalytique"]],

  ["What catalytic mechanism relies on the precise structural positioning of reacting functional groups to increase their effective local concentration?",
    ["Approximation and orientation catalysis", "General acid-base proton transfer catalysis", "Transient covalent intermediate catalysis", "Metal ion coordination redox catalysis"],
    "Quel mécanisme catalytique repose sur le positionnement structural précis des groupes fonctionnels pour accroître leur concentration locale effective ?",
    ["La catalyse par approximation et orientation", "La catalyse acido-basique générale par transfert de protons", "La catalyse par intermédiaire covalent transitoire", "La catalyse par coordination redox d'ions métalliques"]],

  ["Why are non-catalytic amino acid residues situated away from the catalytic cleft essential for optimal enzyme functionality?",
    ["They maintain the three-dimensional tertiary scaffold that correctly positions active site residues", "They participate directly in nucleophilic attacks on the substrate carbonyl backbone during transition state turnover", "They form covalent crosslinks with circulating plasma transport proteins", "They synthesize prosthetic cofactors de novo during structural denaturation"],
    "Pourquoi des résidus d'acides aminés non catalytiques éloignés de la fente catalytique sont-ils indispensables au fonctionnement enzymatique ?",
    ["Ils maintiennent l'architecture tertiaire tridimensionnelle positionnant les résidus du site actif", "Ils participent directement à l'attaque nucléophile sur le squelette carbonylé du substrat lors du cycle catalytique", "Ils forment des liaisons covalentes avec les protéines plasmatiques circulantes", "Ils synthétisent des cofacteurs prosthétiques de novo lors de la dénaturation"]],

  ["What catalytic strategy is illustrated by the transient formation of a covalent enzyme-substrate intermediate during bond cleavage?",
    ["Covalent or nucleophilic catalysis", "Electrostatic transition-state destabilization", "Solvent-assisted entropy trapping", "Steric ground-state strain amplification"],
    "Quelle stratégie catalytique est illustrée par la formation transitoire d'un intermédiaire covalent enzyme-substrat lors du clivage d'une liaison ?",
    ["La catalyse covalente ou nucléophile", "La déstabilisation électrostatique de l'état de transition", "Le piégeage entropique assisté par le solvant", "L'amplification stérique des contraintes fondamentales"]],

  ["How does ground-state destabilization of the enzyme-substrate complex contribute to accelerating reaction rates?",
    ["It decreases the activation energy gap between the ES complex and the transition state", "It raises the thermal unfolding stability of the unliganded native enzyme structure in aqueous solution", "It prevents the release of products into the bulk surrounding aqueous solvent", "It permanently hydrolyzes structural disulfide bonds within the catalytic pocket"],
    "Comment la déstabilisation de l'état fondamental du complexe enzyme-substrat contribue-t-elle à accélérer la réaction ?",
    ["Elle réduit l'écart d'énergie d'activation entre le complexe ES et l'état de transition", "Elle augmente la stabilité thermique de la structure native de l'enzyme libre en solution aqueuse physiologique", "Elle empêche la libération des produits formés dans le solvant aqueux environnant", "Elle hydrolyse définitivement les ponts disulfures au sein de la poche catalytique"]],

  ["Which amino acid side chain frequently serves as both a proton donor and a proton acceptor in active sites near physiological pH?",
    ["Histidine, because its imidazole ring has a pKa close to neutrality (~6.0)", "Arginine, because its guanidinium group is permanently deprotonated at pH 7.4", "Aspartate, because its carboxylate group remains strictly protonated in neutral buffers", "Leucine, because its branched aliphatic chain donates protons via inductive effects"],
    "Quelle chaîne latérale d'acide aminé agit fréquemment comme donneur et accepteur de protons dans les sites actifs au pH physiologique ?",
    ["L'histidine, car son cycle imidazole possède un pKa proche de la neutralité (~6,0)", "L'arginine, car son groupe guanidinium est déprotoné en permanence à pH 7,4", "L'aspartate, car son groupement carboxylate reste strictement protoné à pH neutre", "La leucine, car sa chaîne aliphatique ramifiée cède des protons par effet inductif"]],

  ["What thermodynamic penalty must be overcome by favorable enzyme-substrate binding interactions during catalytic complex assembly?",
    ["The loss of translational and rotational configurational entropy of the reacting partners", "The gain in conformational entropy resulting from backbone peptide bond isomerization", "The endothermic enthalpy of bulk water crystallization around polar side chains", "The spontaneous conversion of standard chemical enthalpy into mechanical torque"],
    "Quelle pénalité thermodynamique doit être surmontée par les interactions favorables de liaison lors de la formation du complexe catalytique ?",
    ["La perte d'entropie conformationnelle translationnelle et rotationnelle des réactifs", "Le gain d'entropie conformationnelle issu de l'isomérisation des liaisons peptidiques", "L'enthalpie endothermique de cristallisation de l'eau autour des chaînes polaires", "La conversion spontanée de l'enthalpie chimique standard en couple mécanique"]],

  // 11-20: Enzyme Kinetics (Michaelis-Menten, Parameters, Plots)
  ["What does the Michaelis constant (Km) represent in steady-state Michaelis-Menten enzyme kinetics?",
    ["The substrate concentration at which the initial reaction velocity reaches half of Vmax", "The maximum initial velocity achieved by the enzyme at saturating substrate levels", "The rate constant for the catalytic conversion of enzyme-bound substrate into free product", "The equilibrium constant for the dissociation of enzyme-inhibitor complexes"],
    "Que représente la constante de Michaelis (Km) dans la cinétique enzymatique de Michaelis-Menten à l'état quasi-stationnaire ?",
    ["La concentration en substrat pour laquelle la vitesse initiale atteint la moitié de Vmax", "La vitesse initiale maximale atteinte par l'enzyme à saturation complète du substrat", "La constante de vitesse de conversion catalytique du substrat lié en produit libre", "La constante d'équilibre de dissociation des complexes enzyme-inhibiteur"]],

  ["Which mathematical assumption underpins Briggs and Haldane's steady-state derivation of the Michaelis-Menten equation?",
    ["The concentration of the enzyme-substrate complex remains approximately constant over time", "The substrate is rapidly depleted into equilibrium products long before the initial velocity measurement begins", "The rate constant for product formation is infinitely greater than substrate binding", "The total enzyme concentration significantly exceeds the initial substrate concentration"],
    "Quelle hypothèse mathématique sous-tend la dérivation de l'équation de Michaelis-Menten à l'état quasi-stationnaire par Briggs et Haldane ?",
    ["La concentration du complexe enzyme-substrat demeure approximativement constante au cours du temps", "Le substrat est rapidement épuisé en produits d'équilibre bien avant le début des mesures cinétiques initiales", "La constante de formation du produit est infiniment supérieure à celle de liaison du substrat", "La concentration totale en enzyme dépasse largement la concentration initiale de substrat"]],

  ["What catalytic property is quantified by the turnover number (kcat) of an enzyme?",
    ["The number of substrate molecules converted to product per active site per unit of time", "The affinity of the unliganded enzyme active pocket for allosteric activators", "The number of active subunits present within a multimeric holoenzyme assembly", "The activation energy barrier required to ionize catalytic water molecules in the active site"],
    "Quelle propriété catalytique est quantifiée par le turnover ou constante catalytique (kcat) d'une enzyme ?",
    ["Le nombre de molécules de substrat converties en produit par site actif par unité de temps", "L'affinité de la poche active de l'enzyme non liée pour les activateurs allostériques", "Le nombre de sous-unités actives présentes au sein d'une assemblée d'holoenzyme multimérique", "La barrière d'énergie d'activation requise pour ioniser les molécules d'eau catalytiques"]],

  ["Why is the ratio kcat / Km defined as the catalytic efficiency or specificity constant of an enzyme?",
    ["It reflects both catalytic turnover rate and substrate binding affinity at low substrate concentrations", "It equals the asymptotic slope of the velocity curve when substrate concentration approaches infinite saturation", "It measures the precise stoichiometric ratio of product molecules synthesized per ATP consumed", "It dictates whether the enzyme functions via a sequential or double-displacement mechanism"],
    "Pourquoi le rapport kcat / Km est-il défini comme l'efficacité catalytique ou constante de spécificité d'une enzyme ?",
    ["Il reflète à la fois la vitesse catalytique et l'affinité de liaison à faible concentration de substrat", "Il est égal à la pente asymptotique de la courbe de vitesse lorsque le substrat approche la saturation complète", "Il mesure le rapport stœchiométrique exact de molécules de produit formées par ATP consommé", "Il dicte si l'enzyme fonctionne selon un mécanisme séquentiel ou à double déplacement"]],

  ["What theoretical upper ceiling limits the catalytic efficiency (kcat / Km) of a kinetically perfected enzyme?",
    ["The diffusion-controlled collision rate of enzyme and substrate in aqueous solution (~10^8 to 10^9 M^-1 s^-1)", "The maximum theoretical propagation velocity of light through dense macromolecular aqueous cytosolic matrices", "The maximum vibrational frequency of covalent peptide amide carbonyl bonds", "The rate of spontaneous water autodissociation into hydronium and hydroxide ions"],
    "Quelle limite supérieure théorique plafonne l'efficacité catalytique (kcat / Km) d'une enzyme cinétiquement parfaite ?",
    ["La vitesse de collision contrôlée par la diffusion en solution aqueuse (~10^8 à 10^9 M^-1 s^-1)", "La vitesse maximale théorique de propagation de la lumière à travers la matrice cytosolique macromoléculaire dense", "La fréquence maximale de vibration des liaisons amides peptidiques intramoléculaires", "La vitesse de dissociation spontanée de l'eau en ions hydronium et hydroxyde"]],

  ["In a Lineweaver-Burk double-reciprocal plot (1/V versus 1/S), what does the x-intercept represent?",
    ["The negative reciprocal of the Michaelis constant (-1 / Km)", "The reciprocal of the maximum velocity (1 / Vmax)", "The negative reciprocal of the maximum velocity (-1 / Vmax)", "The slope ratio of the double-reciprocal plot (Km / Vmax)"],
    "Sur une représentation en double inverse de Lineweaver-Burk (1/V en fonction de 1/S), que représente l'ordonnée à l'origine sur l'axe des abscisses ?",
    ["L'inverse négatif de la constante de Michaelis (-1 / Km)", "L'inverse de la vitesse maximale (1 / Vmax)", "L'inverse négatif de la vitesse maximale (-1 / Vmax)", "Le rapport de pente de la droite de Lineweaver-Burk (Km / Vmax)"]],

  ["In a Lineweaver-Burk double-reciprocal plot, what does the y-intercept represent?",
    ["The reciprocal of the maximum reaction velocity (1 / Vmax)", "The negative reciprocal of the Michaelis constant (-1 / Km)", "The ratio of maximum velocity to Michaelis constant (Vmax / Km)", "The catalytic specificity constant (kcat / Km)"],
    "Sur une représentation en double inverse de Lineweaver-Burk, que représente l'intersection de la droite avec l'axe des ordonnées ?",
    ["L'inverse de la vitesse maximale de réaction (1 / Vmax)", "L'inverse négatif de la constante de Michaelis (-1 / Km)", "Le rapport de la vitesse maximale sur le Km (Vmax / Km)", "La constante de spécificité catalytique (kcat / Km)"]],

  ["What plotting method graphs V versus V / S and provides a more uniform distribution of experimental error than the Lineweaver-Burk plot?",
    ["The Eadie-Hofstee plot", "The Scatchard binding curve", "The Michaelis saturation hyperbola", "The Ramachandran dihedral projection"],
    "Quel graphique représentant V en fonction de V / S offre une distribution d'erreurs expérimentales plus homogène que le tracé de Lineweaver-Burk ?",
    ["Le tracé d'Eadie-Hofstee", "La courbe de liaison de Scatchard", "L'hyperbole de saturation de Michaelis", "La projection dièdre de Ramachandran"]],

  ["What is the reaction order with respect to substrate when substrate concentration is substantially lower than Km (S << Km)?",
    ["First-order kinetics, where velocity is directly proportional to substrate concentration", "Zero-order kinetics, where reaction velocity is completely independent of substrate levels", "Second-order kinetics, where velocity varies inversely with the square of substrate level", "Fractional half-order kinetics, governed by diffusion across cytoplasmic membranes"],
    "Quel est l'ordre de réaction par rapport au substrat lorsque sa concentration est très inférieure au Km (S << Km) ?",
    ["Un ordre un, où la vitesse initiale est directement proportionnelle à la concentration en substrat", "Un ordre zéro, où la vitesse de réaction est totalement indépendante du niveau de substrat", "Un ordre deux, où la vitesse varie inversement avec le carré de la concentration de substrat", "Un ordre demi-fractionnaire, gouverné par la diffusion membranaire cytoplasmique"]],

  ["What is the reaction order with respect to substrate when substrate concentration is vastly higher than Km (S >> Km)?",
    ["Zero-order kinetics, where the reaction velocity approaches Vmax and becomes independent of S", "First-order kinetics, where the reaction velocity increases linearly with additional concentrations of substrate", "Second-order kinetics, characterized by exponential acceleration of product yield", "Third-order kinetics, where reaction velocity depends on triple collisions"],
    "Quel est l'ordre de réaction par rapport au substrat lorsque sa concentration dépasse très largement le Km (S >> Km) ?",
    ["Un ordre zéro, où la vitesse de réaction approche Vmax et devient indépendante de S", "Un ordre un, où la vitesse initiale augmente de façon strictement linéaire avec tout apport de substrat additionnel", "Un ordre deux, caractérisé par une accélération exponentielle du rendement", "Un ordre trois, où la vitesse de réaction dépend de collisions triples simultanées"]],

  // 21-30: Enzyme Inhibition (Competitive, Uncompetitive, Mixed, Irreversible)
  ["How does a classical competitive inhibitor affect the kinetic parameters Km and Vmax of an enzyme?",
    ["It increases the apparent Km without altering the maximum velocity Vmax", "It decreases the maximum velocity Vmax without altering the Michaelis constant Km", "It decreases both apparent Km and Vmax in equal stoichiometric proportions", "It increases both apparent Km and Vmax simultaneously across all substrate levels"],
    "Comment un inhibiteur compétitif classique modifie-t-il les paramètres cinétiques Km et Vmax d'une enzyme ?",
    ["Il augmente le Km apparent sans modifier la vitesse maximale Vmax", "Il diminue la vitesse maximale Vmax sans modifier la constante de Michaelis Km", "Il diminue à la fois le Km apparent et la Vmax dans des proportions égales", "Il augmente simultanément le Km apparent et la Vmax à toute concentration"]],

  ["Why can competitive inhibition be completely overcome by adding sufficiently high concentrations of natural substrate?",
    ["Substrate molecules outcompete inhibitor molecules for reversible binding to the same active site", "Excess substrate molecules covalently cleave the inhibitor into inactive monomeric metabolites within the active cleft", "Substrate promotes the proteolytic degradation of the inhibitor via the 20S proteasome", "High substrate levels trigger allosteric occlusion of the secondary regulatory binding site"],
    "Pourquoi l'inhibition compétitive peut-elle être totalement levée en augmentant suffisamment la concentration en substrat naturel ?",
    ["Les molécules de substrat supplantent l'inhibiteur par compétition réversible sur le site actif", "L'excès de molécules de substrat clive de manière covalente l'inhibiteur en métabolites inactifs au sein de la fente active", "Le substrat stimule la dégradation protéolytique de l'inhibiteur par le protéasome 20S", "Les fortes doses de substrat provoquent l'occlusion allostérique du site régulateur"]],

  ["Which pattern of kinetic parameter changes uniquely diagnosticates an uncompetitive inhibitor?",
    ["Both apparent Km and Vmax decrease by the exact same mathematical factor (alpha prime)", "Apparent Km increases while maximum velocity Vmax remains strictly invariant across all inhibitor concentrations", "Vmax decreases while apparent Km remains completely unaffected by inhibitor binding", "Apparent Km increases while Vmax decreases as independent non-identical functions"],
    "Quelle modification caractéristique des paramètres cinétiques diagnostique formellement un inhibiteur incompétitif ?",
    ["Le Km apparent et la Vmax diminuent tous deux selon le même facteur mathématique (alpha prime)", "Le Km apparent augmente tandis que la vitesse maximale Vmax demeure strictement constante à toute concentration", "La Vmax diminue tandis que le Km apparent demeure totalement insensible à l'inhibiteur", "Le Km apparent augmente tandis que la Vmax diminue selon des fonctions distinctes"]],

  ["To which molecular species does an uncompetitive inhibitor exclusively bind during catalytic turnover?",
    ["Exclusively to the pre-formed enzyme-substrate (ES) complex", "Exclusively to the free, unliganded enzyme (E) active site cleft", "Exclusively to the released product molecule in bulk aqueous solvent", "Exclusively to metal cofactors dissolved in the mitochondrial intermembrane space"],
    "À quelle espèce moléculaire un inhibiteur incompétitif se lie-t-il exclusivement durant le cycle catalytique ?",
    ["Exclusivement au complexe enzyme-substrat (ES) préformé", "Exclusivement à la fente du site actif de l'enzyme libre (E) non liée", "Exclusivement à la molécule de produit libérée dans le solvant aqueux environnant", "Exclusivement aux cofacteurs métalliques dissous dans l'espace intermembranaire"]],

  ["In a Lineweaver-Burk plot, what visual pattern of double-reciprocal lines is produced by varying concentrations of an uncompetitive inhibitor?",
    ["A series of parallel lines with identical slopes (Km / Vmax)", "A series of lines intersecting on the vertical y-axis at 1 / Vmax", "A series of lines intersecting on the horizontal x-axis at -1 / Km", "A series of radial lines diverging from the origin coordinates (0, 0)"],
    "Sur un tracé de Lineweaver-Burk, quel profil visuel forment les droites en double inverse en présence d'un inhibiteur incompétitif ?",
    ["Une série de droites parallèles possédant des pentes identiques (Km / Vmax)", "Une série de droites sécantes sur l'axe vertical des ordonnées en 1 / Vmax", "Une série de droites sécantes sur l'axe horizontal des abscisses en -1 / Km", "Une série de droites radiales divergeant à partir de l'origine des coordonnées (0, 0)"]],

  ["How does a pure non-competitive inhibitor (where binding affinities for E and ES are identical) alter enzyme kinetic parameters?",
    ["It decreases Vmax while leaving the apparent Michaelis constant Km completely unchanged", "It increases apparent Km while leaving the maximum velocity Vmax completely unchanged", "It decreases apparent Km while simultaneously increasing maximum velocity Vmax", "It increases both apparent Km and Vmax in exact direct proportion to inhibitor concentration"],
    "Comment un inhibiteur non compétitif pur (pour lequel les affinités pour E et ES sont identiques) modifie-t-il les paramètres cinétiques ?",
    ["Il diminue Vmax tout en laissant la constante de Michaelis Km apparente inchangée", "Il augmente le Km apparent tout en laissant la vitesse maximale Vmax inchangée", "Il diminue le Km apparent tout en augmentant simultanément la vitesse maximale Vmax", "Il augmente à la fois le Km apparent et la Vmax proportionnellement à sa concentration"]],

  ["In a Lineweaver-Burk plot, where do the reciprocal lines intersect in the presence of varying concentrations of a pure non-competitive inhibitor?",
    ["On the horizontal x-axis to the left of the origin at -1 / Km", "On the vertical y-axis above the origin at 1 / Vmax", "In the upper right quadrant of positive values", "At the precise origin point of coordinates (0, 0)"],
    "Sur un tracé de Lineweaver-Burk, où se coupent les droites obtenues en présence de concentrations croissantes d'un inhibiteur non compétitif pur ?",
    ["Sur l'axe horizontal des abscisses à gauche de l'origine en -1 / Km", "Sur l'axe vertical des ordonnées au-dessus de l'origine en 1 / Vmax", "Dans le quadrant supérieur droit des valeurs strictement positives", "Au point précis de l'origine des coordonnées (0, 0)"]],

  ["What type of enzyme inhibition is exemplified by mechanism-based suicide inhibitors that undergo catalytic activation before permanently inactivating the enzyme?",
    ["Irreversible covalent inhibition", "Classical competitive reversible inhibition", "Pure uncompetitive reversible inhibition", "Linear mixed non-competitive inhibition"],
    "Quel type d'inhibition enzymatique est illustré par les inhibiteurs suicides basés sur le mécanisme qui subissent une activation catalytique avant d'inactiver l'enzyme ?",
    ["L'inhibition covalente irréversible", "L'inhibition réversible compétitive classique", "L'inhibition réversible incompétitive pure", "L'inhibition non compétitive mixte linéaire"]],

  ["Which active-site amino acid residue in cyclooxygenase (COX-1 and COX-2) is irreversibly acetylated by aspirin (acetylsalicylic acid)?",
    ["A specific catalytic serine residue", "A conserved active-site cysteine residue", "An invariant regulatory glutamate residue", "A basic proton-shuttling lysine residue"],
    "Quel résidu d'acide aminé du site actif de la cyclooxygénase (COX-1 et COX-2) est acétylé de façon irréversible par l'aspirine (acide acétylsalicylique) ?",
    ["Un résidu sérine catalytique spécifique", "Un résidu cystéine conservé du site actif", "Un résidu glutamate régulateur invariant", "Un résidu lysine basique navette de protons"]],

  ["Which antibiotic irreversibly inhibits bacterial cell-wall transpeptidase by mimicking the D-Ala-D-Ala terminus of bacterial peptidoglycan precursor peptides?",
    ["Penicillin", "Tetracycline", "Streptomycin", "Ciprofloxacin"],
    "Quel antibiotique inhibe irréversiblement la transpeptidase bactérienne en mimant l'extrémité D-Ala-D-Ala des précurseurs du peptidoglycane pariétal ?",
    ["La pénicilline", "La tétracycline", "La streptomycine", "La ciprofloxacine"]],

  // 31-40: Catalytic Mechanisms & Serine Proteases
  ["Which three amino acid residues constitute the canonical catalytic triad found in the active site of chymotrypsin and related serine proteases?",
    ["Serine, histidine, and aspartate", "Serine, glutamate, and lysine", "Cysteine, histidine, and asparagine", "Threonine, arginine, and aspartate"],
    "Quels sont les trois acides aminés qui constituent la triade catalytique canonique du site actif de la chymotripsine et des sérine protéases apparentées ?",
    ["La sérine, l'histidine et l'aspartate", "La sérine, le glutamate et la lysine", "La cystéine, l'histidine et l'asparagine", "La thréonine, l'arginine et l'aspartate"]],

  ["What specific catalytic role is performed by the invariant aspartate residue in the catalytic triad of serine proteases?",
    ["It polarizes and electrostatically positions histidine to act as a potent general base", "It launches the initial nucleophilic attack on the scissile peptide bond carbonyl carbon", "It donates a hydride ion to regenerate the catalytic serine hydroxyl group", "It coordinates a catalytic zinc divalent cation within the specificity pocket"],
    "Quel rôle catalytique spécifique joue le résidu aspartate invariant de la triade catalytique des sérine protéases ?",
    ["Il polarise et positionne électrostatiquement l'histidine pour agir comme base générale puissante", "Il déclenche l'attaque nucléophile initiale sur le carbone carbonylé de la liaison peptidique", "Il fournit un ion hydrure pour régénérer le groupement hydroxyle de la sérine catalytique", "Il coordonne un cation divalent de zinc au sein de la poche de spécificité"]],

  ["What structural microenvironment in chymotrypsin stabilizes the high-energy oxyanion tetrahedral intermediate formed during peptide cleavage?",
    ["The oxyanion hole, formed by backbone amide NH groups of Gly193 and Ser195", "The aromatic hydrophobic binding pocket lined by Phe41 and Trp141", "The zinc coordination sphere comprising three invariant histidine imidazoles", "The peripheral salt bridge connecting Asp189 with basic surface arginines"],
    "Quel microenvironnement structural de la chymotripsine stabilise l'intermédiaire tétraédrique oxyanion de haute énergie lors du clivage peptidique ?",
    ["Le trou oxyanion, formé par les groupements NH peptidiques de Gly193 et Ser195", "La poche de liaison hydrophobe bordée par les résidus Phe41 et Trp141", "La sphère de coordination du zinc comprenant trois imidazoles d'histidines", "Le pont salin périphérique reliant Asp189 à des arginines basiques de surface"]],

  ["Which covalent intermediate is formed between the enzyme and the substrate during the catalytic cycle of chymotrypsin before hydrolysis occurs?",
    ["An acyl-enzyme intermediate esterified to the catalytic serine residue", "A phosphorylated anhydride intermediate anchored to the catalytic histidine residue", "A thioester intermediate linked to an invariant cysteine sulfur atom", "A Schiff base imine intermediate conjugated to a catalytic lysine epsilon-amino group"],
    "Quel intermédiaire covalent se forme entre l'enzyme et le substrat lors du cycle catalytique de la chymotripsine avant l'étape d'hydrolyse ?",
    ["Un intermédiaire acyl-enzyme estérifié sur le résidu sérine catalytique", "Un intermédiaire anhydride phosphorylé ancré sur l'histidine catalytique", "Un intermédiaire thioester lié à un atome de soufre d'une cystéine invariante", "Un intermédiaire imine de base de Schiff conjugué à l'amine d'une lysine"]],

  ["What structural feature of trypsin's S1 specificity pocket determines its enzymatic preference for cleaving after basic residues (Lys, Arg)?",
    ["An aspartate residue (Asp189) at the base of the pocket that forms a favorable salt bridge", "A hydrophobic cleft lined with bulky valine and threonine residues that exclude charged chains", "A catalytic zinc ion coordinated by three histidines that binds basic guanidinium groups", "A neutral glycine cage that forms hydrogen bonds exclusively with aromatic side chains"],
    "Quelle caractéristique structurale de la poche de spécificité S1 de la trypsine détermine sa préférence de clivage après les résidus basiques (Lys, Arg) ?",
    ["Un résidu aspartate (Asp189) au fond de la poche formant un pont salin favorable", "Une fente hydrophobe bordée de valines et thréonines volumineuses excluant les charges", "Un ion zinc catalytique coordonné par trois histidines qui fixe les groupes guanidinium", "Une cage de glycines neutres formant des liaisons hydrogène avec les chaînes aromatiques"]],

  ["Why does elastase preferentially cleave peptide bonds following small, uncharged amino acids like alanine and glycine?",
    ["Its S1 pocket is shallow and sterically occluded by bulky valine and threonine side chains", "Its S1 pocket contains two positively charged arginine residues that repel large residues", "Its active site requires covalent interaction with small hydrocarbon rings to achieve turnover", "Its catalytic serine is shielded by an essential calcium bridge unless alanine binds"],
    "Pourquoi l'élastase clive-t-elle préférentiellement les liaisons peptidiques situées après de petits acides aminés neutres comme l'alanine et la glycine ?",
    ["Sa poche S1 est peu profonde et encombrée par des chaînes latérales de valine et thréonine", "Sa poche S1 contient deux résidus arginine chargés positivement qui repoussent les gros résidus", "Son site actif nécessite une liaison covalente avec de petits carbures pour fonctionner", "Sa sérine catalytique est masquée par un pont calcium essentiel sauf en présence d'alanine"]],

  ["What divalent metal cofactor is coordinated by three histidine residues in the active site of carbonic anhydrase to catalyze water hydration of CO2?",
    ["Zinc (Zn2+)", "Magnesium (Mg2+)", "Copper (Cu2+)", "Manganese (Mn2+)"],
    "Quel cofacteur métallique divalent est coordonné par trois résidus histidine dans le site actif de l'anhydrase carbonique pour catalyser l'hydratation du CO2 ?",
    ["Le zinc (Zn2+)", "Le magnésium (Mg2+)", "Le cuivre (Cu2+)", "Le manganèse (Mn2+)"]],

  ["How does the active-site zinc ion accelerate the hydration of carbon dioxide in human carbonic anhydrase?",
    ["By lowering the pKa of coordinated water from 14 to approximately 7, generating a potent nucleophilic hydroxide ion", "By directly oxidizing molecular carbon dioxide into carbon monoxide and gaseous oxygen", "By donating electrons to destabilize the covalent carbon-oxygen double bonds of carbonic acid", "By coordinating bicarbonate ions to prevent their spontaneous diffusion out of red blood cells"],
    "Comment l'ion zinc du site actif accélère-t-il l'hydratation du dioxyde de carbone dans l'anhydrase carbonique humaine ?",
    ["En abaissant le pKa de l'eau coordonnée de 14 à environ 7, formant un nucléophile hydroxyde puissant", "En oxydant directement le dioxyde de carbone moléculaire en monoxyde de carbone et oxygène gazeux", "En cédant des électrons pour déstabiliser les doubles liaisons carbone-oxygène de l'acide carbonique", "En coordonnant les ions bicarbonate pour empêcher leur diffusion hors des globules rouges"]],

  ["Which catalytic mechanism is utilized by lysozyme to hydrolyze beta-1,4-glycosidic bonds in bacterial cell-wall peptidoglycan?",
    ["General acid-base catalysis and covalent catalysis involving Glu35 and Asp52 residues", "Metal-assisted coordination involving active-site magnesium and calcium cations", "Radical abstraction of anomeric hydrogen atoms driven by cobalamin cofactors", "Direct pyrophosphorylation of N-acetylglucosamine driven by cytoplasmic ATP"],
    "Quel mécanisme catalytique le lysozyme utilise-t-il pour hydrolyser les liaisons bêta-1,4-glycosidiques du peptidoglycane bactérien ?",
    ["Une catalyse acido-basique générale et covalente impliquant les résidus Glu35 et Asp52", "Une coordination assistée par des cations métalliques divalents de magnésium et calcium", "Une abstraction radicalaire d'atomes d'hydrogène anomériques par la cobalamine", "Une pyrophosphorylation directe de la N-acétylglucosamine par l'ATP cytosolique"]],

  ["What structural distortion is imposed upon the sugar ring at site D of lysozyme to facilitate bond cleavage?",
    ["Distortion from a stable chair conformation into a strained half-chair or sofa conformation", "Spontaneous non-enzymatic cleavage into an acyclic polyhydroxy aldehyde intermediate in aqueous solution", "Epimerization of all hydroxyl substituents from equatorial to axial orientations", "Coordination with a peripheral tryptophan side chain forming a stable hemiacetal bridge"],
    "Quelle déformation structurale est imposée au cycle glucidique au sous-site D du lysozyme pour faciliter le clivage de la liaison ?",
    ["Une distorsion d'une conformation chaise stable vers une conformation demi-chaise ou sofa sous contrainte", "Un clivage spontané non enzymatique conduisant à la formation d'un aldéhyde polyhydroxylé acyclique en solution", "Une épimérisation de tous les hydroxyles passant d'une orientation équatoriale à axiale", "Une coordination avec un tryptophane périphérique formant un pont hémiacétal stable"]],

  // 41-50: Coenzymes, Prosthetic Groups & Vitamin Cofactors
  ["Which vitamin serves as the dietary biosynthetic precursor for the hydride-transfer coenzymes NAD+ and NADP+?",
    ["Niacin (vitamin B3)", "Thiamine (vitamin B1)", "Riboflavin (vitamin B2)", "Pantothenic acid (vitamin B5)"],
    "Quelle vitamine constitue le précurseur biosynthétique alimentaire des coenzymes de transfert d'hydrure NAD+ et NADP+ ?",
    ["La niacine (vitamine B3)", "La thiamine (vitamine B1)", "La riboflavine (vitamine B2)", "L'acide pantothénique (vitamine B5)"]],

  ["What chemical entity is transferred to the nicotinamide ring of NAD+ when it is reduced to NADH by dehydrogenases?",
    ["A hydride ion (one proton and two electrons)", "Two separate protons and one electron", "A free radical hydroxyl group", "A neutral hydrogen molecule gas"],
    "Quelle entité chimique est transférée sur le noyau nicotinamide du NAD+ lorsqu'il est réduit en NADH par les déshydrogénases ?",
    ["Un ion hydrure (un proton et deux électrons)", "Deux protons distincts et un électron", "Un radical libre hydroxyle hautement réactif", "Une molécule d'hydrogène gazeux neutre"]],

  ["Which dietary vitamin is the metabolic precursor of flavin mononucleotide (FMN) and flavin adenine dinucleotide (FAD)?",
    ["Riboflavin (vitamin B2)", "Pyridoxine (vitamin B6)", "Folic acid (vitamin B9)", "Biotin (vitamin B7)"],
    "Quelle vitamine alimentaire est le précurseur métabolique du flavine mononucléotide (FMN) et du flavine adénine dinucléotide (FAD) ?",
    ["La riboflavine (vitamine B2)", "La pyridoxine (vitamine B6)", "L'acide folique (vitamine B9)", "La biotine (vitamine B7)"]],

  ["What key chemical advantage do flavin coenzymes (FAD/FMN) possess over nicotinamide coenzymes (NAD+/NADP+)?",
    ["They can participate in both one-electron and two-electron transfer reactions via a stable semiquinone radical intermediate", "They cross biological phospholipid bilayer membranes completely freely without requiring specific transmembrane transport proteins", "They form irreversible covalent bonds with molecular oxygen to generate stable endoperoxides", "They function exclusively at acidic pH values below 2.0 inside gastric fluids"],
    "Quel avantage chimique majeur les coenzymes flaviniques (FAD/FMN) possèdent-ils par rapport aux coenzymes nicotinamidiques (NAD+/NADP+) ?",
    ["Ils peuvent participer à des transferts d'un ou deux électrons via un intermédiaire radicalaire semiquinone stable", "Ils traversent librement les bicouches membranaires phospholipidiques cellulaires sans nécessiter de transporteurs protéiques", "Ils forment des liaisons covalentes irréversibles avec l'oxygène pour donner des endoperoxydes", "Ils fonctionnent exclusivement à des valeurs de pH acide inférieures à 2,0 dans le suc gastrique"]],

  ["Which enzyme cofactor, derived from vitamin B1 (thiamine), is essential for the decarboxylation of alpha-keto acids and for transketolase reactions?",
    ["Thiamine pyrophosphate (TPP)", "Tetrahydrofolate (THF)", "Pyridoxal 5'-phosphate (PLP)", "Cobalamin coenzyme"],
    "Quel cofacteur enzymatique, dérivé de la vitamine B1 (thiamine), est indispensable à la décarboxylation des alpha-cétoacides et aux réactions de la transcétolase ?",
    ["Le thiamine pyrophosphate (TPP)", "Le tétrahydrofolate (THF)", "Le pyridoxal 5'-phosphate (PLP)", "Le coenzyme cobalamine"]],

  ["Which cofactor forms a covalent Schiff base intermediate with amino acid substrates during enzymatic transamination and decarboxylation reactions?",
    ["Pyridoxal 5'-phosphate (PLP, derived from vitamin B6)", "Coenzyme A (derived from pantothenic acid and carrying an active thiol group)", "Biotin (derived from vitamin B7)", "Lipoic acid (lipoamide)"],
    "Quel cofacteur forme un intermédiaire covalent de type base de Schiff avec les acides aminés lors des transaminations et décarboxylations enzymatiques ?",
    ["Le pyridoxal 5'-phosphate (PLP, dérivé de la vitamine B6)", "Le coenzyme A (dérivé de l'acide pantothénique et porteur d'un thiol actif)", "La biotine (dérivée de la vitamine B7)", "L'acide lipoïque (lipoamide)"]],

  ["Which vitamin serves as the covalently tethered prosthetic group that carries activated carbon dioxide (bicarbonate) in carboxylation reactions?",
    ["Biotin (vitamin B7)", "Ascorbic acid (vitamin C)", "Menadione (vitamin K)", "Tocopherol (vitamin E)"],
    "Quelle vitamine sert de groupe prosthétique lié de façon covalente pour transporter le dioxyde de carbone activé lors des réactions de carboxylation ?",
    ["La biotine (vitamine B7)", "L'acide ascorbique (vitamine C)", "La ménadione (vitamine K)", "Le tocophérol (vitamine E)"]],

  ["What high-energy chemical bond links an acyl group to the terminal sulfhydryl moiety of coenzyme A?",
    ["A thioester bond", "A phosphodiester bond", "An ester bond", "An ether bond"],
    "Quelle liaison chimique de haute énergie relie un groupe acyle à la fonction sulfhydryle terminale du coenzyme A ?",
    ["Une liaison thioester", "Une liaison phosphodiester", "Une liaison ester", "Une liaison éther"]],

  ["Which two enzymatic reactions in human biochemistry strictly require cobalamin (vitamin B12) as an essential coenzyme?",
    ["Methionine synthase and methylmalonyl-CoA mutase", "Pyruvate carboxylase and mitochondrial acetyl-CoA carboxylase", "Glycogen phosphorylase and alanine transaminase", "Citrate synthase and isocitrate dehydrogenase"],
    "Quelles sont les deux réactions enzymatiques de la biochimie humaine qui requièrent strictement la cobalamine (vitamine B12) comme coenzyme ?",
    ["La méthionine synthase et la méthylmalonyl-CoA mutase", "La pyruvate carboxylase et l'acétyl-CoA carboxylase mitochondriale", "La glycogène phosphorylase et l'alanine transaminase", "La citrate synthase et l'isocitrate déshydrogénase"]],

  ["What cofactor acts as a universal donor of one-carbon units at various oxidation states in nucleotide and amino acid biosynthesis?",
    ["Tetrahydrofolate (THF)", "Thiamine pyrophosphate (TPP)", "Coenzyme Q10 (ubiquinone)", "Flavin adenine dinucleotide (FAD)"],
    "Quel cofacteur intervient comme donneur universel d'unités monocarbonées à divers états d'oxydation dans la synthèse des nucléotides et acides aminés ?",
    ["Le tétrahydrofolate (THF)", "Le thiamine pyrophosphate (TPP)", "Le coenzyme Q10 (ubiquinone)", "Le flavine adénine dinucléotide (FAD)"]],

  // 51-60: Allosteric Regulation & Cooperativity
  ["What functional hallmark distinguishes allosteric enzymes displaying positive cooperativity from classical Michaelis-Menten enzymes?",
    ["A sigmoidal (S-shaped) velocity versus substrate curve rather than a hyperbolic curve", "A linear double-reciprocal Lineweaver-Burk plot passing through the origin", "Complete insensitivity to ambient temperature and hydrogen ion concentration", "Strict adherence to first-order kinetics at all accessible substrate concentrations"],
    "Quelle signature cinétique distingue les enzymes allostériques à coopérativité positive des enzymes michaeliennes classiques ?",
    ["Une courbe de vitesse en fonction du substrat sigmoïde (en S) au lieu d'une hyperbole", "Un tracé de Lineweaver-Burk linéaire passant exactement par l'origine des axes", "Une insensibilité totale aux variations de température et de concentration en protons", "Un respect strict d'une cinétique d'ordre un à toute concentration de substrat"]],

  ["What does a Hill coefficient greater than one (nH > 1) indicate regarding substrate binding to a multimeric enzyme?",
    ["Positive cooperativity, where substrate binding to one subunit increases affinity in adjacent subunits", "Negative cooperativity, where substrate binding progressively weakens affinity across remaining vacant active sites", "Completely independent, non-cooperative binding across all functional active subunits", "Irreversible allosteric inactivation following initial substrate coordination"],
    "Qu'indique un coefficient de Hill strictement supérieur à un (nH > 1) concernant la liaison du substrat à une enzyme multimérique ?",
    ["Une coopérativité positive, où la liaison du substrat à une sous-unité accroît l'affinité des autres", "Une coopérativité négative, où la liaison du substrat affaiblit progressivement l'affinité des sites vacants restants", "Une liaison totalement indépendante et non coopérative sur l'ensemble des sous-unités", "Une inactivation allostérique irréversible consécutive à la coordination du substrat"]],

  ["According to the Monod-Wyman-Changeux (MWC) concerted model of allostery, what constraint governs the conformational states of enzyme subunits?",
    ["All subunits must simultaneously transition between the low-affinity T state and high-affinity R state in a concerted manner", "Subunits change their tertiary conformation sequentially one at a time as each individual substrate molecule binds to the site", "Subunits alternate permanently between active monomeric and inactive multimeric oligomers", "Conformational transitions require the covalent phosphorylation of all active sites"],
    "Selon le modèle concerté de Monod-Wyman-Changeux (MWC) de l'allostérie, quelle règle régit les états conformationnels des sous-unités enzymatiques ?",
    ["Toutes les sous-unités basculent simultanément entre l'état T de faible affinité et l'état R de haute affinité", "Les sous-unités changent de conformation de façon séquentielle et individuelle au fur et à mesure des liaisons de substrat", "Les sous-unités alternent en permanence entre des monomères actifs et des oligomères inactifs", "Les transitions conformationnelles nécessitent la phosphorylation covalente de chaque site actif"]],

  ["How does the Koshland-Némethy-Filmer (KNF) sequential model of allostery differ from the concerted MWC model?",
    ["It permits hybrid conformational states where some subunits are in the T state while others are in the R state", "It requires all subunits to adopt identical quaternary geometries at all times without experiencing intermediate states", "It asserts that allosteric regulation is physically impossible in multimeric homooligomers", "It posits that substrate binding induces the complete covalent dissociation of catalytic subunits"],
    "En quoi le modèle séquentiel de Koshland-Némethy-Filmer (KNF) de l'allostérie diffère-t-il du modèle concerté MWC ?",
    ["Il autorise des états conformationnels hybrides où certaines sous-unités sont à l'état T et d'autres à l'état R", "Il impose que toutes les sous-unités adoptent une géométrie quaternaire identique en tout temps sans état intermédiaire", "Il affirme que la régulation allostérique est physiquement impossible dans les homooligomères", "Il postule que la liaison du substrat provoque la dissociation covalente des sous-unités catalytiques"]],

  ["Which nucleotide serves as an allosteric inhibitor of bacterial aspartate transcarbamoylase (ATCase) to mediate end-product feedback inhibition of pyrimidine synthesis?",
    ["Cytidine triphosphate (CTP)", "Adenosine triphosphate (ATP)", "Guanosine triphosphate (GTP)", "Uridine monophosphate (UMP)"],
    "Quel nucléotide agit comme inhibiteur allostérique de l'aspartate transcarbamylase (ATCase) bactérienne par rétro-inhibition finale de la synthèse pyrimidique ?",
    ["Le cytidine triphosphate (CTP)", "L'adénosine triphosphate (ATP)", "Le guanosine triphosphate (GTP)", "L'uridine monophosphate (UMP)"]],

  ["Which nucleotide acts as a potent allosteric activator of aspartate transcarbamoylase (ATCase), signaling a high purine-to-pyrimidine ratio?",
    ["Adenosine triphosphate (ATP)", "Cytidine triphosphate (CTP)", "Inosine monophosphate (IMP)", "Thymidine triphosphate (TTP)"],
    "Quel nucléotide agit comme puissant activateur allostérique de l'aspartate transcarbamylase (ATCase), signalant un ratio purines/pyrimidines élevé ?",
    ["L'adénosine triphosphate (ATP)", "Le cytidine triphosphate (CTP)", "L'inosine monophosphate (IMP)", "Le thymidine triphosphate (TTP)"]],

  ["What allosteric metabolite is the most potent physiological activator of phosphofructokinase-1 (PFK-1) in mammalian liver cells?",
    ["Fructose-2,6-bisphosphate", "Glucose-1,6-bisphosphate", "Phosphoenolpyruvate", "Glyceraldehyde-3-phosphate"],
    "Quel métabolite allostérique est le plus puissant activateur physiologique de la phosphofructokinase-1 (PFK-1) dans les hépatocytes de mammifères ?",
    ["Le fructose-2,6-bisphosphate", "Le glucose-1,6-bisphosphate", "Le phosphoénolpyruvate", "Le glycéraldéhyde-3-phosphate"]],

  ["How does elevated intracellular ATP affect the catalytic activity of phosphofructokinase-1 (PFK-1)?",
    ["It acts as an allosteric inhibitor by binding to a distinct regulatory site, lowering affinity for fructose-6-phosphate", "It acts as an irreversible suicide inhibitor by permanently phosphorylating the catalytic serine", "It accelerates reaction velocity by displacing inhibitory citrate from all active centers", "It drives the dissociation of the active tetramer into completely inactive solitary monomers"],
    "Comment un taux élevé d'ATP intracellulaire module-t-il l'activité catalytique de la phosphofructokinase-1 (PFK-1) ?",
    ["Il agit comme inhibiteur allostérique sur un site régulateur distinct, abaissant l'affinité pour le fructose-6-phosphate", "Il agit comme inhibiteur suicide irréversible en phosphorylant de façon permanente la sérine catalytique", "Il accélère la vitesse de réaction en délogeant le citrate inhibiteur de tous les centres actifs", "Il provoque la dissociation du tétramère actif en monomères solitaires totalement inactifs"]],

  ["What term designates an allosteric effector that is structurally identical to the natural substrate of the enzyme?",
    ["A homotropic effector", "A heterotropic effector", "A prosthetic effector", "An isosteric effector"],
    "Quel terme désigne un effecteur allostérique dont la structure chimique est identique au substrat naturel de l'enzyme ?",
    ["Un effecteur homotrope", "Un effecteur hétérotrope", "Un effecteur prosthétique", "Un effecteur isostérique"]],

  ["What term designates an allosteric regulatory molecule that is chemically distinct from the substrate of the target enzyme?",
    ["A heterotropic effector", "A homotropic effector", "A co-substrate cofactor", "A stereospecific enantiomer"],
    "Quel terme désigne une molécule régulatrice allostérique chimiquement distincte du substrat de l'enzyme cible ?",
    ["Un effecteur hétérotrope", "Un effecteur homotrope", "Un cofacteur co-substrat", "Un énantiomère stéréospécifique"]],

  // 61-70: Enzyme Classification & EC System
  ["Which primary Enzyme Commission class (EC 1) catalyzes oxidation-reduction reactions, such as alcohol dehydrogenase?",
    ["Oxidoreductases", "Transferases transferring specific functional chemical groups between molecules", "Hydrolases cleaving bonds with water", "Lyases forming double bonds"],
    "Quelle classe principale de la nomenclature de la Commission des Enzymes (EC 1) catalyse les réactions d'oxydoréduction, comme l'alcool déshydrogénase ?",
    ["Les oxydoréductases", "Les transférases transférant des groupes fonctionnels spécifiques entre molécules", "Les hydrolases rompant des liaisons avec l'eau", "Les lyases formant des doubles liaisons"]],

  ["To which Enzyme Commission class (EC 2) do kinases, which transfer a terminal phosphate group from ATP to specific acceptor molecules, belong?",
    ["Transferases", "Ligases requiring nucleoside triphosphate hydrolysis for bond formation", "Isomerases rearranging molecular geometry", "Hydrolases cleaving ester linkages"],
    "À quelle classe de la Commission des Enzymes (EC 2) appartiennent les kinases, qui transfèrent un groupe phosphate de l'ATP vers un accepteur ?",
    ["Les transférases", "Les ligases nécessitant l'hydrolyse d'un nucléoside triphosphate pour l'union", "Les isomérases réorganisant la géométrie moléculaire", "Les hydrolases rompant les liaisons esters"]],

  ["Which primary Enzyme Commission class (EC 3) catalyzes the cleavage of covalent bonds by the hydrolytic addition of water?",
    ["Hydrolases", "Lyases", "Ligases", "Oxidoreductases"],
    "Quelle classe principale de la Commission des Enzymes (EC 3) catalyse le clivage de liaisons covalentes par addition hydrolytique d'eau ?",
    ["Les hydrolases", "Les lyases", "Les ligases", "Les oxydoréductases"]],

  ["How do lyases (EC 4) differ fundamentally from hydrolases (EC 3) in their mechanism of covalent bond cleavage?",
    ["Lyases cleave bonds by elimination without hydrolysis or oxidation, often creating double bonds or rings", "Lyases strictly require ATP hydrolysis to supply mechanical energy for bond cleavage", "Lyases transfer functional groups directly between two independent macromolecular substrates", "Lyases exclusively cleave high-energy phosphoanhydride bonds in circulating nucleotides"],
    "En quoi les lyases (EC 4) diffèrent-elles fondamentalement des hydrolases (EC 3) dans leur mode de clivage des liaisons covalentes ?",
    ["Les lyases clivent les liaisons par élimination sans hydrolyse ni oxydation, formant souvent des doubles liaisons", "Les lyases requièrent obligatoirement l'hydrolyse d'ATP pour fournir l'énergie de clivage", "Les lyases transfèrent des groupements fonctionnels entre deux substrats macromoléculaires distincts", "Les lyases clivent exclusivement les liaisons phosphoanhydrides de haute énergie des nucléotides"]],

  ["Which Enzyme Commission class (EC 5) catalyzes structural rearrangements within a single molecule without changing its net empirical formula?",
    ["Isomerases", "Lyases", "Transferases", "Ligases"],
    "Quelle classe de la Commission des Enzymes (EC 5) catalyse des réarrangements structuraux au sein d'une même molécule sans altérer sa formule brute ?",
    ["Les isomérases", "Les lyases", "Les transférases", "Les ligases"]],

  ["Which Enzyme Commission class (EC 6) catalyzes the covalent joining of two molecules coupled with the hydrolysis of a pyrophosphate bond in ATP?",
    ["Ligases (synthetases)", "Synthases (lyases forming or breaking bonds without high-energy nucleotides)", "Hydrolases hydrolyzing macromolecular bonds", "Transferases moving functional chemical moieties"],
    "Quelle classe de la Commission des Enzymes (EC 6) catalyse l'union covalente de deux molécules couplée à l'hydrolyse d'une liaison pyrophosphate de l'ATP ?",
    ["Les ligases (synthétases)", "Les synthases (lyases rompant des liaisons sans nucléosides de haute énergie)", "Les hydrolases rompant des liaisons macromoléculaires", "Les transférases transférant des groupements chimiques"]],

  ["Which recently established Enzyme Commission class (EC 7) catalogs enzymes that catalyze the movement of ions or molecules across biological membranes?",
    ["Translocases", "Permeases transporting ions or polar solutes across biological membranes", "Polymerases synthesizing nucleic acid chains", "Conjugases linking glutathione to xenobiotics"],
    "Quelle classe récemment établie par la Commission des Enzymes (EC 7) regroupe les enzymes catalysant le transport d'ions ou de molécules à travers les membranes ?",
    ["Les translocases", "Les perméases transportant des solutés polaires à travers les membranes", "Les polymérases assemblant les acides nucléiques", "Les conjugases liant le glutathion aux xénobiotiques"]],

  ["What distinguishes a synthase from a synthetase in standard biochemical nomenclature?",
    ["A synthetase requires nucleoside triphosphate hydrolysis (such as ATP) to catalyze bond formation, while a synthase does not", "A synthase exclusively operates inside cell nuclei, whereas a synthetase is restricted to extracellular fluids", "A synthetase catalyzes depolymerization of polysaccharides, whereas a synthase builds polynucleotide chains", "A synthase is strictly composed of ribonucleic acid, whereas a synthetase is exclusively a polypeptide"],
    "Qu'est-ce qui distingue une synthase d'une synthétase dans la nomenclature biochimique standard ?",
    ["Une synthétase nécessite l'hydrolyse d'un nucléoside triphosphate (comme l'ATP) pour former une liaison, contrairement à une synthase", "Une synthase fonctionne exclusivement dans le noyau cellulaire, alors qu'une synthétase est confinée au milieu extracellulaire", "Une synthétase catalyse la dépolymérisation des polysaccharides, tandis qu'une synthase assemble des chaînes polynucléotidiques", "Une synthase est strictement composée d'acide ribonucléique, alors qu'une synthétase est obligatoirement un polypeptide"]],

  ["In the systematic Enzyme Commission identifier EC 2.7.1.1 (hexokinase), what does the second digit (7) represent?",
    ["The subclass indicating transfer of a phosphorus-containing group (phosphotransferase)", "The main class indicating an oxidoreductase enzyme utilizing molecular oxygen", "The sub-subclass identifying an alcohol group as the specific phosphoacceptor", "The serial entry number designating hexokinase in the original historical registry"],
    "Dans l'identifiant systématique de la Commission des Enzymes EC 2.7.1.1 (hexokinase), que représente le second chiffre (7) ?",
    ["La sous-classe indiquant le transfert d'un groupement contenant du phosphore (phosphotransférase)", "La classe principale indiquant une enzyme oxydoréductase utilisant l'oxygène moléculaire", "La sous-sous-classe désignant un groupe alcool comme accepteur spécifique de phosphate", "Le numéro d'ordre d'enregistrement historique désignant l'hexokinase dans le registre"]],

  ["What type of reaction is catalyzed by triose phosphate isomerase (EC 5.3.1.1) in the glycolytic pathway?",
    ["The reversible interconversion of dihydroxyacetone phosphate and glyceraldehyde-3-phosphate", "The phosphorylation of fructose-6-phosphate to fructose-1,6-bisphosphate using ATP", "The oxidative decarboxylation of pyruvate to acetyl-CoA coupled to NAD+ reduction", "The irreversible condensation of oxaloacetate with acetyl-CoA to yield citrate"],
    "Quel type de réaction est catalysé par la triose-phosphate isomérase (EC 5.3.1.1) dans la voie de la glycolyse ?",
    ["L'interconversion réversible du dihydroxyacétone-phosphate et du glycéraldéhyde-3-phosphate", "La phosphorylation du fructose-6-phosphate en fructose-1,6-bisphosphate par l'ATP", "La décarboxylation oxydative du pyruvate en acétyl-CoA couplée à la réduction du NAD+", "La condensation irréversible de l'oxaloacétate et de l'acétyl-CoA produisant le citrate"]],

  // 71-80: Protein Folding, Thermodynamics & Chaperones
  ["What fundamental principle was established by Christian Anfinsen's classic ribonuclease A denaturation and refolding experiments in 1961?",
    ["The primary amino acid sequence contains all the intrinsic information required to dictate the native three-dimensional tertiary fold", "Protein folding cannot proceed without continuous ATP hydrolysis catalyzed by molecular chaperones", "Disulfide bonds must be enzymatically pre-formed in the Golgi apparatus before folding can initiate", "Denatured polypeptide backbones permanently aggregate into amyloid fibrils upon removal of urea"],
    "Quel principe fondamental a été démontré par les expériences classiques de dénaturation et repliement de la ribonucléase A de Christian Anfinsen en 1961 ?",
    ["La séquence primaire en acides aminés contient toute l'information nécessaire pour dicter le repliement tertiaire natif", "Le repliement des protéines ne peut avoir lieu sans une hydrolyse continue d'ATP catalysée par des chaperons", "Les ponts disulfures doivent être préalablement formés dans l'appareil de Golgi avant le repliement", "Les chaînes polypeptidiques dénaturées s'agrègent irréversiblement en fibrilles amyloïdes dès l'élimination de l'urée"]],

  ["What paradox, formulated by Cyrus Levinthal in 1969, demonstrated that protein folding cannot occur through random sampling of all possible conformations?",
    ["Levinthal's paradox, showing that random search through astronomical conformational states would require billions of years", "The Fermi paradox, showing that molecular collisions exceed thermal equilibrium thresholds", "The Gibbs-Duhem paradox, showing that chemical potentials cannot sum to zero in water", "The Loschmidt reversibility paradox, demonstrating microscopic violations of entropy in folding chains"],
    "Quel paradoxe, formulé par Cyrus Levinthal en 1969, a démontré que le repliement des protéines ne peut résulter d'une exploration aléatoire de toutes les conformations ?",
    ["Le paradoxe de Levinthal, montrant qu'une recherche aléatoire parmi des états astronomiques prendrait des milliards d'années", "Le paradoxe de Fermi, montrant que les collisions moléculaires dépassent l'équilibre thermique", "Le paradoxe de Gibbs-Duhem, montrant que les potentiels chimiques ne peuvent s'annuler dans l'eau", "Le paradoxe de Loschmidt, démontrant des violations microscopiques de l'entropie lors du repliement"]],

  ["What energetic force provides the dominant driving thermodynamic impetus for globular protein folding in aqueous solution?",
    ["The hydrophobic effect, driven by the favorable increase in entropy of surrounding water molecules as nonpolar surfaces bury", "The direct covalent crosslinking of lysine residues with adjacent aspartate side chains", "The endothermic heat of vaporization of structural water molecules from the core", "The electrostatic repulsion between basic histidines in the solvent-exposed shell"],
    "Quelle force énergétique fournit le moteur thermodynamique dominant du repliement des protéines globulaires en solution aqueuse ?",
    ["L'effet hydrophobe, soutenu par l'augmentation d'entropie des molécules d'eau lors de l'enfouissement des surfaces apolaires", "La réticulation covalente directe des résidus lysine avec les chaînes d'aspartate voisines", "La chaleur endothermique de vaporisation des molécules d'eau structurales hors du cœur hydrophobe", "La répulsion électrostatique entre histidines basiques au sein de l'écorce exposée au solvant"]],

  ["What partially structured folding intermediate possesses native-like secondary structure and general compactness but lacks fixed tertiary side-chain packing?",
    ["The molten globule state", "The random coil aggregate", "The cross-beta amyloid fibril", "The native crystalline state"],
    "Quel intermédiaire de repliement partiellement structuré possède une structure secondaire quasi-native mais est dépourvu d'empilement tertiaire rigide ?",
    ["L'état de globule fondu", "L'agrégat en pelote statistique", "La fibrille amyloïde en feuillets croisés", "L'état cristallin natif"]],

  ["Which molecular chaperone machine forms a cylindrical barrel complex that captures unfolded polypeptides and folds them within an ATP-dependent chamber in E. coli?",
    ["The GroEL-GroES chaperonin system", "The trigger factor ribosome-associated complex", "The 26S proteasome regulatory lid complex", "The signal recognition particle ribonucleoprotein"],
    "Quel système de chaperon moléculaire forme un complexe en tonneau cylindrique capturant les polypeptides dépliés dans une chambre dépendante de l'ATP chez E. coli ?",
    ["Le système de chaperonines GroEL-GroES", "Le complexe ribosomique associé au facteur déclencheur", "Le complexe régulateur du couvercle du protéasome 26S", "La particule de reconnaissance du signal ribonucléoprotéique"]],

  ["Which enzyme accelerates protein folding by catalyzing the reversible breaking and reforming of disulfide bonds in the endoplasmic reticulum?",
    ["Protein disulfide isomerase (PDI)", "Peptidyl prolyl cis-trans isomerase (PPIase)", "Glutathione peroxidase (GPx)", "Endoplasmic reticulum oxidoreductin 1 (ERO1)"],
    "Quelle enzyme accélère le repliement protéique en catalysant la rupture et la reformation réversibles des ponts disulfures dans le réticulum endoplasmique ?",
    ["La protéine disulfure isomérase (PDI)", "La peptidyl-prolyl cis-trans isomérase (PPIase)", "La glutathion peroxydase (GPx)", "L'endoplasmic reticulum oxidoreductin 1 (ERO1)"]],

  ["Why is the cis-trans isomerization of peptide bonds preceding proline residues frequently a rate-limiting step in protein folding?",
    ["The partial double-bond character of the peptide bond creates a high activation energy barrier (~20 kcal/mol) for rotational isomerization", "Proline residues permanently form covalent ester crosslinks with surrounding water molecules", "The pyrrolidine side chain is cleaved by endopeptidases whenever it adopts a trans configuration", "Proline lacks an alpha-amino nitrogen atom required to stabilize alpha-helical hydrogen bonds"],
    "Pourquoi l'isomérisation cis-trans des liaisons peptidiques précédant les résidus proline constitue-t-elle souvent une étape limitante du repliement protéique ?",
    ["Le caractère de double liaison partielle du lien peptidique crée une barrière d'activation élevée (~20 kcal/mol) pour la rotation", "Les résidus proline forment en permanence des liaisons esters covalentes avec les molécules d'eau", "La chaîne pyrrolidine est clivée par des endopeptidases dès qu'elle adopte une géométrie trans", "La proline est dépourvue de l'azote alpha-aminé requis pour stabiliser les liaisons hydrogène hélicoïdales"]],

  ["Which enzyme family catalyzes the rotation around X-Pro peptide bonds to accelerate slow folding steps?",
    ["Peptidyl prolyl cis-trans isomerases (PPIases, such as cyclophilins and FKBP)", "Protein disulfide isomerases (PDIs)", "Ubiquitin-activating enzymes (E1 ligases)", "Endopeptidases of the caspase family"],
    "Quelle famille d'enzymes catalyse la rotation autour des liaisons peptidiques X-Pro pour accélérer les étapes lentes du repliement protéique ?",
    ["Les peptidyl-prolyl cis-trans isomérases (PPIases, comme les cyclophilines et FKBP)", "Les protéine disulfure isomérases (PDI)", "Les enzymes d'activation de l'ubiquitine (ligases E1)", "Les endopeptidases de la famille des caspases"]],

  ["Which heat shock protein family recognizes and binds short exposed hydrophobic peptide segments on nascent chains to prevent premature aggregation?",
    ["The Hsp70 family (such as bacterial DnaK)", "The Hsp90 family of steroid-receptor stabilizers", "The small heat shock crystallin family", "The Hsp100 disaggregase hexameric family"],
    "Quelle famille de protéines de choc thermique reconnaît et fixe les segments hydrophobes exposés sur les chaînes naissantes pour prévenir l'agrégation ?",
    ["La famille Hsp70 (comme DnaK chez les bactéries)", "La famille Hsp90 stabilisant les récepteurs stéroïdiens", "La famille des petites protéines chaperonnes cristallines", "La famille des désagrégases hexamériques Hsp100"]],

  ["What thermodynamic model describes protein folding as a downhill trajectory along a funnel-shaped free energy surface toward the lowest energy native state?",
    ["The folding funnel landscape model", "The all-or-none cooperative lattice model", "The nucleation-condensation transition theory", "The random-walk conformational chain model"],
    "Quel modèle thermodynamique décrit le repliement des protéines comme une trajectoire descendante le long d'un entonnoir d'énergie libre vers l'état natif ?",
    ["Le modèle de l'entonnoir d'énergie libre (folding funnel)", "Le modèle de réseau coopératif du tout-ou-rien", "La théorie de la transition par nucléation-condensation", "Le modèle de la chaîne conformationnelle en marche aléatoire"]],

  // 81-90: Post-Translational Modifications, Zymogens & Proteolysis
  ["What functional term designates an inactive enzyme precursor that requires irreversible proteolytic cleavage to achieve catalytic competence?",
    ["A zymogen or proenzyme", "An apoenzyme devoid of its essential non-protein prosthetic cofactor", "A holoenzyme assembled with its complete prosthetic group", "An isozyme displaying distinct electrophoretic mobility"],
    "Quel terme fonctionnel désigne un précurseur enzymatique inactif nécessitant un clivage protéolytique irréversible pour devenir catalytiquement actif ?",
    ["Un zymogène ou proenzyme", "Une apoenzyme dépourvue de son cofacteur catalytique non protéique essentiel", "Une holoenzyme assemblée avec son groupe prosthétique complet", "Une isozyme présentant une mobilité électrophorétique distincte"]],

  ["Which intestinal brush-border enzyme initiates the activation of the pancreatic zymogen cascade by proteolytically converting trypsinogen into active trypsin?",
    ["Enteropeptidase (enterokinase)", "Pepsin synthesized and secreted as pepsinogen by gastric chief cells", "Aminopeptidase N localized to intestinal microvilli", "Chymotrypsin stored as chymotrypsinogen in secretory vesicles"],
    "Quelle enzyme de la bordure en brosse intestinale déclenche l'activation de la cascade des zymogènes pancréatiques en convertissant le trypsinogène en trypsine active ?",
    ["L'entéropeptidase (entérokinase)", "La pepsine sécrétée sous forme de pepsinogène par les cellules principales", "L'aminopeptidase N localisée sur les microvillosités intestinales", "La chymotripsine stockée comme chymotrypsinogène pancréatique"]],

  ["Why is pancreatic trypsin inhibitor synthesized in secretory acinar cells alongside digestive zymogens?",
    ["To inhibit prematurely activated trypsin and prevent lethal autodigestion of pancreatic tissue (pancreatitis)", "To accelerate the secretion of pancreatic amylase and lipase into the pancreatic duct", "To neutralize acidic gastric juices entering the proximal duodenum through the pyloric sphincter", "To cleave storage proglucagon into bioactive glucagon within secretory granules"],
    "Pourquoi l'inhibiteur pancréatique de trypsine est-il synthétisé dans les cellules acineuses aux côtés des zymogènes digestifs ?",
    ["Pour inhiber toute trypsine activée prématurément et prévenir l'autodigestion mortelle du tissu pancréatique", "Pour accélérer la sécrétion de l'amylase et de la lipase dans le canal de Wirsung", "Pour neutraliser les sucs gastriques acides pénétrant dans le duodénum proximal", "Pour cliver le proglucagon en glucagon bioactif au sein des vésicules de sécrétion"]],

  ["Which post-translational modification involves the reversible transfer of a gamma-phosphate group from ATP to specific serine, threonine, or tyrosine residues?",
    ["Protein phosphorylation catalyzed by protein kinases", "Protein methylation catalyzed by SAM-dependent methyltransferases", "Protein ubiquitination catalyzed by HECT-domain E3 ligases", "Protein palmitoylation mediated by thioester acyltransferases"],
    "Quelle modification post-traductionnelle correspond au transfert réversible d'un phosphate gamma de l'ATP vers des résidus sérine, thréonine ou tyrosine spécifiques ?",
    ["La phosphorylation protéique catalysée par les protéines kinases", "La méthylation protéique catalysée par des méthyltransférases dépendantes de la SAM", "L'ubiquitination protéique catalysée par les ligases E3 à domaine HECT", "La palmitoylation protéique médiée par des thioester acyltransférases"]],

  ["Which enzymes reverse the action of protein kinases by catalyzing the hydrolytic removal of phosphate groups from phosphorylated amino acid residues?",
    ["Protein phosphatases", "Protein phosphorylases", "Phosphodiesterases", "Phospholipases"],
    "Quelles enzymes inversent l'action des protéines kinases en catalysant l'élimination hydrolytique des groupements phosphate des résidus phosphorylés ?",
    ["Les protéines phosphatases", "Les protéines phosphorylases", "Les phosphodiestérases", "Les phospholipases"]],

  ["What sequential three-enzyme cascade mediates the covalent attachment of ubiquitin to target proteins designated for proteasomal degradation?",
    ["E1 activating enzyme, E2 conjugating enzyme, and E3 ubiquitin ligase", "E1 phosphorylase, E2 dephosphorylase, and E3 proteasome isomerase", "E1 endopeptidase, E2 exopeptidase, and E3 carboxyterminal carboxypeptidase", "E1 amidase, E2 transaminase, and E3 decarboxylase"],
    "Quelle cascade séquentielle de trois enzymes assure la liaison covalente de l'ubiquitine aux protéines cibles vouées à la dégradation protéasomale ?",
    ["L'enzyme d'activation E1, l'enzyme de conjugaison E2 et l'ubiquitine ligase E3", "La phosphorylase E1, la déphosphorylase E2 et l'isomérase protéasomale E3", "L'endopeptidase E1, l'exopeptidase E2 et la carboxypeptidase C-terminale E3", "L'amidase E1, la transaminase E2 et la décarboxylase E3"]],

  ["Which specific lysine linkage in polyubiquitin chains classically targets proteins for recognition and degradation by the 26S proteasome?",
    ["Lysine-48 (K48) polyubiquitination", "Lysine-63 (K63) polyubiquitination", "Lysine-11 (K11) polyubiquitination", "Lysine-29 (K29) polyubiquitination"],
    "Quelle liaison sur un résidu lysine spécifique d'une chaîne de polyubiquitine cible canoniquement les protéines vers le protéasome 26S pour dégradation ?",
    ["La polyubiquitination sur la lysine-48 (K48)", "La polyubiquitination sur la lysine-63 (K63)", "La polyubiquitination sur la lysine-11 (K11)", "La polyubiquitination sur la lysine-29 (K29)"]],

  ["What catalytic core structure within the eukaryotic 26S proteasome harbors the threonine protease active sites responsible for peptide bond cleavage?",
    ["The 20S cylindrical core particle composed of four stacked heptameric rings", "The 19S regulatory particle comprising six AAA+ ATPase chaperone subunits", "The nuclear export signal receptor embedded within the peripheral outer envelope", "The translocon channel spanning the rough endoplasmic reticulum membrane"],
    "Quelle structure centrale au sein du protéasome 26S eucaryote abrite les sites actifs thréonine protéases responsables du clivage des liaisons peptidiques ?",
    ["La particule centrale cylindrique 20S formée de quatre anneaux heptamériques empilés", "La particule régulatrice 19S comprenant six sous-unités chaperonnes AAA+ ATPases", "Le récepteur d'exportation nucléaire ancré au sein de l'enveloppe membranaire externe", "Le canal du translocon traversant la membrane du réticulum endoplasmique rugueux"]],

  ["Which blood coagulation protease cascade component is cleaved and activated by factor Xa in the prothrombinase complex to generate active thrombin?",
    ["Prothrombin (factor II)", "Fibrinogen (factor I)", "Tissue factor (factor III)", "Antihemophilic factor (factor VIII)"],
    "Quel composant de la cascade de la coagulation sanguine est clivé et activé par le facteur Xa au sein du complexe prothrombinase pour produire la thrombine active ?",
    ["La prothrombine (facteur II)", "Le fibrinogène (facteur I)", "Le facteur tissulaire (facteur III)", "Le facteur antihémophilique (facteur VIII)"]],

  ["What critical post-translational modification, dependent on vitamin K, is required for blood clotting factors (II, VII, IX, X) to bind calcium and membrane surfaces?",
    ["Gamma-carboxylation of specific glutamic acid residues to form gamma-carboxyglutamate (Gla)", "Hydroxylation of proline residues to form 4-hydroxyproline within collagen motifs", "N-terminal myristoylation allowing direct insertion into platelet plasma membranes", "Sulfation of conserved tyrosine residues within the catalytic serine triad"],
    "Quelle modification post-traductionnelle dépendante de la vitamine K permet aux facteurs de coagulation (II, VII, IX, X) de fixer le calcium et les membranes ?",
    ["La gamma-carboxylation de résidus d'acide glutamique formant du gamma-carboxyglutamate (Gla)", "L'hydroxylation de résidus proline produisant de la 4-hydroxyproline dans le collagène", "La myristoylation N-terminale permettant l'insertion directe dans la membrane plaquettaire", "La sulfatation de résidus tyrosine conservés au sein de la triade catalytique sérine"]],

  // 91-100: Non-Protein Catalysis (Ribozymes, Abzymes) & Biochemical Biophysical Methods
  ["What discovery by Thomas Cech and Sidney Altman in the early 1980s earned them the 1989 Nobel Prize in Chemistry and fundamentally revised the definition of enzymes?",
    ["The discovery of catalytic RNA molecules (ribozymes) capable of accelerating biochemical reactions", "The discovery of catalytic antibodies (abzymes) engineered to bind transition state analogs", "The isolation of artificial peptide enzymes synthesized entirely from D-amino acid enantiomers", "The crystallization of the first synthetic organometallic enzyme mimicking cytochrome P450"],
    "Quelle découverte par Thomas Cech et Sidney Altman au début des années 1980 leur valut le prix Nobel de chimie 1989 et transforma la définition des enzymes ?",
    ["La découverte de molécules d'ARN catalytique (ribozymes) capables d'accélérer des réactions biochimiques", "La découverte d'anticorps catalytiques (abzymes) conçus pour fixer des analogues de l'état de transition", "L'isolement d'enzymes peptidiques artificielles composées entièrement d'énantiomères D", "La cristallisation de la première enzyme organométallique synthétique mimant le cytochrome P450"]],

  ["What cellular macromolecular complex provides the most prominent biological example of a ribozyme catalyzing peptide bond synthesis?",
    ["The large ribosomal subunit, where 23S/28S rRNA forms the peptidyl transferase center", "The spliceosome U1 snRNP complex, which recognizes the 5' splice junction of pre-mRNAs", "The telomerase reverse transcriptase enzyme, which elongates eukaryotic chromosome ends", "The signal recognition particle, which pauses translation during endoplasmic reticulum targeting"],
    "Quel complexe macromoléculaire cellulaire constitue l'exemple le plus spectaculaire d'un ribozyme catalysant la synthèse de liaisons peptidiques ?",
    ["La grande sous-unité du ribosome, où l'ARNr 23S/28S forme le centre peptidyl-transférase", "Le complexe ribonucléoprotéique U1 du splicéosome reconnaissant la jonction 5' d'épissage", "L'enzyme transcriptase inverse télomérase qui allonge les extrémités des chromosomes", "La particule de reconnaissance du signal qui suspend la traduction lors du ciblage membranaire"]],

  ["What catalytic RNA-protein complex processes the 5' leader sequence of precursor transfer RNA molecules, where the RNA subunit itself is the catalytic moiety?",
    ["Ribonuclease P (RNase P)", "Ribonuclease A (RNase A)", "Ribonuclease H (RNase H)", "DICER endoribonuclease"],
    "Quel complexe ribonucléoprotéique mature l'extrémité 5' des précurseurs d'ARN de transfert, l'ARN constituant lui-même le centre catalytique ?",
    ["La ribonucléase P (RNase P)", "La ribonucléase A (RNase A)", "La ribonucléase H (RNase H)", "L'endoribonucléase DICER"]],

  ["What is a catalytic antibody (abzyme) and how is it generated to catalyze specific chemical reactions?",
    ["An antibody elicited against a stable transition state analog that acts as a complementary artificial catalyst", "A monoclonal antibody conjugated to colloidal platinum nanoparticles to perform non-specific chemical redox cleavage", "A polyclonal antibody that permanently denatures all circulating proteases via allosteric binding", "A synthetic immunoglobulin designed to bind ground-state substrate molecules with sub-picomolar affinity"],
    "Qu'est-ce qu'un anticorps catalytique (abzyme) et comment est-il obtenu pour catalyser des réactions chimiques spécifiques ?",
    ["Un anticorps dirigé contre un analogue stable de l'état de transition agissant comme catalyseur artificiel", "Un anticorps monoclonal conjugué à des nanoparticules de platine colloïdal pour réaliser des clivages redox", "Un anticorps polyclonal dénaturant les protéases circulantes par liaison allostérique irréversible", "Une immunoglobuline de synthèse conçue pour fixer les substrats avec une affinité sub-picomolaire"]],

  ["Which optical property of reduced nicotinamide adenine dinucleotide (NADH) allows direct continuous spectrophotometric monitoring of dehydrogenase reactions?",
    ["NADH strongly absorbs ultraviolet light at 340 nm, whereas oxidized NAD+ exhibits virtually no absorbance at this wavelength", "NADH emits green bioluminescence at 520 nm when illuminated by circular polarized ambient daylight", "NADH displays optical rotary dispersion exclusively when bound to allosteric dehydrogenase subunits", "NADH rotates the plane of plane-polarized light only in the presence of saturating pyruvate"],
    "Quelle propriété optique du nicotinamide adénine dinucléotide réduit (NADH) permet de suivre les réactions de déshydrogénase par spectrophotométrie ?",
    ["Le NADH absorbe fortement la lumière ultraviolette à 340 nm, alors que le NAD+ oxydé n'absorbe pas à cette longueur d'onde", "Le NADH émet une bioluminescence verte à 520 nm lorsqu'il est excité par la lumière polarisée", "Le NADH présente une dispersion rotatoire optique uniquement lorsqu'il est lié à la déshydrogénase", "Le NADH dévie le plan de la lumière polarisée exclusivement en présence de concentrations saturantes de pyruvate"]],

  ["What physical phenomenon is measured by surface plasmon resonance (SPR) to determine kinetic association (kon) and dissociation (koff) rate constants?",
    ["Changes in the refractive index near a noble metal sensor surface upon macromolecular binding", "Changes in the electrical impedance across a planar synthetic lipid bilayer", "Changes in the radioactive scintillation decay rate of phosphorus-32 labeled ligands", "Changes in the fluorescence polarization of fluorescein-tagged peptides in solution"],
    "Quel phénomène physique est mesuré par la résonance des plasmons de surface (SPR) pour déterminer les constantes de vitesse d'association (kon) et dissociation (koff) ?",
    ["Les variations de l'indice de réfraction à la surface d'un capteur métallique lors de la liaison", "Les variations de l'impédance électrique à travers une bicouche lipidique artificielle plane", "Les variations du taux de désintégration radioactive de ligands marqués au phosphore 32", "Les variations de polarisation de fluorescence de peptides marqués par la fluorescéine"]],

  ["What thermodynamic parameters are directly measured in a single titration experiment using isothermal titration calorimetry (ITC)?",
    ["The binding enthalpy (Delta H), association constant (Ka), and reaction stoichiometry (n)", "The kinetic activation energy (Ea) and molecular diffusion coefficient (D)", "The standard reduction potential (E0') and turnover number (kcat)", "The isoelectric point (pI) and mass-to-charge ratio (m/z) of the complex"],
    "Quels paramètres thermodynamiques sont directement mesurés en une seule expérience par calorimétrie de titrage isotherme (ITC) ?",
    ["L'enthalpie de liaison (Delta H), la constante d'association (Ka) et la stœchiométrie (n)", "L'énergie d'activation cinétique (Ea) et le coefficient de diffusion moléculaire (D)", "Le potentiel standard d'oxydoréduction (E0') et la constante catalytique (kcat)", "Le point isoélectrique (pI) et le rapport masse sur charge (m/z) du complexe formé"]],

  ["Which biophysical technique measures differential absorption of left- and right-circularly polarized light to determine protein secondary structure content (alpha-helices and beta-sheets)?",
    ["Circular dichroism (CD) spectroscopy", "Nuclear magnetic resonance (NMR) spectroscopy", "X-ray crystallography", "Differential scanning calorimetry (DSC)"],
    "Quelle technique biophysique mesure l'absorption différentielle de la lumière polarisée circulairement gauche et droite pour déterminer les structures secondaires d'une protéine ?",
    ["La spectroscopie de dichroïsme circulaire (CD)", "La spectroscopie de résonance magnétique nucléaire (RMN)", "La cristallographie aux rayons X", "La calorimétrie différentielle à balayage (DSC)"]],

  ["What analytical method separates proteins in a pH gradient according to their net electric charge until each reaches its isoelectric point (pI)?",
    ["Isoelectric focusing (IEF)", "Sodium dodecyl sulfate polyacrylamide gel electrophoresis (SDS-PAGE)", "Size-exclusion gel filtration chromatography", "Hydrophobic interaction chromatography"],
    "Quelle méthode analytique sépare les protéines le long d'un gradient de pH selon leur charge électrique nette jusqu'à atteindre leur point isoélectrique (pI) ?",
    ["La focalisation isoélectrique (IEF)", "L'électrophorèse sur gel de polyacrylamide en présence de SDS (SDS-PAGE)", "La chromatographie de filtration sur gel d'exclusion stérique", "La chromatographie d'interaction hydrophobe"]],

  ["Why does sodium dodecyl sulfate polyacrylamide gel electrophoresis (SDS-PAGE) separate denatured proteins almost purely on the basis of their molecular mass?",
    ["SDS coats polypeptide chains uniformly with negative charges (~1.4 g SDS per gram of protein), imparting a uniform charge-to-mass ratio and eliminating shape variations", "SDS converts all basic lysine and arginine side chains into neutral amide residues", "SDS hydrolyzes internal peptide bonds into identical dipeptide units that migrate uniformly", "SDS covalently crosslinks aromatic residues to the polyacrylamide matrix, retarding smaller chains"],
    "Pourquoi l'électrophorèse SDS-PAGE sépare-t-elle les protéines dénaturées presque uniquement sur la base de leur masse moléculaire ?",
    ["Le SDS tapisse uniformément les chaînes d'un excès de charges négatives (~1,4 g de SDS par gramme de protéine), conférant un rapport charge/masse uniforme", "Le SDS transforme tous les résidus basiques de lysine et d'arginine en résidus amides neutres", "Le SDS hydrolyse les liaisons peptidiques internes en fragments dipeptidiques migrant à vitesse égale", "Le SDS réticule de façon covalente les résidus aromatiques à la matrice de polyacrylamide"]]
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
  name: 'Biochemistry & Enzymatic Catalysis',
  nameFr: 'Biochimie et Catalyse Enzymatique',
  slug: SLUG,
  category: 'science',
  tags: ['biochemistry', 'enzymes'],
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

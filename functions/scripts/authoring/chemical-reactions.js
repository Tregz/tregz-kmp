const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('../generators/bulk/builder');

const SLUG = 'chemical-reactions-and-equilibrium';
const ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(ROOT, 'seeds', 'science', `${SLUG}.json`);
const MANIFEST_PATH = path.join(ROOT, 'seeds', '.authentic-manifest.json');

// Each entry: [EN inquiry, EN options, FR inquiry, FR options]; options[0] is always correct.
const Q = [
  // --- Section 1: Classification of reactions (1-10) ---
  ["What type of chemical reaction occurs when two or more distinct substances combine to form a single compound?",
    ["A synthesis or combination reaction", "A single displacement substitution process", "A thermal decomposition cleavage reaction", "A double displacement metathesis reaction"],
    "Quel type de réaction chimique se produit lorsque deux ou plusieurs substances distinctes s'unissent pour former un seul composé ?",
    ["Une réaction de synthèse ou combinaison", "Une réaction de déplacement simple", "Une décomposition thermique complexe", "Une métathèse par double déplacement"]],

  ["Which reaction type describes a single reactant breaking down into two or more simpler chemical products upon heating or irradiation?",
    ["A decomposition reaction", "A metathesis reaction", "A complex combination reaction", "An intramolecular rearrangement process"],
    "Quel type de réaction décrit la fragmentation d'un réactif unique en deux ou plusieurs produits plus simples sous l'effet de la chaleur ou du rayonnement ?",
    ["Une réaction de décomposition", "Une réaction de métathèse", "Une réaction de combinaison complexe", "Un processus de réarrangement intramoléculaire"]],

  ["In which category of reaction does an uncombined element replace another element in a dissolved chemical compound?",
    ["A single displacement reaction", "A synthesis reaction", "A double displacement reaction", "A combustion reaction"],
    "Dans quelle catégorie de réaction un corps simple remplace-t-il un autre élément présent au sein d'un composé chimique en solution ?",
    ["Une réaction de déplacement simple", "Une réaction de synthèse", "Une réaction de double déplacement", "Une réaction de combustion"]],

  ["Which classification describes the exchange of positive ions between two ionic compounds in aqueous solution to yield an insoluble salt?",
    ["A double displacement precipitation reaction", "A single displacement oxidation reaction", "A thermal decomposition process", "A direct combination synthesis"],
    "Quelle classification désigne l'échange d'ions positifs entre deux composés ioniques en solution aqueuse conduisant à un sel insoluble ?",
    ["Une précipitation par double déplacement", "Une oxydation par simple déplacement", "Un processus de décomposition thermique", "Une synthèse par combinaison directe"]],

  ["What rapid, exothermic chemical reaction occurs between a fuel and molecular oxygen to produce oxidized gases, heat, and light?",
    ["A combustion reaction", "A precipitation reaction", "A neutralisation reaction", "A substitution reaction"],
    "Quelle réaction chimique rapide et exothermique se produit entre un combustible et le dioxygène pour produire des gaz oxydés, de la chaleur et de la lumière ?",
    ["Une réaction de combustion", "Une réaction de précipitation", "Une réaction de neutralisation", "Une réaction de substitution"]],

  ["Which term designates a redox process in which atoms of the same element in a single oxidation state are simultaneously oxidized and reduced?",
    ["A disproportionation or dismutation reaction", "A single displacement substitution", "A simple acid-base neutralisation", "An addition precipitation process"],
    "Quel terme désigne un processus redox dans lequel les atomes d'un même élément à un même degré d'oxydation sont simultanément oxydés et réduits ?",
    ["Une réaction de dismutation", "Une substitution par simple déplacement", "Une simple neutralisation acido-basique", "Un processus d'addition avec précipitation"]],

  ["What gas bubbles vigorously out of solution when hydrochloric acid is added to solid calcium carbonate?",
    ["Carbon dioxide", "Dinitrogen monoxide", "Molecular hydrogen", "Sulfur dioxide"],
    "Quel gaz se dégage avec effervescence lorsque de l'acide chlorhydrique est versé sur du carbonate de calcium solide ?",
    ["Le dioxyde de carbone", "Le monoxyde de diazote", "Le dihydrogène gazeux", "Le dioxyde de soufre"]],

  ["In classical Arrhenius chemistry, what two products are formed when a strong acid reacts with a strong metal hydroxide?",
    ["A salt and water", "An oxide and hydrogen gas", "A peroxide and oxygen gas", "A weak acid and a base"],
    "En chimie classique d'Arrhenius, quels sont les deux produits formés lorsqu'un acide fort réagit avec un hydroxyde métallique fort ?",
    ["Un sel et de l'eau", "Un oxyde et du dihydrogène", "Un peroxyde et du dioxygène", "Un acide faible et une base"]],

  ["In the precipitation reaction between aqueous silver nitrate and aqueous sodium chloride, which ion behaves as a spectator ion?",
    ["The sodium ion", "The silver cation", "The chloride anion", "The insoluble crystal"],
    "Dans la réaction de précipitation entre le nitrate d'argent et le chlorure de sodium aqueux, quel ion se comporte comme un ion spectateur ?",
    ["L'ion sodium", "Le cation argent", "L'anion chlorure", "Le cristal insoluble"]],

  ["Why does solid zinc displace copper ions from aqueous copper(II) sulfate while solid silver cannot?",
    ["Zinc has a greater oxidation tendency than copper, whereas silver is less electropositive", "Zinc forms a completely insoluble oxide layer that catalyses the precipitation of copper metal", "Copper ions have an unusually low electron affinity compared to all noble transition metals", "Silver dissolves instantly in pure water without transferring electrons to copper cations"],
    "Pourquoi le zinc solide déplace-t-il les ions cuivre du sulfate de cuivre(II) aqueux alors que l'argent solide en est incapable ?",
    ["Le zinc s'oxyde plus facilement que le cuivre, alors que l'argent est moins électropositif", "Le zinc forme une couche d'oxyde insoluble qui catalyse la précipitation du cuivre métallique", "Les ions cuivre possèdent une affinité électronique faible comparée aux métaux de transition nobles", "L'argent se dissout instantanément dans l'eau pure sans transférer d'électrons aux cations cuivre"]],

  // --- Section 2: Stoichiometry & reaction stoichiometry (11-20) ---
  ["Which foundational scientific law establishes that mass cannot be created or destroyed during a closed chemical reaction?",
    ["The law of conservation of mass", "The law of multiple proportions", "The law of definite proportions", "The law of reciprocal proportions"],
    "Quelle loi scientifique fondamentale établit que la masse ne peut être ni créée ni détruite au cours d'une réaction chimique fermée ?",
    ["La loi de conservation de la masse", "La loi des proportions multiples", "La loi des proportions définies", "La loi des proportions réciproques"]],

  ["In a balanced chemical equation, what numerical entities provide the exact molar ratios relating all reactants and products?",
    ["The stoichiometric coefficients", "The atomic numbers of reacting elements", "The molecular oxidation states of elements", "The fundamental stoichiometric mole fractions"],
    "Dans une équation chimique équilibrée, quelles entités numériques fournissent les rapports molaires exacts entre réactifs et produits ?",
    ["Les coefficients stœchiométriques", "Les numéros atomiques des éléments", "Les degrés d'oxydation moléculaires", "Les nombres quantiques principaux"]],

  ["What name is given to the specific reactant in a chemical mixture that is entirely consumed first, limiting the formation of products?",
    ["The limiting reactant", "The catalytic substrate", "The excess spectator", "The auxiliary solvent"],
    "Quel nom donne-t-on au réactif spécifique d'un mélange chimique qui est entièrement consommé le premier, limitant ainsi la quantité de produits ?",
    ["Le réactif limitant", "Le substrat catalytique", "Le spectateur en excès", "Le solvant auxiliaire"]],

  ["Which term denotes a reactant present in a quantity greater than that required to react stoichiometrically with the limiting reagent?",
    ["The excess reactant", "The limiting reagent", "The active catalyst", "The activated complex"],
    "Quel terme désigne un réactif présent en quantité supérieure à celle requise pour réagir stœchiométriquement avec le réactif limitant ?",
    ["Le réactif en excès", "Le réactif limitant", "Le catalyseur actif", "Le complexe activé"]],

  ["What term defines the calculated maximum mass of product obtainable if the limiting reactant reacts completely with zero loss?",
    ["The theoretical yield", "The empirical fraction", "The gravimetric quotient", "The volumetric titrant"],
    "Quel terme définit la masse maximale calculée de produit pouvant être obtenue si le réactif limitant réagit entièrement sans aucune perte ?",
    ["Le rendement théorique", "La fraction empirique", "Le quotient gravimétrique", "Le titrant volumétrique"]],

  ["How is the percentage yield of a synthetic reaction calculated from experimental laboratory data?",
    ["By dividing actual yield by theoretical yield and multiplying by one hundred", "By dividing theoretical yield by actual yield and multiplying by one hundred", "By subtracting theoretical yield from actual mass and dividing by total reactant mass", "By multiplying actual mass by the stoichiometric coefficient of the limiting reagent"],
    "Comment calcule-t-on le rendement en pourcentage d'une réaction de synthèse à partir des données de laboratoire ?",
    ["En divisant le rendement réel par le rendement théorique et en multipliant par cent", "En divisant le rendement théorique par le rendement réel et en multipliant par cent", "En soustrayant le rendement théorique de la masse réelle puis en divisant par la masse totale", "En multipliant la masse obtenue par le coefficient stœchiométrique du réactif limitant"]],

  ["In green chemistry, what metric measures the proportion of reactant atoms that end up in the desired synthetic product?",
    ["The atom economy", "The dilution factor", "The turnover frequency", "The partition coefficient"],
    "En chimie verte, quel indicateur mesure la proportion des atomes de réactifs qui se retrouvent incorporés dans le produit de synthèse souhaité ?",
    ["L'économie d'atomes", "Le facteur de dilution", "La fréquence de rotation", "Le coefficient de partage"]],

  ["Which quantitative analytical method isolates and weighs a solid precipitate of known chemical composition to quantify an analyte?",
    ["Gravimetric analysis", "Colorimetric titration", "Conductometric assay", "Infrared spectroscopy"],
    "Quelle méthode d'analyse quantitative consiste à isoler et peser un précipité solide de composition chimique connue pour doser un analyte ?",
    ["L'analyse gravimétrique", "Le titrage colorimétrique", "Le dosage conductimétrique", "La spectroscopie infrarouge"]],

  ["How is the molecular formula of a covalent compound mathematically related to its empirical formula?",
    ["By a positive whole-number multiplier representing the ratio of molar masses", "By a logarithmic scaling factor derived from the atomic numbers of its atoms", "By an exponential function based on the total valence electrons in the molecule", "By the fractional ratio of standard densities measured at room temperature"],
    "Comment la formule moléculaire d'un composé covalent est-elle liée mathématiquement à sa formule empirique ?",
    ["Par un multiple entier positif représentant le rapport des masses molaires", "Par un facteur logarithmique dérivé des numéros atomiques de ses constituants", "Par une fonction exponentielle dépendant du total des électrons de valence", "Par le rapport fractionnaire des masses volumiques mesurées à température ambiante"]],

  ["In solution stoichiometry, what fundamental physical quantity is obtained by multiplying solution molarity by its volume in litres?",
    ["The amount of solute in moles", "The mass of solvent in grams", "The total density in kilograms per litre", "The electrical conductance in siemens"],
    "En stœchiométrie des solutions, quelle grandeur physique fondamentale obtient-on en multipliant la molarité d'une solution par son volume en litres ?",
    ["La quantité de matière de soluté en moles", "La masse de solvant en grammes", "La masse volumique totale en kilogrammes par litre", "La conductance électrique en siemens"]],

  // --- Section 3: Chemical equilibrium & law of mass action (21-30) ---
  ["What dynamic condition defines a closed chemical reaction mixture that has reached a state of chemical equilibrium?",
    ["The forward and reverse reaction rates are equal and non-zero", "All molecular collisions cease completely throughout the system", "The concentrations of all reactants and products become identical", "The activation energy barrier drops strictly to zero in both directions"],
    "Quelle condition dynamique caractérise un mélange réactionnel fermé ayant atteint un état d'équilibre chimique ?",
    ["Les vitesses des réactions directe et inverse sont égales et non nulles", "Toutes les collisions moléculaires cessent complètement dans le système", "Les concentrations de tous les réactifs et produits deviennent strictement identiques", "La barrière d'énergie d'activation s'annule totalement dans les deux sens"]],

  ["Which Norwegian scientists formulated the mathematical law of mass action in the eighteen-sixties?",
    ["Cato Guldberg and Peter Waage", "Svante Arrhenius and Jacobus van 't Hoff", "Johannes Brønsted and Thomas Lowry", "Wilhelm Ostwald and Walther Nernst"],
    "Quels scientifiques norvégiens ont formulé la loi mathématique d'action de masse dans les années mille huit cent soixante ?",
    ["Cato Guldberg et Peter Waage", "Svante Arrhenius et Jacobus van 't Hoff", "Johannes Brønsted et Thomas Lowry", "Wilhelm Ostwald et Walther Nernst"]],

  ["Why are pure solid reactants and pure liquid solvents excluded from equilibrium constant expressions Kc?",
    ["Their thermodynamic activities remain constant and equal to one", "Their chemical bonds become unreactive once equilibrium is attained", "Their concentrations fluctuate unpredictably as temperature changes", "Their molar masses are too small to impact chemical kinetics"],
    "Pourquoi les solides purs et les solvants liquides purs sont-ils exclus de l'expression de la constante d'équilibre Kc ?",
    ["Leurs activités thermodynamiques restent constantes et égales à un", "Leurs liaisons chimiques cessent d'être réactives dès que l'équilibre s'établit", "Leurs concentrations varient de manière imprévisible avec la température", "Leurs masses molaires sont trop faibles pour influencer la cinétique chimique"]],

  ["If a reversible reaction has an equilibrium constant K of ten to the tenth power at room temperature, what does this indicate?",
    ["The equilibrium mixture consists almost entirely of products", "The forward and reverse reaction rates are both negligible", "The reaction cannot proceed without continuous ultraviolet irradiation", "The reactants are thermodynamically far more stable than the products"],
    "Si une réaction réversible possède une constante d'équilibre K de dix puissance dix à température ambiante, qu'est-ce que cela indique ?",
    ["Le mélange à l'équilibre est presque exclusivement composé de produits", "Les vitesses des réactions directe et inverse sont toutes deux négligeables", "La réaction ne peut pas se dérouler sans un apport continu d'ultraviolets", "Les réactifs sont thermodynamiquement beaucoup plus stables que les produits"]],

  ["For a gas-phase equilibrium, what mathematical formula relates Kp to Kc where Delta n is the change in gaseous moles?",
    ["Kp equals Kc multiplied by RT raised to the power of Delta n", "Kp equals Kc divided by RT raised to the power of Delta n", "Kp equals Kc plus the universal gas constant multiplied by T", "Kp equals Kc raised to the power of the absolute temperature T"],
    "Pour un équilibre en phase gazeuse, quelle relation mathématique relie Kp à Kc où Delta n est la variation des moles gazeuses ?",
    ["Kp est égal à Kc multiplié par RT élevé à la puissance Delta n", "Kp est égal à Kc divisé par RT élevé à la puissance Delta n", "Kp est égal à Kc additionné de la constante des gaz parfaits multipliée par T", "Kp est égal à Kc élevé à la puissance de la température absolue T"]],

  ["How does the reaction quotient Q compare fundamentally to the equilibrium constant K?",
    ["Q uses instantaneous non-equilibrium concentrations, whereas K uses equilibrium values", "Q applies only to heterogeneous mixtures, whereas K applies solely to ideal gases", "Q depends on the total volume, whereas K is entirely independent of temperature", "Q is measured in units of pressure, whereas K is universally dimensionless"],
    "En quoi le quotient de réaction Q diffère-t-il fondamentalement de la constante d'équilibre K ?",
    ["Q utilise les concentrations instantanées hors équilibre, alors que K utilise celles à l'équilibre", "Q s'applique uniquement aux mélanges hétérogènes, tandis que K concerne les gaz parfaits", "Q dépend du volume total, alors que K est totalement indépendante de la température", "Q se mesure en unités de pression, alors que K est universellement sans dimension"]],

  ["If the calculated reaction quotient Q is strictly less than the equilibrium constant K, what must occur to reach equilibrium?",
    ["The forward reaction proceeds spontaneously to form more products", "The reverse reaction proceeds spontaneously to regenerate reactants", "The temperature must decrease to lower the value of K to match Q", "The reaction stops entirely until an external catalyst is introduced"],
    "Si le quotient de réaction calculé Q est strictement inférieur à la constante d'équilibre K, que doit-il se produire ?",
    ["La réaction directe se déroule spontanément pour former plus de produits", "La réaction inverse se déroule spontanément pour régénérer les réactifs", "La température doit diminuer afin d'abaisser la valeur de K jusqu'à Q", "La réaction s'interrompt totalement jusqu'à l'introduction d'un catalyseur externe"]],

  ["What happens to a chemical system at constant temperature if the reaction quotient Q exceeds the equilibrium constant K?",
    ["Net reaction proceeds to the left, consuming products to yield reactants", "Net reaction proceeds to the right, driving complete consumption of reactants", "The equilibrium constant increases automatically until it matches the quotient", "The activation energy of the forward step increases proportionally"],
    "Qu'arrive-t-il à un système chimique à température constante si le quotient de réaction Q dépasse la constante d'équilibre K ?",
    ["La réaction nette évolue vers la gauche, consommant les produits pour reformer des réactifs", "La réaction nette évolue vers la droite, entraînant la disparition totale des réactifs", "La constante d'équilibre augmente d'elle-même pour égaler la valeur du quotient", "L'énergie d'activation de l'étape directe augmente de façon proportionnelle"]],

  ["When the balanced chemical equation for an equilibrium process is reversed, what is the new equilibrium constant?",
    ["The mathematical reciprocal of the original equilibrium constant", "The negative value of the original equilibrium constant", "The square root of the original equilibrium constant", "The natural logarithm of the original equilibrium constant"],
    "Lorsque l'équation chimique équilibrée d'un équilibre est inversée, que devient la nouvelle constante d'équilibre ?",
    ["L'inverse arithmétique de la constante d'équilibre originale", "La valeur négative de la constante d'équilibre originale", "La racine carrée de la constante d'équilibre originale", "Le logarithme népérien de la constante d'équilibre originale"]],

  ["If all stoichiometric coefficients of an equilibrium reaction are multiplied by two, what happens to its equilibrium constant K?",
    ["The original equilibrium constant is squared", "The original equilibrium constant is doubled", "The original equilibrium constant remains completely unchanged", "The original equilibrium constant is multiplied by the gas constant"],
    "Si tous les coefficients stœchiométriques d'une réaction à l'équilibre sont multipliés par deux, que devient sa constante K ?",
    ["La constante d'équilibre initiale est élevée au carré", "La constante d'équilibre initiale est simplement doublée", "La constante d'équilibre initiale demeure totalement inchangée", "La constante d'équilibre initiale est multipliée par la constante des gaz"]],

  // --- Section 4: Le Chatelier's principle (31-40) ---
  ["Which chemical principle states that a system in dynamic equilibrium responds to an external stress by counteracting that stress?",
    ["Le Chatelier's principle", "Hess's law of summation", "Dalton's law of partial pressures", "Raoult's law of vapor pressure"],
    "Quel principe chimique stipule qu'un système en équilibre dynamique soumis à une perturbation réagit de façon à s'opposer à cette perturbation ?",
    ["Le principe de Le Chatelier", "La loi d'additivité de Hess", "La loi des pressions partielles de Dalton", "La loi des tensions de vapeur de Raoult"]],

  ["According to Le Chatelier's principle, what happens when additional reactant is introduced into an equilibrium mixture at constant volume?",
    ["The system shifts forward, consuming the added reactant to produce more product", "The system shifts in reverse, forming even more of the remaining reactants", "The equilibrium constant increases proportionally to the mass of added substance", "The forward rate constant decreases to restore the original concentration ratio"],
    "Selon le principe de Le Chatelier, que se produit-il lorsqu'un surcroît de réactif est injecté dans un mélange à l'équilibre à volume constant ?",
    ["Le système se déplace vers la droite, consommant ce réactif pour former plus de produits", "Le système se déplace vers la gauche, accumulant davantage les autres réactifs restants", "La constante d'équilibre augmente proportionnellement à la masse de substance ajoutée", "La constante de vitesse directe diminue afin de rétablir le rapport initial des concentrations"]],

  ["For an exothermic reaction at equilibrium, what effect does an increase in temperature have on the equilibrium constant K?",
    ["The equilibrium constant decreases and the position shifts toward reactants", "The equilibrium constant increases and the position shifts toward products", "The equilibrium constant remains constant while total pressure increases", "The equilibrium constant drops instantaneously to zero"],
    "Pour une réaction exothermique à l'équilibre, quel effet une élévation de température produit-elle sur la constante d'équilibre K ?",
    ["La constante d'équilibre diminue et l'équilibre se déplace vers les réactifs", "La constante d'équilibre augmente et l'équilibre se déplace vers les produits", "La constante d'équilibre reste constante tandis que la pression totale s'élève", "La constante d'équilibre s'annule instantanément de manière irréversible"]],

  ["For an endothermic chemical equilibrium, how does raising the temperature alter the value of the equilibrium constant K?",
    ["The equilibrium constant increases, favoring the formation of products", "The equilibrium constant decreases, favoring the formation of reactants", "The equilibrium constant remains constant because it depends solely on volume", "The equilibrium constant fluctuates periodically around its initial value"],
    "Pour un équilibre chimique endothermique, comment une hausse de la température modifie-t-elle la constante d'équilibre K ?",
    ["La constante d'équilibre augmente, favorisant la formation des produits", "La constante d'équilibre diminue, favorisant la formation des réactifs", "La constante d'équilibre demeure constante car elle ne dépend que du volume", "La constante d'équilibre oscille périodiquement autour de sa valeur initiale"]],

  ["If the volume of a reaction vessel containing gaseous nitrogen dioxide and dinitrogen tetroxide is decreased, how does the system shift?",
    ["Toward dinitrogen tetroxide, reducing the total number of gas molecules", "Toward nitrogen dioxide, expanding the total volume of the reaction mixture", "Toward neither side because gaseous equilibria are insensitive to pressure", "Toward the complete thermal decomposition of all chemical bonds present"],
    "Si l'on réduit le volume d'une enceinte contenant du dioxyde d'azote et du tétroxyde de diazote gazeux, comment le système réagit-il ?",
    ["Vers le tétroxyde de diazote, réduisant ainsi le nombre total de molécules de gaz", "Vers le dioxyde d'azote, augmentant ainsi le volume total du mélange réactionnel", "Vers aucun des deux côtés car les équilibres gazeux sont insensibles à la pression", "Vers la décomposition thermique totale de toutes les liaisons chimiques présentes"]],

  ["In the gas-phase synthesis of hydrogen iodide from hydrogen and iodine gases, why does a change in pressure cause no shift in equilibrium?",
    ["The total number of gaseous moles is identical on both sides of the equation", "Hydrogen iodide remains completely insoluble in any residual gaseous phase present", "The reaction occurs too rapidly for pressure fluctuations to be registered", "The enthalpy of reaction is strictly zero at every operating temperature"],
    "Dans la synthèse gazeuse de l'iodure d'hydrogène à partir de dihydrogène et de diiode, pourquoi une variation de pression ne déplace-t-elle pas l'équilibre ?",
    ["Le nombre total de moles gazeuses est identique des deux côtés de l'équation", "L'iodure d'hydrogène est parfaitement insoluble dans la phase gazeuse résiduelle", "La réaction se produit trop rapidement pour que les variations de pression influent", "L'enthalpie de réaction est strictement nulle à toute température de travail"]],

  ["What occurs when an unreactive noble gas such as argon is added to a gaseous equilibrium system at constant volume?",
    ["The equilibrium position does not shift because partial pressures remain unchanged", "The equilibrium shifts toward the side with fewer moles of gas to relieve pressure", "The equilibrium constant increases proportionally to the total pressure of argon", "The reaction ceases immediately due to physical blockage of molecular collisions"],
    "Que se produit-il lorsqu'un gaz noble inerte comme l'argon est introduit dans un équilibre gazeux à volume rigoureusement constant ?",
    ["L'équilibre ne se déplace pas car les pressions partielles des réactifs restent inchangées", "L'équilibre se déplace vers le côté avec le moins de moles pour relâcher la pression", "La constante d'équilibre augmente proportionnellement à la pression totale d'argon", "La réaction s'arrête aussitôt par blocage physique des collisions moléculaires"]],

  ["When an inert gas is pumped into a gaseous equilibrium container at constant total pressure, why does the equilibrium shift?",
    ["The vessel volume expands, decreasing the partial pressures of all reactive gases", "The noble gas forms transient covalent adducts with reactant molecules", "The temperature of the gas mixture decreases due to adiabatic compression", "The activation energy of the reverse pathway drops markedly"],
    "Quand un gaz inerte est injecté dans un équilibre gazeux à pression totale constante, pourquoi l'équilibre se déplace-t-il ?",
    ["Le volume s'accroît, ce qui abaisse la pression partielle de tous les gaz réactifs", "Le gaz noble forme des adduits covalents transitoires avec les molécules de réactifs", "La température du mélange gazeux s'abaisse en raison d'une compression adiabatique", "L'énergie d'activation de la voie réactionnelle inverse chute notablement"]],

  ["How does the addition of a chemical catalyst affect the final equilibrium position and equilibrium constant of a reversible reaction?",
    ["It has no effect on either the equilibrium position or the equilibrium constant", "It shifts the equilibrium toward products and increases the equilibrium constant", "It shifts the equilibrium toward reactants while leaving the constant unchanged", "It doubles the equilibrium constant by lowering the activation energy barrier"],
    "Comment l'adjonction d'un catalyseur influence-t-elle la position finale d'équilibre et la constante d'équilibre d'une réaction réversible ?",
    ["Elle n'a aucun effet ni sur la position d'équilibre ni sur la constante d'équilibre", "Elle déplace l'équilibre vers les produits et accroît la constante d'équilibre", "Elle déplace l'équilibre vers les réactifs tout en conservant la constante inchangée", "Elle double la constante d'équilibre en abaissant l'énergie d'activation"]],

  ["In the industrial Haber-Bosch synthesis of ammonia, why is a compromised moderate temperature of four hundred degrees Celsius utilized?",
    ["To achieve an acceptable reaction rate while maintaining an economically viable yield", "To prevent molecular nitrogen from spontaneously combusting in high pressure oxygen", "To avoid melting the solid iron-based catalyst present inside the chemical reactor", "To ensure that ammonia gas liquefies spontaneously at atmospheric pressure"],
    "Dans le procédé industriel Haber-Bosch de synthèse de l'ammoniac, pourquoi utilise-t-on une température modérée d'environ quatre cents degrés Celsius ?",
    ["Pour obtenir une vitesse acceptable tout en maintenant un rendement rentable", "Pour empêcher le diazote de brûler spontanément dans l'oxygène sous haute pression", "Pour éviter la fusion du catalyseur à base de fer solide présent dans le réacteur", "Pour faire en sorte que l'ammoniac gazeux se liquéfie à la pression ambiante"]],

  // --- Section 5: Reaction kinetics & rates (41-50) ---
  ["How is the instantaneous rate of disappearance of a reactant A with stoichiometric coefficient 'a' defined mathematically?",
    ["Minus one over 'a' times the time derivative of the concentration of A", "Plus one over 'a' times the time integral of the concentration of A", "The second derivative of concentration with respect to absolute temperature", "The ratio of initial concentration to the total elapsed reaction time"],
    "Comment la vitesse instantanée de disparition d'un réactif A de coefficient stœchiométrique « a » est-elle définie mathématiquement ?",
    ["Moins un sur « a » multiplié par la dérivée temporelle de la concentration de A", "Plus un sur « a » multiplié par l'intégrale temporelle de la concentration de A", "La dérivée seconde de la concentration par rapport à la température absolue", "Le quotient de la concentration initiale par la durée totale de la réaction"]],

  ["How must the empirical rate law and reaction orders for a complex multi-step chemical reaction be determined?",
    ["Solely through controlled laboratory kinetic experiments", "Exclusively from the overall balanced stoichiometric coefficients", "By calculating the difference in electronegativity between elements", "By measuring the standard boiling points of pure products"],
    "Comment la loi de vitesse empirique et les ordres d'une réaction chimique complexe doivent-ils être déterminés ?",
    ["Uniquement par des expériences cinétiques contrôlées en laboratoire", "Exclusivement à partir des coefficients de l'équation globale équilibrée", "En calculant la différence d'électronégativité entre les éléments chimiques", "En mesurant les points d'ébullition normaux des produits purs obtenus"]],

  ["What are the standard SI derived units for the rate constant k of an overall zero-order chemical reaction?",
    ["Moles per litre per second", "Reciprocal seconds", "Litres per mole per second", "Litres squared per mole squared per second"],
    "Quelles sont les unités dérivées du Système international pour la constante k d'une réaction d'ordre global zéro ?",
    ["Des moles par litre et par seconde", "Des secondes à la puissance moins un", "Des litres par mole et par seconde", "Des litres au carré par mole au carré par seconde"]],

  ["Which graphical plot yields a straight line with a negative slope for a reaction that is first order in reactant A?",
    ["The natural logarithm of the concentration of A versus time", "The reciprocal of the concentration of A versus time", "The square of the concentration of A versus time", "The concentration of A directly plotted versus time"],
    "Quel tracé graphique produit une droite de pente négative pour une réaction d'ordre un par rapport au réactif A ?",
    ["Le logarithme népérien de la concentration de A en fonction du temps", "L'inverse arithmétique de la concentration de A en fonction du temps", "Le carré de la concentration molaire de A en fonction du temps", "La concentration molaire directe de A en fonction du temps écoulé"]],

  ["How does the half-life of a first-order chemical reaction depend on the initial concentration of the starting reactant?",
    ["It is completely independent of initial concentration", "It is directly proportional to initial concentration", "It is inversely proportional to initial concentration", "It increases exponentially with initial concentration"],
    "Comment la demi-vie d'une réaction chimique d'ordre un dépend-elle de la concentration initiale du réactif de départ ?",
    ["Elle est totalement indépendante de la concentration initiale", "Elle est directement proportionnelle à la concentration initiale", "Elle est inversement proportionnelle à la concentration initiale", "Elle croît de manière exponentielle avec la concentration initiale"]],

  ["What is the exact mathematical expression for the half-life of a first-order reaction with rate constant k?",
    ["The natural logarithm of two divided by k", "One divided by the product of k and initial concentration", "The initial concentration divided by two times k", "The universal gas constant divided by k"],
    "Quelle est l'expression mathématique exacte de la demi-vie d'une réaction d'ordre un ayant une constante de vitesse k ?",
    ["Le logarithme népérien de deux divisé par k", "Un divisé par le produit de k et de la concentration initiale", "La concentration initiale divisée par deux fois k", "La constante universelle des gaz parfaits divisée par k"]],

  ["For a reaction that is strictly second order in reactant A, which plot yields a straight line with a slope equal to plus k?",
    ["The reciprocal of the concentration of A plotted against time", "The natural logarithm of the concentration of A plotted against time", "The square root of the concentration of A plotted against time", "The concentration of A multiplied by the elapsed time"],
    "Pour une réaction strictement d'ordre deux par rapport au réactif A, quel tracé donne une droite de pente égale à plus k ?",
    ["L'inverse de la concentration molaire de A en fonction du temps", "Le logarithme népérien de la concentration de A en fonction du temps", "La racine carrée de la concentration molaire de A en fonction du temps", "La concentration molaire de A multipliée par le temps écoulé"]],

  ["According to collision theory, what two requirements must colliding molecules fulfill to undergo a fruitful chemical reaction?",
    ["Sufficient kinetic energy and favorable geometric orientation", "Identical molecular masses and zero vibrational energy", "Opposite electrostatic charges and high nuclear spin", "Complete dissolution in water and zero angular momentum"],
    "Selon la théorie des collisions, quelles sont les deux exigences que doivent remplir des molécules pour réagir avec succès ?",
    ["Une énergie cinétique suffisante et une orientation géométrique favorable", "Des masses moléculaires identiques et une absence d'énergie vibrationnelle", "Des charges électrostatiques opposées et un spin nucléaire élevé", "Une dissolution complète dans l'eau et un moment cinétique nul"]],

  ["What scientific term describes the minimum kinetic energy that colliding particles must possess to initiate chemical bond reorganization?",
    ["The activation energy", "The bond dissociation energy", "The standard lattice energy", "The Gibbs free energy"],
    "Quel terme scientifique désigne l'énergie cinétique minimale que les particules en collision doivent posséder pour réorganiser leurs liaisons ?",
    ["L'énergie d'activation", "L'énergie de dissociation de liaison", "L'énergie réticulaire standard", "L'énergie libre de Gibbs"]],

  ["In the Arrhenius equation relating rate constant to absolute temperature, what does the pre-exponential factor A represent?",
    ["The frequency of molecular collisions with correct spatial orientation", "The universal constant relating molar mass to velocity", "The total thermodynamic enthalpy change of the transition state", "The equilibrium constant at absolute zero temperature"],
    "Dans l'équation d'Arrhenius reliant la constante de vitesse à la température, que représente le facteur pré-exponentiel A ?",
    ["La fréquence des collisions moléculaires ayant une orientation spatiale convenable", "La constante universelle reliant la masse molaire à la vitesse d'agitation", "La variation d'enthalpie thermodynamique totale de l'état de transition", "La constante d'équilibre chimique calculée au zéro absolu de température"]],

  // --- Section 6: Catalysis & mechanisms (51-60) ---
  ["What defines an elementary reaction step in a proposed chemical reaction mechanism?",
    ["A single discrete chemical event occurring in one collision without detectable intermediates", "An empirical overall reaction involving three or more consecutive phase changes", "A reversible electrochemical half-reaction occurring on a polarized electrode surface", "A thermodynamic cycle describing enthalpy changes in crystal lattice synthesis"],
    "Qu'est-ce qui définit une étape élémentaire au sein d'un mécanisme réactionnel proposé ?",
    ["Un événement chimique unique résultant d'une collision sans intermédiaire détectable", "Une réaction empirique globale impliquant au moins trois changements de phase successifs", "Une demi-réaction électrochimique réversible se déroulant sur une électrode polarisée", "Un cycle thermodynamique décrivant les variations d'enthalpie d'un réseau cristallin"]],

  ["What is always true regarding the molecularity and the reaction orders of an elementary reaction step?",
    ["The molecularity of the step is identical to its overall reaction order", "The molecularity is twice the value of its stoichiometric coefficients", "The molecularity must always equal zero for unimolecular rearrangements", "The molecularity cannot be predicted without running fractional distillation"],
    "Qu'est-ce qui est toujours vrai concernant la molécularité et les ordres d'une étape réactionnelle élémentaire ?",
    ["La molécularité de l'étape est identique à son ordre de réaction global", "La molécularité vaut systématiquement le double des coefficients stœchiométriques", "La molécularité doit toujours être égale à zéro pour les réarrangements unimoléculaires", "La molécularité ne peut pas être déduite sans recourir à une distillation fractionnée"]],

  ["Which term describes an elementary reaction step in which a single molecule decomposes or isomerizes by itself?",
    ["A unimolecular step", "A bimolecular step", "A termolecular step", "A polymolecular step"],
    "Quel terme décrit une étape réactionnelle élémentaire au cours de laquelle une molécule unique se décompose ou s'isomérise isolément ?",
    ["Une étape unimoléculaire", "Une étape bimoléculaire", "Une étape termoléculaire", "Une étape polymoléculaire"]],

  ["What name is given to the slowest elementary step in a multi-step reaction mechanism that controls the overall rate?",
    ["The rate-determining step", "The chain initiation step", "The termination step", "The propagation sequence"],
    "Quel nom donne-t-on à l'étape élémentaire la plus lente d'un mécanisme à plusieurs étapes qui régit la vitesse globale ?",
    ["L'étape cinétiquement déterminante", "L'étape d'initiation de chaîne", "L'étape de terminaison", "La séquence de propagation"]],

  ["What is a reaction intermediate in a multi-step reaction mechanism?",
    ["A species produced in an early elementary step and subsequently consumed in a later step", "A substance added to the mixture that remains unchanged at the end of the reaction", "The maximum energy state on a potential energy diagram that cannot be trapped", "An unreactive solvent molecule that stabilizes spectator ions in aqueous solution"],
    "Qu'est-ce qu'un intermédiaire réactionnel au sein d'un mécanisme réactionnel à plusieurs étapes ?",
    ["Une espèce formée lors d'une étape élémentaire puis consommée dans une étape ultérieure", "Une substance ajoutée au mélange qui demeure intacte à l'issue de la réaction", "Le point d'énergie maximale sur un profil énergétique qui ne peut être isolé", "Une molécule de solvant inerte qui stabilise les ions spectateurs en solution"]],

  ["How does an activated complex or transition state differ fundamentally from a reaction intermediate?",
    ["A transition state represents an energy maximum that cannot be isolated as a stable entity", "A transition state has a lower potential energy than both reactants and products", "A transition state is a long-lived molecular species capable of being bottled", "A transition state never contains any broken or partially formed chemical bonds"],
    "En quoi un complexe activé ou état de transition diffère-t-il fondamentalement d'un intermédiaire de réaction ?",
    ["Un état de transition est un maximum d'énergie qui ne peut être isolé comme entité stable", "Un état de transition possède une énergie potentielle inférieure à celle des réactifs", "Un état de transition est une espèce moléculaire durable pouvant être mise en flacon", "Un état de transition ne comporte aucune liaison chimique rompue ou partielle"]],

  ["What defines a homogeneous catalyst in an industrial or laboratory chemical process?",
    ["A catalyst that resides in the exact same physical phase as the reacting species", "A catalyst that remains solid throughout a high-pressure gaseous reaction", "A catalyst that increases the rate of only the reverse chemical reaction", "A catalyst that is consumed stoichiometrically during product synthesis"],
    "Qu'est-ce qui caractérise un catalyseur homogène dans un procédé chimique industriel ou de laboratoire ?",
    ["Un catalyseur qui se trouve dans la même phase physique que les réactifs", "Un catalyseur qui demeure solide tout au long d'une réaction gazeuse sous pression", "Un catalyseur qui n'accélère sélectivement que la réaction chimique inverse", "Un catalyseur qui est consommé de façon stœchiométrique lors de la synthèse"]],

  ["In heterogeneous catalysis taking place on a solid metal surface, what is the initial essential physicochemical step?",
    ["Adsorption of reactant molecules onto active surface sites", "Desorption of unreacted molecules into the bulk gas phase", "Dissolution of the metal catalyst into the surrounding solvent", "Condensation of liquid droplets onto the metallic container walls"],
    "En catalyse hétérogène se déroulant à la surface d'un métal solide, quelle est la première étape physicochimique essentielle ?",
    ["L'adsorption des molécules réactives sur les sites actifs de surface", "La désorption des molécules n'ayant pas réagi vers la phase gazeuse globale", "La dissolution du métal catalytique dans le solvant liquide environnant", "La condensation de gouttelettes liquides sur les parois métalliques du réacteur"]],

  ["Which transition metals typically constitute the active catalytic washcoat of modern automotive catalytic converters?",
    ["Platinum, palladium, and rhodium", "Iron, copper, and zinc", "Sodium, potassium, and calcium", "Titanium, vanadium, and chromium"],
    "Quels métaux de transition constituent typiquement la couche catalytique active des pots catalytiques automobiles modernes ?",
    ["Le platine, le palladium et le rhodium", "Le fer, le cuivre et le zinc", "Le sodium, le potassium et le calcium", "Le titane, le vanadium et le chrome"]],

  ["How does the introduction of a positive catalyst modify the overall standard enthalpy change Delta H of a reaction?",
    ["It leaves the standard enthalpy change strictly unchanged", "It decreases the enthalpy change by the value of the activation energy", "It converts endothermic reactions into strongly exothermic processes", "It doubles the enthalpy change by cleaving solvent-solute interactions"],
    "Comment l'introduction d'un catalyseur positif modifie-t-elle l'enthalpie standard de réaction globale Delta H ?",
    ["Elle laisse l'enthalpie standard de réaction strictement inchangée", "Elle diminue l'enthalpie d'une valeur égale à l'énergie d'activation", "Elle transforme les réactions endothermiques en procédés très exothermiques", "Elle double l'enthalpie en brisant les interactions entre solvant et soluté"]],

  // --- Section 7: Acids, bases & aqueous equilibria (61-70) ---
  ["According to the classical Arrhenius theory, how is an acid defined in aqueous solution?",
    ["A substance that increases the hydronium ion concentration in water", "A chemical species that donates an electron pair to a coordinate bond", "A substance that accepts a hydrogen ion from a neighboring solvent", "A compound that precipitates hydroxide ions upon dissolution"],
    "Selon la théorie classique d'Arrhenius, comment un acide est-il défini en solution aqueuse ?",
    ["Une substance qui accroît la concentration d'ions hydronium dans l'eau", "Une espèce chimique qui cède un doublet électronique pour former une liaison", "Une substance qui capte un ion hydrogène provenant d'un solvant voisin", "Un composé qui précipite les ions hydroxyde dès sa dissolution complète"]],

  ["In the Brønsted-Lowry definition, what are an acid and a base respectively?",
    ["An acid is a proton donor and a base is a proton acceptor", "An acid is an electron-pair acceptor and a base is a donor", "An acid produces hydroxide ions and a base produces hydronium ions", "An acid is an oxidizing agent and a base is a reducing agent"],
    "Dans la définition de Brønsted-Lowry, que sont respectivement un acide et une base ?",
    ["Un acide est un donneur de proton et une base est un accepteur de proton", "Un acide est un accepteur de doublet électronique et une base un donneur", "Un acide produit des ions hydroxyde et une base produit des ions hydronium", "Un acide est un agent oxydant et une base est un agent réducteur"]],

  ["Which comprehensive theory defines a base as an electron-pair donor and an acid as an electron-pair acceptor?",
    ["The Lewis acid-base theory", "The Arrhenius ionization model", "The Brønsted-Lowry transfer concept", "The Pearson hard-soft acid-base theory"],
    "Quelle théorie définit une base comme un donneur de doublet d'électrons et un acide comme un accepteur de doublet ?",
    ["La théorie de Lewis", "Le modèle d'ionisation d'Arrhenius", "Le concept de transfert de Brønsted-Lowry", "La théorie des acides et bases durs et mous de Pearson"]],

  ["By what single chemical entity do the two members of a Brønsted-Lowry conjugate acid-base pair differ?",
    ["A single hydrogen ion or proton", "A shared pair of covalent electrons", "A hydroxide polyatomic anion", "A single molecule of water"],
    "Par quelle entité chimique unique les deux membres d'un couple acide-base conjugué de Brønsted-Lowry diffèrent-ils ?",
    ["Un unique ion hydrogène ou proton", "Une paire partagée d'électrons covalents", "Un anion polyatomique hydroxyde", "Une molécule d'eau neutre isolée"]],

  ["What is the numerical value of the autoionization constant of pure water Kw at twenty-five degrees Celsius?",
    ["One point zero times ten to the power of minus fourteen", "One point zero times ten to the power of minus seven", "One point zero times ten to the power of minus eight", "Seven point zero times ten to the power of minus fourteen"],
    "Quelle est la valeur numérique de la constante d'autoprotolyse de l'eau pure Kw à vingt-cinq degrés Celsius ?",
    ["Un virgule zéro fois dix puissance moins quatorze", "Un virgule zéro fois dix puissance moins sept", "Un virgule zéro fois dix puissance moins huit", "Sept virgule zéro fois dix puissance moins quatorze"]],

  ["How is the pH of an aqueous solution mathematically defined in terms of hydronium ion activity or concentration?",
    ["The negative base-ten logarithm of hydronium ion concentration", "The natural logarithm of hydronium ion concentration divided by Kw", "The reciprocal of hydronium ion concentration multiplied by fourteen", "The base-ten logarithm of hydroxide ion concentration plus seven"],
    "Comment le pH d'une solution aqueuse est-il défini mathématiquement par rapport à la concentration en ions hydronium ?",
    ["L'opposé du logarithme décimal de la concentration en ions hydronium", "Le logarithme népérien de la concentration en hydronium divisé par Kw", "L'inverse de la concentration en ions hydronium multiplié par quatorze", "Le logarithme décimal de la concentration en ions hydroxyde plus sept"]],

  ["What fundamental property distinguishes a strong acid from a weak acid in dilute aqueous solution?",
    ["A strong acid ionizes virtually completely in water, whereas a weak acid ionizes only partially", "A strong acid contains more oxygen atoms per molecule than any weak acid", "A strong acid has a much larger molecular mass than an equivalent weak acid", "A strong acid cannot be neutralized by an aqueous solution of sodium hydroxide"],
    "Quelle propriété fondamentale distingue un acide fort d'un acide faible en solution aqueuse diluée ?",
    ["Un acide fort s'ionise quasi totalement dans l'eau, alors qu'un acide faible ne s'ionise que partiellement", "Un acide fort renferme plus d'atomes d'oxygène par molécule que n'importe quel acide faible", "Un acide fort présente une masse molaire nettement supérieure à celle d'un acide faible", "Un acide fort ne peut pas être neutralisé par une solution aqueuse d'hydroxyde de sodium"]],

  ["What does a higher value of the acid dissociation constant Ka indicate regarding the strength of an acid?",
    ["The acid dissociates more extensively and is therefore a stronger acid", "The acid dissociates less extensively and forms a more basic solution", "The acid possesses a much higher pKa value and a noticeably lower electrical conductivity", "The acid requires a catalyst to donate protons to water molecules"],
    "Qu'indique une valeur plus élevée de la constante d'acidité Ka quant à la force d'un acide ?",
    ["L'acide se dissocie plus largement et constitue donc un acide plus fort", "L'acide se dissocie moins largement et donne une solution plus basique", "L'acide possède une valeur de pKa supérieure et une conductivité plus faible", "L'acide nécessite un catalyseur pour céder ses protons aux molécules d'eau"]],

  ["For any conjugate acid-base pair in aqueous solution at twenty-five degrees Celsius, what does the product Ka times Kb equal?",
    ["The autoionization constant of water Kw", "The universal gas constant R times T", "The neutral pH value of seven point zero", "The square root of the Faraday constant"],
    "Pour tout couple acide-base conjugué en solution aqueuse à vingt-cinq degrés Celsius, à quoi est égal le produit Ka par Kb ?",
    ["La constante d'autoprotolyse de l'eau Kw", "Le produit de la constante des gaz R par T", "La valeur du pH neutre de sept virgule zéro", "La racine carrée de la constante de Faraday"]],

  ["For a polyprotic acid such as phosphoric acid, what is the typical relationship among its successive ionization constants?",
    ["Ka1 is far greater than Ka2, which in turn is far greater than Ka3", "Ka1 is strictly equal to Ka2 and Ka3 under all conditions", "Ka3 is greater than Ka2 because conjugate bases attract protons more strongly", "Successive constants alternate in magnitude depending on solution ionic strength"],
    "Pour un polyacide comme l'acide phosphorique, quelle est la relation typique entre ses constantes d'acidité successives ?",
    ["Ka1 est nettement supérieure à Ka2, qui est elle-même bien supérieure à Ka3", "Ka1 est strictement égale à Ka2 et Ka3 quelles que soient les conditions", "Ka3 est supérieure à Ka2 car les bases conjuguées attirent davantage les protons", "Les constantes successives alternent d'amplitude selon la force ionique du milieu"]],

  // --- Section 8: Buffers & titrations (71-80) ---
  ["What two chemical components are required to prepare a functional acidic buffer solution?",
    ["A weak acid and a comparable amount of its conjugate base", "A strong acid mixed with an equivalent amount of strong base", "A concentrated solution of sodium chloride in deionized water", "A weak acid mixed with an excess of a transition metal catalyst"],
    "Quels sont les deux composants chimiques nécessaires pour préparer une solution tampon acide fonctionnelle ?",
    ["Un acide faible et une quantité comparable de sa base conjuguée", "Un acide fort mélangé à une quantité équivalente d'une base forte", "Une solution concentrée de chlorure de sodium dans de l'eau désionisée", "Un acide faible mélangé à un excès de catalyseur métallique de transition"]],

  ["According to the Henderson-Hasselbalch equation, what is the pH of a buffer when weak acid and conjugate base concentrations are identical?",
    ["The pH is strictly equal to the pKa of the weak acid", "The pH is exactly equal to seven point zero at any temperature", "The pH is equal to fourteen minus the pKa of the conjugate base", "The pH is equal to zero because the logarithmic term diverges"],
    "D'après l'équation de Henderson-Hasselbalch, quel est le pH d'un tampon quand les concentrations d'acide faible et de base conjuguée sont identiques ?",
    ["Le pH est strictement égal au pKa de l'acide faible", "Le pH vaut exactement sept virgule zéro à toute température", "Le pH est égal à quatorze moins le pKa de la base conjuguée", "Le pH est égal à zéro car le terme logarithmique diverge"]],

  ["What term defines the amount of strong acid or strong base a buffer can neutralize before its pH changes significantly?",
    ["Buffer capacity", "Equivalence volume", "Ionic strength", "Standard molality"],
    "Quel terme définit la quantité d'acide fort ou de base forte qu'un tampon peut neutraliser avant que son pH ne varie nettement ?",
    ["Le pouvoir tampon", "Le volume d'équivalence", "La force ionique", "La molalité standard"]],

  ["What is the theoretical pH at the equivalence point when titrating a strong monoprotic acid with a strong base at twenty-five degrees Celsius?",
    ["Exactly seven point zero", "Approximately eight point five", "Approximately four point zero", "Zero point zero"],
    "Quel est le pH théorique au point d'équivalence lors du titrage d'un acide fort monoprotique par une base forte à vingt-cinq degrés Celsius ?",
    ["Strictement sept virgule zéro", "Environ huit virgule cinq", "Environ quatre virgule zéro", "Zéro virgule zéro"]],

  ["Why is the equivalence point pH greater than seven when titrating weak acetic acid with strong sodium hydroxide?",
    ["The generated acetate ions undergo basic hydrolysis in water to produce hydroxide ions", "Sodium ions act as Brønsted-Lowry bases by accepting protons from water molecules", "Acetic acid decomposes into gaseous methane and bicarbonate ions during titration", "The reaction generates heat which irreversibly lowers the autoionization constant of water"],
    "Pourquoi le pH à l'équivalence est-il supérieur à sept lors du titrage de l'acide acétique faible par la soude forte ?",
    ["Les ions acétate formés subissent une hydrolyse basique dans l'eau pour former des ions hydroxyde", "Les ions sodium agissent comme des bases de Brønsted-Lowry en captant des protons de l'eau", "L'acide acétique se décompose en méthane gazeux et en ions bicarbonate pendant le titrage", "La réaction produit de la chaleur qui abaisse irréversiblement la constante d'ionisation de l'eau"]],

  ["In the titration of a weak monoprotic acid by a strong base, what special condition is reached at the half-equivalence point?",
    ["The solution pH is equal to the pKa of the weak acid", "The concentration of hydronium ions reaches its absolute minimum", "All original weak acid molecules have precipitated as solid salt", "The electrical conductivity of the solution drops strictly to zero"],
    "Lors du titrage d'un acide faible monoprotique par une base forte, quelle condition particulière est atteinte au point de demi-équivalence ?",
    ["Le pH de la solution est égal au pKa de l'acide faible", "La concentration en ions hydronium atteint son minimum absolu", "Toutes les molécules d'acide faible de départ ont précipité à l'état solide", "La conductivité électrique de la solution tombe strictement à zéro"]],

  ["What is the expected pH at the equivalence point when titrating aqueous ammonia with hydrochloric acid at twenty-five degrees Celsius?",
    ["Less than seven point zero", "Greater than seven point zero", "Exactly seven point zero", "Exactly fourteen point zero"],
    "Quel est le pH attendu au point d'équivalence lors du titrage de l'ammoniaque aqueuse par l'acide chlorhydrique à vingt-cinq degrés Celsius ?",
    ["Inférieur à sept virgule zéro", "Supérieur à sept virgule zéro", "Strictement sept virgule zéro", "Strictement quatorze virgule zéro"]],

  ["In analytical titration, how does the end point differ fundamentally from the equivalence point?",
    ["The end point is where the indicator changes color, while the equivalence point is the stoichiometric stoichiometric point", "The end point always occurs at pH seven, while the equivalence point occurs at any pH value", "The end point is determined by calorimetry, while the equivalence point requires spectrophotometry", "The end point indicates complete boiling of the solution, while the equivalence point indicates precipitation"],
    "En titrage analytique, en quoi le point de virage diffère-t-il fondamentalement du point d'équivalence ?",
    ["Le virage est le changement de couleur de l'indicateur, alors que l'équivalence est le point stœchiométrique théorique", "Le virage se produit toujours à pH sept, tandis que l'équivalence peut survenir à n'importe quel pH", "Le virage est mesuré par calorimétrie, tandis que l'équivalence requiert un spectrophotomètre", "Le virage signale l'ébullition totale de la solution, alors que l'équivalence indique une précipitation"]],

  ["What type of chemical compounds are most visual acid-base indicators used in laboratory titrations?",
    ["Weak organic acids or bases whose protonated and deprotonated forms have distinct colors", "Insoluble mineral oxides that form colored colloidal suspensions at high pH", "Transition metal coordination complexes that undergo irreversible ligand loss", "Strong electrolytes that emit fluorescent light when excited by ultraviolet radiation"],
    "Quelle catégorie de composés chimiques correspond à la plupart des indicateurs colorés acido-basiques de laboratoire ?",
    ["Des acides ou bases organiques faibles dont les formes protonée et déprotonée ont des couleurs distinctes", "Des oxydes minéraux insolubles formant des suspensions colloïdales colorées à pH élevé", "Des complexes de coordination de métaux de transition subissant une perte irréversible de ligand", "Des électrolytes forts qui émettent de la lumière fluorescente sous rayonnement ultraviolet"]],

  ["Over what approximate pH range does the chemical indicator phenolphthalein transition from colorless to fuchsia pink?",
    ["Between roughly eight point two and ten point zero", "Between roughly three point one and four point four", "Between roughly six point zero and seven point six", "Between roughly one point two and two point eight"],
    "Dans quelle zone approximative de pH l'indicateur coloré phénolphtaléine passe-t-il de l'incolore au rose fuchsia ?",
    ["Entre environ huit virgule deux et dix virgule zéro", "Entre environ trois virgule un et quatre virgule quatre", "Entre environ six virgule zéro et sept virgule six", "Entre environ un virgule deux et deux virgule huit"]],

  // --- Section 9: Solubility product & precipitation (81-90) ---
  ["What does the solubility product constant Ksp represent for a sparingly soluble salt in water?",
    ["The thermodynamic equilibrium constant for its dissolution into aqueous ions in a saturated solution", "The total mass of solid salt that can dissolve in one cubic metre of pure liquid solvent", "The rate constant for the precipitation of insoluble ionic crystals from supersaturated water", "The partition coefficient of the ionic compound between liquid water and an organic phase"],
    "Que représente la constante de produit de solubilité Ksp pour un sel peu soluble dans l'eau ?",
    ["La constante d'équilibre thermodynamique de sa dissolution en ions aqueux dans une solution saturée", "La masse totale de sel solide qui peut se dissoudre dans un mètre cube de solvant pur", "La constante de vitesse de précipitation des cristaux ioniques à partir d'une solution sursaturée", "Le coefficient de partage du composé ionique entre l'eau liquide et une phase organique"]],

  ["For a binary salt such as silver chloride that dissolves into silver and chloride ions, what is the formula relating molar solubility 's' to Ksp?",
    ["Molar solubility 's' equals the square root of Ksp", "Molar solubility 's' equals Ksp divided by two", "Molar solubility 's' equals the fourth root of Ksp divided by four", "Molar solubility 's' equals Ksp squared"],
    "Pour un sel binaire comme le chlorure d'argent se dissolvant en ions argent et chlorure, quelle formule relie la solubilité molaire « s » à Ksp ?",
    ["La solubilité molaire « s » est égale à la racine carrée de Ksp", "La solubilité molaire « s » est égale à Ksp divisé par deux", "La solubilité molaire « s » est égale à la racine cubique de Ksp", "La solubilité molaire « s » est égale à Ksp élevé au carré"]],

  ["What happens to the molar solubility of silver chloride if sodium chloride is dissolved into the saturated suspension?",
    ["The molar solubility of silver chloride decreases markedly due to the common ion effect", "The molar solubility of silver chloride increases because ionic strength speeds up dissolution", "The molar solubility remains unchanged because sodium chloride is completely neutral", "The silver chloride solid dissolves completely into toxic gaseous chlorine molecules"],
    "Qu'advient-il de la solubilité molaire du chlorure d'argent si l'on dissout du chlorure de sodium dans la suspension saturée ?",
    ["La solubilité molaire du chlorure d'argent diminue nettement sous l'effet d'ion commun", "La solubilité molaire du chlorure d'argent augmente car la force ionique accélère la dissolution", "La solubilité demeure inchangée car le chlorure de sodium constitue un électrolyte neutre", "Le chlorure d'argent solide se dissout totalement sous forme de chlore gazeux toxique"]],

  ["Under what mathematical condition regarding the ion product Qsp and Ksp will an insoluble precipitate begin to form?",
    ["When the ion product Qsp exceeds the solubility product Ksp", "When the ion product Qsp is strictly less than the solubility product Ksp", "When the ion product Qsp equals zero point zero at standard pressure", "When the solubility product Ksp exceeds one point zero times ten to the second"],
    "Sous quelle condition mathématique relative au produit ionique Qsp et à Ksp un précipité insoluble commence-t-il à se former ?",
    ["Lorsque le produit ionique Qsp est strictement supérieur au produit de solubilité Ksp", "Lorsque le produit ionique Qsp est strictement inférieur au produit de solubilité Ksp", "Lorsque le produit ionique Qsp est égal à zéro virgule zéro à pression atmosphérique", "Lorsque le produit de solubilité Ksp dépasse un virgule zéro fois dix puissance deux"]],

  ["How can two different metal cations in solution be separated effectively through selective precipitation?",
    ["By slowly adding a shared precipitating anion that reaches the Ksp threshold of only one cation first", "By heating the aqueous solution until all dissolved ionic solutes precipitate concurrently", "By passing an alternating electric current to convert both cations into non-polar gases", "By freezing the entire solution into a uniform crystalline solid and cleaving it mechanically"],
    "Comment deux cations métalliques distincts en solution peuvent-ils être séparés efficacement par précipitation sélective ?",
    ["En ajoutant lentement un anion précipitant qui dépasse le seuil de Ksp d'un seul cation d'abord", "En portant la solution à ébullition pour que tous les solutés ioniques précipitent en même temps", "En faisant passer un courant alternatif pour convertir les deux cations en gaz non polaires", "En congelant l'ensemble de la solution en un réseau cristallin uniforme puis en le fracturant"]],

  ["Why does solid calcium carbonate dissolve readily in acidic solutions but remain insoluble in pure neutral water?",
    ["Hydronium ions consume dissolved carbonate ions to form bicarbonate, driving the dissolution equilibrium forward", "Acidic solutions lower the boiling point of water, melting the calcium carbonate crystal lattice", "Protons oxidize calcium metal cations directly into elemental calcium gas", "Hydrochloric acid forms an insoluble covalent shell that floats the carbonate crystals away"],
    "Pourquoi le carbonate de calcium solide se dissout-il aisément en milieu acide alors qu'il est insoluble dans l'eau pure ?",
    ["Les ions hydronium consomment les ions carbonate pour former du bicarbonate, déplaçant l'équilibre de dissolution", "Les solutions acides abaissent le point d'ébullition de l'eau, faisant fondre le réseau cristallin", "Les protons oxydent directement les cations calcium en calcium élémentaire gazeux", "L'acide chlorhydrique forme une coque covalente insoluble qui fait flotter les cristaux de carbonate"]],

  ["Why does insoluble silver chloride dissolve completely when concentrated aqueous ammonia is added to the suspension?",
    ["Ammonia ligands bind silver cations to form the stable soluble diamminesilver(I) complex ion", "Ammonia acts as a powerful reducing agent, converting silver chloride into molten metallic silver", "Ammonia lowers the temperature of the solution, causing spontaneous crystallization of water ice", "Ammonia oxidizes chloride anions into volatile perchloric acid vapors that escape the beaker"],
    "Pourquoi le chlorure d'argent insoluble se dissout-il complètement lors de l'ajout d'ammoniaque aqueuse concentrée ?",
    ["Les ligands ammoniac se lient aux cations argent pour former le complexe soluble diamminesilver(I)", "L'ammoniaque agit comme un réducteur puissant qui transforme le chlorure d'argent en argent fondu", "L'ammoniaque abaisse la température du milieu, entraînant la cristallisation spontanée de l'eau", "L'ammoniaque oxyde les anions chlorure en vapeurs volatiles d'acide perchlorique qui s'échappent"]],

  ["Which solid metal hydroxide demonstrates amphoteric behavior by dissolving in both strong acids and excess strong bases?",
    ["Aluminium hydroxide", "Barium hydroxide", "Magnesium hydroxide", "Iron(II) hydroxide"],
    "Quel hydroxyde métallique solide fait preuve d'amphotérisme en se dissolvant à la fois dans les acides forts et les bases fortes ?",
    ["L'hydroxyde d'aluminium", "L'hydroxyde de baryum", "L'hydroxyde de magnésium", "L'hydroxyde de fer(II)"]],

  ["For a sparingly soluble salt whose dissolution in water is an endothermic process, how does heating the solution affect Ksp?",
    ["It increases the value of Ksp, thereby increasing molar solubility", "It decreases the value of Ksp, thereby promoting immediate precipitation", "It leaves Ksp unchanged because solubility products are independent of temperature", "It reduces Ksp strictly to zero by destroying the crystal lattice"],
    "Pour un sel peu soluble dont la dissolution est un processus endothermique, comment une hausse de température affecte-t-elle Ksp ?",
    ["Elle augmente la valeur de Ksp, accroissant ainsi la solubilité molaire", "Elle diminue la valeur de Ksp, favorisant ainsi une précipitation immédiate", "Elle ne modifie pas Ksp car les produits de solubilité sont indépendants de la température", "Elle réduit Ksp à zéro en détruisant définitivement le réseau cristallin"]],

  ["In classic qualitative inorganic analysis, how are group II sulfide cations separated from group III sulfide cations?",
    ["By adjusting the pH to control the concentration of free sulfide ions in equilibrium with hydrogen sulfide", "By adding liquid mercury to form room-temperature amalgam precipitates with group II metals", "By boiling the aqueous mixture in concentrated sulfuric acid until all cations evaporate", "By exposing the solution to intense magnetic fields that deflect group III ions selectively"],
    "En analyse qualitative minérale classique, comment sépare-t-on les cations sulfures du groupe II de ceux du groupe III ?",
    ["En ajustant le pH pour contrôler la teneur en ions sulfure libres en équilibre avec le sulfure d'hydrogène", "En ajoutant du mercure liquide pour former des amalgames insolubles avec les métaux du groupe II", "En portant le mélange à ébullition dans l'acide sulfurique jusqu'à évaporation des cations", "En exposant la solution à des champs magnétiques intenses qui dévient sélectivement le groupe III"]],

  // --- Section 10: Redox reactions & basic electrochemistry (91-100) ---
  ["What does the formal oxidation number of an atom within a covalent molecule represent?",
    ["The hypothetical charge the atom would hold if all shared electrons were assigned to the more electronegative partner", "The actual number of valence electrons permanently transferred across a covalent bond", "The total count of neutrons present inside the atomic nucleus minus its atomic number", "The principal quantum number of the outermost occupied electronic orbital shell"],
    "Que représente le nombre d'oxydation formel d'un atome au sein d'une molécule covalente ?",
    ["La charge fictive qu'aurait l'atome si tous les électrons de liaison étaient attribués au plus électronégatif", "Le nombre effectif d'électrons de valence définitivement transférés au sein de la liaison", "Le total de neutrons présents dans le noyau atomique diminué de son numéro atomique", "Le nombre quantique principal de la couche orbitale électronique occupée la plus externe"]],

  ["In modern electronic chemistry, what fundamental process defines the chemical reduction of a species?",
    ["The gain of electrons, corresponding to an algebraic decrease in oxidation state", "The loss of electrons, corresponding to an algebraic increase in oxidation state", "The loss of protons resulting in the formation of a conjugate base species", "The spontaneous emission of alpha particles from an unstable radioactive nucleus"],
    "En chimie électronique moderne, quel processus fondamental définit la réduction chimique d'une espèce ?",
    ["Le gain d'électrons, correspondant à une diminution algébrique du degré d'oxydation", "La perte d'électrons, correspondant à une augmentation algébrique du degré d'oxydation", "La perte de protons conduisant à la formation d'une base conjuguée en solution", "L'émission spontanée de particules alpha par un noyau radioactif instable"]],

  ["What happens to an oxidizing agent during the course of a balanced oxidation-reduction reaction?",
    ["It accepts electrons from the reducing agent and undergoes chemical reduction", "It donates electrons to the reducing agent and becomes oxidized to a higher state", "It acts as a physical catalyst, accelerating reaction rate without changing oxidation state", "It donates protons to solvent molecules without participating in electron transfer"],
    "Qu'advient-il d'un agent oxydant au cours d'une réaction d'oxydoréduction équilibrée ?",
    ["Il capte des électrons cédés par le réducteur et subit une réduction chimique", "Il donne des électrons au réducteur et se trouve oxydé vers un degré supérieur", "Il agit comme catalyseur physique, accélérant la vitesse sans changer d'état", "Il donne des protons aux molécules de solvant sans prendre part au transfert électronique"]],

  ["When balancing an oxidation-reduction half-reaction in acidic aqueous solution, what chemical species are added to balance oxygen and hydrogen?",
    ["Water molecules to balance oxygen and hydrogen ions to balance hydrogen", "Molecular oxygen gas to balance oxygen and hydroxide ions to balance hydrogen", "Hydrogen peroxide molecules to balance both oxygen and hydrogen simultaneously", "Hydride anions to balance hydrogen and ozone molecules to balance oxygen"],
    "Lors de l'équilibrage d'une demi-réaction redox en solution aqueuse acide, quelles espèces ajoute-t-on pour équilibrer l'oxygène et l'hydrogène ?",
    ["Des molécules d'eau pour l'oxygène et des ions hydrogène pour l'hydrogène", "Du dioxygène gazeux pour l'oxygène et des ions hydroxyde pour l'hydrogène", "Du peroxyde d'hydrogène pour équilibrer simultanément l'oxygène et l'hydrogène", "Des anions hydrure pour l'hydrogène et des molécules d'ozone pour l'oxygène"]],

  ["What is the fundamental functional difference between a galvanic cell and an electrolytic cell?",
    ["A galvanic cell harnesses a spontaneous redox reaction to generate electricity, whereas an electrolytic cell uses electricity to drive a non-spontaneous reaction", "A galvanic cell requires an external power supply, whereas an electrolytic cell produces alternating current spontaneously", "A galvanic cell functions only with molten salts, whereas an electrolytic cell functions exclusively in dilute aqueous acids", "A galvanic cell has its cathode located in the gas phase, whereas an electrolytic cell has both electrodes submerged in oil"],
    "Quelle est la différence fonctionnelle fondamentale entre une pile galvanique et une cellule d'électrolyse ?",
    ["La pile tire de l'électricité d'une réaction spontanée, tandis que l'électrolyse utilise un courant pour forcer une réaction non spontanée", "La pile nécessite une alimentation électrique externe, tandis que l'électrolyse produit spontanément du courant alternatif", "La pile fonctionne uniquement avec des sels fondus, tandis que l'électrolyse exige des acides aqueux très dilués", "La pile possède sa cathode en phase gazeuse, alors que l'électrolyse immerge ses deux électrodes dans de l'huile"]],

  ["In all electrochemical cells, whether galvanic or electrolytic, what specific chemical process takes place at the anode?",
    ["Oxidation", "Reduction", "Protonation", "Precipitation"],
    "Dans toute cellule électrochimique, qu'elle soit galvanique ou d'électrolyse, quel processus chimique précis se déroule toujours à l'anode ?",
    ["L'oxydation", "La réduction", "La protonation", "La précipitation"]],

  ["What standard reduction potential is assigned by international convention to the standard hydrogen electrode at all temperatures?",
    ["Zero point zero zero volts exactly", "One point zero zero volts exactly", "Minus zero point seven six three volts", "Plus zero point three four volts"],
    "Quel potentiel standard de réduction est attribué par convention internationale à l'électrode standard à hydrogène à toute température ?",
    ["Zéro point zéro zéro volt exactement", "Un point zéro zéro volt exactement", "Moins zéro virgule soixante-seize volt", "Plus zéro virgule trente-quatre volt"]],

  ["How is the standard electromotive force of a galvanic cell calculated from the standard reduction potentials of its electrodes?",
    ["The standard reduction potential of the cathode minus that of the anode", "The standard reduction potential of the anode minus that of the cathode", "The product of the standard reduction potentials of cathode and anode", "The sum of the standard potentials divided by Faraday's constant"],
    "Comment calcule-t-on la force électromotrice standard d'une pile galvanique à partir des potentiels standards de réduction de ses électrodes ?",
    ["Le potentiel standard de la cathode moins celui de l'anode", "Le potentiel standard de l'anode moins celui de la cathode", "Le produit des potentiels standards de la cathode et de l'anode", "La somme des potentiels standards divisée par la constante de Faraday"]],

  ["What does the Nernst equation calculate for an electrochemical half-cell or full cell under non-standard operating conditions?",
    ["The actual electrode or cell potential as a function of temperature and reaction quotient", "The standard enthalpy change of the cell reaction at absolute zero temperature", "The total mechanical work required to assemble the crystalline salt bridge", "The electrical resistance of the wire connecting the two metallic half-cells"],
    "Que calcule l'équation de Nernst pour une demi-pile ou une cellule électrochimique complète hors conditions standards ?",
    ["Le potentiel effectif d'électrode ou de pile en fonction de la température et du quotient de réaction", "La variation d'enthalpie standard de la réaction de pile calculée au zéro absolu", "Le travail mécanique total nécessaire pour assembler le pont salin cristallin", "La résistance électrique du fil métallique reliant les deux demi-piles"]],

  ["What fundamental physical quantity is represented by Faraday's constant, approximately ninety-six thousand four hundred and eighty-five coulombs per mole?",
    ["The total electric charge carried by one mole of electrons", "The standard potential of the hydrogen electrode at room temperature", "The work required to separate one mole of ions from a crystal lattice", "The number of electrons consumed per second by one ampere of current"],
    "Quelle grandeur physique fondamentale est représentée par la constante de Faraday, valant environ quatre-vingt-seize mille quatre cent quatre-vingt-cinq coulombs par mole ?",
    ["La charge électrique totale portée par une mole d'électrons", "Le potentiel standard de l'électrode à hydrogène à température ambiante", "Le travail requis pour extraire une mole d'ions d'un réseau cristallin", "Le nombre d'électrons consommés par seconde par un courant d'un ampère"]]
];

// Validation checks
const seenEn = new Set();
const seenFr = new Set();

for (let i = 0; i < Q.length; i++) {
  const [en, eo, fr, fo] = Q[i];
  if (!en || !fr) throw new Error(`Q${i + 1}: missing inquiry`);
  if (!Array.isArray(eo) || eo.length !== 4) throw new Error(`Q${i + 1}: EN options not 4`);
  if (!Array.isArray(fo) || fo.length !== 4) throw new Error(`Q${i + 1}: FR options not 4`);
  for (const opt of [...eo, ...fo]) {
    if (typeof opt !== 'string' || !opt.trim()) throw new Error(`Q${i + 1}: blank option`);
    if (/^\d/.test(opt)) throw new Error(`Q${i + 1}: option starts with digit: "${opt}"`);
    if (!/^\p{Lu}/u.test(opt)) throw new Error(`Q${i + 1}: option does not start uppercase: "${opt}"`);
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
  name: 'Chemical Reactions & Equilibrium',
  nameFr: 'Réactions Chimiques et Équilibre',
  slug: SLUG,
  category: 'science',
  tags: ['chemistry', 'chemical-reactions', 'equilibrium'],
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

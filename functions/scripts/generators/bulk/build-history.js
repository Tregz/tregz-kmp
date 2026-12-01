const fs = require('fs');
const path = require('path');
const { GEOGRAPHY_TOPICS, slugify } = require('./topics.js');

// 2. Science
const { SCIENCE_TOPICS } = (() => {
    // Read from build-science.js
    const content = fs.readFileSync(path.join(__dirname, 'build-science.js'), 'utf8');
    const match = content.match(/const SCIENCE_TOPICS = (\[[\s\S]*?\]);/);
    return { SCIENCE_TOPICS: eval(match[1]) };
})();

// 3. History (100 topics)
const HISTORY_TOPICS = [
    ["Ancient Egypt", "Égypte Antique", "ancient-egypt", ["egypt", "pharaohs"]],
    ["Roman Republic & Rise of Rome", "République Romaine et Essor de Rome", "roman-republic-and-rise-of-rome", ["rome", "antiquity"]],
    ["Roman Empire & Emperors", "Empire Romain et Empereurs", "roman-empire-and-emperors", ["rome", "emperors"]],
    ["Ancient Greece: Classical Golden Age", "Grèce Antique : Âge d'Or Classique", "ancient-greece-classical-golden-age", ["greece", "athens"]],
    ["World War I: Trench Warfare & Peace", "Première Guerre Mondiale : Tranchées et Paix", "world-war-i-trench-warfare-and-peace", ["ww1", "20th-century"]],
    ["World War II: Global Conflict", "Seconde Guerre Mondiale : Conflit Mondial", "world-war-ii-global-conflict", ["ww2", "battles"]],
    ["French Revolution: Liberty & Terror", "Révolution Française : Liberté et Terreur", "french-revolution-liberty-and-terror", ["france", "revolution"]],
    ["Napoleonic Era & Continental Wars", "Épopée Napoléonienne et Guerres Continentales", "napoleonic-era-and-continental-wars", ["napoleon", "europe"]],
    ["Renaissance: Humanism & Art Patronage", "Renaissance : Humanisme et Mécénat", "renaissance-humanism-and-art-patronage", ["renaissance", "florence"]],
    ["Ottoman Empire: Sultans & Expansion", "Empire Ottoman : Sultans et Expansion", "ottoman-empire-sultans-and-expansion", ["ottoman", "istanbul"]],
    ["Cold War: Geopolitics & Nuclear Arms", "Guerre Froide : Géopolitique et Armes Nucléaires", "cold-war-geopolitics-and-nuclear-arms", ["cold-war", "superpowers"]],
    ["Industrial Revolution & Steam Power", "Révolution Industrielle et Vapeur", "industrial-revolution-and-steam-power", ["industry", "inventions"]],
    ["American Revolution & Founding Fathers", "Révolution Américaine et Pères Fondateurs", "american-revolution-and-founding-fathers", ["usa", "independence"]],
    ["Feudal Japan & Samurai Bushido", "Japon Féodal et Bushido des Samouraïs", "feudal-japan-and-samurai-bushido", ["japan", "samurai"]],
    ["Silk Road & Ancient Caravan Trade", "Route de la Soie et Caravanes Antiques", "silk-road-and-ancient-caravan-trade", ["trade", "silk-road"]],
    ["Byzantine Empire: Constantinople Splendor", "Empire Byzantin : Splendeurs de Constantinople", "byzantine-empire-constantinople-splendor", ["byzantium", "middle-ages"]],
    ["Age of Discovery & Global Maritime Routes", "Âge des Découvertes et Routes Maritimes", "age-of-discovery-and-global-maritime-routes", ["exploration", "navigators"]],
    ["Medieval Crusades & Outremer", "Croisades Médiévales et États Latins", "medieval-crusades-and-outremer", ["crusades", "middle-ages"]],
    ["Viking Age: Longships & Norse Raids", "Âge des Vikings : Drakkares et Raids Nordiques", "viking-age-longships-and-norse-raids", ["vikings", "scandinavia"]],
    ["Mesopotamia: Sumer, Babylon & Assyria", "Mésopotamie : Sumer, Babylone et Assyrie", "mesopotamia-sumer-babylon-and-assyria", ["mesopotamia", "cuneiform"]],
    ["Ming & Qing Dynasties of Imperial China", "Dynasties Ming et Qing de Chine Impériale", "ming-and-qing-dynasties-of-imperial-china", ["china", "dynasties"]],
    ["Maya, Aztec & Inca Empires", "Civilisations Maya, Aztèque et Inca", "maya-aztec-and-inca-empires", ["pre-columbian", "americas"]],
    ["American Civil War: Union & Confederacy", "Guerre de Sécession : Union et Confédération", "american-civil-war-union-and-confederacy", ["civil-war", "lincoln"]],
    ["Victorian Era: British Empire Dominance", "Ère Victorienne : Apogée de l'Empire Britannique", "victorian-era-british-empire-dominance", ["britain", "empire"]],
    ["Imperial Russia & Romanov Tsars", "Russie Impériale et Tsars Romanov", "imperial-russia-and-romanov-tsars", ["russia", "tsars"]],
    ["Soviet Union: 1917 to Dissolution", "Union Soviétique : De 1917 à la Dissolution", "soviet-union-1917-to-dissolution", ["ussr", "bolsheviks"]],
    ["Achaemenid Persian Empire & Cyrus", "Empire Perse Achéménide et Cyrus", "achaemenid-persian-empire-and-cyrus", ["persia", "antiquity"]],
    ["Islamic Golden Age: Science & Scholars", "Âge d'Or Islamique : Sciences et Savoirs", "islamic-golden-age-science-and-scholars", ["islamic-golden-age", "caliphates"]],
    ["Protestant Reformation & Religious Wars", "Réforme Protestante et Guerres de Religion", "protestant-reformation-and-religious-wars", ["reformation", "luther"]],
    ["Age of Enlightenment & Philosophes", "Siècle des Lumières et Philosophes", "age-of-enlightenment-and-philosophes", ["enlightenment", "philosophy"]],
    ["Black Death: 14th Century Pandemic", "Peste Noire : Pandémie du XIVe Siècle", "black-death-14th-century-pandemic", ["plague", "epidemics"]],
    ["Hundred Years War: France & England", "Guerre de Cent Ans : France et Angleterre", "hundred-years-war-france-and-england", ["medieval", "france"]],
    ["Spanish Empire & Golden Age Siglo de Oro", "Empire Espagnol et Siècle d'Or", "spanish-empire-and-golden-age-siglo-de-oro", ["spain", "empire"]],
    ["Holy Roman Empire & Imperial Diets", "Saint-Empire Romain Germanique et Diètes", "holy-roman-empire-and-imperial-diets", ["germany", "empire"]],
    ["Mongol Empire: Genghis Khan Steppe Hordes", "Empire Mongol : Gengis Khan et Hordes des Steppes", "mongol-empire-genghis-khan-steppe-hordes", ["mongols", "conquests"]],
    ["Maurya & Gupta Dynasties of Ancient India", "Dynasties Maurya et Gupta de l'Inde Antique", "maurya-and-gupta-dynasties-of-ancient-india", ["india", "ashoka"]],
    ["Han Dynasty: Great Wall & Silk Road", "Dynastie Han : Grande Muraille et Soie", "han-dynasty-great-wall-and-silk-road", ["china", "han"]],
    ["French Absolutism: Louis XIV & Versailles", "Monarchie Absolue : Louis XIV et Versailles", "french-absolutism-louis-xiv-and-versailles", ["france", "versailles"]],
    ["Weimar Republic & Rise of Totalitarianism", "République de Weimar et Montée des Régimes Autoritaires", "weimar-republic-and-rise-of-totalitarianism", ["interwar", "europe"]],
    ["Space Race: Apollo & Sputnik Milestones", "Course à l'Espace : Jalons Apollo et Spoutnik", "space-race-apollo-and-sputnik-milestones", ["space-race", "cold-war"]],
    ["Decolonization & Post-Colonial Independence", "Décolonisation et Indépendances Postcoloniales", "decolonization-and-post-colonial-independence", ["decolonization", "africa"]],
    ["Boer Wars & Southern African History", "Guerres des Boers et Histoire Sud-Africaine", "boer-wars-and-southern-african-history", ["south-africa", "wars"]],
    ["Korean War: 38th Parallel Conflict", "Guerre de Corée : Conflit du 38e Parallèle", "korean-war-38th-parallel-conflict", ["korea", "cold-war"]],
    ["Vietnam War: Timeline & Impact", "Guerre du Viêt Nam : Chronologie et Impact", "vietnam-war-timeline-and-impact", ["vietnam", "history"]],
    ["Magna Carta & Roots of Rule of Law", "Magna Carta et Fondements de l'État de Droit", "magna-carta-and-roots-of-rule-of-law", ["england", "constitution"]],
    ["Meiji Restoration & Modernization of Japan", "Restauration Meiji et Modernisation du Japon", "meiji-restoration-and-modernization-of-japan", ["japan", "meiji"]],
    ["Fall of Constantinople (1453)", "Chute de Constantinople (1453)", "fall-of-constantinople-1453", ["1453", "byzantium"]],
    ["Wars of the Roses: Lancaster & York", "Guerres des Deux-Roses : Lancastre et York", "wars-of-the-roses-lancaster-and-york", ["england", "tudors"]],
    ["Seven Years War: Global Pre-Modern War", "Guerre de Sept Ans : Premier Conflit Mondial", "seven-years-war-global-pre-modern-war", ["18th-century", "wars"]],
    ["French Resistance & Free France (1940-1944)", "Résistance Française et France Libre (1940-1944)", "french-resistance-and-free-france-1940-1944", ["france", "ww2"]],
    ["Hellenistic Kingdoms: Alexander Successors", "Royaumes Hellénistiques : Héritiers d'Alexandre", "hellenistic-kingdoms-alexander-successors", ["alexander", "greece"]],
    ["Punic Wars: Rome vs Carthage", "Guerres Puniques : Rome contre Carthage", "punic-wars-rome-vs-carthage", ["carthage", "hannibal"]],
    ["Thirty Years War & Peace of Westphalia", "Guerre de Trente Ans et Paix de Westphalie", "thirty-years-war-and-peace-of-westphalia", ["westphalia", "17th-century"]],
    ["Spanish Civil War (1936-1939)", "Guerre Civile Espagnole (1936-1939)", "spanish-civil-war-1936-1939", ["spain", "republic"]],
    ["Irish Struggle: 1916 Rising to Independence", "Histoire Irlandaise : De 1916 à l'Indépendance", "irish-struggle-1916-rising-to-independence", ["ireland", "easter-rising"]],
    ["History of Medical Breakthroughs", "Histoire des Grandes Découvertes Médicales", "history-of-medical-breakthroughs", ["medicine", "discoveries"]],
    ["Fall of the Western Roman Empire (476 AD)", "Chute de l'Empire Romain d'Occident (476)", "fall-of-the-western-roman-empire-476-ad", ["rome", "barbarians"]],
    ["Celtic Tribes & Druidic Culture", "Tribus Celtes et Culture Druidique", "celtic-tribes-and-druidic-culture", ["celts", "europe"]],
    ["Mughal Empire: Akbar, Taj Mahal & Splendor", "Empire Moghol : Akbar, le Taj Mahal et les Arts", "mughal-empire-akbar-taj-mahal-and-splendor", ["india", "mughals"]],
    ["Habsburg Empire: Dynasty of Dynasties", "Empire des Habsbourg : La Dynastie Impériale", "habsburg-empire-dynasty-of-dynasties", ["austria", "habsburg"]],
    ["French Belle Époque & World Fairs", "Belle Époque Française et Expositions Universelles", "french-belle-epoque-and-world-fairs", ["paris", "belle-epoque"]],
    ["Roaring Twenties & Wall Street Crash (1929)", "Années Folles et Krach Boursier de 1929", "roaring-twenties-and-wall-street-crash-1929", ["1920s", "depression"]],
    ["Ancient Olympic Games & Truces", "Jeux Olympiques Antiques et Trêves Sacrées", "ancient-olympic-games-and-truces", ["olympics", "greece"]],
    ["Sumerian City-States & Ur", "Cités-États Sumériennes et Ville d'Ur", "sumerian-city-states-and-ur", ["sumer", "cuneiform"]],
    ["Babylonian Law: Code of Hammurabi", "Droit Babylonien et Code d'Hammourabi", "babylonian-law-code-of-hammurabi", ["babylon", "law"]],
    ["Trojan War & Mycenaean Bronze Age", "Guerre de Troie et Âge du Bronze Mycénien", "trojan-war-and-mycenaean-bronze-age", ["troy", "bronze-age"]],
    ["Peloponnesian War: Athens vs Sparta", "Guerre du Péloponnèse : Athènes contre Sparte", "peloponnesian-war-athens-vs-sparta", ["sparta", "athens"]],
    ["Julius Caesar & Gallic Campaigns", "Jules César et la Conquête des Gaules", "julius-caesar-and-gallic-campaigns", ["caesar", "gaul"]],
    ["Pax Romana & Antonine Dynasty", "Pax Romana et Siècle des Antonins", "pax-romana-and-antonine-dynasty", ["rome", "marcus-aurelius"]],
    ["Roman Colosseum & Gladiator Culture", "Colisée et Combats de Gladiateurs", "roman-colosseum-and-gladiator-culture", ["gladiators", "colosseum"]],
    ["Roman Britain: Hadrian's Wall & Londinium", "Bretagne Romaine : Mur d'Hadrien et Londinium", "roman-britain-hadrians-wall-and-londinium", ["britain", "hadrian"]],
    ["Destruction of Pompeii & Herculaneum (79 AD)", "Destruction de Pompéi et Herculanum (79)", "destruction-of-pompeii-and-herculaneum-79-ad", ["pompeii", "vesuvius"]],
    ["Joan of Arc & Siege of Orleans", "Jeanne d'Arc et le Siège d'Orléans", "joan-of-arc-and-siege-of-orleans", ["joan-of-arc", "france"]],
    ["Norman Conquest: 1066 & Hastings", "Conquête Normande : 1066 et Hastings", "norman-conquest-1066-and-hastings", ["1066", "william"]],
    ["Knights Templar: Rise & Fall", "Ordre des Templiers : Grandeur et Chute", "knights-templar-rise-and-fall", ["templars", "crusades"]],
    ["Medici Dynasty & Florentine Hegemony", "Dynastie Médicis et Hégémonie Florentine", "medici-dynasty-and-florentine-hegemony", ["florence", "medici"]],
    ["Leonardo da Vinci & High Renaissance Minds", "Léonard de Vinci et les Génies de la Renaissance", "leonardo-da-vinci-and-high-renaissance-minds", ["da-vinci", "renaissance"]],
    ["Scientific Revolution: Galileo, Kepler, Newton", "Révolution Scientifique : Galilée, Kepler, Newton", "scientific-revolution-galileo-kepler-newton", ["science", "galileo"]],
    ["Sun King's Wars & Foreign Policy", "Guerres et Diplomatie du Roi-Soleil", "sun-kings-wars-and-foreign-policy", ["louis-xiv", "wars"]],
    ["Storming of Bastille & French Constitution", "Prise de la Bastille et Première Constitution", "storming-of-bastille-and-french-constitution", ["1789", "bastille"]],
    ["Battle of Waterloo & Hundred Days (1815)", "Bataille de Waterloo et les Cent-Jours (1815)", "battle-of-waterloo-and-hundred-days-1815", ["waterloo", "napoleon"]],
    ["American Frontier & Wild West Era", "Frontière Américaine et Conquête de l'Ouest", "american-frontier-and-wild-west-era", ["wild-west", "usa"]],
    ["Suffragette Movement & Equal Voting Rights", "Mouvement des Suffragettes et Droit de Vote", "suffragette-movement-and-equal-voting-rights", ["suffrage", "rights"]],
    ["Titanic Sinking & Edwardian Maritime Disasters", "Naufrage du Titanic et Drames Maritimes", "titanic-sinking-and-edwardian-maritime-disasters", ["titanic", "disaster"]],
    ["Russian Revolution (1917): Red & White Factions", "Révolution Russe (1917) : Rouges et Blancs", "russian-revolution-1917-red-and-white-factions", ["lenin", "1917"]],
    ["League of Nations & Interwar Treaties", "Société des Nations et Traités d'Entre-Deux-Guerres", "league-of-nations-and-interwar-treaties", ["diplomacy", "treaties"]],
    ["D-Day & Battle of Normandy (1944)", "Jour J et Débarquement de Normandie (1944)", "d-day-and-battle-of-normandy-1944", ["d-day", "ww2"]],
    ["Nuremberg Trials & Post-War International Law", "Procès de Nuremberg et Justice Internationale", "nuremberg-trials-and-post-war-international-law", ["nuremberg", "justice"]],
    ["Marshall Plan & Reconstruction of Europe", "Plan Marshall et Reconstruction de l'Europe", "marshall-plan-and-reconstruction-of-europe", ["marshall-plan", "post-war"]],
    ["Berlin Wall: Construction to Fall (1961-1989)", "Mur de Berlin : De la Construction à la Chute", "berlin-wall-construction-to-fall-1961-1989", ["berlin-wall", "cold-war"]],
    ["Cuban Missile Crisis: Thirteen Days (1962)", "Crise des Missiles de Cuba (1962)", "cuban-missile-crisis-thirteen-days-1962", ["cuba", "kennedy"]],
    ["Civil Rights Movement: MLK & Selma", "Mouvement des Droits Civiques : MLK et Selma", "civil-rights-movement-mlk-and-selma", ["civil-rights", "usa"]],
    ["Nelson Mandela & South African Democracy", "Nelson Mandela et Démocratie Sud-Africaine", "nelson-mandela-and-south-african-democracy", ["mandela", "apartheid"]],
    ["European Union Treaties: Rome to Maastricht", "Traités Européens : De Rome à Maastricht", "european-union-treaties-rome-to-maastricht", ["eu", "treaties"]],
    ["Fall of the Berlin Wall & Soviet Collapse", "Chute du Rideau de Fer et Effondrement Soviétique", "fall-of-the-berlin-wall-and-soviet-collapse", ["1989", "ussr"]],
    ["Gutenberg Press & Spread of Print", "Imprimerie de Gutenberg et Diffusion des Écrits", "gutenberg-press-and-spread-of-print", ["gutenberg", "print"]],
    ["Archaeological Discoveries of the 20th Century", "Grandes Découvertes Archéologiques du XXe Siècle", "archaeological-discoveries-of-the-20th-century", ["archaeology", "discoveries"]],
    ["Early Aviation Pioneers: Wrights to Lindbergh", "Pionniers de l'Aviation : Des Frères Wright à Lindbergh", "early-aviation-pioneers-wrights-to-lindbergh", ["aviation", "pioneers"]],
    ["Peace Treaties that Reshaped World Borders", "Grands Traités de Paix et Redécoupage Mondial", "peace-treaties-that-reshaped-world-borders", ["peace", "treaties"]],
    ["History of Banking, Currency & Gold Standards", "Histoire de la Banque, des Devises et de l'Étalon-Or", "history-of-banking-currency-and-gold-standards", ["banking", "money"]]
];

// Helper to convert array of tuples to objects
function mapTuples(tuples, cat) {
    return tuples.map(t => ({
        name: t[0],
        nameFr: t[1],
        slug: t[2] || slugify(t[0]),
        category: cat,
        tags: t[3] || [cat]
    }));
}

console.log('History count:', HISTORY_TOPICS.length);

module.exports = {
    HISTORY_TOPICS: mapTuples(HISTORY_TOPICS, 'history'),
    SCIENCE_TOPICS: mapTuples(SCIENCE_TOPICS, 'science')
};

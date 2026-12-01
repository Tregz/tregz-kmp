const fs = require('fs');
const path = require('path');

const CATEGORIES = {
    GEOGRAPHY: 'geography',
    SCIENCE: 'science',
    HISTORY: 'history',
    MUSIC: 'music',
    CINEMA: 'cinema',
    LITERATURE: 'literature',
    POP_CULTURE: 'pop-culture'
};

function slugify(text) {
    return String(text || '').toLowerCase().trim()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

// 1. Geography (100 topics)
const { GEOGRAPHY_TOPICS } = require('./topics.js');

// 2. Science (100 topics)
const SCIENCE_TOPICS = [
    ["Solar System", "Système Solaire", "solar-system", ["astronomy", "space"]],
    ["Human Anatomy & Systems", "Anatomie et Systèmes Humains", "human-anatomy-and-systems", ["biology", "anatomy"]],
    ["Particle Physics & Standard Model", "Physique des Particules et Modèle Standard", "particle-physics-and-standard-model", ["physics", "quantum"]],
    ["Genetics & DNA Code", "Génétique et Code ADN", "genetics-and-dna-code", ["genetics", "dna"]],
    ["Periodic Table & Chemical Elements", "Tableau Périodique et Éléments Chimiques", "periodic-table-and-chemical-elements", ["chemistry", "elements"]],
    ["Astrophysics & Black Holes", "Astrophysique et Trous Noirs", "astrophysics-and-black-holes", ["astronomy", "astrophysics"]],
    ["Organic Chemistry Principles", "Principes de Chimie Organique", "organic-chemistry-principles", ["chemistry", "organic"]],
    ["Cell Biology & Organelles", "Biologie Cellulaire et Organites", "cell-biology-and-organelles", ["biology", "cells"]],
    ["Neuroscience & Brain Function", "Neurosciences et Cerveau", "neuroscience-and-brain-function", ["neuroscience", "brain"]],
    ["Quantum Mechanics & Paradoxes", "Mécanique Quantique et Paradoxes", "quantum-mechanics-and-paradoxes", ["physics", "quantum"]],
    ["Geology & Earth Dynamics", "Géologie et Dynamique Terrestre", "geology-and-earth-dynamics", ["geology", "earth"]],
    ["Thermodynamics & Heat Transfer", "Thermodynamique et Transfert Thermique", "thermodynamics-and-heat-transfer", ["physics", "thermodynamics"]],
    ["Evolutionary Biology & Natural Selection", "Biologie Évolutive et Sélection Naturelle", "evolutionary-biology-and-natural-selection", ["evolution", "biology"]],
    ["Immunology & White Blood Cells", "Immunologie et Globules Blancs", "immunology-and-white-blood-cells", ["medicine", "immunology"]],
    ["Botany & Plant Kingdoms", "Botanique et Règne Végétal", "botany-and-plant-kingdoms", ["botany", "plants"]],
    ["Optics & Wave Properties of Light", "Optique et Propriétés Ondulatoires de la Lumière", "optics-and-wave-properties-of-light", ["physics", "optics"]],
    ["Zoology & Animal Classification", "Zoologie et Classification Animale", "zoology-and-animal-classification", ["zoology", "animals"]],
    ["Virology & Viral Mechanisms", "Virologie et Mécanismes Viraux", "virology-and-viral-mechanisms", ["biology", "virology"]],
    ["Oceanography & Marine Ecosystems", "Océanographie et Écosystèmes Marins", "oceanography-and-marine-ecosystems", ["oceanography", "marine"]],
    ["Paleontology & Fossil Records", "Paléontologie et Registres Fossiles", "paleontology-and-fossil-records", ["paleontology", "fossils"]],
    ["Chemical Reactions & Equilibrium", "Réactions Chimiques et Équilibre", "chemical-reactions-and-equilibrium", ["chemistry", "reactions"]],
    ["Ecology & Biome Conservation", "Écologie et Préservation des Biomes", "ecology-and-biome-conservation", ["ecology", "nature"]],
    ["Electromagnetism & Maxwell Equations", "Électromagnétisme et Équations de Maxwell", "electromagnetism-and-maxwell-equations", ["physics", "electromagnetism"]],
    ["Meteorology & Severe Weather", "Météorologie et Phénomènes Extrêmes", "meteorology-and-severe-weather", ["meteorology", "weather"]],
    ["Space Exploration Missions & Probes", "Missions Spatiales et Sondes", "space-exploration-missions-and-probes", ["space", "nasa"]],
    ["Human Physiology & Metabolism", "Physiologie Humaine et Métabolisme", "human-physiology-and-metabolism", ["physiology", "metabolism"]],
    ["Biochemistry & Enzymatic Catalysis", "Biochimie et Catalyse Enzymatique", "biochemistry-and-enzymatic-catalysis", ["biochemistry", "enzymes"]],
    ["General & Special Relativity", "Relativité Générale et Restreinte", "general-and-special-relativity", ["physics", "relativity"]],
    ["Plate Tectonics & Seismic Activity", "Tectonique des Plaques et Séismes", "plate-tectonics-and-seismic-activity", ["geology", "earthquakes"]],
    ["Mineralogy & Gemstone Formations", "Minéralogie et Formation des Gemmes", "mineralogy-and-gemstone-formations", ["minerals", "geology"]],
    ["Renewable Energy & Photovoltaics", "Énergies Renouvelables et Photovoltaïque", "renewable-energy-and-photovoltaics", ["energy", "physics"]],
    ["Fluid Dynamics & Bernoulli Principle", "Mécanique des Fluides et Théorème de Bernoulli", "fluid-dynamics-and-bernoulli-principle", ["physics", "fluids"]],
    ["Microbiology & Bacterial Strains", "Microbiologie et Souches Bactériennes", "microbiology-and-bacterial-strains", ["microbiology", "bacteria"]],
    ["Nuclear Physics & Atomic Fission", "Physique Nucléaire et Fission Atomique", "nuclear-physics-and-atomic-fission", ["physics", "nuclear"]],
    ["Entomology & Insect Diversity", "Entomologie et Diversité des Insectes", "entomology-and-insect-diversity", ["entomology", "insects"]],
    ["Exoplanets & Habitable Zones", "Exoplanètes et Zones Habitables", "exoplanets-and-habitable-zones", ["astronomy", "exoplanets"]],
    ["Mendelian Genetics & Inheritance", "Génétique Mendélienne et Hérédité", "mendelian-genetics-and-inheritance", ["genetics", "heredity"]],
    ["Climatology & Paleoclimate Science", "Climatologie et Paléoclimats", "climatology-and-paleoclimate-science", ["climate", "earth"]],
    ["Molecular Biology & RNA Translation", "Biologie Moléculaire et Traduction de l'ARN", "molecular-biology-and-rna-translation", ["molecular", "biology"]],
    ["Pharmacology & Drug Mechanisms", "Pharmacologie et Mécanismes Thérapeutiques", "pharmacology-and-drug-mechanisms", ["pharmacology", "medicine"]],
    ["Fungi & Mycology Networks", "Champignons et Réseaux Mycologiques", "fungi-and-mycology-networks", ["mycology", "fungi"]],
    ["Acoustics & Sound Wave Mechanics", "Acoustique et Ondes Sonores", "acoustics-and-sound-wave-mechanics", ["physics", "acoustics"]],
    ["Gravitational Waves & Interferometry", "Ondes Gravitationnelles et Interférométrie", "gravitational-waves-and-interferometry", ["astrophysics", "relativity"]],
    ["Superconductivity & Low-Temperature Physics", "Supraconductivité et Physique des Basses Températures", "superconductivity-and-low-temperature-physics", ["physics", "materials"]],
    ["Cellular Respiration & Krebs Cycle", "Respiration Cellulaire et Cycle de Krebs", "cellular-respiration-and-krebs-cycle", ["biology", "metabolism"]],
    ["Skeletal & Muscular Biomechanics", "Biomécanique Squelettique et Musculaire", "skeletal-and-muscular-biomechanics", ["anatomy", "biomechanics"]],
    ["Cardiovascular & Heart Dynamics", "Système Cardiovasculaire et Dynamique Cardiaque", "cardiovascular-and-heart-dynamics", ["medicine", "cardiology"]],
    ["Endocrine System & Hormonal Balance", "Système Endocrinien et Équilibre Hormonal", "endocrine-system-and-hormonal-balance", ["medicine", "endocrinology"]],
    ["Digestive Tract & Nutrient Absorption", "Système Digestif et Absorption des Nutriments", "digestive-tract-and-nutrient-absorption", ["biology", "nutrition"]],
    ["Pulmonary Function & Respiration", "Fonction Pulmonaire et Échanges Gazeux", "pulmonary-function-and-respiration", ["medicine", "respiration"]],
    ["Central Nervous System & Synapses", "Système Nerveux Central et Synapses", "central-nervous-system-and-synapses", ["neuroscience", "biology"]],
    ["Renal Filtration & Electrolyte Balance", "Filtration Rénale et Équilibre Électrolytique", "renal-filtration-and-electrolyte-balance", ["medicine", "physiology"]],
    ["Cosmology & Cosmic Microwave Background", "Cosmologie et Fond Diffus Cosmologique", "cosmology-and-cosmic-microwave-background", ["cosmology", "astrophysics"]],
    ["Comets, Asteroids & Kuiper Belt", "Comètes, Astéroïdes et Ceinture de Kuiper", "comets-asteroids-and-kuiper-belt", ["astronomy", "space"]],
    ["Stellar Evolution & Supernovae Stages", "Évolution Stellaire et Supernovas", "stellar-evolution-and-supernovae-stages", ["astronomy", "stars"]],
    ["Dark Matter & Dark Energy Hypotheses", "Matière Noire et Énergie Sombre", "dark-matter-and-dark-energy-hypotheses", ["physics", "cosmology"]],
    ["Radioactive Decay & Half-Life Science", "Désintégration Radioactive et Période Radioactive", "radioactive-decay-and-half-life-science", ["physics", "nuclear"]],
    ["States of Matter & Phase Transitions", "États de la Matière et Transitions de Phase", "states-of-matter-and-phase-transitions", ["physics", "chemistry"]],
    ["Acids, Bases & Buffer Chemistry", "Acides, Bases et Solutions Tampons", "acids-bases-and-buffer-chemistry", ["chemistry", "ph"]],
    ["Nanotechnology & Carbon Allotropes", "Nanotechnologies et Allotropes du Carbone", "nanotechnology-and-carbon-allotropes", ["materials", "nano"]],
    ["Inorganic Coordination Complexes", "Complexes de Coordination Inorganiques", "inorganic-coordination-complexes", ["chemistry", "inorganic"]],
    ["Fossil Transitions & Homologous Structures", "Transitions Fossiles et Structures Homologues", "fossil-transitions-and-homologous-structures", ["evolution", "paleontology"]],
    ["Deep Coral Reefs & Marine Symbiosis", "Récifs Coralliens Profonds et Symbiose Marine", "deep-coral-reefs-and-marine-symbiosis", ["marine", "ecology"]],
    ["Ornithology & Avian Aerodynamics", "Ornithologie et Aérodynamique Aviaire", "ornithology-and-avian-aerodynamics", ["zoology", "birds"]],
    ["Herpetology: Reptiles & Amphibians", "Herpétologie : Reptiles et Amphibiens", "herpetology-reptiles-and-amphibians", ["zoology", "reptiles"]],
    ["Ichthyology: Freshwater & Pelagic Fish", "Ichtyologie : Poissons Doux et Pélagiques", "ichthyology-freshwater-and-pelagic-fish", ["zoology", "fish"]],
    ["Mammalian Biology & Lactation", "Biologie des Mammifères et Lactation", "mammalian-biology-and-lactation", ["zoology", "mammals"]],
    ["Scientific Methodology & Controlled Experiments", "Méthode Scientifique et Expérimentation Contrôlée", "scientific-methodology-and-controlled-experiments", ["science", "epistemology"]],
    ["Pioneering Scientific Telescopes & Instruments", "Télescopes et Instruments Scientifiques Pionniers", "pioneering-scientific-telescopes-and-instruments", ["instruments", "history-of-science"]],
    ["Nobel Laureates in Physics History", "Prix Nobel de Physique Historiques", "nobel-laureates-in-physics-history", ["nobel", "physics"]],
    ["Nobel Laureates in Chemistry Discoveries", "Découvertes des Prix Nobel de Chimie", "nobel-laureates-in-chemistry-discoveries", ["nobel", "chemistry"]],
    ["Nobel Laureates in Physiology & Medicine", "Prix Nobel de Physiologie et Médecine", "nobel-laureates-in-physiology-and-medicine", ["nobel", "medicine"]],
    ["Quantum Electrodynamics & Feynman Diagrams", "Électrodynamique Quantique et Diagrammes de Feynman", "quantum-electrodynamics-and-feynman-diagrams", ["physics", "quantum"]],
    ["Spectroscopy & Atomic Emission Spectra", "Spectroscopie et Spectres d'Émission Atomique", "spectroscopy-and-atomic-emission-spectra", ["chemistry", "spectroscopy"]],
    ["CRISPR Cas9 & Genome Editing", "CRISPR Cas9 et Édition Génomique", "crispr-cas9-and-genome-editing", ["biotechnology", "genetics"]],
    ["Recombinant DNA & Gene Cloning", "ADN Recombinant et Clonage Génique", "recombinant-dna-and-gene-cloning", ["biotechnology", "dna"]],
    ["Epidemiology & Pandemic Models", "Épidémiologie et Modèles Pandémiques", "epidemiology-and-pandemic-models", ["medicine", "epidemiology"]],
    ["Infectious Pathology & Vaccine Design", "Pathologies Infectieuses et Conception de Vaccins", "infectious-pathology-and-vaccine-design", ["medicine", "vaccines"]],
    ["Forensic Chemistry & Crime Scene Science", "Chimie Médico-Légale et Sciences Criminelles", "forensic-chemistry-and-crime-scene-science", ["forensics", "chemistry"]],
    ["Polymer Chemistry & Synthetic Materials", "Chimie des Polymères et Matériaux Synthétiques", "polymer-chemistry-and-synthetic-materials", ["chemistry", "polymers"]],
    ["Electrochemistry & Battery Storage", "Électrochimie et Stockage par Batteries", "electrochemistry-and-battery-storage", ["chemistry", "energy"]],
    ["Kinetic Gas Theory & Ideal Gas Laws", "Théorie Cinétique et Lois des Gaz Parfaits", "kinetic-gas-theory-and-ideal-gas-laws", ["physics", "gases"]],
    ["Modern Astronomical Observatories", "Grands Observatoires Astronomiques Modernes", "modern-astronomical-observatories", ["astronomy", "telescopes"]],
    ["Radio Astronomy & Pulsar Detection", "Radioastronomie et Détection de Pulsars", "radio-astronomy-and-pulsar-detection", ["astronomy", "radio"]],
    ["Deep Hydrothermal Vents & Chemosynthesis", "Sources Hydrothermales et Chimiosynthèse", "deep-hydrothermal-vents-and-chemosynthesis", ["oceanography", "biology"]],
    ["Glaciology & Ice Core Paleorecords", "Glaciologie et Archives des Carottes de Glace", "glaciology-and-ice-core-paleorecords", ["glaciology", "climate"]],
    ["Soil Science & Nutrient Cycles", "Science des Sols et Cycles Biogéochimiques", "soil-science-and-nutrient-cycles", ["soil", "agriculture"]],
    ["Symbiotic Mutualism & Commensalism", "Mutualisme Symbiotique et Commensalisme", "symbiotic-mutualism-and-commensalism", ["biology", "ecology"]],
    ["Evolutionary Mimicry & Crypsis", "Mimétisme Évolutif et Camouflage", "evolutionary-mimicry-and-crypsis", ["evolution", "animals"]],
    ["Circadian Clock & Biological Rhythms", "Horloge Circadienne et Rythmes Biologiques", "circadian-clock-and-biological-rhythms", ["chronobiology", "physiology"]],
    ["Sensory Physiology: Photoreception & Cochlea", "Physiologie Sensorielle : Vision et Audition", "sensory-physiology-photoreception-and-cochlea", ["sensory", "neuroscience"]],
    ["Epigenetic Methylation & Histones", "Méthylation Épigénétique et Histones", "epigenetic-methylation-and-histones", ["genetics", "epigenetics"]],
    ["Particle Accelerators & Synchrotrons", "Accélérateurs de Particules et Synchrotrons", "particle-accelerators-and-synchrotrons", ["physics", "cern"]],
    ["Nonlinear Dynamics & Chaos Theory", "Dynamique Non Linéaire et Théorie du Chaos", "nonlinear-dynamics-and-chaos-theory", ["mathematics", "physics"]],
    ["Quantum Computing Qubits & Superposition", "Informatique Quantique, Qubits et Superposition", "quantum-computing-qubits-and-superposition", ["quantum", "computing"]],
    ["Semiconductor Physics & P-N Junctions", "Physique des Semi-Conducteurs et Jonctions P-N", "semiconductor-physics-and-p-n-junctions", ["electronics", "materials"]],
    ["Astrobiology & Extremophile Life", "Astrobiologie et Organismes Extrémophiles", "astrobiology-and-extremophile-life", ["astrobiology", "life"]],
    ["Plasma Physics & Magnetic Confinement", "Physique des Plasmas et Confinement Magnétique", "plasma-physics-and-magnetic-confinement", ["plasma", "fusion"]],
    ["Conservation Biology & Endangered Species", "Biologie de la Conservation et Espèces Menacées", "conservation-biology-and-endangered-species", ["conservation", "ecology"]],
    ["History of Scientific Revolutions", "Histoire des Révolutions Scientifiques", "history-of-scientific-revolutions", ["history-of-science", "epistemology"]]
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

console.log('Science count:', SCIENCE_TOPICS.length);

# Authentic Quiz Pipeline Checkpoint (316 / 1,607)

## Date & Session
- **Date**: 2026-11-20 (previous updates 2026-11-19, 2026-11-18, 2026-11-05, 2026-11-04, 2026-11-03, 2026-11-02, 2026-11-01, 2026-10-29)
- **Prior Conversation**: `9764b8a2-7f42-4278-8737-94a74edbddd7` ([conversation link](conversation://9764b8a2-7f42-4278-8737-94a74edbddd7))
- **Current Conversation**: `9764b8a2-7f42-4278-8737-94a74edbddd7` ([conversation link](conversation://9764b8a2-7f42-4278-8737-94a74edbddd7))
- **Artifact**: `authentic-quiz-pipeline.md`

## 1. Checkpoint Status
- **Total Authentic Quizzes Checkpointed**: **316 / 1,607** (3 science topics dropped from the target)
- **Geography Checkpoint**: **230 / 230** (geography complete).
- **Science Checkpoint**: **83 / 227** (topics 1–74, 77 and 79–86 complete; 75, 76, 78 dropped).
- **History**: 1 / 230, **Cinema**: 2 / 230, **Music**: 0 / 230, **Literature**: 0 / 230, **Pop-Culture**: 0 / 230.
- **Manifest Location**: `functions/scripts/seeds/.authentic-manifest.json`
- **Catalog Source**: `functions/scripts/catalog-detailed.json`

## 2. Invariants Required
1. Exactly 100 questions per quiz in EN (`questions`) and 100 in FR (`strings.fr`).
2. Exactly 4 distinct options per inquiry in both languages.
3. Option index 0 strictly pinned as the correct answer.
4. Capitalized options in both EN and FR (handling French articles `Le`, `La`, `L'`, `Les`, `Un`, `Une`).
5. Zero duplicate inquiries, zero bracket prefixes (`[...]`) in inquiries.
6. Execution Mode: Option A (in-session agent tokens, no external API calls to avoid 429 quota exhaustion).

## 3. Progress & Immediate Next Topics in Science
- **Science #1–10**: solar-system, human-anatomy, particle-physics, genetics-dna, periodic-table, astrophysics-black-holes, organic-chemistry, cell-biology, neuroscience-brain, quantum-mechanics.
- **Science #11–18 (Completed 2026-11-03)**:
  - #11 `geology-and-earth-dynamics`: distractors rebalanced to fix length bias (EN 25%, FR 20%), validated, seed generated and manifest checkpointed.
  - #12 `thermodynamics-and-heat-transfer`
  - #13 `evolutionary-biology-and-natural-selection`
  - #14 `immunology-and-white-blood-cells`
  - #15 `botany-and-plant-kingdoms`
  - #16 `optics-and-wave-properties-of-light`
  - #17 `zoology-and-animal-classification`
  - #18 `virology-and-viral-mechanisms`

- **Science #19–26 (Completed 2026-11-03 via parallel subagents)**:
  - #19 `oceanography-and-marine-ecosystems` (EN 28%, FR 31%)
  - #20 `paleontology-and-fossil-records` (EN 22%, FR 20%)
  - #21 `chemical-reactions-and-equilibrium` (EN 24%, FR 21%)
  - #22 `ecology-and-biome-conservation` (EN 24%, FR 31%)
  - #23 `electromagnetism-and-maxwell-equations` (EN 23%, FR 26%)
  - #24 `meteorology-and-severe-weather` (EN 18%, FR 23%)
  - #25 `space-exploration-missions-and-probes` (EN 21%, FR 31%)
  - #26 `human-physiology-and-metabolism` (EN 23%, FR 24%)

- **Science #27–30 (Completed 2026-11-03)**:
  - #27 `biochemistry-and-enzymatic-catalysis` (EN 23%, FR 22%)
  - #28 `general-and-special-relativity` (EN 27%, FR 29%)
  - #29 `plate-tectonics-and-seismic-activity` (EN 27%, FR 29%)
  - #30 `mineralogy-and-gemstone-formations` (EN 29%, FR 25%)

- **Science #31–34 (Completed 2026-11-03)**:
  - #31 `renewable-energy-and-photovoltaics` (EN 26%, FR 24%)
  - #32 `fluid-dynamics-and-bernoulli-principle` (EN 31%, FR 30%)
  - #33 `microbiology-and-bacterial-strains` (EN 29%, FR 26%)
  - #34 `nuclear-physics-and-atomic-fission` (EN 32%, FR 30%)

- **Science #35–38 (Completed 2026-11-04)**:
  - #35 `entomology-and-insect-diversity` (EN 25%, FR 25%)
  - #36 `exoplanets-and-habitable-zones` (EN 29%, FR 26%)
  - #37 `mendelian-genetics-and-inheritance` (EN 25%, FR 29%)
  - #38 `climatology-and-paleoclimate-science` (EN 24%, FR 32%)

- **Science #39–42 (Completed 2026-11-05 via parallel subagents)**:
  - #39 `molecular-biology-and-rna-translation` (EN 28%, FR 27%)
  - #40 `pharmacology-and-drug-mechanisms` (EN 27%, FR 26%)
  - #41 `fungi-and-mycology-networks` (EN 23%, FR 23%)
  - #42 `acoustics-and-sound-wave-mechanics` (EN 22%, FR 29%)

- **Science #43–46 (Completed 2026-11-05 via parallel subagents)**:
  - #43 `gravitational-waves-and-interferometry` (EN 23%, FR 19%)
  - #44 `superconductivity-and-low-temperature-physics` (EN 21%, FR 21%)
  - #45 `cellular-respiration-and-krebs-cycle` (EN 21%, FR 20%)
  - #46 `skeletal-and-muscular-biomechanics` (EN 20%, FR 20%)

- **Science #47–54 (Completed 2026-11-18 via 8 parallel subagents, uncommitted)**:
  - #47 `cardiovascular-and-heart-dynamics` (EN 16%, FR 17%)
  - #48 `endocrine-system-and-hormonal-balance` (EN 33%, FR 33%)
  - #49 `digestive-tract-and-nutrient-absorption` (EN 27%, FR 31%)
  - #50 `pulmonary-function-and-respiration` (EN 30%, FR 22%)
  - #51 `central-nervous-system-and-synapses` (EN 23%, FR 19%; scoped to spinal cord, reflexes, cranial nerves, synapse structure to avoid neuroscience-and-brain-function)
  - #52 `renal-filtration-and-electrolyte-balance` (EN 29%, FR 28%)
  - #53 `cosmology-and-cosmic-microwave-background` (EN 27%, FR 25%; scoped to CMB physics and early universe to avoid astrophysics-and-black-holes)
  - #54 `comets-asteroids-and-kuiper-belt` (EN 24%, FR 20%)
  - Sibling physiology quizzes written concurrently swapped out each other's EPO, ADH, diabetes insipidus and acetazolamide questions; check those topics are still asked once if coverage matters.

- **Science #55–62 (Completed 2026-11-19, uncommitted)**: stellar-evolution (EN 20%, FR 23%), dark-matter-energy (24/29), radioactive-decay (19/26), states-of-matter (15/18), acids-bases (27/25), nanotech-carbon (25/25), coordination-complexes (24/21; written as the comprehensive coordination quiz, so the later coordination-chemistry catalog entry is a duplicate), fossil-transitions (26/25). Review fix: Roman telescope question no longer lists SNAP/JDEM-Omega (WFIRST precursor concepts) as wrong answers. Two agents hit the 5-hour usage limit and were resumed with SendMessage.

- **Science #63–70 (Completed 2026-11-20, uncommitted)**: coral-reefs (EN 22%, FR 23%), ornithology (16/18), herpetology (23/18), ichthyology (20/24), mammalian-biology (23/24), scientific-method (19/18), scientific-instruments (22/27), nobel-physics (28/25). Review fixes: polywater FR « L'eau polymérique (polywater) », cyclotron FR « Les « dees » », and a Nobel question that gave away another (first prize "what for" vs "who") replaced with the Oslo Peace Prize. Coral reefs and ichthyology both dropped clownfish sex change, cleaner-wrasse mirror test and remora disc, so none of the three is asked now.
- **Exporter fix (2026-11-20, deployed)**: French pages use `nameFr` (seed, then catalog). Template-copy risk: `inorganic-coordination-complexes` shipped with the Periodic Table names; the brief now requires setting `name`/`nameFr` before the first run. Check `dup names` across seeds after each batch.

- **Science #71–78 (2026-11-20, uncommitted)**: nobel-chemistry (EN 25%, FR 23%), nobel-medicine (18/18), qed-feynman (21/24), spectroscopy (24/22), epidemiology (24/26) are authentic.
- **Dropped topics (decided 2026-11-21)**: #75 `crispr-cas9-and-genome-editing`, #76 `recombinant-dna-and-gene-cloning` and #78 `infectious-pathology-and-vaccine-design` are removed from the authentic target after a safety classifier halted authoring. Their placeholder seeds stay in the catalog and on the site (not in the authentic manifest); removing them from the catalog, static pages, sitemap and Firestore would be a separate change. Target is now 1,607 overall, 227 in science.
- **Watch list (likely to hit the same block; ask the user before authoring)**: #118 `crispr-gene-editing-technologies-cas9-guide-rnas-genomic-engineering`, #119 `synthetic-biology-bioengineering-engineered-plasmids-bio-bricks-gene-drives`. Lower risk but adjacent: #121 protein folding & prions, #122 microbial genomics, #193 history of vaccination, #211 virology, #226 prion diseases. Never reword a halted topic to get past the classifier.

- **Science #79–86 (2026-11-20, uncommitted)**: forensic-chemistry (EN 21%, FR 20%), polymer-chemistry (19/19), electrochemistry-batteries (22/20), kinetic-gas-theory (28/30), astronomical-observatories (26/28), radio-astronomy-pulsars (25/25), hydrothermal-vents (16/16), glaciology-ice-cores (22/22). A cross-seed scan (word Jaccard ≥0.3 with the same answer, or ≥0.6) found ~27 repeats of facts in other authentic seeds (spectroscopy, astrophysics, nobel-chemistry/physics, gravitational-waves, dark-matter, atacama, canary, puerto-rico); agents replaced them plus ~30 more they found themselves (observatories 21, radio 26 questions changed). Lesson: give each agent the overlap seeds found by grepping key terms across ALL authentic seeds, not just same-topic slugs.

- **Immediate Next Batch in Science (#87–94)**: soil-science-and-nutrient-cycles, symbiotic-mutualism-and-commensalism, evolutionary-mimicry-and-crypsis, circadian-clock-and-biological-rhythms, sensory-physiology-photoreception-and-cochlea, epigenetic-methylation-and-histones, particle-accelerators-and-synchrotrons, nonlinear-dynamics-and-chaos-theory.

- **Brief**: the per-topic authoring brief lives in the session scratchpad (`brief.md`); template script for science is `authoring/periodic-table.js`.

Authoring rule: the correct option (index 0) must be strictly the longest in roughly 15–30% of questions (near 0% is the reverse giveaway); scripts print this ratio and fail above 35%.

Independent validator used for this batch: checks invariants plus cross-seed inquiry similarity (word Jaccard >= 0.5, or >= 0.3 with the same correct answer) against related authentic seeds; it caught 4 Tsingy questions repeating the Madagascar seed (Avenue of the Baobabs species, endemic baobab count, fosa family, giant jumping rat); a manual pass found 7 more (Mozambique Channel, Ambohimanga, Tsiribihina ferry, fosa at Kirindy, sifaka hopping, mouse lemurs, fady). All 11 were replaced, so similarity scores alone miss reworded repeats.

Legacy backlog: 58 authentic quizzes written before the length rule have the correct option strictly longest in >35% of questions (worst: Pantanal 82%, Galapagos 80%, Sichuan 79%); rebalance distractors in a dedicated pass.

Authoring tip: parallel authoring agents must use per-topic scratch subfolders (shared scratch filenames clashed once), and must change SLUG before the first run: a copied template SLUG once overwrote the Roraima seed.

Overlap watch (subject exclusivity): Milford Sound (#215) vs Southern Alps & Fiordland (#190); Tsingy de Bemaraha (#207) vs Madagascar bioregions (#183); Dallol (#211) vs Danakil (#205); Patagonia (#202) vs Torres del Paine (#230).

## 4. Verification Workflow After Each Batch
```bash
# 1. Pre-render static HTML and sitemap
cd /Users/Jerome/Code/Kotlin/Tregz && node functions/scripts/export-static-html.js

# 2. Sync JS development bundle
cd /Users/Jerome/Code/Kotlin/Tregz && rtk ./gradlew :quiz:shared:jsDevelopmentExecutableCompileSync

# 3. Verify all unit tests
cd /Users/Jerome/Code/Kotlin/Tregz && rtk ./gradlew :quiz:compose:allTests
```

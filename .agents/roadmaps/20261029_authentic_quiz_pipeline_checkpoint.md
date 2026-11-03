# Authentic Quiz Pipeline Checkpoint (219 / 1,610)

## Date & Session
- **Date**: 2026-11-02 (previous updates 2026-11-01, 2026-10-29)
- **Prior Conversation**: `d48613d0-c179-40ae-bea7-15d387d287e8` ([conversation link](conversation://d48613d0-c179-40ae-bea7-15d387d287e8))
- **Artifact**: `authentic-quiz-pipeline.md`

## 1. Checkpoint Status
- **Total Authentic Quizzes Checkpointed**: **219 / 1,610**
- **Geography Checkpoint**: **214 / 230** (16 remaining in geography)
- **Manifest Location**: `functions/scripts/seeds/.authentic-manifest.json`
- **Catalog Source**: `functions/scripts/catalog-detailed.json`

## 2. Invariants Required
1. Exactly 100 questions per quiz in EN (`questions`) and 100 in FR (`strings.fr`).
2. Exactly 4 distinct options per inquiry in both languages.
3. Option index 0 strictly pinned as the correct answer.
4. Capitalized options in both EN and FR (handling French articles `Le`, `La`, `L'`, `Les`, `Un`, `Une`).
5. Zero duplicate inquiries, zero bracket prefixes (`[...]`) in inquiries.
6. Execution Mode: Option A (in-session agent tokens, no external API calls to avoid 429 quota exhaustion).

## 3. Immediate Next Topics in Geography
Completed in the latest batches (authoring scripts in `functions/scripts/authoring/`): Amazon basin, Pampas, Korean peninsula, Pennines & Yorkshire Dales, Black Forest & Upper Rhine Graben, Ardennes & Meuse, Hawaiian volcanic chain, Lesser Sunda Islands, Madagascar bioregions (Tsingy capped at 5 questions to leave #207 room), Icelandic plateau, Cyclades, Sicily & Etna, Balearic Islands, Fiji, Society & Tuamotu, Southern Alps & Fiordland (Milford Sound capped at 6 questions to leave #215 room), Cretan highlands, Bahamas carbonate platform, Jamaica Blue Mountains, Puerto Rico Cordillera, Vancouver Island, Canary Islands, Faroe Islands, Appalachians, Scandinavian Caledonides, Atlas Maghreb, Socotra, Patagonia (Torres del Paine capped at 2), Okavango, Kamchatka, Danakil (Dallol capped at 6), Gal Oya, Tsingy de Bemaraha, Skeleton Coast, Altiplano Plateau (Titicaca kept to 2 questions: paleolake Ballivián and Puno's Candelaria; Atacama kept to 1: El Tatio), Roraima Tepui (Angel Falls kept to 5).

Authoring rule added: the correct option (index 0) must be strictly the longest in roughly 15–30% of questions (near 0% is the reverse giveaway); scripts print this ratio and fail above 35%.

Batch #211–214 completed 2026-11-02: Dallol (`dallol-hydrothermal.js`; Danakil's Dallol facts avoided, Erta Ale limited to 3 new angles), Lençóis Maranhenses (`lencois-maranhenses.js`), Lake Titicaca (`lake-titicaca.js`; Ballivián, Candelaria, Sillustani, Waru Waru, 3,810 m, Desaguadero→Poopó avoided), Wadi Rum (`wadi-rum.js`; the Shara/Petra seed already uses most headline Wadi Rum facts, so this quiz goes to stratigraphy, films, Bedu heritage, wildlife). Each replaced a junk placeholder seed. A cross-batch similarity check found no repeats.

Next batch (catalog-detailed.json geography order):
1. `milford-sound-fiordland-waterfalls-mitre-peak-and-glacial-valleys` — #215 (vs Southern Alps & Fiordland, which has 6 Milford questions)
2. `pamir-mountains-roof-of-the-world-high-passes-and-glacial-valleys` — #216
3. `bungle-bungles-purnululu-beehive-sandstone-domes-and-gorges` — #217
4. `apostle-islands-lake-superior-sea-caves-lighthouses-and-sandspits` — #218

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

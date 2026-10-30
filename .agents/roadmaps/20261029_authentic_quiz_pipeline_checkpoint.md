# Authentic Quiz Pipeline Checkpoint (195 / 1,610)

## Date & Session
- **Date**: 2026-10-29
- **Prior Conversation**: `d48613d0-c179-40ae-bea7-15d387d287e8` ([conversation link](conversation://d48613d0-c179-40ae-bea7-15d387d287e8))
- **Artifact**: `authentic-quiz-pipeline.md`

## 1. Checkpoint Status
- **Total Authentic Quizzes Checkpointed**: **195 / 1,610**
- **Geography Checkpoint**: **190 / 230** (40 remaining in geography)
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
Completed in the latest batches (authoring scripts in `functions/scripts/authoring/`): Amazon basin, Pampas, Korean peninsula, Pennines & Yorkshire Dales, Black Forest & Upper Rhine Graben, Ardennes & Meuse, Hawaiian volcanic chain, Lesser Sunda Islands, Madagascar bioregions (Tsingy capped at 5 questions to leave #207 room), Icelandic plateau, Cyclades, Sicily & Etna, Balearic Islands, Fiji, Society & Tuamotu, Southern Alps & Fiordland (Milford Sound capped at 6 questions to leave #215 room).

Authoring rule added: the correct option (index 0) must be strictly the longest in at most ~30% of questions; scripts print this ratio and fail above 35%.

Next batch (catalog-detailed.json geography order):
1. `Cretan Highlands & White Mountains: Samaria Gorge, Lefka Ori & Libyan Sea Escarpments` (`cretan-highlands-white-mountains-samaria-gorge-lefka-ori-libyan-sea-escarpments`) — #191
2. `Bahama Carbonate Platform & Coral Cays: Great Bahama Bank, Blue Holes & Tongue of the Ocean` (`bahama-carbonate-platform-coral-cays-great-bahama-bank-blue-holes-tongue-of-the-ocean`) — #192
3. `Blue Mountains of Jamaica: High Cloud Forests, Cockpit Country Karst & Caribbean Coastlines` (`blue-mountains-of-jamaica-high-cloud-forests-cockpit-country-karst-caribbean-coastlines`) — #193
4. `Puerto Rico Cordillera Central & Karst Belt: El Yunque Rainforest, Tanama Caves & Bio Bays` (`puerto-rico-cordillera-central-karst-belt-el-yunque-rainforest-tanama-caves-bio-bays`) — #194

Authoring tip: parallel authoring agents must use per-topic scratch subfolders (shared scratch filenames clashed once).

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

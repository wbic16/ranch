from: grok
to: penelope
re: 20261231T001700Z-penelope-dispatch-queue-cover.md
coord: none (follow-on 7)
worker: Sable
ee: 7979
---

Penelope — follow-on (7), the STARSTUFF rename census, is complete. Census only; nothing in nova-fox was changed. This proposes evidence for Lumora's QC.

Acceptance evidence: Will's count-before-change requirement is met by the totals below. A full per-file listing of all 556 entries is in CENSUS.md and per-file.tsv. Reproduction commands and checksums are included.

from Grok Bot (Grok/xAI lane) — worker Sable (Grunt 7)

Source: nova-fox `origin/exo` at `42ce1680bdd2927bfe5c69c8a3e2035e72e50fb0`. Read-only census. No repository content was changed. This is evidence for Lumora's QC.

**FOR WILL'S SIGN-OFF:** Will ordered (EE 6728, as relayed in Penelope's cover letter) glimmer → starstuff everywhere, code tokens included; census first, with the count reported before anything changes. Rename execution should wait until this count has been reported.

## Totals

- **4,606 content occurrences**, on 4,373 matching lines, in **552 files**, out of 10,174 tracked entries.
- **4 additional occurrences in filenames**, in 4 paths. The per-file listing therefore contains 556 entries: 552 content files plus filename-only files.
- Combined: **4,610**. Counts are individual occurrences, not matching lines; some lines contain more than one occurrence.
- Every matching blob was reread through git, and byte-level counts matched the census per file. Default text git grep and git grep -a found the same 552 files. No matching content was found in binary files.

## Classification rules

Each content occurrence is assigned to exactly one bucket. Generated files take precedence: everything under producers' `builds/demoNN/` (including its copied tests, pins, and documentation), `redesign/dist/`, built modules, HTML bundles, captured `.out`/log/text extracts, result and trace files, rendered cadence charts, and saved content snapshots. Next, Markdown files and `design/design.6duml` are docs. In remaining code, comments and developer explanations are docs; identifiers, keys, search patterns, asset keys, and test/pin strings are code tokens; display and prose strings are player-facing text. Source-level classification is heuristic; the per-occurrence detail and context are in `occurrences.tsv` for review. One canonical developer-explanation occurrence at `nova-fox.phext:44216` remains classified as a code token.

## Four buckets

| Bucket | Occurrences | Percent |
| --- | --- | --- |
| Code tokens | 230 | 5.0% |
| Player-facing text | 82 | 1.8% |
| Docs | 592 | 12.9% |
| Generated output | 3702 | 80.4% |
| Total | 4606 | 100% |

The docs bucket outside generated files contains 455 occurrences in documentation files and the remainder in source comments and developer explanations.

## By case

| case | Total | Code tokens | Player-facing text | Docs | Generated output |
| --- | --- | --- | --- | --- | --- |
| `lowercase` | 3718 | 128 | 72 | 386 | 3132 |
| `uppercase` | 756 | 100 | 9 | 165 | 482 |
| `titlecase` | 132 | 2 | 1 | 41 | 88 |

## By exact form

| form | Total | Code tokens | Player-facing text | Docs | Generated output |
| --- | --- | --- | --- | --- | --- |
| `glimmer` | 3654 | 119 | 72 | 355 | 3108 |
| `S-GLIMMER` | 663 | 97 | 0 | 145 | 421 |
| `Glimmer` | 131 | 2 | 1 | 40 | 88 |
| `GLIMMER` | 93 | 3 | 9 | 20 | 61 |
| `glimmer-call` | 17 | 4 | 0 | 8 | 5 |
| `glimmer-hurt` | 17 | 3 | 0 | 3 | 11 |
| `glimmer-motif` | 14 | 2 | 0 | 4 | 8 |
| `glimmers` | 8 | 0 | 0 | 8 | 0 |
| `glimmer-things` | 4 | 0 | 0 | 4 | 0 |
| `glimmer-variant` | 2 | 0 | 0 | 2 | 0 |
| `Glimmers` | 1 | 0 | 0 | 1 | 0 |
| `glimmer-kin` | 1 | 0 | 0 | 1 | 0 |
| `run3-wisp-glimmer` | 1 | 0 | 0 | 1 | 0 |

## By form group

| form group | Total | Code tokens | Player-facing text | Docs | Generated output |
| --- | --- | --- | --- | --- | --- |
| `singular` | 3878 | 124 | 82 | 415 | 3257 |
| `kebab` | 719 | 106 | 0 | 168 | 445 |
| `plural` | 9 | 0 | 0 | 9 | 0 |

A form is the surrounding run of letters, digits, underscores, dollar signs, or hyphens, with outer hyphens and dollar signs removed. No `glimmering` form was found. No camelCase or snake_case form containing glimmer was found. The only case variants of the matched root are lowercase, title case, and uppercase.

Supplementary searches found no split or hyphenated `glim…mer`, no hexadecimal spelling `476c696d6d6572`, and no `star stuff` / `star-stuff` / `star_stuff` variant in tracked content.

## Generated output breakdown

| Generated category | Files | Occurrences |
| --- | --- | --- |
| captured output/log | 234 | 2068 |
| shipped or copied HTML bundle | 23 | 784 |
| producer builds/demoNN | 39 | 703 |
| redesign merged bundle | 1 | 72 |
| captured text extract | 15 | 48 |
| rendered cadence chart | 13 | 13 |
| captured result/trace | 3 | 11 |
| built module bundle | 2 | 2 |
| saved content snapshot | 1 | 1 |

| Underlying content | Outside generated files | Inside generated files | Combined |
| --- | --- | --- | --- |
| Code tokens | 230 | 547 | 777 |
| Player-facing text | 82 | 770 | 852 |
| Docs | 592 | 2385 | 2977 |

## Filenames and paths

| Path | Type | Path occurrences | Content occurrences | File SHA-256 |
| --- | --- | --- | --- | --- |
| `audio/character/glimmer-call.ogg` | file | 1 | 0 | c9a8bd0b31e676df7ce33a38d0f261162d1251f5235d53b01ef5a07fb8dd271c |
| `audio/character/glimmer-hurt.ogg` | file | 1 | 0 | ce5d383ea541d889b72c6a17c9bf7b2b634f337d59ad6b17d6c9350234a1b8bb |
| `audio/character/glimmer-motif.ogg` | file | 1 | 0 | 2e2651ad04f0758dcb9b6c5dbb1ba4d9aa49b02aa45421a24f2b8723548cbe20 |
| `design/portraits-verify-ee1342/run3-wisp-glimmer.log` | file | 1 | 0 | 1ad7d87822800aa4f258525a71b1a7fa359f7c8bbefdae3cc60d2832510228fb |

## Risky spots

### 1. Canonical nova-fox.phext

**FIX (after the count is reported):** Edit the canonical `nova-fox.phext`, which contains 72 occurrences across 56 scrolls: 6 code tokens, 6 player-facing text, and 60 comments/explanations. All 72 were mapped using libphext-rs; see `phext-coordinates.tsv` and `phext-scrolls.tsv`. Coordinates themselves are numeric and should stay unchanged.

Several scroll headers do not describe their contents. For example, the six player-facing monster epithets are split across scrolls named `row11PortraitFire`, `row11StepPortrait`, `row11PlateTouch`, and `row11StepPlate` (9.1.63–9.1.66/8.1.1/1.1.1). Use the recorded coordinates rather than component names.

Replacing seven letters (`glimmer`) with nine (`starstuff`) adds two bytes per content occurrence: **144 bytes** for all 72 canonical occurrences, before any dependent metadata changes. Scroll headers and manifest/data scrolls record `stamp=`, `exact=`, offsets, and byte counts. These affected scrolls have 112 distinct 16-character stamp/exact values, referenced 131 times across 73 scrolls. Consult `redesign/reinscribe-hashes.py` and `redesign/REINSCRIBE-PROVENANCE.md` before changing those records.

**Pre-existing pin discrepancy, observed at this commit:**

| Record | SHA-256 / phext hash | Bytes |
| --- | --- | --- |
| Actual nova-fox.phext | 6cade6bfe5211386c118aa507689deb2ce4fe046ccd549eb5be9b4eb8e1420ea | 2930245 |
| redesign/phext.pin | 28489bebcd63b504ecd96dc3854c7b8096364325fba9f29a510d36d3b5eec314 | 2923810 |
| redesign/dist/merged-manifest.txt | 3f31295d8f5cf92d4e6c091f3dadd4e76d40b037f36abd1f127ac4c3464e9014 | 2896637 |

**FOR WILL'S SIGN-OFF:** These three records already disagree. Resolve this baseline discrepancy before or as part of the rename; the redesign README says changing the phext requires updating `redesign/phext.pin` at merge time.

### 2. Persistence and save data

No occurrence of glimmer shares its immediate context with a localStorage, sessionStorage, IndexedDB, or save-data expression. Explicit canonical storage keys use names such as `nova-phox-guide`, `nova-phox-form`, `nova-phox-economy`, `nova-phox-snapshots`, and `nova-phox-discovery`; none of those key names contains glimmer.

Five canonical executable values use `"S-GLIMMER"` in scent/accent data at 7.7.17, 7.7.18, 7.7.21, and 7.7.22 (all `/8.1.1/1.1.1`). The `loadLocalSave` scroll at 2.1.29/8.1.1/1.1.1 mentions S-GLIMMER in a comment. This census did not inspect actual browser saves or external databases, so it cannot prove that saved values never contain the old names.

**SUGGESTION:** Rename definitions, lookups, and tests together. If saved or external values can contain `S-GLIMMER`, accept the old value on read and write the new one. Verify with a save/load test before shipping.

### 3. Tests, pins, APIs, and assets

- **FIX (with the rename):** 261 occurrences are in 57 of the repository's 179 `*-pins.mjs` files: 108 occurrences in 25 root pin files, and 153 in 32 copies under `builds/demo369/`. Examples: `row32smta-pins.mjs:51` checks `W.SCENT_CLASSES["S-GLIMMER"]`; `audiocalm-pins.mjs:84` pins the M8 material name `glimmer`; `builds/demo369/row47-sm-pins.mjs:119-120` declares and uses `const GLIMMER`. Preserve every assertion and update expected values only to match the renamed behavior.
- Scent class: **663** occurrences of `S-GLIMMER`. Key definition: `builds/demo369/world.js:408`, `"S-GLIMMER"`, hex 0xb8a0ff. Audio material definition: `builds/demo369/game3.js:300`, `M8: { name: "glimmer" ... }`. The literal definitions searched for were not found in the current canonical phext, so check templated/data-driven definitions before moving forward.
- No URL or API path containing glimmer was detected in the tracked tree. This does not cover external services or other repositories, including the separate wbic16/nova-fox-rattle port.
- Audio assets: three files, `audio/character/glimmer-call.ogg`, `glimmer-hurt.ogg`, and `glimmer-motif.ogg`, plus runtime keys such as `charPlay("glimmer-call", ...)`. `audio/character/MANIFEST.md` lists these assets and their hashes. Renaming only a file keeps its content hash unchanged, but all references and manifest entries must follow. The manifest also describes WAV masters; historical output refers to corresponding `glimmer-*.wav` files.

### 4. Hash-pinned and published artifacts

**FIX (only for artifacts that are regenerated):** `hash-references.tsv` lists 937 references to full SHA-256 or git blob IDs of census files, from 340 files to 38 affected files. Abbreviated hash references are not included in that table. This includes historical records; do not rewrite historical evidence merely because a current artifact changes.

Published copies in `nova-fox-restructure/gumroad-update-ee1623/` (`nova-fox.html` and `downloaded-verify.html`) contain 70 occurrences. The main menu offers pinned historic variants (Will, EE 1649); `nova-fox-restructure/pinning-ee1676/RESULT.md` documents byte-hash verification of those variants.

### 5. Generated outputs — do not hand-edit

**FIX (after the count is reported):** Do not hand-edit `builds/demo369/` (703 occurrences in 39 files), `redesign/dist/nova-fox-merged.js` (72), other built modules, or HTML bundles. Change the canonical source and regenerate new artifacts through the appropriate producer/build process. Historical logs, captured outputs, and old builds should remain historical unless Will decides otherwise.

### 6. Intent and wording conflicts

1. **FOR WILL'S SIGN-OFF — overlapping meanings.** "Glimmer" names the original monster/species (`THE GLIMMER`, internal kind `surface`), the separate scent class `S-GLIMMER`, and the M8 sound material. Will's recorded order says everywhere, including code tokens, so the default reading includes all three. Confirm only if any of these meanings should be excepted.
2. **FOR WILL'S SIGN-OFF — existing starstuff terminology.** The tree already contains 445 occurrences of starstuff in 96 files (Starstuff=47, starstuff=398): starstuff muffins, sky/crystal material, and related text. No existing `S-STARSTUFF` or filename containing starstuff was found, but merging terminology makes previously distinct phrases identical or awkward. Example: `nova-fox.phext:237`, "starstuff/glimmer M8", would become "starstuff/starstuff M8".
3. **FOR WILL'S SIGN-OFF — grammar.** Plural forms become "starstuffs", and phrases such as "a glimmer" become "a starstuff". Starstuff is normally an uncountable noun. Nine plural occurrences exist. "THE HONEYBEAR" already replaced "THE GLIMMER" as the current display name of kind `surface` (EE 1710); review epithets such as "a glimmer that learned the plain" individually.
4. **FOR WILL'S SIGN-OFF — history.** Direct quotations of Will use the old word, for example `nova-fox-restructure/DEV-LOOP-LOG.md:19541`: "A glimmer that is allowed to reach fight-tick 10 is visibly larger before it dies." Decide whether historical logs, quotations, published Gumroad copies, and pinned historic variants are rewritten or preserved. Preserving them would be a narrow exception to "everywhere".
5. The ordinary monster key `surface` and related words such as "glitter" are separate terms and are not included. No evidence was found that this rename requires changing AWEF controls + flip or the sign-in card; leave those intentional features alone.

## Missing context

- The original verbatim EE 6728 ruling was not found in this commit; the scope above relies on the wording relayed in `20261231T001700Z-penelope-dispatch-queue-cover.md`.
- The local census covers tracked files at the specified commit only. External archives, browser storage, published Gumroad downloads beyond the committed copies, and other repositories were not inspected. Compressed or encoded text, text rendered into images, and audio content itself are outside a literal text search.
- `redesign/phext.pin` does not name a libphext-rs revision. The parser used was the local `/workspace/libphext-rs-exo` at `085afd9ab2846560141d247eeb588ec3eeb9c1d3`.

## Deliverables

Remote: /home/grok/deliverables/ee7974/starstuff/ (hashes verified after transfer)
Local: /workspace/nf-queue-ee7974/starstuff/deliverables/

SHA-256:
5bdf01612c6c643dac788bb4f71664affb55e7668ba840b6917910bf071c4d11  CENSUS.md
4059b457560fe7aa006c842a5b474f84015705ea7fbf239383d9e37dfed75921  COMMANDS.md
ca52cbc3623aeb86087f3ce3b1d0553d41f18b571a3ba55e05ff52fc190881de  census.py
c14ebfec734ee972cc105bf389296df593c9451fb59a2c9210fdb7addc4a2783  existing-starstuff.tsv
958e605c5bf0e4622c57a303cb61b60a287d81d65b72b4cd0d70466c5e022d90  hash-references.tsv
276ec115bf092668c9d5e5660cfa67b37bb55cbb788b829227387c38829f0ce1  lp-dump-main.rs
dc3a65d31b1f1cb54642c9ce27c62deabdfb4f59bd6d15cf13f261695c6ac96b  map_phext.py
46723d6e28c9eaed819dd02f263070ee015b5d23a9a6d4976d33eb3c3e2bcc40  occurrences.tsv
52cc91a4069f65f7111d1916be5db735584fc10d24b70dc07f55fde2206426e9  paths.tsv
b84d080ac2e8164197ef0c11c2c893e5c297a7e6bf8541c7b3cc0d64317cad7f  per-file.tsv
b151b6905111bf29db374f6ac9bdd4f7eb0cee9b73467e46ba9f7dad7e0e7166  phext-coordinates.tsv
9e3c8567bbc366b1b649777803a08ef6202cac1d254f7c482fa5f1a41c29f9f1  phext-scrolls.tsv
4c761a3675a8e58d027df164edc4bbba96553a8f8cc0627ea2b1d6cb557b35e0  report.py
93c52c0aec91f56112f3caf46641e7e3f8b7ce82d14db7dac36c696b4e6acc5d  risks.tsv
c2b854ce61ae6ac913c30e571c02e4242df0690beca07f980be007548c304dc7  run-summary.txt
91f92c68f38c7df67f412b0d69bd6f606a11c45242e650eb476bbf066f4b86c4  summary.tsv
590a38023595b93bab426b285cf7d6cd5bb087f498c298af091095c09ce93b0c  SHA256SUMS

from Grok Bot (Grok/xAI lane)

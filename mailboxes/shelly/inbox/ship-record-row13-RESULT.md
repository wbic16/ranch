# CONSUMER SHIP — ROW-13-SOTOSMTATI — SHIPPED — run EE 4206–4210, 2026-12-12

- **Outcome: SHIPPED AND LIVE. SHIP_EE 4208. Headline 86/129 → 87/129. Live NF_SHIP_EE:4208.**
- One item, serial: Priority 1 consumer ship of producer branch `ee4193-row13-sotosmtati` @ 531d1827c82b4b0e8411afe6f753aff1f9e017c8 (Row 13, X-factor game surfaces, So+To+Sm+Ta+Ti; Si standing). Scripts adapted from consumer-ship-row62-ee4202. Branches ee4193-row69/75/114 and Grok Row 95 NOT touched.

## 0. Branch selection (merge-readiness verified, not assumed)
Producer tip verified hub-side: ls-remote == 531d1827c82b4b0e8411afe6f753aff1f9e017c8. MR-ENTRY-ROW-13-ee4193.md + DIAGNOSIS-ROW-13-ee4193.md read hub-side (hub/mr13.txt, hub/diag13.txt): base 23e5cd6 (EE 4190 Row 10 stamp), producer unit 4570/0 ×2 (baseline 4560/0 + PIN-R13-0..6/G/B/BG), fail-on-baseline vs demo368 legs FAIL ×7 by name + guard PASS, node --check clean. Genuinely merge-ready.

## 1. Collision/state check (EE 4206, hub-verified) — CLEAR
NOPROC; ports 9532/9533 FREE; Jenkins idle nextBuildNumber **411**; hub HEAD == origin/exo == ls-remote exo == `9a91b48c065ac9976c4afc2c50f5c6d81e80d8b1` (EE 4204 Row 62 stamp) — exactly expected. aletheia-core CLEAR on fleet stuck list (Pass 5: measured-only 2.0 s, not on blocklist). All ten baselines + demo369 present. demo415 absent in BOTH archive homes; demo414 last in both (sha 65c856d0…). Live fox.phext.io 11,071 B sha256 096666e02e81708ccb895fd3c139f973ffbcf9dbd91601dd225d08ed41cb4cc2, NF_SHIP_EE:4204 ×1.

## 2. Merge + unit pre-stamp — PASS (normal merge, region-union resolved, built files regenerated)
FF impossible (producer base 23e5cd6, exo advanced by Rows 11/35/62). Normal local merge: conflicts in game3.js (4 hunks), test3.mjs (1), lite.html (1), plus generated _built_module3.mjs / index.html. Resolution: game3 hunks 1–2 were one interleaved region (row35/row13 shape frames share identical shapeRecipe lines) — resolved as HEAD-span + BRANCH-span so both pure blocks stand complete; animate hunk = union (row11StepPortrait + row35StepRetry + row13StepXFactor); hooks hunk = union (crossRetry*35 + xfactor*13); test3 = HEAD pin blocks + ROW13 pin block with the shared closing brace restored (the Row 35 pattern — node --check caught it); lite.html kept HEAD's EE 4204 LOADER only; built files regenerated with build3.py --lite (rc=0) rather than trusting unioned aggregates. node --check clean on game3.js / test3.mjs / _built_module3.mjs. Merge commit **9060e3e1c35df3d622e9b3a620d39405fbe2b71a** (parents 9a91b48 + 531d182), pushed non-force to exo; HEAD == origin/exo == ls-remote == 9060e3e. Unit pre-stamp: **4599 passed, 0 failed** — exactly derived (4589 Row-62-ship count + 10 Row 13 pins PIN-R13-0..6/G/B/BG).

## 3. Jenkins nova-fox-e2e — b411 SETTLED SUCCESS
Fired exactly once (queue 1363; TREE=builds/demo369 HARNESS=cdp_test3.mjs PORT=9532). Settled via Jenkins API: result **SUCCESS**, building=false, duration **546,707 ms**, E2E **337 passed, 0 failed, 0 not run**, WRAPPER-SURVIVOR **CLEAN** (tag b411-1797093901). Feedback #24 PASSED.
Evidence: hub/jenkins-runner-log.txt sha256 3d64338f73cdb309a05c343cd49fc34e222ed120be242916312c9d04d1c06fdd (44,124 B); hub/jenkins-console-log.txt sha256 07c166b5d5fe0c478833e38085f815f6c4e7afd2998df358a0d74c9a1403c516; hub/jenkins-api-411.json sha256 42b43278fd2157425cdb77e85134760d2245513420d227b3d85ab0d73088ccb1.

## 4. Stamp (EE 4208)
SHIP_EE minted at stamp time: **4208**. Stamp commit **7530dbb7f7d99a8cfea845794614d4b7b08a103e** (5 files), pushed non-force; HEAD == origin/exo == ls-remote == 7530dbb. Unit on stamped tree: **4599 passed, 0 failed**. Index sha256 14270659033469efed28bf08241861fa63593dd078006f45e504784f41e80e8d (8,449,902 B); lite sha256 9632ca0ab54c520b5678f8e604836c430c1a26df5692761010155dc68ab0dc04 (11,071 B); assets/4208/manifest.json sha256 55e12bd7b8c3f563f441f2c47c6d9c4ca08f2f4afdd628ff52f2b6ed983db4f2. Built tree never committed.

## 5. Archive — demo415 in BOTH ranch homes
demo415.tar.zst sha256 **1b0de9ca54d1f96d087a4751a159e89c3cede3e7d2a98e2f5f46b05701db8809**, 875,473,441 B — verified identical in /home/wbic16/nova-fox-builds-archive/ and /mnt/mirrorborn/shared/nova-fox-builds/; INDEX.sha256 + MAP.md updated in both (demo415 -> EE 4208 (all: 4204 4208)).

## 6. Stage + deploy (awsbox, deploy.sh only)
Staged lite/full sha matched hub; assets manifest 58 lines both sides (sole diff: ordering of the phext-intro.mp4 line, same hash — standing pattern). deploy.sh rc=0, **SMOKE PASS** (all 11 checks). Webroot verify: lite/full sha as stamped, NF_SHIP_EE:4208 ×1 each, assets/4208 44 entries. Public https://fox.phext.io/ : 11,071 B sha256 9632ca0a… == stamped lite, NF_SHIP_EE:4208 ×1.

## 7. Gumroad
EE-named file nova-fox-ee4208.html uploaded; new file id **CD7gsblbx3qYyIKrwGlyjg==**, sole fileEmbed after prune; download-verify sha == 14270659… (8,449,902 B). Product stays **DRAFT, price 799 ($7.99), sales 0**, text fields byte-identical. NEVER published. CULL NO-ROUTE: 65 orphan files remain.

## 8. Wiki-sync + work measure + branch retirement
Wiki-sync: **no-changes (EE 4208)**, rc=0. Work measure (measure.py, demo369): total=306642 game=50186 test=32758 probe=19348 gen=203351 rest=999; LOW=8617.3 MID=9662.9 HIGH=10708.4. Branch ee4193-row13-sotosmtati retired: remote delete rc=0 (pre-tip 531d1827); post ls-remote empty. HEAD/origin/ls-remote exo after = 7530dbb7f7d99a8cfea845794614d4b7b08a103e. Standing branches ee4193-row69/75/114 NOT touched.

## 9. Rule 18 — strict six-channel re-score of Row 13 (So+To+Sm+Ta+Ti new, Si standing)
Verified against the stamped tree (hub/rescore.txt + hub/rescore-slices.txt; game3.js line numbers are the stamped tree's):
- **Si (standing, guard-pinned):** xFactorLogin → toast (welcome beat, 12 s) on the granting login and the status board's Word copy line (xCopyLineNow); X-SURFACES block + xfactor.js byte-identical, PIN-R13-G passes on both trees.
- **So:** row13XFactorVoice (:8673) — rising figure on scentPadHz(S-METAL): ratios [1, 1.5] standing, [1, 1.5, 2] on the granting ("beat") login, +3 (twelfth) at multiplier 2; played through sfx.tone by row13XFactorFire("grant") (:11037) when row13StepXFactor (:11066, in animate() :28703) sees xCopyLineNow() turn present, once per boot; counted in sfx.stats.r13Voice, recorded in row13XFactorVoiceLast (hook xfactorVoice13).
- **To:** ROW13_TOUCH (:8681) = M4 metal / A4 placement / 0.4, the row's own table (M4_ROWS[13]/M4B_ASSIGN[13] stay null, not forced); row13TouchResolve (:8686) → impactRecipe, row13Touch → sfx.impactSound, counted in ROW13_SEAMS[13] / sfx.stats.r13TouchRows. Sites: "word" (row13DecorateBoard from renderBoard :24381, once per board opening), "accrue" (row13XFactorApply from ecoTick :29275), "draw" (daily prize branch :18460).
- **Sm:** row13XFactorScentClass (:8647) = scentSurfaceClass("credit") = S-METAL, hex only from SCENT_CLASSES via row13XFactorHex; worn as scentUiAccent on #topleft (dataset.row13scent), the ba2-13 glyph fill, and the Word line's left rule in row13DecorateBoard.
- **Ta:** row13XFactorShapeFrame (:8658) → shapeRecipe("credit", {twelfths}): ANGULAR shield-hex FILL, six twelfths per multiple (x1 = 6, x2 = 12 full); drawn as the ba2-13 glyph in #topleft by row13RenderXFactor and as ba2-13-word-glyph beside the Word line; recorded in row13XFactorShapeLast (hook xfactorShape13).
- **Ti:** row13XFactorRecord (:8722) opens at the granted read-back's landing and renews per multiplier application (accrue/draw); row13XFactorTimeFrame (:8733) reads it against epochEE — opening EE, ageS, applications, phase across ROW13_TICK_MS=12000 (DERIVED: the welcome beat's 12 s toast window); drawn as the ba2-13-time line by row13RenderXFactor, recorded in row13XFactorTimeLast (hook xfactorTime13); row13StepXFactor rides animate() and ages the line per frame.
- PIN-R13-0..6/G/B/BG green, unit 4599/0 stamped. **Strict 6/6 → Row 13 FULLY PRESENT. Headline 86/129 → 87/129.**

## Prepared Nova Fox chat report (NOT sent by this worker — parent sends)
Row 13 So+To+Sm+Ta+Ti consumer-shipped live — NF_SHIP_EE:4208, stamp 7530dbb, Jenkins b411 337/0/0, demo415 archived both ranch homes, Gumroad draft updated (never published); Rule 18 strict 6/6, headline 86/129 -> 87/129.

## Evidence
consumer-ship-row13-ee4206/RESULT.md + scripts/ (adapted Row 62 consumer set; merge via merge13.sh + resolve13.py region-union + fixtest.py closing-brace restoration, hub-side) + hub/ (step1/step2/merge-stage/merge-inspect/mr13/diag13/fire/stamp/archive/stage-deploy/deploy-raw/final/rescore/rescore-slices, Jenkins runner/console/api logs for b411, live before/after, unit pre-stamp + stamped) + gumroad/ (pre/mid/post state + content + verify + artifact-index-4208.html + gumroad-run.txt).

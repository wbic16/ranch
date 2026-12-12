# CONSUMER SHIP — ROW-62-ALL6 — SHIPPED — run EE 4202–4206, 2026-12-12

- **Outcome: SHIPPED AND LIVE. SHIP_EE 4204. Headline 85/129 → 86/129. Live NF_SHIP_EE:4204.**
- One item, serial: Priority 1 consumer ship of producer branch `ee4193-row62-all6` @ 66c49628d8d10e22745272efc753d675f8ef7c53 (Row 62, Door-harness fix, ALL SIX legs). Scripts adapted from consumer-ship-row35-ee4198.

## 0. Branch selection (merge-readiness verified, not assumed)
All five ee4193 wave branches stand on origin at run start: row62 66c49628, row13 531d1827, row69 8a1170f3, row75 6a0a0f86, row114 200868c1. Each carries its item-named MR-ENTRY + DIAGNOSIS + pins file at its tip (verified hub-side, hub/branches.txt + hub/mr62.txt). Earliest in producer-wave assignment order after shipped Row 35 is Row 62; its MR-ENTRY (base 76f5635, unit 4578/0 ×2 producer-side, fail-on-baseline legs 0–6 FAIL + guard PASS) verifies it genuinely merge-ready, so Row 62 was shipped. Rows 13/69/75/114 and Grok Row 95 were NOT touched.

## 1. Collision/state check (EE 4202, hub-verified) — CLEAR
NOPROC; ports 9532/9533 FREE; Jenkins idle nextBuildNumber **410**; hub HEAD == origin/exo == ls-remote exo == `6d723ef59264b19c262e0a9919f1cb76c26515b2` (EE 4200 Row 35 stamp) — exactly expected. aletheia-core CLEAR on fleet stuck list (Pass 5: measured-only 2.0 s, not on blocklist; work placed hub-only). All ten baselines + demo369 present. demo414 absent in BOTH archive homes; demo413 last in both. Live fox.phext.io 11,071 B sha256 23206e6db03a3dfaac99ce7ac40d8a3e2df7c53dfc2bd228cfcba3e276c6ed39, NF_SHIP_EE:4200 ×1.

## 2. Merge + unit pre-stamp — PASS (normal merge, union-resolved, built files regenerated)
FF impossible (producer base 76f5635, exo advanced by Row 35 merge+stamp). Normal local merge: exactly ONE conflict hunk in each of game3.js / _built_module3.mjs / index.html / lite.html — all at the shared pure-block anchor after ROW11-END (HEAD = ROW35ALL6 block, branch = ROW62ALL6 block). Resolution: union of both blocks for game3/_built/index; lite.html kept HEAD's EE 4200 LOADER line only (branch side was the stale 4196 loader); built files then regenerated with build3.py --lite (rc=0) rather than trusting the unioned aggregates. Pre-resolution unit on the conflicted tree was 4588/1 (PIN-GRAIN-9, its slice sits immediately after the conflict markers — a merge artifact, resolved by the union). Merge commit **829c17357aa1301bfae01ad5c2749a23e8396b11** (parents 6d723ef + 66c4962), pushed non-force to exo; HEAD == origin/exo == ls-remote == 829c173. Unit pre-stamp: **4589 passed, 0 failed** — exactly derived (4579 Row-35-ship count + 10 Row 62 pins PIN-R62-0..6/G/B/BG).

## 3. Jenkins nova-fox-e2e — b410 SETTLED SUCCESS
Fired exactly once (queue 1361; TREE=builds/demo369 HARNESS=cdp_test3.mjs PORT=9532). Settled via Jenkins API: result **SUCCESS**, building=false, duration **546,694 ms**, E2E **337 passed, 0 failed, 0 not run**, WRAPPER-SURVIVOR **CLEAN** (tag b410-1797092171). Feedback #24 PASSED.
Evidence: hub/jenkins-runner-log.txt sha256 892d9d875fd3bab1f41256875c829bead29c74ae9b51e880b521b8909e7ac8e4 (43,783 B); hub/jenkins-console-log.txt sha256 3ff37370cc8090cc5e26fbfaa72499dc4772b2184c468daa00fa11f9c9cedbf2 (63,078 B); hub/jenkins-api-410.json sha256 9f0ab0757d1c80c7bc79e8091882101147d45ab68042c67bbb15a0eaf3d05216.

## 4. Stamp (EE 4204)
SHIP_EE minted at stamp time: **4204**. Stamp commit **9a91b48c065ac9976c4afc2c50f5c6d81e80d8b1** (5 files), pushed non-force; HEAD == origin/exo == ls-remote == 9a91b48. Unit on stamped tree: **4589 passed, 0 failed**. Index sha256 6ec0536c38297988c107b06351d4959d3ca97a5fe7f17f800f8c5bf69cfe1fbe (8,428,846 B); lite sha256 096666e02e81708ccb895fd3c139f973ffbcf9dbd91601dd225d08ed41cb4cc2 (11,071 B); assets/4204/manifest.json sha256 d4fdd40a523365a4cf3f4ae1797920eff25ee52024f7cecb4428a27ddf973b55. Built tree never committed.

## 5. Archive — demo414 in BOTH ranch homes
demo414.tar.zst sha256 **65c856d05b49ee77d80ca6a79738950d781b9a2e59e80f1db90ce70805b0a2c0**, 861,474,577 B — verified identical in /home/wbic16/nova-fox-builds-archive/ and /mnt/mirrorborn/shared/nova-fox-builds/; INDEX.sha256 + MAP.md updated in both (demo414 -> EE 4204 (all: 4200 4204)).

## 6. Stage + deploy (awsbox, deploy.sh only)
Staged lite/full sha matched hub; assets manifest 58 lines both sides (sole diff: ordering of the phext-intro.mp4 line, same hash — standing pattern). deploy.sh rc=0, **SMOKE PASS** (all 11 checks). Webroot verify: lite/full sha as stamped, NF_SHIP_EE:4204 ×1 each, assets/4204 44 entries. Public https://fox.phext.io/ : 11,071 B sha256 096666e0… == stamped lite, NF_SHIP_EE:4204 ×1.

## 7. Gumroad
EE-named file nova-fox-ee4204.html uploaded; new file id **qnDTv1pHJrUhSCc7H0XJKg==**, sole fileEmbed after prune; download-verify sha == 6ec0536c… (8,428,846 B). Product stays **DRAFT, price 799 ($7.99), sales 0**, text fields byte-identical. NEVER published. CULL NO-ROUTE: 64 orphan files remain.

## 8. Wiki-sync + work measure + branch retirement
Wiki-sync: **no-changes (EE 4204)**, rc=0. Work measure (measure.py, demo369): total=305318 game=49812 test=32734 probe=19170 gen=202603 rest=999; LOW=8572.7 MID=9610.4 HIGH=10648.2. Branch ee4193-row62-all6 retired: remote delete rc=0 (pre-tip 66c4962); post ls-remote empty. HEAD/origin/ls-remote exo after = 9a91b48c065ac9976c4afc2c50f5c6d81e80d8b1. Standing branches ee4193-row13/69/75/114 NOT touched.

## 9. Rule 18 — strict six-channel re-score of Row 62 (ALL SIX new, on the telling door's own check)
Verified against the stamped tree (hub/rescore.txt + hub/rescore-slices.txt + hub/rescore-frame.txt):
- **Si:** ba1CheckRecord("door") (:16880) returns row62DoorCheckRecord — null before the first check, the record after; ba1CheckLines (unchanged) renders "Walked 6 ways: N held, M gave way" naming any way that gave way, on the plaque (ba1DrawDoorPlaque → row62DrawPlaqueGlyph :16794) and in the proving report (ba1RenderProving → row62RenderSection :16835, :17003).
- **So:** playRow62Voice "so" (:16760) at row62DoorCheckFire (:16770) — M8 A10 hold (0.3) when every way held, M8 A9 break (0.4) when one gave way; counted in sfx.stats.doorChecks62.
- **To:** playRow62Voice "to" at the same fire, played first (:16780) — M2 wood A4 thock (0.4) on the door's frame material via materialForBlockName("WOOD"); counted in sfx.stats.doorTouches62.
- **Sm:** row62DoorScentClass (:8496) = scentSurfaceClass("frame") = S-GLIMMER, hex only from SCENT_CLASSES; S-DANGER only as the overlay while a way gave way; worn as the plaque's class flash ring fading over ROW62_FLASH_MS=900 and as the glyph's fill accent.
- **Ta:** row62DoorShapeFrame (:8505) — POINTED pointed-arch via shapeRecipe("credit") measure: FILL in twelfths of the ways held while fresh and whole, NOTCH once stale (past ROW62_FRESH_MS), SPLIT while a way gave way; drawn on plaque + report with dataset family/verb/primitive/twelfths/scentClass.
- **Ti:** row62DoorRecord (:8523) opens at the first check and renews per check, keeping the last ROW62_HISTORY=6 results; row62DoorTimeFrame (:8535) reads it against epochEE — opening EE, age, freshness phase across ROW62_FRESH_MS=20000 (DERIVED: the report's 20 s poll), stale flag, each kept result's own age; row62StepDoorCheck (:16862) rides animate() (:28331) and ages the plaque per second. Fire seam: doorStep calls row62DoorCheckStep (:12699) on the line before ba1DoorPlaqueStep, under the plaque's own 4.5-block re-arm law.
- PIN-R62-0..6/G/B/BG green, unit 4589/0 stamped. **Strict 6/6 → Row 62 FULLY PRESENT. Headline 85/129 → 86/129.**

## Prepared Nova Fox chat report (NOT sent by this worker — parent sends)
Row 62 ALL SIX consumer-shipped live — NF_SHIP_EE:4204, stamp 9a91b48, Jenkins b410 337/0/0, demo414 archived both ranch homes, Gumroad draft updated (never published); Rule 18 strict 6/6, headline 85/129 -> 86/129.

## Evidence
consumer-ship-row62-ee4202/RESULT.md + scripts/ (adapted Row 35 consumer set, step9 rewritten for Row 62, resolve62 union script applied hub-side) + hub/ (step1/step2/merge-inspect/merge-resolve/branches/mr62/fire/step4/wait-build/stamp/archive/stage-deploy/final/rescore/rescore-slices/rescore-frame, Jenkins runner/console/api logs for b410, live before/after, unit pre-stamp + stamped) + gumroad/ (pre/mid/post state + content + verify + artifact-index-4204.html + gumroad-run.txt).

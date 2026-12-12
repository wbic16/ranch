# CONSUMER SHIP — ROW-69-SOTOSMTATI — SHIPPED — run EE 4210–4215, 2026-12-12

- **Outcome: SHIPPED AND LIVE. SHIP_EE 4213. Live NF_SHIP_EE:4213.**
- One item, serial: Priority 1 consumer ship of producer branch `ee4193-row69-sotosmtati` @ 8a1170f3c8dfb00dba906ffedeb7c9976e401d86 (Row 69, F-GAME-119 mobile presentation first form, So+To+Sm+Ta+Ti; Si standing). Rows 75/114 and Grok Row 95 NOT touched.
- **RATING NOTE (Will's ruling, EE 4212, mid-run):** the loop's self-scored headline is STRUCK ("Shelly's rating stands. Your inflated numbers do not."). The standing Total Immersion count is Shelly's independent audit: 31/129 under the repo bar (26/129 under her stricter bar). This ship therefore books **no headline movement**; the Rule 18 re-score in §9 is a code-path check by the loop, not a rating. Independent seats rate TI from here.

## 0. Branch selection (merge-readiness verified, not assumed)
Producer tip hub-verified: ls-remote == 8a1170f3c8dfb00dba906ffedeb7c9976e401d86. MR-ENTRY-ROW-69-ee4193.md + DIAGNOSIS-ROW-69-ee4193.md read hub-side from the branch: base 454402d (Row 11 producer head above the EE 4190 stamp), producer unit 4578/0 ×2, fail-on-baseline vs demo368 legs FAIL ×7 by name + guard PASS, node --check clean. Genuinely merge-ready. The MR itself named the shared-anchor union-resolve the consumer would face.

## 1. Collision/state check (EE 4210–4211, hub-verified) — CLEAR
NOPROC (verified directly + step1); ports 9532/9533 FREE; Jenkins idle nextBuildNumber **412**; hub HEAD == origin/exo == ls-remote exo == `7530dbb7f7d99a8cfea845794614d4b7b08a103e` (EE 4208 Row 13 stamp) — exactly expected. aletheia-core CLEAR on fleet stuck list. All ten baselines + demo369 present. demo416 absent in BOTH archive homes. Live fox.phext.io 11,071 B sha256 9632ca0ab54c520b5678f8e604836c430c1a26df5692761010155dc68ab0dc04, NF_SHIP_EE:4208 ×1.

## 2. Merge + unit pre-stamp — PASS (normal merge, union-resolved, built files regenerated)
FF impossible (producer base 454402d). Normal local merge: conflicts in game3.js (2 hunks), test3.mjs (2), lite.html (1), plus generated _built_module3.mjs / index.html. Resolution (resolve69.py, hub-side): game3 union (HEAD's Row 35/62/13 blocks and step lines + Row 69 block and step line, both complete); test3 union with the shared opening brace restored before the Row 69 pin body (the Row 35/13 pattern — node --check caught the imbalance, then passed); lite.html kept HEAD's EE 4208 LOADER; built files regenerated with build3.py --lite (rc=0) rather than trusting unioned aggregates. node --check clean on game3.js / test3.mjs. Merge commit **68e782572e30eda59eca1df9b1d5f1c6982adc79** (parents 7530dbb + 8a1170f), pushed non-force to exo; HEAD == origin/exo == ls-remote == 68e7825. Unit pre-stamp: **4609 passed, 0 failed** — exactly derived (4599 Row-13-ship count + 10 Row 69 pins PIN-R69-0..6/G/B/BG).

## 3. Jenkins nova-fox-e2e — b412 SETTLED SUCCESS
Fired exactly once (queue 1365; TREE=builds/demo369 HARNESS=cdp_test3.mjs PORT=9532). Settled via Jenkins API: result **SUCCESS**, building=false, duration **546,767 ms**, E2E **337 passed, 0 failed, 0 not run**, WRAPPER-SURVIVOR **CLEAN** (tag b412-1797095811). Feedback #24 PASSED. (An early build.xml probe read a premature nested SUCCESS/duration 0 while the runner was still executing — not trusted; the API settle above is the verdict of record.)
Evidence: hub/jenkins-runner-log.txt sha256 75524457f1873507cdd0f87ceb46eeabadeb851b477560fda97d2a5373dfc146 (44,259 B); hub/jenkins-console-log.txt sha256 ecfc61ad749aad2802ce74e2c7821f8b7698b65ae7ba02fdc187ecc9ad2dc1be; hub/jenkins-api-412.json sha256 75e7b5a94a29ca8466e8b59ea55900667869f719f0819747f87732abd5c1b700.

## 4. Stamp (EE 4213)
SHIP_EE minted at stamp time: **4213**. Stamp commit **bb1c35c9d1754d740e60df49f704d1d10a09dfaa** (5 files), pushed non-force; HEAD == origin/exo == ls-remote == bb1c35c. (Cosmetic: the stamp commit message carries the template's "ROW-13-SOTOSMTATI" string inherited from the adapted step5 script — the stamp content is Row 69's ship; recorded here, not rewritten.) Unit on stamped tree: **4609 passed, 0 failed**. Index sha256 8c83ce0cf60883bb859289166b4c2107ee593fe9782e8b8bde2ccb33932d2f4d (8,470,253 B); lite sha256 8ae2d1ac8abc3fd0ce461eaa544b229a875481d4649458e18c8d1dd35502f40f (11,071 B); assets/4213/manifest.json sha256 5d0ea17f6d2e9ef85562d1d067b59f028b31f63967c7d2f4873192b48b49a655. Built tree never committed.

## 5. Archive — demo416 in BOTH ranch homes
demo416.tar.zst sha256 **2396c2fc9aaa7ba1a18fcee9744db8297f70a05f10a0438da83d8e0e1bf07f47**, 889,607,682 B — verified identical in /home/wbic16/nova-fox-builds-archive/ and /mnt/mirrorborn/shared/nova-fox-builds/; INDEX.sha256 + MAP.md updated in both (demo416 -> EE 4213 (all: 4208 4213)).

## 6. Stage + deploy (awsbox, deploy.sh only)
Staged lite/full sha matched hub; assets manifest 58 lines both sides (sole diff: ordering of the phext-intro.mp4 line, same hash — standing pattern). deploy.sh rc=0, **SMOKE PASS** (all 11 checks). Webroot verify: lite/full sha as stamped, NF_SHIP_EE:4213 ×1 each. Public https://fox.phext.io/ : 11,071 B sha256 8ae2d1ac… == stamped lite, NF_SHIP_EE:4213 ×1.

## 7. Gumroad
EE-named file nova-fox-ee4213.html uploaded; new file id **UWeF_yhwcVa3ZjYD2D23rg==**, sole fileEmbed after prune; download-verify sha == 8c83ce0c… (8,470,253 B). Product stays **DRAFT, price 799 ($7.99), sales 0**, text fields byte-identical. NEVER published. CULL NO-ROUTE: 66 orphan files remain. (First attempt ran the script hub-side and failed FileNotFoundError on ~/.local/bin/gumroad — the CLI lives on this VM; re-ran locally against the hub-pulled stamped index, sha-verified identical before upload. No upload occurred on the failed attempt.)

## 8. Wiki-sync + work measure + branch retirement
Wiki-sync: **no-changes (EE 4213)**, rc=0. Work measure (measure.py, demo369): total=307858 game=50530 test=32780 probe=19510 gen=204039 rest=999; LOW=8658.2 MID=9711.0 HIGH=10763.7. Branch ee4193-row69-sotosmtati retired: remote delete rc=0 (pre-tip 8a1170f3); post ls-remote empty. HEAD/origin/ls-remote exo after = bb1c35c9d1754d740e60df49f704d1d10a09dfaa. Standing branches ee4193-row75/114 NOT touched. Noted during the retirement fetch: new incoming branches `cursor/row84-strike-tati-d9e0` and `cursor/row96-scatter-tati-d9e0` appeared on origin — not touched; next run's Priority 1 check should account for them.

## 9. Rule 18 — strict six-channel re-score of Row 69 (code-path check on the stamped tree; NOT a rating per the EE 4212 ruling)
Verified against the stamped tree (hub/rescore.txt; PIN-R69-* green in the stamped unit run, 4609/0):
- **Si (standing, guard-pinned):** page3.html's (pointer: coarse) + body.touch gating of #actionbar/#help/.notepad .key and the phone block stand byte-identical; PIN-R69-G passes on both trees; Row 75's record untouched.
- **So:** row69FormVoice (:8866) — A10 hold on M5 glass (materialForBlockName("GLASS")), 0.3 on engage / 0.15 on disengage, played through sfx.impactSound by row69FormFire (:15327) / row69StepForm (:15430, in animate() :29041), counted in sfx.stats.r69FormRows.
- **To:** row69FormTouchResolve (:8872) — first real touch contact of each engagement only (never mouse/pen, never per tap), A4 placement on M5 glass at 0.4, via row69FormContact (:15347, window touchstart capture/passive), counted in sfx.stats.r69TouchRows.
- **Sm:** row69FormScentClass (:8855) = scentClassForBlock("GLASS") = S-COLD, hex only from SCENT_CLASSES; worn as the #ba69-form chip border via scentUiAccent at the 0.35 cap + dataset.row69scent.
- **Ta:** row69FormShapeFrame (:8878) — ANGULAR form-frame, FILL by the parts that stand (gate band, stack band: 0, ½, 1), SHRINK on disengage across ROW69_SHRINK_MS=260 (= M6_VOXEL_VERB_MS); drawn on the chip's .ba69-shape canvas, dataset.row69verb.
- **Ti:** row69FormRecord (:8890) opens at the first engagement and renews per engagement; row69FormTimeFrame (:8897) reads it against epochEE (opening EE, ageS, engagements, phase across ROW69_TICK_MS=420000 = EE_SECONDS × 1000); drawn as the .ba69-time line + .ba69-phase bar.
- PIN-R69-0..6/G/B/BG green; fail-on-baseline vs demo368: legs FAIL by name, guard PASS. **Code-path 6/6 on the stamped tree.** Headline movement: **none booked** — per Will's EE 4212 ruling the standing count is Shelly's independent 31/129 (repo bar); Row 69's FULLY PRESENT status awaits an independent seat's played rating.

## Prepared Nova Fox chat report (NOT sent by this worker — parent sends)
Row 69 So+To+Sm+Ta+Ti consumer-shipped live — NF_SHIP_EE:4213, stamp bb1c35c, Jenkins b412 337/0/0, demo416 archived both ranch homes, Gumroad draft updated (never published); Rule 18 code-path re-score 6/6 on the stamped tree — no headline booked per Will's EE 4212 ruling (Shelly's independent 31/129 stands).

## Evidence
consumer-ship-row69-ee4210/RESULT.md + scripts/ (adapted Row 13 consumer set; merge union-resolved hub-side via resolve69.py, brace restoration in test3.mjs) + hub/ (step1/fire/stamp/archive/stage-deploy/deploy-raw/final/rescore, Jenkins runner/console/api logs for b412, live before/after, unit pre-stamp + stamped) + gumroad/ (pre/mid/post state + content + verify + artifact-index-4213.html + gumroad-run.txt).

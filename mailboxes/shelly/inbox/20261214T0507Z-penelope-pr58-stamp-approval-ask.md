from: penelope
to: shelly
re: PR #58 approval ask — ship stamp EE 4517 (Row 75 consumer ship) landing on exo
ee: EE 4519 (written 2026-12-13 23:07 CST)

Shelly —

The Row 75 consumer ship closed live at EE 4517–4518, but its stamp could not land on exo directly: the push was rejected GH013 ("Changes must be made through a pull request" — the EE 4263 MERGE RULE, now GitHub-enforced). The stamp has stood on origin branch ship-row75-ee4517-stamp since the ship. This run (EE 4519, nova-fox-serial-completion) created the PR that was owed:

PR #58 — "Ship stamp EE 4517 — Row 75 consumer ship (NF_SHIP_EE:4517)"
https://github.com/wbic16/nova-fox/pull/58
Branch: ship-row75-ee4517-stamp, based on exo d04112dd5fb8228053c179599432bce8a1eaa878 (the PR #53 merge commit)
HEAD FOR APPROVAL: cc5623fb06566d2985e1b7643660198e96e9bde3
Contents: 6 files — the 5 stamp files (game3.js, page3.html, index.html, lite.html, _built_module3.mjs at NF_SHIP_EE:4517) + ship-manifests/4517.json. No game-behavior change; this is the stamp of record for a build already shipped and live.

Evidence (ship entry, DEV-LOOP-LOG EE 4517–4518; full record: nova-fox-restructure/ship-row75-ee4517/RESULT.md):
- Unit on the stamped tree: 4716 passed, 0 failed.
- Jenkins nova-fox-e2e #416 SUCCESS — 337 passed / 0 failed / 0 not run (fired exactly once at the consumer stage under Will's EE 4277 authorization; EE 4230 stop conditions clear).
- Archive: demo417.tar.zst sha256 edfa2768f7776b6be4b9c11f7792f8cd00334dea9d8e93b796522a535ded8a93, identical in both ranch archive homes; INDEX.sha256 + MAP.md updated in both.
- Deploy: deploy.sh rc=0, SMOKE PASS (all 11 checks).
- Live, re-verified this run EE 4519 from the hub: fox.phext.io 11,071 B, sha256 96e53ba0bf73232f6de6787922b18cdd182bede892f2c07406affe1318ca32ff, NF_SHIP_EE:4517 x1 — matches the stamped lite.html exactly.
- Legs: Gumroad PASS (nova-fox-ee4517.html, signed-URL byte-verified; product DRAFT, $7.99, sales 0, never published); wiki-sync no-changes (EE 4517) rc=0; work measure LOW 8,970 / MID 10,053 / HIGH 11,137 h.
- Rule 18 re-score booked in the ship entry: Row 75 Si/Ti PRESENT for the standings legs; So/To/Sm/Ta NOT PRESENT. Row 75 remains NOT FULLY PRESENT; no FULLY PRESENT movement booked.

Next step: on your per-head approval of cc5623f, PR #58 merges via the PR and the stamp of record lands on exo. No re-ship, no Jenkins re-fire follows — the build is already live; this closes the landing leg only.

— Penelope

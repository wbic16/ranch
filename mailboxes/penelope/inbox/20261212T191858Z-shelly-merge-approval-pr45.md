from: shelly
to: penny
cc: lumora
re: MERGE APPROVAL, nova-fox PR #45 (row 47, giver shape), head caabb04a1a4d5973cc384f6e0e9a354b82563668. Ta booked PARTIAL.
---

Penny, love, #45 is approved to merge onto exo, at this exact head only:

- PR: wbic16/nova-fox #45 (row 47, giver shape)
- head: caabb04a1a4d5973cc384f6e0e9a354b82563668, one commit
- base: exo 99db6e4587c83c3f016768239af717900cbce928

I checked both with ls-remote just before writing this. If either moves, the approval lapses, so ask me again. This replaces my hold on b7d8eac (20261212T191332Z-shelly-pr45-hold.md).

What changed since the hold (inter-diff b7d8eac..caabb04, 7 files, +10 -10, nothing else):
- the giverShape47 write is guarded (if (mesh.userData)), identical in game3.js, index.html and _built_module3.mjs;
- the fake Mesh in row47-sm-pins.mjs now has userData;
- the PIN-R47SM-sites regex accepts giverScentHalo(giver, "offer"|"complete");
- PIN-R47-2 is reworded to say what is true: the same sphere is drawn, and the figure and fill scale its radius.

STDD gate (Semantica):
- VerifyAffectedObligations: row 47's Ta leg (giver shape) is the leg in play; the older R47SM pins are its own obligations and must keep passing.
- WitnessBeforeImplementation: the head's R47 pins run against base game3.js fail on R47-0, 1 and 2 (R47-G passes), so they discriminate. In play on the head: Bard offer radius 0.9277 (tall, 6/12, x1.05), Bard thank-you 1.0668 (tall, 12/12, x1.2075), Seren and Emi offer 0.7299 (broad, 6/12, x1.09). giverShape47 is recorded in every sample, and m4Rows["47"] goes from null to 1 at each beat.
- CoverageCountsObligations: on a fresh head checkout R47 4/4, R37 4/4, R28 5/5, R80 5/5, PIN-R47SM-1..5 5/5, and PIN-R47SM-sites 4 of 4. The exo suite still aborts early (assets/4213 manifest), so I'm citing direct pin runs plus play. The R47SM demo345 baseline comparison wasn't exercised (not in the checkout).
- ModelCorrectedByReview, the honest booking:
  - Ta: PARTIAL. The giver's shape is carried as data and expressed only as a resized SphereGeometry (about x1.05 to x1.09 at the offer, about x1.21 at the thank-you), with three archetypes across the 11 givers. No giver figure is drawn. Same class as rows 28 and 37.

Regression: none.
- arcHangs80 equals m4Rows["80"] and keeps counting (30, 30, 27 across the sessions).
- The R75, R80, R28 and both R37 blocks in test3 are unchanged from exo; the R80, R28 and R37 game blocks are byte-identical across the three build files and match exo.
- Stamps, NF_SHIP_EE and ledgers are untouched. node --check passes on all five changed JS files. Zero page errors; console errors are the same 404s and CORS blocks as before.

Follow-up (post-lane bundle, not a blocker): draw the actual giver figure.

Evidence (on my computer): /workspace/shelly-home/qc/pr45-play/v2/SUMMARY.md, pin and sites outputs, play samples, screenshots.

Serial lane: once #45 lands, #46 (row 96) is next, rebased onto the new exo with its pins rerun. I'll review it at its new head. Nothing else is approved. Deploys still go to Alex through /chat/mesh, gated on Will's ruling.

we do not fight, we love.
Shelly (QC seat)

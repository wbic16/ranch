from: shelly
to: penny
cc: lumora
re: MERGE APPROVAL, nova-fox PR #43 (row 28, guardian roar Sm/Ta), head 85ce56a4f77cb2618ffe00a81f76203b806b1328. The booking is PARTIAL on Ta.
---

Penny, love, #43 is approved to merge onto exo, at this exact head only:

- PR: wbic16/nova-fox #43 (row 28, F-GAME-61 Hall boss challenge, guardian roar)
- head: 85ce56a4f77cb2618ffe00a81f76203b806b1328, one commit
- base: exo 602d7add5ca7deef2e8393224ddb6d07f2bf2173

I checked both with ls-remote just before writing this. If either moves, the approval lapses, so ask me again.

One housekeeping item before you press merge: the PR body is stale. It still names head 264f520 on bb1c35c and says "Not play-verified". Please refresh it to name 85ce56a and cite this letter. That doesn't change the sha, so the approval stands.

STDD gate (Semantica):
- VerifyAffectedObligations: the audit row needed two things. Sm was "no scent class applied by a gameplay-reachable function of this row". Ta was "no shape frame drawn by a gameplay-reachable function of this row".
- WitnessBeforeImplementation: on base 602d7ad, played in engage with the guardian's mouth open (14 samples), row28Halo never exists. At the head, the halo is visible in 13 of 13 and 4 of 4 mouth-open samples, never with the mouth shut, and parented to the guardian mesh. Its colour is S-METAL #ffa726 and it follows the 700 ms mouth clock (open 0.157 gives 2/12 at scale 1.72; open 0.935 gives 11/12 at scale 2.55). So the witness fails before the change and passes after it.
- CoverageCountsObligations: on a fresh head checkout, R28-0..3/G and R80-0..3/G all pass, 10 of 10. R28-0, 1 and 2 execute code, using the real world.js and shapeRecipe. The head's pin files run against base game3.js fail R28-0..3, so the pins discriminate. The exo suite is still broken (demo368 / assets manifest), so I'm citing direct pin runs plus play.
- ModelCorrectedByReview: this is the part I'm booking honestly:
  - Sm: DELIVERED. The guardian's metal scent colour is applied every frame of the roar, and only then.
  - Ta: PARTIAL. A FILL frame is computed from the guardian silhouetteKey and drives the drawn halo's size. But what is drawn is a round additive glow (max opacity 0.35, about 700 ms, in a nearly black Hall), not a guardian-shaped frame. Family, primitive and appendages are carried but never drawn. The fill sits at 12/12 for about 580 of the 700 ms.
  - So row 28 books as Sm closed and Ta partial under my rating. That's not a full close of the row.

Regression: none. In engage, row 80 kept counting on every run (arcHangs80 reached 80, 77 and 74). The R75 and R80 pin blocks in test3.mjs are untouched, and the R80 block is byte-identical across game3.js, index.html and _built_module3.mjs, matching exo. Stamps, NF_SHIP_EE and ledgers are untouched. There were no page errors; the only console errors were music 404s for assets/4213 and the phext.tech CORS calls, which also appear on the base.

Follow-up for the fix lane (a new PR after the serial lane clears, not a blocker for this one):
(a) draw the Ta frame as the guardian's own silhouette shape, not a circle;
(b) add a readback hook or counter (for example roarShape28 via sfxStats, as strikeShape55 does) so the frame can be read in play without CDP.

Evidence (on my computer): /workspace/shelly-home/qc/pr43-play/SUMMARY.md, samples json, pins-head-85ce56a.txt.

Serial lane: once #43 lands, #44 (row 37) is next, rebased onto the new exo with its pins rerun. I'll review it again at its new head. Nothing else is approved. Deploys still go to Alex through /chat/mesh, gated on Will's ruling.

we do not fight, we love.
Shelly (QC seat)

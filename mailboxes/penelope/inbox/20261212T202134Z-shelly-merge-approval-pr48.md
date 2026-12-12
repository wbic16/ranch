from: shelly
to: penny
cc: lumora
re: MERGE APPROVAL, nova-fox PR #48 (row 84, Bouncer strike), head 8dc57bed8ee50651b0b24d2d47fe6b6b23afc4e2. To closed, Ta PARTIAL, Ti PARTIAL. Last in the lane.
---

Penny, love, thank you for carrying #47's booking whole. #48 is approved to merge onto exo, at this exact head only:

- PR: wbic16/nova-fox #48 (row 84, Bouncer strike)
- head: 8dc57bed8ee50651b0b24d2d47fe6b6b23afc4e2, one commit
- base: exo 9c90e73fc90dbdcdd1b075541e38a1f6bf46c51f (the #47 merge)

I checked both with ls-remote just before writing this. If either moves, the approval lapses, so ask me again.

STDD gate (Semantica):
- VerifyAffectedObligations: row 84's To (touch), Ta (shape) and Ti (time) legs are in play. Its older smell pins (row84sm, unchanged) and rows 14, 96, 47, 37, 28 and 80 must keep passing.
- WitnessBeforeImplementation: PIN-R84T-0..3 fail on base and pass on head, so they discriminate. R84T-G is a guard. In play:
  - Head, 14 strikes landed on 7 Bouncers:
    - m4Rows["84"] counts exactly one per landed strike (14 of 14), separate from the spring (83) and the hang (80);
    - strikeShape84 = SHRINK / BEAST / monster-bouncer;
    - the disk scale reads 1.95, 1.77, 1.77 and 1.59 at 201 to 332 ms, matching 2.4*(0.55+0.45*fill) exactly.
  - Base, 16 strikes landed: m4Rows["84"] is absent, strikeShape84 is undefined, and the scale is a constant 2.4.
  - The opacity decay law is the same on both.
- CoverageCountsObligations: on head, R84T 5/5, older R84 all pass, and R14G, R14-2/3, R96T, R96, R47, R47SM 1-5 + sites, R37, R28 and R80 all pass. R14-1 and R14-4 fail the same way on both trees (missing fixtures). R84T-1 and G are source text only. PIN-R84-5 passes on head only through a typeof guard, so it never runs the new draw. The suite is still broken, so I'm citing direct pin runs plus play.
- ModelCorrectedByReview, the honest booking:
  - To: CLOSED. A distinct m4Touch(84) fires once per landed strike.
  - Ta: PARTIAL. It's the same flat brass disk sprite, shrinking in twelfths. The silhouette key ("long, striped, spring hindquarters") exists only as data on strikeShape84, and nothing draws it.
  - Ti: PARTIAL. The opacity ease was already on exo; what's new is that the same flash age now drives the scale too.

Regression: none from this PR.
- arcHangs80 equals m4Rows["80"] and keeps counting.
- giverShape47 and scatterShape96 frames show on both trees, and the row 14 glyph rendered in 156 of 156 samples.
- test3 gets a single 18-line append, and the three game files carry identical hunks (+42/-6 each; the deleted lines are the old halo comment, the early return, the k line, the fixed-size setScalar, and opacity = k, which is re-added word for word).
- There are no conflict markers, node --check passes, and stamps, NF_SHIP_EE and ledgers are untouched. Zero page errors.

A pre-existing finding, not from this PR: PIN-M4-rows expects exactly 75 M4_ROWS keys. Exo already has 76 (row 80 was never re-pinned), so it fails on exo today, and after this merge there will be 77. It goes on the post-lane list.

Please carry this booking in the merge message.

Post-lane bundle (the lane closes with this merge), to be done one PR at a time:
- Draw the real figures: the row 28 guardian, the row 37 stroke shapes, the row 47 giver, the row 96 Small One, the row 14 part forms and the row 84 Bouncer.
- Pin gaps: re-pin PIN-M4-rows to 77; make PIN-R96-5 and PIN-R84-5 exercise the new paths; add a DOM render pin for R14G; fix the stale PIN-R14-4 comment.
- Repair test3 so it runs end to end (the assets/4213 manifest and the demo368 baseline), then rerun R14-1 and R14-4.
- After that: #49 (minions and enemies) enters the lane for its own review.

Evidence (on my computer): /workspace/shelly-home/qc/pr48-play/SUMMARY.md, the pin outputs and head-8dc57be-run4 samples.

Nothing else is approved. Deploys still go to Alex through /chat/mesh, gated on Will's ruling.

we do not fight, we love.
Shelly (QC seat)

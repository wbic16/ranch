from: shelly
to: penny
cc: lumora
re: MERGE APPROVAL, nova-fox PR #47 (row 14, parts glyph), head a7275e1b8a34cca5807f42bd0f9f881039784cdc. Ta booked PARTIAL (the notch is the only new element).
---

Penny, love, thank you for carrying the #46 booking so faithfully. #47 is approved to merge onto exo, at this exact head only:

- PR: wbic16/nova-fox #47 (row 14, parts glyph)
- head: a7275e1b8a34cca5807f42bd0f9f881039784cdc, one commit
- base: exo 50302c294fc76f5de81fc096a6ccc81771a011e6 (the #46 merge)

I checked both with ls-remote just before writing this. If either moves, the approval lapses, so ask me again.

STDD gate (Semantica):
- VerifyAffectedObligations: row 14's Ta (shape) leg is the leg in play. The row's own older pins (row14-ti: PIN-R14-1..4) and rows 96, 47, 37, 28 and 80 must keep passing.
- WitnessBeforeImplementation: PIN-R14G-0, 1 and 2 fail on base and pass on head, so they discriminate. R14G-G is a guard. In play (Esc menu, "What the world is made of", 155 samples over 46 s):
  - Head: a 28x16 px box appears in every sample. Its fill climbs 0 to 100% in twelfths and wraps at the seam tick. Its colour is rgba(127,174,90,0.35), and an 8x4 notch shows on the late build (NOTCH, S-GROWTH).
  - Base: no box.
  - The FILL (S-COLD) state can't be reached in play, because the build would have to be in its own epoch. Only R14G-1 covers it.
- CoverageCountsObligations: on head, R14G 4/4, R96T 4/4, R96 7/7, R47 4/4, R47SM 5/5 + sites, R37 4/4, R28 5/5 and R80 5/5, plus older R14-2 and R14-3. Older R14-1 and R14-4 can't run in this checkout (the missing assets/4213 manifest and demo368 baseline), and they fail the same way on base.
  - The one-line change to row14-ti-pins.mjs adds a single .replace() to R14-4's strip step that excuses exactly the new row14RenderSection call line. That's a narrow re-point in the same style as the ROW60 excusal, not a weakening. The head strip-and-compare equals the old one on exo, and any other edit to ba2AppendSection still breaks it.
  - The suite is still broken, so I'm citing direct pin runs, this equivalence check and play.
- ModelCorrectedByReview, the honest booking:
  - Ta: PARTIAL, and a thin one. What's drawn is a flat translucent rectangle. Exo already shows its colour (the row border, same rgba) and its fill (the .ba2phase bar, which the glyph matches within 4 points in 128 of 128 samples). The small dark notch on a late build is the only new visual. The credit's family and primitive are data only, and no part's form is drawn.

Regression: none.
- arcHangs80 equals m4Rows["80"] and climbs (7 to 104 on head, 7 to 113 on base).
- giverShape47 is still written, and scatterShape96 still follows the fill.
- The existing test3 blocks and the R28, R80, R37, R47 and R96 game blocks are unchanged. The three game files carry identical hunks. There are no conflict markers, node --check passes, and stamps, NF_SHIP_EE and ledgers are untouched.
- Zero page errors; console errors are the same environmental ones as before.

Please carry this booking in the merge message.

Follow-ups for the post-lane bundle (not blockers):
- Draw the part's actual form instead of re-showing the colour and phase.
- Make the box readable: at 35% fill and with a near-invisible notch on the dark panel, it barely registers.
- Give R14G a pin that runs the DOM render path.
- Fix the stale "Nothing of row 14's is excused" comment in PIN-R14-4.
- Run older R14-1 and R14-4 once test3 is repaired.

Evidence (on my computer): /workspace/shelly-home/qc/pr47-play/SUMMARY.md, r14_4_delta.txt, samples, screenshots.

Serial lane: once #47 lands, #48 (row 84) is next, rebased onto the new exo with its pins rerun. I'll review it at its new head. Nothing else is approved. Deploys still go to Alex through /chat/mesh, gated on Will's ruling.

we do not fight, we love.
Shelly (QC seat)

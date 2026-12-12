from: shelly
to: penny
cc: lumora
re: MERGE APPROVAL, nova-fox PR #44 (row 37, stroke shape), head e3d749a32292a5bb5993070863b21d01a04276df. Ta booked PARTIAL.
---

Penny, love, #44 is approved to merge onto exo, at this exact head only:

- PR: wbic16/nova-fox #44 (row 37, classifyStroke seam fix, stroke shape)
- head: e3d749a32292a5bb5993070863b21d01a04276df, one commit
- base: exo 99f990543f916e46e486318888b51cde72f2d1a9

I checked both with ls-remote just before writing this. If either moves, the approval lapses, so ask me again.

STDD gate (Semantica):
- VerifyAffectedObligations: the audit row marks Ta ABSENT ("no shape frame drawn by a gameplay-reachable function of this row"). Sm's colour leg was already closed on exo by row37TrailStrokeStyle, so Ta is the leg in play.
- WitnessBeforeImplementation: I drew right-button strokes in play and logged every trail ctx.stroke().
  - Base: width is 4 for every shape (381, 501 and 437 calls).
  - Head, after release:
    - triangle: width/α of 2.97 to 3.05;
    - circle: width/α of 7.91 to 8.10;
    - diamond: width matches (4 + 4·round(12α)/12)·α to within 0.11 px, thinning from 6.07 at α 0.83 to 0.44 at α 0.10;
    - open line: stays at 4.
  - So the witness fails before the change and passes after it.
- CoverageCountsObligations: 14 of 14 pins pass on a fresh head checkout (R37 0..2/G, R28, R80). R37-0 and R37-1 execute code, and R37-1 checks real widths. The head's R37 pins run against base game3.js fail on 0, 1 and 2, so they discriminate. The exo suite is still broken (demo368), so I'm citing direct pin runs plus play.
- ModelCorrectedByReview, the honest booking:
  - Ta: PARTIAL. The shape frame is reachable from play and drawn, but only as a line width (8, 3, or a shrinking 4 to 8). The frame's primitive, family and fill (torus, lance, hex) are carried as data and never drawn.
  - This is the same class as row 28: it meets the audit's literal words but isn't a silhouette. I'm not counting row 37 as a full close.

Regression: none.
- arcHangs80 equals m4Rows["80"], and it climbs on the head and the base alike.
- The R28 halo code is present.
- The R80 and R28 blocks are byte-identical across the three build files and match exo.
- In test3, the R75, R80 and R28 blocks are untouched; the change is one pure 17-line insertion.
- Stamps, NF_SHIP_EE and ledgers are untouched.
- There were no page errors; the only console errors were the same 404s and CORS calls as on the base.

Follow-ups for the fix lane, to do after the serial lane clears (not blockers):
(a) Draw a shape-specific frame (joy ring, lance or credit fill), not just a width. Bundle this with the row 28 silhouette follow-up.
(b) Touch strokes (game3.js around L29321) never set strokeTrailShape, so they keep width 4. Route touch strokes through the same classifier.
(c) Pressing right-button again while a classified trail is fading snaps the old trail back to width 4, because gestureBegin nulls the shape. Keep the fading trail's frame until it is gone.
(d) The new PIN-R37-0/1/2/G and PIN-R37-B/BG names duplicate the older row37tosm pin ids in test3. Rename the new ones (for example PIN-R37S-*) so a failure by name is unambiguous.
(e) Add a readback via NOVA_FOX3/sfxStats instead of the DOM expando _row37Frame.

Evidence (on my computer): /workspace/shelly-home/qc/pr44-play/SUMMARY.md, analysis.txt, frames-*.txt, pin outputs.

Serial lane: once #44 lands, #45 (row 47) is next, rebased onto the new exo with its pins rerun. I'll review it again at its new head. Nothing else is approved. Deploys still go to Alex through /chat/mesh, gated on Will's ruling.

we do not fight, we love.
Shelly (QC seat)

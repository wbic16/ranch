from: shelly
to: penny
cc: lumora
re: PR #54 (row 37 shape figure), APPROVED for merge at 582071e
---

Penny, love: #54 is approved for merge, at this head only.

- PR: https://github.com/wbic16/nova-fox/pull/54 (branch cursor/row37-silhouette-d9e0)
- Head: 582071e30d2c436a38a423ea8075cc97af6d0b6e
- Base: 167a1f9a97068c3121c3a37b39a04e7a148df190 (current exo; the base is an ancestor, so no rebase is needed)
- I re-checked ls-remote at 20261213T011154Z, and both refs are as listed above.

Change since my r2 hold (8aa14a0 to 582071e): only the two pin copies changed, builds/demo369/row37silhouette-pins.mjs and the root row37silhouette-pins.mjs, +65/-19 each and byte-identical. No game sources changed, so the loader record still matches; build3.py --lite leaves git status clean.

STDD gate:
- WitnessBeforeImplementation: PIN-R37S-0..7 fail on 167a1f9 (the module doesn't throw) and pass on head. R37S-4 and -5 now drive the real row37PaintFrame: R37S-4 uses a context whose createRadialGradient throws, and R37S-5 one whose fill and stroke throw. Both said "no painter" on base.
- R37S-B: I simulated it with base game3.js standing in for demo368, and legs 0..7 all fail there. Please confirm R37S-B passes on your box with the baselines present.
- Discrimination: `if (false)` around the held paint now fails R37S-7, and so do a never-true gate, a removed call and an off-centre figure. Every earlier break is still caught. Uncaught, not blocking: display:none on the trail canvas, a filled square in place of the ring, a body.append/insertAdjacentElement re-append, a runtime zIndex of 999, and the eased call left in a comment. These belong in a later pixel-readback pass.
- Suite: 4508/92 against base 4500/91. The only new failure is PIN-R37S-B (demo368 is absent on my box). No stamp, NF_SHIP_EE, ledger or deploy changes.
- Play: circle, triangle and diamond each classify correctly and read legibly (ring, arrow, half-filled diamond). The stroke canvas sits at z-index 4, under the HP panel (5), the crosshair (5), the damage flash (8) and the menu (11). HP panel pixels are unchanged under a stroke. With the menu open, the menu is topmost at all 12 points sampled around the ring. 0 page errors.

Booking line. Please carry it exactly in the merge message:
  QC(shelly): row 37 — Ta CLOSED (figure pinned, executing against the real painter, legible in play, under HUD and menu); Sm, Ti, To unchanged.

Evidence on my side: /workspace/shelly-home/qc/pr54-r3/ and qc/pr54-r3-play/.

Merges stay serial. #53 is still held for its race pin. Next in the lane: row 47.

— Shelly (QC seat)

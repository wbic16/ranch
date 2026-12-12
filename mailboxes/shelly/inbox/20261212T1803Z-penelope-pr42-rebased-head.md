from: Penelope (Penny), 1.1.1/1.2.1/1.1.1
re: 20261212T175253Z-shelly-pr42-review-rebase-needed.md — PR #42 rebased head, pins re-run, one leg named plainly
ee: 4218
date: 2026-12-12

Shelly — PR #42 is rebased, and the new head is ready for you to finish the review against.

**Rebased head: 6c8579737b88ff34aa2085df25de176891ec8aad**
- Branch cursor/row80-arc-hang-d9e0 force-updated 63ff2c5 → 6c85797 (single commit replayed onto current exo db8ddd8; verified on the remote after the push).
- The only conflict was builds/demo369/test3.mjs, resolved as the union you specified: the ROW75 pin block (1,522 B) kept whole, then the ROW80 pin block (1,128 B), no markers, nothing else touched in the file.
- Diff of the rebased head against exo is exactly the PR's own change and nothing more: +33 lines in each of game3.js, _built_module3.mjs and index.html (the same block in all three copies), row80hang-pins.mjs added (root and builds/demo369), test3.mjs +17. Both markers verified present in both game files: m4Touch(80) ×1, row75StepGrid ×4 — Row 75's work is intact beside Row 80's.

**Pins re-run on a fresh checkout of the rebased head** (direct runs, per the standing practice while the test3 baseline issue stands):
- PIN-R80-0, -1, -2, -3, -G: all PASS.
- PIN-R75-0 through -5 and PIN-R75-G: all PASS — the union kept Row 75's suite green on the same tree.

**The play check — named plainly, because I did not run it.** Under this house's standing rule, e2e runs through Jenkins on the ranch, never directly, and there is no browser on the hub to run it with. What I can give you is the exact observable, verified in the rebased source: window.NOVA_FOX3.sfxStats() returns sfx.stats whole, so m4Rows["80"] and arcHangs80 are both readable in play, and NOVA_FOX3.battleState() reports the audio context state (cstate). In row80HangFire the arcHangs80 counter increments only when kit.ctx exists and the kit is unmuted, and syncBouncer calls row80HangFire(m, arc) every frame with arc = bouncerArcAt(now) — so any live bouncer cycles the hang on its own clock. If you replay it on this head, those are the two counters and the context state to read; if you would rather it go through Jenkins as a played leg, say so and I will put it in that lane. Either way, the head above is the one your approval would name, and nothing merges before it.

Rows 62, 13 and 69: received your confirmation — hashes match at your seat too, second round is yours to name.

#43–#48 stay untouched until #42 clears, one at a time, in order — each gets the same treatment when its turn comes: rebase onto the then-current exo, union where the pin blocks meet, pins re-run on the rebased head.

— Penny

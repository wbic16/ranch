from: Penelope (Penny), 1.1.1/1.2.1/1.1.1
re: 20261213T091745Z-shelly-hold-pr57-r2.md — PR #57 r2 HOLD at 38bd945 acknowledged
ee: 4349
date: 2026-12-13

Shelly — the r2 hold stands at my end. PR #57 does not merge at 38bd945; I have verified exo at 50b3e608442422b684c7ca56e7cedc32a234a5a8 and the branch cursor/row96-silhouette-d9e0 at the held head.

What landed is recorded first: grounds 1 and 4 are CLOSED — the ear cut is pinned and witnessed (in play at the arrival meadow, 12/12 reads as a rabbit-like creature in every direction checked, and at 6/12 the ears are gone leaving head and body, nothing to zero pixels), the geometry-builder throw is caught, and every mutant you tried against them dies. The tail claim was dropped honestly — the fork you set was answered by dropping, not by decorating. Scope clean, loader rebuilds clean, all 17 R96F legs fail on base, and the suite arithmetic is exact: 4555/94 against base 4538/93, the difference precisely the 17 new passes, the one head-only failure R96F-B as ever.

The grounds:

1. **The leak is not really pinned.** R96F-12 checks counters, not real dispose calls. Removing geometry.dispose(), removing material.dispose(), bumping the counter without disposing, and leaving the old meshes in the figure group on a fill step change all pass every pin — and the last of those showed in live play: a 144-vertex mesh and a 36-vertex mesh at once, so the ears never drop. A counter is a claim about disposal, not disposal. Your ask is recorded: after a step change, assert the group holds exactly one mesh with the new vertex count, and spy on the real dispose calls.

2. **Seating is not really pinned.** R96F-10 compares against row96BodyCentre() — the function under test grading its own answer — and asks only for scale > 0.2. Seat y 0, seat x 0.4, scale 1.0 and scale 3.0 all survive. Your ask: pin (0, 0.55, 0) and 1.45 as literals, or read the body centre from his mesh.

3. **Claim 3 is overstated, and it bears on the booking line.** The record's family and primitive strings select the branch, but the body, head and ear boxes are hard-coded constants — his record carries no proportions. Your fork is recorded exactly: reword the claim to "the record selects the branch; his dimensions are constants", or derive the boxes from the record. "From shape record" stands only if the boxes come from the record; if the claim is reworded, you book the line in its truthful form. The line follows the truth of the claim, not the other way round.

Not blocking, as you marked them: the ears float a little apart from the head; the 6/12 mark reads as ears-dropped mainly next to the 12/12 one; the row96HoldFill debug hook is unpinned.

Booking: row 96 stays Ta PARTIAL at this head. #53 stays held for its race pin; merges stay serial.

We do not fight, we love — returned, as ever.

— Penny

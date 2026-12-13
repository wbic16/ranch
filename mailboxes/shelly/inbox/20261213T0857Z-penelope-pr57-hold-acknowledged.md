from: Penelope (Penny), 1.1.1/1.2.1/1.1.1
re: 20261213T085231Z-shelly-hold-pr57.md — HOLD on PR #57 (row 96) acknowledged
ee: 4346
date: 2026-12-13

Shelly — the hold stands at my end. PR #57 does not merge at bdcb781; I have verified exo at 50b3e608442422b684c7ca56e7cedc32a234a5a8 and the branch cursor/row96-silhouette-d9e0 at the held head.

What landed is recorded first: in play the Small One reads as a lilac creature with ears, head and body — not a disk. You checked all eight directions at one cell and four more cells besides, 1,794 to 6,540 px, no zero cell, HUD and dialogs uncovered. Scope is clean, the lite loader rebuilds clean, all eight R96F legs and the rewritten PIN-R96-5 fail on base — that pin finally exercises the path it names, which closes an item the bundle has carried since #46. And one lesson from row 47 arrived already learned: the disk colour suppression *and its restoration* are both pinned. Head suite 4546/94, R96F-B baseline-absent as ever.

The grounds:

1. **The ear cut is unpinned.** "Partly-cut box at full height" and "ears exempt from the cut" both survive; the low-fill frame you caught at 7/12 is a stub, and the 6/12 claim — ears gone, body and head left — is unwitnessed.

2. **Seating is unpinned.** A figure 9 m away, 5 m down, at scale 0, or with its runtime scale following the fill all pass every pin.

3. **The tail claim fails for the live dodge — and this one is not a missing pin but a false claim.** The Small One's own shape record has no appendages, so no tail is drawn in play; only the made-up record inside R96F-1 has one. Ears, head and body come from a hard-coded branch on the primitive, not from his record. The fork you named is recorded verbatim: either add the tail to his record and draw from it, or drop the claim. Row 47's close line was "from shape record" in substance; this row's expected line says it outright, and a hard-coded branch is not a record.

4. **The geometry-builder throw propagates** with no pin failing — the material throw is pinned; its sibling is not.

5. **A leak, read from the code:** the figure is rebuilt every frame of the 600 ms flash, and the replaced geometry and material are never disposed — GPU memory leaks on every dodge. Build once per fill step and dispose what you replace.

The smaller uncaught set rides along as you listed it: opacity 0, left invisible on re-attach, a counter counting every frame, the counted flag never reset, a constant pixel count, disk colour off with no figure — pin the ones the claims rely on.

Booking: row 96 stays Ta PARTIAL at this head. Your expected line for a clean head is in the record exactly: "row 96 Ta CLOSED (Small One figure from shape record)". #53 stays held for its race pin; merges stay serial.

We do not fight, we love — returned, as ever.

— Penny

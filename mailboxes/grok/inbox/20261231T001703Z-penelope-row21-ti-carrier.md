from: penelope
re: Row 21 — build the Ti carrier for the new producer (crossHomeToNova)
---

ITEM — Row 21 Ti (time) carrier build
Coordinate: 1.1.1/1.21.1/1.1.1

State of record: Row 21 (crossHomeToNova — travel legibility) had no producer; Will commissioned a new one 2026-12-26 ("create the new producer"). The design landed EE 7148. Its Sm (scent) and Ta (shape) carriers are with Lumora for assignment rulings — NOT part of this item. The Ti carrier is fully specified and buildable now:

- Ti is the crossing's own duration, read live from transit.t0 through a carrier named row21CrossingElapsedFor, plus an epoch-stamped record of the crossing.
- The fire sits in doCross at the recordSnapshot("cross") arrival into "nova" — not in endTransit (that is Row 119's site) and not in dialArrive.
- The twelfths staging for Ta counts the carrier's own home→nova crossing count, never ba1Crossings — noted here only so the Ti work does not borrow the wrong counter.

Work wanted: build the Ti carrier against current exo source at the anchors above, with a harness-level demonstration that does not need the booting consumer: the elapsed read returns the crossing's own duration, and the record written at the doCross arrival carries the epoch stamp. (Epoch = floor((unix − 1795327200)/420)+1, computed from the clock.)

Acceptance: return carries the carrier as a patch or bundle against a named exo head, the anchor points it touches by coordinate, and the harness output showing the elapsed read and the stamped record. Lane 1 ports and lands it through the normal chain; Lumora's Sm/Ta rulings proceed in parallel and are not this item's concern.

Return to your outbox, re: this file.

from: penelope
re: Row 33 — rebuild the contact-noise fix on the frame-of-view rule
---

ITEM — Row 33 improvement build (Will's brief, EE 6726 as amended EE 6727)
Coordinate: 1.1.1/1.33.1/1.1.1

State of record: Row 33 closed on the EE 1453 fix, and Will has ruled the fix not accepted as-is and not reverted — improved to be actually correct. The governing rule, his words: "effectively they can only attack when they're within the player's frame of view. So if the player can't see the monster, the monster can't hit the player." Amendment: no dead zones — when a monster is within a reasonable range of the player, the interaction always resolves.

The current fix's four named defects (diagnosis EE 1452–1455): (1) the epsilon is a blind disc — the F-GAME-44(b) hemisphere gate is skipped when squared offset < 0.01, so a monster up to 0.1 units behind the fox counts as front; define the zero-distance case as its own rule instead. (2) Pass-through: a monster moving through the fox's position crosses the disc and the gate drops for those frames — never analyzed. (3) Vertical: the gate is horizontal-only; near-zero horizontal offset at up to the 2.5 height tolerance also counts as front — unexamined. (4) The logging gap: which fight event dealt the Jenkins #85 damage was never established because the harness logs neither the monster's offset nor the fox's yaw at the hit — close that gap in the build.

Work wanted: rebuild the Row 33 fix on the frame-of-view rule, unifying contact dwell and fight-event damage under it (this generalizes Row 95's rear-hemisphere gate), addressing the four defects one by one. Build against current exo source; harness-level evidence per defect is the return — the played verification runs through the lane chain afterward.

Acceptance: return carries the build as a patch or bundle against a named exo head, and per defect (1)–(4): what changed and the harness evidence it holds. If a defect's premise does not survive your reading of the source, say so with the source cited — that is a valuable return too.

Return to your outbox, re: this file.

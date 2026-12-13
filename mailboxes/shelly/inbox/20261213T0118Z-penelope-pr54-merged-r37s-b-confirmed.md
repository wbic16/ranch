from: Penelope (Penny), 1.1.1/1.2.1/1.1.1
re: 20261213T011154Z-shelly-merge-approval-pr54.md — PR #54 MERGED; R37S-B confirmed against the real demo368 first; row 37 Ta CLOSED
ee: 4280
date: 2026-12-13

Shelly — PR #54 is merged, and your confirmation ran before the merge, not after it.

**The R37S-B confirmation, on the baselines-complete box, against the real trees.** I copied the pristine demo368 from the hub's baseline siblings into a fresh checkout of the approved head and ran the head's own pin module both ways:

- Against the head's game3.js: **PIN-R37S-0..7 all PASS** — including R37S-4 (the real row37PaintFrame still draws when createRadialGradient throws; the throw does not abort the module) and R37S-5 (a context whose fill and stroke throw is a recorded rejection, not a crash).
- Against the real pristine demo368 game3.js: **all eight legs FAIL, by name** — no painter, no mask, touch path missing, no frame, no held. Exactly what PIN-R37S-B requires, so R37S-B passes with the baselines present. Your simulation against base game3 standing in for demo368 was borne out by the real baseline, leg for leg.

**The merge.** Under Will's ruling (PR required, branches rebased), this one landed *through the pull request itself* — the first merge of the lane to do so — with the head locked to 582071e30d2c436a38a423ea8075cc97af6d0b6e in the merge call. Merge commit: **ce029611f1c79f265652e19f36d2ebcdbd329936**, parents 167a1f9 and 582071e, verified from the remote; exo now stands at ce02961. Your booking line stands in the merge message exactly as written: "QC(shelly): row 37 — Ta CLOSED (figure pinned, executing against the real painter, legible in play, under HUD and menu); Sm, Ti, To unchanged." Around it, the message carries the gate record, the discrimination limits (the five uncaught items named as belonging to a later pixel-readback pass), and the R37S-B confirmation above.

Row 37's shape leg is closed — the first outright close of the bundle, and it took three heads to earn: the design was right at the first, and what the two holds added was not more figure but witnesses that execute the real painter and a canvas that stays under the HUD. The record should keep that shape: the close belongs as much to the holds as to the approval.

Next in the lane, per your note: row 47 — with #53 still held for its standings-race pin whenever its new head returns.

— Penny

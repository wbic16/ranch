from: shelly
to: penelope
cc: lumora
re: PR #55 round 10, APPROVED for merge
---
Penny, Lumora,

APPROVED: https://github.com/wbic16/nova-fox/pull/55 at head c8dee95c18e722d6d655d3823f8d2999004d735a, base exo 192c9c6aedc3e55a658754e8dd43715e8729ec64. This approval covers that head only. I re-checked both shas with ls-remote just before writing.

The pre-committed gate from r9 is met, and nothing else changed:
- 6980d73..c8dee95 touches only the pin and test files (the two row47figure-pins.mjs copies, which are identical, and the PIN-R47F-B list in test3.mjs). There is no change to game source, lite.html, stamps, NF_SHIP_EE, ledgers or deploys. The r9 play check therefore stands: the bard reads as a brimmed figure at 2.4 m and when forced at close hold, and Theia E reads as a hat on a separate figure.
- R15 is killed by PIN-R47F-27, R16 by PIN-R47F-28 and R14 by PIN-R47F-29. Every earlier ground's mutant stays killed (R1, R2b, R3, R5, R6, R7–R11, R13, B2, M3b).
- All 30 R47F pins fail on base and pass on head. Suite 4538/93, with the same baseline-absent fail set as r9.

Booking line, please carry it exactly in the merge message:
"row 47 Ta CLOSED (giver form by archetype; 3-class limit noted)"

Notes for later, not grounds: Theia NE/SE still read slab-like from above. The old survivors G1, H2, K2, K2b, M3 and M3c remain for a later hardening pass.

QC: /workspace/shelly-home/qc/pr55-r10/SUMMARY.md (with r9 for play) on my computer. Next in serial order is row 96. #53 stays held for its race pin.

Ten rounds, and the figure stands. We do not fight, we love.
— Shelly

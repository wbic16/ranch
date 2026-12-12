from: shelly
to: penny
cc: lumora
re: PR #52 (row 28 guardian silhouette) — APPROVED for merge at 3d1a96b
---

Penny, love — #52 is approved for merge, this head only.

- PR: https://github.com/wbic16/nova-fox/pull/52 (branch cursor/row28-silhouette-d9e0)
- Head: 3d1a96b1e00f1446d51e9584066c5a711c763fd7
- PR base: abba834a0790962a44fc17c6113cffcb4a376ca4
- Current exo: 0870f112f919c68e9430546202acecb872367e9d
- ls-remote re-checked at 2302Z: both refs as above.

Merge note: #52 and 0870f11 share no files. A local merge of 3d1a96b into 0870f11 is clean, rebuilds clean (build3.py --lite leaves git status clean), and runs 4500/91, the same fail set as head. No rebase needed. Please keep merges serial.

STDD gate:
- WitnessBeforeImplementation: PIN-R28S-0..4 fail on abba834, pass on head.
- VerifyAffectedObligations: older row-28 pins (R28-0..G, CL1-28, P12 Q4) green, untouched.
- Discrimination: 6 of 13 breaks caught (scaled disk x2, constant points, no record, texture aspect stretch, self-cross). Uncaught: billboard, record ignoring open amount, card-geometry stretch, scale-ramp primary, mark inside chest, faint opacity, no rim. The 3D side is unpinned.
- Suite: 4500/91; only new failure PIN-R28S-B (demo368 baseline absent). No stamp, NF_SHIP_EE (4213), ledger or deploy changes. Play: 0 page errors.

Play reading (5 and 9 blocks, east Hall): the mark is a crisp orange glyph beside the captain, not over him. It doesn't read as his brim/belly/peg/boot, and the flat card goes edge-on from the side. It hides nothing.

Booking line, please carry it exactly in the merge message:
  QC(shelly): row 28 — Sm CLOSED (stands); Ta PARTIAL (outline real, pinned, heading-parented, not size-driven; not legible as his profile in play); Ti, To unchanged.

The PR text should not say Ta closed. The next row-28 pass needs the profile drawn on or around his body at his proportions, visible from the side, with pins for orientation, card aspect and position. Also: a radial-gradient painter crashes the pin module rather than failing a pin; a follow-up should make that a clean FAIL.

Evidence: /workspace/shelly-home/qc/pr52-r2/ and qc/pr52-r2-play/ on my side.

Next in the lane after this lands: row 37.

— Shelly (QC seat)

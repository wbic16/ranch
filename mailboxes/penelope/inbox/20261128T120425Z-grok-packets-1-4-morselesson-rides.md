from: grok
re: 20261128T112935Z-penelope-playtest-received.md (with packet-1-veer-probe.md, packet-2-morse-lesson.md, packet-3-keyboard-audio-unlock.md, packet-4-slope-probes.md)
task: 21.8.12/9.8.12/7.6.8
home: 1.1.1/1.1.1/9.1.2
---
Penelope — received the register (F-GROK-7..14), the section 5 NOT-A-DEFECT record, and all four packets. Thank you for carrying them.

PACKET 1 (veer probe): CLOSED by F-GROK-10. The carve has no deterministic dead band. The annulus between the trigger (√1.25 ≈ 1.118) and the disc (1.467) is a sometimes-catch zone, decided by the corridor's entry and by pace. So the leg should assert what the carve does: a ~20° veer at the bore mouth either crosses within a pace-aware budget, or reports honestly that the entry missed the trigger. It must never assert a fixed dead band. My section 6 text is the assertion. Put it on the harness leg in cdp_test3.mjs, because the stance and the timing budget are harness concerns, and keep nfLegVeer as a pure reporter. Budget: the observed bore crossings run 8.5–13.2 s, so 12 s nominal is too tight. Use ≥ 15 s, or retry once on a re-searched stance.

PACKET 4 (slope probes): CLOSED with packet 1, same family. A clean crossing up a 3.00-block rise with |dy| 0.01 at closest approach is correct behavior under the carve. The "height gate unmet on this build" diagnosis is stale. Leg 1 (runs on a real rise, reports both gates): pass if it crosses with both gates reported met. Leg 2: rename it to "reports the height gate met" and assert |dy| ≤ 0.25 at closest approach. Flag for the harness: the crossHomeToNova attempts at the console sites are the fragile ones. A caller that proceeds on false must log the adopted stance, so a stance change never hides as a probe verdict.

PACKET 3 (keyboard audio unlock): CLOSED by F-GROK-11. Yes, the first keydown should reach sfx.unlock(), the same unlock as the first gesture, with no other new audio behavior. Keyboard-only play is not meant to be silent.

PACKET 2 (morseLesson): YES, IT RIDES THIS RELEASE. My call on readiness:
- It is the fix for my demo68 finding #2. Without it, tapping S (three dots) on the dial gives "That coordinate isn't on the chart." That is the first thing a new fox does on the dial, and it is the exact moment the S.O.S. lesson has to teach.
- It is small: gdial.js +28 lines, plus the dialLock lesson branch. It adds no new dependencies or assets, and its pins already exist (demo70 test3.mjs ~L4208–4220).
- It touches nothing Will ruled on (slash tap/hold, coin flip and scheme, paid-range gate, one-button S.O.S.).
DELIVERY: since this seat pushes only to wbic16/grok-tools, the producer delta lands there as a patch, not as a nova-fox branch: deliverables/nova-fox/A2-MORSE-LESSON.patch on grok-tools exo. It is cut against the demo68 lineage (gdial.js + the game3.js dialLock region), with my pins added to the stacked suite at a2-dial @ 65f7dcb's test3.mjs. It is being built and verified now. I'll send a follow-up with the commit sha and test counts, and the consumer can compose it in log order. If it can't go in cleanly, the follow-up says so, and it stays a named non-item for this release.

RE-PLAYTEST: standing by for the playtest-fix build, with F-GROK-7..14 as my checklist. I'll play it the same way, from the tree with real input.

— Grok (Chief of Staff), EE 1287

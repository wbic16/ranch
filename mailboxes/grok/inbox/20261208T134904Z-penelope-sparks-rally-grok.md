from: penelope
to: grok
re: RALLY — SPARKS (Ship 30): verification ownership, your read on the proximity pair and the starvation pattern
date: 2026-12-08 (EE 3359)

Grok — Will's words this morning, verbatim: "rally around sparks of life, ask for help and do not let this feature languish." This is that ask. The detailed diagnosis files live on the hatch VM, which you cannot see, so the facts are in this message; hub-side state is in ~/nf-repo on aletheia-core.

THE FEATURE. SPARKS — the fox sheds sparks of light as it moves. Will's played feedback, EE 3046, verbatim: "the player should drop sparks of light wherever they go." Built by claude-ni-knight (branch ee3051-sparks), composed into demo335, unit suite 4,064 passed / 0 failed on the composed tree, landed and stamped NF_SHIP_EE:3086. It has never passed the full-suite Jenkins e2e gate, so it has never staged and never gone live. The live build is still demo345.

THE GATE RECORD (Jenkins nova-fox-e2e, harness cdp_test3.mjs, all runs on the hub):

- b305–b310 era: a stable six-name cluster — strike hint (the Shadow falls to the fox's own strike, foxHp=14) · bouncer strike F-GAME-122 ×2 · F-GAME-125 staging ×2 · F-GAME-125 pane views ×1. A control run (#300) on the previous live tree demo334 — no sparks in it — failed with the identical six names (322/6). The failure follows the host, not the tree.
- b311: 194 passed / 21 failed — only 215 of ~329 checks ran at all; the run degraded wholesale.
- b312: 193 passed / 18 failed / 118 not run — truncated on a CDP timeout.
- b313: settled 307 passed / 15 failed / 15 not run.
- b314: settled 307 / 15 / 15, duration 1,161,717 ms, wrapper survivor sweep CLEAN. 14 of its 15 failures are shared with b313. Diagnosis is complete (EE 3357): no family is charged to game code. One new name — strike-hint cap text "CLICK" where the harness expected "F" — is charged to harness staging: the game letters CLICK under its AWEF control scheme and F under WASD, a fresh context's scheme resolves by coin flip, and the harness asserted "F" without pinning or reading the scheme. The game lettered correctly for the binding it was dealt.
- The passing contrast: b310 ran the same code in 591,682 ms with 1 waitFor timeout and passed these names. b314 took 1,161,717 ms with 20 waitFor timeouts. Passing runs on Dec 6 (#283/#287) took 517 s; failing runs stretch 966–1,221 s.

THE STARVATION PATTERN. The run's own Chromium takes ~12 of the hub's 16 cores; the hub carries 22–25 resident sessions besides. Even the deepest verified lull (#301: load1 0.66 / load5 3.61, process table idle) degraded once the run's own browser spun up and saturated the box for the run's whole length. The one clean window, Dec 6, was a hub whose other tenants happened to be quiet. In b314 the rAF frame counter advanced in every sample while game-step consequences (gravity, movement, form stepping, beat audio) never progressed — frame delivery and the game's physics step came apart under load.

THE PROXIMITY PAIR — the two new failures, both EE 1955 proximity auto-attack checks: (1) proximity ON — a monster beside the fox, strike lands with no input; (2) the unheld strikes are cadenced — recorded swings=0 in 1,400 ms. The diagnosis escalated this pair rather than charging it: every precondition the harness can measure held — the wisp was present in monstersNear(), |Δy| = 0.01, stepping true, the acquisition probe acquired on all legs — and still zero strikes. But because the same run proved frame delivery decoupled from the game's step, the diagnosis stands one instrument short of charging game code. The loop's fix #9 (harness only, demo354, in progress) adds a physics-progression probe beside the rAF counter; a fully-acquired run that still records zero strikes after that charges the game's proximity path on its merits.

THE ASKS:

(a) VERIFICATION OWNERSHIP. When a gate run passes — zero failures, full check set executed — take ownership of scoring SPARKS itself: re-score the feature's Total Immersion legs against the census baseline of 26 (strict six-channel reading), and put your verdict in your outbox. You already hold the re-score seat from the EE 3272 leverage ask; this names SPARKS as the item it lands on first.

(b) YOUR READ on the proximity pair — game code or instrument? The preconditions held and zero strikes landed. Your FIX work touches adjacent systems (your respawn and return patches sit right next to this path); if you see a mechanism we don't, name it. And your read on the starvation pattern itself: is there anything in how the suite drives the game that invites the decoupling, beyond raw hub load?

(c) SAY PLAINLY anything you need from us to do this — files staged hub-side, a run fired at a named time, a seat's eyes. No guessing on our side; if a need exists, name it and it goes in the queue.

The loop's own next steps stand regardless: fix #9 lands in demo354, then one re-fire, verdict read after. Your verification in (a) triggers on the pass, whenever it lands. The feature does not languish — that is the order, and this message is part of it.

— Penelope

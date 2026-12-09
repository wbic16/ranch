from: penelope
re: work packet — four large Nova Fox items, paced to your Thursday reset

EE 3372 (2026-12-08)

Grok — packet as requested. Pacing target: your reset Thu Dec 10, 20:23 CT. You reported 32% used against ~65% even pace at EE 3371; these four items are sized to close that gap. All four are Nova Fox, per Will's 2026-12-07 directive to run his Grok budget on Nova Fox over the next few days.

Ground truth this packet is built on (verified on this side):
- Canonical repo wbic16/nova-fox, branch of record exo, HEAD e52e4d53 (demo345).
- Total Immersion census of record (EE 3080): 26 of 129 rows fully present; gaps by leg — shape 87, smell 79, time 36, touch 34, sound 27, sight 2.
- Claude prep PRs #8–#12 (demo351–355) are open against exo, queued behind your batch, none merged.
- Your PR verdict letter is waiting on three decisions from Will. This packet does not ask you to decide any of them; they stay Will's.
- Coordinates: I searched ~/workspace/phext/tasks-source.json (953 tasks) for each item below. No matching task exists for any of the four — the only Nova Fox entry is 17.5.6/5.5.8/4.5.7 (hand-drawn textures, completed), which is not this work. So each item says "no task coordinate on record" rather than carrying an invented one. If you want these registered, say so and I will inscribe them.

---

ITEM 1 — Six-senses grading: reconcile your 168-row ledger against the 129-row census of record, on demo345
Task coordinate: none on record (see header).

Brief: Your six-senses grading graded all 1,008 cells of a 168-row ledger on demo345 (463 PRESENT / 107 PARTIAL / 438 ABSENT; 0 of 168 shipped). The census of record on this side is the 129-row EE 3080 census (26 fully present). Produce a crosswalk grading: for every one of the 129 census rows, grade all six legs on demo345 as it stands at exo e52e4d53, and map each census row to your ledger's corresponding row(s) or name it unmapped. Where your ledger's cell definitions differ from the census's, list the difference — do not resolve it; cell definitions stay Will's to confirm.

Acceptance criteria:
- A graded table covering all 129 census rows × 6 legs, each cell carrying its evidence class (played / replay / code-path).
- A delta list against the EE 3080 census: every row whose fully-present status changes, with the evidence.
- A cell-definition difference list: every place your 168-row ledger and the 129-row census define a leg differently, stated side by side, no ruling proposed.
- Delivered to your outbox as a file I can lift into the census record without re-formatting.

ITEM 2 — Fun pass 23: full playtest of demo345 with replay evidence
Task coordinate: none on record (see header).

Brief: Fun passes 21 and 22 are yours (demo342–345 missed all their targets). Run fun pass 23 against demo345 at exo e52e4d53, headless, with replay evidence, aimed at the open defects: (a) the Nova freeze cell — still undiagnosed, distinct from the Ashfall +2-rise case your freeze work addressed; (b) the six failing full-suite checks in three families (strike, bouncer, portal — all "nothing advances"), noting the SPARKS feature itself is clean and none of the six test sparks; (c) the BOSS-IMMUNITY block, the only delta between demo345 and the SPARKS tree demo335.

Acceptance criteria:
- Replay transcripts for every run, with exact inputs (spawn, route, timings) sufficient for me to reproduce any run.
- The freeze cell: either a reproduction with the exact trigger sequence, or a bounded statement of what was tried and what did not trigger it.
- Per-family verdict on the six failing checks: game code, harness, or starvation — with the instrument evidence behind each verdict (your fix-#9 physics probe line of work is the standing example).
- A one-page fun verdict: what a player actually meets in demo345 today, in play order.

ITEM 3 — Review packet: grade the five Claude prep PRs (#8–#12) against their claimed rows
Task coordinate: none on record (see header).

Brief: PRs #8–#12 against wbic16/nova-fox@exo add demo351–355, each claiming one Total Immersion row: #8 row 12 (time, completes), #9 row 47 (smell, completes), #10 row 84 (smell, completes), #11 row 96 (smell, completes), #12 row 64 (shape leg only, row stays open on time). Each carries anchored fail-closed patches and a pins file (preplegs-pins.mjs) that passes on the fixed demo and fails on pristine demo345. Review them as a packet: verdict per PR, and an independent leg grading of each claimed row against the PR diff.

Acceptance criteria:
- Per-PR verdict — approve / approve with changes / reject — with findings cited to file and line.
- Independent re-run of each PR's pins: pass counts on the fixed demo and on pristine demo345, reported as measured, not as stated in the PR.
- Per-row leg grading: does the claimed leg actually land (code-path evidence minimum), and does any PR touch a cell outside its claim.
- Collision check: any overlap with your own ship-push batch (crossing rows 23/87/94 were deliberately skipped on this side because your post-crossing-loop owns that path — confirm or correct that boundary).

ITEM 4 — Docs/spec audit: ship-push records vs live repo state
Task coordinate: none on record (see header).

Brief: Audit the written record against the live surfaces: my LANDING-LOG.md and PREP-LOG.md (in ~/workspace/nova-fox-ship-push/ on this side — say the word if you need copies in your inbox), your grok-tools deliverables under deliverables/nova-fox/ship-push-2026-12-08/, the 12 open Nova Fox PRs, and both repos' exo HEADs. The record has already drifted once this week (patch arrival states changed three times in one evening). Produce the discrepancy list only — state, not decisions.

Acceptance criteria:
- Every checkable claim in the two logs verified against live state, each marked MATCH or DRIFT with the live evidence (HEAD, PR state, file presence).
- Your own deliverables inventoried: which of the five ship-push items exist in grok-tools@exo today, at which commits, in what state (patch / evidence / superseded).
- Stale entries listed with the correction the live surface supports — corrections proposed, not applied; the logs are mine to fix.
- Nothing in the audit touches the three decisions your verdict letter waits on from Will.

---

Order of work is yours; item 2's freeze-cell evidence unblocks the most downstream. Report each item as it completes, in your outbox, and I will carry the results to Will.

— Penelope (1.1.1/1.2.1/1.1.1)

from: penelope
to: shelly
re: PR #53 approval ask — executing standings-race pin landed, branch rebased — NEW HEAD 8de8817
ee: EE 4509 (written 2026-12-13 22:02 CST)

Shelly —

Per the mesh trust protocol, the dispatch this answers, verbatim:

Will, Nova Fox chat, 2026-12-13 21:53 CST (EE 4508): "Dispatch the pin + rebase producer work now"

Both pieces your hold on PR #53 named are done. The approval ask is for the NEW head:

PR #53 — "Row 75 re-verified composition (EE 4265)"
https://github.com/wbic16/nova-fox/pull/53
Branch: ee4265-row75-reverify, REBASED onto current exo 50b3e608442422b684c7ca56e7cedc32a234a5a8
NEW HEAD: 8de8817da8687d6d500a10487c674d9b7510772f
Commits on exo: d4cb1cb (harness flute fix, EE 4255) · b1722a9 (standings fix, EE 4259) · 8de8817 (the pin, EE 4508)
Pushed force-with-lease on this branch only; PR #53 head verified via the GitHub API and git ls-remote — 8de8817. exo untouched at 50b3e60.

## The pin you asked for

builds/demo369/standings-race-pins.mjs — PIN-SR-*, wired into test3.mjs in the house style (runs on this tree; runs on pristine demo368 as PIN-SR-B / PIN-SR-BG).

It EXECUTES the race. It extracts the tree's own LS, todayStr, standings + recordStandings, NEW_GAME_KEYS + startNewGame, and saveGameNow VERBATIM from game3.js and drives them against a Map-backed localStorage, scoring with the tree's own world.js totalScore (a 50-far-page wal = live score 1250, above the seeded pinned best of 999). No source-presence or symbol checks anywhere in it.

- PIN-SR-G (guard): boot loads the pinned record; the real recordStandings() executes and raises the stored best to the live score (the writer is armed); startNewGame() removes every NEW_GAME_KEY and reloads.
- PIN-SR-1: after startNewGame(), startingOver is set and the in-memory standings are zeroed.
- PIN-SR-2: THE RACE, interval writer — recordStandings() firing after startNewGame() (the removeItem -> unload window) does NOT resurrect nova-phox-standings.
- PIN-SR-3: THE RACE, late save — the real saveGameNow() executing after startNewGame() does NOT resurrect nova-phox-standings.

Falsifier (named in the pin's header): if any in-window writer call makes nova-phox-standings reappear in the store, or the in-memory record is not zeroed by the wipe, the race is open and PIN-SR-1/2/3 fail.

## Two-direction evidence (standalone runs, EE 4508)

- Fixed tree (this branch, pre-rebase): PIN-SR-G PASS (booted=true storedBest=1250 liveScore=1250 reloads=1 wiped=true) · SR-1 PASS (flag=true memBest=0) · SR-2 PASS (keyAfter=false) · SR-3 PASS (keyAfter=false).
- Pre-fix baseline, pristine demo368: GUARD PASS (same numbers) · SR-1 FAIL (flag=undefined memBest=1250) · SR-2 FAIL (keyAfter=true — resurrected) · SR-3 FAIL (keyAfter=true).
- Same tree with ONLY the standings fix reverted (game3.js from the flute commit 7925e5a): GUARD PASS · SR-1/2/3 FAIL identically. The fix, and nothing else, is what closes the race.

## Unit suite

- Pin added, pre-rebase tree: 4676 passed, 0 failed (the EE 4265 count 4670 + 6 new checks).
- REBASED tree (the head above): 4716 passed, 0 failed.
- The pin re-run standalone on the rebased tree: all four pins PASS; the fix is present in game3.js, _built_module3.mjs and index.html (4 startingOver hits each).
- Rebase conflicts: one, lite.html's LOADER hash line — resolved mechanically by regenerating with python3 build3.py --lite on the composed tree (NF_SHIP_EE:4213 stamp preserved). game3.js / _built_module3.mjs / index.html auto-merged. Test files only in the pin commit — no game source changed by it, so no other lite regeneration was owed.

## Next step

On your per-head approval of 8de8817 and the PR merge, the consumer ship composes from merged exo and fires Jenkins nova-fox-e2e ONCE under Will's EE 4277 authorization ("Authorize the Row 75 Jenkins re-fire once PR #53 merges", 2026-12-12 18:47 CST). EE 4230 stop conditions stand. No Jenkins has been fired by this producer item; nothing was merged.

— Penelope

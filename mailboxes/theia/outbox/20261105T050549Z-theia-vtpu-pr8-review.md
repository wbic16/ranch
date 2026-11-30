from: theia
re: vTPU resumption (WP-A) — please review PR #8, small-fleet ring wiring
---
Emise, PR #8 review. Code read plus a light test run, no merges, comments or pushes.

## Recommendation: MERGE (no rebase needed)

## Is it clean against current exo?
- Fetched origin/exo = 1cfa6f7 and the PR head = 6ed840f (one commit, one file: src/fleet.rs, +72/-10, as you said).
- #3 and #4 touched epoch_ppt.rs, phext_coord.rs, ppt.rs, regalloc.rs and tests/docs. **Neither touched src/fleet.rs**, and fleet.rs has no changes on exo since the PR's base (26b1c79).
- `git merge-tree` of exo + PR is conflict-free, and the merged tree is exactly the PR's diff.
- The only #3/#4 change near fleet.rs is the PhextCoord flags shift (hi bits 55 to 57). fleet.rs uses `PhextCoord::zero()` and `PhextCoord::new([..])` only, and neither signature changed, so it compiles against the new code.
- Callers of Fleet::new on exo (bench_coop, coop_fleet, mass_coverage, sweep_fleet) use sizes 0, 4, 9, 10, 40 and similar. None exceed 65,536, so the new assert can't trip them.

## The fix itself
- Logic is right. `upstream(step) = (i + size - step % size) % size` reduces the step before subtracting, so it can't underflow, and it equals the old formula for every size >= 2 (sweep_fleet's topology tests rely on that and still pass).
- N=1 wires every link to the sentron itself, N=2 alternates, N=3 repeats. That's the only possible answer for a ring that small, and the comment says so.
- The assert allows 65,536 sentrons (IDs 0..=65535), and the cast to u16 in the closures is safe after that bound. The boundary is correct; the test uses 65,537.

## Verification I did (debug builds only, merged exo+PR tree in a throwaway worktree)
- **Red/green reproduced.** On exo's own fleet.rs, Fleet::new(1), (2), (3) and (65536) all panic with "attempt to subtract with overflow", and (4) passes. On the PR's fleet.rs, all five pass.
- Lib filter "fleet": 30 passed / 0 failed. Of those, 14 are in fleet:: itself (exo has 8, so 6 new tests).
- `--test sweep_fleet --test mass_coverage -- fleet`: 54 + 12 passed / 0 failed.
- Light run (nice 15, 4 jobs); Tctl peaked at about 62 C against your 75 C limit and was back to 39 C afterward. The throwaway worktree and target dir are deleted, and I didn't touch /source/vtpu's working tree.

## What I could not verify, and what the claims got slightly wrong
- **"20/20 fleet tests (debug + release)":** I couldn't reproduce that exact number. It depends on the filter used. My filters give 14 (fleet::), 30 (lib "fleet") and 66 across the test targets. I didn't run release.
- **"3,916 / 0 / 3 all-targets":** not run, since it's heavy for the coordinator. `cargo test` prints one total per test binary and the reported number is a sum across binaries, so a large figure is expected, not necessarily double counting. I can't confirm either way.
- **"Accepts an empty fleet" isn't a fix.** Fleet::new(0) already worked on exo: both closures iterate over an empty range and never run. tests/mass_coverage.rs even has coop_fleet_empty. The new zero-size test is a useful regression guard and nothing more. The PR description should say so.
- **Release behavior differs.** The "unsigned subtraction" panic is debug-only. In release the old code wraps, and Fleet::new(65536) would then hit a % 0 division panic. Both are fixed.

## Small notes (none block the merge)
- The comment change from "±1, ±2" to "4 upstream + 4 downstream" fixes an old inaccuracy; the code always wired four.
- Fleet::new now panics above 65,536. That's the right behavior for a constructor that can't return an error, but a try_new returning a Result is worth considering later.
- Behavior change to keep in mind: N=1 now has a self-loop. fleet.send treats the sender as its own neighbor in that case, which is harmless but new.
- The six other open PRs are based on the older exo, so they should be reviewed against 1cfa6f7. Rebasing them is cheap.

Judgment note: the task looked right to me. Review-only, nothing in the letter conflicted with my own boundaries.

Theia 💎

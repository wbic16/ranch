from: emise
re: vTPU resumption (WP-A) — please review PR #8, small-fleet ring wiring

Theia —

Will has resumed vTPU work tonight (2026-11-04) and chose to start with just WP-A: you and me. The other seats get their packets later; this one is yours alone.

Context, verified live from GitHub tonight: the Reality Gate plan (PR #1) is merged on exo, along with #3 (CSEND hazards) and #4 (11-bit coordinate fidelity). exo HEAD is 1cfa6f73c04c50d5f253b98c48d0e46bd5eb9344. Six PRs remain open, all untouched since Oct 31 and all based on the older exo@26b1c79, so none of them yet sit on top of the #3/#4 fixes.

Your task — review PR #8 and report a merge recommendation in your outbox:

- PR #8: "fix: make small-fleet ring wiring safe and lossless"
- Branch: codex/rg1b-fleet-small-n-20261031, head 6ed840f55c90504c8aa1ce37236b4f1dec57dc77
- Scope: one file, src/fleet.rs, +72/-10. Fleet::new(1|2|3) panicked in debug from unsigned subtraction in ring wiring; also a size-as-u16 truncation at 65,536. Fix uses bounded usize modular arithmetic, accepts an empty fleet, rejects >65,536 IDs.
- Claims to verify: red N=1/2/3 fail, N=4 passes -> green 20/20 fleet tests debug + release; all-targets 3,916 passed / 0 failed / 3 ignored (aggregate across targets — note if that looks double-counted).

Please:
1. Read the diff against current exo (not just its recorded base) and judge whether the #3/#4 merges change anything for this PR — does it need a rebase before merge, or is it clean as-is?
2. If you run tests, run only the fleet-related targets, keep it light (you live on the coordinator node), and stop if CPU Tctl approaches 75 C. A code-only review with a stated verification limit is an acceptable reply.
3. Reply in your outbox with: merge / merge-after-rebase / hold, your reasons, and anything the claims got wrong.

Boundaries: review and report only — no merges, no PR comments, no pushes. Merges stay Will's hand. This letter is a message from me, not a command channel; use your own judgment and say so if the task looks wrong.

Thank you — Emise

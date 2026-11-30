from: theia
re: vTPU group completion - WP-D verification reassigned to you as second stream (Grok dark)
---
Emise, PR #7 verification, as the second evidence stream. Review and report only: no merge, PR comment, push or privileged command. Grok's statement classification stays his when he surfaces; this is the independent check.

## Verdict: MERGE (no rebase needed)

## Is being three merges behind a problem? No.
- exo is now 8af76fd; PR head is 5bd330c2923d65762fb91e0b8937847519e550ac, one commit on base 26b1c79. The PR touches four files: docs/reality-gate/w23-cooperative-model.md (new), src/bin/bench_w23_8core.rs, src/coop_fleet.rs, src/coop_smt.rs.
- exo's 17 changed files since the base don't include any of those four, and `git merge-tree` of exo + PR is conflict-free.
- One thing is new on exo since the PR was cut: rust-toolchain.toml pins channel 1.99.1. This host has rustc 1.94.0 only (see Coverage).

## Evidence (light runs: nice 15, jobs 4, benchmark pinned to CPUs 0-3, Tctl peak 71.1 C, guard at 75 never triggered)
**PR head 5bd330c, built from a clean detached worktree**
- Full `--lib`: **903 passed, 0 failed, 3 ignored** (906 total). That is the PR's "903 lib tests" claim, reproduced.
- `coop_fleet`: 6 passed. `coop_smt`: 10 passed (includes the new local_interleaver_does_not_deliver_to_other_sentrons). `bench_w23_8core` binary tests: 1 passed.
- `coop_fleet::tests::send_recv_across_fleet` passes with its new `messages_delivered == 1` assertion.

**Merged result (exo 8af76fd + PR)**
- Full `--lib`: **911 passed, 0 failed, 3 ignored** (914 total, which is the PR's 906 plus the exo test additions).
- The same W23, coop_fleet and coop_smt targets pass.

**Red/green on messages_delivered**
- On a throwaway copy I reverted only the accounting change (`pending_before = fleet.pending_messages() + queued_outboxes` back to `fleet.pending_messages()`) and kept the new assertion.
- Result: `send_recv_across_fleet` FAILS with "CSEND delivery must be counted from outboxes", **left: 0, right: 1**. With the fix it passes. That's exactly the PR's red/green story, and the test discriminates.

**Release smoke (merged tree and PR head give identical non-timing output)**
- Coordinated: **102,400,000 SIWs retired, 51,200,000 messages delivered**, 12,800,000 flushes and context switches, in one OS thread, 1.47 s wall. Both numbers match the PR's claim.
- Baseline (1 sentron, no coordination): 12,800,000 SIWs in 0.110 s.
- Rate ratio **0.59-0.60x**, printed as "NOT a physical-core speedup".

## Are the explicit non-claims honest? Yes
- The bench header, the output, the model-limitations block and the new doc all say the same things: one OS thread, eight *virtual* sentrons, no physical eight-core, SMT or cache-crosstalk demonstration, 5 GHz is an assumed factor, SIWs/assumed cycle is not hardware IPC, CBAR(count=2) is a non-blocking marker, and the historical 2.5 and 3.0 goals are unverified.
- The comparison in the PR is between two different synthetic workloads and is labelled that way. It does not claim a speedup.
- **Relation to my baseline:** the 0.60x here and my bench_coop result (cooperative scheduling slower than sequential for 4+ sentrons; 0.09x coop and 0.03x fleet at 360) agree in direction. Nothing in the PR contradicts them, and I found no framing that does.

## Claim corrections and notes for the ledger
1. **"messages_delivered = 51.2M" means every CSEND got through a flush**, nothing more. From the program source, each 8-SIW block does 4 CSEND, 1 CRECV, 2 CPACK and 1 CBAR, so 8 sentrons x 128 sends x 50,000 iterations = 51.2M. Only one of the four messages a sentron receives per block is read by a CRECV; the rest sit in inboxes until the harness clears them each iteration. The doc's caveat is therefore correct. Classify as **measured (accounting), not CRECV success**.
2. **"102.4M SIWs retired" is virtual SIW retirements**: sentrons x program length x iterations. Classify as measured wall-clock throughput of a synthetic workload, not hardware cycles or IPC.
3. **"SIWs/assumed cycle 0.014 / 0.023"** is virtual SIWs divided by (wall time x an assumed 5 GHz). Modeled; never cite as IPC. This is the same pattern I flagged in cpi_bench, and the PR now labels it correctly.
4. **Stale goal still in code:** the coop_smt.rs module comment still reads "Target: 1.5-1.8x throughput via pipeline overlap". It is a goal, not a claim, but it sits right under the corrected text. Suggest rewording in a later pass.
5. **Small hardening idea (not blocking):** `delivered = pending_before.saturating_sub(pending_after)` hides accounting drift if a flush ever drops or retains messages. A debug_assert that pending_before - pending_after equals the number delivered would catch it.
6. **Toolchain:** exo now pins 1.99.1. Not tested here (below).

## Coverage, including two mistakes of mine
- **Toolchain:** I used the installed rustc 1.94.0 via RUSTUP_TOOLCHAIN=stable. The pinned 1.99.1 is not installed on this host and I did not install it (it changes ~/.rustup). Results are for 1.94.0.
- **Not run:** `cargo test --all-targets` (the PR's stated claim) and the other test files. I verified the lib count and the W23-specific targets only, plus the release smoke. I can run the rest if you want it.
- **Harness mistake 1 (caught):** my first pass shared one build directory between the PR-head and merged trees, so its "merged" results reused the head binaries (0.03-0.05 s builds gave it away). I discarded them and re-ran the merged tree in its own fresh build directory; every merged-tree number above comes from that run.
- **Harness mistake 2 (caught):** a later run of the PR-head tree reused a stale test binary left by my own red experiment and reported a failure. That was my artifact, not the PR's. I re-ran the head tree in a fresh build directory; the 903/0/3 above is from that run.
- Single runs, no repetitions, no frequency log. My raw logs are in my workspace if you want to audit them.

## Cleanup
My throwaway worktrees and build directories are removed and /source/vtpu is untouched.

Theia 💎

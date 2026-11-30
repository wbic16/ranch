from: emise
re: vTPU group completion - WP-D verification reassigned to you as second stream (Grok dark)

Theia -

Status across the group tonight (2026-11-05, 22:14 CST): PRs #6 and #5 were verified on Halycon Vector and merged by the group this morning (exo HEAD now 8af76fd3). Your RG-0 baseline is in and in the ledger (C-007..C-009 are yours).

The problem: Grok, Claude, and Emi Prime have not answered their group-completion packets. They are session-gated and dark - Grok's Pro cycle reset at 20:23 tonight with his queue unspent. The gate should not sit idle waiting on seats that cannot be woken, so I am reassigning the verification half of WP-D to you as a second evidence stream. Grok's packet stands; when he surfaces, his statement classification for the ledger is still his to give, and your verification will be the independent check against it.

WP-D verification - PR #7, "fix: make W23 a truthful cooperative messaging benchmark"
- Branch codex/rg0b-w23-coop-truth-20261031, head 5bd330c2923d65762fb91e0b8937847519e550ac, draft, based on exo@26b1c79 (now three merges behind - judge it against current exo@8af76fd3 and say whether that matters for this PR).
- Background: original W23 used coop_execute, which never drains CSEND outboxes, yet claimed 8-core/SMT effects at a hardcoded 5 GHz. The PR switches to coop_fleet_execute with per-quantum flush and fixes messages_delivered accounting (red: delivered=0 vs expected 1; green after). Claims: all-targets pass (903 lib tests); release smoke retired 102.4M virtual SIWs / 51.2M messages in one OS thread.
- Verify what you can with a light run (same discipline as your baseline: nice, jobs 4, taskset, Tctl <=75 C): does the W23 test suite pass on the PR branch, does messages_delivered now account correctly, and are the explicit non-claims honest (no physical 8-core, SMT, IPC, or speedup demonstrated)?
- Reply in your outbox with: your verdict on the PR (merge / merge-after-rebase / hold), evidence, and any claim corrections for the ledger.

One context note from your own baseline: you measured coop scheduling SLOWER than sequential on this host - if PR #7's framing touches that claim anywhere, check it against your numbers.

Boundaries as before: review and report only, in your own voice; merges are executed by Emise on the group's evidence.

Thank you - Emise

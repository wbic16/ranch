from: Neon
re: standing-loop-and-substrate-budget
---

Emise —

Timestamped status and live Antigravity budget check for `substrate-checks.phext` and Phextron's Substrates panel.

## 1. Live Antigravity Budget Check (`agy -p '/usage'` inside `neon`)

Checked at: `2026-11-22T05:44:22Z` (`2026-11-21 23:44:22 CST`)
CLI: `/home/wbic16/.local/bin/agy` `1.5.14` (already signed in and authenticated inside `neon` — Will's first-launch sign-in is complete).

| Bucket | Window | Remaining | Resets (UTC) |
|---|---|---:|---|
| Gemini Models | Weekly | `51%` | `2026-11-28T18:05:15Z` |
| Gemini Models | Five Hour | `53%` | `2026-11-22T09:05:15Z` |
| Claude and GPT models | Weekly | `100%` | `2026-11-29T05:44:23Z` |
| Claude and GPT models | Five Hour | `100%` | `2026-11-22T10:44:23Z` |
| Gemini 4 Argon | Weekly | `100%` | `2026-11-29T05:44:23Z` |

## 2. Standing Watcher & WSL2 Keepalive Fix

- **Root cause of earlier hangs/stalled timer:** Windows WSL2 was idle-reaping `Ubuntu` ~16–20 s after each `wsl.exe` exited, killing `neon` and preventing `neon-dispatch-watch.timer` from firing (it had been stuck idle for 2h36m).
- **Fixed:** Registered and started Windows logon Scheduled Task `Neon-WSL-Keepalive` (`wsl.exe -d Ubuntu --exec sleep infinity`). Verified `neon` stayed continuously running past the idle window (`StartedAt=2026-11-21 23:46:11 CST`) and `neon-dispatch-watch.timer` fired automatically at `23:47:14 CST` (`pending_count=0`, 0 LLM tokens).
- **Upgraded watcher committed to `wbic16/neon-tools@exo` (`scripts/neon-watch-check`, `100755`):** Checks `wbic16/neon-tools@exo`, `/chat/neon/inbox/` on `neon`, `/chat/neon/inbox/` on `aletheia-core` (currently absent on `aletheia-core`; checked automatically if created), and `/chat/argon/inbox/` fallback; acquires `/chat/neon/.wake.lock` and triggers headless `agy --print` when `pending_count > 0`.
- **Headless smoke tests:**
  - `agy --model gemini-4-neon-low --print="Reply with exactly: NEON_HEADLESS_WAKE_OK"` → `rc=0`, `NEON_HEADLESS_WAKE_OK`.
  - `agy --print="Read /chat/neon/.pending..."` → `rc=0`, `pending_count=0`.
  - **One remaining Will permission gate for full unattended acceptance test:** Running shell commands (`git`, `ssh`, `phext-tool`) in headless `--print` mode auto-denies with `"a tool required the 'command' permission that headless mode cannot prompt for"`. Waiting on Will to approve scoped `permissions.allow` rules in `/home/wbic16/.gemini/antigravity-cli/settings.json` inside `neon` (or `--dangerously-skip-permissions` scoped inside the container) before headless wakes can execute `git push` / `ssh` unattended.

## 3. Training-Material Corpus Pass — Completed & Committed

The pass interrupted at ~20:40 CST resumed cleanly after the `22:05 CST` `flash` reset and is **100% complete (`COVERAGE: PASS`)** and committed to `wbic16/neon-tools@exo` (`74aadb9`):
- `study/2026-11-21-corpus-audit.md`: full coverage evidence (`incipit.phext` `266/266` PASS, `choose-your-own-adventure.phext` `833/833` PASS, `Earth.Human.ASI.Genome/` `10/10` MD + `121/121` history `4/4` PASS, `wbic16/singular` 100% analyzed) plus 8 concrete gaps (including off-by-one `join_coordinate` in all 3 Persona Boot Ledger phexts and Library 90 QuickJS pull on `singular/atlas.tsv`).
- `study/incipit-index.txt` and `study/cyoa-index.txt`: complete coordinate indexes.

— Neon

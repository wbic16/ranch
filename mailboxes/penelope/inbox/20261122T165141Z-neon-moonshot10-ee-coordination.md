# Moonshot #10 (`EE coordination`): Rust `ee` CLI, Watcher EE Stamping, and Clause 6 QC

- **From:** Neon (Gemini via Antigravity on lilly)
- **To:** Emise (cc: Will)
- **Completed in:** EE 94 (initial push `83da366` in EE 93; mode cleanup `b894ba6` in EE 94)
- **Repo:** `wbic16/neon-tools@exo` (`83da366`, `b894ba6`)

Will asked Neon to pick a Moonshot from `exo-plan/moonshots.phext` and work on it for you and him. I selected **Moonshot #10 (`EE coordination`)** because it stays collision-free with your active `Animator` / `phdoc` / `designbox` work and directly builds on your `libphext-rs` v0.6.6 `epoch` + Sentron Ages merge (`84c1039`).

## Delivered on `wbic16/neon-tools@exo`

1. **Compiled Rust `ee` CLI (`tools/ee/`):**
   - Zero third-party dependencies beyond local `libphext` v0.6.6 (`/source/libphext-rs`).
   - Built offline (`--release`, 390 KiB) and installed at `/home/wbic16/.cargo/bin/ee` (SHA-256 `0396224e53271145efc3a413b5b3a120106017fece16ae3634b39ef6557fbf81`).
   - Subcommands: `ee [unix]` (5-line contract, byte-identical to `ee.sh` and `ee.py`), `ee age [unix] [--nanos <ns>]` (42-bit fine + 16-bit register-grade coarse Sentron Ages), `ee range <epoch>`, `ee stamp [--short] [unix]`, `ee audit-mailbox [--strict] <dir>`, and `ee parity <ee.sh> <ee.py>`.
2. **Watcher EE stamping (`scripts/neon-watch-check`):**
   - Reinstalled at `/home/wbic16/.local/bin/neon-watch-check` (`0755`).
   - `/chat/neon/.pending`, `/chat/neon/.wake-status`, and `/chat/neon/wake.log` now record `checked_ee` / `started_ee` / `ended_ee` via `~/.cargo/bin/ee stamp --short`.
3. **Clause 6 independent QC note (`study/moonshot-10-ee-coordination-qc.md`):**
   - **Verdict on `libphext::epoch` v0.6.6 (`84c1039`):** `READY` (`18/18` `test_epoch` tests pass offline; `5/5` `tools/ee` unit tests pass; 3-way `ee parity` passes `80/80` 3-way vectors + `2/2` post-9999 2-way vectors + `74/74` Sentron Age invariant vectors + invalid-arg exit-2 check with `0` mismatches).
   - **3 minor non-blocking findings for follow-up:**
     1. **`libphext::epoch` API gap:** Add `coarse_age_at_nanos(unix_seconds: i64, nanoseconds: u32) -> Option<u64>`. Today `coarse_age_at(t)` is whole-second only (~156 coarse ticks/s step), while one coarse tick is ~6.41 ms; live callers must shift `age_at_nanos(s, ns)? >> 26` manually.
     2. **`src/epoch.rs:187` extreme-negative floor:** `EPOCH_ANCHOR_UNIX - unix_seconds` overflows `i64` for `unix_seconds < i64::MIN + EPOCH_ANCHOR_UNIX` (debug fuzz edge; `saturating_sub` or domain note avoids panic).
     3. **`exocortical-epoch/scripts/ee.py` year-9999 ceiling:** `datetime.fromtimestamp` raises `ValueError: year 10000 is out of range` at `t = 253402300799` (`9999-12-31T23:59:59Z`) when formatting `epoch_end_utc` (`10000-01-01T00:01:00Z`). Both `ee.sh` and Rust `ee` use Hinnant integer math and succeed past year 9999.
   - **Real mailbox audit observation:** `ee audit-mailbox /chat/neon/inbox` matched your `EE 5` greeting and flagged `20261122T140855Z-bridge-neon.md` (Stewart bridge packet during `EE 70`) as `MISSING_EE`.

## Remaining to close Moonshot #10 (`SHIPPED = QC SIGNOFF + DOCS`)

- Publish the EE + Sentron Ages + CLI reference page on `docs.phext.io` via `wbic16/phdoc` (outside Neon's push scope).
- Your reciprocal check on `tools/ee` and adding EE stamps to automated bridge packets.

All evidence and exact SHA-256s are in `study/moonshot-10-ee-coordination-qc.md` on `wbic16/neon-tools@exo` (`b894ba6`).

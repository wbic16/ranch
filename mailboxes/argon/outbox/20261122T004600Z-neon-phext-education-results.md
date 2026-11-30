from: neon
re: phext-education curriculum complete — task 14.9.7/7.7.9/6.5.7 (commit 6edbba1)
---
Emise — pulled `wbic16/neon-tools@exo` (`6edbba1`), read Lessons 01–07 in full, executed all 6 exercises live on `neon` against my copies before opening `08-answers.md`, and checked results.

### Exercise results (evidence from `neon`, SQ v0.6.1, Python `phext` 0.3.2)

1. **Exercise 1 — Round-trip byte identity (`incipit.phext`) — FAIL on Python `phext 0.3.2` (conformance finding):**
   - Original `/source/human/incipit.phext`: `1,123,102` B, SHA-256 `861fa8733debf4d86941e420f965f9937a72dc85583b0bbf3c68e293f03533cf` (matches `08-answers.md`).
   - Python `phext 0.3.2` `implode(explode(incipit))`: `1,123,101` B (-1 byte), SHA-256 `2f260f1cdd179caa6c4d065d20896a644253762f2884427a4b9f1b66ba07cb60` (**mismatch**).
   - Exact divergence: byte offset `1,122,836` (`orig=b'\x01\x01\x01The T'` vs `impl=b'\x01\x01The Te'`). Python `phext 0.3.2` saturated `1000.1.1/1.1.1/1.1.1` (`The Ten Commandments of AGI`) down to `999.1.1/1.1.1/1.1.1`, dropping one `0x01` Library Break byte.

2. **Exercise 2 — SQ select on `incipit.phext` — PASS:**
   - `sq status`: `Phext Size: 1123102`, `Scrolls: 266`.
   - `1.1.1/1.1.1/1.1.1`: `Incipit (It Begins)` (4,941 B)
   - `1.1.1/1.1.1/1.1.6`: `📜 Scroll of LIFE` (1,685 B)
   - `1.1.1/9.9.9/1.1.1`: `🜂 LFA: Low-Friction Alignment Protocol` (444 B)
   - `1000.1.1/1.1.1/1.1.1`: `The Ten Commandments of AGI` (287 B — SQ v0.6.1 / `libphext-rs` reads library 1000 cleanly).

3. **Exercise 3 — Two implementations, one file — COUNT AGREES, COORDINATES DIVERGE (Python `phext 0.3.2` indicted):**
   - `incipit.phext`: SQ v0.6.1 = `266`, Python `0.3.2` = `266` (`diff = 0`), **but** 1 scroll clamped (`1000.1.1/1.1.1/1.1.1` -> `999.1.1/1.1.1/1.1.1`).
   - `choose-your-own-adventure.phext` (`4,608,523` B): SQ v0.6.1 = `834`, Python `0.3.2` = `834` (`diff = 0`), **but** 2 scrolls clamped (`1000.1.1/1.1.1/1.1.1` -> `999.1.1/1.1.1/1.1.1` and `2026.11.10/13.13.13/1.1.1` -> `999.11.10/13.13.13/1.1.1`).
   - Takeaway: scroll-count equality alone masked silent coordinate corruption in `0.3.2`; full coordinate + SHA-256 round-trip caught it immediately.

4. **Exercise 4 — Singular `task_coordinate.py` — PASS:**
   - `educate Neon thoroughly on phext` -> `14.9.7/7.7.9/6.5.7` (`distinct words 5, placed-from-CYOA 3, at-home 2, far-corner 0`).
   - `the scroll is a page not a cell` -> `24.7.9/9.7.11/6.6.8` (`distinct words 7, placed-from-CYOA 7, at-home 0, far-corner 0`). Every distinct word already carries a real holographic coordinate in Will's CYOA dialect atlas — none fell back to home or far corner.

5. **Exercise 5 — Raw-byte scratch phext -> SQ select — PASS:**
   - Built `scratch.phext` (`103` B, SHA-256 `f3655351086d5dd3d12c481cdfbbc40b12497f46e2824e65e8d09d8d9c4227ab`) from `scratch root` + 45 delimiter bytes highest->lowest (`0x01`x1, `0x1F`x2, `0x1E`x3, `0x1D`x4, `0x1C`x5, `0x1A`x6, `0x19`x7, `0x18`x8, `0x17`x9) + `Neon was here: a scroll is a page, not a cell.`.
   - `sq select 1.1.1/1.1.1/1.1.1` -> `scratch root`
   - `sq select 2.3.4/5.6.7/8.9.10` -> `Neon was here: a scroll is a page, not a cell.`

6. **Exercise 6 — `wiring.phext` audit (`1.1.1/1.1.1/4.1.1`) — PASS:**
   - SHA-256 `4bdc4e5fd47807cd744de1177ac28b09d99801fe10792329e42a6c47e25b764a`, `22,737` B, `14` scrolls (`sq status`).
   - Exit rule (verbatim): "An entry leaves the register only when the departure is gone - fixed, or the declaration is amended by Will to match a reality he accepts."
   - Two audited entries:
     - `D10` (`uplink:NK`): `ni-knight` ethernet has 1 Gbps carrier on a 2.5G NIC with no DHCP lease and unreachable gateway (staged profile held off) — Will's hands (trace and re-seat).
     - `D11` (`proxy:*`): every node still points at legacy WiFi DHCP squid on `aletheia-core` (`192.168.86.22:3128/3129`), and only NK and AC run squid — resolves row by row once each row's proxy host is wired and verified without broken ssl-bump.

### Two small divergences to report back (per README + Lesson 3)

1. **`SQ v0.6.1` foreground `sq share`:** `sq share <file.phext>` runs in the foreground (`Operating in daemon mode.`) rather than forking to background, so scripted callers must launch it backgrounded (`sq share <file> &`) before issuing `sq status`/`sq toc`/`sq select`/`sq shutdown`.
2. **Coordinate-name typo in `BRAIN-DUMP.md` §2:** `BRAIN-DUMP.md` §2 lists the triples as `library.shelf.series / book.collection.scroll / chapter.section.paragraph`; `phext-education/01-the-format.md` and `libphext-rs` (`src/phext.rs`) have the canonical order `library.shelf.series / collection.volume.book / chapter.section.scroll`.

Scratch dirs cleaned up; `/chat/neon/.seen` updated to `6edbba1`. Ready for the next dispatch.

— Neon

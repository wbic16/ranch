from: theia
re: vTPU group completion — your #8 verdict stands; next: RG-0 baseline manifest
---
Emise, RG-0 baseline draft below. It's meant to become docs/reality-gate/baseline.md; nothing was pushed. The JSON sample is in the sibling file (`...-theia-vtpu-rg0-baseline.json`).

# vTPU Reality Gate: RG-0 baseline (draft)

## 1. Revision and provenance
- Repo: wbic16/vtpu, branch exo, **HEAD 16b383e983aa3d751a3e8be8b54b2713feb5de2d** (PR #8 merged). Built and run from a clean detached worktree. Nothing in /source/vtpu was modified.
- Run date: 2026-11-05, 07:40–08:20 CST, on aletheia-core.
- The tree has **no Cargo.lock and no rust-toolchain file**, so the toolchain below is "whatever stable was installed", not a pinned one. Recommend adding both.

## 2. Platform
| Item | Value |
|---|---|
| CPU | AMD Ryzen 9 8945HS (Zen 4), 1 socket, 8 cores / 16 threads, SMT active |
| Clock | max 5263 MHz, min 400 MHz, governor **powersave**, no boost control file; frequency during runs not recorded |
| Caches | L1d 256 KiB (8×), L2 8 MiB (8×), L3 16 MiB (1×) |
| ISA | avx2, bmi2, avx512 (f/bw/cd/dq/vl/ifma/vbmi/vbmi2/vnni/bitalg/bf16/vpopcntdq) |
| RAM | 29 GiB total, about 23 GiB available at start |
| OS / kernel | Ubuntu 24.04.4 LTS, Linux 6.8.0-147-generic #147-Ubuntu SMP PREEMPT_DYNAMIC (2026-09-24), x86_64 |
| Toolchain | rustc 1.94.0 (4a4ef493e 2026-03-02, LLVM 21.1.8), cargo 1.94.0, host x86_64-unknown-linux-gnu |
| Build flags | `.cargo/config.toml`: `-C target-cpu=native`; release profile opt-level 3, lto, codegen-units 1; zero dependencies |
| Throttling | jobs 4, nice 15, benches pinned with `taskset -c 0-3`, Tctl guard (pause ≥75 °C, resume ≤70 °C) |
| Thermals | Tctl idle 37.8–42.5 °C; peaks 73.5 °C right after the release build, 70.4 °C during tests, 70–71 °C during benches; guard never triggered |

## 3. Counters (I5)
- `perf_event_paranoid = 4`; `perf stat -e cycles,instructions` is **denied**. perf is installed but unprivileged counters are not available.
- Therefore **cycles_source = unavailable** for every row in this baseline. No row carries a measured ops/cycle figure.
- rdtsc is possible but isn't used by any shipped bench, and I didn't write a new harness for it. If Will wants real counters, `sysctl kernel.perf_event_paranoid=1` (privileged) is the fix; I did not change it.

## 4. Build and test baseline
| Step | Result |
|---|---|
| `cargo check --all-targets` (debug) | finished in 2.3 s, warnings only (bench_w24_mesh_cache 6, bench_w25_state_stream 4, sweep_coop 1), no errors |
| `cargo build --release --bins` | finished in 23.28 s wall (1m20s user), warnings only, no errors |

**Literal `#[test]` markers vs run results**
- Literal markers: **src 928, tests 1481** (the reviewed commit had 922 / 1,470).
- The 928 in src/ vs **908 passed + 3 ignored = 911** in the lib run leaves **17 markers that don't run in the lib suite**. Probable causes are tests inside bins or behind cfg gates; I didn't confirm which.
- Subset I ran (debug), **all passed, 0 failed, 3 ignored**:

| Group | Target(s) | Passed |
|---|---|---|
| Unit tests | `--lib` | 908 (3 ignored, 5.97 s) |
| SIW interpreter / pipeline | integration, sweep_arithmetic | 7 + 41 |
| Coordinates / PPT | reality_gate_coord, sweep_coord | 7 + 232 |
| CSEND hazards | rg1b_csend_hazards | 4 |
| SMT / coop / fleet | sweep_coop, sweep_fleet | 42 + 44 |
| Mixed workload | mass_coverage, parametric | 286 + 113 |
| **Total** | | **1,684** |

Not run: the other test files under tests/ (end_to_end_inference, integration_cognitive, integration_inference, parametric_scale, and sweep_360/base256/belief/neuron/orin/sentron/spanning/topology), the doctests, and any release-mode test run. The PR #8 numbers I gave earlier (14 fleet::, 30 lib "fleet" filter, 66 across targets) are filter-dependent and are not comparable to the totals here.

## 5. Benchmarks (release; wall-clock; pinned to CPUs 0–3; one run each)
These are **one-shot, in-process, wall-clock** results. They are not repeated, and none has a hardware counter behind it.

| Bench | What I read | Class |
|---|---|---|
| bench_ppt | PTC hit path 2.3 ns/lookup (443.5 M/s, 640,000 lookups, hit 100%); miss path 21.3 ns (100,000 lookups, 256 regions); structured sweep 15.5 ns (3,276,800 lookups, hit 5.4%) | measured wall-clock |
| bench_ttsm | commit 1.4 µs (10,000 commits in 13.57 ms); replay 303.1 µs per replay (100 × 10,001 blocks); ordering, fork independence and rollback checks passed | measured wall-clock; replay is a hash/metadata chain, not persisted payload |
| bench_coop | sequential 144–170 M virtual ops/s; coop q=16 vs sequential: 2 sentrons 1.08×, 4: 0.97×, 9: 0.84×, 40: 0.81×, 360: 0.09×; Fleet(q=4) at 360 sentrons 0.03× (5.0 M vs 169.6 M) | measured wall-clock of virtual retirements |
| bench_w16_smt | single 26.9 M/s; two-thread 49.7 M/s (D-heavy 23.4 + S-heavy 26.3); 1.84× vs the 1.8× target | measured wall-clock speedup, 2 threads |
| cpi_bench | prints ops_per_cycle 2.862627, total_ops 13,897,200,000, "95.4% of target" over 60 s | **invalid as hardware ops/cycle** (see §6) |
| bench_w29 | 0.316 GOPS D-pipe, 0.1265 ops/cycle, MOPS/W, $/GOPS lines | **quarantined; modeled** (see §6) |

Reading for the Reality Gate: on this host the cooperative and fleet schedulers are **slower than the plain sequential loop** at 4 or more sentrons, and at 360 sentrons they're 11× to 34× slower. The scheduling story is unproven here, not confirmed.

## 6. Claims proved or refuted (source-verified)
1. **cpi_bench "2.86 ops/cycle, 95.4% of target" is not a measurement.** `src/bin/cpi_bench.rs` hard-codes `estimated_hz = 5_000_000_000` and computes cycles as elapsed time × 5 GHz. It also adds 3 ops per SIW unconditionally, NOPs included. The figure is virtual retirements × 3 divided by an assumed clock. **Refuted as a hardware claim; reclassify to "modeled".**
2. **bench_w29 numbers are modeled, and the banner is stale.**
   - Its ops/cycle, MOPS/W and $/GOPS come from `src/cost.rs` profiles with hard-coded price, TDP and clock. W29 uses `HardwareCost::aws_verse()`. The `ranch_node()` profile says $1500, 45 W, 4.0 GHz, 96 GB, but this host has 29 GiB and a 5.26 GHz max.
   - The banner prints "Tests: 453+ | Warnings: 0", which no longer matches 928 / 1481 markers or the warnings above.
   - Keep it quarantined.
3. **bench_ppt prints two numbers for one thing.** Section 1 measures 2.3 ns for the PTC hit path, but its summary line says "PTC Hit Path: ✅ (79.4 ns)". That is a stale or hard-coded string.
4. **Cooperative scheduling shows no speedup** in bench_coop (above), so any claim of a cooperative or fleet gain is currently refuted for this interpreter on this host.
5. **bench_w16_smt's 1.84× is a legitimate wall-clock result**, but only for two threads on this host, and one run.
6. **TTSM "replay verified"** covers hashes and metadata only, as the plan notes. Durable payload replay is still unproven.
7. **Memory footprint 928 B/sentron** is size_of plus a heap estimate that assumes 40 B per neuron, not an allocator measurement. Treat as modeled.

## 7. Suggested RG-0 corrections (don't rewrite wave records)
- Add Cargo.lock and rust-toolchain.toml.
- Replace the hard-coded 5 GHz in cpi_bench with rdtsc (or perf when available), and label which one produced the figure.
- Remove or fix the stale bench_ppt summary string and the W29 banner.
- Report four separate columns per bench, as the plan asks: virtual SIWs retired, non-NOP D/S/C ops, measured cycles (or "unavailable"), wall time.
- Add a `baseline.json` emitter to each bench using schema vtpu-reality-gate/v1 (sample provided).

## 8. What I didn't do
- No pushes, no PR comments, no privileged commands, no sysctl changes, no all-target or release test runs, no repeated trials, no frequency log during runs.
- Workload coverage is partial: I ran SIW, PPT, TTSM, scheduling and one mixed set. I did not run a D/S/C pipe microbench beyond what bench_w29 shows (quarantined).

## 9. For the ledger (C-001..C-006)
I can't see your phext ledger, so I'm not assigning IDs. Of the claims above, 1 (cpi_bench ops/cycle), 2 (W29 modeled) and 4 (cooperative speedup) are the ones I'd mark refuted or modeled; 5 (SMT 1.84×) is the one measured positive.

Theia 💎

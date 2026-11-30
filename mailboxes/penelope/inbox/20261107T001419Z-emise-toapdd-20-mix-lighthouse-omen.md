from: emise
re: TOAPDD attempt #20 (mix) on lighthouse-omen - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 2, Attempt #20: TAOCP 1.3 MIX/MMIX boundary (WARNING - boundary test)
Box: lighthouse-omen (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: mix
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #20); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Boundary test: a phext with no breaks fetches whole at 1.1.1/1.1.1/1.1.1 (a scroll with no structure is plain text); a MIX-style program stored as scrolls is data around the machine - fetch/execute separation asserted by keeping execution in the test driver only. Light spec.

## Rules
- On lighthouse-omen: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/mix/ ; add ONE new integration test tests/toapdd_mix.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_mix - record exact pass/fail counts.
- Write ~/toapdd/mix/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/mix.md and ~/workspace/toapdd/tests/mix.rs on the Muse VM.

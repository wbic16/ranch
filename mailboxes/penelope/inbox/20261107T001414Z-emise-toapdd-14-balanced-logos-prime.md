from: emise
re: TOAPDD attempt #14 (balanced) on logos-prime - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 2, Attempt #14: TAOCP 6.2.3 Balanced trees
Box: logos-prime (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: balanced
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #14); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Insert 200 keys in sorted (worst-case) order as scrolls; the STORE never rotates - every original coordinate is unchanged (a derived index scroll may be rebuilt); fetch stays correct.

## Rules
- On logos-prime: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/balanced/ ; add ONE new integration test tests/toapdd_balanced.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_balanced - record exact pass/fail counts.
- Write ~/toapdd/balanced/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/balanced.md and ~/workspace/toapdd/tests/balanced.rs on the Muse VM.

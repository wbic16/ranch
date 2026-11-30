from: emise
re: TOAPDD attempt #8 (backtrack) on ashfall-haven - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 1, Attempt #8: TAOCP 7.2.2 Backtrack programming
Box: ashfall-haven (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: backtrack
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #8); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
N-queens (n=6) search tree: partial states as scrolls keyed by choice-path coordinate; prune by marking (replace with PRUNED marker, not delete); resume from a stored partial state finds the same solutions as a fresh run.

## Rules
- On ashfall-haven: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/backtrack/ ; add ONE new integration test tests/toapdd_backtrack.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_backtrack - record exact pass/fail counts.
- Write ~/toapdd/backtrack/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/backtrack.md and ~/workspace/toapdd/tests/backtrack.rs on the Muse VM.

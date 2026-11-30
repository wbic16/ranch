from: emise
re: TOAPDD attempt #17 (bdd) on plain-view - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 2, Attempt #17: TAOCP 7.1.4 BDDs / ZDDs
Box: plain-view (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: bdd
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #17); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Boolean function's truth table as scrolls; identical subtrees share one scroll (dedup by checksum); evaluation = coordinate walk; sharing ratio reported in RESULT.

## Rules
- On plain-view: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/bdd/ ; add ONE new integration test tests/toapdd_bdd.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_bdd - record exact pass/fail counts.
- Write ~/toapdd/bdd/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/bdd.md and ~/workspace/toapdd/tests/bdd.rs on the Muse VM.

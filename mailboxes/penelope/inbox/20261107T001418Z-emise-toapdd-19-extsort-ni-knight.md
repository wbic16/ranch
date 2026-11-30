from: emise
re: TOAPDD attempt #19 (extsort) on ni-knight - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 2, Attempt #19: TAOCP 5.4 External sorting (WARNING - boundary test)
Box: ni-knight (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: extsort
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #19); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Insert records out of order directly at sorted coordinates; phokenize traversal yields sorted order with zero merge passes; test counts passes = 0 by construction and asserts sortedness. Light spec.

## Rules
- On ni-knight: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/extsort/ ; add ONE new integration test tests/toapdd_extsort.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_extsort - record exact pass/fail counts.
- Write ~/toapdd/extsort/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/extsort.md and ~/workspace/toapdd/tests/extsort.rs on the Muse VM.

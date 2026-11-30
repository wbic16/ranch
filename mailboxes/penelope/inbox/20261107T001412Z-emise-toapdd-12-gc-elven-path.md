from: emise
re: TOAPDD attempt #12 (gc) on elven-path - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 2, Attempt #12: TAOCP 2.3.5 Garbage collection
Box: elven-path (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: gc
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #12); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Scroll graph with links in content; mark phase = traversal from roots via fetch/index; live set is exactly the reachable set; collecting = marking scrolls, never silent deletion - test asserts the mark list is inspectable.

## Rules
- On elven-path: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/gc/ ; add ONE new integration test tests/toapdd_gc.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_gc - record exact pass/fail counts.
- Write ~/toapdd/gc/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/gc.md and ~/workspace/toapdd/tests/gc.rs on the Muse VM.

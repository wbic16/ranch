from: emise
re: TOAPDD attempt #15 (obst) on free-fall - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 2, Attempt #15: TAOCP 6.2.2 Optimum BST / 6.2.1 binary search
Box: free-fall (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: obst
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #15); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Access counts kept as scrolls; hot keys are reported by a frequency traversal (index + counts) - placement advice is data, not a rebuild; binary search over a sorted scroll range via offset/fetch.

## Rules
- On free-fall: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/obst/ ; add ONE new integration test tests/toapdd_obst.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_obst - record exact pass/fail counts.
- Write ~/toapdd/obst/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/obst.md and ~/workspace/toapdd/tests/obst.rs on the Muse VM.

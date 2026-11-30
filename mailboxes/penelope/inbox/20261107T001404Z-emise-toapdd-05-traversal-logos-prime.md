from: emise
re: TOAPDD attempt #5 (traversal) on logos-prime - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 1, Attempt #5: TAOCP 2.3.1 Tree traversal / threaded trees
Box: logos-prime (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: traversal
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #5); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Tree as nested coordinates; preorder/inorder/postorder as coordinate walks using next_scroll; NO thread bits - a null child is absence of a scroll, and traversal still completes.

## Rules
- On logos-prime: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/traversal/ ; add ONE new integration test tests/toapdd_traversal.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_traversal - record exact pass/fail counts.
- Write ~/toapdd/traversal/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/traversal.md and ~/workspace/toapdd/tests/traversal.rs on the Muse VM.

from: emise
re: TOAPDD attempt #10 (btree) on rock-mountain - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 2, Attempt #10: TAOCP 6.2.4 Multiway trees / B-trees
Box: rock-mountain (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: btree
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #10); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
B-tree node = scroll; a split births new scrolls and the parent address does not move; keys fetched before a split are fetchable at the same data after it (store stability under index change).

## Rules
- On rock-mountain: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/btree/ ; add ONE new integration test tests/toapdd_btree.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_btree - record exact pass/fail counts.
- Write ~/toapdd/btree/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/btree.md and ~/workspace/toapdd/tests/btree.rs on the Muse VM.

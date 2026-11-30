from: emise
re: TOAPDD attempt #6 (linked) on free-fall - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 1, Attempt #6: TAOCP 2.2.3 Linked allocation
Box: free-fall (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: linked
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #6); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
List nodes as scrolls linked by coordinate references in content; insert/remove/replace one node leaves all other nodes byte-identical; free = remove, and the removed node's content is recoverable from a prior version string held by the test.

## Rules
- On free-fall: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/linked/ ; add ONE new integration test tests/toapdd_linked.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_linked - record exact pass/fail counts.
- Write ~/toapdd/linked/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/linked.md and ~/workspace/toapdd/tests/linked.rs on the Muse VM.

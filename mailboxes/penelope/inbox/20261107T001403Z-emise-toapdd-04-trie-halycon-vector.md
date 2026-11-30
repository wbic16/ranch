from: emise
re: TOAPDD attempt #4 (trie) on halycon-vector - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 1, Attempt #4: TAOCP 6.3 Digital searching / tries
Box: halycon-vector (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: trie
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #4); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Keys sharing a prefix share a coordinate prefix; insert is leaf creation (no other scroll moves); prefix fetch via phokenize/next_scroll enumerates exactly the keys under the prefix.

## Rules
- On halycon-vector: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/trie/ ; add ONE new integration test tests/toapdd_trie.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_trie - record exact pass/fail counts.
- Write ~/toapdd/trie/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/trie.md and ~/workspace/toapdd/tests/trie.rs on the Muse VM.

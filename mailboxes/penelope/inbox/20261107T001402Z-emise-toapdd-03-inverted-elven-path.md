from: emise
re: TOAPDD attempt #3 (inverted) on elven-path - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 1, Attempt #3: TAOCP 6.5 Secondary keys / inverted files
Box: elven-path (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: inverted
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #3); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Term = scroll; postings append per record without rebuilding the index (fetch term before/after, other terms byte-identical); secondary-key lookup = fetch.

## Rules
- On elven-path: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/inverted/ ; add ONE new integration test tests/toapdd_inverted.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_inverted - record exact pass/fail counts.
- Write ~/toapdd/inverted/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/inverted.md and ~/workspace/toapdd/tests/inverted.rs on the Muse VM.

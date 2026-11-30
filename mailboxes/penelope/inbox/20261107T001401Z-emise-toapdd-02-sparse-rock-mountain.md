from: emise
re: TOAPDD attempt #2 (sparse) on rock-mountain - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 1, Attempt #2: TAOCP 2.4 + 2.2.6 Multilinked / orthogonal lists
Box: rock-mountain (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: sparse
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #2); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Sparse matrix as scrolls: absent cells occupy no scroll; fetch by coordinate = cell lookup; inserting one cell touches one coordinate; row and column traversals both recover the matrix.

## Rules
- On rock-mountain: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/sparse/ ; add ONE new integration test tests/toapdd_sparse.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_sparse - record exact pass/fail counts.
- Write ~/toapdd/sparse/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/sparse.md and ~/workspace/toapdd/tests/sparse.rs on the Muse VM.

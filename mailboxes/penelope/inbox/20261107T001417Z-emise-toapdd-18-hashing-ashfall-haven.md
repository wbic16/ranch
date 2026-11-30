from: emise
re: TOAPDD attempt #18 (hashing) on ashfall-haven - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 2, Attempt #18: TAOCP 6.4 Hashing (WARNING - boundary test)
Box: ashfall-haven (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: hashing
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #18); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Boundary test: coordinate identity preserves meaning-neighbourhood (near coordinates = near meanings in the fixture) while checksum() changes completely for a one-word edit - proving checksum is a fingerprint, never an identity.

## Rules
- On ashfall-haven: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/hashing/ ; add ONE new integration test tests/toapdd_hashing.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_hashing - record exact pass/fail counts.
- Write ~/toapdd/hashing/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/hashing.md and ~/workspace/toapdd/tests/hashing.rs on the Muse VM.

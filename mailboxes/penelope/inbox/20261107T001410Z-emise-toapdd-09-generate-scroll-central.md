from: emise
re: TOAPDD attempt #9 (generate) on scroll-central - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 2, Attempt #9: TAOCP 7.2.1 Generating patterns
Box: scroll-central (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: generate
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #9); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Generate all permutations of 4 / n-tuples; each object gets the coordinate of its generation path; stopping and resuming mid-space from a coordinate yields exactly the remaining objects, no repeats.

## Rules
- On scroll-central: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/generate/ ; add ONE new integration test tests/toapdd_generate.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_generate - record exact pass/fail counts.
- Write ~/toapdd/generate/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/generate.md and ~/workspace/toapdd/tests/generate.rs on the Muse VM.

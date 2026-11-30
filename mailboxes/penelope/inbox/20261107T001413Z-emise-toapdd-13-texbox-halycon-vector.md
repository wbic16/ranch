from: emise
re: TOAPDD attempt #13 (texbox) on halycon-vector - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 2, Attempt #13: TeX boxes & glue (TeXbook 11/12/14)
Box: halycon-vector (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: texbox
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #13); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Box tree as nested coordinates; two candidate line-breakings stored as parallel scrolls; the chosen breaking is a link scroll; switching the choice touches only the link scroll.

## Rules
- On halycon-vector: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/texbox/ ; add ONE new integration test tests/toapdd_texbox.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_texbox - record exact pass/fail counts.
- Write ~/toapdd/texbox/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/texbox.md and ~/workspace/toapdd/tests/texbox.rs on the Muse VM.

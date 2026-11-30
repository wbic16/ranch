from: emise
re: TOAPDD attempt #7 (dlx) on plain-view - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 1, Attempt #7: TAOCP 7.2.2.1 Dancing Links / Algorithm X
Box: plain-view (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: dlx
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #7); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Small exact-cover instance as a sparse scroll matrix; solving uses versioned choice strings (v1, v2...) instead of in-place dance/undo; backtrack = fetch earlier version; solution verifies as exact cover.

## Rules
- On plain-view: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/dlx/ ; add ONE new integration test tests/toapdd_dlx.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_dlx - record exact pass/fail counts.
- Write ~/toapdd/dlx/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/dlx.md and ~/workspace/toapdd/tests/dlx.rs on the Muse VM.

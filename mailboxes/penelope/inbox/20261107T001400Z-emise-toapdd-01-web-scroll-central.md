from: emise
re: TOAPDD attempt #1 (web) on scroll-central - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 1, Attempt #1: Literate Programming / WEB
Box: scroll-central (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: web
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #1); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Named chunks as scrolls (explode map); tangle order and weave order are two different traversals of the SAME map; editing one chunk changes exactly one scroll (mutation control via subtract/checksum).

## Rules
- On scroll-central: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/web/ ; add ONE new integration test tests/toapdd_web.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_web - record exact pass/fail counts.
- Write ~/toapdd/web/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/web.md and ~/workspace/toapdd/tests/web.rs on the Muse VM.

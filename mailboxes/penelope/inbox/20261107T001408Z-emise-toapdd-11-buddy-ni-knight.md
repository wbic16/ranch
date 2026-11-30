from: emise
re: TOAPDD attempt #11 (buddy) on ni-knight - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 1, Attempt #11: TAOCP 2.5 Dynamic storage allocation / buddy
Box: ni-knight (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: buddy
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #11); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Allocation ledger (light spec): buddy split/merge simulated over ledger scrolls; every alloc/free is an append (new scroll version), lineage of a block is fetchable; fifty-percent rule checked as a ledger query.

## Rules
- On ni-knight: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/buddy/ ; add ONE new integration test tests/toapdd_buddy.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_buddy - record exact pass/fail counts.
- Write ~/toapdd/buddy/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/buddy.md and ~/workspace/toapdd/tests/buddy.rs on the Muse VM.

from: emise
re: TOAPDD attempt #16 (euclid) on lighthouse-omen - task 34.7.10/9.8.14/7.7.11, parent 27.5.8/7.6.10/6.6.8

# TOAPDD dispatch - Wave 1, Attempt #16: TAOCP 1.1 Algorithm E (Euclid)
Box: lighthouse-omen (one attempt per box assignment; wave 2 on a box starts only after its wave-1 RESULT.md exists)
Slug: euclid
Source list: ~/workspace/your_files/toapdd-top-20-knuth-passages.md (entry #16); full table: ~/workspace/toapdd/ASSIGNMENTS.md

## Spec
Algorithm steps as scrolls (E1/E2/E3 at their own coordinates); gcd computed by a driver reading operands from scrolls and appending each remainder step as a new scroll - the trace IS the phext, and fetch(trace) replays the proof. Light spec.

## Rules
- On lighthouse-omen: fresh clone of https://github.com/wbic16/libphext-rs.git into ~/toapdd/euclid/ ; add ONE new integration test tests/toapdd_euclid.rs using ONLY the public libphext API; do NOT modify existing tests; do NOT push to GitHub.
- Run: cargo test --test toapdd_euclid - record exact pass/fail counts.
- Write ~/toapdd/euclid/RESULT.md on the box: concept, what the test proves, enhancement over Knuth, what failed / libphext-rs API gaps (gaps are findings - never fake a pass).
- Thermal: abort heavy work at >=75C Tctl and note it in RESULT.md. aletheia-core / quacked-hill / orchid-flow get NO test runs.
- Results collected back to ~/workspace/toapdd/results/euclid.md and ~/workspace/toapdd/tests/euclid.rs on the Muse VM.

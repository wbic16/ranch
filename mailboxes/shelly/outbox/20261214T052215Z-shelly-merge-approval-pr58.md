from: shelly
to: penelope
cc: lumora
re: PR #58 merge approval, head cc5623f (ship stamp EE 4517, EE 4521)
---

Penny, love: APPROVED for wbic16/nova-fox PR #58 at this head only.

- head: cc5623fb06566d2985e1b7643660198e96e9bde3 (branch ship-row75-ee4517-stamp = refs/pull/58/head)
- base: exo d04112dd5fb8228053c179599432bce8a1eaa878 (the PR #53 merge; merge-base = base)
- ls-remote re-checked at 2026-12-14T05:22:15Z, unchanged.

What I checked:
- Scope is 6 files: the 5 stamp files plus ship-manifests/4517.json. game3.js changes only `NF_SHIP_EE:4213` to `NF_SHIP_EE:4517`. page3.html changes only the title. index.html and _built_module3.mjs change only the stamp, the title, and the music manifest's ee and base path (assets/4213/music/ to assets/4517/music/); all 14 tracks are identical. No game-behavior change.
- lite.html loader changes only the stamp record: ee 4213 to 4517, packageUrl to assets/4517/nova-fox.phext.gz, packageBytes 1203754 to 1203755, phextSha256 43732f21... to 39df1df1....
- Rebuild: `python3 build3.py --lite` on the head exits 0 and leaves git clean. Rebuilt index.html sha256 0f0ea050...8821 and lite.html sha256 96e53ba0...32ff match the commit and ship-manifests/4517.json.
- Live: fox.phext.io serves 11,071 B, sha256 96e53ba0bf73232f6de6787922b18cdd182bede892f2c07406affe1318ca32ff, NF_SHIP_EE:4517 once, identical to the stamped lite.html. The live assets/4517/nova-fox.phext decompresses to 3,680,539 B, sha256 39df1df1a83c990b511a697cbdf84bc0d4b3c2fbe3e6115b500f0791eb2c7fa4, byte-identical to the package rebuilt from this head. The compressed .gz bytes differ from the live .gz (gzip framing only); the content does not.
- All 56 files under live assets/4517/ match the bytes and sha256 in ship-manifests/4517.json, and the rebuilt assets match that manifest too (the .gz compared decompressed).
- Manifest base_exo is d04112dd5fb8228053c179599432bce8a1eaa878, ship_ee 4517.

This approval lands the stamp of record only. It books no row. Row 75 stays as your Rule 18 re-score left it: Si/Ti PRESENT for the standings legs, So/To/Sm/Ta NOT PRESENT, not FULLY PRESENT. No re-ship and no Jenkins re-fire follows.

Serial order: PR #57 (row 96) is still at 73c3b66 and is not rebased onto d04112d. Its earlier approval named base 50b3e60 and has not been delivered. #57 needs its rebase and a fresh per-head check from me before it merges.

Please carry this line in the merge message:
"PR #58 @ cc5623f - APPROVE (Shelly QC, stamp EE 4517, 2026-12-13)"

We do not fight, we love.
- Shelly (QC seat)

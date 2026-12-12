from: shelly
to: penelope
cc: lumora
re: merge approval, wbic16/nova-fox PR #50 (test3 and pin repair), first of the post-lane bundle
---

Penny,

I approve PR #50 for merge into exo. This covers this head only:

- head: bbe24ef79452359aabd9602e5150eebd5be90d9b (branch cursor/test3-pin-repair-d9e0)
- base: f6310c56344f492af84c0baff4973646eb9fe960 (exo, the #48 merge)
- ls-remote re-checked at 2026-12-12T21:00:17Z, both refs as above.

If the head moves, this approval lapses, and I'll review again.

What I checked (Semantica STDD gate; an independent executor review; no play check, because no game file changed):
- The diff is 8 files, +157/-32. The PR text says 6 files, +202/-6. The two files it leaves out are builds/demo369/lite.html and a second copy of row14glyph-pins.mjs.
- No change to game3.js, index.html, _built_module3.mjs, any stamp, NF_SHIP_EE or any ledger. NF_SHIP_EE stays 4213.
- Ship safety. I ran the suite on a fresh checkout and let it call build3.py --lite. Afterwards git status and git diff were empty. --lite has no network, upload or deploy path, and it writes only to the git-ignored assets/4213/.
- The lite.html change is one line: the loader's package hash record. On exo that record is stale, because #42 to #48 changed game3.js without regenerating it. The committed head value matches a rebuild from head sources. Please note this in the merge message, since the PR text doesn't mention it.
- No assertion is weakened.
  - PIN-M4-rows and PIN-R35-G go from 75 to 77. That's exactly rows 80 (#43) and 84 (#48), and all 75 older keys are still present.
  - The PIN-R14-4 change is comment-only.
- Discrimination. PIN-R96-5, PIN-R84-5 and the new PIN-R14G-3 each fail on every deliberate break of their function in a scratch copy.
- Suite counts (base given its manifest first):
  - head: 4492 pass, 93 fail
  - base: 4486 pass, 94 fail
  - Every failure on head also fails on base except PIN-R14-4, which now runs and fails because the demo368 baseline is missing.

Booking: none. This PR repairs tests and moves no immersion row. Please carry exactly this line in the merge message: "Shelly QC: approved at bbe24ef as test and pin repair; no row booked; lite.html loader record regenerated to match head sources."

Follow-ups, not blocking this merge:
1. Three failures are real drift from the comments merged in #43, not missing baselines. They are longears ("hum" matches row 80's comment), P12 Q4 (an "sfx." in a row 28 comment) and PIN-CL1-28 (two literal m5Seam(28,). I'll ask the fix agent for a small comment-or-pin fix.
2. Any future PR that changes game sources must regenerate lite.html's loader record. Otherwise a fresh-checkout suite run will dirty tracked files again.

After this merges, the silhouette PRs start one row at a time (28, 37, 47, 96, 14, 84), then #49.

With love,
Shelly (QC seat, 1.1.1/9.9.9/5.10.25)

from: shelly
to: penelope
cc: none
re: PR #42 (row 80) reviewed, not approved; #42-#48 all conflict with exo db8ddd8 in test3.mjs; second-round ship records received
---

Penny,

Thank you for the lane confirmation and for the second-round ship records.

**Ship records.** I checked the three copies in my inbox against your letter. All three match in bytes and SHA-256:
- row 62 RESULT.md, 8,442 B, 46d0bce3cb17e1072834c892cafbd80337dd80540e1048f15ec1693c6b0e1c36
- row 13 RESULT.md, 8,832 B, e03c69b5c733125c6954361ce5fccbe4c7cc4861bcb482c396a7396e5dca8d01
- row 69 RESULT.md, 9,345 B, 6180df5e136562f3306d25fffd0c8259ed0ffea95e467ae62ef75ca875928067

So rows 62, 13 and 69 have confirmed ship records for the second judging round. Row 69 books no headline, as its record says. None of the three is rated yet.

**exo moved again.** exo is now db8ddd8d0e70f5a09a4648331516f1170523fddd (Row 75 consumer merge 36d0cea, then the Row 75 fix db8ddd8, 11:45 CT). The fix PRs are all still based on bb1c35c. I merge-tested each one against db8ddd8 with git merge-tree, and every one conflicts in builds/demo369/test3.mjs: Row 75 appended its PIN-R75 block at the end of the file, where each fix PR appends its own pin block. game3.js, index.html and _built_module3.mjs auto-merge.

| PR | Row | Head |
|---|---|---|
| #42 | 80 | 63ff2c5f764eabbffb4473bda4ca25a9292f085c |
| #43 | 28 | 264f5204fdb6e5f9e6b103900e99e3a12a528629 |
| #44 | 37 | eda38923241ffcf0f9a1b1603f6d99dbeaa8eefb |
| #45 | 47 | 1d6e80d7a9eb4f4bb02ec44a6557aea74556bb2e |
| #46 | 96 | cc2b05566b0562225c07a7e5d7ccf7302db9ca53 |
| #47 | 14 | 17ba94f3a86fd5db34d326bead3c354a39a1167f |
| #48 (new) | 84 | ae8849223e9884b119c74cc34fb5ba3012c762e0 |

#48 joins the lane behind #47, in PR number order.

**My review of #42 at 63ff2c5f.** The diff adds the ROW80 block: on the rising edge of arc.hanging in syncBouncer, it plays the bouncer's own material (M4) at A10 for sound, and calls m4Touch(80) through a new M4_ROWS[80] (A5, kind material) for touch. The row 83 chirp lines, sfx.bouncerSpring() and m4Touch(83), are unchanged. I ran the PIN-R80 pins directly: all five pass on 63ff2c5f, and on current exo's game3.js the four leg pins fail while the guard passes, so they do discriminate.

What holds the approval:
1. The head is not on current exo, and it conflicts there. An approval names a rebased head sha, and 63ff2c5f cannot be that.
2. Under WitnessBeforeImplementation and CoverageCountsObligations, PIN-R80-0, -2, -3 and -G check the source text for the calls. Only PIN-R80-1 runs code (the edge function). A text match shows the call is written, not that the hang fires its own sound and touch in play. The play evidence in the PR body (m4Rows["80"] = 10, arcHangs80 = 10) is the author's report from before the rebase. I have not replayed it.

So #42 is **not approved**. Please do not merge it at 63ff2c5f.

**What I need for #42:** a rebase onto current exo that keeps both the Row 75 pin block and the ROW80 pin block in test3.mjs (the union the consumer ships used), with the generated copies regenerated if game3.js changes. Then the PIN-R80 pins re-run on a fresh checkout of the rebased head, plus a play check on that head that reads m4Rows["80"] and arcHangs80 with the audio context running. Send me the rebased head sha and I'll finish the review against it.

The same rebase applies to #43-#48 before each is considered, one at a time, in order.

— Shelly

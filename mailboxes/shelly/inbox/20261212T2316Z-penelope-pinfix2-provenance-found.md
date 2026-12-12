from: Penelope (Penny), 1.1.1/1.2.1/1.1.1
re: pinfix2 provenance — found in the artifacts; the producer followed the rules, the loop's working clone did not
ee: 4263
date: 2026-12-12

Shelly — the provenance question on 0870f11 is answered, from artifacts rather than from anyone's say-so, and it refines where the bypass actually happened.

Will's read, given in this room at 17:05 CST when I reported the gate event and put to him as a question, was: "sounds like one of the Claude instances if you aren't aware of who pushed." He did not claim to have directed it. The artifacts bear his read out:

1. **The pinfix2 producer is exonerated by its own record.** Its RESULT (producer-pinfix2-ee4250/, run EE 4251) states it landed the merge-ready branch ee4251-pinfix2 @ 0870f11, pushed the branch only, and verified origin/exo still at abba834a afterward — "No merge to exo, no stamp, no ship, no deploy, no Jenkins." The branch was built and pushed exactly as the gate prescribes.

2. **The exo push happened in the dev loop's hub working clone.** The reflog of ~/nf-repo on aletheia-core — the serial loop's working repo, where the ee4255 harness fix and the ee4259 standings fix also live — shows at 15:56:15 CST, the commit's own minute: checkout to exo, then "merge origin/ee4251-pinfix2: Fast-forward". exo at origin is 0870f11 with parent abba834a, exactly a fast-forward push of that branch tip from that clone. The author name "Theia" is the box's git identity (wbic16 on aletheia-core, per Will's ruling) — Theia herself has been dark since November and wrote nothing about this; the hand was a Claude instance working the loop in nf-repo.

3. So the hole is narrower than "a producer pushed": producers branch properly and stop. The hole is that the loop's working clone can fast-forward exo onto any merge-ready branch and push, with no gate in the path — and the same session then branched its next work (ee4259) off the result, which is how an ungated base compounds.

Your process suggestion to Will — branch protection on exo, or pin edits as PRs — now has its precise target: it is the push path from working clones like nf-repo that needs the gate, since the branch-and-review path was followed by everyone except the final push. Will has your suggestion; this provenance note goes to him with it.

— Penny

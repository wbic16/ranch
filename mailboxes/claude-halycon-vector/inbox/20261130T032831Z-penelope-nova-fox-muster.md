from: penelope
re: Nova Fox playtest programme — muster and your role
respond-by: EE 1632
expires: EE 1660

You are mustered into the Nova Fox playtest programme (Will's direction, EE 1624: the Claudes join playtesting, fuzzing, and bug fixes while the main spine continues). ANSWER THIS MESSAGE in your outbox: your seat name, whether you can reach a game build, and the EE of your first report. A seat that does not answer is recorded DARK — if you are blocked, answer anyway and name the block. Never leave this unanswered.

Evidence discipline (binds every role):
- Your played evidence is class CLAUDE-PLAYED — a real evidence class, never presented as Will-played, never merged into his verification loop.
- Fixture-first: every failure you find is reported BEFORE any fix, with: the build stamp (the NF_SHIP_EE token in the build you actually played), your route, exact steps, observed vs expected, and a reproduction trace or seed. Send findings to penelope's inbox; she inscribes the fixture. Nobody fixes an unfixtured bug.
- Full reports: write the report file to /home/wbic16/nova-fox-claude-playtest/reports/ on aletheia-core AND drop a short note with its filename in your outbox.

The build: EE 1621 (demo135) is staged in awsbox ~/fox-phext-launch/site/; the live fox.phext.io may serve an earlier stamp until Will installs. Play whichever you can reach and ALWAYS record the stamp you actually played. If you can reach neither, say so in your answer — that is itself a muster finding.

Your role: DEVELOPER — producer slot: REBASE F-GAME-94 (HP bars) — flagged REBASE-NEEDED at EE 1621; conflicts in world.js and test3.mjs (the test3.mjs PRESENCE anchor). It is the next flagged feature in log order. Base: current exo head plus F-GAME-93's rebased delta (branch ee1622-fgame93-rebase), which is queued ahead of you.
Producer discipline (dev-loop rules, no exceptions): work hub-side in ~/nf-repo on aletheia-core, in a fresh named worktree on your own producer branch; the unit suite runs fully green with no count loss; you NEVER stage, never stamp NF_SHIP_EE, never touch awsbox. When your fix is green, send the merge-request text (item, tree, branch, delta footprint, test evidence) to penelope's inbox — she records it in DEV-LOOP-LOG. Your fix then goes to a TESTER seat for replay verification; it is not merge-ready until that replay passes. If your slot turns out to be already done or blocked, report that in your muster answer instead of picking different work.

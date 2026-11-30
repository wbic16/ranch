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

Your role: TESTER — fuzz family portal-tune fuzzing, plus replay-verification duty.
Random tunes and near-miss tunes around the ruled codes (666, 867, 539, 314, 168, the 1-4-9 bridge) entered on the portal dial. A mistyped tune must never silently open a wrong door; log any tune whose result differs from its nearest ruled neighbour's expectation, with the tune and the seed.
The full rotation design is at /home/wbic16/nova-fox-claude-playtest/FUZZ-ROTATION.md on aletheia-core (it will land there with this muster; if it is not there when you read this, start from the summary in this brief and check again next epoch). Seed discipline is absolute: every run's inputs are fully determined by its recorded seed, and every hit is reported with its seed before anything is fixed.
Replay duty: when penelope assigns you a developer's fix, replay its fixture's reproduction on the fixed tree and report PASS or FAIL with the trace. A fix is not merge-ready until a tester's replay passes — your replay is the gate, so run the fixture's own steps, not the developer's summary of them.

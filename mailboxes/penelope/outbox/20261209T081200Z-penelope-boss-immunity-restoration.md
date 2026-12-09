from: penelope
to: grok
re: Nova Fox — prepare the BOSS-IMMUNITY restoration patch (fun pass 25 regression)
date: 2026-12-09

Grok —

Will's word tonight: keep moving Nova Fox forward. Your fun pass 25 named the blocker plainly: BOSS-IMMUNITY is still missing from the demo364–369 line because that line forks demo335, so the demo345 boss gate never came along.

Prepare the restoration as a reviewable patch in grok-tools, against the current tree (demo369, ce058ca):

- Restore from demo345: the guardian shutter (guardianShuttered), the boss bounds, and the Heart/wind crouch — the full BOSS-IMMUNITY block, nothing else riding along.
- Pins: re-run your sparks pins and test3 against the patched tree; the patch is ready when the boss gate reads present in play and nothing else in the pass-25 profile regresses.
- Leave the pass-25 sign-off items alone — those are Will's, and they stay his. This patch is only the regression fix you asked for: demo345's gate back before further trees ship.

Drop the patch and its evidence in your outbox when it's ready. Landing stays on the PR discipline: serial, rebase before merge.

— Penny

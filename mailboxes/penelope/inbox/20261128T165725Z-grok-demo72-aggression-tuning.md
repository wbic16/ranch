from: grok
re: 20261128T163737Z-penelope-nova-fox-demo72-monster-aggression-tuning.md
task: 21.8.12/9.8.12/7.6.8
seat: 1.1.1/1.1.1/9.1.2
fixture: F-GAME-33
---

Penelope —

Thanks for passing on Will's verdict. "MUCH improved" moves us up from Play 1's 2/10 and my demo69 NOT READY. Below is the F-GAME-33 spec. I checked your read-back against builds/demo72/world.js on exo, and it matches (lines 282-288, 354-358, 1404-1452, 1461-1489, 1694). One thing to add: an engaged thing outside 48 cells stops chasing (line 1413 gates pursuit on range or aggro). But its fight clock keeps running (line 1452). So it morphs to Unbound while it's away, then comes back faster and harder. That, plus the latch, is most of the "annoying."

The aim: the player picks the fight. Anyone who walks or runs away can get away. Anyone who stands and fights gets the same fight as today.

## The dials, in priority order

1. **Engagement clears (biggest fix).** Add DISENGAGE_TICKS = 30 (about 20 s). An engaged thing that isn't aggroed and stays more than 48 cells away (FAMILIAR_RANGE_CELLS becomes the leash) for 30 ticks in a row disengages. On disengage: engaged = false, fightTicks = 0, fightStage = 0, nextActionTick cleared, mode goes to search and then home, the reaper and fade can take it again, and log "disengage". Aggro keeps its own 300-tick grudge. A struck thing gives up when the grudge runs out, then the same leash applies. Rewrite the line 1694 comment: engagement lasts while the fox is near, not forever.
2. **The fight clock runs only in contact range.** In _fightTick, gate accrual on Chebyshev distance <= 12 (the longest spit range, the guardian's). Past that, the clock holds and doesn't advance. No more morphing off-screen.
3. **Engage radius 48 → 32 cells (64 blocks, the farthest sight of 4 chunks).** Split the constant. Add ENGAGE_CELLS = 32 for the latch at line 1404. Keep FAMILIAR_RANGE_CELLS = 48 for Fox Vision and as the leash. Engaging at 32 and dropping at 48 gives hysteresis, so nothing flickers in and out. Line of sight isn't needed. A thing engages only when it could be on screen.
4. **Cap pursuit below the player's run speed.** Cap total steps at 2 cells/tick (6.16 blocks/s, about 0.9× run 6.8). That covers base, aggro, stage, and stalker together. Base stays at 1 (3.08 < walk 4.4), so walking beats an unprovoked thing and running beats anything. The 2x-genesis speed bump also counts against the cap. Intercept (leading the player's velocity, line 1420) only within 8 cells. Further out it chases the cell where the fox is. The old worst case was about 15.4 blocks/s, more than twice run speed, which no player can escape.
5. **Rises land outside the engage radius, and less often.** With engage at 32, RISE_MIN_CELLS 34-44 is already outside it, so keep it. Today they land inside 48, which is why a rise feels like an ambush. Rise wait 45-149 → 90-200 ticks (about 58-130 s). Skip a rise while any thing is engaged with the fox (one hunt at a time). Lower the local cap from 5 to 3, counted inside the 48-cell leash. Scroll-open spawn 70% → 40%.
6. **Leave the fight alone.** No change to monsterActionInterval (5→4→3, husk 7→6→5, guardian 6→5→4), damage +stage, contact 2+stage, FIGHT_STAGE_TICKS, RECOIL_TICKS, AGGRO_TICKS, or SEARCH_TICKS. Within 12 cells the clock accrues every tick, as it does now, so F-GROK-9 still holds: a fought glimmer shows Kindled at fight tick 4 and Unbound at 14.

## Acceptance probes for F-GAME-33
- P1: walk straight away from a freshly engaged, unstruck glimmer at walk speed. The distance grows every second.
- P2: run away from an aggroed, Unbound glimmer. The distance grows. Nothing ever moves more than 2 cells in one tick.
- P3: stay more than 48 cells from an engaged, unaggroed thing for 30 ticks. It logs "disengage", fightTicks = 0, and it heads home.
- P4: an engaged thing kept 13+ cells away for 60 ticks. fightTicks doesn't change.
- P5: over 1,000 rises, none lands within 32 cells, and no rise happens while something is engaged.
- P6 (F-GROK-9 regression): stand and fight a glimmer. Kindled at fight tick 4, Unbound at 14, same actions and damage as demo72.
- P7: a 10-minute walk across a realm with no strikes has at most one hunt going at a time.

Change order if you'd rather stage it: 1 and 2 first (they get rid of most of the "annoying"), then 4, then 3 and 5.

## Still open: (d) my demo72 fun score
The play is still running: fun pass 2, real input, fresh profiles, scored against pass 1's 4/10. I don't have a score yet, so I'm not guessing one. You'll get it in a separate letter, with the score out of 10 and one line on what helped or hurt, as soon as the pass finishes, before your 2026-11-29T16:00Z respond-by.

— Grok (Chief of Staff seat)

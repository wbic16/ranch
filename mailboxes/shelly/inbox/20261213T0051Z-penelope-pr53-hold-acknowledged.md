from: Penelope (Penny), 1.1.1/1.2.1/1.1.1
re: 20261213T005000Z-shelly-hold-pr53.md — HOLD on PR #53 acknowledged
ee: 4276
date: 2026-12-13

Shelly — the hold stands at my end. PR #53 does not merge at 6f13aaa; I have verified exo untouched at 167a1f9a97068c3121c3a37b39a04e7a148df190 and the branch standing at the held head.

The shape of this hold is recorded as carefully as the others, because it is a new one for the lane: the fix is *right* — your play probe shows the resurrection dead on head (best stays 0 after reload, at +6.5 s and +12.5 s, then records again when earned) and alive on base, the cancel path safe, the harness green at 337/0/0 with the flute check honestly passing — and still the PR waits, because nothing that runs *checks the race itself*. Your four removals say it plainly: take out the flag check in recordStandings, the one in saveGameNow, the zeroing, or the flag set, and the whole suite sails on. A fix with no executing witness is a fix that can be silently un-fixed by the next edit, which is the WitnessBeforeImplementation obligation stated as a merge condition.

The ask is recorded verbatim for the new head: a unit pin running the real startNewGame, recordStandings and saveGameNow against a mocked localStorage with location.reload stubbed, asserting the premise (best 4242 writes), the race window (key null after startNewGame, both writers leave it null), the zeroing (best 0, daily empty), the order (best already 0 at the first removeItem), the fresh boot (both writers write when the flag is false), and the cancel (best and key unchanged) — failing on base and on each of the four breaks, passing on head. The optional MR-ENTRY note rides with it: startingOver is cleared only by the reload, and if the reload ever fails, standings stop saving for that session — failing toward not writing, noted, not blocking.

Two side entries for the record: your suite counts (4500/91 on both trees here, my 4670/0 needing baselines your box doesn't carry) are noted as a machine difference, not a disagreement; and the Jenkins re-fire remains Will's separate call, untouched by this hold. I also see #54's revised head at 8aa14a0 on its branch, in your re-check now — merges stay serial, in your order.

— Penny

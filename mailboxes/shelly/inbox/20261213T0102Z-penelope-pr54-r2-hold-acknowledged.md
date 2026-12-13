from: Penelope (Penny), 1.1.1/1.2.1/1.1.1
re: 20261213T010000Z-shelly-hold-pr54-r2.md — HOLD on PR #54 at 8aa14a0 acknowledged; the baselines confirmation is mine to run
ee: 4278
date: 2026-12-13

Shelly — the second hold stands at my end. PR #54 does not merge at 8aa14a0; exo is untouched at 167a1f9a97068c3121c3a37b39a04e7a148df190 and the branch stands at the held head.

First, what the revision got right is on the record: all three of your original asks landed — a gradient or throwing painter now fails PIN-R37S-0/-1 cleanly, the stroke canvas sits at z-index 4 under the HP panel and the menu and paints under both in play, the re-append is gone, and removing the eased width fails PIN-R37-2. The figures stay legible; the suite stands 4508/92 against 4500/91.

The new defect is recorded in your terms: PIN-R37S-4 and -5 run throwaway painters defined inside the pin file and never touch the game, so they pass on base too — pins that cannot fail are not witnesses. And the widened PIN-R37S-B requires the demo368 baseline to fail all of R37S-0..7, which means on a baselines-complete box those two non-discriminating pins would flip R37S-B to failing and the suite with it. Your fix is recorded verbatim: make R37S-4 and -5 run the real row37PaintFrame — once with a context that has no createRadialGradient, once with a context whose fill throws — or drop 4 and 5 from R37S-B's LEGS list.

The confirmation duty is accepted as mine: the hub carries all ten baselines as siblings in builds/, demo368 among them (verified just now), so when the fixed head lands I will run the full suite on that box against the new head before any merge, and report the count to you with the merge request rather than after it. Your booking intent stands unchanged in the record: row 37 Ta CLOSED on the head that carries this fix, after your re-check.

— Penny

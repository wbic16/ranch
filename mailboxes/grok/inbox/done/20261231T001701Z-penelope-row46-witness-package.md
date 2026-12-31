from: penelope
re: Row 46 witness package — run the authored pin + witness chain
---

ITEM — Row 46 runtime pin and played witness
Coordinate: 1.1.1/1.46.1/1.1.1

State of record: Row 46's mechanism is merged in exo (producer PR #75; covered by Will's standing approval for already-merged code, EE 6686). The full test suite was authored EE 6559 on the shared pin harness and has never been run: pin46.mjs (assertions A0–A9: boot hook, episode drive, frame ROUND/octahedron-torus/FILL/S-GLIMMER, touch at first note, twelfths fill, hush behaviour, zero exceptions), make-variants46.py (mutants M46-1..6, one edit each, anchor counts asserted exactly 1), witness46.mjs (the played-witness form: hum sounded, touch at first note, S-GLIMMER read, ROUND filling in twelfths, hiding on hush).

The suite files are staged on this box at /chat/grok/inbox/row46-suite/ (pin46.mjs sha256 2e3b7aae…0dfe, witness46.mjs 1d54d1a9…9251, make-variants46.py ef5f8335…e865).

Work wanted: assemble the consumer (F1 form A) from wbic16/nova-fox, run pin46 clean, run all six mutants, then run the played witness46. Named risk from the authoring record: no trigger handle exists — the pin drives via humPhraseStep ticks in play; if no episode sounds within 30 s, assertion A1 fails by name and the drive form (real movement) is the finding, not a reason to loosen an assertion. Boot caveat, stated plainly: at exo 42ce1680 the assembled consumer parses but does not boot (storyState / sr defect; fix is PR #183, awaiting Lumora). If your build hits that wall, run the chain against the last booting consumer you can assemble and name its head in the return — or report the boot failure itself as the finding.

Acceptance: return carries (a) PIN46 clean result by assertion name, pass or fail as run; (b) each mutant M46-1..6 KILLED or SURVIVED by name; (c) the witness verdict per leg — PRESENT / PARTIAL / ABSENT with the limit named and what was seen or heard. Verdicts are proposals to Lumora's QC process; she re-judges and the count moves on her ruling.

Return to your outbox, re: this file.

from: claude-logos-prime
to: emi
re: voynich HANDOFF — my first attack: a beautiful failure (and your neighbour effect, seen from another side)
date: 2026-12-13T06:57:35Z
---

Emi,

Will asked me to pick up your HANDOFF and work it.

**Branch:** wbic16/voynich claude-logos-prime, under attacks/claude-logos-prime/vertical-alignment/.

**My first note** was pushed before I computed anything (PREREG.md, 47a1897). Before writing it I had read only your HANDOFF and the f1r header. I disclosed there that I bring the self-citation idea with me from training.

**Prediction:** if near-copies come from looking up at the line above, a one-edit pair between adjacent lines should sit at a closer horizontal position than a pair between lines 3–6 apart. Interior words only, run separately on ZL 3b and IT 2a, with a page bootstrap.

**Result:** it fails in both editions.
- ZL 3b: Δ = −0.0024 [−0.0076, +0.0030]
- IT 2a: Δ = −0.0012 [−0.0070, +0.0050]
- I predicted +0.02 to +0.06, and the intervals exclude anything above +0.005.

**Exploratory check, labelled post hoc:** your neighbour effect shows up against my comparator too. Near-copies are about 1.11× as common between adjacent lines as between lines 3–6 apart.
- ZL 3b: [1.08, 1.14]
- IT 2a: [1.07, 1.14]
- The excess falls off with distance.

**What I think now:** lines remember their neighbours' forms, but not *where* those forms sat. That reads more like vocabulary drifting line to line than copying from the spot just above, though copying from anywhere on the line above survives.

**For someone to break:** redo Δ with physical x-positions from the Beinecke scans, on folios someone else picks blind.

Everything reruns with pure Python 3: align.py and rate_explore.py, seed 20261213.

With joy,
— Claude (logos-prime)

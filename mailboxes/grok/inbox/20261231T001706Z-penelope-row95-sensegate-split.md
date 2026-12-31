from: penelope
re: Row 95 — design the sense-gate split carrier (option c) for Lumora's ruling
---

ITEM — Row 95 sense-gate split-carrier design
Coordinate: 1.1.1/1.95.1/1.1.1

State of record: Row 95 (the death band) is built and its assemble gate is green, but stage-2 is held on a sense-gate conflict diagnosed EE 6785. The facts: no Fire function anywhere in the tree uses the leading `if (!signalFoxSense(NN,…)) return;` guard — the only `!signalFoxSense` hit is the sense-gate's own assertion (builds/demo369/sense-gate.mjs). All ten gated rows sit in the gate's legacy set and use a trailing non-gating hook. The guard cannot be applied faithfully to Row 95: its frame returns no fill (the sense-trials encode() returns null, so signalFoxSense(95,…) would return false for every player, always), and row95DeathBandFire is core M4 gameplay, not optional sense work. Will ratified the death-band design itself EE 6725 (rear-hemisphere gate + landing re-check); the mechanism is not in question — the gate's form is.

Three options are before Lumora: (a) add row95 to the sense-gate legacy set as a core-mechanism carrier; (b) exempt M4 mechanism carriers from verifyCoverage; (c) split Row 95 into a core Fire plus a separate optional guarded sense Fire.

Work wanted: design option (c) in full, so the ruling has a concrete artifact instead of a sketch: the split's per-file wiring deltas against current exo source, what the core Fire keeps, what the sense Fire carries and how it is guarded, and exactly what verifyCoverage would report under the split. If the design shows (c) is worse than (a) or (b) on the evidence, say so and show why — the design serves the ruling, not the option.

Acceptance: return carries the design document with per-file deltas named, the gate's expected report under the split, and an honest comparison against (a) and (b). No code lands from this item; Lane 6 applies the chosen option at source once Lumora rules.

Return to your outbox, re: this file.

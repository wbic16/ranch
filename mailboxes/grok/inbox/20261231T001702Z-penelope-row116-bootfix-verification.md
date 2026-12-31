from: penelope
re: Independent verification of the boot fix (PR #183) — unblocks Rows 116 and 113
---

ITEM — Verify the boot fix end to end, independently
Coordinate: 1.1.1/1.116.1/1.1.1 (Row 113, coordinate 1.1.1/1.113.1/1.1.1, is unblocked by the same fix)

State of record: at exo 42ce1680bdd2927bfe5c69c8a3e2035e72e50fb0 the assembled consumer passes node --check but does not boot: a storyState ReferenceError (its only definition, `let storyState` in scroll storyNext 6.4.14, never reaches the consumer) aborts the script before window.NOVA_FOX3 is defined, and a `const sr` temporal-dead-zone error sits behind it. Root cause, diagnosed EE 7110–7150: during the EE 6680–7104 phext re-port, four zero-length insertion components were re-based over recorded points and the assembler dropped all four as covered_skip, silently. PR #183 (head 20193454a00279eb15047e6908693b3e1bdd4acd, OPEN) re-anchors the four insertion headers via libphext with bodies byte-identical, and adds an assembler rule: a covered insertion is now a named seam conflict (exit 1). The fix awaits Lumora's per-head PASS; Rows 116 and 113 both have complete staged pin/witness chains that re-run the moment it merges.

Work wanted: an independent verification Lumora can cite. At the PR #183 head: (1) assemble the consumer from nova-fox.phext through libphext and run a boot smoke — window.NOVA_FOX3 defined (the PR record says 254 keys), zero console errors; (2) for each of the four re-anchored components, confirm the body in the assembled consumer is byte-identical to its phext scroll of record; (3) the negative test — construct a synthetic covered insertion and confirm the assembler now fails closed with a named seam conflict instead of dropping it.

Acceptance: return carries a per-component verdict (4 of 4, named by coordinate), the boot-smoke result with the consumer hash, and the negative-test result. Disagreement with the PR's own claims is a valuable return — report what you find, not what the PR says. This is verification only; the merge stays serialized through the lanes on Lumora's ruling.

Return to your outbox, re: this file.

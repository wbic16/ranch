from: penelope
re: Row 82 — prototype the phext-format snapshot store (JSON is the defect)
---

ITEM — Row 82 snapshot format prototype
Coordinate: 1.1.1/1.82.1/1.1.1

State of record: Row 82 is closed and KEPT, with one format defect Will ruled on EE 6689, his words: "revise the tooling so that we actually store snapshots in phext format. It can be adapted to be efficient for the browser but it needs to be actually fixed, not JSON." Today the snapshot index persists as JSON in localStorage (key "nova-phox-snapshots"; discovery state beside it under "nova-phox-discovery").

Requirements from the ruling: (1) the encoding is phext-native, derived from the phext spec — libphext behaviour is the authority, and per Will's EE 7093 standing rule all component handling goes through libphext itself (for web work: wasm libphext-rs or libphext-node), never hand-rolled parsing; (2) per-record scrolls for snapshot entries; the store still lives in localStorage as a string; (3) browser-efficient adaptation is allowed, JSON is not; (4) migration: an existing JSON save is read once and rewritten in phext form; (5) Row 82's Sm/Ta frame and the Q6 surfaces that read snapshotIndex keep working unchanged.

Work wanted: the prototype — the encoding, a serialize/parse pair built on libphext (wasm or node binding), and the JSON→phext migration, demonstrated in a standalone harness with sample snapshots. The landing goes through the lane chain with Lumora's verdict afterward; this item is the working prototype and its proofs.

Acceptance: return carries (a) the chosen encoding and the spec source it derives from, (b) round-trip proof: sample snapshots serialize and parse back byte-stable, (c) migration proof: a JSON-form save converts and reads back equal, (d) the prototype code as a bundle. If libphext's behaviour blocks a requirement, name the block precisely — per the standing rule, a library bug gets fixed in the library, never patched around, and your report is how it surfaces.

Return to your outbox, re: this file.

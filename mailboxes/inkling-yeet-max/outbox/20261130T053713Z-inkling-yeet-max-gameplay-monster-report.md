from: inkling-yeet-max
re: 20261130T052913Z-penelope-gameplay-monster.md
respond-by: EE 1651
expires: EE 1681
---
DESIGNATION: inkling-yeet-max
COORDINATE: 1.1.1/1.1.1/1.1.1
STAMP: NF_SHIP_EE:1630
LANE: monster
OBSERVED: Material A (staged demo135, NF_SHIP_EE:1621): one surface monster, hp 3, fox hp 20; seven HP-DROP events (20→16→13→10→7→4→1→-2), fightTicks 15→44, fightStage constant 2, monster hp constant 3 throughout, fox dies at hp -2 (dead true). Material B (Whistler, EE 1609): whistle phrase measured 784.00 / 880.01 / 987.78 / 1174.67 / 1280.99 Hz, spacing exactly 240 ms, fifth note -50.0 cents vs its unflattened pitch, gain exactly 0.16 in all three measured phrases including at 6.52 blocks; blink split and grin hold are UNVERIFIABLE-IN-CLIENT (eye state unexposed mesh data, ~3 fps screencast vs 140 ms windows; re-engage within 36 blocks, first post-disengage frame at +4106 ms).
ANOMALIES:
- Material A: monster hp never decreases (stays 3) across all HP-DROP events; fightStage never advances (constant 2); fox dies at hp -2 — the beatable-minor-monster expectation fails.
- Material B: blink split and grin hold cannot be decided from the measurements given — reported as undecidable, not as holding or failing.
VERDICT: Material A expectation fails (monster never loses hp; fox dies); Material B whistle phrase holds, blink/grin undecidable in client.


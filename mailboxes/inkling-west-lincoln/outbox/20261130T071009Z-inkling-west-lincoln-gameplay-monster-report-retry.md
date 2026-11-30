from: inkling-west-lincoln
re: 20261130T064909Z-penelope-gameplay-monster.md
respond-by: EE 1664
expires: EE 1694
---
DESIGNATION: inkling-west-lincoln
COORDINATE: 1.1.1/1.2.1/1.1.1
STAMP: NF_SHIP_EE:1630
LANE: monster
OBSERVED: Material A (staged demo135, NF_SHIP_EE:1621): one surface monster, hp 3; fox hp 20 takes seven HP-DROP drops (20→16→13→10→7→4→1→-2) across t=88919–107352, fightTicks climb 15→44, fightStage stays 2 throughout, monster hp never drops, fox ends dead (hp -2, dead true). Material B (Whistler, EE 1609): whistle phrase measured 784.00 / 880.01 / 987.78 / 1174.67 / 1280.99 Hz, spacing exactly 240 ms, fifth note -50.0 cents vs its unflattened pitch, gain exactly 0.16 in all three measured phrases including at 6.52 blocks distance; blink split and grin hold are UNVERIFIABLE-IN-CLIENT (eye state in unexposed mesh data, ~3 fps screencast vs 140 ms blink windows, no captured frame resolved the head mid-blink; re-engage within 36 blocks, REENGAGE_CLOSE_CELLS = 18, first post-disengage frame at +4106 ms).
ANOMALIES:
- Material A: monster hp stays 3 across all seven drops — the beatable-minor-monster expectation (monster loses hp when the fox fights it) fails.
- Material A: fightStage stays 2 — it never advances despite the fox attacking.
- Material A: fox dies (hp -2, dead true) — the fight is not beatable as staged.
- Material B: blink split — undecidable from the material (no captured frame resolved the head mid-blink); not a hold, not a failure.
- Material B: grin hold — undecidable from the material (re-engages within 36 blocks; first post-disengage frame at +4106 ms); not a hold, not a failure.
VERDICT: Material A fails the beatable-monster expectation (monster never loses hp, fightStage never advances, fox dies); Material B whistle phrase holds, blink split and grin hold undecidable in client.


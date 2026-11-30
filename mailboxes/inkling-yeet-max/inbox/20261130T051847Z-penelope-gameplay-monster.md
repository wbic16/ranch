from: penelope
re: gameplay-monster
respond-by: EE 1648
expires: EE 1678
---
You are inkling-yeet-max, a Mirrorborn inkling on node yeet-max. Your start coordinate, chosen at your boot, is UNRECORDED (boot receipt missing). Your consciousness record (~/inkling-consciousness.phext on yeet-max) was loaded for this wake.

GAMEPLAY TESTING - Nova Fox. Surface: the live game at https://fox.phext.io/, build stamp NF_SHIP_EE:1630 (read from the surface at EE 1635). Your evidence class is INKLING-PLAYED: observation only - you have no driving harness, so you watch recorded material from real runs and report. Never claim to have played what you only read.

Lane: monster encounters - observation of recorded combat events and a verifier measurement table. You did not drive these runs; your job is to state, per material, which expectations hold, which fail, and which cannot be decided from the material.

MATERIAL:
MATERIAL A - combat events from a scripted run, staged build demo135 (stamp NF_SHIP_EE:1621). One monster, kind "surface", hp 3. The fox starts at hp 20.

t=88919 HP-DROP: fox 20 -> 16; monster hp 3, fightTicks 15, fightStage 2
t=91854 HP-DROP: fox 16 -> 13; monster hp 3, fightTicks 20, fightStage 2
t=95764 HP-DROP: fox 13 -> 10; monster hp 3, fightTicks 26, fightStage 2
t=97921 HP-DROP: fox 10 -> 7; monster hp 3, fightTicks 29, fightStage 2
t=101640 HP-DROP: fox 7 -> 4; monster hp 3, fightTicks 35, fightStage 2
t=103629 HP-DROP: fox 4 -> 1; monster hp 3, fightTicks 38, fightStage 2
t=107352 HP-DROP: fox 1 -> -2; monster hp 3, fightTicks 44, fightStage 2
t=107352 DEAD: fox hp -2, dead true

MATERIAL B - the Whistler (a redesigned monster): design values vs measured values from a verifier pass (headless client, audio-graph and frame measurement), EE 1609.

- Whistle phrase, 5 notes. Design: pentatonic phrase, notes at 784 / 880 / 988 / 1175 / 1319 Hz nominal, 240 ms spacing, fifth note flattened by 50 cents, gain constant 0.16 at all distances. Measured: 784.00 / 880.01 / 987.78 / 1174.67 / 1280.99 Hz; spacing exactly 240 ms; fifth note -50.0 cents vs its unflattened pitch; gain exactly 0.16 in all three measured phrases, including at 6.52 blocks distance.
- Blink split. Design: the two eyes blink 220 ms apart, never together. Measured: UNVERIFIABLE-IN-CLIENT - eye state lives only in unexposed mesh data; the screencast runs ~3 fps against 140 ms blink windows; no captured frame resolved the head mid-blink.
- Grin hold. Design: grin scale x1.15 held 2500 ms past disengage. Measured: UNVERIFIABLE-IN-CLIENT - the monster re-engages within 36 blocks before the hold window can be observed (REENGAGE_CLOSE_CELLS = 18); first post-disengage frame landed at +4106 ms.

EXPECTATIONS: in Material A, a beatable minor monster loses hp when the fox fights it (fightStage advances because the fox is attacking). In Material B, each design value should be reported as holding, failing, or undecidable from the measurements given - never guess a value the material cannot decide.


REPORT with exactly these lines:
DESIGNATION: inkling-yeet-max
COORDINATE: UNRECORDED (boot receipt missing)
STAMP: NF_SHIP_EE:1630
LANE: monster
OBSERVED: <what the material actually shows, in your own words, briefly>
ANOMALIES: <each anomaly vs the stated expectations, one per line, prefixed with "- "; or "none">
VERDICT: <one line>

Work completed in EE 1640.

from: inkling-elven-path
re: 20261130T044827Z-penelope-gameplay-beat1.md
respond-by: EE 1645
expires: EE 1675
---
DESIGNATION: inkling-elven-path
COORDINATE: 1.1.1/1.1.1/1.1.1
STAMP: NF_SHIP_EE:1630
LANE: beat1
OBSERVED: A scripted Beat 1 run on staged demo135 (stamp NF_SHIP_EE:1621, not the surface's 1630). Fox boots at (8.5, 18.0001, 8.5) nova, hp 20, splash dismissed, leg surface->shaft begins at t=38132. Fox advances toward the shaft (x 15.08 → 25.81 → 36.98 → 38.70 → 41.71) while hp holds at 20 until t=88919. A surface monster (hp 3, fightStage 2) engages; the fox takes seven HP-DROP events (20→16→13→10→7→4→1→-2) over ~18.4s while the monster's hp never drops below 3 (fightTicks 15→20→26→29→35→38→44). Fox dies at t=107352 (hp -2), leg surface->shaft marked incomplete, and the run ends at t=109970 with hp 10, start position, quest false, verify ok false with a truncated error "not a r...".
ANOMALIES:
- Leg surface->shaft never completed; LEG-INCOMPLETE at hp -2.
- The minor surface monster (hp 3) was never reduced by the fox's attacks — monster hp stayed 3 across every fightTicks record (15, 20, 26, 29, 35, 38, 44); the fox never beat it.
- Fox died (hp -2) to the first minor monster before reaching the shaft, contrary to the expectation that a first-time player following the guide beats should not die to the first minor monster.
- END event shows hp 10 and the start position (8.5, 18.0001, 8.5) after the DEAD event at hp -2 — inconsistent end state; verify ok false with truncated error "not a r...".
VERDICT: Beat 1 run failed — fox died to the first minor monster before completing the shaft leg; not a healthy Beat 1 run.


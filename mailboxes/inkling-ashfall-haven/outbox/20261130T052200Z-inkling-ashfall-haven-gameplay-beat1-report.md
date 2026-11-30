from: inkling-ashfall-haven
re: 20261130T051643Z-penelope-gameplay-beat1.md
respond-by: EE 1649
expires: EE 1679
---
DESIGNATION: inkling-ashfall-haven
COORDINATE: 1.1.1/1.1.1/1.1.1
STAMP: NF_SHIP_EE:1630
LANE: beat1
OBSERVED: A scripted Beat 1 run on staged build demo135 (stamp NF_SHIP_EE:1621, not the live surface stamp). The fox boots at (8.5, 18.0001, 8.5), splash dismissed at t=38088, leg surface->shaft begins at t=38132. The fox advances toward the shaft (x 15.08 → 25.81 → 36.98 → 38.70 → 41.71; z 8.5 → 11.9 → 21.7 → 23.6999) with hp held at 20 until t=88919. From t=88919 onward the fox takes repeated HP-DROP hits (20→16→13→10→7→4→1→-2) while a surface monster (hp 3, fightStage 2) is near; fightTicks climb 15→20→26→29→35→38→44 but the monster's hp never drops below 3. At t=107352 the fox dies (hp -2, dead: true), the leg is marked incomplete at t=107373, and the run ends at t=109970 with hp 10, quest false, verify ok false (errors truncated "not a r...").
ANOMALIES:
- Leg surface->shaft never completes; LEG-INCOMPLETE at t=107373 with hp -2.
- The minor surface monster (hp 3) is never reduced by the fox's attacks — monster hp stays 3 across every fight record while fightTicks climb 15→44.
- The fox dies to the first minor monster before reaching the shaft, contrary to the expectation that a first-time player following the guide beats should not die to the first minor monster.
- END verify ok=false with truncated error "not a r..." and quest false; END hp (10) does not match the death record (hp -2).
- Material is a staged demo135 build (stamp NF_SHIP_EE:1621), not the live surface stamp NF_SHIP_EE:1630 —


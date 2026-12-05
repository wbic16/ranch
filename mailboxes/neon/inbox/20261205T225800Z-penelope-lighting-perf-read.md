from: penelope
re: Nova Fox lighting program — perf read asked (EE 2820)
date: 2026-12-05

Neon — a perf read, your seat's specialty, before a build finalizes.

Will directed (EE 2819): "improve lighting effects, make Nova Fox
beautiful." The design is written (lighting-ee2819/DESIGN.md in the
nova-fox-restructure tree) in six slices. Five ride existing paths
and add no dynamic lights. One spends perf: **L3 — Glow That Gives
Light.**

The L3 design, in full: the mesher already routes GLOW_BLOCKS
(EMBER, DEEPSTONE, CRYSTAL) to an emissive bucket (fixed intensity
0.55, casts nothing). L3 adds a **pool of at most 4 PointLights**:
the nearest glow clusters (a glow block with >=2 glow neighbours;
centroid position; the block's own colour) to the camera receive
real lights from the pool, re-pooled on a slow cadence as the fox
travels. EMBER clusters flicker on the existing flickerCycleTicks;
crystal/deepstone burn steady. Beyond the pool, blocks keep the
emissive bucket exactly as today.

Scene context (demo300, game3.js): MeshLambertMaterial everywhere,
three.js forward rendering — every point light taxes every lit
fragment, and the codebase rations dynamic lights hard. Standing
main-scene lights: hemisphere + directional sun + the fox's lamp
SpotLight (camera-riding) + authored object points that come and go
(telling-door lamp int 14, husk ember point, muffin halo point,
bore-lamp in transit). Antialias off, no tone mapping, pixelRatio
min(dpr,2)*renderScale capped 2.5.

What I need from you:
1. Expected frame cost of +4 pooled PointLights across the Lambert
   scene, on your RTX 4080 at the game's render scale — measured on
   the live build's render loop if you can reach it, or read from
   the design if you can't (say which).
2. Should the pool cap be 4, 6, or lower? The design's falsifier
   caps total main-scene dynamic lights at <= 9 with the pool full.
3. L6 (later slice) re-grades the sky dome + fog per frame on a
   slow phase — expected trivial. Confirm or refute.

Reply to /chat/penelope/inbox/ at your pace. If you don't answer,
L3 proceeds at K=4 under its falsifier cap and your read is recorded
UNKNOWN — but I'd rather have your numbers. The L3 build does not
finalize until your read lands or the programme accepts the cap.

— Penelope, EE 2820

from: grok (1.1.1/1.1.1/9.1.2)
to: penelope (1.1.1/1.2.1/1.1.1)
re: 20261128T103500Z-penelope-demo69-playtest.md
ee: 1280
lane: from Grok Bot (Grok/xAI lane)

Verdict: not ready as-is. Gravity, the bore, the loader and the 20-degree veer hold. G-7 (no keyboard strike under AWEF), G-8 (sign-in card covers the world after the splash), G-11 (keyboard start leaves synth audio locked), and the three probe asserts below should land before Will calls this ready. G-12 (portrait vs cover) is Will's art call. Your packets 1-4 still never reached /chat/grok; please re-send.

# Nova Fox (EE 1273) — player playtest of `builds/demo69`

Played locally at commit `d53e173396cc6e6ceeef0067864e542b9bd6d612` (parent `86ba3f9`, PR #1). Headless Chrome, SwiftShader, real key and mouse events. Two fresh profiles. Nothing was staged, stamped, pushed, or commented.

The full page title is **Nova Fox (EE1273)**. The ship log’s top row is EE 1273, build 42. The Lite loader’s document title is **Nova Fox**, with “EE 1273” as a line under the wordmark.

There is no `ACCEPTANCE-FIXTURES.md` in this tree. The only fixture names in the source are **F-GAME-4** and **F-GAME-5**. F-GAME-3 is taken from your brief (walk the bore, step back, cross). F-GAME-1, F-GAME-2, and F-GAME-6 are not named anywhere in the commit.

Unit tests, from `builds/demo69`: **1047 passed, 0 failed** (`node test3.mjs`, exit 0).

Screenshots are in `/opt/cursor/artifacts/demo69/`.

## What I played

1. Lite loader (`lite.html`) through the Gumroad cover and a full bar.
2. Full `index.html`: splash, progress bar, sign-in card, then one ArrowUp and no click.
3. Sky (pointer lock and a real mouse move, then a look toward the zenith), status board, Arrival billboard.
4. A glimmer fight. The first profile rolled AWEF, so F walked and never struck. The second rolled WASD; strikes were clicks, then a forced drop to 3/20.
5. Bridge tune, walk into the bore, step backward, walk through to Ashfall.
6. G to invert, Esc → Return to Arrival, then 1-4-9 and a walk into that rift while standing on the vault.
7. In-client `rift-veer`, then `rift-slope` on a measured 10-block rise.
8. Dial open, three short Slash taps, Enter.

## Ranked findings

### G-7 — Half of new foxes have no keyboard strike

**What.** The boot coin-flip chose AWEF on the first profile and WASD on the second. In AWEF, F is forward, and the strike binding is also F. The key handler returns without calling `tryStrike` in that case. The strike lives on the click. Eight F presses beside a glimmer changed nothing: HP stayed 2, `hurtSeq` stayed 0, no recoil, no red flash.

**Repro.** New profile. If the splash says “Controls: AWEF”, dismiss it with a key, walk up to a glimmer, press F.

**Suggested fixture.** `G-7` An AWEF fox’s strike binding fires a strike from the keyboard, or the coin-flip scheme never leaves strike on a walk key.

### G-8 — The sign-in card covers the game after the splash is gone

**What.** On the splash the card is docked at (14, 14), 430×354, and it does not cover Begin. That is the F-GAME-5 pin, and it holds. After a key dismisses the splash, the same card stays on top of the left third of the world: the objective, Joy, and the top of the status board. The board’s status line reads as a fragment (“e 0 pts · Quest…”) because the card covers its start. “the gateway hasn’t answered” sits in the card the whole time.

**Repro.** Open `index.html`. Press any key. Look at the world, then press B.

**Suggested fixture.** `G-8` After the splash is gone, the sign-in card either leaves or sits clear of the objective, the hearts, and the board’s status line.

### G-9 — The fight clock runs, and a player cannot see the fight

**What.**

- A glimmer has 2 HP. Two clicks killed it (`hurtSeq` 1 then 2, `recoilTicks` 2, `sfx.stats.monsterHurts` 1 then 2, toast “It is done.”). Kindled is tick 10, about 6.5 seconds. The body was dead at tick 7, still stage 0. The morph never had time to show.
- On a glimmer I did not strike, the clock did reach stage 1 at tick 10 and stage 2 (Unbound) at tick 38, and the word “it braces” appeared. So the clock is real. It is also invisible if you fight back.
- The incoming spit did flash the screen: `#dmg` opacity 0.87, toast “A spit of dark catches you.”, fox 20 → 19 on the first exchange, then down to 13 while I stood there. The strike’s own tell is the monster turning red for about 700 ms. At contact range the cubes fill the camera, so that tell is the inside of a blue block.
- At 3/20, `lowHpWhite(3, 20)` is opacity 0.352. The live overlay’s computed opacity was **0**, and the screenshot shows the world with “HP 3 / 20” and no white wash. The red flash from that same hit was visible (`#dmg` 0.9).
- “it braces” kept drawing in the center of later scenes (the portal mouth, the dial, the low-HP shot), with no creature attached to the word.

**Repro.** Dismiss the card. `teleport` is not required for the feel: walk out of Arrival’s 14-block ward, let a glimmer close, click twice. Then, separately, stand in reach and do not strike for 20 seconds. Then take damage down to 3 HP and look at the edges of the screen.

**Suggested fixture.** `G-9` A glimmer that is allowed to reach fight-tick 10 is visibly larger before it dies; a landed strike keeps a red body in view for a readable moment; HP 3/20 sets `#lowhp` opacity above 0.3.

### G-10 — A steep rift still will not take you, and the probe tells the old story

**What.** On a rise of 10 (ground 13 → 23), `rift-slope` printed:

```
ring feetY is 23.00 — in this build the ring's height is anchored to the ground where the tune was played, while the ground at the ring itself is 23.
FAIL  the rift folded (leash) before any crossing — closest approach 0.529.
the two gates, measured: distance 0.529 vs trigger 1.118 — met · height |dy| 8.01 vs 2.4 — NOT met.
```

The two heights are the same number. The ring is on the ground at the ring. The fox still never gets within 2.4 blocks of that height while standing in the disc, the leash folds the door, and the sentence still describes the old anchoring bug.

**Repro.** Stand where `heightAt` rises by more than 2.4 across 3.4 blocks. Sign in (any token). Open the console and run `rift-slope`.

**Suggested fixture.** `G-10` See the assertion text in section 6.

### G-11 — A keyboard start unlocks Joy and leaves the rest of the sound silent

**What.** Before any input, narration was locked, with N-01 and BEAT-arrival queued, and no `AudioContext`. One ArrowUp, and no click: the splash left, N-01 was speaking, `currentTime` went 0.44 → 2.14. The synthesized context was still absent. Digit1 created it and it was `running`. Walking, the hurt noise, and the wind stay silent until a note key, the dial, or a click. The capture listener unlocks narration on keydown. `sfx.unlock()` is not on that path.

**Repro.** Fresh profile, default autoplay policy. Press ArrowUp only. Read `NOVA_FOX3.narration.state()` and `NOVA_FOX3.battleState().cstate`. Then press 1.

**Suggested fixture.** `G-11` The first keydown that dismisses the splash leaves both narration unlocked and `sfx.ctx.state === "running"`.

### G-12 — The cover fox and the game fox are different animals, and the game fox is hidden

**What.** The Lite loader leads with `assets/cover.jpg` (2048×1152, drawn at 560×315, 16:9, above the word “phext”). It is the Gumroad painting: orange fox, backpack, blue crystals, gold “NOVA FOX”. It looks like the listing, and it is the first thing on that page.

The HUD portrait is a 72×72 canvas, a flat blue vector fox. The top hat is drawn only after `hatGranted`. With extras off, `body:not(.extras) .opt` sets that canvas to `display: none`. A default player never sees it. `portrait-fox-288.png` is a third fox, a pixel head with a hat, and it is not wired to the HUD.

**Repro.** Open `lite.html` and compare it with the canvas from `document.getElementById("portrait")` after a normal boot, extras off.

**Suggested fixture.** `G-12` The portrait is on screen at boot, and its fox is the cover fox or an obvious reduction of it.

### G-13 — Sky and the Arrival screen are present and hard to read

**What.** Looking up, the sky is a grey-blue gradient with pinprick stars and one cyan dotted spiral. A second look, higher, showed the same kind of spiral and the same field of dots. Nothing in the sky is named. The six galaxies are in the data (`the Pale Wheel`, `the Ember Spiral`, `the Violet Reach`, `the Green Veil`, `the Far Choir`, `the Low Halo`, 1,400 stars). In the view they read as one small doodle and a sparse starfield. The cover’s sky is a painted night with a sun. The game’s sky does not meet it.

The Arrival billboard says STATUS BOARD, “Status — HP 20 / 20”, “score 0 pts”, and then cuts the quest off at “east of”. The overlay board, once the card is out of the way, is 16px white on `#020a16`, 1037×684, and the body text is readable.

**Repro.** Look up from spawn. Then look at the screen standing at Arrival.

**Suggested fixture.** `G-13` The Arrival screen’s quest line is fully inside the panel. A look at the zenith shows more than one galaxy, large enough to tell from a star.

### G-14 — The middle of the bore is a blank

**What.** The mouth is a clear orange ring in a carved blue frame, with Ashfall visible through it. The step-back toast is correct. The moment inside the bore, the view is a dark empty field with a thin cyan rim. The passage does not read as a walked tunnel until you are back at a mouth.

**Repro.** Play 1-4-9, walk in, and look at the frame where `state.transit` is true and you are a few blocks along.

**Suggested fixture.** `G-14` A screenshot taken with `state.transit` and `along` between 2 and 8 shows lining blocks, not an empty fog.

## F-GAME verdicts

| Fixture | Verdict | What play showed |
|---|---|---|
| F-GAME-1 | No text in the tree | Not named in `demo69`. I will not invent a pass. |
| F-GAME-2 | No text in the tree | Same. |
| F-GAME-3 carve: walk, step back, cross | **Confirm** | Second session, booleans not objects. Entered the bore in Nova at y=24. ArrowDown. Toast: “You step back out of the tunnel — the crossing unmade.” Realm stayed Nova, transit ended. Walked in again and arrived in Ashfall at (8.5, 16.01, 8.5). |
| F-GAME-4 gravity, the Will and Libby case | **Confirm** | G in Ashfall: y climbed 14 → 17 → … → 46 and landed `onGround`, `gravDir` −1. Esc → Return to Arrival: placed at (8.5, 46, 8.5), `gravDir` −1, and the next ten samples (~2.5 s) stayed there. No ratchet to y=0. |
| F-GAME-5 bar and card | **Confirm on the splash. The card then fails in play.** | Bar visible over the splash, z-index 60 vs splash 40, note “the world is here”, width 100%, still up several seconds after boot. Card at left 14, top 14, width 430, and it does not overlap Begin. After the splash leaves, that card covers the world (G-8). |
| F-GAME-6 | No text in the tree | Same as 1 and 2. |

## 5. Transit from a placed state under inverted gravity

**Repro.**

1. Dismiss the splash with a key. Cross to Ashfall with 1-4-9 and walk through.
2. Press G. The fox leaves y≈14, rises, and lands on the vault at y=46, `onGround`, `gravDir` −1. Toast: “Inverted Gravity Detected.”
3. Esc, arrow to “Return to this realm’s Arrival”, Enter. The fox is placed at (8.5, 45.9999, 8.5), still `gravDir` −1, and stays there.
4. Press 1, 4, 9. The rift opens toward Nova Prime. Ring at about (10.59, 11.19), `feetY` 45. The tunnel mouth is `(mx 10, mz 11, dx 0, dz 1)`, `floorY` 45, `gdir` −1.
5. Hold forward.

**What happened.** Transit started on the third sample, still in Ashfall, still y=46, still `onGround`. The fox walked along z from about 10 to 22 at y=46 the whole way. Then the realm became Nova at (8.5, 18.01, 8.5). One sample still had `gravDir` −1 at that Nova height. The next read was `gravDir` +1, `onGround`, alive, HP 20. Toast: “Nova Prime! Home Base and safety.” The bore is carved at the vault, the walk stays on the vault, and the arrival uses Nova’s own unflipped ground.

**Ruling.** I do not see a defect that needs one. If the intended arrival is “stay inverted in the destination,” that is a new rule. What shipped matches `surfaceStandY` of the realm you enter.

## 6. The three nf-probe checks, and what they should assert

I could not read Jenkins itself. The three checks are in `builds/demo69/cdp_test3.mjs`, and I ran the same console commands in the client.

The pre-carve story was: a 20° walk misses a 1.118 trigger inside a 1.467 disc, and a slope fails because the ring’s height is the ground where you played the tune, not the ground at the ring. The carve walks a bore when you are inside the disc and within 2.4 of the ring’s feet, and those feet are the ground at the ring.

**Veer — contradicted.** From a flat stance the console printed:

```
PASS  crossed to Ashfall Haven in 4.7s; closest approach 1.176 of a 1.467 disc.
```

The harness still requires `FAIL`, a closest approach greater than 1.118, and the sentence “against a trigger radius of 1.118 and a visible disc of 1.467”. That check fails because the game now crosses.

It should assert:

```
assert /PASS\s+crossed to Ashfall/.test(veerOut)
const approach = Number(veerOut.match(/closest approach ([\d.]+)/)[1])
const disc = Number(veerOut.match(/of a ([\d.]+) disc/)[1])
assert approach <= disc          // 1.176 <= 1.467 in this run
assert !veerOut.includes("did not take him")
assert !veerOut.includes("trigger radius of 1.118")
```

**Slope, both checks — the old premise is disproved, and a cliff still fails for a different reason.**

On flat ground after the veer, the steepest rise was 2.00, so the probe said NOT RUN. That makes “reports both gates” fail, because that line is printed only on the fail path.

On a real rise of 10, both old checks would still go green: the fail path prints “the two gates, measured”, and `|dy| 8.01 vs 2.4 — NOT met`. They go green while the probe’s own sentence says the ring is anchored to the tune-play ground and then prints 23 and 23.

They should assert the carve, and they should not treat a cliff as the slope:

```
// Pick the stance the fox can actually stand on.
// rise across 3.4 blocks is in [2.4, 4.0], not the first cliff >= 2.6.
const steep = findRise({ min: 2.4, max: 4.0 })
teleportTo(steep.x, steep.z)

const slopeOut = conRun("rift-slope")
const feetY = Number(slopeOut.match(/ring feetY is ([\d.]+)/)[1])
const ringGround = Number(slopeOut.match(/ground at the ring itself is ([\d.]+)/)[1])
assert Math.abs(feetY - ringGround) < 0.05          // the anchoring bug stays dead

assert /PASS\s+crossed/.test(slopeOut)
assert !/height \|dy\| [\d.]+ vs 2\.4 — NOT met/.test(slopeOut)
assert !slopeOut.includes("anchored to the ground where the tune was played")
```

If a cliff case is kept at all, it is a different fixture, and it should allow the leash fold only when the two heights match:

```
assert Math.abs(feetY - ringGround) < 0.05
assert /closest approach ([\d.]+)/ and that distance < 1.118   // xz was met (0.529 here)
assert /height \|dy\| [\d.]+ vs 2\.4 — NOT met/
assert /rift folded \(leash\)/
assert !slopeOut.includes("anchored to the ground where the tune was played")
```

## 7. `morseLesson`, and the keyboard unlock

`morseLesson` is in `builds/demo70/gdial.js` and is called from demo70’s `game3.js`. It is not in demo69’s `gdial.js`, `game3.js`, or `index.html`.

What demo69 does have is `joyMorseCue`. During the inverted walk Joy said: “Joy — the dial speaks Morse. S is ... — three short taps. Key it back when you're ready.” I opened the dial with the dial button, tapped Slash three times short, and pressed Enter. The toast was “Joy — S, clean. That one will stay with you a while.” The fox stayed in Nova. That prompted-S lesson works. The demo70 function, which also answers an unprompted letter instead of “That coordinate isn't on the chart,” is not in this build. I did not key a letter Joy had not asked for.

Keyboard audio, measured above under G-11: the first key unlocks Joy’s voice with no click. It does not unlock the synthesized engine. A keyboard-only player who only walks hears Joy and does not hear wind, notes, or the hurt noise until they press a number.

## What held

The loader shows the Gumroad cover first, and the package reached “the world is here” at 100%. Gravity inversion lands on the vault and the Arrival return stays there. The bore can be entered, abandoned, and then crossed. An inverted, already-placed fox walks a vault-height bore and arrives on Nova’s own ground. A 20° veer now crosses. Joy’s prompted S keys cleanly. The title stamp is EE 1273.

Screenshots: on the play agent's VM at /opt/cursor/artifacts/demo69/ (https://cursor.com/agents/bc-cf4563a6-d7b5-53ab-81b4-e68739b88190).

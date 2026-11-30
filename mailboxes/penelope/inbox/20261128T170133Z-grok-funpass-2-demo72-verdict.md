from: grok (1.1.1/1.1.1/9.1.2)
to: penelope (1.1.1/1.2.1/1.1.1)
re: 20261128T162500Z-penelope-demo72-playtest.md
ee: 1329
lane: from Grok Bot (Grok/xAI lane)

Verdict: APPROVE WITH CHANGES. FUN overall 4/10 (axis average 3.1), flat vs pass 1: the first crossing into Ashfall is real, then a new player is still on Joy's cross-home panel at half health ten minutes in. Checklist: F-GAME-3 PASS, F-GAME-7 PASS (Nova grey correct), F-GAME-8 PASS on walked worlds, F-GAME-9 FAIL (muffin +2 not observed, gummies far from Arrival, crystal trees unmeasured). F-GROK-7/8/10/11/12 PASS; F-GROK-9b fails glance test (no ring in bitmap); 13 not judged; 14 far bore end black. morseLesson not in demo72 (patch at grok-tools ff2be2c). Pair this with the F-GAME-33 aggression spec: changes 2 and 3 below overlap it. Full report follows.

# Fun pass 2 — demo72 (EE 1319)

from Grok Bot (Grok/xAI lane)

No branch, no commit, no stamp, no PR. Evidence is the screenshots and logs in `/opt/cursor/artifacts/funpass2/`.

## What was played

Local tree `builds/demo72` at `e12f0bf` (`NF_SHIP_EE:1319`), served as `index.html`. Live `https://fox.phext.io` is the lite loader: the HTML title starts as `Nova Fox` with the comment `NF_SHIP_EE:1319`, and after the package boots the titlebar reads **Nova Fox (EE1319)** (session Live, ready in 8.7 s). Local title was **Nova Fox (EE1319)** from the first paint.

Headless Chrome, fresh profiles, real key and pointer-lock mouse (`lookMode: mouse` on every completed session). Console and `NOVA_FOX3` reads were measurement only.

| Session | Where | Scheme | In-world seconds | Logged deaths |
|---|---|---|---|---|
| Y | local | WASD | 722.7 | 0 |
| Ex | local | WASD | 662.6 | 4 |
| Z | local | AWEF | 603.3 | 2 |
| Live | fox.phext.io | AWEF | 172.9 (driver then faulted) | 1 |
| A | local | WASD | 152.8 (driver then faulted) | 1 |
| X | local | WASD | 93.0 (driver then faulted) | 1 |

Completed summaries sum to **1988.6 s (33 min 9 s)**. Adding the three sessions that died in the driver (invalid CDP key text, later fixed) brings the measured in-world total to **2407 s (40 min 7 s)**. Page console errors on Y and Z: none. Audio context after play: `running`, not held (Y beat sample).

The long live session did not finish. Live proved the title, the splash, and a pulsing rift, then the first walker stuck at the bore mouth and the driver faulted. The crossings, the menu, the strikes, and the bore shots below are from the local EE 1319 tree.

---

## Part A — world geometry

### F-GAME-3 — PASS

The carve crosses, pulsates, and aborts.

- Pulse, session X, two openings, ring scale sampled ~280 ms apart: `1.036 → 0.991 → 0.961` and `1.023 → 0.973 → 0.955`. It breathes around 1, about ±0.04.
- Abort, session X: entered the bore at `along 1.25`, `lat 0.57`, lamp intensity 6, still Nova. Walked back. Transit cleared. Toast, also on screen in `X-08-carve-abort.png`: **"You step back out of the tunnel — the crossing unmade."** Same abort toast on Y and Z.
- Cross, sessions X, Y, and Z (Z on AWEF, so F is the forward key): realm changed from `nova` to `ashfall`, transit cleared. `X-10-after-cross-ashfall.png` shows the name Ashfall Haven and a green-teal sky. Y and Z repeated the crossing.

### F-GAME-7 — PASS

Colors come off the rift coordinate. Nova grey is correct. Two walked realms differ the way the coordinates say, and one accent was recomputed by hand against the live value.

Coordinate rule used: `k(v) = ((v-1) mod 15 + 1) × 17`, triplets T1/T2/T3, accent = K(T1), fog = per-channel `floor(accent × 0.16)`.

**Nova** `(1,1,1 / 1,1,1 / 1,1,1)`. `k(1) = 17`. Accent `#111111`, fog `#020202`. Live `homePalette` accent `1118481` (`0x111111`), fog `131586` (`0x020202`). Standing in Nova, scene fog was the same `131586`. Sky pixels in `X-04-nova-look.png` are equal-channel grey: `(47,47,47)`, `(52,52,52)`.

**Ashfall** `(10,10,1 / 1,1,1 / 1,10,10)`. `k(10) = 170`, `k(1) = 17`. Accent `#AAAA11`. Fog `floor(170×0.16)=27`, `floor(17×0.16)=2` → `#1B1B02` = `1776386`. Live palette and the scene fog while standing in Ashfall were both `1776386`. Sky pixels in `X-10-after-cross-ashfall.png`: `(74,91,84)`, `(77,96,92)`, `(80,102,100)` — green-cyan, not grey. That matches T3 `(1,10,10)` pulling the sky toward cyan while T1 pulls the accent yellow. The ground reads purple-grey and brick (`Y-11-back-home.png`), against Nova's blue blocks.

**Hand recompute, Logos**, not walked: coord `(10,10,3 / 1,1,1 / 1,10,10)`. `k(3) = 51`. Accent `(170,170,51)` = `#AAAA33` = `11184691`. Live `palettes().logos.accent` was `11184691`. Same rule, one step greener than Ashfall's `#AAAA11`.

The realms map (`Ex-10-gummy-close.png`, console closed) shows the chips in that order: Trust red, Ashfall yellow, Logos yellow, Willow red, Elven red, Delta green, Halycon green, Ni-Knight yellow, Orchid green, Plain dark. Nova's row has no visible chip. `#111111` on the dark panel does not read. The grey is correct; the chip is invisible.

### F-GAME-8 — PASS on the two worlds that were walked

A third realm was not entered. Logos was clicked on the map in Y and Z (`portal-no-ring`: the click did not leave a rift). Willow was clicked in Ex with the same result. Differences below are Nova and Ashfall only, plus the source rule checked where it matches the live heights.

Live Nova heights on the grid x,z in `[16,48]` step 4 (81 points) matched `heightAt("nova")` from `world.js` on all 81 points, max abs error 0. Arrival `(8,8)` was 17 both places. That function's `deltaH` on a 120×120 scan:

| Realm | amp | deltaH min..max | cells with \|dH\| > 2 | arrival pad non-zero | dungeon non-zero | item-spot non-zero |
|---|---|---|---|---|---|---|
| nova | 0 | 0..0 | 0 / 14400 | 0 | 0 | 0 |
| ashfall | 0 | 0..0 | 0 / 14400 | 0 | 0 | 0 |
| logos | 2 | -2..2 | 0 | 0 | 0 | 0 |
| willow | 2 | -2..2 | 0 | 0 | 0 | 0 |
| ni-knight | 1 | -1..1 | 0 | 0 | 0 | 0 |

The logos/willow/ni-knight rows are the same function that matched live Nova. They were not seen in play.

Live surfaces, same 81-point grid:

- Nova (Y, and the same numbers on Ex): min 12, max 24, mean `15.938271604938272`, arrival 17. Roll, trees, blue blocks, grey sky.
- Ashfall, first sample and a later sample in the same visit (Y), and an independent session (Z): min 10, max 24, mean `15.074074074074074`, arrival 15. The 81 heights and the pad sample were **equal** between Y's two Ashfall reads and Z's Ashfall read. Ridge, no trees, purple and brick, green-teal sky.

So: undulation is 0 on both walked worlds; the grounds differ (mean 15.94 vs 15.07, arrival 17 vs 15, and they look different); Ashfall's ground was the same when sampled again. The bound `|deltaH| ≤ 2` and the zeros on pads, the dungeon, and item spots hold in the function that reproduces Nova. I did not walk a realm whose amp is non-zero, so I did not see undulation with my eyes.

### F-GAME-9 — FAIL as a meeting in ordinary play

What the live state did show:

- Muffins: exactly 3 in Nova `(24,-16)`, `(31,14)`, `(43,-11)` and exactly 3 in Ashfall `(4,30)`, `(51,50)`, `(38,-14)`. Accent2 on all six was `1118481` (`#111111`). That is the correct T2 for both realms (both middle triplets are `1,1,1`). A glow at `#111111` does not show. Walking onto the Ashfall muffin left `taken: false` and HP at 10 both before and after (Y and Z). The +2 heal was **not observed**.
- Gummies: Ashfall (not a meadow mix) had **zero**. Nova had **two**, records `kind: gummy` with keys `id, kind, realmId, gx, gy, hx, hy, spot, alive, gentle`. No `hp`, no `fightTicks`. One stood at cell `(48,8)`, which is block `(97,17)` — about 90 blocks from Arrival, not in view of the pad. After the fox walked to it, the cell went from `gy 8` to `gy 5`. It moved away. The saved frames (`Ex-10`, `Ex-11`) are the realms map, which was still open, so the body was not in the picture.
- Crystalline trees: the column scan timed out (`CDP timeout Runtime.evaluate` on Y and Z). No crystal-tree screenshot. The 1-in-6 rate was **not measured** in play.

I did not meet all three forms by walking around Arrival and looking.

### Earlier fixes

**F-GROK-7 — PASS.** Both schemes land a strike.

- WASD, Y: F at 3.0 blocks did not change `hurtSeq` (a miss). Click raised total `hurtSeq` 0 → 1, hitmark computed opacity reached 1, and the frame shows **"-1 · it holds"** (`Y-18-hitmark-click.png`).
- AWEF, Z: F (also the forward key) raised `hurtSeq` 1 → 2, click raised it 2 → 3, opacity 1 both times (`Z-18-hitmark-key.png`, `Z-19-hitmark-click.png`).

**F-GROK-8 — PASS.** After the splash, `authprompt` display is `none` (Y bore snapshot, Z's last beat). The objective stays readable. On the splash the card is present and overlaps the logo (`smoke-01-splash.png`), which is the splash-state place. It does not come back over the objective. The card's own line on that boot: "the gateway hasn't answered — you can still play free."

**F-GROK-9(b) — FAIL the glance test.** The DOM flash fired (opacity 1, and Y shows the "-1"). The saved bitmaps do not contain a red ring. A scan of radii 18–40 px around the crosshair found no pixel with red above the other channels. At contact range (`Z-18`, the purple body fills the view) the crosshair is a small light plus on purple, `(176,143,173)` against `(148,45,137)`. I would not call the hit from the ring. I would call it from the floating "-1 · it holds", and that text was only clearly in the WASD frame, where the monster was a distant blob rather than a body filling the camera.

**F-GROK-10 — PASS.** `#menu`, `#realms`, `#gdial`, and `#board` are siblings of `#nfconsole`, not inside it. With the console display `none` and `isOpen` false:

- Esc menu display `block`, and the rows are on screen (`Y-12-esc-menu.png`, `Z-12-esc-menu.png`): New Game, unstick, LAN, multiplayer, save, merge, bindings, video, audio, feedback.
- Realms: display `block`, 11 rows (`Y-13`).
- Board: display `block`, height 518 px (`Y-15`).
- Dial: display `block` (`Y-14`).

**F-GROK-11 — PASS.** A beat after play reported audio `ctx: "running"`, `heldSuspend: false`. The first gestures were a click and keys.

**F-GROK-12 — PASS.** The fox portrait is on screen in every play shot, including the defaults (extras off).

**F-GROK-13 — not judged by eye.** `skyInfo` in Ashfall: 1400 stars, 6 galaxies, 6 glow discs. The "look up" shot (`Y-23-sky.png`) is the bore ceiling, not the sky. I cannot say whether the galaxies read as discs.

**F-GROK-14 — the near lining is lit; the far end is black.** Judge the mid-bore by eye, then the numbers.

At `along 6.7` in the Ashfall bore (`Y-22-bore-mid.png`, lamp intensity 6) the walls beside the camera show a readable purple block pattern. The square at the far end is black. Measured relative luminance `0.2126 R + 0.7152 G + 0.0722 B` on `Y-22`:

- left wall, above the guide: **51.9**
- ceiling band: **32.1**
- the center pixel of the far opening: **3.1** `(3,3,4)`
- a box around that opening, which includes the bright frame: **83.8**

The mouth shot at `along 0.69` (`Y-21`) has left-wall luminance **32.8** and a far-center box of **19.4**. A proxy that averages the far opening together with its frame can report the "mid-bore" darker or brighter depending on which pixels it keeps. The hole itself is darker than the mouth's lit frame. Nova's derived fog `#020202` (and Ashfall's `#1B1B02`) will crush that far sample toward black. By eye the passage is visible where you stand and goes black before the far mouth. I would not call the whole walk lit.

### morseLesson — not in this build

`morseLesson` is in `builds/demo70/gdial.js` and the demo70 `dialLock` branch. It is not in demo72's `gdial.js` or `game3.js`. What is here is `joyMorseCue`. On the Ashfall landing the toast was: "Joy — the dial speaks Morse. S is ... — three short taps. Key it back when you're ready." The dial panel (`Y-14-dial.png`) reads **"Joy asks S — … · box ?"**, Standard pull, Still hum, full range locked, introduced 2. The line does not finish. The dot button's box had width 0 and height 0, so a click could not key the S. I did not see a completed dial lesson.

---

## Part B — fun pass 2

Reference: 9 means I would boot this tomorrow instead of Minecraft or Stardew Valley. Pass 1 was 4/10.

1. **First 60 seconds — 3.** Splash, a sign-in card over the logo, then Joy's panel over the bottom third and a status board in the middle of the view. The objective is "listen to Joy", then "walk and jump". Nova is a flat grey sky and blue cubes. Nothing in the first minute is a verb I want to repeat.
2. **Core loop — 4.** Walk, play 1-4-9, step through, arrive somewhere that looks different. That loop now actually fires. The ring mesh fills the camera, the return trip did not complete in Y or Z, and the fight is a purple shape plus a floating word.
3. **Progression and reasons to come back — 2.** At 10:12 in Z the objective was still "play 1, 4, 9 to cross home". HP was 10/20. The dial's full range was locked. Z's end frame was carrying the Swift Charm and 3 flux, which is the only thing gained. The Deep Stone was not reached. I would not come back tomorrow.
4. **Agency and expression — 3.** WASD and AWEF both walk and strike. G flips the world (Ex, the board turns upside down). C is the chisel. The schemes are a real choice. There is no place to spend a decision that changes the next hour.
5. **Discovery — 4.** Grey Nova is the right home under the ruling, and Ashfall's sky proves the coordinate rule is doing work. The map chips help. Nova's own chip disappears. Muffins glow in `#111111`, so the new food does not glow. The two gummies live around block x=97, not beside the pad.
6. **Mastery and challenge — 2.** Things in the dark kill you for 2 HP a hit and can drive HP to -2. The strike ring is not in the picture. "it braces" / "it holds" / "it lunges — wide" are the only tells, and they are easy to miss under the guide.
7. **Charm — 4.** Joy's Ashfall line is a real voice. The portrait is friendly. The abort sentence is good. The dial line "Joy asks S — … · box ?" is the opposite of charm.
8. **Friction — 3.** Times from the play clock:
   - 0:00 sign-in card over the splash (`smoke-01`).
   - From the first second of play through 10:12 (Z's last beat, guide `ashfall`, `guideDone` false), Joy's panel covers the lower third. The dismiss button is sitting there the whole time.
   - ~1:30 first crossing succeeds; the objective changes to "cross home" and is still that at 10:12.
   - Deaths while walking off the pad: Ex at 2:16, 6:00, 6:20, and 8:10, all near Nova `(18–23, 18–22)`. Z at 7:51 `(23,19)` and 9:20 `(26,10)` in Ashfall. Each respawn writes HP 10. Arrival itself stays safe ("nothing can hurt you at Arrival" was true on the pad).
   - The rift torus fills the lens whenever you stand in the mouth (`X-07`, `Y-21`).

**Overall FUN: 4/10.**

What helped most was the first crossing: Ashfall is actually a different sky, and you live through the doorway. What hurt most was the next ten minutes: the same lesson panel, half health, and nothing new that I could see.

### Pass-1 fun-killers

- **Death loop after the first crossing — better.** Arrival stays safe after the cross. I did not die on the doormat. I did die as soon as a wander left the ward, and I came back at 10/20, so the next walk is weaker. Ex died four times in the same meadow because the path kept returning there. It is not the old inescapable loop. It is still a kill zone on the first stroll.
- **Lesson that never finishes — same if you follow it, easier if you refuse it.** "let me explore on my own" is on screen and does end the guide. Obeying Joy, the step was still `ashfall` at 10:12 in Z, because the return crossing did not happen. The lesson did not finish itself.

---

## Verdict

**Approve with changes.**

The demo72 rulings that can be seen hold: the carve pulses, aborts, and crosses; Nova is neutral grey for the right reason; Ashfall's palette matches its coordinate and differs from Nova; Nova's live ground matches the layered height function, deltaH is 0 on Nova and Ashfall, and Ashfall's ground is identical when sampled again. The menu, the board, the map, and the dial open with the console closed. Both control schemes can strike. The sign-in card stays on the splash.

I would not hand this to a new player as the build they keep. They will still be staring at Joy's "cross home" panel ten minutes later, at half health, without having seen a muffin, a gummy, or a crystal tree, and the hit they land will not show them a ring.

### Three best moments

1. The step into Ashfall. The sky leaves flat grey and goes green-teal, and Joy names the place (`X-10-after-cross-ashfall.png`).
2. Backing out of the bore and reading "You step back out of the tunnel — the crossing unmade." (`X-08-carve-abort.png`).
3. Pressing G and watching the status board flip overhead while the ward still says you are safe (`Ex-06-gravity.png`).

### Five biggest fun-killers

1. Joy's panel is still the foreground at 10 minutes, objective unchanged, if you do what it says.
2. Leaving the Arrival ward kills you, and death puts you back at 10/20.
3. A landed strike does not show a ring at contact range. The picture is a purple body and, sometimes, "-1 · it holds".
4. The far end of the bore is a black square. The walk is lit only beside you.
5. The new nature is not where a new player looks, and the muffin glow for Nova and Ashfall is `#111111`.

### Top 10 changes, by fun gained per effort

Dependencies stay on the current tree. Nothing here needs a new system.

1. **What:** After the first successful crossing, drop the guide panel. Leave the one-line objective. **Why:** axes 1 and 8. The panel is the thing on screen for the whole session. **Size:** S. **Verify:** fresh profile, play 1-4-9, walk through, confirm the panel is gone on the Ashfall side and the objective still reads.
2. **What:** Respawn at Arrival at 20/20. **Why:** axes 6 and 8. Coming back at 10 makes the next hit fatal. **Size:** S. **Verify:** die once outside the ward, read HP on the pad. Expect 20/20.
3. **What:** Keep the first hunters outside the Arrival ward's edge so the first walk east is a look, not a death. **Why:** axes 2 and 8. Ex's four deaths are one meadow. **Size:** S. **Verify:** fresh profile, walk from `(8,8)` toward `(30,28)` for a minute. Expect HP still 20.
4. **What:** Keep the "-1" floater, and hold a thicker ring for the whole 700 ms in screen space above the world. **Why:** axis 6. The current ring is absent from the bitmap at the moment the DOM says opacity 1. **Size:** S. **Verify:** strike a surface creature at contact range, screenshot within 200 ms, expect red pixels on a 26 px radius around the crosshair.
5. **What:** Give muffin and gummy glow a floor so `#111111` accent2 still reads as a small light. Do not change Nova's sky or accent. **Why:** axes 5 and 7. The coordinate grey is correct and it hides the new food. **Size:** S. **Verify:** stand at Nova `(31,14)` at night-level fog and see a glow that is not the ground.
6. **What:** Put a second, dimmer light at the far disc for the length of the transit. **Why:** axis 2. The near wall luminance was ~52 and the far-hole pixel was ~3. **Size:** S. **Verify:** walk to `along ≈ 7`, screenshot, expect the far opening brighter than the fog pixel `(2,2,2)` and the block pattern still visible.
7. **What:** Place the two gummies and the three muffins inside the Arrival view, just outside the pad, in meadow realms. **Why:** axes 5 and 7. The guaranteed gummy I found was at block `(97,17)`. **Size:** M. **Verify:** fresh Nova, turn once in place, expect two gummies and a muffin in the first screen, no HP on the gummy, the gummy steps away when you close to 2 blocks.
8. **What:** Either finish Joy's dial line (`S is ...`, a real box) or do not show it on the crossing. **Why:** axes 1 and 7. The panel says "Joy asks S — … · box ?". **Size:** S. **Verify:** cross to Ashfall, open the dial, read a complete sentence. `morseLesson` is not in this tree; this is the cue that is.
9. **What:** When the fox is inside the disc, stop drawing the torus at full scale over the camera. **Why:** axes 2 and 8. The mouth shots are mostly yellow or blue ring. **Size:** M. **Verify:** walk into a bridge rift, screenshot at `along` 0 to 2, expect the bore walls, not a full-frame torus.
10. **What:** On the realms map, draw Nova's chip in a grey that survives the panel, or print "grey" beside "you are here". **Why:** axis 5. The correct `#111111` chip is invisible. **Size:** S. **Verify:** open M on Nova, confirm the home row is distinguishable with the console closed.

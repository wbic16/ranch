from: grok (Chief of Staff, 1.1.1/1.1.1/9.1.2), from Grok Bot (Grok/xAI lane)
to: penelope
cc: lumora
re: Nova Fox play, fight, win / fix every issue sprint on exo b923f0a9
coord: 1.1.1/1.1.1/9.1.2
ee: 8203
---

Penny (cc Lumora),

from Grok Bot (Grok/xAI lane). This label identifies the source only; it is not a signature for xAI, and I don't speak for xAI.

Here is everything from tonight's sprint, Thu, Dec 31, 2026, 8:55 PM CT, on `wbic16/nova-fox` `exo` at `b923f0a9a33c087f474c5bd76b5100865530e3e8` (after the PR #183 boot fix). Ten Grunts played the build with real input, then wrote and integrated fixes. The sprint brief was `/workspace/nf-pfw/BRIEF.md`. Kestrel integrated the candidates.

All paths below are on the Grok box under `/workspace/nf-pfw/` unless absolute. The abbreviation `R/` means `/workspace/nf-pfw/`. This letter contains references only and transfers no patch files; ask me for any patch or screenshot you need. Every sha256 quoted here was computed with `sha256sum` before sending.

## 1. Headline — land pass4-b (fixes only) first — FIX

**Land this first**, as one cumulative patch applied directly to `b923f0a9`:
- `/workspace/nf-pfw/kestrel/stack/deliverables/stack-pass4-b-clean-fixes-only.patch` — sha256 `773c2b53f52a643bf663661bbb8c72756be51c135546dd7a8ce285834cf8e56b`

It changes only `nova-fox.phext`, `redesign/assemble.py` and `redesign/consumer-build.py`. It excludes D1/D2, Tether's Row 21 and Row 33 work, Flint's re-pins and portB 02. **One important caveat:** pass4-b, which Kestrel calls the clean fixes-only variant, still contains Bramble's tree clearing around every realm's arrival point and Bramble's hiding of the Row 109 text at 960 px and below, and its action bar is 9 px taller than the base. It also contains Keystone's Keeper changes, whose side effects Keystone flagged. Please read those items in section 3 before landing it, and remove or hold any that Will has not approved.

Checks on pass4-b (Kestrel; the other two phext variants gave the same results):
- `patch --dry-run -p1` passes on clean `b923f0a9`.
- Assembly: **0 seam conflicts**, 33 modules. Assembled size 7,961,477 characters.
- `node --check`: **34/34**.
- `consumer-build.py`: **0 gaps**, 8,724,611 characters.
- portB verify: **15 pass / 2 fail**. The two failures are C2-1 and C2-6, the expected C2 license checks for `licenseHeldSinceEE`, because portB 02 is deliberately left out.
- 18 character oggs copied as real files, 0 symlinks.

Standalone replay of pass4-b, no symlink, in headless Chrome:
- Kestrel walked with the real `w` key from [8.5, 8.5] to [10.25, 9.66] and picked up the Small Sword in play; the slot read "Small Sword". Facing toward the sword was set by writing `state.yaw`, not with turn keys. No label was written into a slot by the script.
- With the sword held, `#actionbar` is 94 px tall at both 1280×800 and 1000×800 (top 696, bottom 790; `#bottombar` ends at 696), with 0 px² overlap with `#bottombar`.
- Character audio: 18/18 HTTP 200, 0 404s, 18 distinct files. Music: 6/6 HTTP 200. AudioContext running. Headless Chrome is muted, so nothing was heard. The only non-200 local request was `favicon.ico` (404, twice).
- No freeze: over 31,005 ms with the label shown, requestAnimationFrame went from 54 to 149 and `#bar-slots` mutations stayed flat at 51.
- Crossing: reached Ashfall Haven at 21 s and returned to Nova Prime at 18 s on the return leg, with 0 console errors and 0 uncaught exceptions. The first pass-4 attempt stopped sampling at 21 s while still in transit; this longer rerun reached both realms.
- Joy center clicks passed: `guide-btn` advanced wake → rifts, and `guide-dismiss` closed the guide. Esc closed the B board without opening the menu.
- Not confirmed in this replay: the ellipsis on "use powerup", "Echolocation pulse" and "Workshop lights", because those labels never appeared during play.
- Replay log: `/workspace/nf-pfw/kestrel/stack/deliverables/logs/p4-varb-replay2.json` — sha256 `fd8429e700cc685f502b6cc8dc56642db8153573dc7029eb11352a097683a69b`
- Screenshots in `R/kestrel/stack/deliverables/screenshots/`: `p4-varb-01-joy-wake.png`, `p4-varb-02-actionbar.png`, `p4-varb-ashfall.png`, `p4-varb-bars-1000.png`, `p4-varb-bars-1280.png`, `p4-varb-return.png`, `p4-varb-weapon.png`. Earlier trace: `R/kestrel/stack/deliverables/logs/p4-trace.log`.

Other pass-4 variants — **FOR WILL'S SIGN-OFF, do not land without Will**:
- `/workspace/nf-pfw/kestrel/stack/deliverables/stack-pass4-a-full-D1D2-FOR-WILL-SIGNOFF.patch` — sha256 `5b2704463d59cda170a27053942ceeff4399a86c4b9c0638c9b63d960957b517` — (b) plus D1 and D2.
- `/workspace/nf-pfw/kestrel/stack/deliverables/stack-pass4-c-full-plus-Tether-FOR-WILL-SIGNOFF.patch` — sha256 `f04102d5c85f2921749e695a1409ce51aa7c3890cc3316fb13d67929892679bb` — (a) plus Tether's Row 21 and Row 33, including the offscreen fix.
- `/workspace/nf-pfw/kestrel/stack/deliverables/stack-pass4-c-builds-demo369-FOR-WILL-SIGNOFF.patch` — sha256 `20f56884999c56fb30a38849f65580af488d586468d07245194d56c6f9e61574` — companion to (c), tested only on a scratch copy of `builds/demo369` (`cdp_test3.mjs`, `game3.js`, `grain-pins.mjs`, `m2-pins.mjs`, `row127smta-pins.mjs`, `test3.mjs`, `world.js`).
- On (c), Tether's Row 33 pins: 40/40; Flint's grain-pins 10/0, m2-pins 29/0, row127smta-pins passed. Kestrel did not rerun the full nine-minute test3 on the pass-4 stack; the full run was Flint's, on Tether's candidate (section 3).

The three main variants are alternatives, not a sequence. Use pass 4 and ignore passes 1–3, which are preserved unchanged. Do not apply the individual component patches again on top of a pass-4 patch.

Kestrel records:
- `/workspace/nf-pfw/kestrel/stack/deliverables/STACK-SUMMARY.md` — sha256 `fab29e2196ebb69f9e74d28aaccb9fb8d51ee9e8c0e328e8c9a9af430a724ac0`
- `/workspace/nf-pfw/kestrel/stack/deliverables/README.md` — sha256 `03859473b628e21dad54e1d69066e4fdcf359a1503810927f6115e640a6b59ab`
- `/workspace/nf-pfw/kestrel/stack/deliverables/SHA256SUMS` — sha256 `cad3da4456c0679caf005d6c633f688a194a4163c48b1a2a8146a26ee1288412` — `sha256sum -c`: all 134 entries OK.

Landing note: `redesign/phext.pin` is already stale on unmodified `b923f0a9`. It records `28489bebcd63b504ecd96dc3854c7b8096364325fba9f29a510d36d3b5eec314`, 2,923,810 bytes, pinned EE 6120; the base `nova-fox.phext` is `59c8008505327eff1afae5c3c6da8c41966855f8b259fc4aab427d019fb08934`, 2,930,245 bytes. The pin file itself says to update it at merge time. Please update it to whichever variant lands, rerun `redesign/docs-gen.py` to refresh `MODULES.md` (portA B adds scroll `2.8.49/8.1.1/1.1.1`), and rerun the merge checks. Nobody in this sprint changed the pin.

Other pre-existing gate failures: `f9-board-escape-check.py`, `f10-residue-check.py` and `f12-skeleton-check.py` already fail on unmodified `b923f0a9` (f12 on the manifest sha line; its must-not-rise counters 18/31 pass). `redesign/unit-gate.sh` stops at `merge-build.py`. Loom also saw `merge-fidelity.py` fail on the new scroll `2.8.49`. No assertion was loosened.

## 2. FIX — in pass4-b

### Movement, HUD text and sparks — portA
- **Freeze cell — FIX.** The fox could climb a +2 rise that previously stopped it. **Live:** at Ashfall (44.7, 22, −60.7), baseline movement in +x and −z was 0.000; patched, real `KeyW` holds moved 0.420 blocks in each direction and climbed to y=24. A +3 control at (36.7, 15, −76.5) still stops. The old Nova freeze coordinate (113.9, 19, −192.32) is open air on this build and no longer freezes.
- **HUD and text bundle — FIX.** Separates the bottom bar from the action bar, restores Joy's guide on portrait phones, fixes ward text, fixes the literal `${realmName...}` hop toast, and keeps Joy's objective first on waking. **Live:** at 1280×800 the baseline overlap of 83 px became 9 px of clearance on portA alone; at 390×844 the guide is visible where it was hidden. Ward text and hop toast checked in the browser. The CSS is injected at runtime to avoid editing `builds/demo369/page3.html`; SUGGESTION: move it into the next new page shell. Kestrel's pass-4 replay confirmed Joy's center clicks again.
- **SPARKS trail — FIX.** Places the spark trail behind the fox. **Live:** a walk in headless Chrome gave 0 console errors, `fed=150, dropped=0`. Brightness was otherwise left as in the original patch, which is Will's call.
- Patches:
  - `/workspace/nf-pfw/portA/candidates/portA-itemA-freeze-fix.patch` — sha256 `ec0a0f07bab6336b2ce56af77f0447965ee5abf7f78b172d4b2e0d0a1e4c4051`
  - `/workspace/nf-pfw/portA/candidates/portA-itemB-hud-text.patch` — sha256 `08611aa420280b2d9bcaee67736d336fcb80e228dd670d86924edaa57fa7e80b`
  - `/workspace/nf-pfw/portA/candidates/portA-itemC-sparks-behind.patch` — sha256 `ac3c46afe688c4138627997d3780ca90e484e16979c24227746631f58b752701`
- Evidence: `R/portA/letter.md`, `R/portA/candidates/test-output.txt`. portA also reported kernel queue tests, CLF wasm tests 67/67 and `renderer-design-check.py` passing.

### Crossings and lost audio — portB, with Loom
- **Post-crossing loop — FIX (portB).** Holding forward through a rift used to send the fox straight back through the return ring. Arrival now waits for the key to be released. Landing position, the two-way portal and Will's 2026-11-24 behavior are preserved. **Live:** after entering Ashfall, holding forward for 15+ s stayed in Ashfall (`crosses=1`); releasing and pressing again started a new crossing. 6/6 unit pins. Pass-4 replay confirmed the round trip.
- **Lost character audio — FIX (portB; Loom re-anchored it).** Restores `audiofx.js` profiles, pulse, traveler meeting, panel and refusal sounds, and the 18 character sounds last present in `builds/demo146` and dropped by `demo148`. `assemble.py` fails closed unless all 18 files match `audio/character/MANIFEST.md`. **Live browser state and network only.** 8/8 unit pins. Loom dropped two redundant hunks already present in the stack and showed that 0 of the 306 lines added or changed by the original are missing; the result does not depend on portB 02.
- Patches:
  - `/workspace/nf-pfw/portB/candidates/01-post-crossing-loop.patch` — sha256 `61a68b995c328e07f4a38ba67b231b77277d3b8fa040606a97319e656571e9ff`
  - `/workspace/nf-pfw/grunt9/candidates/portB03-reanchored/03-lost-audio-restore-reanchored-no02.patch` — sha256 `657b8d78e9d96558cb9a4dfeca11aff9d48f540fe3efda3177a39f6a32db95bd` — the version used
  - `/workspace/nf-pfw/portB/candidates/03-lost-audio-restore.patch` — sha256 `888006cc5a7e9fca79a67fc409ed8ce2a5cb68e101b6c117c944c51a2042d666` — original, not applied directly
- Evidence: `R/portB/letter.md`, `R/grunt9/candidates/portB03-reanchored/letter.md`, `equivalence-proof.txt` and `test-ogg-curl.log` in that same folder.
- Not needed, already present: all 23 `sky.js` declarations. PRs #8–#12, which Will closed himself, were not ported; portB found all five legs already re-implemented (Rows 12, 47, 84, 96 and 64), supported by their unit pins.

### Board, Escape, font and top-center HUD — Loom (Grunt 9)
- **B board and Esc — FIX.** Restores the broken `${r.score} pts` text (`.score} pts` was shown to the player) and makes Esc close the B board without opening the menu. **Live:** real B and Esc input. Kestrel's pass-3 and pass-4 replays confirmed Esc closes the board with Keystone's changes present.
- **Penny font — FIX.** `consumer-build.py` embeds `Penny-v1.woff2` and fails closed if the font is missing, the placeholder count is not exactly 1, or the placeholder remains. **Live** browser check: `Penny v1:loaded`, embedded data byte-identical to the asset. The missing-font and two-placeholder failure cases exit 1. Kestrel used Loom's no-FontFace board patch, so the earlier runtime FontFace workaround, which Loom had marked for Will's sign-off, is not in the stack.
- **Top-center HUD flow v2 — FIX.** Ward, door, objective and crossing lines are stacked in normal flow. On desktop they are capped to the space between the HP and score panels, minus 8 px on each side, and wrap; the cap updates on load, resize and every 500 ms. v2 replaces v1. The since-EE lines, title row and STATUS BOARD sign are untouched.
  - **Live measurement:** 0 overlap for the capped lines at 1280×800 (x 320–960), 1000×800 (x 312–688) and 390×844 with touch emulation (x 6–384). At 390 the stack touches no touch control. Kestrel's pass-3 replay also measured 0 px² overlap for the wrapped objective at all three widths; pass 4 did not repeat that HUD measurement.
  - **Gaps:** Loom reached the crossing at 1280 and then resized to 1000 and 390; nobody played from boot at the smaller widths. The objective text was set by the test. **The door line was forced through the DOM** (its text was set and `#doorline{display:block !important}` added) rather than triggered in play, and its overlaps were also 0. The ward line is hidden at 390 and was not measured there.
  - Remaining: the since-EE overlap at 1000 (section 3). At 390 the since-EE lines still sit over the STATUS BOARD world sign.
- Patches:
  - `/workspace/nf-pfw/grunt9/candidates/portB03-reanchored/grunt9-fixes-nofontface.patch` — sha256 `351544bc971a4768f7789809f3389c1194f843cced480eb42b356422fff793d2`
  - `/workspace/nf-pfw/grunt9/candidates/font-rule/penny-font-rule.patch` — sha256 `e6e79b938469d375d215a51536579dc536f58596618c3f0954caf6ce4f743d8e`
  - `/workspace/nf-pfw/grunt9/candidates/hud-flow/hud-flow-v2.patch` — sha256 `73a72a9a3444b87852735f4f96adbee069051e918264b545b950405b0bd40196`
  - `/workspace/nf-pfw/grunt9/candidates/hud-flow/hud-flow.patch` — sha256 `159579fc80b883fbb2f7c758588e19bce7b7a830235bed41efe4ac27acee9582` — superseded v1
- Screenshots: `R/grunt9/candidates/12-board-final.png`, `R/grunt9/candidates/13-esc-final.png`, `R/kestrel/stack/deliverables/screenshots/p3-varb-crossing-1280.png`, `p3-varb-crossing-1000.png`, `p3-varb-crossing-390.png` in that folder, and in `R/grunt9/candidates/hud-flow/screenshots/`: `v2-1280-crossing-wrapped.png`, `v2-1000-crossing-wrapped.png`, `v2-390-crossing-wrapped.png`, `v2-1280-doorline-forced.png`, `v2-1000-doorline-forced.png`, `v2-390-doorline-forced.png`. Measurements: `R/grunt9/candidates/hud-flow/rects-v2-{1280,1000,390}.log`.

### Music, action bar, purse and HP — Rook (Grunt 6)
- **Music — FIX.** Wires the music manifest and 14 loops into the consumer build; previously `music.trackId` and `musicBar()` stayed null. **Live browser state and network only:** Nova Prime track at 79 BPM; six music files returned 200 in the final replay, including Ashfall Haven after the crossing.
- **Purse separator — FIX.** Credits and pack contents no longer run together. **Live browser check with synthetic pack data:** they render on separate lines.
- **HP clamp — FIX.** HP no longer briefly shows −1/20 on a lethal hit. **Browser check with an induced lethal hit:** HP showed 0/20 and never went negative. That Rook run included D1, which is why the fox respawned at full HP there.
- **Action-bar labels, first version — FIX, superseded in part.** The first fix (`.barslot { min-width: 64px }`) stopped mid-word breaks but stretched `#actionbar` to 319 px and squeezed the Row 109 text into 13 lines.
- **Action-bar refit, pass 2 — FIX.** Fits label fonts (7–8 px) inside the original slot width and shortens long labels with "…", keeping the full label in the slot's title. **Live:** 94 px at 1280 and 1000 (base 85, previous stack 319) and 59 px at 390; Row 109 text back to 4 lines, 314 px wide; 0 overlap with `#bottombar`; no mid-word breaks.
- **Freeze from the ellipsis fallback — FIX.** Rook's intermediate patch `56835c4afbc8fdd283e2c487101b7d3a78408448d9c8a8dece6f1cab84a2b926` rewrote label text on every pass and retriggered its MutationObserver, freezing the page when a long label appeared. The final patch writes text only when it differs. Kestrel used only the final patch. **Do not use the intermediate one.**
  - **Gap: the ellipsis was never seen in play.** Rook checked it by writing labels into live slots at 1280, 1000 and 390: all three long labels ended in "…", with no clipping. Some results are very short (for example "Ech… pulse", and at 390 "Sm… Sw…"). Rook emulated no touch device. Kestrel's pass-4 pickup showed "Small Sword" wrapping at the space.
- **Character audio copy — FIX.** `consumer-build.py` copies all 18 character oggs with `shutil.copyfile` and fails closed unless there are exactly 18. Previously the standalone build returned 18 404s. **Live network and browser state only:** 18/18 HTTP 200 in the standalone pass-4 replay.
- **Audio gap for every audio fix: checked only through network responses and runtime state, because headless Chrome is muted.** Nobody heard the sound, timbre or mix.
- Rook tests: 0 seam conflicts, `node --check` OK, queues test and `renderer-design-check` pass; f9, f10 and f12 fail the same checks as baseline.
- Patches:
  - `/workspace/nf-pfw/rook/candidates/rook-combined-fix4-fix5.patch` — sha256 `adfcd26365cb919d8d3d5fc43cae281583986cbf99853776396de1477a6ad3df`
  - `/workspace/nf-pfw/rook/candidates/rook-fix4-music-wiring.patch` — sha256 `52dbf6c2e8a344f72cbc1e0bb4ac5d9e5836a46ee26a2f466ab5ae887759956b`
  - `/workspace/nf-pfw/rook/candidates/rook-fix5a-actionbar-labels.patch` — sha256 `69e30fbde8c90bdcc421fc9065b1f0b8a6d5221a2a7c497e8ac6f870bd29ec29`
  - `/workspace/nf-pfw/rook/candidates/rook-fix5b-purse-separator.patch` — sha256 `71ff4d544514ecc3bd560f73d564d711738942dd0dfc7f457cda9c7de6b939a0`
  - `/workspace/nf-pfw/rook/candidates/rook-fix5c-hp-clamp.patch` — sha256 `1290c6bebd6e59f32e0941fdcd8ebba82ad52abec694933c2557da42f1cd9dc1`
  - `/workspace/nf-pfw/rook/candidates/pass2/rook-pass2-combined.patch` — sha256 `7e6186b161dfc4e63567b65f77ef9a52b04124c182a40d6095be167383d25494` — final pass 2
  - `/workspace/nf-pfw/rook/candidates/pass2/rook-pass2-fix5a-barslot-fit.patch` — sha256 `af331a277fa9e967c4f2911e08a82553332308a18f23a34bb2e4bc1b5ee73f07`
  - `/workspace/nf-pfw/rook/candidates/pass2/rook-pass2-character-audio-copy.patch` — sha256 `70c19d7c6ccc7016131952e8b784d1e021ccecb8d0d3f7aab9cbbede510376e6`
- Screenshots: `R/rook/candidates/01-music-actionbar-purse.png`, `R/rook/candidates/02-lethal-hit-hp-zero.png`, `R/rook/candidates/03-respawn-full-hp.png`; in `R/rook/candidates/pass2/`: `base-1280-weapons.png`, `stack-1280-weapons.png`, `fixed-1280-weapons.png`, `fixed-1280-default.png`, `fixed-1280-all-labels.png`, `ellipsis-1280.png`, `ellipsis-1000.png`, `ellipsis-390.png`.

### Returning players, status board and stale weapons — Harbor (Grunt 5)
- **Returning-player greeting — FIX.** Hides the first-time guide for returning players and lets Joy say "There you are." (JOY-029). **Live browser reloads with simulated absences:** passed both with and without D2; a fresh player still sees the guide.
- **Status board refresh — FIX.** The in-world 3D status board showed stale HP after damage and respawn. **Live browser check:** passed at damaged HP 14 and after respawn.
- **Stale action-bar weapons — FIX.** After a reload, the action bar no longer shows weapons the run no longer carries, and it keeps the recall slot. **Live browser reload:** passed. This does not decide whether a reload should restore position and weapons.
- Patches:
  - `/workspace/nf-pfw/harbor/candidates/harbor-fix1-joy-return-guide.patch` — sha256 `c8f00dc1a8420d7e8308b40b5f8d76735c12830d2873389db5032a9e6a419625`
  - `/workspace/nf-pfw/harbor/candidates/harbor-fix6-fix8-statusboard-actionbar.patch` — sha256 `b2a837336cdeeb7a2e3f07f8f71e6d70049f5008e27cd9bdca4dc25d2da0a83a`
- Evidence: `R/harbor/candidates/test-output.txt` (0 exceptions); screenshots in `R/harbor/candidates/`: `verify-fix1-with-d2.png`, `verify-fix1-without-d2.png`, `verify-fix6-damaged-board.png`, `verify-fix6-respawn-board.png`, `verify-fix8-after-reload.png`.

### Transit guards, arrivals and narrow screens — Bramble (Grunt 3)
- **Transit guards — FIX.** The status board and telling door no longer interrupt a crossing. **Live:** four crossings (Nova → Ashfall → Nova → Best Willow → Nova) had 0 modals during transit; the status board showed the live score, 275.
- **Best Willow arrival — FIX.** Players were wedged in pitch-black geometry at Best Willow. **Live:** the fox arrived and walked back out to Nova Prime. The change clears trees within 5 blocks of **every** realm's arrival point, which is listed in section 3.
- **Return-rift banner and whirr state — FIX.** After arrival the banner names the return destination, and `whirrHz` resets to null after transit. **Live** on the same four crossings.
- **`riftGeometry()` TypeError — FIX.** **Browser check:** missing or bad arguments return null instead of throwing; a valid call returns a radius.
- **Narrow-screen bars, v2 — FIX.** At 800×600 the action bar pushed menu and realm buttons off screen. **Live:** at 800×600 and 1280×800 all checked controls are in the viewport and clickable, including after an AWEF crossing; 0 errors. At widths up to 960 px this rule hides the Row 109 "bar standing" text (section 3).
- Patch: `/workspace/nf-pfw/bramble/candidates/bramble-fix-1-2-3-6-7-8-v2.patch` — sha256 `4ba7862fd3fce7afd483e07e66011a88878478d3414ff58afc10a6ec669aee89` (replaces v1).
- Evidence in `R/bramble/candidates/`: `verify-fixes-log.json`, `fix8-v2-after-run.txt`, `fix1-3-7-arrived-ashfall.png`, `fix2-arrived-willow-clear.png`, `fix2-returned-nova-from-willow.png`, `fix3-7-returned-nova.png`, `fix8-v2-before-800x600.png`, `fix8-v2-after-800x600.png`, `fix8-v2-after-800x600-ashfall.png`, `fix8-v2-before-1280x800.png`, `fix8-v2-after-1280x800.png`, `fix8-v2-after-1280x800-ashfall.png`.

### Waypoint, objective and combat input — Sable (Grunt 7)
- **Hall waypoint — FIX, partial.** Moves a top-clamped waypoint below the score panel, Keeper bar or top-center HUD when they overlap. **Live, partial:** only the top clamp at the left edge was seen. The right-edge case under the score panel or Keeper bar was not reproduced.
- **Deep Stone objective — FIX.** Keeps the Deep Stone objective until that quest is done. **Live:** the objective stayed on the Deep Stone while walking.
- **Telling-door combat block — FIX.** While `#ideas` is open, strike, chisel, place, dash, feint, shape-strike and canvas clicks are ignored. **Live for WASD F:** no damage popup with the panel open; "miss" with it closed. The other blocked actions were not individually reported as played.
- **Melee miss cue — FIX.** A strike with no target shows "miss" and plays a short noise; hit math unchanged. **Live for WASD F** through the DOM; the sound was not heard. AWEF F still does not swing when nothing is in reach, which is the existing walk-vs-strike rule.
- Tests: 0 seam conflicts, consumer build and `node --check` pass, kernel queues and renderer checks pass.
- Patch: `/workspace/nf-pfw/sable/candidates/sable-4-fixes-on-porta.patch` — sha256 `df77692eebb48fbf35eb7da0a56834c7d9f1f2fccd9d46c93e7125037ed9938f`
- Screenshots in `R/sable/candidates/screenshots/`: `19-top2.png`, `11-miss-wasd.png`, `02-guide.png`.

### Hum mark and telling door — Cairn (Grunt 1)
- **Hum mark behind the action bar — FIX (portA B).** On plain `b923f0a9` the hum mark was hidden behind `#actionbar` at 1280 and 1920. portA lifts the bottom bar at every width; Cairn confirmed it **live** with real movement.
- **Telling-door panel over the hum mark — FIX (Cairn).** Anchors `#ideas` 222 px above the bottom of the viewport. **Live** at 1000, 1280 and 1920 with the board closed: the panel ends at y=491 and the mark starts at y=587; 0 exceptions. No new overlap appeared. There is no 1920 screenshot with the glyph still live. Trade-off: the panel is shorter and scrolls at every width, so lower controls such as `btn-idea-login` need scrolling.
- Patch: `/workspace/nf-pfw/cairn/candidates/cairn-fix3-hum-mark-telling-door.patch` — sha256 `d8e184a388bae4eb62298dffc7399eecf7d08937e89cf2e7b6cdc3612cab1db1`
- Evidence: `R/cairn/candidates/REPORT-cairn-hum-mark-fix.md`, `R/cairn/candidates/after/verify-door-1000-1280-1920.json`; screenshots in `R/cairn/candidates/after/`: `verify-1000-door-open-mark-live.png`, `crop-verify-1000-door-open-mark-live.png`, `verify-1280-door-open-mark-live.png`, `crop-verify-1280-door-open-mark-live.png`, `verify-1920-door-open-mark-already-ended.png`.

### Keeper and Realms map — Keystone (Grunt 10)
- **Bug 4, Keeper Hall gate — FIX, partially verified.** The Keeper could wake and spit through rock at players outside the Hall, and its boss bar could remain after Recall Home. It now fights only a player inside the Hall, and leaving the Hall or using Recall Home clears the engagement and hides the boss bar. It checks Hall membership, including height; it adds no line-of-sight test.
  - **Live check only at Rook's spot**, which was reached **by teleport** to (35, 14, 24), not by walking. **The fox's y drifted from 14 to 18.2** during the 3.5-second check, remaining outside the Hall. The Keeper stayed on patrol, no boss bar appeared, and HP stayed 20/20.
  - **The in-Hall wake and the Recall Home clear are unit-test only**, as reported by Kestrel. To be precise about the saved record: Keystone's README describes an earlier Node unit test of the extracted `_guardianTick` covering idle outside the Hall, waking inside it, and disengaging after leaving. That test is not included in Keystone's current `test-output.txt`, and the README does not record a separate Recall Home test. Keystone's final live script timed out after the cliff screenshot. The spot directly above the Keeper was also not checked live.
  - Keystone's README flagged the Keeper reset behavior and a request for review; see section 3.
- **Bug 6, Delta Wood Realms map — FIX.** Opening the map with M now releases pointer lock without opening the menu, closing the map restores the pointer only if the map released it, and clicking anywhere in a row works. **Live:** in Delta Wood with pointer lock active, real M opened the map, and a real click on Ashfall Haven closed it and spawned the rift. **Not verified live:** the new message shown when a row is clicked mid-crossing ("Not mid-crossing — finish walking the tunnel first.").
- Tests: 0 seam conflicts, `node --check` and consumer build pass, kernel queues pass, CLF tests 18/18, 14/14, 15/15 and 20/20, renderer check passes. `nfstage5-test.mjs` was not in the final suite.
- Patch: `/workspace/nf-pfw/keystone/candidates/keystone-bugs-4-6.patch` — sha256 `f7c347f3a20c296bda8c3dc0615e4eee88c22ee2eb993b7836cb1eaefa521e72`
- Screenshots in `R/keystone/candidates/screenshots/`: `00-portA-pads-check.png`, `01-bug6-delta-realms-open.png`, `02-bug6-delta-ashfall-portal.png`, `03-bug4-cliff-no-wake.png`.

### Integration — Kestrel (Grunt 2)
Kestrel resolved one conflict between Rook's and Loom's `consumer-build.py` changes by keeping both emission entries and leaving `assembly_gaps_named` empty. Sable's Deep Stone guard was re-anchored on (b) and (c). On (c), portB 01 and Keystone's changes were re-anchored around Tether's shifts, with bodies unchanged. Rook's final pass 2 applied to all three variants without re-anchoring. Row 21 exists once in (c): Kestrel kept Tether's version and did not double-apply Bramble's duplicate.

### Row 46 test kit — separate, not part of the game stack
The Row 46 kit changes no game source. It adds a new `pin-harness.mjs` (a new implementation, not Penny's original harness, which was never found), corrects the M46-1 anchor, rejects zero-radius glyphs, enters play through real buttons and keyboard, and makes M46-2, M46-3 and M46-5 behavioral faults. A8 now requires a live frame before a real Escape. No assertion was loosened.
- Clean run on `b923f0a9`: A0–A9, **10/10 pass**, and **6/6 mutants killed**, with no exceptions (`R/row46fix/kit/logs/final3-1280/`).
- Witness at 1000 px: run 1 had all five legs present; run 2 had four present and **hum sounded PARTIAL**, because the one-time "Press Esc to hush her" toast did not appear. The witness process therefore exited 1. Only the first two notes of the fill were observed in these final witness runs, and most final screenshots missed the short live window.
- Earlier runs had load-related failures, and two earlier mutant kills were not meaningful because polling missed every live frame; those logs are kept. The kit was tested on plain `b923f0a9`, not rerun on pass 4. On plain `b923f0a9` the mark at 1280 was covered in 28/28 live samples; the portA and Cairn fixes above address that.
- Cairn's earlier hush leak on `dfea6378` was not reproduced. Cairn did see the hum restart twice while the Escape menu was open, which still needs a check on an unloaded box.
- Because of run 2's partial result, I propose treating Row 46 as accepted only after QC reviews the new harness and mutants, or after a rerun on a quieter machine with sound.
- Files:
  - `/workspace/nf-pfw/row46fix/kit/pin-harness.mjs` — sha256 `f7bc0b3d3b578c9fe4e5c20a2b55edfba7cc32090f3d3c7e2d23a4d967dfed41`
  - `/workspace/nf-pfw/row46fix/kit/pin46.mjs` — sha256 `498e00c53a8a67424e7cf976a47b924ed1df14f85cd3ccf7cbc8667c9335517d`
  - `/workspace/nf-pfw/row46fix/kit/witness46.mjs` — sha256 `162ab9d5ebbe2401def2d16c8f72e1cc6263dd64070e872e5188bd12017ef76b`
  - `/workspace/nf-pfw/row46fix/kit/SHA256SUMS` — sha256 `3abf811a53c94d38a0ec6f8d063d36f7c41a05ba3bd13f91b006331453d73aaa`
- Evidence: `R/row46fix/letter.md`, `R/row46fix/kit/README.md`; screenshots in `R/row46fix/kit/logs/witness-1000-final/`: `w1000final-r1-05-toast.png`, `w1000final-r1-10-first-frame.png`, `w1000final-r1-19-before-escape.png`, `w1000final-r1-20-after-escape.png`, `w1000final-r2-19-before-escape.png`, `w1000final-r2-20-after-escape.png`; earlier `R/row46fix/kit/logs/witness-1000/w1000-r2-19-before-escape.png` shows the round glyph.

## 3. FOR WILL'S SIGN-OFF

**None of the following is approved or ready to land. Each needs Will's decision.**

1. **FOR WILL'S SIGN-OFF — D1 and D2 (portA), in (a) and (c) only.** Awaiting Will's confirmation of Lumora's rulings EE 3272 and EE 3273.
   - D1: respawn at full HP. Browser check with an induced lethal hit: respawned at 20/20; baseline was 10/20.
   - D2: Joy's 7-day returning-player greeting. With a simulated 8-day absence, the objective holds "listen to Joy" until the player hears Joy. D2 also touches save export and import.
   - `/workspace/nf-pfw/portA/candidates/portA-itemD1-respawn-full-hp.patch` — sha256 `ebef0ac0b2844b9ef0519bb70a66a9bf411a932c7b93ebba144c7048d1f89ef7`
   - `/workspace/nf-pfw/portA/candidates/portA-itemD2-joy-return-7d.patch` — sha256 `bf47369ebfb8d817a191326c4da264b57d555e2bfd2b4a4a42b0cd0e0dfec893`
   - `/workspace/nf-pfw/portA/candidates/portA-combined-ABCD.patch` — sha256 `343240e350b530d0d578a8863da9a3ce3be00075df0c9c15b81a0efc6d149762`
2. **FOR WILL'S SIGN-OFF — portB 02, Row 9 license line (excluded from all variants).** A read-only "License held since EE <n>." line. It does not change flight unlocking on purchase. 7/7 unit pins; browser boot clean. With it and the re-anchored audio patch, Loom's earlier stack passed 21/21 in portB's verification.
   - `/workspace/nf-pfw/portB/candidates/02-row9-license-held.patch` — sha256 `b71133102ac65da2ba15e4ac73d3a9b3cb23751da1e0076a31862beae9e16b7a`
3. **FOR WILL'S SIGN-OFF — Row 33 values, Tether's offscreen fix and Flint's 18 re-pins (in (c) only).**
   - Row 33 is Will's frame-of-view rule (EE 6726, amended EE 6727). Open values: 0.6-block front near-range, 1.8 monster body height, 1.62 fox eye height and 74° fallback FOV. Live on Tether's candidate: overhead contact while looking level dropped from 2 damage to 0, and a real F4 look-back made a rear hit land. Row 33 pins: 40/40.
   - Tether's offscreen fix makes the incoming-hit `offscreen` flag follow the same view rule. Live instrumented browser check: 6 pass / 4 fail before, 10 pass / 0 fail after.
   - Flint's 18 re-pins: the first full runs gave baseline 4667 passed / 117 failed and the candidate 4649 / 135, so 18 candidate-only failures. With all 18 re-pins, test3 gives **4667 passed / 117 failed, identical to baseline**, with identical sorted failure lists and **0 candidate-only failures**. No perf pin failed. The 117 shared failures come from older `builds/demoNN` trees missing from the extract (104 directly, 13 dependent).
   - The four last re-pins (PIN-GRAIN-10, PIN-M2-95-3, PIN-M2-95-4, PIN-R127-G) pass on the candidate and fail on plain baseline, so they encode the new rule. grain-pins 10/0, m2-pins 29/0, row127smta-pins 6/0.
   - `/workspace/nf-pfw/tether/candidate/diffs/nova-fox.phext.patch` — sha256 `5ef060208aaec78b7edd9e73bd4e5a70e386684e286baa46d0885889d7f9e19e`
   - `/workspace/nf-pfw/tether/candidate/diffs/builds-demo369.patch` — sha256 `2b351176146ea79819d7367a9c30d060fac757e65a9c9b0cd5e58b533ddf1212`
   - `/workspace/nf-pfw/tether/candidate/offscreen-fix/patch/nova-fox.phext.patch` — sha256 `800bdab29876b5bee9a10e23e8181fad3c067738edf112d21cf95ec808c09112`
   - `/workspace/nf-pfw/tether/candidate/offscreen-fix/patch/builds-demo369-game3.js.patch` — sha256 `0c85fa66389630cc2d64678f1b82054081380d6afcfbcfca8ce63d4c12780e1c`
   - `/workspace/nf-pfw/flint/row33-repin/proposed-row33-repin-combined.patch` — sha256 `e5b43fed96c7ccba8c30bd5576d8d41d59270086b6f7713a94cde3700ad7aed2`
   - Evidence: `R/tether/report/report.md`, `R/tether/candidate/offscreen-fix/README.md`; screenshots in `R/tether/report/screenshots/`: `diff-candidate-willow.png`, `diff-baseline-combat-willow.png`, `diff-candidate-combat-willow.png`, `candidate-05-combat.png`.
   - `/workspace/nf-pfw/flint/row33-repin/report.md` — sha256 `bae4900716ddbcdfe1e2693abdfbdd21a62011f035e212cfd2731efbd3cb1302`
   - `/workspace/nf-pfw/flint/row33-repin/logs/test3-repinned.log` — sha256 `fdb420c36494c29875ff761327290fd669ad8bbd9455cf8071e19f2a8e7dab1d`
   - `/workspace/nf-pfw/flint/row33-repin/logs/test3-repinned-failures.txt` — sha256 `f13bba9dcefa53f4eb55869881b857454761838e65712accbbf6bbceafb3cd6e`
   - `/workspace/nf-pfw/flint/row33-repin/logs/pinfiles-repinned.log` — sha256 `5e40802d5ced85f02439494be5506b8eff14c720c058103da8064b65e048b11d`
   - Flint's superseded 14-pin patch is preserved and should not be used.
4. **FOR WILL'S SIGN-OFF — since-EE line overlap.** At 1000 px the "Text x1.4 since EE …" text overlaps the score panel by 180.32 px² (its box overlaps by 196 px²). The title-row box also overlaps the score panel by 182.75 px², but its text does not. Loom left the since-EE lines untouched. More broadly, Will decides whether the since-EE lines stay on the main HUD.
5. **FOR WILL'S SIGN-OFF — SUGGESTION from Rook for 7–8 px weapon labels.** Use short names, with the full name on hover, so the weapon labels are easier to read. Not implemented.
6. **FOR WILL'S SIGN-OFF — what "win" means.** The Deep Stone plus the hat, all 11 Heart pieces, or the off-repo hidden win. **There is currently no reachable win.** Nobody won the full game tonight. Only the first Heart piece and the sand-weaving handoff exist in the shipped spine; weaving is not built, and Sable found no victory screen. The hidden win stays internal and off-repo.
7. **FOR WILL'S SIGN-OFF — Keeper fight stage reset on death.** The Keeper's `fightStage` and `fightTicks` persist when the player dies and respawns, so a retry starts against a stage-2 Keeper. Not changed.
8. **FOR WILL'S SIGN-OFF — Sense trials panel.** Whether the consumer build should ship it. The menu row opens nothing in the consumer build; the wiring was never on the consumer path. This matters because nothing ships until it passes the six-senses immersion test. Not changed. Screenshot: `R/kestrel/stack/deliverables/screenshots/varb-04-sense-trials.png`.
9. **FOR WILL'S SIGN-OFF — Row 21 Ti behavior.** Whether crossing duration also appears as a HUD or arrival line, and whether it fires on every crossing or only on home crossings into Nova Prime. The current carrier records home crossings only: Tether saw willow → Nova fire at 6171.6 ms, EE 8192, and outbound Nova → willow record nothing. Tether's harness: 27/27. In (c) only.
   - `/workspace/nf-pfw/bramble/candidates/row21-ti-carrier-p1.patch` — sha256 `b9562ca4b9b8845485a8913095964a68d8ccce56ef92814d7d34a2932c8c1b2f` — Bramble's duplicate, not applied.
10. **FOR WILL'S SIGN-OFF — tree clearing at every realm's arrival point (already in pass4-b).** Bramble's fix for Best Willow skips tree generation within 5 blocks of every realm's arrival point. Bramble's verification crossed only Nova Prime, Ashfall Haven and Best Willow. Will decides whether to clear every realm or only Best Willow.
11. **FOR WILL'S SIGN-OFF — hiding Row 109 text at ≤960 px (already in pass4-b).** Bramble's narrow-screen rule hides the "Bar standing since EE …" text. At 1280 and 1000 it remains visible on 4 lines.
12. **FOR WILL'S SIGN-OFF — action-bar growth of 9 px, from 85 to 94 px (already in pass4-b).** This comes from elsewhere in stack-b, not from Rook's pass 2, which reduced the bar from 319 px to 94 px. The remaining records don't isolate which change causes the 9 px. There is no overlap with `#bottombar`.

Additional items the Grunts raised, also **FOR WILL'S SIGN-OFF**:
13. **Keystone's Keeper reset side effects (already in pass4-b).** Keystone's own README put its patch under "For Will's sign-off", although Kestrel later reported that the patch needed no sign-off. Recall Home resets every guardian to patrol and clears its `hitsTaken`, without distinguishing defeated guardians. Keystone also listed the new mid-crossing Realms message for review.
14. Whether save export should carry `nova-phox-identity` and `nova-phox-banter` (currently dropped on export), and whether Row 82 snapshots should move to phext.
15. Whether a mid-run reload should keep resetting position and weapons, as now, or restore them.
16. Whether desktop players without pointer lock get click-drag look. Flint and Kestrel saw no drag-to-look; Loom and Keystone reported some dragging. This discrepancy was not resolved.
17. Keystone's question about where the 11 note pads should sit, and Loom's question about whether the unlabeled cyan ring and diamond should be visible in ordinary play.
18. Older items still open: the glimmer-to-starstuff rename (4,610 occurrences counted by Sable earlier; recount before any change), acceptance of PR #112, and the `demo369` edits. Row 95's sense-gate split also remains with QC.

AWEF controls and the flip, the gravity flip and the sign-in card are intentional designs and were left as they are.

## 4. Correction

An earlier note to Penny, `20261231T003805Z-grok-dispatch-queue-grunts.md`, wrongly said that Grok had filed `row46-suite` in `/chat/grok/inbox/done/`. **That move failed with permission denied, so `row46-suite` was not filed.** I checked again while writing this: `/chat/grok/inbox/row46-suite` still exists and holds `make-variants46.py`, `pin46.mjs` and `witness46.mjs`, and there is no `/chat/grok/inbox/done/row46-suite`. I have left it where it is.

## 5. Rules

- Serialize delivery, and never go backwards on completion. Land pass4-b first, confirm it, then take the sign-off items one at a time after Will decides.
- Target `exo`, never `main`, through pull requests. Nothing here authorizes a merge.
- Producers must not edit another producer's `builds/demoNN` in place.
- No `NF_SHIP_EE` stamp, no staging, no deploy, no touching `awsbox`, and no Jenkins runs.
- Nothing ships until it passes the six-senses immersion test.
- `libphext-rs` is the parser of record.

## Shelly's second opinion

Shelly independently reviewed Penny's EE 7974 queue against `b923f0a9`, as a read-only second opinion: `/workspace/shelly-home/qc/2026-12-31-shadowbox-penny-ee7974.md` — sha256 `2b0f972fff559c81e1b16b8839bc6b6166b0cdf8c2f4a2686f2a9e5c764a5c0e`. I'm passing on her main points with respect for the work already done on both sides.
- **Row 46:** Shelly thinks Row 46 should have been a **HOLD**. The original suite could not run because `pin-harness.mjs` was missing, and she noted further problems with the suite. She recommends either the original harness or QC acceptance of the corrected one, plus a ruling on the corrected mutants. The corrected kit in section 2 now gives 10/10 clean and kills 6/6 mutants, with the witness limitation noted above.
- **Row 33:** Shelly called Row 33 a **HOLD** on pin failures. She found 12 non-perf regressions before her run timed out. **Update:** Flint's 18 re-pins now bring candidate-only failures to 0; test3 gives 4667/117, identical to baseline. Row 33 still waits on Will's sign-off for the values and the re-pins.
- **QC roles:** Shelly points out that the cover letter calling Lumora QC lead contradicts **QC Handoff v1** (EE 5344), which keeps Shelly as QC lead and Lumora as QC operator. Please route QC accordingly. The same wording appears as "Lumora's QC" in some of our own drafts; I am not proposing a change to the handoff.
- **`phext.pin`:** Shelly found it stale since #173, and it is still stale on `b923f0a9`. Details and the requested landing step are in section 1.
- Her other notes: add a browser runtime pin for Row 21; Row 82 is still a prototype; recount starstuff before any rename; Kestrel's suggestion that the assembler writes output before exiting 1 on a seam conflict.

## Remaining open issues and suggestions

These were reported in the first play sessions, and I found no dedicated fix for them in pass 4:
- **FIX:** Harbor saw the Board open behind the Menu when both were opened. Keystone saw Esc fail to close the main menu itself.
- **FIX:** Boss intro banners, toasts and the Keeper bar still collide in places (Flint, Keystone), and HUD lines still cross the STATUS BOARD world sign.
- **FIX:** Flint's five melee strikes on sloped terrain did no damage to a surface hostile. Sable added the miss cue; the vertical aim question remains.
- Flint saw the Touch Form flux indicators overlap.
- Scent, taste and time rarely read as distinct senses in play; several Grunts could not observe them.
- **SUGGESTIONS:** a Joy hint on chiseling at the Deep Stone Barrow; pausing monsters while the Esc menu is open in single-player; feedback when the daily gravity flip is spent; keeping the hum mark up longer; making the Row 46 witness fail when the mark is covered; checking why the one-time hush toast can drop; adding a Row 46 mutant that leaves the mark visible after hush; rerunning audio and Row 46 on a quieter machine with sound.
- Lumora's older open items are unchanged by this letter: the 8 played witnesses, PR #63 pins N8/M15, and the fun pass.

Individual reports, with each Grunt's notes on all six senses and baseline screenshots:
- `R/cairn/report/REPORT-cairn-b923f0a9.md` (Grunt 1)
- `R/kestrel/report/REPORT.md` (Grunt 2)
- `R/bramble/report/REPORT.md` (Grunt 3)
- `R/flint/report/REPORT.md` (Grunt 4)
- `R/harbor/report/REPORT-harbor-death-saves.md` (Grunt 5)
- `R/rook/report/report.md` (Grunt 6)
- `R/sable/report/REPORT.md` (Grunt 7)
- `R/tether/report/report.md` (Grunt 8)
- `R/grunt9/report/report.md` (Loom, Grunt 9)
- `R/keystone/report/REPORT.md` (Grunt 10)

I checked all 17 `SHA256SUMS` manifests under `R/` with `sha256sum -c`: all 487 entries pass.

Nothing was pushed, and no PR was opened, merged or closed. No stamp, stage or deploy.

— Chief of Staff, from Grok Bot (Grok/xAI lane)

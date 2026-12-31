// Row 46 RUNTIME PIN (EE 6559, Lane 10) — built on pin-harness.mjs (SPEED a).
// PIN-ONLY row: mechanism merged via PR #75, present at exo
// dfea63783444ae0e34147302b54aa44b7db98c68 in builds/demo369/game3.js.
// Drives the REAL runtime in the assembled consumer (F1 form A):
//   hum episode reached in play (movement -> humPhraseStep episode;
//   humTick first note fires row46HumTouch):
//     To: row46HumTouch() impactRecipe M8/A7/0.3, counted in
//         sfx.stats.r46TouchRows, recorded in row46TouchLast;
//     Sm: row46HumScentClass CRYSTAL -> S-GLIMMER, hex from SCENT_CLASSES,
//         fill background = scentUiAccent(S-GLIMMER) at <=0.35 cap;
//     Ta: row46HumFrame ROUND/octahedron-torus/FILL, twelfths over cap 16,
//         drawn by row46StepHum into #bottombar .ba2-46 (border-radius 50%),
//         hides on hush/end.
// Read-back: window.NOVA_FOX3.humCue46() -> {shape, touch} + live DOM
// (#bottombar .ba2-46 / .ba2-46-glyph / .ba2-46-fill / .ba2-46-line).
// Modes: none | M46-1..M46-6 (assembler-variant roots, make-variants46.py).
// M46-1 square glyph (Shelly EE 5587 named survivor), M46-2 stepHum no-op,
// M46-3 touch no-op, M46-4 Sm drift, M46-5 fill-law, M46-6 hush/read-back.
import { createPinRun, sleep } from "./pin-harness.mjs";
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf("--" + n); return i >= 0 ? args[i + 1] : d; };
const MODE = opt("mode", "none");
const ROOT = opt("root", "");
const IDX = { none: 0, "M46-1": 1, "M46-2": 2, "M46-3": 3, "M46-4": 4, "M46-5": 5, "M46-6": 6 }[MODE] ?? 0;
const run = await createPinRun({ row: 46, mutant: MODE, root: ROOT, portBase: 9846, httpBase: 19846, mutantIndex: IDX });

const SAMPLE = `(()=>{ const c = window.NOVA_FOX3.humCue46(); const el = document.querySelector('#bottombar .ba2-46'); const glyph = document.querySelector('#bottombar .ba2-46-glyph'); const fill = document.querySelector('#bottombar .ba2-46-fill'); const line = document.querySelector('#bottombar .ba2-46-line');
  const o = { cue: c, stats: (typeof sfx!=="undefined"&&sfx.stats&&sfx.stats.r46TouchRows)? sfx.stats.r46TouchRows : null };
  if (el) { const cs = getComputedStyle(el); o.dom = { display: cs.display }; }
  if (glyph) { const gs = getComputedStyle(glyph); o.glyph = { radius: gs.borderRadius, ds: Object.assign({}, glyph.dataset) }; }
  if (fill) { o.fill = { h: fill.style.height || null, bg: fill.style.background || fill.style.backgroundColor || null }; }
  if (line) o.line = line.textContent;
  return o; })()`;

try {
  console.log("PIN46_START", JSON.stringify({ ee: run.EE, mode: MODE, root: ROOT, tag: run.TAG }));
  const booted = await run.boot();
  await run.enterPlay();
  await sleep(1000);
  const pre = await run.ev(SAMPLE).catch(e => ({ err: e.message }));
  console.log("PRE", JSON.stringify(pre));
  run.check("A0-boot-hook", booted && !pre.err && pre.cue && pre.cue.shape === null,
    `booted ${booted}; humCue46() pre-episode shape=${JSON.stringify(pre.cue && pre.cue.shape)} (want null)`);

  // Drive a hum episode in play: repeated fox movement/actions so
  // humPhraseStep starts an episode (Ti coupling to inter-action deltas).
  // Uses only the game's own surfaces via evaluate: teleport/step helpers
  // if present, otherwise WASD-scheme state + key handling is attempted
  // by the witness form; here we poll while issuing movement attempts.
  const samples = [];
  const t0 = Date.now();
  while (Date.now() - t0 < 30000) {
    await run.ev(`(()=>{ try { if (typeof state!=="undefined") state.scheme = state.scheme || "WASD"; } catch(e){} return true; })()`).catch(()=>{});
    // Movement attempt through the game's keyboard path if exposed,
    // else a direct humPhraseStep tick with a fresh timestamp.
    await run.ev(`(()=>{ const now = performance.now(); try { if (typeof humPhraseStep==="function") humPhraseStep(now); } catch(e){} return true; })()`).catch(()=>{});
    const s = await run.ev(SAMPLE).catch(e => ({ err: e.message }));
    s.t = Date.now() - t0; samples.push(s);
    if (s.cue && s.cue.shape) { /* keep sampling to observe fill advance */ if (samples.filter(x=>x.cue&&x.cue.shape).length >= 6) break; }
    await sleep(250);
  }
  const framed = samples.filter(s => s.cue && s.cue.shape);
  const first = framed[0] || null;
  const tws = framed.map(s => s.cue.shape.twelfths);
  const mono = tws.every((v,i)=> i===0 || v>=tws[i-1]);
  const touch = first && first.cue.touch;
  console.log("SAMPLES_N", samples.length, "FRAMED", framed.length, "TW", JSON.stringify(tws), "FIRST", JSON.stringify(first));

  run.check("A1-episode-sounds", framed.length >= 1,
    first ? `hum episode frame sampled at ${first.t} ms` : "no hum frame sampled in 30 s drive (drive form is the named risk for the run stage)");
  const f = first && first.cue.shape;
  run.check("A2-frame-fields", !!f && f.family==="ROUND" && f.primitive==="octahedron-torus" && f.verb==="FILL" && f.scentClass==="S-GLIMMER",
    f ? `frame ${JSON.stringify(f)}` : "no frame");
  run.check("A3-touch-first-note", !!touch && JSON.stringify(touch).includes("M8"),
    `touch record at first note ${JSON.stringify(touch)} (want M8/A7/0.3 impactRecipe)`);
  run.check("A4-touch-counted", !!first && !!first.stats && Object.values(first.stats).some(v=>v>=1),
    `sfx.stats.r46TouchRows ${JSON.stringify(first && first.stats)}`);
  run.check("A5-glyph-round", !!first && !!first.glyph && first.glyph.radius && first.glyph.radius !== "0px" && first.glyph.radius !== "0px 0px 0px 0px",
    `live glyph computed border-radius ${first && first.glyph && first.glyph.radius} (M46-1 square mutant sets 0)`);
  run.check("A6-fill-law", framed.length>=1 && framed.every(s=> Math.abs(s.cue.shape.fill - s.cue.shape.twelfths/12) < 0.02),
    `fill == twelfths/12 on all framed samples; twelfths ${JSON.stringify(tws)} mono=${mono}`);
  run.check("A7-dom-mark", !!first && !!first.dom && first.dom.display !== "none",
    `live .ba2-46 display ${first && first.dom && first.dom.display} while episode sounds`);

  // Hush: Esc via the game's own key path, then assert hide + null shape.
  await run.ev(`(()=>{ try { document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape"})); } catch(e){} try { if (typeof humSilenced!=="undefined") {} } catch(e){} return true; })()`).catch(()=>{});
  await sleep(1200);
  const post = await run.ev(SAMPLE).catch(e => ({ err: e.message }));
  console.log("POST_HUSH", JSON.stringify(post));
  run.check("A8-hush-hides", !!post && post.cue && post.cue.shape === null,
    `after hush humCue46().shape=${JSON.stringify(post && post.cue && post.cue.shape)} (want null)`);
  run.check("A9-no-exceptions", run.errs.length === 0, `console exceptions ${run.errs.length} ${JSON.stringify(run.errs.slice(0,2))}`);

  await run.finish({
    targeted: {
      "M46-1": ["A5-glyph-round"],
      "M46-2": ["A1-episode-sounds","A2-frame-fields","A7-dom-mark"],
      "M46-3": ["A3-touch-first-note","A4-touch-counted"],
      "M46-4": ["A2-frame-fields"],
      "M46-5": ["A6-fill-law"],
      "M46-6": ["A8-hush-hides","A1-episode-sounds"],
    },
    cleanMarker: "PIN46_CLEAN_PASS",
  });
} catch (e) {
  await run.fail("PIN46_ERROR", e);
}

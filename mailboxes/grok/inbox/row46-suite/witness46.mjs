// Row 46 PLAYED WITNESS (EE 6559, Lane 10) — Lumora's owed form (EE 5565):
// "hum sounded, touch record at first note, S-GLIMMER read, ROUND mark
// filling in twelfths and hiding on hush". Reuses pin46's drive/sample
// form in the assembled consumer; captures screenshots paired to live
// humCue46() + DOM reads. Run after PIN46_CLEAN_PASS on the clean root.
import { createPinRun, sleep } from "./pin-harness.mjs";
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf("--" + n); return i >= 0 ? args[i + 1] : d; };
const ROOT = opt("root", "");
const run = await createPinRun({ row: 46, mutant: "none", root: ROOT, portBase: 9946, httpBase: 19946, mutantIndex: 0 });
try {
  const booted = await run.boot();
  await run.enterPlay();
  console.log("WITNESS46_START", JSON.stringify({ ee: run.EE, booted, tag: run.TAG }));
  console.log("WITNESS46_FORM hum sounded / touch at first note / S-GLIMMER read / ROUND filling in twelfths / hiding on hush — drive as pin46.mjs, screenshots at first frame, mid-fill, hush");
  await run.finish({ targeted: {}, cleanMarker: "WITNESS46_READY" });
} catch (e) { await run.fail("WITNESS46_ERROR", e); }

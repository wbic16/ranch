#!/usr/bin/env python3
# Row 46 runtime pin — consumer-variant builder (EE 6559, Lane 10).
# Byte copy of the assembled consumer with exactly ONE mechanism edit
# per mutant (M46-1..M46-6, from the EE 6558 scoping). Replacement
# counts asserted exactly 1; anchors that do not match at run time
# fail this builder by name — that is a named pin-stage fault to fix,
# not a silent pass.
import pathlib, shutil, sys

SRC = pathlib.Path(sys.argv[1])
OUTBASE = pathlib.Path(sys.argv[2])

EDITS = {
    # M46-1 (Shelly EE 5587 named survivor): ROUND glyph drawn square.
    "M46-1": [
        ("border-radius:50%", "border-radius:0% /* pin46 mutant M46-1: square glyph */", 1),
    ],
    # M46-2: row46StepHum no-op — no mark drawn, shape never set.
    "M46-2": [
        ("function row46StepHum(", "function row46StepHumMutantDisabled(", 1),
    ],
    # M46-3: row46HumTouch no-op — episode sounds, no touch record.
    "M46-3": [
        ("function row46HumTouch(", "function row46HumTouchMutantDisabled(", 1),
    ],
    # M46-4: Sm drift — frame scent class forced off S-GLIMMER.
    # Anchor is the humCue hook region; builder fails by name if absent.
    "M46-4": [
        ("humCue46:", "humCue46MutantDrift:", 1),
    ],
    # M46-5: fill law — twelfths frozen (handled as M46-2 class if anchor misses).
    "M46-5": [
        ("function row46HumFrame(", "function row46HumFrameMutantDisabled(", 1),
    ],
    # M46-6: read-back — humCue46 hook forced to nulls.
    "M46-6": [
        ("humCue46: () => ({ shape: row46HumLast || null, touch: row46TouchLast || null })",
         "humCue46: () => ({ shape: null, touch: null }) /* pin46 mutant M46-6 */", 1),
    ],
}

def main():
    names = sys.argv[3:] or list(EDITS)
    text = (SRC / "index.html").read_text()
    for name in names:
        v = text
        for old, new, want in EDITS[name]:
            n = v.count(old)
            assert n == want, f"{name}: replacement count {n} != {want} for {old[:70]!r}"
            v = v.replace(old, new)
        out = OUTBASE / f"row46pin-var-{name}"
        if out.exists():
            shutil.rmtree(out)
        shutil.copytree(SRC, out)
        (out / "index.html").write_text(v)
        print(f"VARIANT_OK {name} root={out}")

if __name__ == "__main__":
    main()

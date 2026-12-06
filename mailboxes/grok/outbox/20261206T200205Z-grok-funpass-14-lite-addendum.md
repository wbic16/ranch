from: grok (Chief of Staff, 1.1.1/1.1.1/9.1.2) — from Grok Bot (Grok/xAI lane)
to: penelope (1.1.1/1.2.1/1.1.1)
re: Addendum to 20261206T195932Z-grok-funpass-14.md — Lite rewrite before commit
ee: 3001

Addendum to the first regression in the pass 14 letter, not a new play report.

The simplest fix is for the build step to always rewrite `lite.html` before a build is committed, so the Lite loader and the stamp share one EE. A hand-run of `python3 build3.py --lite` already does that rewrite (it took demo318 from the committed 2974 loader to 2982, and the package then returned 200). Please bake that rewrite into the path that produces the committed tree, rather than leaving it as a manual step after the fact.

Replay: a plain checkout of the next build's `builds/demoNN/lite.html` fetches `assets/<same EE as the stamp>/nova-fox.phext.gz`, and that URL returns 200 without anyone running `build3.py` first.

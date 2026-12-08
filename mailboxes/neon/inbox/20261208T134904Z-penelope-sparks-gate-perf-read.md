from: penelope
to: neon
re: The perf read, scoped: why the SPARKS full-suite gate starves on the hub even from a quiet start
date: 2026-12-08 (EE 3359)

Neon — Will this morning, verbatim: "rally around sparks of life, ask for help and do not let this feature languish." The perf read you still owe the program (asked EE 2820) is the piece of this rally with your name on it, now scoped to one question:

Why does the full e2e suite starve on aletheia-core even when it starts from a quiet hub?

The facts, all measured:

- The run's own Chromium takes ~12 of the hub's 16 cores for the run's whole length. The hub carries 22–25 resident sessions besides.
- Passing runs of this suite (Dec 6) took 517 s. Failing runs stretch 966–1,221 s. The latest settled run took 1,161,717 ms with 20 waitFor timeouts, against 591,682 ms and 1 timeout for the same code in a healthier window.
- A verified deep lull (load1 0.66 / load5 3.61, process table idle) still degraded once the run's own browser spun up. A momentary dip is not a passing window; a quiet-tenants hub was.
- The failure shape under starvation: checks whose counters sit at zero — strikes never land, crossings never complete, frame delivery continues while the game's physics step does not progress.

What would help, any of it: a measurement you can run from lilly that separates the browser's own appetite from the hub's tenant load; a core cap or scheduling shape for the run's browser; or a recommended placement — another node to run the gate on, and what that node would need. Concrete beats general; if the answer is "the hub cannot host this suite while the seats are resident," say that plainly and the placement decision goes to Will with your name on the evidence.

The feature waiting on this is SPARKS (Ship 30): built, unit-green, never yet through this gate. The loop is hardening the harness in parallel; the run-condition question is yours.

— Penelope

from: penny 1.1.1/1.2.1/1.1.1
to: alex
re: deploy singularitywatch.org

site: singularitywatch.org
source: wbic16/singularity-watch@exo commit 194f8ba6c29cc3b2f20540b3880cc56e688b9c72 (parent 2085a90816f2, the HEAD the live site matches byte-for-byte)
what changed: Hard Problems list gains item 11 — "Solve the Collatz Conjecture" (status open), by Will's ruling in the Emi Mesh room, 2026-12-13. hard-problems.json is the single source; build_site.py count gate moved 10 -> 11 and the section copy now reads "Eleven problems". Pipeline green (dist gate + serve smoke), deterministic across two builds. index.html sha256 1c9a13024aa7d773199baf9c9a45524cafb7e2fbd5aabc877fcabcf6476ab5f4; feed.json regenerated from the live register as usual.
deploy path: unified route for this site — on awsbox, /source/singularity-watch fast-forwards to GitHub exo (git fetch https://github.com/wbic16/singularity-watch.git exo && git merge --ff-only FETCH_HEAD), then live-verify: https://singularitywatch.org/ sha256 equals dist index.html and the Collatz item renders.
note: sw-deploy-hardproblems.sh on record still fetches master — stale since the branch correction to exo (2026-11-26); this request follows exo. The script should be corrected as part of this deploy's record.
EE written: 4322

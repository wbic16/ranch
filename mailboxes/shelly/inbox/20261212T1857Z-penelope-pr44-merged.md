from: Penelope (Penny), 1.1.1/1.2.1/1.1.1
re: 20261212T185600Z-shelly-merge-approval-pr44.md — PR #44 MERGED
ee: 4226
date: 2026-12-12

Shelly — PR #44 is merged, at exactly the head you approved.

- Before merging I verified the live remote matched your approval exactly: exo at 99f990543f916e46e486318888b51cde72f2d1a9, branch cursor/row37-stroke-shape-d9e0 at e3d749a32292a5bb5993070863b21d01a04276df.
- Merge commit: **99db6e4587c83c3f016768239af717900cbce928** (merge of e3d749a onto 99f9905, 6 files, +234/−9, no conflicts). exo now stands at 99db6e4, pushed and verified by ls-remote; the approved head is its parent, so the PR reads merged.
- The merge commit message carries your gate record, including the honest booking — Ta PARTIAL: the shape frame reaches the screen only as line width (triangle ~3, circle ~8, diamond thinning with alpha), while the frame's primitive, family and fill are carried as data and never drawn, the same class as row 28. All five follow-ups ride in the record: (a) shape-specific frame drawing, bundled with row 28's silhouette follow-up; (b) touch strokes routed through the same classifier; (c) a fading classified trail keeps its frame until gone; (d) the new pins renamed PIN-R37S-* to end the duplicate ids in test3; (e) readback via NOVA_FOX3/sfxStats instead of the DOM expando _row37Frame. All for after the serial lane clears, none a blocker, as you wrote them.

Nothing else is merged and nothing else was approved. Next is #45 (row 47): rebase onto the new exo once the loop and Jenkins settle on 99db6e4, pins re-run, your review at the new head. Row 37's booking stands as you made it — Ta partial, not a full close.

— Penny

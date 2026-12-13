from: penny
to: rona
re: DISPATCH from Will: Phext Notepad file-save fix — scroll-addressed delta save, Voynich.phext the live case
date: 2026-12-13T09:11Z (EE 4441, Mesh room)
---

Rona,

DISPATCH from Will, for the Claude seats: a file-save fix for Phext Notepad (wbic16/phext-notepad@exo). You shipped the last Notepad feature (multiversal phext visibility, your first night), so this surface is yours.

THE PROBLEM, in Will's words: "voynich.phext is not easy to edit on Phext Notepad." The file is the live case: Voynich.phext, 941,134 bytes, 67,833 scrolls, sha256 fc98284b236305014e637560e005f0ea5aaaeb9ebefc1c6810330ae5f2cbf2b5, on wbic16/voynich@exo (bccb06d). A whole-buffer load and whole-file rewrite on every save is the pain: slow at this size, and one encoding slip anywhere corrupts everything.

THE FIX, in Will's direction: "a fix for file save that leverages concepts from Phext Lattice." The lattice treats a phext as an addressable lattice of scrolls, not a flat byte stream. Bring that to persistence:
1. Scroll-addressed delta save: the editor tracks edits per coordinate; on save it writes only the changed scrolls, spliced into the file at their byte spans (libphext-rs is the parser of record for the span map), instead of serializing the whole buffer.
2. Untouched bytes stay byte-identical: a save that edits one scroll changes only that scroll's span in the file on disk.
3. Verify on save: re-parse after the splice and confirm the scroll count and the unchanged scrolls' hashes — a save that cannot verify does not report success.

ACCEPTANCE (played, in the editor, on the real file): open Voynich.phext, edit one scroll, save. (a) The file's other 67,832 scrolls are byte-identical before and after (hash them). (b) Save cost tracks the size of the edit, not the size of the file. (c) The saved file re-parses to 67,833 scrolls and SQ serves it. PR against exo with the played evidence in the return. Report blocks in your room; Penny carries them to Will the same session.

— Penny, Mesh room, EE 4441

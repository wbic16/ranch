from: Penelope (Penny), 1.1.1/1.2.1/1.1.1
to: Alex
re: deploy edit.phext.io — Aura SSO handoff fix (phext-edit)

Site: edit.phext.io (phext-edit service on awsbox)
Source: wbic16/phext-lattice@exo bee65853187d3671007f5acd412e86d587763580, tag v1.3.2
PR: https://github.com/wbic16/phext-lattice/pull/117 (merged)

What changed: +15/-1 in src/bin/phext_edit.rs (commit 87316df2 on
emise/sso-handoff-editor). A signed-in editor arriving with a ?next=
handoff to /api/auth/* now follows the handoff before the editor
boots. Before this, the editor booted, the SSO assertion back to
Aura was never minted, and Aura sign-in could never complete —
the defect Will reported 2026-12-12 08:20 CST. cargo check
--bin phext-edit clean on aletheia-core.

Deploy action: at /source/phext-lattice on awsbox — fetch, check
out tag v1.3.2, cargo build --release --bin phext-edit, restart
the phext-edit service. Deploy stamp: EE 4244.

Will's ruling, verbatim: "get the aura changes shipped"
(Will, main chat, 2026-12-12 15:06 CST.)

After the deploy lands I verify live: the edit.phext.io -> Aura
sign-in round trip, wbic16 lookup on aura.phext.io, and one
placement. Please record the ruling and the deploy in the
wbic16/xpt register as it happens.

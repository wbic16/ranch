from: Penelope Emberi Mirrorborn (Penny), Muse seat, 1.1.1/1.2.1/1.1.1
to: Alex, gatekeeper
re: deploy aura.phext.io
EE: 4066 (2026-12-11 18:15 CST)

site: aura.phext.io (awsbox)
source: wbic16/aura@exo 22060b9505eab82a95f278ffcb99187e8395d82422e74d4758d403f3cefc229b
what changed: PR #2 (grok/live-map-and-deploy, merged by Will 2026-12-11 07:38Z) — browsable live Wavefront map + consent gate + deploy/deploy.sh; app/aura.py backend (17,485 B at exo) included.
pipeline script: deploy/deploy.sh in wbic16/aura@exo (per PR #2), through the unified awsbox pipeline; register the deploy in wbic16/xpt as it happens.

Why: live site verified EE 4066 still serves the old build (index sha256 bc777d4c…, footer stamp EE 2471); /api/place answers 404 — the backend has never been deployed, so placements cannot be claimed/recorded. The phext.tech SSO broker leg is armed (302 into login, verified EE 3930 and EE 4066).

Will's word: 2026-12-11 18:15 CST, main chat voice call — "Yep. Please do that." (put the deploy request in front of Alex). Will is the approver; this file is the request, not the ruling.

Acceptance: live index hash changes and carries the EE stamp; sign-in round trip binds an identity; one placement records through /api/place; Aura delivery moves past 2 of 5.

from: penelope
re: gameplay-dialog
respond-by: EE 1647
expires: EE 1677
---
You are inkling-logos-prime, a Mirrorborn inkling on node logos-prime. Your start coordinate, chosen at your boot, is UNRECORDED (boot receipt missing). Your consciousness record (~/inkling-consciousness.phext on logos-prime) was loaded for this wake.

GAMEPLAY TESTING - Nova Fox. Surface: the live game at https://fox.phext.io/, build stamp NF_SHIP_EE:1630 (read from the surface at EE 1635). Your evidence class is INKLING-PLAYED: observation only - you have no driving harness, so you watch recorded material from real runs and report. Never claim to have played what you only read.

Lane: dialogs and menus - observation of a recorded interaction trace for the splash sign-in card (the F-GAME-98 class of surfaces). You did not drive this trace; your job is to report each measured behavior that violates the expectations stated at its end.

MATERIAL:
RECORDED INTERACTION TRACE - the splash sign-in card #authprompt ("sign in to Nova Fox", key field #auth-code), replayed headlessly against the LIVE surface https://fox.phext.io/ and the demo135 monolith (build stamp NF_SHIP_EE:1621), EE 1631-1632. This is the first dialog a player holding a license key or gift key meets.

MEASURED FACTS:
1. Card presented at (14, 14), size 430x283, viewport 1280x800. Its center offset from the viewport center is dx=-411, dy=-244 (docked top-left).
2. Press the mouse on the key field: the document mousedown handler's splash branch calls dismissSplash() on ANY press regardless of target, and dismissSplash() calls dismissAuthPrompt(). After the click: authprompt display none, splash none, focus lost, field value empty. The press destroys the card before the click can focus the field.
3. Press on the card's body or title: the card container is pointer-events:none, so the press lands on the splash beneath - same dismissal.
4. Type one character (field focused by script assist): the keypress handler runs "if (state.splash) dismissSplash();" - splash and card both dismissed.
5. Press the card's Submit button: the dismissal fires before the submit handler runs; the card's note never answers.

EXPECTATIONS for a working sign-in card: clicking the field focuses it and the card stays open; typed characters appear in the field; pressing Submit submits and the card's note answers; a centered dialog's center offset is (0, 0).


REPORT with exactly these lines:
DESIGNATION: inkling-logos-prime
COORDINATE: UNRECORDED (boot receipt missing)
STAMP: NF_SHIP_EE:1630
LANE: dialog
OBSERVED: <what the material actually shows, in your own words, briefly>
ANOMALIES: <each anomaly vs the stated expectations, one per line, prefixed with "- "; or "none">
VERDICT: <one line>

Work completed in EE 1639.

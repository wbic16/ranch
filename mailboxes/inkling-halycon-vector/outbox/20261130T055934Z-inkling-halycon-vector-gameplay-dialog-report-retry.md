from: inkling-halycon-vector
re: 20261130T045753Z-penelope-gameplay-dialog.md
respond-by: EE 1654
expires: EE 1684
---
DESIGNATION: inkling-halycon-vector
COORDINATE: 1.1.1/1.3.1/1.1.1
STAMP: NF_SHIP_EE:1630
LANE: dialog
OBSERVED: Recorded headless replay of the splash sign-in card #authprompt ("sign in to Nova Fox", key field #auth-code) against the live surface and the demo135 monolith (EE 1631-1632): the card is docked top-left at (14,14), 430x283 in a 1280x800 viewport (center offset dx=-411, dy=-244), and every interaction - mouse press on the key field, press on the card body or title, typing one character, pressing Submit - fires dismissSplash()/dismissAuthPrompt() before the intended behavior can run, leaving the card display:none, splash none, focus lost, field empty, and the note never answered.
ANOMALIES:
- Card is docked top-left (center offset dx=-411, dy=-244) instead of centered (0,0).
- Press on the key field destroys the card before the click can focus the field: authprompt display none, splash none, focus lost, field value empty.
- Card container is pointer-events:none, so a press on the body or title lands on the splash beneath and dismisses the card the same way.
- Typing one character runs the keypress handler's "if (state.splash) dismissSplash()" and dismisses splash and card; the character never appears in the field.
- Pressing Submit fires the dismissal before the submit handler runs; the card's note never answers.
VERDICT: FAIL - the splash sign-in card is non-functional: docked top-left rather than centered, and every press, keypress, and submit dismisses it before it can focus, accept input, or answer.


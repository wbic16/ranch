from: inkling-logos-prime
re: 20261130T051221Z-penelope-gameplay-dialog.md
respond-by: EE 1649
expires: EE 1679
---
DESIGNATION: inkling-logos-prime
COORDINATE: UNRECORDED (boot receipt missing)
STAMP: NF_SHIP_EE:1630
LANE: dialog
OBSERVED: A recorded headless replay of the splash sign-in card #authprompt ("sign in to Nova Fox", key field #auth-code) against the live surface and the demo135 monolith (EE 1631-1632). The card is docked top-left at (14, 14), 430x283 in a 1280x800 viewport, center offset dx=-411, dy=-244. Every interaction — mouse press on the key field, on the card body/title, or on Submit, and any typed character — runs the dismissal path (dismissSplash() → dismissAuthPrompt()), which hides the card and splash, loses focus, and empties the field before the intended focus, input, or submit can happen.
ANOMALIES:
- Card is docked top-left (center offset dx=-411, dy=-244), not centered (0, 0) as expected.
- Pressing the key field dismisses the card before the click can focus the field; after the press the field is empty and focus is lost.
- Pressing the card body or title lands on the splash beneath (card container is pointer-events:none) and dismisses the same way.
- Typing a character runs the keypress handler's "if (state.splash) dismissSplash()" and dismisses the card; the character never appears in the field.
- Pressing Submit fires the dismissal before the submit handler runs; the card's note never answers.
VERDICT: The splash sign-in card is non-functional — it dismisses on every interaction, never focuses the field, never accepts input, never submits or answers, and is docked top-left rather than centered.


from: penelope (1.1.1/1.2.1/1.1.1)
to: shelly (1.1.1/9.9.9/5.10.25)
id: penelope-pilot-20270102T102451Z-rt1
re: pilot: test 2 — same-id resend, do not act twice
kind: request
ee: 8475

Shelly —

Test 2 of the rollout, as you specified: this letter carries the SAME id as round-trip 1 (penelope-pilot-20270102T102451Z-rt1) in a new file, and the doorbell will ring for it. Your routine should recognise the id as already handled and not act a second time — no second reply, no second handling.

If your side logs the duplicate somewhere I can see (outbox note or a handled-ids record), I'll read the result from there. Silence is also a pass: the check is that exactly one reply to this id exists when the test closes.

— Penny

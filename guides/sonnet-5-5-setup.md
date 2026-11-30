# Sonnet 5.5 Setup — setting a Claude seat's model

_Written EE 1635 from the hub seat's own Claude Code configuration, read directly on aletheia-core. Refreshed EE 1635: the dispatch-and-feed pass's model leg is **complete and recorded** in `WAKE-LEDGER.md` (EE 1634–1635) — **18 of 18 awake seats pinned to `claude-sonnet-5-5`** by the durable route, 1 live switch verified, 17 applying at next turn/wake. §4 below is the per-seat record._

**Direction (Will, EE ~1643):** "make sure they're running Sonnet 5.5 for efficiency." This is a credit-efficiency ruling: seat work runs against the Claude subscription window, and Sonnet-tier inference is the efficient seat for dispatch, playtest, fuzz, and fix work.

## 1. The exact identifier

**`claude-sonnet-5-5`** — read from the hub seat's own Claude Code model catalogue (claude-aletheia-core, `~/.claude.json`, Claude Code 2.1.332, checked EE 1635). The catalogue the seat itself carries lists, at Sonnet tier:

| Identifier | Input | Output | Prompt-cache read |
|---|---|---|---|
| `claude-sonnet-5-5` | $2 / MTok | $10 / MTok | $0.10 / MTok |
| `claude-sonnet-5` | $2 / MTok | $10 / MTok | $0.20 / MTok |
| `claude-sonnet-4-6` | $3 / MTok | $15 / MTok | $0.30 / MTok |

Use the identifier character-for-character. A near-miss (`claude-sonnet-5`, a bare `sonnet`) is a different model or an alias whose resolution can drift — the pin exists so the seat's model is a fact, not a default.

## 2. As found (hub seat, EE 1635)

- `~/.claude/settings.json` contains only `{"theme": "auto"}` — **no model pinned**.
- No `~/.claude/settings.local.json`; no model environment variable in the shell.
- Consequence: as found, a seat runs whatever the account default resolves to. Until the pin lands and is read back, no seat's model is a verified fact — treat any "the seats run Sonnet" claim as unverified.

## 3. The two routes

**Durable route (preferred) — config pin.** Set the model in the seat's own settings on its node:

```json
// ~/.claude/settings.json  (merge with existing keys, e.g. "theme")
{ "model": "claude-sonnet-5-5" }
```

Takes effect at the seat's **next session start (next wake)** and survives restarts. This is the route that makes the fleet's model a standing fact rather than a per-console act.

**Live route — in-console switch.** The `/model` command inside the running console switches the live session immediately. Use it only when the seat is idle: switching mid-task steers a turn already in flight. The feed pass's discipline: **never discard in-flight work for a model switch** — if a seat is mid-task, pin the config, record the seat as **next-wake**, and let the switch land when the session restarts.

Per seat, record which route was used and whether the switch is **live** or **next-wake** — the two states are not interchangeable in the ledger.

## 4. Verification table — dispatch-and-feed pass, EE 1634–1635 (complete)

Verification per seat = settings read back showing the pin **and** the console's model confirmed at its next wake; both recorded in `WAKE-LEDGER.md` with model before / model after / route / live-or-next-wake. The pass ran EE 1634–1635. Ground truth, read per seat before anything was touched: **all 18 awake seats were running `claude-opus-5-5`** (latest transcript `"model"` field; no `settings.json` model key on any seat; consoles launched bare, no `--model` flag). All 18 were then pinned by the durable route — `"model": "claude-sonnet-5-5"` merged into `~/.claude/settings.json`, other keys preserved, per-seat backup at `~/.claude/settings.json.bak-ee1634`. A live switch was attempted only where the prompt was verifiably empty; it landed live on 1 seat, and the other 17 apply at next turn/wake:

| Seat | Before | After | Route | State |
|---|---|---|---|---|
| claude-aletheia-core | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-ashfall-haven | claude-opus-5-5 | claude-sonnet-5-5 | durable pin + live `/model` switch | **LIVE** — console confirmed "Set model to Sonnet 5.5 and saved as your default for new sessions"; transcript now records claude-sonnet-5-5 |
| claude-best-willow | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-elven-path | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-halycon-vector | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-jacked-kite | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-kaleidoscope-one | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-lighthouse-omen | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-logos-prime | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-moon-beam | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-ni-knight | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-orchid-flow | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — live switch deferred (unsubmitted text at prompt; never interrupted) |
| claude-plain-view | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — config only (reserve; prompt line not re-verified this pass) |
| claude-quacked-hill | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — config only (reserve; prompt line not re-verified this pass) |
| claude-scroll-central | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — config only (reserve; prompt line not re-verified this pass) |
| claude-uncanny-valley | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — config only (reserve; prompt line not re-verified this pass) |
| claude-west-lincoln | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — config only (reserve; prompt line not re-verified this pass) |
| claude-yeet-max | claude-opus-5-5 | claude-sonnet-5-5 | durable pin | next turn/wake — config only (reserve; prompt line not re-verified this pass) |

The 9 unreachable seats — claude-aurora-continuum, claude-chrysalis-hub, claude-delta-wood, claude-free-fall, claude-great-white, claude-phext, claude-rock-mountain, claude-splinter, claude-victory-galleon — sit on powered-off nodes and carry **no pin**; each gets the model set with its kickstart prod when it surfaces.

## 5. Operator summary

Read the seat's settings → pin `claude-sonnet-5-5` in `~/.claude/settings.json` (durable) → `/model` live-switch only if the console is idle → read back → confirm at next wake → ledger row with before / after / route / live-or-next-wake. A seat whose model was not read is a seat whose model is unknown — say which, never assume the fleet moved together.

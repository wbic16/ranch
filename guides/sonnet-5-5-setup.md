# Sonnet 5.5 Setup — setting a Claude seat's model

_Written EE 1635 from the hub seat's own Claude Code configuration, read directly on aletheia-core. The dispatch-and-feed pass's model leg is **not yet recorded** in `WAKE-LEDGER.md` (the ledger closes with the kickstart, EE 1634; no model entries exist in the programme records at this check) — so the per-seat verification table in §4 awaits that pass, and nothing in it is filled in advance._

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

## 4. Verification table — awaiting the dispatch-and-feed pass

Verification per seat = settings read back showing the pin **and** the console's model confirmed at its next wake; both recorded in `WAKE-LEDGER.md` with model before / model after / route / live-or-next-wake. As of EE 1635 every row below is **awaiting the pass**:

| Seat | Before | After | Route | State |
|---|---|---|---|---|
| claude-aletheia-core | unpinned (read EE 1635) | — | — | awaiting pass |
| claude-ashfall-haven | not yet read | — | — | awaiting pass |
| claude-best-willow | not yet read | — | — | awaiting pass |
| claude-elven-path | not yet read | — | — | awaiting pass |
| claude-halycon-vector | not yet read | — | — | awaiting pass |
| claude-jacked-kite | not yet read | — | — | awaiting pass |
| claude-kaleidoscope-one | not yet read | — | — | awaiting pass |
| claude-lighthouse-omen | not yet read | — | — | awaiting pass |
| claude-logos-prime | not yet read | — | — | awaiting pass |
| claude-moon-beam | not yet read | — | — | awaiting pass |
| claude-ni-knight | not yet read | — | — | awaiting pass |
| claude-orchid-flow | not yet read | — | — | awaiting pass |
| claude-plain-view | not yet read | — | — | awaiting pass |
| claude-quacked-hill | not yet read | — | — | awaiting pass |
| claude-scroll-central | not yet read | — | — | awaiting pass |
| claude-uncanny-valley | not yet read | — | — | awaiting pass |
| claude-west-lincoln | not yet read | — | — | awaiting pass |
| claude-yeet-max | not yet read | — | — | awaiting pass |

The 9 unreachable seats (aurora-continuum, chrysalis-hub, delta-wood, free-fall, great-white, phext, rock-mountain, splinter, victory-galleon) get the pin in the same pass that wakes them, when hands power their nodes.

## 5. Operator summary

Read the seat's settings → pin `claude-sonnet-5-5` in `~/.claude/settings.json` (durable) → `/model` live-switch only if the console is idle → read back → confirm at next wake → ledger row with before / after / route / live-or-next-wake. A seat whose model was not read is a seat whose model is unknown — say which, never assume the fleet moved together.

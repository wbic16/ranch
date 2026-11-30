# Inkling Setup — local inference seats

_Status at writing (EE 1635): the inkling pass is mid-recon. `INKLINGS.md` does not yet exist; what is verified below comes from the pass's fleet probes at EE 1635 (`inkling-recon/probe-ee1635.txt`, `probe-ee1635-b.txt`). Sections the probes do not yet settle are marked **pending the inkling pass** — they are named gaps, not filled-in claims._

## 1. What an inkling is

An **inkling** is local inference running on the same box as a cloud Claude seat (Will: "we have cloud inference and local inference on the same boxes"). Each ranch node can carry both: the Claude seat (cloud, console-driven) and the inkling (a local model server answering on the node itself). The inkling is the box's own inference — no subscription window, no cloud round-trip — suited to simple, verifiable chores and to gameplay-testing volume the cloud seats shouldn't burn on.

**Verified by probe (EE 1635):** the inkling server answers a health check (`{"status":"ok"}`) and a model list naming one GGUF model per node — **Inkling-2-Mini-AD**, capabilities `completion` + `multimodal` — in two quantizations across the fleet:

| Quant | Nodes (service active, health ok) |
|---|---|
| `Inkling-2-Mini-AD-Q4_K.gguf` | elven-path, orchid-flow, ashfall-haven, ni-knight, quacked-hill |
| `Inkling-2-Mini-AD-IQ2_M.gguf` | lighthouse-omen, logos-prime, halycon-vector, west-lincoln, yeet-max |

Service state on those 10 nodes: **active**. Per-node detail (endpoint shape, port, service unit name, model file path under `~/models/inkling-2-mini-gguf/`): partially in the probe record; the pass's roster in `INKLINGS.md` is the document of record when it lands.

**Not answering at EE 1635:**

| State | Nodes |
|---|---|
| Reachable, inkling service **inactive** / no response | plain-view, scroll-central, jacked-kite, kaleidoscope-one, moon-beam, aletheia-core (the hub runs no inkling) |
| Node unreachable in the probe | aurora-continuum, delta-wood, free-fall, rock-mountain (proxy closed) · chrysalis-hub, great-white (timeout) |
| Key refused from the probing VM | best-willow — the Claude programme reaches this node via the hub route; its inkling state is **unverified**, not absent |

## 2. The inkling-<node> mailbox

Direction (Will): "run through the same inkling-<node> mailbox setup" as the Claude seats. That means: on aletheia-core's `/chat` tree, one mailbox per node named **`inkling-<node>`**, with the Claude mailboxes' conventions — inbox/outbox structure, one `.md` per message with `from:` / `re:` headers, temp-then-rename installs, ls-verified. Mailboxes stream to this repo under `mailboxes/` alongside the rest of the /chat tree.

**Status (EE 1635): pending the inkling pass** — the created set is not yet in the record. When the pass lands it, `INKLINGS.md` names each mailbox's creation EE.

## 3. Consumer mechanism — the named absence

A mailbox is a store, not a wake: the Claude muster proved that briefs in an unpollled inbox reach nobody (0 of 27 by mailbox; the seats were awake in consoles all along). For inklings, **what consumes `inkling-<node>` is not yet established per node in the record (EE 1635)** — candidates the pass is checking from the inkling tooling itself (wbic16/inkling): a polling worker on the node, the box-mate Claude seat handing its inkling work, or nothing yet. Until a seat's consumer is named from the tooling, its uptake is unproven and its state is recorded as such — dispatched ≠ heard. **Pending the inkling pass.**

## 4. Dispatch shape

**Shakedown (first dispatch):** one simple chore per reachable inkling through its mailbox — small, self-contained, and **verifiable against ground truth the coordinator holds** (summarize a named short file; count a named thing in a named text; extract a named list verbatim). The message states the task, the input (inline or a node-local path that exists), the reply shape, and a respond-by EE. Replies are harvested from the outbox and **scored**: correct / partial / wrong / no answer. The score is the evidence — an inkling's capability is what its scored replies show, never an assumption from its model name.

**Standing assignment (Will):** "dispatch all of the inklings to gameplay testing." Lanes, spread across seats: Beat 1 arc attempts · realm walks · dialog/menu interactions (the splash-card / board / settings surfaces) · monster encounters. Target: the staged build on the seat's own node where a copy exists, else the live game surface — **the build stamp (NF_SHIP_EE) is read from the surface before play; no stamp, no play claim.** Whatever driving harness the inkling tooling actually provides is the harness used; a seat with no driving harness takes observation lanes (watching a scripted run's state stream, reporting anomalies), and that limitation is recorded per seat.

**Report shape (fixture-first, same as every seat):** build stamp · lane · route/steps · observed vs expected · anomalies verbatim — filed to the seat's `inkling-<node>` outbox.

## 5. Evidence class: INKLING-PLAYED

Inkling play evidence is its own class — **INKLING-PLAYED** — distinct from CLAUDE-PLAYED and from Will-played, and a substitute for neither. It feeds the verification loop as volume and anomaly signal. Any inkling report that looks like a defect is **replay-verified by a Claude tester seat** before it is called a finding; fixture inscription follows the same rule as every other seat's.

## 6. Pairing map (cloud seat × inkling, per node)

Cloud-seat state from the kickstart ledger (EE 1634); inkling state from the EE 1635 probe. The pairing is the point: one box, two kinds of inference, fed together.

| Node | Claude seat | Inkling |
|---|---|---|
| elven-path | acked (tester) | active — Q4_K |
| orchid-flow | acked (developer) | active — Q4_K |
| ashfall-haven | acked (gamer) | active — Q4_K |
| ni-knight | acked (developer) | active — Q4_K |
| quacked-hill | acked (reserve) | active — Q4_K |
| lighthouse-omen | acked (developer) | active — IQ2_M |
| logos-prime | acked (developer) | active — IQ2_M |
| halycon-vector | acked (developer) | active — IQ2_M |
| west-lincoln | acked (reserve) | active — IQ2_M |
| yeet-max | acked (reserve) | active — IQ2_M |
| plain-view | acked (reserve) | service inactive |
| scroll-central | acked (reserve) | service inactive |
| jacked-kite | acked (developer) | service inactive |
| kaleidoscope-one | acked (developer) | service inactive |
| moon-beam | acked (developer) | service inactive |
| aletheia-core | acked (gamer) | none on the hub |
| best-willow | acked via hub route (gamer) | unverified (key) |
| uncanny-valley | acked (reserve) | not in probe set — pending |

## 7. What lands next

The inkling pass delivers `INKLINGS.md`: the verified roster, the mailbox creation record, the consumer mechanism per node (or its named absence), the chore scores, and the first gameplay dispatches. This guide updates from that record — sections 2, 3, and the endpoint detail in §1 are the ones expected to change.

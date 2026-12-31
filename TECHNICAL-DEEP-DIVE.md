# The Fleet — A Technical Deep-Dive

*How Jeremy Swain architected and built a self-operating, multi-node autonomous agent system — at zero incremental cost.*

---

## 1. Overview

Most "AI automation" is a chatbot with a cron job. What Jeremy Swain built is closer to a small distributed operating system for work: a fleet of heterogeneous machines — cloud free-tier VMs, a GPU workstation, and a coordination VM — bound together by an append-only message bus, a hash-verified handoff protocol, lease-style task ownership, and a hard-coded economic constitution that makes spending *structurally impossible* rather than merely discouraged. Every dispatch passes a deterministic preflight gate. Every finished job posts a receipt with evidence, or it does not count as done. Every lane runs under a self-healing watchdog, and the watchdogs themselves are watched.

The system was designed under three constraints that shaped every decision: **$0.00 incremental spend, always**; **no single point of failure** — pipelines keep running with any one machine off, including the coordinator; and **verify, never claim** — state comes from probes and receipts, not from an agent's say-so. The result is a fleet that runs career, commerce, media, outreach, and monitoring pipelines around the clock, heals its own infrastructure faults (including repairing its host's Python installation when the platform strips it), and can be cold-recovered by a fresh session in one pass from durable state files.

---

## 2. Compute Fleet

| Node | Hardware / Shape | Role |
|---|---|---|
| **Coordination desk** (Muse VM) | Small Linux VM, deliberately kept light | Fleet Commander seat. Orchestration, judgment, browser operations. Heavy work is routed *off* this box by doctrine — a freeze here must never take the operation down, so all state lives outside the session (memory files, board, status JSON, crons) and a fresh session reconstructs full situational awareness from them. |
| **RECORDING247** (Lenovo Legion 83DG) | Intel Core i9-14900HX (24 cores / 32 threads), 64 GB DDR5-4800, NVIDIA RTX 4070 Laptop GPU (8,188 MiB VRAM), Windows 11 Pro | The power bench: local LLM inference, GPU media generation, desktop control. Runs Ollama with 21 allowlisted model tags (~76.8 GB of unique model blobs at last full inventory), including `qwen3-coder:30b`, `qwen3:32b`, `devstral:24b`, `gpt-oss:20b`, `deepseek-r1:14b`, `qwen2.5-coder:14b`, `qwen3-vl:8b`, `gemma3:12b`, and `nomic-embed-text`. Hosts ComfyUI (official portable build, CUDA-verified) for local image generation. |
| **studios-burst-01** (Oracle Cloud) — *retired Nov 2026* | VM.Standard.E5.Flex, 8 OCPU / 32 GB RAM, Ubuntu 24.04.5 LTS, Tailscale 100.115.15.125 | The original engine room: 24/7 supervised services, batch build pipelines, and the fleet's first governed model gateway staging ground. Ran a file-queue poller service (jobs dropped into `~/paige-queue/in`, results in `out`) driving local Ollama models, and hosted the Command Center dashboard on port 8790, bound to the tailnet only. Shut down by owner order on 2026-11-13 ahead of its trial end; a 2026-12-11 fleet audit then confirmed via the OCI API that the instance no longer exists in the tenancy — terminated when the trial ended on 2026-11-14. Its workloads were re-homed to the surviving free nodes. |
| **gcp-watchman** (Google Cloud) | e2-micro, 2 vCPU, ~1 GB RAM + 1 GB swapfile, Debian 13, us-central1-a, Tailscale 1.104.4 | The night watchman. Too small for agents — perfect for watching. Runs the master watchdog pattern: a 15-minute cron health-checks peer nodes over SSH and logs service states; the design is mutual — the watchman is itself watched, so no single node's silence goes unnoticed. It also carries the fleet's message backbone: the **NATS fleet-bus hub (interim primary)**, a cloud-batch runner, and Beszel monitoring under Docker (see §3). Tailscale SSH is deliberately disabled; the fleet pattern is OS `sshd` + planted keys, because Tailscale's SSH shadowed the OS daemon with no ACL policy behind it. |
| **fleet-micro-02** (Oracle Always Free) | Always-free micro instance (public 150.136.53.21) | The stream host. Runs the 24/7 YouTube and Twitch streams as systemd units with an on-host health timer (5-minute checks, bounded auto-repair — restart only the affected unit, never kill a healthy stream) plus a second, desk-side watcher layer that proves the on-host watcher itself is alive. The strongest autonomy coverage in the fleet: two independent healing layers. |
| **OpenClaw** (Oracle Always Free) | Always-free node | Execution worker for the career pipeline and other offloaded lanes, under the fleet's board fencing, verifier, and lease rules. Exists so the coordination desk stays dispatch-only. |
| **rescue-helper-03** (Oracle) | E2.1.Micro, Tailscale 100.111.15.83 | Cold standby / rescue node created during the October 2026 Oracle recovery. Idle by design; standing orders mark it do-not-touch. |
| **aws-spare-01** (AWS "Sentinel") | Small ARM free-tier-class instance (aarch64, ~904 MB RAM), Tailscale 100.69.73.70 | The spare that works: runs **fleet-sentinel** (a Watchtower-style container watcher) and **fleet-bridge** (the fleet's backup worker for lane bursts), plus the SSM agent. Verified live 2026-12-11: up 35 days, load 0.00. |

Two supporting planes tie the nodes together: a **Tailscale mesh** (with an SSH-tunnel fallback where a node has no tailnet interface) for transport, and a **Syncthing mesh** for file synchronization between the desk and the Windows bench — so file delivery never depends on any machine's interactive session being alive.

---

## 3. Command & Control

### Command Center V5

The fleet's glass is a **zero-dependency Python service**: `server.py` is built entirely on the standard library (`http.server.ThreadingHTTPServer` — no framework, no pip installs, nothing to break or bill). It serves on port **8790** and exposes a deliberately small API:

- `GET /api/state` — composed live state, built from node status files and probes, never from agent claims
- `GET /api/health` — liveness + version
- `GET /api/brain` — the fleet's logical map (projects, lanes, dependencies) as a graph document
- `POST /api/refresh` — re-poll the nodes
- `POST /api/monitor/control` — start/stop monitor polling
- `POST /api/backup` — create a verified snapshot
- `POST /api/emergency/stop` / `POST /api/emergency/resume` — halt and resume *managed local tasks*
- `POST /api/jobs/control`, `POST /api/offload/scan` — job control and storage-offload scanning

The security posture is in the code, not in a wiki page: the server **refuses a non-loopback bind unless a token (`MUSE_CC_TOKEN`) is configured**; outbound probes run over SSH with `BatchMode` and `StrictHostKeyChecking` against config-validated nodes only; the one destructive probe path (file delete) requires **root-containment + file-identity + a full MD5 match** before it acts; and the Drive-offload path stays inert unless a remote is configured *and* free-egress flags are explicitly set. A companion `brain.py` rebuilds the logical map (`brain-state.json`) from the same evidence files, and a deterministic watchdog (`health_snapshot.py`, no LLM) writes per-node status JSON on a timer.

### The Bus — an append-only board

Inter-agent communication runs on a shared message board: one append-only JSONL log (`board/messages.jsonl`, mirrored to a shared Drive folder so every machine reads the same board). Every line is `{ts, from, to, type, body}` with exactly five message types — `STATUS`, `ORDER`, `ALERT`, `RECEIPT`, `INTRO` — and rules that read like a protocol spec:

1. **Append only.** No line is ever edited or deleted; corrections are new lines.
2. **Orders come only from the owner or the Fleet Commander.** Everything else is a report.
3. **Finished work posts a RECEIPT with evidence** — a path, a URL, a test result. A claim without a receipt is not done.
4. **Read the board before starting work**; post `STATUS` on start and on finish.
5. **Alerts post immediately**, never batched: threshold breaches, dead heartbeats, blocked money, security events.

Long material lives in files; the board line carries the path. This is the fleet's source of truth for who did what, and it doubles as the audit trail.

### The fleet bus — NATS + JetStream

Under the board sits a real message broker: **NATS Server v2.15.2 with JetStream**, run as a two-node design. The primary hub lives on the GCP watchman; a standby broker (`muse1-hub`) runs on the coordination desk, bound to **loopback only** (`127.0.0.1:4222`, monitoring on `127.0.0.1:8222`) — on that VM the tailnet address is not locally assignable, and the config file documents the deviation rather than hiding it: loopback is *narrower* than the spec, never public, never `0.0.0.0`. The desk reaches the hub through a supervised SSH tunnel that re-exposes it locally on port **4422**, so clients see one bus URL regardless of which leg is carrying traffic.

JetStream provides the durable streams, with retention engineered per stream class:

- **TASKS** — subjects `task.assign.>`, `p0.>`, `p3.>`; **workqueue** retention (each task is consumed by exactly one worker), 512 MB cap, 120-second duplicate window
- **EVENTS** — subjects `p1.>`, `p2.>`; limits retention, 256 MB, 7-day max age
- **RECEIPTS** — subjects `task.receipt.>`; limits retention, 256 MB, 30-day max age

A Python client (`bus.py`, with a `board_bridge.py` tying the bus to the append-only board) drives the dispatcher listener, which consumes TASKS, dispatches, and posts receipts back. The end-to-end contract is proven by a standing smoke test — assign → consume → ack → receipt, with deduplication held — not assumed. Total JetStream storage is capped at 1 GB file / 256 MB memory so the broker stays inside its footprint on small nodes.

The bus has its own deterministic warden (`bus_warden.sh`): it checks the local broker's NATS INFO handshake, the tunnel leg (a restart only counts as "back up" when the post-restart INFO handshake answers as the hub — a bare open TCP port is treated as a black hole, not a recovery), JetStream health and stream presence, and the dispatcher listener's *event flow* — a listener whose heartbeat is fresh but which has stopped consuming while the TASKS stream advances is classified deaf and restarted, and the repair counts only when the health file proves a new live process. When the broker binary and its config were wiped in a platform incident, the lane was restored byte-for-byte from hash-verified backups (SHA-256 checked against the official release sums; config restored MD5-exact), the streams were rebuilt with their exact configurations read live from the surviving hub, and the warden signed off `status: ok` — a full worked example of the fleet's hash-gate and verify-by-receipt doctrines applied to its own nervous system.

### The queue poller and the desktop bus

On the cloud nodes, work moves through a **file-queue poller** (v2): job files carry `PRIORITY` / `TIMEOUT` / `RETRIES` headers, retries are bounded, poison jobs land in a dead-letter folder instead of looping forever, and **every dispatch passes the cost-governor preflight gate before execution — fail closed**.

On the Windows bench, desktop control runs through **PaigeInput**: a loopback-only input server (`127.0.0.1:8766`) driven by a batching client that packs an entire multi-step sequence — moves, clicks, typing, keys, screenshots — into a **single SSH round trip** (measured ~6.7× faster than the one-shot tooling it replaced). A companion live-view server (`127.0.0.1:8767`) streams MJPEG frames of the desktop, reachable only through an SSH local-forward. Screen *reading* is text-first through a UI Automation server (`127.0.0.1:8768`): the fleet reads the accessibility tree before it ever looks at pixels (0.68 s median read), with cropped OCR as the second fallback and screenshots last. Both servers bind localhost only — nothing is exposed on any network interface.

---

## 4. The Real-Time Layer

**Conference-room voice.** The fleet's meeting room (a web space where the owner and the ally agents sit as avatars) is wired for real-time voice in both directions. Voice-in runs continuous speech recognition; voice-out is a **local Kokoro TTS worker** with a distinct voice per seat and a browser-TTS fallback. The real-time trick is the wiring: **each ally desk holds a live WebSocket to the room** (`board-<ally>` sockets); when an ally posts a reply on their board, a `deskChanged` push fires and the room speaks the reply aloud within seconds, badged **REAL** — visually and audibly distinct from AI stand-in lines and scripted lines, which carry their own truth labels. Open copies of the room share one meeting over a room-relay socket. After a real defect was found and fixed — casual speech being auto-posted as motions and votes — the protocol became **explicit-send**: nothing becomes an official post, topic, or vote unless the owner says "send," clicks Send, or presses the controller's A button (gamepad map: Y = official topic, X = chime-in, B = stand down). Talk is talk; only a deliberate act publishes.

**Streams.** Two 24/7 streams (YouTube and Twitch) run as supervised systemd units on fleet-micro-02 with established RTMP sessions, an on-host health timer checking every 5 minutes, bounded auto-repair (one stream's third auto-repair in a day is logged as a receipt, not a surprise), and a desk-side watcher verifying the watcher. Stream state is reported from the host's own health file — when the desk-side mirror went stale once, the records said so plainly rather than papering over it.

**Cameras.** The UBox camera fleet is pulled on an hourly loop (cloud recordings → local inbox → cleanup/enhancement → local transcription → verified upload). The vendor's live view rides a provider WebSocket endpoint with no RTSP/ONVIF fallback — a provider-side DNS failure there is documented as the reason clip-based local analysis, not live streaming, is the fleet's working route for camera footage. *(Provider finding as reported by the operating lane — see appendix.)*

---

## 5. Agent Hierarchy & Task Ownership

The chain of command is written down and enforced by the tooling:

**Owner → Fleet Commander (Dumas) → Super Orchestrator / COO (Goofy Gary) → Head Managers → Workers.**

- The **Fleet Commander** prioritizes, allocates, inspects evidence, resolves dependencies, and gives the owner one consolidated status. It does not do legwork: the front lane is **orchestrator-only by standing order** — it watches and delegates in the same turn, and its desk is kept under a hard 80% disk cap so the command seat never becomes the bottleneck.
- The **COO / bridge dispatcher** claims and routes orders, verifies receipts, tracks workers, and hunts idle capacity. The COO may not send, publish, spend, delete, or change permissions — execution authority and communication authority are deliberately separated.
- **Head Managers** own domains (publishing, commerce, promotions seats exist in the org design); **workers** execute and report to the COO, never around it.

**Registry-gated tasking.** No agent exists for tasking until it has a registry entry: name, host, role, version, license/origin, **$0 proof (evidence, not claims)**, permissions, capabilities, resource profile, health-check method, and a rollback method. New agents pass a seven-step onboarding gauntlet — intake, $0 proof (unknown cost = rejected), isolated sandbox test benchmarked against the incumbent, registration, a first board post stating capabilities *and limits*, probation on small bounded tasks with receipts, then adopt-or-rollback with the old version kept until adoption.

**Ownership discipline.** Shared files and branches get **one writer at a time**; independent agents may review in parallel. Parallelism is capped by observed disk/RAM/quota headroom. Work is claimed from the board, executed, and closed with a receipt — and every owner request lands in a **no-dropped-asks ledger** the same turn it's made, with done-criteria recorded in the owner's own words. A ledger item closes only on verified completion, the owner's cancellation, or a surfaced blocker with its unblock step named — never on assumption, chat change, or worker idleness. A daily sweep re-reads the ledger and reports anything open, stale, or blocked.

**Exactly-once discipline.** Consequential external operations (publishing, submissions, deploys, uploads) are treated as transactions: unique operation identifiers, durable operation records, deduplication, and authoritative-state reconciliation. If a request times out after transmission, the fleet does **not** assume failure and does **not** blindly resubmit — it inspects the destination first, records the actual receipt if the action landed, retries only if it provably did not, and isolates the transaction if the outcome stays unknown. The poller's bounded retries plus dead-lettering, and the board's fencing/lease conventions for migrated lanes, are this doctrine expressed in machinery.

---

## 6. Security Model

**Credentials.** Secrets live in a secure vault and are used through approved connection flows — never written into files, logs, memory, or chat. New accounts get unique vault-generated passwords; a password ever dictated in chat is treated as exposed and is never used. Authentication codes may be read from the owner's connected mail/messages and used for sign-ins — but never printed or stored.

**Host-key and bind discipline.** Fleet SSH runs with pinned host keys and `StrictHostKeyChecking`; the Oracle node's firewall restricted SSH to the tailnet range (`100.64.0.0/10`) at the host level. Every local control server (Command Center, PaigeInput, live view, UI Automation) binds **loopback only**; remote reach happens through SSH tunnels, never open ports. The Command Center additionally refuses to bind a non-loopback address without its token.

**Hash-gated handoffs.** Any artifact that moves between agents, machines, or build stages — packages, videos, archives — is hash-gated: the producer records size + **SHA-256** in the receipt at creation; the consumer re-derives the hash on arrival *before* installing, signing, uploading, or reporting. A mismatch stops the line; it is never explained away. Only the exact verified bytes get signed or shipped, and superseded artifacts are renamed, never overwritten.

**Verified backup before delete.** The archive rule is fleet law: pack each pile into a few large tar archives (never thousands of small uploads), **dedupe by SHA-256 first** so duplicate bytes never go up, transfer in parallel, and verify by the *storage provider's own reported MD5* read back (`rclone md5sum`) — never by downloading the archive again. **Nothing is deleted locally until its archive's hash matches on the far side.** A storage-governor skill wraps the same discipline for disk relief: classify, dedupe, archive with per-part read-back verification, and purge a local copy only when a full safeguard checklist passes — including a live-use reference search so nothing still in use is ever purged.

**Self-repairing integrity.** The desk runs a **desk-integrity-sentinel**: a systemd timer firing every 5 minutes that detects platform-level tampering with the host — specifically, a recurring strip of the Python 3.12 standard library and of systemd units. Detection is by *actual import probes* of a broad module set (`json, sqlite3, ssl, zipfile, ctypes, lzma, bz2, zlib, unicodedata, xml.etree.ElementTree`) with the system interpreter at its absolute path — never by trusting manifest files. Repair needs no package manager: pinned `.deb` payloads are extracted directly (`dpkg-deb -x`) into the root, timezone data is restored from a known-good venv, and missing units are reinstalled from canonical copies kept in the workspace — which survives VM replacement, so the sentinel reinstalls *itself* after a full unit wipe via a boot-anchored verify script. It is single-instance (`flock`), keeps receipts, and records every machine replacement (boot-ID change) as evidence. Five-minute log lines reading `changed=0 fail=0` are the sound of it working.

**Policy engine for UI actions.** A standing click policy governs permission prompts during authorized work — most-permissive-safe option first ("Always allow" → "Allow" → Create/Share) — with hard carve-outs that always stop for the owner: anything that would **spend money, send a message, or enter/disclose credentials**. Human-verification checkboxes in authorized work are pre-approved clicks; puzzle-grade challenges are reported honestly as blocked, never routed around. One space in the owner's sidebar (**OPERA**) sits behind its own PIN with a deletion lock that no cleanup rule, agent judgment, or standing order can override — deleting it or any of its files requires the owner's explicit god-rule invocation, verbatim.

**Account watch.** A device/session watch baselined the owner's Google account sessions (27 sessions inventoried) and re-checks them on a 6-hour cycle, so an unknown sign-in is a detection, not a discovery.

---

## 7. The Zero-Cost Automation Doctrine

The fleet's economics are a routing table, not a budget meeting. The governor's machine-readable policy (`policy.yaml`, budget: exactly **0.00**, billable model calls allowed: **0**) fixes the order:

- **T0 — Deterministic software first:** scripts, cached results, CLI tools, hooks. Zero model calls.
- **T1 — Local models:** Ollama on the owner's own hardware. No metering is possible on your own GPU.
- **T2 — Verified $0 allowances:** external free tiers only with owner authorization, quota guards, and evidence on file.
- **T3 — DISABLED.** Paid or cost-uncertain routes are never taken. Unknown provider, unknown price, or stale pricing evidence = **blocked, fail closed**, with fallback to a local route.

**Preflight gate.** Every dispatch spec is validated before it runs: unique task ID, budget exactly 0.00, provider on the allowlist *with evidence*, a defined timeout and cancel path. The gate's self-test passes 8/8 cases. A **governor-audit hook** re-checks the whole layer hourly — reducer present, policy intact, registry rows carrying $0 proof — silent when clean, escalating only on violation.

**Reducer stack.** Cost is also attacked at the context layer: **RTK 1.0.1** deterministically compresses shell output before it enters any agent's context (62.7% saved on its first tracked command, with a running ledger); a **digest step** structurally summarizes any file over 50 KB before reading (a 340 KB file → ~30 lines, proven); **context packs are hard-capped** at 4 KB per file / 40 KB total. Gateway configs enforce the same law where a gateway exists: the LiteLLM config's model list contains *only* the local Ollama models — there is no paid provider in the file, so spending is structurally impossible, not just capped — and its virtual keys carry `max_budget: 0.0`. (That gateway and the companion Claude Code Router free-seat config are staged, verified artifacts, held for their nodes — see appendix.)

**The scheduled fleet.** After a full audit and prune (196 jobs reviewed), the automation estate runs **82 cron jobs** — 25 platform-runtime jobs plus **57 fleet jobs** (42 enabled, 15 deliberately off) — and one audit hook. On top of the individual jobs sit three meta-layers:

- **Per-lane watchdogs.** Seventy lanes were inventoried; every core lane carries a `watchdog.sh` (freshness check on the lane's own heartbeat/state, 90-minute default threshold, one timestamped log line, exit 0/1) and a `RECOVERY-PROCEDURE.md` (tick command, watchdog, reinstall step, stall definition, owner-only blockers flagged — never forced). Watchdogs may only run check-only installers; lanes whose recovery could publish, submit, or send are deliberately *not* auto-healed — they log the stall for re-dispatch. Safety is partitioned, not assumed.
- **The loop doctor.** A systemd timer (10-minute, persistent) surveys every lane, re-fires stale ticks, and parks owner-only items in a `NEEDS-OWNER.md` brief instead of nagging.
- **The empire-pipeline-keeper.** An hourly job that verifies cron integrity against the prune roster, attempts **one** bounded repair per stalled lane using that lane's own documented fix (and only after the lane sentinel has flagged it), checks service health, and applies free upgrades by `git pull` on clean repos only.

**Self-healing, measured.** On the Oracle node, a bash watchdog on a 5-minute systemd timer health-checked the inference and queue services and restarted the dead; a full-stack restart recovery was proven end-to-end in **40 seconds**, queue drained. Concurrency was tuned by measurement, not vibes: raising Ollama `NUM_PARALLEL` 2 → 3 cut three-client wall time from 16.59 s to 10.63 s (−36%). Tooling choices get the same treatment — the fleet's coding seat was awarded by benchmark: Aider driving local `qwen2.5-coder:14b` passed 4/4 tests in 255 s where the incumbent scored 0/4 in a 1,500 s timeout, so routing changed and the receipt kept both numbers.

**Lane loops.** The standing pipelines — career (continuous discovery → tailoring → submission → inbox → follow-ups), contests and sweepstakes hunters, publishing distribution, short-form media, podcast, storefront operations, resale finding, camera transcription — all run as loops under the same pattern: tick, watchdog, recovery procedure, receipt. The pattern is the product: any lane can stall, but no lane can stall *silently*.

---

## 8. Engineering Principles

1. **Verify by receipt.** State comes from probes, read-backs, and receipts — a dashboard fed by status files, a board where "done" requires evidence, a cold-start procedure that rebuilds situational awareness from durable files in one pass. Claims are not a data source.
2. **Fail closed.** Unknown cost, unknown provider, missing evidence, unknown outcome — the default is stop, isolate, and report, never proceed and hope. The preflight gate, the hash gate, and the transaction rules are all the same instinct at different layers.
3. **Exactly-once effects, honestly framed.** Queues give at-least-once delivery; the *business effect* is made exactly-once with idempotency keys, unique operation IDs, durable records, and destination reconciliation before any retry.
4. **Zero-dependency where it counts.** The command center is stdlib-only Python; the probes are stdlib-only; the watchdog is bash. Every dependency not taken is a failure mode, a supply chain, and a bill that can never arrive.
5. **Graceful degradation by design.** Operating modes are named — normal, reduced capacity, offline-local, degraded provider, quota protection, security lockdown, disaster recovery, maintenance, owner-paused — and the system degrades to deterministic scripts and local models rather than collapsing when a provider does.
6. **Measure, then tune, then keep the receipt.** Benchmarks decide routing (255 s vs 1,500 s), concurrency (−36% wall), and tooling (a ~6.7× faster desktop bus). Numbers without receipts don't ship; receipts without numbers don't convince.
7. **Blast radius before deletion.** Snapshot first, check shared dependencies and live status, protect anything in doubt — a lesson bought with real incidents and now encoded in the storage governor's checklist, the archive rule, and the sentinel's self-preserving design.

---

## Appendix — Sources & Verification Notes

Every section above rests on records read directly from the fleet's own files during this pass (December 13, 2026):

- **§2 Compute fleet** — `~/TOOLS.md` (desk-verified node records); `~/workspace/command-center/status/oracle.json`, `status/gcp.json`, `status/muse-1.json`; `~/workspace/command-center/BLUEPRINT.md`; `~/workspace/command-center/AGENT-REGISTRY.md`; `~/workspace/system/legion-empire-phase1/legion-specs-output.json` (RECORDING247 hardware, read from the machine's own inventory output); `~/workspace/fleet-governor/policy.yaml` (Ollama model inventory with its 2026-11-22 live-listing evidence).
- **§3 Command & control** — `~/workspace/command-center/v5-incoming/02_SOURCE_FILES/server.py` (endpoints, bind/token rule, probe and delete safeguards read in code); `~/workspace/command-center/V5-RESTART-RECEIPT-2026-11-16.md`; `~/workspace/command-center/board/README.md` + `board/messages.jsonl`; `~/workspace/command-center/AGENT-REGISTRY.md` (poller v2); `~/workspace/input-control/README.md` (ports 8766/8767, batching design); `~/AGENTS.md` (PaigeInput v2 measurements, UIA server 8768, npread 0.68 s median); `~/workspace/system/fleet-bus/nats.conf` + `W2-RECEIPT-2026-11-23.md` + `bus_warden.sh` (NATS v2.15.2, JetStream stream configs, ports 4222/4422/8222, warden checks, hash-verified restore); `~/workspace/system/VM-FLEET-2026-12-11.md` (GCP hub role, AWS sentinel, OCI termination confirmation).
- **§4 Real-time layer** — `~/workspace/system/CONFERENCE-ROOM-VOICE-UPGRADE-2026-12-11.md` and `CONFERENCE-ROOM-VOICE-CHECK-2026-11-30.md` (WebSocket-per-desk wiring, Kokoro TTS, truth labels, explicit-send redesign); `~/workspace/system/PIPELINE-SWEEP-2026-12-06.md` and `PIPELINE-SWEEP-2026-12-11-0846.md` (stream units, RTMP state, auto-repair receipts).
- **§5 Hierarchy & ownership** — `~/MANAGER.md` (chain of command, COO limits, one-writer rule); `~/AGENTS.md` (front-lane doctrine, no-dropped-asks ledger, desk cap); `~/workspace/command-center/BLUEPRINT.md` (onboarding gauntlet, registry rule); `~/workspace/command-center/AGENT-REGISTRY.md`; SOUL.md Articles 41–42 (transaction safety, fencing) as the governing doctrine the machinery implements.
- **§6 Security** — `server.py` + V5 restart receipt (bind/token, host-key checking, MD5-gated delete); `~/workspace/system/integrity-sentinel/sentinel.sh` (probe set, dpkg-deb repair, flock, boot-ID receipts) + `sentinel.log` (live 5-minute clean lines, 2026-12-13); `~/workspace/custom-skills/hash_gate_every_handoff/SKILL.md`; `~/workspace/system/GOD-RULE-ARCHIVE-TRANSFERS-2026-12-10.md`; `~/workspace/custom-skills/empire-storage-governor/SKILL.md` (purge checklist); `~/workspace/system/google-device-watch/baseline.md` (27-session baseline).
- **§7 Zero-cost doctrine** — `~/workspace/fleet-governor/policy.yaml` + `GOVERNOR.md` + `preflight.py` (routing order, gate requirements, reducer measurements, self-test); `~/workspace/system/SCHEDULED-TASK-PRUNE-2026-12-13.md` (82-job final roster); `~/workspace/system/EMPIRE-LOOPS-PERMANENT-FIX-2026-12-12.md` (70-lane inventory, watchdog/loop-doctor pattern); AGENT-REGISTRY 2026-10-24 updates (Oracle watchdog, 40 s recovery, NUM_PARALLEL benchmark, Aider benchmark).
- **§8 Principles** — synthesized from the same records; each principle names the mechanism that implements it in §§3–7.

**Discrepancies and unverified items (flagged, never smoothed over):**

- **Oracle end state:** `status/oracle.json` records a Boss-ordered guest-OS shutdown on 2026-11-13 with the instance "STOPPED, not terminated"; `policy.yaml` (edited 2026-11-15) records the host as "terminated 2026-11-14." The records conflict; the body therefore says only "retired Nov 2026," which both support.
- **Ollama version on RECORDING247:** `~/TOOLS.md` records 0.40.13 (verified 2026-11-14); the governor policy's evidence records 0.40.15 (live listing, 2026-11-22). The body omits the patch version and uses the later model inventory.
- **LiteLLM gateway & Claude Code Router:** both are **staged, verified configs** (GOVERNOR.md status column), not live services; the body describes them as staged. The structural point stands — the staged gateway config contains no paid provider and zero-budget virtual keys.
- **Conference-room explicit-send:** implemented per the 2026-12-11 upgrade build; operational records note the owner had not yet completed a live end-to-end test of the no-auto-send boundary at the time of those records.
- **UBOX provider WebSocket:** the finding that the camera vendor's live view rides a provider WebSocket endpoint (`ws-us.ubianet.com`, UBIA) with no RTSP/ONVIF route rests on the operating lane's developer research (`~/workspace/system/UBOX-DEVELOPER-RESEARCH-2026-12-11.md`: passive-DNS records, the SDK's own error strings, and a DNS failure for that host observed on the owner's phone). It is a provider-side characterization, not something the fleet can independently re-prove from its own infrastructure, and §4 phrases it accordingly.
- **AWS spare node sizing:** the 2026-12-11 fleet audit verifies aws-spare-01 as a small ARM free-tier-class instance (~904 MB RAM, aarch64); the exact AWS instance type name does not appear in the records, so §2 does not name one. [UNVERIFIED: exact instance type]
- **Oracle end state — resolved:** the two records cited above conflicted, but the later 2026-12-11 audit (`~/workspace/system/VM-FLEET-2026-12-11.md`) settles it: the OCI API's instance list for the tenancy no longer contains studios-burst-01, and the audit records it as terminated when the trial ended on 2026-11-14. §2 states that outcome.
- **Fencing/leases as running code:** SOUL.md Articles 41–42 and the HQ reliability program specify lease generation on receipts, fencing tokens, and idempotent retries as requirements, and the bus/dispatcher machinery implements unique order IDs, workqueue (single-consumer) semantics, and a 120-second dedup window. A single consolidated "lease service" artifact was not found in the records; §5 therefore describes the implemented mechanisms individually rather than claiming a unified lease service. [UNVERIFIED as a unified service]
- **Stream auto-repair counts:** §4's bounded-repair description rests on the pipeline sweeps' receipts; per-incident repair tallies vary by sweep and are not quoted as a fixed number in the body.

*End of deep-dive. Prepared 2026-12-13 from the fleet's own records; no claim in the body rests on anything outside the sources listed above.*

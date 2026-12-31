# Boss Inventory — 2026-12-13

**Executive summary.** Jeremy Swain ("Boss Man J," 3000 Studios) runs a self-built, zero-incremental-cost AI fleet: **15 agent systems** (a Muse command layer, five named ally/coordination agents, and subscription/local coding-agent seats), **20 verified local inference models** on his own GPU workstation, and **~25 coding, build, and infrastructure tools** in active use, tied together by a NATS + JetStream message bus and a fail-closed cost governor. On GitHub (account **3000Studios**, created 2024-12-12) he holds **117 repositories** (55 public); across the 48 repos cloned on this VM there are **4,372 unique commits on 293 active days** (2026-01-18 → 2026-12-13, per commit dates), which converts to an **estimated ~1,100–2,000 hours of logged build activity** (estimate — method in §2; GitHub does not track hours). He has **17 completed projects** verified delivered or live, including **Arcade Shooter: Aeropocalypse**, a home-built native Android game **live on Google Play at 100% rollout** (verified live on the public listing today, 2026-12-13).

---

## §1 — Agents & coding things

### AI agents & assistants (15 systems)

| # | Agent / system | What it does for him |
|---|---|---|
| 1 | **Muse / Sargent Dumas** | Front-lane fleet commander — orchestrates everything, delegates all legwork, verifies receipts |
| 2 | **Paige (Paige AS3K)** | Muse agent on RECORDING247 — Aeropocalypse promotion, storefront keeping |
| 3 | **Tim Powers 3K** | Ally agent — the three web cities, Xbox-style + touch controls |
| 4 | **Ted Bowers** | Ally agent — city/archive shifts, board tasks |
| 5 | **Tom** | Ally agent routed through the shared board (no local window) |
| 6 | **Goofy Gary** | COO / bridge dispatcher — watches every agent, assigns the next task when one stalls |
| 7 | **Claude Code** (Legion seat, v2.1.316) | Subscription coding agent run against fleet repos over SSH |
| 8 | **claude.ai** | Browser seat of the same Claude subscription |
| 9 | **Codex CLI** (Legion seat, v0.166.0) | OpenAI coding agent via his ChatGPT subscription (`codex exec` / `codex review`) |
| 10 | **ChatGPT** | Subscription seat (browser); also the sign-in behind the Codex route |
| 11 | **Hermes Agent** (v0.22.2, Legion) | Self-hosted agent framework on the workstation |
| 12 | **OpenCode** (v2.2.6, Legion) | Open-source coding agent pointed at local Ollama models ($0 route) |
| 13 | **Aider** | Local-model pair-programming CLI — finished and proven on local models |
| 14 | **Jules** (Google) | Async cloud coding agent — locked, export pending; **access ends 2026-12-31** |
| 15 | **OpenClaw** | Work-finding/career pipeline node (fleet micro) |

*Not counted as active:* **Grok** — xAI API is metered, no verified $0 allowance, route deliberately **blocked** under the $0.00 law.

### Local inference (his own hardware)

- **Ollama on RECORDING247** (Lenovo Legion: i9-14900HX, 64 GB RAM, RTX 4070 Laptop 8 GB) — v0.40.15 per the last live listing (2026-11-22; v0.40.13 verified 2026-11-14). **20 models verified working**: qwen3-coder:30b, glm-4.7-flash, gpt-oss:20b, qwen2.5-coder:14b, qwen3-vl:8b, qwen2.5-coder:7b, moondream, nomic-embed-text, llama3.1:8b, qwen3:32b, qwen3:14b, qwen3:8b, qwen2.5:32b, qwen2.5:14b, deepseek-r1:14b, deepseek-r1:8b, mistral:7b, gemma2:9b, gemma3:12b, devstral:24b (≈76.8 GB unique for the core set; ~71 GB total per machine inventory). *Live probe today (2026-12-13) did not answer — figures are from the verified November records.*
- **LiteLLM gateway** (Oracle config) — **STAGED**, not live.
- **Claude Code Router (CCR)** free-seat config (Legion) — **STAGED**, not live.
- **RTK 1.0.1** — local token/output reducer on every shell route.
- **Kokoro TTS** — local text-to-speech worker (conference-room voices).
- **Fleet Cost Governor** (`preflight.py` + `policy.yaml`) — every dispatch gated: budget exactly 0.00, allowlisted $0 routes only, fail closed.

### Coding, build & infrastructure tools (active use)

| Tool | Role |
|---|---|
| Python 3.12 (workspace toolchain) | Fleet scripts, pipelines, Command Center |
| Git + GitHub | Source of truth — 117 repos (see §2) |
| Node.js / npm | Web builds, OpenCode install |
| Astro 7 + React + Tailwind | swain.pro |
| Android / Gradle / Kotlin (native) | Aeropocalypse — no game engine, hand-built |
| Cloudflare Pages + Wrangler | Site deploys (3000studios.space, Dad Town, swain.pro) |
| FFmpeg 7.1.1 | All video/audio work |
| NATS Server v2.15.2 + JetStream | The fleet bus — durable task/event/receipt streams, engineered retention (workqueue tasks, 7-day events, 30-day receipts), hub on GCP + desk standby, bus warden |
| Command Center V5 | Zero-dependency Python stdlib service, port 8790 — `/api/state`, `/api/brain`, `/api/refresh`, `/api/backup`, `/api/emergency/stop` |
| PaigeInputServer / PaigeUiaServer | Workstation desktop + accessibility-layer control (ports 8766 / 8768) |
| rclone | Drive archive transfers (SHA-256 dedupe, MD5 read-back verify) |
| Syncthing | Node-to-node file mesh |
| Tailscale + SSH mesh | Private network across all nodes |
| Docker (on GCP watchman) | Beszel monitoring |
| Suno | In-house music/SFX creation (create-only) |
| Rhubarb Lip Sync (+ Blender NG add-on) | First-choice lip-sync for speaking characters |
| Blender / OpenToonz | Animation |
| ComfyUI + Wan2.1 T2V 1.3B | Local text-to-video on the RTX 4070 |
| MuseTalk | Realistic dubbing — internal/test only (third-party terms) |
| LatentSync 1.5 | Lip-sync evaluation option |
| SQLite / local state files | Lane state, ledgers, pull-state |
| 82 scheduled jobs (crons) + governor-audit hook | The automation fleet's heartbeat (post-prune roster, 2026-12-13) |

### Machines the fleet runs on

- **RECORDING247** (Lenovo Legion) — GPU workstation: Ollama, coding-agent seats, desktop control, renders.
- **The desk VM** (this machine) — coordination, Command Center, bus standby hub.
- **GCP watchman** (e2-micro, always-free) — NATS hub primary, mutual watchdog.
- **fleet-micro-02** (Oracle free micro) — 24/7 stream host.
- **OpenClaw node** (free micro) — career pipeline.
- **AWS spare node** — standby/disk watch. *(Oracle trial box studios-burst-01 was terminated 2026-11-14 when the trial ended.)*

---

## §2 — GitHub hours

**Source:** GitHub connector (account `3000Studios`, verified today) + local git clones on this VM. GitHub does not track hours — the hours figure below is an **estimate**, method stated.

| Metric | Value | Source |
|---|---|---|
| GitHub account | `3000Studios` (created 2024-12-12) | GitHub `get_me`, 2026-12-13 |
| Total repositories | **117** (55 public + private repos visible to the connector) | GitHub repo search, 2026-12-13 |
| Repos cloned on this VM | 48 | Local scan |
| Unique commits (deduped by hash across all local clones, all branches) | **4,372** | `git log --all` aggregation |
| Active commit days | **293** | Commit dates |
| Activity span (per commit dates) | 2026-01-18 → 2026-12-13 | Commit dates |
| Biggest repos by commits | voicetowebsite-copyright (1,399 in its clone set), Thunderdome/Aeropocalypse (~777), 3000studios.vip (616), 3000studios-space (328), swain-pro (69) | Local clones |

**Hours estimate — two methods, both labeled estimates:**
- **Commit-density method:** 4,372 commits ÷ ~4 commits/hour of active work ≈ **~1,100 hours**.
- **Session-span method:** for each of the 293 active days, first-to-last commit span (floored at 0.5 h, capped at 10 h/day) ≈ **~2,040 hours**. This overstates one person's hours because multiple agents/machines commit in parallel under the same account.
- **Headline: ~1,100–2,000 hours of logged build activity (ESTIMATE).** It is a floor in one respect — it counts only the 48 locally cloned repos, not all 117 GitHub repos, and none of the un-committed work (builds, renders, browser lanes). It is not a tracked timesheet figure and should never be quoted as one.

*Caveat:* per-repo commit totals double-count shared history across duplicate clones; only the globally deduped 4,372 figure is used for the estimate.

---

## §3 — Projects completed

**Total: 17 completed projects** — 13 live/running, 4 built/delivered. A project is counted only where a record shows it delivered, live, or verified.

### Live / running (13)

| # | Project | Status proof |
|---|---|---|
| 1 | **Arcade Shooter: Aeropocalypse** (Android game) | Live on Google Play, v1.4.7 at 100% rollout; public listing re-verified today (§4) |
| 2 | **Jerica City** | Live at jerica.pro/game with Xbox + touch controls |
| 3 | **Jadon City** | Live at jadon.pro/city with Xbox + touch controls |
| 4 | **Dad Town** | Live at dad-town.pages.dev/dad-town with Xbox + touch controls |
| 5 | **Command Center V5** | Running fleet dashboard service (port 8790), restart-verified with receipts |
| 6 | **Fleet bus (NATS + JetStream)** | Built and warden-verified (`status: ok` receipt, 2026-11-23) |
| 7 | **3000studios.space** | Live site; fleet-run |
| 8 | **swain.pro** | Live personal site (Astro, Cloudflare Pages); overhaul audited + staged 2026-12-13 |
| 9 | **Bought It Online** (Shopify storefront) | 318 active products, 50 collections (Wave 8 census, 2026-12-13) |
| 10 | **24/7 streams** | YouTube + Twitch loops healthy (in-house audio) |
| 11 | **Top-5 Shorts pipeline** | 127 videos published and verified (latest #127, 2026-12-13) |
| 12 | **Buy Me a Coffee page** | Live with all links + first post (2026-12-13) |
| 13 | **itch.io profile** | Live (3000studios.itch.io) — *game page and 12 book pages are still drafts* |

### Built / delivered (4)

| # | Project | Status proof |
|---|---|---|
| 14 | **Translator app v1** ("Liaison" build) | APK delivered 2026-12-12, lip-sync gate PASS ×3 personas (build receipt on file) |
| 15 | **3K Audio v4.3.0** | APK delivered 2026-12-11 on shared Drive (receipt on file) |
| 16 | **Resume system** | ATS one-pager + design one-pager + design full + FINAL one-page compile, all delivered 2026-12-13 |
| 17 | **Conference-room voice system** | Live-verified 2026-12-11 — explicit-send protocol, per-desk WebSockets, Kokoro voices |

### Ongoing systems (not counted as completed)

Career pipeline (23 verified ATS submissions), contest/sweepstakes pipelines, book factory + distribution (176 keeper titles; 26 live on Google Play Books, 192 live on Payhip, 73 live on IngramSpark), Freelancer lane (5 live bids), podcast *Follow and Subscribe* (new chain in production), UBox transcription lane, Patreon page (built, unpublished — his step), empire loop fleet (70 lanes under watch, 82 scheduled jobs).

---

## §4 — The game: Arcade Shooter: Aeropocalypse

**What it is.** A portrait arcade bullet-hell shooter for Android — vertical plane combat, dense bullet patterns, boss fights, pilot/fighter selection, hangar upgrades, and co-op multiplayer (two-pilot Duo runs and co-op campaign). Built at home by Jeremy Swain under 3000 Studios — native Android/Kotlin, no commercial game engine.

**Store facts (verified on the public listing today, 2026-12-13):**
- **Title:** Arcade Shooter: Aeropocalypse (in-game brand: AEROPOCALYPSE: ONLINE)
- **Listing:** https://play.google.com/store/apps/details?id=com.studios3000.thunderdome — live, free ($0)
- **Package:** com.studios3000.thunderdome
- **Publisher account ID:** 3819811881673755391
- **Current release:** **v1.4.7 / versionCode 35 — LIVE at 100% rollout**
- **Listing content live today:** full description including the "WAR COMES" update (featured artist track + Jack Righteous as an in-game pilot), co-op lobby, Flight Deck pilots (Viper/Mira Kestrel, Wildfire), hangar/shop systems

**Release & promotion status (from fleet records):**
- **LiveOps event:** Dec 12–31, 177 countries — submitted/live per Dec 11–12 records
- **Store-listing experiment:** running; localized listings (ES / PT-BR / DE) in Google review (checkpoint Dec 17)
- **Android Vitals:** clean at last verified read
- **vc36 (edge-to-edge build):** built and debug-verified — **NOT released** (still owed: S25 verification, ad-ID declaration, rollout)
- **Six new enemy types:** approved by the Boss 2026-12-11, proposal on file — **NOT built yet** (no code written; stated honestly)

**How it's built:**
- **Canonical source:** `C:\3000Studios\worktrees\final-140-build` (git worktree of Thunderdome-Canonical) on RECORDING247; `C:\Aeropocalypse-1.4.0` is the build-output/handoff root only (signed AABs, APKs, videos)
- **Music & SFX: 100% in-house** — full Suno-created soundtrack batch (menu themes incl. "WAR COMES," boss theme, victory/game-over stings, SFX reel) plus the podcast theme
- **Promotion:** god-go'd outreach sent 2026-12-12 — 5 press pitches + 6 of 9 creator pitches confirmed sent (3 creators held for his approval tap); Gary Whittaker deal (Level 10 plays WAR COMES; $250 fee, 50% of Jack-pack net sales, 20% of net AdMob for 45 days) sent by the Boss himself 2026-12-11, awaiting reply

---

## What could not be verified

- **GitHub-side total commit count across all 117 repos** — the connector's reviewed read tools don't expose a global commit counter; the 4,372 figure covers the 48 repos cloned on this VM and is a floor, not the account total.
- **Ollama live state today** — the Legion probe did not answer on 2026-12-13; model inventory is from the verified 2026-11-22 live listing.
- **Hours** — no timesheet exists anywhere; §2's figure is a method-stated estimate, not a tracked fact.
- **Podcast publishing** — episodes are produced; no verified publish URLs on record, so the podcast is listed as ongoing, not completed.

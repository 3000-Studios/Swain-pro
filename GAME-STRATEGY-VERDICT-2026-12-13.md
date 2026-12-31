# Game Strategy Verdict — December 13, 2026

**Decision owner:** Jeremy “Boss Man J” Swain / 3000 Studios  
**Question:** What is the fastest *and* most profitable game move for a solo founder plus an AI fleet, with a hard $0.00 incremental-spend law?  
**Scope:** Decision memo only. No build, code change, purchase, or paid user acquisition is authorized by this document.

## Verdict — the five-line version

1. **Make the next money game a hybrid-casual puzzle — specifically sort/logic with a light restoration or order-completion meta — not another shooter and not a 4X strategy game.**
2. **Do not bet on one concept: run a three-prototype Godot 4 gauntlet inside one shared shell, kill two fast, and put the fleet behind only the survivor.**
3. **Use Godot for the new game: it is $0 forever, code-friendly for the fleet, exports the Android and web test builds needed here, and its Android billing path is now workable; Unity’s better ad/IAP plumbing does not justify paying a new-engine learning tax before a hit is proven.**
4. **Keep Aeropocalypse live as the proof asset, audience/cross-promotion channel, and limited monetization lab — cap it at roughly 20% of game effort; do not make it the growth bet or fund a large content expansion from hope.**
5. **Judge the winner by retention and monetization, not downloads: minimum scale gate D1 ≥35%, D7 ≥10%, with D7 ≥15% as the stretch target; below D1 25% or D7 5% after two focused fixes, kill or shelve it.**

This is a commitment, not a menu. The other options below are scored so the reasoning is auditable, but they are not equal alternatives.

---

## 1. What “fastest and most profitable” means for him

There are two different races:

- **Fastest first dollar:** Aeropocalypse wins trivially because it is already live on Google Play, already has a LiveOps event running, and already has the store, music, creator-outreach, and release machinery around it.
- **Fastest path to material, repeatable profit:** Aeropocalypse is unlikely to win that race. Its genre is not the market’s current IAP-growth engine, there is no verified Aeropocalypse retention or revenue baseline in the material provided for this memo, and the operation has no paid UA to brute-force discovery.

The verdict optimizes for the second race: **the shortest credible path to a game that can keep players, monetize both the paying minority and the non-paying majority, and be fed by the fleet’s free content machine.**

His constraints eliminate several otherwise normal strategies:

- **$0 incremental spend:** no paid UA, no celebrity campaign, no “buy a million installs,” no paid assets, no paid analytics tier, no Unity seat until revenue forces the question.
- **Solo + fleet:** his scarce resource is not raw production labor; it is judgment, integration, live-ops attention, and distribution. The fleet is unusually good at generating levels, variants, store assets, Shorts, music, and outreach — so the strategy should buy many cheap tests and lots of content, not one enormous handcrafted bet.
- **Existing proof:** he has actually shipped native Android/Kotlin to Google Play. That matters. A plan that ignores the working Play pipeline and release knowledge would be wasteful.
- **No shipped Unity/Godot history:** engine switching is not free just because the download is free. The cost is learning curve, debugging knowledge, plugin glue, and lost iteration speed.
- **Organic-only growth:** ASO, pre-registration, creators, Shorts, cross-promotion, web portals, and owned sites must do the work paid UA normally does. That favors a game whose core move is understandable in a 15-second vertical video and playable instantly in a web demo.

---

## 2. Evidence check — what in the pasted brief holds, and what does not

The brief is directionally strong. Its main conclusion — hybrid-casual puzzle/light sim is the best risk-adjusted segment — survives independent checking. Several exact figures and rules of thumb need correction before they are used as operating gates.

### Verified or substantially supported

#### A. Hybrid-casual really is the IAP growth segment

Sensor Tower’s State of Gaming 2026 reporting puts 2025 mobile IAP at **$81.75B (+1.3%)** while downloads fell to **50.41B (−7.2%)**. Its segment summary says **hybrid-casual was the only segment with meaningful IAP growth, +20% year over year**. Independent summaries of the same data put hybrid-casual IAP at **$4.2B in 2025**, and H1 2026 summaries put the segment up **about +23% to $2.4B** while total mobile IAP slipped about 2%.

One tracker summary notes a different Sensor Tower cut can produce a higher percentage because segment definitions differ. That taxonomy noise does not change the direction: **hybrid-casual is growing while the overall install pool shrinks.**

#### B. Downloads are not the business model

The brief’s Block Blast example is supported, with a cutoff caveat: Pocket Gamer/AppMagic counted **356.2M installs through December 22, 2025**; AppMagic’s fuller-year landscape summary says **368M**. Both can be right for different cutoffs.

The important correction is strategic: Block Blast is **not** evidence that a zero-budget game can copy the result organically. Its own marketing leadership has said growth “heavily relied on user acquisition,” and the 10,000+ A/B-test figure is a company claim, not an audited public benchmark. For a $0 operation, Block Blast proves the *format* can travel; it does not prove the *distribution economics* transfer.

#### C. Hole.io supports the meta-progression lesson — with a scale warning

Pocket Gamer/AppMagic reports Hole.io reached a record **119.1M installs in 2025** and record player spending of **$3.7M** after Voodoo added level progression in October 2024, then raids, profiles, and a new city presentation in August 2025. That supports the central design lesson: **a simple loop can be re-ignited by progression, collection, social/light-competitive systems, and events.**

It does not prove a solo developer gets the same lift. Voodoo brought an existing hit, a large installed base, publishing infrastructure, and a UA boost. Steal the onboarding/meta lesson, not the outcome forecast.

#### D. Sort is a better entry point than block puzzle or match-3

AppMagic’s Mobile Market Landscape 2026 summary reports:

- **Sort Puzzle revenue +116% year over year**
- **Merge revenue +50%+**
- Revenue-growth leaders include **Block Puzzle, Logic Puzzle, Sort Puzzle, Merge, and Sudoku**
- Match-3 revenue was essentially flat
- Merge is highly concentrated: **about 80% of revenue comes from the top 10 titles**, and Gossip Harbor alone took over 33%

That combination points to **sort/logic first**, not a full merge-town simulator first. Sort/logic captures a growing puzzle behavior with far less economy, writing, art, and LiveOps burden than merge. Block puzzle is growing too, but it is flooded and its current king is a paid-UA machine. Match-3 is huge but mature and incumbent-dominated.

#### E. The retention distribution in the brief is real; the brief’s gate is too blunt

GameAnalytics’ 2026 benchmarks for 2025, covering **16,262 mobile games**, are approximately:

| Cohort | D1 | D7 | D30 |
|---|---:|---:|---:|
| Median game | ~22% | <4% | 0.68–0.79% |
| Top 25% | >30% | 6–7% | 1.6–1.8% |
| Top 10% | ~40% | 11–12% | Not stated globally |

So the brief’s statement that the median game is around **22% D1 / under 4% D7**, and top-decile games are around **40% D1 / 11–12% D7**, holds up.

But “do not scale unless D1 ≥35% and D7 ≥10–15%” is not a universal law. It is a **top-decile ambition**. D7 15% is above the broad-panel top-decile range, although selected hybrid-casual titles and paid cohorts can exceed it. The right use is:

- **D1 ≥35% + D7 ≥10% = minimum Boss scale gate**
- **D7 ≥15% = stretch / exceptional**
- **D1 25–34% or D7 5–9% = fix zone, not automatic death**
- **D1 <25% or D7 <5% after two focused fixes = kill/shelve**

Sample size matters. With only 200 installs, a measured 25% D1 has roughly a ±6-point 95% margin; with 1,000 installs it narrows to under ±3 points. Do not execute a concept on a 37-install cohort.

### Claims that did not hold up cleanly

1. **“Hypercasual is effectively 0% IAP” is too literal.** The direction is right — hypercasual is ad-led and its economics are brutal without cheap installs — but AppMagic’s landscape summary reports hypercasual IAP grew **80% year over year**, albeit from a much smaller base and with blurred hyper/hybrid definitions. The correct conclusion is not “zero IAP exists”; it is “do not choose an ad-only volume treadmill when you cannot buy volume.”

2. **The brief’s Google Play fee line is stale/incomplete.** “15% on the first $1M, 30% above in most markets” is no longer a safe global simplification in December 2026. Google’s current fee page separates markets and transaction types; in the US/UK/EEA rollout, the first $1M through Google Play Billing is shown as **10% service fee + 5% billing fee** — effectively 15% at his likely scale — while other markets still use the older 15% tier structure. This does **not** change the verdict, but financial models should use the live Play Console fee for the buyer’s market instead of the brief’s sentence.

3. **The “~50% of pre-registrations convert” figure is not a planning constant.** Public cases vary widely, and the commonly cited Google/Nexon example is old and directional. Pre-registration is still valuable because it concentrates launch demand and creates a free owned audience; do not forecast installs by simply halving registrations.

4. **The Godot monetization warning is partly dated.** Godot still does not bundle the money SDKs, and ads remain plugin-based. But the Android path is healthier than a simple “community plugin risk” label suggests: current Godot monetization references list maintained AdMob plugins with late-2026 releases, and GodotGooglePlayBilling **3.3.0 (July 2026)** on Billing Library 9.1 for Godot 4.2+. The remaining risk is real — fewer turnkey mediation choices and more glue than Unity — but it is manageable for an Android-first 2D puzzle.

5. **Tracker totals disagree.** Sensor Tower reports 2025 mobile game downloads down 7.2%; AppMagic’s landscape summary reports download growth under its methodology. Genre and segment boundaries also differ. The verdict therefore rests on the *relative* signals that agree across sources — hybrid-casual growth, puzzle strength, retention spread, and incumbent concentration — not on one exact market total.

6. **The 2.7% “million lifetime downloads” rate and the ~$0.95 hybrid-casual CPI were not independently established in this check.** They are plausible and consistent with the brief’s sources, but they are not load-bearing here: the $0 law disqualifies paid CPI either way, and the recommendation does not require a million-download forecast.

---

## 3. The recommended play

### Primary recommendation: **Project GAUNTLET — one Godot hybrid-casual sort/logic game, chosen by killing two prototypes fast**

Build **one shared Godot 4 game shell** and test three small concepts inside it. The shell is the asset; the first core loop is disposable.

**Shared shell (build once):**

- Portrait, one-thumb play
- Level select and star/grade progression
- Collection book
- Daily job / streak
- Restoration or completion meta that gives finished sets a visible home
- Save, settings, analytics events, remote-config-ready tuning values
- Rewarded-ad and IAP interfaces behind adapters, with test implementations first
- Adapters for Godot AdMob and GodotGooglePlayBilling on Android
- Web export for instant demos; Android export for real retention cohorts
- In-house music/SFX slots so the fleet can generate variants without touching core code

**The three prototype lanes (ranked before testing):**

1. **Sort & Restore** — sort tools, parts, specimens, cargo, or artifacts into the right containers; completed sets visibly restore a hangar, workshop, vehicle, or room. This is the front-runner because sort is growing, the satisfaction is visible without explanation, levels are cheap to generate and tune, and a light restoration meta supplies progression without a full town economy. Aeropocalypse art/audio motifs may be reused where they genuinely speed production, but the shooter IP must not constrain the puzzle.
2. **Arrow / Route Logic** — untangle paths, sequence gates, or route vehicles/aircraft through a compact board in limited moves. Logic puzzle is a named AppMagic growth leader, fail states are legible in Shorts, and handcrafted + generated levels are cheap. This is the best “one more move” candidate.
3. **Order Rush Light Sim** — assemble increasingly complex food, cargo, or repair orders from a readable board; upgrade one station at a time. Light sim has proven readability (Pizza Ready is the category proof, not a template to clone), but animation and content burden are higher, so it starts third.

**Explicitly do not start with:**

- A generic block-puzzle clone (flooded; the leader’s growth engine is paid UA and massive testing volume)
- A match-3 clone (largest casual money pool, but flat and defended by King/Dream-scale incumbents)
- A full merge-town story game (growth is real, but revenue is top-heavy and the writing/art/LiveOps economy is the most expensive version of the idea)
- A 4X/strategy game (largest absolute dollars, wrong weapon for a no-UA solo+fleet: alliances, servers, balance, content cadence, and incumbent ad budgets are the moat)
- A hypercasual ad-only game (downloads without a paid volume engine are a vanity metric)

### Monetization design

Monetization is hybrid from the first real test, but it must not poison retention:

- **Rewarded ads first:** extra moves, undo, hint, retry shield, double completion reward, free booster. The player chooses the ad because the value is clear.
- **Interstitials late and sparingly:** no interstitial in the first three levels, none mid-puzzle, and never as a punishment for failing. Measure whether they cost retention.
- **Starter IAP:** remove-ads, a small starter bundle, and one convenience item (extra slot / energy refill) only after the core loop proves it can retain.
- **Then:** season/event pass and cosmetic collection packs once there is a returning audience to sell to.
- **No loot-box economy, no alliance whale hunt, no pay-to-skip-the-whole-game.** His payer base will be small; the design goal is broad payer conversion at low prices plus rewarded-ad revenue from the other 95%.

### Distribution design — because $0 changes everything

The game must be designed as its own advertisement:

- The core satisfying move must read in **3 seconds** and demo in **15 seconds**.
- Every prototype ships a web build first for frictionless plays from Shorts, creators, Discord, itch.io, and his own pages.
- CrazyGames is a possible free test/distribution lane, but not the foundation: Basic Launch is a test stage without monetization, Full Launch terms are performance-based, and the revenue share is not a published fixed planning number.
- Poki is **not** the primary lane for this strategy: its attractive split comes with web-exclusivity conditions and no in-app purchases in the Poki version, which conflicts with using the same product as a Play IAP business.
- The Android winner gets the real launch stack: Google Play pre-registration, store-listing experiments, creator demo kits, Shorts series built around impossible-looking boards, cross-promotion from Aeropocalypse, and LiveOps events from month one.
- Aeropocalypse players are not automatically puzzle players, so cross-promotion is a bonus, not the forecast. The forecast is ASO + short-form creative + web-demo conversion + retention.

---

## 4. Option scoring

Scores are 1–5, where 5 is best. **Downside protection** is scored so 5 means lowest risk / most reversible. Weighted total = score × weight ÷ 5, summed to 100.

Weights reflect his actual bottleneck: **time to first material revenue 25% · $0 fit 15% · existing asset/skill fit 20% · revenue ceiling 25% · downside protection 15%.**

| Option | Speed (25) | $0 fit (15) | Fit (20) | Ceiling (25) | Downside protection (15) | Weighted score |
|---|---:|---:|---:|---:|---:|---:|
| **C. Three-prototype gauntlet → one Godot hybrid-casual sort/logic game** | 4 | 5 | 4 | 5 | 4 | **88** |
| F. New hybrid-casual puzzle in native Kotlin only | 4 | 5 | 5 | 4 | 3 | **84** |
| A. Double down on Aeropocalypse as the growth bet | 5 | 5 | 5 | 2 | 4 | **82** |
| D. Web/H5-only game business | 5 | 5 | 5 | 2 | 3 | **79** |
| B. One new Godot hybrid-casual concept, no gauntlet | 3 | 5 | 3 | 5 | 3 | **76** |
| E. One new Unity hybrid-casual concept | 2 | 4 | 2 | 5 | 2 | **61** |

### Why the gauntlet beats the close alternatives

**Versus native Kotlin only (84):** Kotlin is the safest day-one choice because he has shipped it, knows Play/AdMob release mechanics, and would not pay an engine-learning tax. It loses narrowly because a prototype *portfolio* in bespoke native code repeats UI, animation, particles, level tooling, and save/meta plumbing; it also makes the instant web demo a second build instead of an export. If the winner were already known, Kotlin would be defensible. The winner is not known — that uncertainty is exactly what Godot’s game tooling and dual export are buying.

**Versus Aeropocalypse as the growth bet (82):** Aeropocalypse is fastest and best-fitting, but its ceiling score is the problem. Doubling down confuses “already shipped” with “best expected value.” It should receive a capped, measurable monetization/meta sprint — not the majority of the fleet’s next game cycle.

**Versus H5-only (79):** Web is the best free testing surface and a useful revenue side-door. It is not the best primary business for a hybrid-casual IAP thesis: portal shares, exclusivity, limited/no IAP on some lanes, and weaker ownership of the customer relationship cap the upside. Use web to *find* the winner; use Google Play to *monetize* the winner.

**Versus one Godot concept with no gauntlet (76):** A single concept saves a little shell time and buys a much larger risk: choosing the wrong loop before any player evidence exists. The fleet’s comparative advantage is parallel generation and iteration. Not using it would be malpractice.

**Versus Unity (61):** Unity is the correct engine for a proven hybrid-casual hit that needs mature mediation, IAP, hiring, and scale tooling. It is the wrong first move for *him* today: C#/Unity learning curve, heavier editor and builds, no shipped Unity muscle memory, and a future Pro seat cost once the $200K threshold is crossed. Unity Personal is free at his current scale and the runtime fee is cancelled — the objection is **time and fit**, not a day-one license bill. If the Godot winner later outgrows Godot’s monetization glue, a Unity port becomes a success problem worth paying to solve.

---

## 5. Aeropocalypse — the honest role

Aeropocalypse is a real shipped asset: **Arcade Shooter: Aeropocalypse, native Android/Kotlin, live on Google Play at 100% rollout, with a December 12–31 LiveOps event across 177 countries, localized/listing work, in-house music/SFX, and creator outreach already in motion.** That is more than most indie shooters ever get. It should not be killed, hidden, or treated as a failure.

But its job changes.

### What the genre evidence says

“Arcade shooter” is not a dead category. AppMagic’s taxonomy even reports shooter revenue growth and a strong arcade-download year, and established shoot-’em-ups can still produce meaningful weekly revenue. The problem is the *shape* of the opportunity:

- The visible winners are scaled incumbents with years of content, ratings, ASO mass, and acquisition engines.
- Action was one of AppMagic’s steepest revenue decliners in 2025 (−24.5% in its taxonomy), while puzzle and hybrid-casual supplied the clearer growth signal.
- A session-based shooter without deep meta has to reacquire attention constantly; a hybrid-casual puzzle can turn every completed set, room, collection, and daily job into a reason to return tomorrow.
- Aeropocalypse has no supplied D1/D7/ARPDAU baseline in the decision record. Without that baseline, “double down” is not a strategy; it is a hope with a live listing.

### Its assigned role for the next cycle

1. **Showcase / proof of shipping:** portfolio credibility, creator relationships, press kit, and a live Google Play presence.
2. **Cross-promotion and audience capture:** event pages, end screens, community posts, and Shorts should capture follows and, once the puzzle winner is chosen, pre-registrations.
3. **Limited monetization lab:** finish the current LiveOps commitment; instrument the funnel; test only the highest-leverage retention/monetization changes already close to the game (daily mission, progression visibility, rewarded revive/upgrade, starter/remove-ads offer if not already present and clean).
4. **Maintenance cap:** roughly **20% of game effort** until its own data earns more. No large enemy/content expansion should be justified as a growth strategy unless the data gate below is met.

**Aeropocalypse earns a bigger bet only if**, over a clean 28-day post-change window, it shows all three: **D1 ≥25%, D7 ≥5%, and at least a +25% relative lift in net revenue per DAU versus the pre-change baseline**, with enough cohort volume to trust the read. If it cannot clear that bar, it stays live, supported, and useful — and the fleet’s growth hours stay on the puzzle.

---

## 6. First three moves this week

### Move 1 — Lock the decision and instrument both tracks (Day 1)

- Freeze the growth question: **Godot gauntlet is the primary; Aeropocalypse is capped support.**
- Write the kill/keep gates from §7 into the project tracker before any prototype is playable. No moving the goalposts after results arrive.
- Define one event schema used by Aeropocalypse and every prototype: install/first open, tutorial start/finish, level start/finish/fail, session start/end, rewarded shown/accepted/completed, interstitial shown, IAP offered/purchased, D1/D7 cohort ID, acquisition source.
- Capture Aeropocalypse’s pre-change baseline first: DAU, sessions/DAU, session length, D1/D7, ad impressions/DAU, payer conversion, and net revenue/DAU. If a field cannot be measured, name the gap instead of estimating it.

### Move 2 — Build the shared Godot shell and three 20–30-level prototypes (Days 2–5)

- One Godot 4 project, one shell, three loop modules: **Sort & Restore**, **Arrow / Route Logic**, **Order Rush Light Sim**.
- Each prototype gets: first win in under 30 seconds, no forced ad in the first three levels, one collection/restoration reward, one daily-job hook, and enough levels to see difficulty fatigue — not a one-level toy.
- Integrate Android AdMob + Play Billing in test mode **during the gauntlet**, not after the winner is picked. The plugin risk must be burned down while the stakes are low.
- Produce Android and web exports from the same build. If a prototype cannot survive Godot’s web export, that is a technical finding to record, not a reason to quietly fork the codebase.

### Move 3 — Run the zero-dollar demand circuit and pick by data (Days 5–7, then let cohorts mature)

- Put playable web demos where his free distribution already points: itch.io, his own game pages, Discord/community posts, and CrazyGames Basic Launch if the title is eligible and the test terms are acceptable.
- Cut at least three 15-second gameplay Shorts per concept from real boards: impossible-looking start → one satisfying clear → result. No cinematic trailers; the board is the ad.
- Send creator/demo kits through the existing outreach machine and drive every asset to the playable demo or the Android test, not to a landing page with no game.
- Rank prototypes on **completion, replay, session depth, rewarded acceptance, and early return intent** — not on raw clicks alone. Advance only the leader to a Google Play closed/open test and pre-registration preparation; park the other two with their data intact.

---

## 7. Kill / keep / scale metrics

Use one analytics definition per game and do not mix tools mid-cohort. “D1” and “D7” below mean classic retention: the share of the install cohort active on exactly that day.

### Prototype screen (web + early Android)

Advance a concept only if it is the clear leader on at least three of these:

- **First-session completion:** ≥70% of new players finish level 1; ≥40% reach level 5
- **Depth:** median session ≥4 minutes or ≥5 levels attempted in session one
- **Replay signal:** ≥20% of web players start a second run/session in the test window
- **Creative signal:** best Short/demo click-to-play rate is at least 2× the weakest concept’s rate on comparable posting effort
- **Qualitative signal:** uncoached players can state the goal after one level without reading instructions

A web winner is not yet a business winner. It earns an Android cohort; it does not earn a full content roadmap.

### Android soft-launch gates (minimum 300 installs to judge; 1,000 to confirm)

| Zone | D1 | D7 | D30 (when mature) | Decision |
|---|---:|---:|---:|---|
| **Kill / shelve** | <25% | <5% | <2% | Stop after two focused fix cycles; do not buy or beg for more traffic to hide a retention problem |
| **Fix once more** | 25–34% | 5–9% | 2–3.9% | Fix FTUE, difficulty spike, first-session meta visibility, or ad timing; retest with a fresh cohort |
| **Keep / build content** | ≥35% | ≥10% | ≥4% | Winner: expand levels, events, IAP, pre-registration, creator push |
| **Scale hard** | ≥40% | ≥15% | ≥6% | Top-decile territory: prioritize this game over other game work; consider whether a later Unity port is justified by monetization needs |

### Monetization gates (judge with retention, never instead of it)

- **Rewarded acceptance:** at least **25% of DAU** voluntarily completes one rewarded placement by D1 in the soft-launch cohort. Below that, the reward economy is unclear or undervalued.
- **IAP signal:** at least **1% of the Android cohort** purchases by D7, or a clearly rising purchase curve from a smaller high-retention cohort. Do not kill a high-retention game on IAP alone in the first tiny cohort; do fix offer timing and value.
- **Ad tolerance:** any interstitial variant that drops D1 by more than **3 percentage points** versus the rewarded-only control is removed.
- **Materiality gate:** by day 30 after public launch, the winner must show a credible path to **$1,000/month net** — current run rate, or DAU × net ARPDAU with a demonstrated organic growth slope that reaches it without paid UA. Below that path, it is a portfolio asset, not the fleet’s main game business.
- **Aeropocalypse gate:** as stated in §5 — D1 ≥25%, D7 ≥5%, and +25% relative net revenue/DAU lift over 28 days, or it stays at the 20% maintenance cap.

### What never counts as success by itself

- Downloads without D7
- A featuring or creator spike that decays to the old baseline within seven days
- Gross revenue without the Play fee and ad-network share removed
- A prototype that only the team finds clever after explaining it
- More content added to a game whose first-session retention has not been measured

---

## 8. Final call

**Do the Godot hybrid-casual sort/logic gauntlet. Keep Aeropocalypse alive, useful, and capped. Kill two prototypes without sentimentality. Put the fleet’s free content and automation advantage behind the one game that proves D1 ≥35% and D7 ≥10%.**

That is the fastest route available to him that is also aimed at the market’s actual growth money. Anything faster is either a smaller business (H5-only), a lower-ceiling business (Aeropocalypse-only), or a slower business wearing a bigger engine’s clothes (Unity-first).

---

## Sources

All web sources below were checked December 13, 2026. Market figures are third-party estimates; rankings and directions are more reliable than exact dollars.

1. Sensor Tower, *State of Gaming 2026: Mobile Revenue Reaches $82B* — mobile IAP, downloads, and the shift toward retention/monetization. https://sensortower.com/press/press-release-sensor-tower-state-of-gaming-gaming-drove-52-billion-downloads-82b-iap-revenue-on-mobile-and-12b-premium-revenue-on-steam
2. GameDev Reports summary of Sensor Tower, *State of Gaming 2026* — $81.75B mobile IAP (+1.3%), 50.41B downloads (−7.2%), hybrid-casual +20% as the only segment with meaningful IAP growth, Google Play 150,000+ game releases (+45.9%). https://gamedevreports.substack.com/p/sensor-tower-state-of-gaming-2026
3. Cinevva, *Casual Games Trends in 2026* — hybrid-casual $4.2B in 2025 (+20%) and H1 2026 continuation (+~23% to $2.4B), with tracker-definition caveats. https://app.cinevva.com/guides/casual-games-trends-2026
4. Futigo, *Mobile game retention benchmarks (2026)* — GameAnalytics 2025 percentiles: median ~22% D1 / <4% D7 / 0.68–0.79% D30; top 10% ~40% D1 / 11–12% D7; sample-size warning. https://futigo.io/insights/mobile-game-retention-benchmarks-2026
5. Pocket Gamer, *The most downloaded mobile games of 2025* — AppMagic estimates through Dec. 22: Block Blast 356.2M, Hole.io 119.1M and its progression/raid/profile revival sequence. https://www.pocketgamer.biz/the-most-downloaded-mobile-games-of-2025/
6. GameDev Reports, *AppMagic: Mobile Market Landscape in 2026* — Sort Puzzle +116%, Merge +50%+, Match-3 flat, Merge top-10 concentration ~80%, Gossip Harbor >33% of Merge revenue, action −24.5% in AppMagic taxonomy. https://gamedevreports.substack.com/p/appmagic-mobile-market-landscape
7. RevOps, *Block Blast: Inside the “Only 1% Can Clean the Board” Ads* — Block Blast’s growth relied heavily on paid UA; A/B-test counts are company claims. https://www.revopsn.com/blog/block-blast-challenge-ads-356m-installs
8. Moonetix, *How to Monetize a Godot Game: Ads, IAP and Offerwalls* — Godot ships no money SDKs; maintained AdMob plugin options and GodotGooglePlayBilling status checked Oct. 2026. https://moonetix.com/academy/monetization/monetize-godot-game
9. Futigo, *Godot 4.7 for mobile games* — Godot Android export/Gradle requirements and plugin release table, including GodotGooglePlayBilling 3.3.0. https://futigo.io/insights/godot-4-7-mobile-game-development-2026
10. Unity pricing summaries checked December 2026 — Unity Personal free up to $200K revenue/funding, Pro $2,310/seat/year, runtime fee cancelled Sept. 12, 2024. https://dev.to/aplusgamesstudio/unity-pricing-2026-personal-pro-and-enterprise-explained-12bb
11. Google Play, *Service fees* — current market/transaction fee structure, including the US/UK/EEA 10% + 5% billing presentation for the first $1M. https://support.google.com/paymentscenter/answer/112622
12. Moonetix, *HTML5 Game Monetization* — CrazyGames Basic/Full Launch structure, Poki split/exclusivity and no-IAP constraints, GameDistribution terms. https://moonetix.com/academy/monetization/monetize-html5-web-game
13. Boss-supplied operating record in the task brief — Aeropocalypse live on Google Play (native Android/Kotlin, 100% rollout, Dec. 12–31 LiveOps), in-house Suno music/SFX pipeline, Shorts/media pipeline, creator outreach machine, storefront, and the $0.00 incremental-spend law. No Aeropocalypse revenue or retention figure was supplied, so none is claimed in this memo.

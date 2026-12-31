/* ============================================================
   Jeremy Swain — Resume Vault content model.
   Every string below is drawn from his verified record:
   the FINAL resume (Dec 13, 2026), the completed-projects
   inventory, and the fleet technical write-up.
   ============================================================ */

const PERSON = {
  name: "Jeremy Swain",
  location: "Acworth, GA (Atlanta Metro) · Open to Remote",
  phone: "(404) 640-7734",
  email: "mr.jwswain@gmail.com",
  site: "Swain.pro",
  linkedin: "linkedin.com/in/mrjwswain",
  badge: "Full Project Lifecycle"
};

/* ---------- Summaries, one per resume type ---------- */
const SUMMARIES = {
  main: "AI engineer and automation specialist with 7+ years turning requirements into production software — LLM applications, multi-agent systems, API integrations, and workflow automation. Defining strength: end-to-end ownership of the full project lifecycle. Designed, built, and owns a fully autonomous fleet of AI agents running production workloads around the clock, and shipped an original Android game to Google Play. Enterprise background at Capgemini. Drives client growth through AI-driven content, web, and sales optimization, backed by real-time analytics dashboards.",
  ai: "AI engineer with 7+ years building LLM applications and multi-agent systems end to end — requirements, architecture, build, deployment, and live operations. Designed, built, and owns a fully autonomous fleet of AI agents running production workloads around the clock: specialized agents under central orchestration, lease-style task routing, hash-gated handoffs, and receipt-verified delivery. Hands-on across OpenAI, Anthropic, Gemini, and local Ollama inference, with RAG, prompt engineering, tool calling, and MCP server integration. Enterprise foundation at Capgemini.",
  automation: "Automation specialist with 7+ years replacing manual work with production systems — workflow automation, scheduled automations, API integrations, and self-healing operations. Built and operates a fully autonomous AI agent fleet with dozens of scheduled automations, watchdog monitoring, and an integrity sentinel that self-repairs its host. Deep practice in n8n workflows, Python and Node.js automation, CRM automation (lead routing, intake, follow-up), and real-time KPI dashboards. Full lifecycle ownership on every build.",
  consultant: "AI automation consultant who partners with executives and stakeholders to turn business needs into production systems. Delivered AI-powered content personalization, chatbot automation, SEO workflows, and analytics dashboards as Webmaster / AI Automation Consultant for Empire Tours & Productions, and end-to-end LLM automations for independent clients — document parsing, CRM integration, lead qualification, and automated follow-up. Defines ROI-driven automation strategies, translates requirements into technical workstreams, and ships production-ready solutions. Enterprise delivery background at Capgemini.",
  analyst: "Business analyst with an enterprise delivery record — Salesforce Classic-to-Lightning migration, requirements gathering, UAT, and stakeholder alignment for government, aerospace, and defense clients at Capgemini — who now builds the automations analysts used to only specify. Translates business needs into user stories, BRDs, process models, and acceptance criteria for globally distributed engineering teams; runs Agile delivery in Jira and Azure DevOps. Since 2022: production LLM automations, AI agents, dashboards, and data pipelines, delivered end to end.",
  webmaster: "Webmaster and AI automation consultant who runs web properties end to end — redesigns, upgrades, SEO workflows, and analytics. For Empire Tours & Productions: revamped digital infrastructure with AI-powered content personalization, chatbot automation, reservation support, and dashboards, and deployed a GPT-based virtual assistant for scheduling and customer inquiries. Builds and maintains live websites (30+ live sites), full-stack applications in React, Next.js, and Flask, and the automation behind them — content, reporting, and customer workflows included.",
  gamedev: "Game developer who shipped an original Android game to Google Play and owns it across the full lifecycle — concept, design, art and music direction, build pipeline, release management, and live operations. Aeropocalypse, an aerial-combat game with online multiplayer, is live on Google Play at full rollout. Builds interactive web games and city simulations with gamepad and touch controls, and develops natively for Android. Also an AI engineer: the promotion, content, and live-ops workflows behind the game run on a self-built autonomous agent fleet.",
  fullstack: "Full-stack developer (Georgia Tech Certified Full Stack Flex Web Developer) with 7+ years shipping production software — React, Next.js, Flask, Node.js, SQL, and HTML/CSS, deployed on Cloudflare and Vercel across 30+ live websites. Built three live interactive city web applications with gamepad and touch controls, a personal portfolio platform, and the web layer of an autonomous AI agent fleet. Combines full-stack delivery with deep automation practice: REST APIs, webhooks, data pipelines, and real-time dashboards.",
  ecommerce: "E-commerce operations specialist running a live storefront with a 300+ product catalog as one managed property — listings, pricing, and merchandising supported by an agent fleet. Builds the automation behind the operation: catalog workflows, content generation, pricing and listing pipelines, and real-time reporting. Webmaster background includes AI-powered content personalization, SEO workflows, and customer-facing virtual assistants for a tours-and-events business. Full lifecycle ownership from storefront build to daily operations.",
  media: "Media automation engineer behind an automated short-form pipeline that has released 100+ videos — scripting, production, quality checks, and release run as one continuous automated workflow. Operates always-on streaming and content systems, builds the tooling (audio production, lip-sync, local text-to-video) that feeds them, and delivered a dedicated audio application (3K Audio). Combines media production craft with production automation engineering: scheduled pipelines, watchdog monitoring, and receipt-verified delivery.",
  platform: "Platform and fleet engineer who designed and operates a self-built autonomous agent platform: Command Center V5 (a zero-dependency, stdlib-only Python service) for live fleet state and control, a NATS + JetStream message bus with engineered retention, lease-style task routing, SHA-256 hash-gated handoffs, and a zero-cost preflight governor over local Ollama inference. Runs 82 scheduled jobs with watchdog automation and a 5-minute integrity sentinel that self-repairs its host. Health monitoring, observability, and receipt-verified reporting throughout.",
  generalist: "AI engineer and automation specialist with 7+ years turning requirements into production software — LLM applications, multi-agent systems, API integrations, and workflow automation. Defining strength: end-to-end ownership of the full project lifecycle. Designed, built, and owns a fully autonomous fleet of AI agents running production workloads around the clock, and shipped an original Android game to Google Play. Enterprise background at Capgemini. Drives client growth through AI-driven content, web, and sales optimization, backed by real-time analytics dashboards."
};

/* ---------- Experience — the corrected ladder ----------
   Bullet tags drive per-type emphasis ordering.            */
const ROLES = [
  {
    id: "r1",
    title: "AI Engineer & Automation Specialist",
    org: "Independent Practice",
    where: "Atlanta, GA / Remote",
    dates: "Aug 2025 – Present",
    short: [
      "Designed, built, and operate a fully autonomous AI agent fleet running production workloads around the clock.",
      "Shipped an original Android game to Google Play; built three live interactive city web apps; operate a 300+ product e-commerce storefront."
    ],
    bullets: [
      { t: "Designed, built, and operate a fully autonomous AI agent fleet — Command Center V5, NATS + JetStream bus, SHA-256 hash-gated handoffs, lease-style routing, receipt-verified delivery.", tags: ["ai", "platform", "automation"] },
      { t: "Run Ollama inference (RTX 4070) under a zero-cost preflight governor, with watchdog monitoring and a self-healing integrity sentinel.", tags: ["platform", "ai", "automation"] },
      { t: "Shipped Aeropocalypse to Google Play — live at 100% rollout, with live operations across 177 countries.", tags: ["gamedev", "ai"] },
      { t: "Built three live interactive city web apps with gamepad and touch controls, and operate a 300+ product e-commerce storefront whose day-to-day operations run through the fleet.", tags: ["fullstack", "ecommerce", "gamedev"] },
      { t: "Run an automated short-form media pipeline (100+ published videos) and delivered the Translator interpreter app and 3K Audio v4.3.0.", tags: ["media", "ai"] }
    ]
  },
  {
    id: "r2",
    title: "Webmaster / AI Automation Consultant",
    org: "Empire Tours & Productions",
    where: "Atlanta, GA",
    dates: "Feb 2024 – Jul 2025",
    short: [
      "Revamped digital infrastructure with AI-powered content personalization, chatbot automation, SEO workflows, reservation support, and dashboards.",
      "Deployed a GPT-based virtual assistant for scheduling and customer inquiries."
    ],
    bullets: [
      { t: "Revamped digital infrastructure with AI-powered content personalization, chatbot automation, SEO workflows, reservation support, and analytics dashboards.", tags: ["webmaster", "consultant", "ecommerce"] },
      { t: "Deployed a GPT-based virtual assistant for scheduling and customer inquiries, supporting faster lead response and conversion workflows.", tags: ["ai", "consultant", "webmaster"] },
      { t: "Assisted with website redesign, upgrades, and modifications; implemented assigned web tasks and meticulously tracked all work performed.", tags: ["webmaster", "fullstack"] },
      { t: "Automated backend workflows for content, analytics, and SEO, improving cross-functional efficiency across teams.", tags: ["automation", "consultant"] }
    ]
  },
  {
    id: "r3",
    title: "Independent AI Developer / Automation Engineer / Business Analyst",
    org: "Various Clients & Projects",
    where: "Atlanta, GA / Remote",
    dates: "Aug 2022 – Jan 2024",
    short: [
      "Designed and implemented end-to-end LLM automations and AI agents for client workflows — document parsing, CRM integration, lead tracking, and automated follow-up.",
      "Integrated Python, JavaScript/Node.js, REST APIs, dashboards, and data pipelines to connect business systems and automate reporting."
    ],
    bullets: [
      { t: "Designed and implemented end-to-end LLM automations using OpenAI, Anthropic, Gemini, Grok, Ollama, and Copilot, with orchestration patterns to reduce manual work and improve decision speed.", tags: ["ai", "automation"] },
      { t: "Built AI agents and conversational workflows for document parsing, CRM integration, lead tracking, intake classification, customer routing, scheduling, lead qualification, and automated follow-up.", tags: ["ai", "consultant", "automation"] },
      { t: "Integrated Python, JavaScript/Node.js, REST APIs, dashboards, and data pipelines to connect business systems, automate reporting, and support real-time operational visibility.", tags: ["fullstack", "automation", "analyst"] },
      { t: "Implemented analytics dashboards and AI-powered content and social automation that increased client web traffic and sales.", tags: ["consultant", "ecommerce", "media"] },
      { t: "Partnered with executives and stakeholders to define ROI-driven automation strategies, translate business needs into technical workstreams, and deliver production-ready solutions.", tags: ["consultant", "analyst"] }
    ]
  },
  {
    id: "r4",
    title: "Business Analyst",
    org: "Capgemini",
    where: "Atlanta, GA",
    dates: "Apr 2019 – Jul 2022",
    short: [
      "Supported enterprise Salesforce Classic-to-Lightning migration, system upgrades, UAT, and requirements gathering for government, aerospace, and defense clients.",
      "Translated business needs into user stories, BRDs, process models, and acceptance criteria for globally distributed engineering teams."
    ],
    bullets: [
      { t: "Supported enterprise Salesforce Classic-to-Lightning migration, system upgrades, UAT, and requirements gathering for government, aerospace, and defense clients.", tags: ["analyst", "consultant"] },
      { t: "Translated business needs into user stories, BRDs, process models, and acceptance criteria for globally distributed engineering teams.", tags: ["analyst"] },
      { t: "Used Jira and Azure DevOps for Agile delivery — backlog grooming, sprint planning, defect tracking, release coordination, and cross-functional execution.", tags: ["analyst", "platform"] },
      { t: "Conducted gap analysis, stakeholder interviews, and training support; delivered KPI reporting and executive-ready insights under secure, NDA-compliant delivery.", tags: ["analyst", "consultant"] }
    ]
  }
];

/* ---------- Projects — all from the completed record ---------- */
const PROJECTS = [
  { id: "fleet", name: "Autonomous AI Agent Fleet", tags: ["ai", "platform", "automation"],
    blurb: "Fully autonomous fleet of AI agents running production workloads around the clock — designed, built, and owned end to end: specialized agents under central orchestration and lease-style task routing, dozens of scheduled automations, SHA-256 hash-gated handoffs, receipt-verified delivery." },
  { id: "cc5", name: "Command Center V5", tags: ["platform", "ai"],
    blurb: "Zero-dependency, stdlib-only Python service (port 8790) providing live fleet state and control — state, logical map, refresh, backup, and emergency-stop endpoints, with a 5-minute integrity sentinel that self-repairs the host." },
  { id: "bus", name: "Fleet Message Bus (NATS + JetStream)", tags: ["platform"],
    blurb: "Durable task, event, and receipt streams with engineered retention (workqueue tasks, 7-day events, 30-day receipts), a hub on an always-free cloud node with a desk standby, and a bus warden that verifies recovery by handshake before trusting the link." },
  { id: "voicechat", name: "Voice-Controlled Agent Command Chat", tags: ["ai", "media"],
    blurb: "Live voice-controlled dual-chat interface for directing AI agents in real time: spoken commands are transcribed and routed to the right agent; agents reply in voice and text with explicit send controls. Built end to end; in daily use." },
  { id: "aero", name: "Aeropocalypse (Google Play)", tags: ["gamedev", "ai"],
    blurb: "Original Android aerial-combat game with online multiplayer, owned across the full lifecycle — concept, design, art and music direction, native build pipeline, release management, live operations. Live on Google Play at 100% rollout; seasonal live event across 177 countries." },
  { id: "cities", name: "Interactive City Web Apps — Jerica City, Jadon City, Dad Town", tags: ["gamedev", "fullstack"],
    blurb: "Three live interactive city web applications with Xbox-style gamepad controls and touch controls, expressive citizens, vehicles, and explorable districts — all live on the web." },
  { id: "ecommerce", name: "E-Commerce Storefront Operations", tags: ["ecommerce", "automation"],
    blurb: "Live storefront with a 300+ product catalog — listings, pricing, and merchandising run as one managed property, supported by the agent fleet; catalog grew through gated, verified build waves." },
  { id: "shorts", name: "Short-Form Media Pipeline", tags: ["media", "automation"],
    blurb: "Automated pipeline behind 100+ released short-form videos: scripting, production, quality checks, and release run as one continuous automated workflow — 127 videos live and verified." },
  { id: "streams", name: "Always-On Streaming Operations", tags: ["media", "platform"],
    blurb: "24/7 YouTube and Twitch stream loops with in-house audio, health monitoring, and self-healing restarts — running continuously on a free-tier cloud host." },
  { id: "translator", name: "Translator — Interpreter App", tags: ["ai", "fullstack"],
    blurb: "Communication-mediator app with paired partner profiles, assessments, a speaking interpreter with lip-sync, overlay mode, planner, and rewards. Designed, built, and delivered as an installable Android app." },
  { id: "audio3k", name: "3K Audio", tags: ["media", "fullstack"],
    blurb: "Delivered Android audio application (v4.3.0) for in-app microphone-route recording and playback workflows, shipped as a signed installable package." },
  { id: "confroom", name: "Conference-Room Voice System", tags: ["ai", "platform", "media"],
    blurb: "Real-time multi-agent voice room with explicit-send protocol, named-agent callouts, topic and chime-in controls, per-desk WebSockets, and local text-to-speech voices — live-verified in daily operation." },
  { id: "sites", name: "Web Properties — 30+ Live Websites", tags: ["fullstack", "webmaster"],
    blurb: "A portfolio of live websites designed, built, and maintained end to end — including this portfolio site — on modern stacks (Astro, React, Tailwind) deployed to Cloudflare Pages." },
  { id: "localai", name: "Local AI Inference Workstation", tags: ["ai", "platform"],
    blurb: "Private inference on owned hardware: 20 local models (coding, reasoning, vision, embeddings) served by Ollama on an RTX 4070 workstation, routed through a fail-closed zero-cost governor — no metered APIs in the loop." }
];

/* ---------- Skills blocks ---------- */
const SKILL_GROUPS = [
  { id: "sg-ai", name: "AI & LLM Engineering", tags: ["ai", "platform"],
    items: "LLM application development, multi-agent systems and orchestration, autonomous agents, RAG, prompt engineering, tool calling, MCP servers; integrations across OpenAI, Anthropic, Gemini, Ollama." },
  { id: "sg-auto", name: "Automation & Integration", tags: ["automation", "consultant"],
    items: "Python, JavaScript/TypeScript, Node.js; n8n workflow automation; REST APIs, webhooks, integrations; CRM automation — lead routing, intake, follow-up; Salesforce (Classic / Lightning)." },
  { id: "sg-sw", name: "Software & Delivery", tags: ["fullstack", "webmaster", "gamedev"],
    items: "React, Next.js, Flask, SQL, HTML/CSS; Git/GitHub and CI/CD; deployment on Cloudflare and Vercel — 30+ live websites." },
  { id: "sg-ops", name: "Operations & Observability", tags: ["platform", "automation"],
    items: "Health monitoring, watchdog automation, self-healing operations; receipt-verified reporting; Pandas pipelines and real-time KPI dashboards." }
];

const TECH_SKILLS = [
  { label: "Languages", items: "Python, JavaScript, TypeScript, Node.js, SQL, HTML/CSS" },
  { label: "AI / LLM", items: "OpenAI, Anthropic, Gemini, Ollama; LangChain-style orchestration, prompt engineering, RAG" },
  { label: "Platforms & Tools", items: "REST APIs, webhooks, JSON; Salesforce (Classic/Lightning), CRM workflows; Jira, GitHub, CI/CD; React, Flask, Cloudflare, Vercel, Shopify" },
  { label: "Data", items: "Pandas, analytics dashboards, real-time KPI reporting" }
];

const SKILL_BARS = [
  { name: "LLM & Multi-Agent Systems", pct: 95 },
  { name: "Python", pct: 95 },
  { name: "Workflow Automation", pct: 95 },
  { name: "API Integration", pct: 90 },
  { name: "Full-Stack Development", pct: 90 },
  { name: "Salesforce", pct: 85 }
];

const EDUCATION = [
  { school: "Georgia Institute of Technology", cred: "Certified Full Stack Flex Web Developer Program" },
  { school: "Chattahoochee Technical College", cred: "Information Technology Certificate" }
];

/* ---------- Accomplishments — verified highlights ---------- */
const ACCOMPLISHMENTS = [
  "Shipped an original Android game to Google Play — live at 100% rollout with a live event across 177 countries",
  "Designed, built, and operates a fully autonomous AI agent fleet — 82 scheduled jobs under watchdog monitoring",
  "17 completed projects delivered or live, including three interactive city web apps and two delivered Android apps",
  "117 GitHub repositories; 4,372 commits across 293 active build days",
  "Runs 20 local AI models on owned hardware under a zero-cost, fail-closed routing governor",
  "Operates a 300+ product e-commerce storefront with fleet-run listings, pricing, and merchandising",
  "Automated short-form media pipeline with 127 videos live and verified",
  "Built a durable NATS + JetStream message bus with engineered retention and handshake-verified recovery",
  "Delivered enterprise Salesforce Classic-to-Lightning migration support for government, aerospace, and defense clients",
  "30+ live websites designed, built, and maintained end to end"
];

/* ---------- Resume types ---------- */
const TYPES = {
  ai:         { label: "AI Engineer",            headline: "AI Engineer & Automation Specialist" },
  automation: { label: "Automation Specialist",  headline: "Automation Specialist & AI Engineer" },
  consultant: { label: "AI Automation Consultant", headline: "AI Automation Consultant" },
  analyst:    { label: "Business Analyst",       headline: "Business Analyst & Automation Engineer" },
  webmaster:  { label: "Webmaster",              headline: "Webmaster / AI Automation Consultant" },
  gamedev:    { label: "Game Developer",         headline: "Game Developer & AI Engineer" },
  fullstack:  { label: "Full-Stack Developer",   headline: "Full-Stack Developer & Automation Engineer" },
  ecommerce:  { label: "E-Commerce Operations",  headline: "E-Commerce Operations & Automation Specialist" },
  media:      { label: "Media Automation",       headline: "Media Automation Engineer" },
  platform:   { label: "Platform / Fleet Engineer", headline: "Platform Engineer — Autonomous Agent Systems" },
  generalist: { label: "Generalist",             headline: "AI Engineer & Automation Specialist" }
};

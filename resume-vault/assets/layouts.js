/* ============================================================
   The 50 layouts. Each entry: name, resume type, structure,
   theme, section-title style, density.
   Structures: single, sideL, sideR, banner, twocol, minimal,
               center, cards, timeline, split
   Density:    full (everything), standard, compact
   ============================================================ */

const LAYOUTS = [
  /* ---- AI Engineer (6) ---- */
  { id: 1,  name: "Meridian",        type: "ai", struct: "single",   theme: "th-slate",    tt: "tt-rule",  density: "full" },
  { id: 2,  name: "Vector Prime",    type: "ai", struct: "banner",   theme: "th-indigo",   tt: "tt-plain", density: "full" },
  { id: 3,  name: "Neural Stack",    type: "ai", struct: "sideL",    theme: "th-violet",   tt: "tt-side",  density: "full" },
  { id: 4,  name: "Cortex",          type: "ai", struct: "cards",    theme: "th-teal",     tt: "tt-chip",  density: "standard" },
  { id: 5,  name: "Signal",          type: "ai", struct: "minimal",  theme: "th-charcoal", tt: "tt-plain", density: "compact" },
  { id: 6,  name: "Deep Field",      type: "ai", struct: "twocol",   theme: "th-navy",     tt: "tt-rule",  density: "standard" },

  /* ---- Automation Specialist (6) ---- */
  { id: 7,  name: "Assembly Line",   type: "automation", struct: "timeline", theme: "th-steel",  tt: "tt-side",  density: "full" },
  { id: 8,  name: "Conveyor",        type: "automation", struct: "sideR",    theme: "th-teal",   tt: "tt-rule",  density: "standard" },
  { id: 9,  name: "Clockwork",       type: "automation", struct: "single",   theme: "th-rust",   tt: "tt-rule",  density: "standard" },
  { id: 10, name: "Pipeline Pro",    type: "automation", struct: "banner",   theme: "th-forest", tt: "tt-plain", density: "full" },
  { id: 11, name: "Relay",           type: "automation", struct: "split",    theme: "th-slate",  tt: "tt-chip",  density: "compact" },
  { id: 12, name: "Loop State",      type: "automation", struct: "cards",    theme: "th-indigo", tt: "tt-chip",  density: "standard" },

  /* ---- AI Automation Consultant (5) ---- */
  { id: 13, name: "Boardroom",       type: "consultant", struct: "single",  theme: "th-burgundy", tt: "tt-rule",  density: "full", serif: true },
  { id: 14, name: "Keystone",        type: "consultant", struct: "center",  theme: "th-navy",     tt: "tt-plain", density: "standard" },
  { id: 15, name: "Advisory",        type: "consultant", struct: "sideL",   theme: "th-plum",     tt: "tt-side",  density: "standard" },
  { id: 16, name: "Summit",          type: "consultant", struct: "banner",  theme: "th-gold",     tt: "tt-plain", density: "full" },
  { id: 17, name: "Partner Track",   type: "consultant", struct: "minimal", theme: "th-forest",   tt: "tt-plain", density: "compact", serif: true },

  /* ---- Business Analyst (5) ---- */
  { id: 18, name: "Ledger",          type: "analyst", struct: "single",   theme: "th-slate",    tt: "tt-rule",  density: "full", serif: true },
  { id: 19, name: "Briefing",        type: "analyst", struct: "twocol",   theme: "th-navy",     tt: "tt-side",  density: "standard" },
  { id: 20, name: "Findings",        type: "analyst", struct: "cards",    theme: "th-steel",    tt: "tt-chip",  density: "standard" },
  { id: 21, name: "Requirements",    type: "analyst", struct: "timeline", theme: "th-indigo",   tt: "tt-side",  density: "full" },
  { id: 22, name: "Due Diligence",   type: "analyst", struct: "minimal",  theme: "th-burgundy", tt: "tt-plain", density: "compact" },

  /* ---- Webmaster (4) ---- */
  { id: 23, name: "Front Page",      type: "webmaster", struct: "banner", theme: "th-rust",   tt: "tt-plain", density: "full" },
  { id: 24, name: "Masthead",        type: "webmaster", struct: "split",  theme: "th-teal",   tt: "tt-chip",  density: "standard" },
  { id: 25, name: "Gridmaster",      type: "webmaster", struct: "cards",  theme: "th-violet", tt: "tt-chip",  density: "standard" },
  { id: 26, name: "Homepage",        type: "webmaster", struct: "center", theme: "th-forest", tt: "tt-plain", density: "compact" },

  /* ---- Game Developer (4) ---- */
  { id: 27, name: "Arcade",          type: "gamedev", struct: "banner",  theme: "th-violet", tt: "tt-plain", density: "full" },
  { id: 28, name: "High Score",      type: "gamedev", struct: "sideL",   theme: "th-indigo", tt: "tt-side",  density: "standard" },
  { id: 29, name: "Pixel Perfect",   type: "gamedev", struct: "minimal", theme: "th-charcoal", tt: "tt-plain", density: "compact", mono: true },
  { id: 30, name: "Boss Level",      type: "gamedev", struct: "cards",   theme: "th-rust",   tt: "tt-chip",  density: "standard" },

  /* ---- Full-Stack Developer (5) ---- */
  { id: 31, name: "Full Stack",      type: "fullstack", struct: "sideR",   theme: "th-navy",  tt: "tt-rule",  density: "full" },
  { id: 32, name: "Deploy",          type: "fullstack", struct: "timeline", theme: "th-teal",  tt: "tt-side",  density: "standard" },
  { id: 33, name: "Ship It",         type: "fullstack", struct: "single",   theme: "th-steel", tt: "tt-rule",  density: "standard" },
  { id: 34, name: "Stack Trace",     type: "fullstack", struct: "split",    theme: "th-slate", tt: "tt-chip",  density: "compact", mono: true },
  { id: 35, name: "Production",      type: "fullstack", struct: "banner",   theme: "th-forest", tt: "tt-plain", density: "full" },

  /* ---- E-Commerce Operations (4) ---- */
  { id: 36, name: "Storefront",      type: "ecommerce", struct: "cards",  theme: "th-burgundy", tt: "tt-chip",  density: "full" },
  { id: 37, name: "Catalog",         type: "ecommerce", struct: "twocol", theme: "th-rust",     tt: "tt-side",  density: "standard" },
  { id: 38, name: "Checkout Lane",   type: "ecommerce", struct: "sideL",  theme: "th-teal",     tt: "tt-rule",  density: "standard" },
  { id: 39, name: "Market Ready",    type: "ecommerce", struct: "banner", theme: "th-plum",     tt: "tt-plain", density: "compact" },

  /* ---- Media Automation (4) ---- */
  { id: 40, name: "Airwave",         type: "media", struct: "banner",  theme: "th-indigo",   tt: "tt-plain", density: "full" },
  { id: 41, name: "Reel Time",       type: "media", struct: "sideR",   theme: "th-violet",   tt: "tt-rule",  density: "standard" },
  { id: 42, name: "Broadcast",       type: "media", struct: "single",  theme: "th-charcoal", tt: "tt-rule",  density: "standard" },
  { id: 43, name: "Channel One",     type: "media", struct: "center",  theme: "th-rust",     tt: "tt-plain", density: "compact" },

  /* ---- Platform / Fleet Engineer (4) ---- */
  { id: 44, name: "Control Plane",   type: "platform", struct: "sideL",    theme: "th-slate",  tt: "tt-side",  density: "full" },
  { id: 45, name: "Uptime",          type: "platform", struct: "minimal",  theme: "th-forest", tt: "tt-plain", density: "compact", mono: true },
  { id: 46, name: "Fleet Command",   type: "platform", struct: "banner",   theme: "th-navy",   tt: "tt-plain", density: "full" },
  { id: 47, name: "Watchtower",      type: "platform", struct: "timeline", theme: "th-steel",  tt: "tt-side",  density: "standard" },

  /* ---- Generalist (3) ---- */
  { id: 48, name: "Classic",         type: "generalist", struct: "single", theme: "th-charcoal", tt: "tt-rule",  density: "full", serif: true },
  { id: 49, name: "Executive",       type: "generalist", struct: "center", theme: "th-burgundy", tt: "tt-plain", density: "standard" },
  { id: 50, name: "The Works",       type: "generalist", struct: "twocol", theme: "th-slate",    tt: "tt-side",  density: "full" }
];

/* Canvas base layouts offered in the builder (subset of structures) */
const BUILDER_LAYOUTS = [
  { struct: "single",   name: "Classic Single Column" },
  { struct: "sideL",    name: "Sidebar Left" },
  { struct: "sideR",    name: "Sidebar Right" },
  { struct: "banner",   name: "Banner Header" },
  { struct: "twocol",   name: "Two Column" },
  { struct: "center",   name: "Centered Header" },
  { struct: "cards",    name: "Cards" },
  { struct: "minimal",  name: "Minimal" }
];

const BUILDER_THEMES = [
  { theme: "th-navy",     name: "Navy" },
  { theme: "th-slate",    name: "Slate" },
  { theme: "th-teal",     name: "Teal" },
  { theme: "th-indigo",   name: "Indigo" },
  { theme: "th-violet",   name: "Violet" },
  { theme: "th-burgundy", name: "Burgundy" },
  { theme: "th-forest",   name: "Forest" },
  { theme: "th-rust",     name: "Rust" },
  { theme: "th-plum",     name: "Plum" },
  { theme: "th-charcoal", name: "Charcoal" }
];

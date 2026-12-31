/* ============================================================
   Resume Vault app — gate, renderer, grid, builder.
   Plain client-side JS. No backend, no accounts.
   ============================================================ */
"use strict";

/* ---------------- helpers ---------------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

function scored(items, type) {
  /* stable sort: items tagged for the resume type float up */
  return items
    .map((it, i) => ({ it, i, s: it.tags && it.tags.includes(type) ? 1 : 0 }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map(x => x.it);
}
const DENSITY = {
  full:     { bullets: 99, projects: 10, accomp: 10, bars: true },
  standard: { bullets: 3,  projects: 6,  accomp: 6,  bars: true },
  compact:  { bullets: 2,  projects: 4,  accomp: 4,  bars: false }
};

/* ---------------- section builders ---------------- */
function contactLine() {
  return `<div class="contact">${esc(PERSON.location)} &nbsp;·&nbsp; <b>${esc(PERSON.phone)}</b> &nbsp;·&nbsp; <b>${esc(PERSON.email)}</b> &nbsp;·&nbsp; <b>${esc(PERSON.site)}</b> &nbsp;·&nbsp; <b>${esc(PERSON.linkedin)}</b></div>`;
}
function contactRail() {
  return `<section><h3 class="sec-title">Contact</h3>
    <p>${esc(PERSON.location)}</p><p><b>${esc(PERSON.phone)}</b></p>
    <p><b>${esc(PERSON.email)}</b></p><p><b>${esc(PERSON.site)}</b></p>
    <p><b>${esc(PERSON.linkedin)}</b></p></section>`;
}
function headerHTML(layout, split) {
  const hl = layout.type === "main" ? "AI Engineer & Automation Specialist" : TYPES[layout.type].headline;
  if (split) {
    return `<div class="r-header"><div>
        <h1>${esc(PERSON.name)}</h1><h2 class="headline">${esc(hl)}</h2>
        <span class="badge">${esc(PERSON.badge)}</span></div>
      <div class="r-contact">
        <div>${esc(PERSON.location)}</div><div><b>${esc(PERSON.phone)}</b></div>
        <div><b>${esc(PERSON.email)}</b></div><div><b>${esc(PERSON.site)}</b></div>
        <div><b>${esc(PERSON.linkedin)}</b></div></div></div>`;
  }
  return `<div class="r-header"><h1>${esc(PERSON.name)}</h1>
    <h2 class="headline">${esc(hl)}</h2><span class="badge">${esc(PERSON.badge)}</span>
    ${layout.rail ? "" : contactLine()}</div>`;
}
function summarySec(layout) {
  const txt = SUMMARIES[layout.type] || SUMMARIES.main;
  return `<section><h3 class="sec-title">Professional Summary</h3><p>${esc(txt)}</p></section>`;
}
function roleHTML(role, type, cap) {
  const bullets = scored(role.bullets, type).slice(0, cap);
  return `<div class="role"><div class="role-head">
      <div><span class="role-title">${esc(role.title)}</span><br>
      <span class="role-org">${esc(role.org)}</span> · ${esc(role.where)}</div>
      <div class="role-dates">${esc(role.dates)}</div></div>
    <ul>${bullets.map(b => `<li>${esc(b.t)}</li>`).join("")}</ul></div>`;
}
function expSec(layout, timeline) {
  const cap = DENSITY[layout.density].bullets;
  const inner = ROLES.map(r => roleHTML(r, layout.type, cap)).join("");
  return `<section><h3 class="sec-title">Professional Experience</h3>${timeline ? `<div class="tl">${inner}</div>` : inner}</section>`;
}
function projSec(layout) {
  const n = DENSITY[layout.density].projects;
  const list = scored(PROJECTS, layout.type).slice(0, n);
  return `<section><h3 class="sec-title">Selected Projects</h3>
    ${list.map(p => `<div class="proj"><b>${esc(p.name)}.</b> ${esc(p.blurb)}</div>`).join("")}</section>`;
}
function barsHTML() {
  return SKILL_BARS.map(b => `<div class="bar-row"><span class="bar-name">${esc(b.name)}</span><span class="bar"><i style="width:${b.pct}%"></i></span><span class="bar-pct">${b.pct}%</span></div>`).join("");
}
function groupsHTML(type) {
  return scored(SKILL_GROUPS, type).map(g => `<div class="skill-group"><b>${esc(g.name)}:</b> ${esc(g.items)}</div>`).join("");
}
function techHTML() {
  return TECH_SKILLS.map(t => `<div class="tech-row"><b>${esc(t.label)}:</b> ${esc(t.items)}</div>`).join("");
}
function skillsSec(layout, rail) {
  const d = DENSITY[layout.density];
  let body = "";
  if (rail || d.bars) body += barsHTML();
  body += groupsHTML(layout.type);
  return `<section><h3 class="sec-title">Skills</h3>${body}</section>`;
}
function techSec() {
  return `<section><h3 class="sec-title">Technical Skills</h3>${techHTML()}</section>`;
}
function eduSec() {
  return `<section><h3 class="sec-title">Education</h3>
    ${EDUCATION.map(e => `<div class="edu-item"><b>${esc(e.school)}</b><br>${esc(e.cred)}</div>`).join("")}</section>`;
}
function accompSec(layout) {
  const n = DENSITY[layout.density].accomp;
  return `<section><h3 class="sec-title">Accomplishments</h3><ul class="accomp">
    ${ACCOMPLISHMENTS.slice(0, n).map(a => `<li>${esc(a)}</li>`).join("")}</ul></section>`;
}
function footHTML() {
  return `<p class="foot-note">${esc(PERSON.site)} — full portfolio, project write-ups, and live demos. &nbsp;·&nbsp; References available on request.</p>`;
}

/* ---------------- resume renderer ---------------- */
function renderResume(layout) {
  const railStruct = ["sideL", "sideR", "twocol"].includes(layout.struct);
  const L = Object.assign({}, layout, { rail: railStruct });
  const cls = ["resume", "st-" + L.struct, L.theme, L.tt, "d-" + L.density,
               L.serif ? "serif" : "", L.mono ? "mono" : ""].join(" ");
  let inner = "";
  if (L.struct === "banner") {
    inner = headerHTML(L) +
      `<div class="r-body">${summarySec(L)}${expSec(L)}${projSec(L)}${skillsSec(L)}${techSec()}${eduSec()}${accompSec(L)}${footHTML()}</div>`;
  } else if (L.struct === "split") {
    inner = headerHTML(L, true) + summarySec(L) + expSec(L) + projSec(L) + skillsSec(L) + techSec() + eduSec() + accompSec(L) + footHTML();
  } else if (railStruct) {
    const rail = contactRail() + skillsSec(L, true) + eduSec();
    const main = summarySec(L) + expSec(L) + projSec(L) + techSec() + accompSec(L) + footHTML();
    const cols = L.struct === "sideL"
      ? `<div class="r-cols"><aside class="r-rail">${rail}</aside><div class="r-main">${main}</div></div>`
      : `<div class="r-cols"><div class="r-main">${main}</div><aside class="r-rail">${rail}</aside></div>`;
    inner = headerHTML(L) + cols;
  } else if (L.struct === "timeline") {
    inner = headerHTML(L) + summarySec(L) + expSec(L, true) + projSec(L) + skillsSec(L) + techSec() + eduSec() + accompSec(L) + footHTML();
  } else {
    inner = headerHTML(L) + summarySec(L) + expSec(L) + projSec(L) + skillsSec(L) + techSec() + eduSec() + accompSec(L) + footHTML();
  }
  return `<article class="${cls}"><div class="${L.tt}">${inner}</div></article>`;
}

/* ---------------- views + gate ---------------- */
const VIEWS = ["main", "grid", "builder", "preview"];
function show(view) {
  VIEWS.forEach(v => { const el = $("#view-" + v); if (el) el.hidden = v !== view; });
  $$(".tab").forEach(t => t.classList.toggle("is-active", t.dataset.view === view));
  window.scrollTo({ top: 0 });
}
$$(".tab").forEach(t => t.addEventListener("click", () => show(t.dataset.view)));

function unlock(fromSession) {
  $("#tab-grid").hidden = false;
  $("#tab-builder").hidden = false;
  const card = $("#gate-card");
  card.innerHTML = `<h2>Resume Vault — Unlocked</h2>
    <p>The layout vault (50 tailored resumes) and the drag-and-drop builder are open in the tabs above${fromSession ? " for this session" : ""}.</p>
    <button class="btn btn-primary" id="btn-open-vault">Open the vault</button>`;
  $("#btn-open-vault").addEventListener("click", () => show("grid"));
  try { sessionStorage.setItem("rv-unlocked", "1"); } catch (e) {}
}
$("#gate-form").addEventListener("submit", e => {
  e.preventDefault();
  const input = $("#gate-code"), msg = $("#gate-msg");
  if (input.value.trim() === "3000") {
    msg.textContent = "Code accepted — vault unlocked.";
    msg.className = "gate-msg ok";
    unlock(false);
    show("grid");
  } else {
    msg.textContent = "That code doesn't open the vault. Try again.";
    msg.className = "gate-msg bad";
    input.classList.remove("err"); void input.offsetWidth; input.classList.add("err");
    input.select();
  }
});

/* ---------------- grid ---------------- */
let gridBuilt = false;
function buildGrid() {
  if (gridBuilt) return; gridBuilt = true;
  const filters = $("#type-filters");
  const mkChip = (key, label) => {
    const b = document.createElement("button");
    b.className = "chip" + (key === "all" ? " is-active" : "");
    b.textContent = label; b.dataset.type = key;
    b.addEventListener("click", () => {
      $$("#type-filters .chip").forEach(c => c.classList.toggle("is-active", c === b));
      $$("#grid .card").forEach(c => { c.style.display = key === "all" || c.dataset.type === key ? "" : "none"; });
    });
    filters.appendChild(b);
  };
  mkChip("all", "All 50");
  Object.keys(TYPES).forEach(k => mkChip(k, TYPES[k].label));
  const grid = $("#grid");
  LAYOUTS.forEach(L => {
    const card = document.createElement("button");
    card.className = "card"; card.dataset.type = L.type;
    card.innerHTML = `<div class="thumb"><div class="thumb-scale">${renderResume(L)}</div></div>
      <div class="meta"><b>${esc(L.name)}</b><span>${esc(TYPES[L.type].label)} · ${esc(L.struct)} · ${esc(L.density)}</span></div>`;
    card.addEventListener("click", () => openPreview(L));
    grid.appendChild(card);
  });
}

/* ---------------- preview + print ---------------- */
let previewLayout = null;
function openPreview(L) {
  previewLayout = L;
  $("#preview-title").textContent = L.name + " — " + TYPES[L.type].label;
  $("#preview-sheet").innerHTML = renderResume(L);
  show("preview");
}
$("#btn-back-grid").addEventListener("click", () => show("grid"));
function printHTML(html) {
  $("#print-area").innerHTML = html;
  window.print();
}
$("#btn-print-preview").addEventListener("click", () => { if (previewLayout) printHTML(renderResume(previewLayout)); });

/* ---------------- builder ---------------- */
const PIECES = [];
function defPiece(id, group, title, hint, zone, render, text) {
  PIECES.push({ id, group, title, hint, zone, render, text });
}
const fakeLayout = (type, density) => ({ type, density: density || "full", struct: "single", theme: "th-navy", tt: "tt-rule" });

defPiece("header", "Header & Summary", "Name / Headline / Contact Header", "Name, headline, badge and contact line", "main",
  () => headerHTML(fakeLayout("main")), () => `${PERSON.name}\n${"AI Engineer & Automation Specialist"}\n${PERSON.location} · ${PERSON.phone} · ${PERSON.email} · ${PERSON.site} · ${PERSON.linkedin}`);
defPiece("contact-rail", "Header & Summary", "Contact Block", "Stacked contact details for sidebars", "rail",
  () => contactRail(), () => `Contact\n${PERSON.location}\n${PERSON.phone}\n${PERSON.email}\n${PERSON.site}\n${PERSON.linkedin}`);
Object.keys(SUMMARIES).forEach(k => {
  const label = k === "main" ? "Main" : TYPES[k].label;
  defPiece("sum-" + k, "Header & Summary", "Summary — " + label, "Professional summary, " + label + " emphasis", "main",
    () => summarySec(fakeLayout(k)), () => `Professional Summary\n${SUMMARIES[k]}`);
});
ROLES.forEach(r => {
  defPiece("exp-" + r.id + "-full", "Experience", r.title + " — Full", `${r.org} · ${r.dates} · all bullets`, "main",
    () => `<section><h3 class="sec-title">${r.id === "r1" ? "Professional Experience" : "Experience"}</h3>${roleHTML(r, "generalist", 99)}</section>`,
    () => `${r.title} — ${r.org}, ${r.where} · ${r.dates}\n` + r.bullets.map(b => "• " + b.t).join("\n"));
  defPiece("exp-" + r.id + "-short", "Experience", r.title + " — Short", `${r.org} · ${r.dates} · two-line version`, "main",
    () => `<section><div class="role"><div class="role-head"><div><span class="role-title">${esc(r.title)}</span><br><span class="role-org">${esc(r.org)}</span> · ${esc(r.where)}</div><div class="role-dates">${esc(r.dates)}</div></div><ul>${r.short.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div></section>`,
    () => `${r.title} — ${r.org}, ${r.where} · ${r.dates}\n` + r.short.map(s => "• " + s).join("\n"));
});
PROJECTS.forEach(p => {
  defPiece("proj-" + p.id, "Projects", p.name, "Project entry", "main",
    () => `<section><div class="proj"><b>${esc(p.name)}.</b> ${esc(p.blurb)}</div></section>`,
    () => `${p.name}\n${p.blurb}`);
});
defPiece("proj-set", "Projects", "Selected Projects — Top Five", "Fleet, game, voice chat, storefront, media pipeline", "main",
  () => `<section><h3 class="sec-title">Selected Projects</h3>${["fleet", "aero", "voicechat", "ecommerce", "shorts"].map(id => { const p = PROJECTS.find(x => x.id === id); return `<div class="proj"><b>${esc(p.name)}.</b> ${esc(p.blurb)}</div>`; }).join("")}</section>`,
  () => "Selected Projects\n" + ["fleet", "aero", "voicechat", "ecommerce", "shorts"].map(id => { const p = PROJECTS.find(x => x.id === id); return `${p.name}\n${p.blurb}`; }).join("\n"));
SKILL_GROUPS.forEach(g => {
  defPiece("skill-" + g.id, "Skills", "Skills — " + g.name, "Prefilled skills block", "rail",
    () => `<section><h3 class="sec-title">Skills</h3><div class="skill-group"><b>${esc(g.name)}:</b> ${esc(g.items)}</div></section>`,
    () => `${g.name}: ${g.items}`);
});
defPiece("skill-all", "Skills", "Skills — All Groups + Technical", "Every skills block in one piece", "rail",
  () => skillsSec(fakeLayout("generalist"), true) + techSec(),
  () => SKILL_GROUPS.map(g => `${g.name}: ${g.items}`).join("\n") + "\n" + TECH_SKILLS.map(t => `${t.label}: ${t.items}`).join("\n"));
defPiece("skill-bars", "Skills", "Skill Bars", "Rated core skills with bars", "rail",
  () => `<section><h3 class="sec-title">Core Skills</h3>${barsHTML()}</section>`,
  () => SKILL_BARS.map(b => `${b.name} — ${b.pct}%`).join("\n"));
defPiece("tech", "Skills", "Technical Skills Table", "Languages, AI/LLM, platforms, data", "main",
  () => techSec(), () => TECH_SKILLS.map(t => `${t.label}: ${t.items}`).join("\n"));
defPiece("education", "Education & Highlights", "Education", "Georgia Tech + Chattahoochee Tech", "rail",
  () => eduSec(), () => "Education\n" + EDUCATION.map(e => `${e.school} — ${e.cred}`).join("\n"));
defPiece("accomp-full", "Education & Highlights", "Accomplishments — Full List", "All ten verified highlights", "main",
  () => accompSec(fakeLayout("generalist")), () => "Accomplishments\n" + ACCOMPLISHMENTS.map(a => "• " + a).join("\n"));
defPiece("accomp-top", "Education & Highlights", "Accomplishments — Top Five", "The headline five", "main",
  () => `<section><h3 class="sec-title">Accomplishments</h3><ul class="accomp">${ACCOMPLISHMENTS.slice(0, 5).map(a => `<li>${esc(a)}</li>`).join("")}</ul></section>`,
  () => "Accomplishments\n" + ACCOMPLISHMENTS.slice(0, 5).map(a => "• " + a).join("\n"));
defPiece("footnote", "Education & Highlights", "Portfolio & References Line", "Closing line for any build", "main",
  () => footHTML(), () => `${PERSON.site} — full portfolio, project write-ups, and live demos. · References available on request.`);

const PIECE_BY_ID = Object.fromEntries(PIECES.map(p => [p.id, p]));
const DEFAULT_BUILD = ["header", "sum-main", "exp-r1-full", "exp-r2-full", "exp-r3-full", "exp-r4-short",
                       "proj-set", "skill-all", "education", "accomp-top", "footnote"];
let build = DEFAULT_BUILD.slice();
let buildStruct = "single", buildTheme = "th-navy";
try {
  const saved = JSON.parse(localStorage.getItem("rv-build") || "null");
  if (saved && Array.isArray(saved.pieces) && saved.pieces.every(id => PIECE_BY_ID[id])) {
    build = saved.pieces; buildStruct = saved.struct || "single"; buildTheme = saved.theme || "th-navy";
  }
} catch (e) { /* fresh build */ }
function persistBuild() {
  try { localStorage.setItem("rv-build", JSON.stringify({ pieces: build, struct: buildStruct, theme: buildTheme })); } catch (e) {}
}

function renderLibrary() {
  const lib = $("#library");
  lib.innerHTML = "";
  const groups = [];
  PIECES.forEach(p => { if (!groups.includes(p.group)) groups.push(p.group); });
  groups.forEach(g => {
    const h = document.createElement("h3"); h.textContent = g; lib.appendChild(h);
    PIECES.filter(p => p.group === g).forEach(p => {
      const d = document.createElement("div");
      d.className = "piece"; d.draggable = true; d.dataset.pid = p.id;
      d.innerHTML = `<span class="add">+ add</span>${esc(p.title)}<small>${esc(p.hint)}</small>`;
      d.addEventListener("click", () => { build.push(p.id); persistBuild(); renderCanvas(); });
      d.addEventListener("dragstart", e => { e.dataTransfer.setData("text/pid", p.id); e.dataTransfer.effectAllowed = "copy"; });
      lib.appendChild(d);
    });
  });
}

function renderCanvas() {
  const canvas = $("#canvas");
  const railStruct = ["sideL", "sideR", "twocol"].includes(buildStruct);
  canvas.innerHTML = "";
  const sheet = document.createElement("article");
  sheet.className = `resume st-${buildStruct} ${buildTheme} tt-rule d-standard`;
  const wrap = document.createElement("div");
  wrap.className = "tt-rule";
  sheet.appendChild(wrap);
  canvas.appendChild(sheet);

  let mainZone = wrap, railZone = null;
  if (railStruct) {
    const cols = document.createElement("div"); cols.className = "r-cols";
    const main = document.createElement("div"); main.className = "r-main";
    const rail = document.createElement("aside"); rail.className = "r-rail";
    if (buildStruct === "sideL") { cols.appendChild(rail); cols.appendChild(main); }
    else { cols.appendChild(main); cols.appendChild(rail); }
    wrap.appendChild(cols);
    mainZone = main; railZone = rail;
  }
  build.forEach((pid, idx) => {
    const p = PIECE_BY_ID[pid]; if (!p) return;
    const slot = document.createElement("div");
    slot.className = "piece-slot"; slot.draggable = true; slot.dataset.idx = idx;
    slot.innerHTML = `<button class="rm" title="Remove piece" aria-label="Remove ${esc(p.title)}">×</button>` + p.render();
    slot.querySelector(".rm").addEventListener("click", () => { build.splice(idx, 1); persistBuild(); renderCanvas(); });
    slot.addEventListener("dragstart", e => { e.dataTransfer.setData("text/slot", String(idx)); e.dataTransfer.effectAllowed = "move"; });
    slot.addEventListener("dragover", e => { e.preventDefault(); slot.classList.add("drag-over"); });
    slot.addEventListener("dragleave", () => slot.classList.remove("drag-over"));
    slot.addEventListener("drop", e => {
      e.preventDefault(); slot.classList.remove("drag-over");
      const fromSlot = e.dataTransfer.getData("text/slot");
      const pidNew = e.dataTransfer.getData("text/pid");
      if (fromSlot !== "") {
        const from = parseInt(fromSlot, 10);
        const [moved] = build.splice(from, 1);
        build.splice(idx, 0, moved);
      } else if (pidNew) {
        build.splice(idx, 0, pidNew);
      }
      persistBuild(); renderCanvas();
    });
    const target = railStruct && p.zone === "rail" && pid !== "header" ? railZone : mainZone;
    (target || mainZone).appendChild(slot);
  });
  /* allow dropping at the very end of the canvas */
  sheet.addEventListener("dragover", e => e.preventDefault());
  sheet.addEventListener("drop", e => {
    if (e.target !== sheet && e.target !== wrap) return;
    e.preventDefault();
    const pidNew = e.dataTransfer.getData("text/pid");
    const fromSlot = e.dataTransfer.getData("text/slot");
    if (pidNew) build.push(pidNew);
    else if (fromSlot !== "") { const [m] = build.splice(parseInt(fromSlot, 10), 1); build.push(m); }
    persistBuild(); renderCanvas();
  });
}

function buildToText() {
  const parts = [PERSON.name];
  build.forEach(pid => { const p = PIECE_BY_ID[pid]; if (p && pid !== "header") parts.push(p.text()); });
  return parts.join("\n\n");
}

/* builder controls */
function initBuilder() {
  const sel = $("#builder-layout");
  BUILDER_LAYOUTS.forEach(b => { const o = document.createElement("option"); o.value = b.struct; o.textContent = b.name; sel.appendChild(o); });
  sel.value = buildStruct;
  sel.addEventListener("change", () => { buildStruct = sel.value; persistBuild(); renderCanvas(); });
  const th = $("#builder-theme");
  BUILDER_THEMES.forEach(b => { const o = document.createElement("option"); o.value = b.theme; o.textContent = b.name; th.appendChild(o); });
  th.value = buildTheme;
  th.addEventListener("change", () => { buildTheme = th.value; persistBuild(); renderCanvas(); });
  $("#btn-reset-build").addEventListener("click", () => { build = DEFAULT_BUILD.slice(); persistBuild(); renderCanvas(); });
  $("#btn-print-build").addEventListener("click", () => {
    const node = $("#canvas .resume");
    if (!node) return;
    const clone = node.cloneNode(true);
    $$(".rm", clone).forEach(b => b.remove());
    $$(".piece-slot", clone).forEach(slot => { while (slot.firstChild) slot.parentNode.insertBefore(slot.firstChild, slot); slot.remove(); });
    printHTML(clone.outerHTML);
  });
  $("#btn-copy").addEventListener("click", async () => {
    const txt = buildToText();
    try { await navigator.clipboard.writeText(txt); $("#btn-copy").textContent = "Copied ✓"; }
    catch (e) {
      const ta = document.createElement("textarea");
      ta.value = txt; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
      $("#btn-copy").textContent = "Copied ✓";
    }
    setTimeout(() => { $("#btn-copy").textContent = "Copy as text (ATS)"; }, 1600);
  });
  renderLibrary();
  renderCanvas();
}

/* ---------------- boot ---------------- */
$("#main-resume").innerHTML = renderResume({ id: 0, name: "Main", type: "main", struct: "single", theme: "th-navy", tt: "tt-rule", density: "full" });
buildGrid();
initBuilder();
let wasUnlocked = false;
try { wasUnlocked = sessionStorage.getItem("rv-unlocked") === "1"; } catch (e) {}
if (wasUnlocked) unlock(true);
show("main");

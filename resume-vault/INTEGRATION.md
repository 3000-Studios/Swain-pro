# Resume Vault + Builder — Integration Notes

**Package:** `resume-vault/` (this folder) — fully static, no build step, no backend, no external services.
**Files:** `index.html`, `assets/vault.css`, `assets/content.js`, `assets/layouts.js`, `assets/app.js`.

## Where it goes in the swain.pro repo

The site is an Astro project deployed on Cloudflare Pages. Two integration options, in order of preference:

### Option A — static drop-in (recommended, zero code changes)

1. Copy the whole `resume-vault/` folder into the repo's `public/resumes/` directory:
   - `public/resumes/index.html`
   - `public/resumes/assets/vault.css`
   - `public/resumes/assets/content.js`
   - `public/resumes/assets/layouts.js`
   - `public/resumes/assets/app.js`
2. Astro copies `public/` verbatim to the built site, so the vault is served at **https://swain.pro/resumes/** with no build step and no interference with the Astro app.
3. Add the nav/tab link in the site's header component: label **Resumes**, href `/resumes/`.

### Option B — Astro page

Create `src/pages/resumes.astro` that emits the same HTML and links the same four asset files from `public/resume-vault-assets/`. Only worth it if the page must inherit the site's global header/footer components. Option A is simpler and keeps the vault portable.

## How the page behaves

- **Public view (`/resumes/`):** shows the MAIN resume (his FINAL one-page content, fully rendered) and the "Resume Vault" code box. Nothing else is visible or linked.
- **The gate:** entering code **3000** unlocks two tabs for the session (`sessionStorage` flag): **Layout Vault** and **Resume Builder**. A wrong code is rejected with an inline message; no server call is made.
- **Layout Vault:** filterable grid of all 50 layouts (thumbnail + name + type). Clicking a card opens the full filled resume with a Print / PDF button (browser print, print stylesheet isolates the sheet).
- **Resume Builder:** piece library (summaries ×12, experience full/short ×8, projects ×15, skills ×7, education, accomplishments, contact, header, closing line), drag-and-drop or click-to-add onto a canvas, drag to reorder, × to remove, 8 base layouts × 10 accents, Print / PDF export, and Copy-as-text (ATS plain text). Build state persists in `localStorage`.

## ⚠️ Honest security note on the code gate

The `3000` code is a **client-side showcase gate, not real access control**. The code and all 50 resumes ship inside the JavaScript files, so anyone who opens the page source or the asset files directly can read everything without entering the code. It keeps casual visitors and menu-clickers out — which matches the Boss's intent (he plans to give the code out) — but it must not be described as "password-protected" in any strict sense.

If real protection is ever wanted, the options are:
- Cloudflare Access (Zero Trust) in front of the `/resumes/vault` path — free tier, real auth, no code changes to this package beyond splitting the vault into its own route; or
- moving the vault behind the site's existing Firebase Auth (the repo already uses Firebase for Auth/Firestore) and serving the content only after sign-in.

Until one of those is approved and built, treat everything in the vault as effectively public content — which is acceptable here because it contains only resume material he already makes public.

## Content rules baked in

All copy comes from the verified FINAL resume, the completed-projects inventory, and the fleet technical write-up. Enforced across the whole package (grep-verified): no b-word content of any kind, no fleet-brand naming (the employer name "Empire Tours & Productions" appears only as a job entry), no studio name, none of the three removed percentage metrics, no degree claim, none of the excluded tools listed as his skills, "reservation" used in place of the b-word throughout, and the corrected experience ladder (Aug 2025–Present · Feb 2024–Jul 2025 · Aug 2022–Jan 2024 · Apr 2019–Jul 2022).

## Deployment status

**Not deployed.** This package was built and verified locally only. Deploying it (copying into the repo and pushing) waits for the Boss's separate go-ahead on swain.pro work.

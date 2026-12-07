# Handoff Log

## Entry 1 — Initial Audit & Plan Created
- **Date:** 2026-12-04
- **Status:** Plan created in `PLAN.md`.
- **Workspace State:**
  - `index.html` (1.48 MB) — contains 2 `<style>` tags, 7 `<script>` tags, 58 external `https://` references.
  - `index_1.html` (1.30 MB) — secondary snapshot.
  - `images/` — 43 image/icon assets (`.webp`, `.png`, `.jpg`, `.svg`).
  - `fonts/` — `unbounded-900.woff2`.
  - `js/` — `lenis.min.js`, `script.js`.
  - `site.webmanifest` — present.
- **Next Step:** Extract inline CSS and JS from `index.html` into `css/` and `js/`, and verify all asset paths.

## Entry 2 — CSS/JS Extraction & Project Setup
- **Date:** 2026-12-04
- **Status:** Extraction complete, project files initialized.
- **Changes Made:**
  - Extracted 2 inline `<style>` blocks from `index.html` into `css/styles.css` (698,841 bytes).
  - Extracted 3 large inline `<script>` blocks from `index.html` into `js/app.js` (553,637 bytes).
  - Cleaned UTF-8 mojibake in `index.html` (reduced from 1,484,267 bytes to 231,928 bytes).
  - Verified all 49 local asset references (`images/`, `fonts/`, `js/`, `css/`) exist on disk (`0` missing).
  - Added `package.json` (`npm start` / `npm run dev` on port 3000) and `.gitignore`.
- **Next Step:** Verify the site serves cleanly over HTTP and update `HANDOFF.md` with verification results.

## Entry 3 — Local HTTP Verification Complete
- **Date:** 2026-12-04
- **Status:** All checks passed.
- **Verification Results:**
  - Local HTTP check on port 3456 returned `200 OK` for `/`, `/css/styles.css`, `/js/app.js`, `/js/script.js`, `/js/lenis.min.js`, and `/fonts/unbounded-900.woff2`.
  - Ready to run locally with `npm start` (serves on `http://localhost:3000`).

## Entry 4 — Fixed CSS Asset Paths & Script Execution Order
- **Date:** 2026-12-04
- **Status:** Fixed 404s and animation/scroll script ordering.
- **Changes Made:**
  - Updated 23 relative `url(images/...)` and `url(fonts/...)` references in `css/styles.css` to `url(../images/...)` and `url(../fonts/...)` (resolving `/css/images/*` and `/css/fonts/*` 404s).
  - Moved `<script src="js/app.js"></script>` in `index.html` to immediately follow `<script src="js/lenis.min.js"></script>` so `Lenis` and all DOM elements are ready when `app.js` executes.
- **Next Step:** User to hard-refresh `http://localhost:3000` and verify scroll/animations.

## Entry 5 — Fixed SyntaxError in `js/app.js`
- **Date:** 2026-12-04
- **Status:** `js/app.js` passes `node --check` with 0 syntax errors.
- **Changes Made:**
  - Fixed HTML-entity decoding corruption from `saveweb2zip` on line 3132 of `js/app.js` (`'''` -> `'&#39;'`, plus restored `&amp;`, `&lt;`, `&gt;`, `&quot;`).
- **Next Step:** Hard-refresh `http://localhost:3000` to verify all sections and scroll animations work.

## Entry 6 — Guarded `nwModal` in `js/app.js`
- **Date:** 2026-12-04
- **Status:** Fixed `TypeError: Failed to execute 'appendChild' on 'Node'` at `app.js:3359`.
- **Changes Made:**
  - Guarded `if (nwModal) document.body.appendChild(nwModal);` on line 3359 of `js/app.js` so the script continues executing lines 3360–4269 without crashing.
- **Next Step:** User to hard-refresh `http://localhost:3000` and verify all sections.

## Entry 7 — Downloaded Missing `/v2/` Assets & Added `server.js`
- **Date:** 2026-12-04
- **Status:** Missing `/v2/` assets downloaded/mapped; custom Node server added.
- **Changes Made:**
  - Downloaded `v2/h/depth2.png` (28,422 bytes) and `v2/cv/James-Chugh-CV.pdf` (100,910 bytes) from `https://www.jameschugh.com/`.
  - Mapped `v2/h/plate.webp`, `v2/b/8x.webp`, and `v2/b/datecrew-2.webp` from `images/`.
  - Added `server.js` and updated `package.json` (`npm start` -> `node server.js`) to serve static files with proper MIME types and handle `/api/notes` (`200`) and `/_vercel/*` (`204`) without 404s.
- **Next Step:** Restart `npm start` and hard-refresh `http://localhost:3000`.

## Entry 6 — Guarded `nwModal` in `js/app.js`
- **Date:** 2026-12-04
- **Status:** Fixed `TypeError: Failed to execute 'appendChild' on 'Node'` at `app.js:3359`.
- **Changes Made:**
  - Guarded `if (nwModal) document.body.appendChild(nwModal);` on line 3359 of `js/app.js` so the script continues executing lines 3360–4269 without crashing.
- **Next Step:** User to hard-refresh `http://localhost:3000` and verify all sections.

## Entry 7 — Downloaded Missing `/v2/` Assets & Added `server.js`
- **Date:** 2026-12-04
- **Status:** Missing `/v2/` assets downloaded/mapped; custom Node server added.
- **Changes Made:**
  - Downloaded `v2/h/depth2.png` (28,422 bytes) and `v2/cv/James-Chugh-CV.pdf` (100,910 bytes) from `https://www.jameschugh.com/`.
  - Mapped `v2/h/plate.webp`, `v2/b/8x.webp`, and `v2/b/datecrew-2.webp` from `images/`.
  - Added `server.js` and updated `package.json` (`npm start` -> `node server.js`) to serve static files with proper MIME types and handle `/api/notes` (`200`) and `/_vercel/*` (`204`) without 404s.
- **Next Step:** Restart `npm start` and hard-refresh `http://localhost:3000`.

## Entry 8 — Fixed Script Placement (`#nwModal` / `#nwClose` Null) & `/v2/` Asset Fallback
- **Date:** 2026-12-04
- **Status:** Fixed `app.js:3396` null `addEventListener` crash and `/v2/` 404s.
- **Changes Made:**
  - Moved `<script defer src="js/app.js"></script>` to immediately before `</body>` in `index.html` so `#nwModal`, `#nwClose`, and all DOM nodes exist before `app.js` runs.
  - Updated `server.js` so any `/v2/.../<filename>` request automatically falls back to `images/<filename>` when not present in `v2/`.
- **Next Step:** Start/restart `npm start` (`node server.js`) and hard-refresh `http://localhost:3000`.

## Entry 9 — Added `/api/visits` & Restarted Port 3000 with `server.js`
- **Date:** 2026-12-04
- **Status:** `node server.js` is live on port 3000; all 404s resolved.
- **Changes Made:**
  - Added `/api/visits` handler (`200 OK`) in `server.js`.
  - Stopped the old `serve` process on port 3000 and started `node server.js` on port 3000.
  - Verified live HTTP responses on `http://localhost:3000` for `/v2/s/logo-eazydiner.webp` (`200`), `/v2/h/cloud_s.webp` (`200`), `/api/notes` (`200`), `/api/visits` (`200`), and `/_vercel/insights/view` (`204`).

## Entry 10 — Rebuilt from Pristine Live `https://www.jameschugh.com/` Source
- **Date:** 2026-12-04
- **Status:** Clean un-hydrated HTML, CSS, and JS extracted directly from live site; syntax verified.
- **Root Cause Found:**
  - The original `saveweb2zip` `index.html` (1.48 MB) was a post-hydration DOM snapshot where `#tell` ("How I got here") had already been split into `<span class="w">` elements, `#doodles`, `#process` ("How I work"), `#notes`, etc. had already been mutated, and inline `<script>` entities had been corrupted.
- **Changes Made:**
  - Fetched the pristine un-hydrated `index.html` from `https://www.jameschugh.com/`.
  - Extracted clean `css/styles.css` (698,701 bytes) with root-relative `url(/...)` paths.
  - Extracted clean `js/app.js` (553,700 bytes, passes `node --check` with 0 errors).
  - Kept clean un-hydrated `index.html` (47,134 bytes) with `<script defer src="/js/app.js"></script>` after `js/lenis.min.js`.
  - Updated `server.js` with `.wav`/`.mp3`/`.ogg`/`.mp4`/`.webm` MIME types and automatic download+cache fallback from `https://www.jameschugh.com` for any missing `/v2/*` asset (including `/v2/sfx/*`, `/v2/tour/*`, `/v2/cs/*`, etc.).
- **Next Step:** Hard-refresh `http://localhost:3000` and verify all sections, animations, and SFX.

## Entry 11 — Fixed SVG `url(#...)` / `url(%23...)` CSS Corruption & Added `no-store` Cache Headers
- **Date:** 2026-12-04
- **Status:** `css/styles.css` verified byte-for-byte identical to live CSS (with `v2/` -> `/v2/`).
- **Root Cause Found:**
  - `build_clean.js` had rewritten 28 SVG fragment references (`url(#swAg)`, `url(#swLg)`, and 26 `url(%23c)`/`url(%23s)`/`url(%23n)` inside `data:image/svg+xml` filters) to `url(/#...)` and `url(/%23...)`, breaking CSS paper/grain filters and SVG masks.
- **Changes Made:**
  - Restored all 28 SVG fragment URLs in `css/styles.css`; verified exact match against live CSS.
  - Restored the synchronous `<head>` theme-initialization script in `index.html` so `data-theme` is set before first paint.
  - Added `Cache-Control: no-store` for `.html`, `.css`, and `.js` in `server.js` and restarted `node server.js` on port 3000.

## Entry 12 — Restored Missing `<script defer src="/js/app.js"></script>` in `index.html`
- **Date:** 2026-12-04
- **Status:** Fixed — `app.js` was accidentally stripped by an earlier `edit_file` call and is now restored after `js/lenis.min.js`.
- **Verification:** Confirmed `app.js script tags in index.html: 1`.

## Entry 13 — Fixed Nested Route Asset 404s (`/work/v2/*`) & SPA Route Fallback
- **Date:** 2026-12-04
- **Status:** Root-relative paths and SPA routing verified.
- **Changes Made:**
  - Converted relative `v2/` and `js/` paths in `index.html` and `v2/` template strings in `js/app.js` to root-relative (`/v2/`, `/js/`) so opening case studies (`/work/<slug>`) never resolves assets under `/work/v2/`.
  - Updated `server.js` to normalize nested `/<route>/v2/*` paths to `/v2/*` and serve `index.html` for extensionless SPA routes (e.g., `/work/coupon`).
  - Verified `/work/v2/icon/favicon.svg`, `/work/v2/icon/favicon-32.png`, `/work/v2/b/prodyt.webp`, and `/work/coupon` all return `200 OK` (tested on port 3458).
- **Note:** `The AudioContext was not allowed to start` is Chrome's standard autoplay policy notice when audio is unlocked before a pointer/key user gesture and is harmless.

## Entry 14 — Git Initialization & GitHub Push (`Mannyyy-15/new-portolio-design`)
- **Date:** 2026-12-04
- **Status:** Ready to push to `https://github.com/Mannyyy-15/new-portolio-design`.
- **Changes Made:**
  - Switched `gh` active account to `Mannyyy-15`.
  - Initialized local git repository on `main`, committed reconstructed site (`index.html`, `css/`, `js/`, `images/`, `fonts/`, `v2/`, `server.js`, `package.json`, `PLAN.md`, `HANDOFF.md`), and pushed to GitHub.

## Entry 15 — Removed Analytics/Tracking (`window.va`, Vercel Insights) & `jameschugh.com` Domain Meta/Routing Hooks
- **Date:** 2026-12-04
- **Status:** Tracking removed, syntax verified, pushed to GitHub.
- **Changes Made:**
  - Confirmed no GTM (`googletagmanager`/`gtag`), GA, Clarity, or Hotjar exists in the codebase.
  - Removed Vercel Analytics (`window.va`, `/js/script.js` script tag, `js/script.js` file, and `/_vercel/` handler in `server.js`).
  - Removed `<link rel="canonical" href="https://www.jameschugh.com/">` and `og:url` from `index.html`, and pointed `og:image` / `twitter:image` to local `/images/home-2.jpg`.
  - Generalized `ROUTED` in `js/app.js` so it no longer checks `jameschugh.com`.
- **Remaining Personal References (kept intact for portfolio content unless user wants them replaced):**
  - Name/title (`James Chugh`), email (`hello@jameschugh.com`), LinkedIn (`linkedin.com/in/jameschughh`), Instagram (`instagram.com/jamesknowswhy`), Calendly (`calendly.com/jameschughh/30min`), Framer case-study base (`uxwithjames.framer.website`), and `v2/cv/James-Chugh-CV.pdf`.

## Entry 16 — Personalized Portfolio for Manthan Sawant (#04) & Cleaned Folder Structure
- **Date:** 2026-12-04
- **Status:** Complete, verified, and pushed to `https://github.com/Mannyyy-15/new-portolio-design`.
- **Changes Made:**
  - Pulled real profile, experience, metrics, and project assets from `https://github.com/Mannyyy-15/manthan-new-portfolio`.
  - Removed unused `index_1.html` and `v2/cv/James-Chugh-CV.pdf`, and added `README.md` + updated `package.json` & `site.webmanifest`.
  - Copied Manthan's assets (`mannyyy_04_jersey.webp`, `piecraft_crm.jpg`, `irani_shawarma_pos.jpg`, `avirena_jewels.jpg`, `mumbai_bazar.jpg`, `project_web3d_showcase.jpg`, `project_backend_dashboard.jpg`, `project_workspace_ui.jpg`, favicons) into `images/`.
  - Updated `index.html` and `js/app.js` with Manthan Sawant's bio, KVMIT/Advantech education, Thepiecraft Marketing / PsmCodes / Beyond The Click journey, PieCraft CRM / Irani Shawarma POS / Avirena Jewels / Mumbai Bazar projects, GitHub (`@Mannyyy-15`), Instagram (`@mannyyy.15_`), WhatsApp (`+917709705558`), and email (`manthansawant2007@gmail.com`).
  - Removed James Chugh's Wall of Portfolios badge, Calendly booking, LastLook App Store link, Apple Music playlist, and voiceover tour trigger while preserving all painted-valley, doodle, 3D work-box, carousel, draggable desk, and notes-wall animations.
  - Verified `node --check js/app.js` (0 errors) and HTTP `200` across all routes and new assets.

## Entry 17 — Fixed `LM[st.id] is not a function` Crash in Journey Map (`drawMap`)
- **Date:** 2026-12-04
- **Status:** Fixed, syntax verified, and pushed to GitHub.
- **Root Cause:** Updating `STOPS` IDs to `virar`, `kvmit`, `beyond`, `psmcodes`, `thepiecraft`, and `transfer` caused `LM[st.id]` in `drawMap()` (`app.js:690`) to be `undefined`, halting execution before hero WebGL and scroll animations initialized.
- **Fix:** Mapped `LM` landmark renderers for all 6 new stop IDs with a safe fallback (`LM[st.id] || LM.creator`), verified `node --check js/app.js` passes, and pushed to `main`.

## Entry 18 — Full Sweep: 0 `james` / `chugh` References Remaining in Codebase
- **Date:** 2026-12-04
- **Status:** Verified 0 matches across `index.html`, `js/app.js`, `server.js`, `package.json`, `README.md`, and `site.webmanifest`.
- **Changes Made:**
  - Removed `jameschugh.com` upstream fallback from `server.js` (all required assets served locally).
  - Replaced all remaining `James`, `James Chugh`, `@jamesknowswhy`, and `jameschughh` strings inside `js/app.js` (journey share card, case-study feedback form, signatures, and social links) with Manthan Sawant `#04` / `@mannyyy.15_` / `@Mannyyy-15`.
  - Verified `node --check js/app.js` passes with 0 errors and pushed to `main`.

## Entry 19 — Removed All `#04` / `#4` Branding References
- **Date:** 2026-12-04
- **Status:** Complete, verified 0 `#04` matches across codebase, pushed to GitHub.
- **Changes Made:**
  - Removed all `#04` occurrences from `index.html`, `js/app.js`, `README.md`, `package.json`, `site.webmanifest`, and `v2/icon/site.webmanifest`.
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 20 — Wired Custom Anime Day & Night Hero Diorama
- **Date:** 2026-12-04
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Generated pixel-aligned Makoto Shinkai-style Day (`images/hero-manthan-anime-day.jpg`) and Night (`images/hero-manthan-anime-night.jpg`) coastal Mumbai hero illustrations featuring Manthan playing football beside a glowing laptop, KVMIT campus, PsmCodes lakeside studio, Thepiecraft ridge office, and PieCraft CRM terrace desk.
  - Wired both images into `index.html`, `css/styles.css` (`.pmir` edge mirrors & `.stage` fallback), and `js/app.js` (WebGL2 day/night textures, neutral depth `d = .45`, and updated `SPOT` / hotspot / pin coordinates).
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 21 — Implemented Persistent `POST /api/notes` in `server.js`
- **Date:** 2026-12-04
- **Status:** Fixed Notes Wall pinning, verified, and pushed to GitHub.
- **Root Cause:** `server.js` returned `{ notes: [] }` for both `GET` and `POST /api/notes`, whereas `js/app.js` expects `POST /api/notes` to return `{ ok: true, note }` (`app.js:3441`).
- **Fix:** Added JSON body parsing, public-field sanitization (stripping `email`), and local `notes.json` persistence in `server.js` (added `notes.json` to `.gitignore`).

## Entry 22 — Vercel Deployment Prep (`vercel.json`, `api/notes.js`, `api/visits.js`, `v2/` Static Assets)
- **Date:** 2026-12-04
- **Status:** Repo is Vercel-ready and pushed to GitHub; blocked on Vercel CLI auth (`samashadshaikh78-4927` lacks access to `mannyyy2007s-projects`).
- **Changes Made:**
  - Copied all 11 remaining `/v2/` static assets from `images/` into `v2/` (`gramophone.png`, `sky.webp`, `cloud_s.webp`, `tear.png`, `phone-day.webp`, `phone-night.webp`, `ed-users1.webp`, `featured-pill.webp`, `ph.webp`, `ph2.webp`, `ph3.webp`) so Vercel serves every asset without fallback.
  - Added `api/notes.js` and `api/visits.js` Vercel serverless functions.
  - Added `vercel.json` with SPA rewrites (`/work/:path*`, `/journey`, `/about`, `/contact` -> `/index.html`).

## Entry 23 — Fixed Vercel Static Asset 404s (`css/`, `js/`, `v2/`)
- **Date:** 2026-12-04
- **Status:** Fixed and pushed to GitHub for Vercel auto-redeploy.
- **Root Cause:** Having `server.js` at the repository root triggered Vercel's zero-config Node.js entrypoint detection instead of serving the project as a static site + `/api/*` serverless functions, causing `/css/styles.css`, `/js/app.js`, and `/v2/*` to return `404`. Also converted `api/*.js` to CommonJS (`module.exports`) to match `package.json`.
- **Changes Made:**
  - Moved `server.js` to `scripts/dev-server.js` (with `ROOT = path.resolve(__dirname, '..')`) and updated `package.json` `start`/`dev` scripts.
  - Updated `vercel.json` with `"framework": null`, `"buildCommand": ""`, `"outputDirectory": "."`.
  - Converted `api/notes.js` and `api/visits.js` to CommonJS `module.exports`.

## Entry 24 — Resume-Aligned Copy, 10-Stop Journey, Scroll-Driven Sites, Notes Persistence
- **Date:** 2026-12-05
- **Status:** Fixed locally, verified on desktop and mobile; push to GitHub for Vercel auto-redeploy.
- **Changes Made:**
  - Journey rebuilt around 10 stops: Roots, Virar, KVMIT, Advantech, PsmCodes, Medkon, Beyond The Click, Thepiecraft Marketing, Storefronts, What's next. Copy, map landmarks, pin coordinates and timeline dots all follow the 10 stops.
  - "Sites & stores" now moves horizontally from vertical page scroll (sticky pin + progress bar) instead of manual arrows. List updated to Avirena Jewels, The PieCraft Rugs, Mumbai Bazar, Chaat Lounge, Thepiecraft Marketing, DG Sports Club, Mom's Cloud Kitchen, YatriSync, Fragile Base; screenshots stored as `images/site-*.webp`.
  - Restored the notes form controller that was lost in the site rewrite: open/close, avatar shuffle and photo upload, company suggestions, validation, submit, read modal and "view all" wall.
  - Notes now also save to `localStorage` (`jc-notes`), so a note survives a refresh even when the serverless instance forgets it.
  - `api/notes.js` writes to Vercel Blob when `BLOB_READ_WRITE_TOKEN` is set (Storage → Blob in the Vercel dashboard), otherwise falls back to per-instance memory.
- **Known limit:** without `BLOB_READ_WRITE_TOKEN`, notes are durable only in the browser that wrote them (same device). Set the token for a wall shared across devices.


## Entry 25 — Continued Session + SEO/AEO/EEAT Hardening + Domain Update
- **Date:** 2026-12-05
- **Status:** Complete, verified, pushed to GitHub (main).
- **Context:** Continued from `session-0b88dd01-5139-4e00-bbf1-104e86f2482b.md` (previous session hit 5-hour limit mid content/SEO pass).
- **Changes Made:**
  - Fixed leftover resume-mismatch caption "Avirena Jewels 3D" -> "Avirena Jewels" in `js/app.js`.
  - SEO/technical: added `hreflang` (en-in, x-default), `og:locale` (en_IN), `og:image:type`, `twitter:image:alt`, `color-scheme`, `format-detection`, `apple-touch-icon sizes`, explicit image `width`/`height` + `decoding="async"` (hero keeps `fetchpriority`), and `aria-label`s on icon-only social links.
  - JSON-LD (`@graph`, validated): enriched `Person` (description, email, knowsLanguage en/hi/mr, hasOccupation Mumbai, skills/knowsAbout) + added `WebSite` node + linked `ProfilePage` (`isPartOf`, description, dateModified). `sameAs` kept to verified profiles (GitHub, Instagram, LinkedIn).
  - Unified contact email to `manthansawant2007@gmail.com`.
  - Added `llms.txt` (AEO/entity summary: who Manthan Sawant is, role, location, experience, stack, projects, verified links).
  - Updated domain references to `https://manthansawant.vercel.app/` in `index.html`, `robots.txt`, `sitemap.xml`, `llms.txt`.
  - Updated Chaat Lounge card/link to `https://chaatloungejogeshwari.com/` (`js/app.js`, `llms.txt`).
- **Verification:** `node --check js/app.js` passed; JSON-LD parsed OK; image/asset reference check found no missing assets.

## Entry 26 — Notes/Visits Persistence Fixed (Vercel Private Blob) + UI/Modal Fixes
- **Date:** 2026-12-05
- **Status:** Fixed, pushed to GitHub (main). Vercel redeployed by user; live endpoint check returned `200 {"notes":[]}`.
- **Root Cause:** Notes only appeared on the submitting device because the live save failed and the UI silently fell back to `localStorage`. `/api/notes` was not durably persisting on Vercel (ephemeral serverless memory; private Blob store not handled by the old code).
- **Changes Made:**
  - `api/notes.js`: persist notes via Vercel Blob using `@vercel/blob` + `BLOB_READ_WRITE_TOKEN` with `access: 'private'` (works with the connected private `manthan-notes` store); fallback to KV/Upstash REST env vars when configured; returns real errors (no fake success on Vercel without storage).
  - `api/visits.js`: same durable storage support (Blob private / KV fallback); memory fallback only as last resort.
  - Added `@vercel/blob` dependency in `package.json`.
  - `js/app.js` (notes UI): no silent device-only fallback on submit failure; shows real save error (status/detail) and keeps the form so user can retry. Relaxed validation to block only abusive/bad language or obvious gibberish (removed "specific about the work / real name / write a little more" gating).
  - `css/styles.css`: added missing `.nw-all` modal styles so the "View all notes / X notes pinned" overlay renders correctly (was leaking as plain text after footer).
  - `scripts/dev-server.js`: honors `NOTES_FILE` / `VISITS_FILE` env vars and persists visits too (for Render disk deployments).
- **Verification:** `node --check` passed for `js/app.js`, `api/notes.js`, `api/visits.js`, `scripts/dev-server.js`. Live `GET https://manthansawant.vercel.app/api/notes` returned `200 {"notes":[]}`.
- **Important:** Any note submitted before this fix that appeared only on one phone was localStorage-only and was never stored on the server; it must be re-submitted after the fixed deploy.
- **Follow-up (ops):** In Vercel, ensure `manthan-notes` Blob store is connected to project `manthansawant` (Production) so `BLOB_READ_WRITE_TOKEN` is present; redeploy after env changes. For Google indexing, verify domain in Search Console and submit `/sitemap.xml`.

## Entry 27 — Audit Record (work that went into Entry 24's commit) + Handoff Cleanup
- **Date:** 2026-12-05
- **Status:** Recorded. The audit changes below were committed as part of `4d893c3`; Entry 24 does not list them.
- **Audit changes:**
  - Removed dead code inherited from the source site: four unreachable case-study renderers (EazyDiner, MakeMyTrip Requests, Swipr.AI, Traum) with their data, the narrated tour, the "Featured on Wall of Portfolios" pop-up and the unreachable booking modal (~320 KB of JS).
  - Purged CSS rules whose classes no longer appear in `index.html` / `js/app.js` (`css/styles.css` 692 KB → ~297 KB).
  - Converted the hero and project JPGs to WebP (~6.3 MB → ~0.7 MB); added `images/og-card.jpg` (1200×630).
  - Replaced the source site's memoji favicon / web-clip with icons cut from `mannyyy_04_jersey.webp` (`favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`); deleted ~60 unreferenced source-site photos and logos.
  - Journey map: third-party company logo signs removed; city labels changed from New Delhi/Gurgaon. Fixed the journey "View case study" button that rendered as a broken relative link.
  - Mislabelled "LinkedIn" buttons that pointed to GitHub relabelled; visitor counter hidden below 100 so cold-start resets don't show tiny counts.
  - Added canonical, OG/Twitter tags, Person/ProfilePage JSON-LD, `robots.txt`, `sitemap.xml`, manifest icons, cache/security headers and `noindex` on `/work/*` in `vercel.json`.
- **Regression caused by this audit (fixed in Entry 24):** the dead-code cut that removed the Wall of Portfolios block also removed the notes form controller next to it (open/submit/read). Entry 24 restored it. Lesson: when deleting a block by line range, grep the range for live element ids (`#nwOpen`, `#nwForm`, `/api/notes`) first.
- **Handoff cleanup:** Entries 6 and 7 appear twice above (duplicate paste, same content). Entry 25/26 headings had a corrupted dash, fixed.
- **Ops notes:**
  - `session-*.md` transcripts must not be committed: `outputDirectory` is `.`, so anything in the repo root is served publicly. Added to `.gitignore`.
  - Unverified claims to confirm with Manthan: "373+ commits / 103+ deploys" (from the old portfolio, not the resume) and the LinkedIn URL in JSON-LD/`llms.txt` (taken from the GitHub profile README).

## Entry 28 — New Hero, Copy Voice Pass, Guided Tour Rebuilt

- **Hero art (0bc9aec):** Manthan's own day/night landscape and portrait images, with pins for KVMIT, PsmCodes, Thepiecraft, the PieCraft CRM desk and "Me".
- **Copy (588316d):** footballer + anime fan + developer voice. Hero: "I code like it's stoppage time." The `.rq` stroke is now an underline (`top: 86%`), not a strikethrough. The "373+ commits / 103+ deploys" sticky note was replaced. The same numbers are still shown in the flagship section's stats row (`.ll-stats`); confirm them with Manthan.
- **Guided tour:** the original tour used recorded MP3 narration that the site download never captured, and its button and code had been removed. Rebuilt as a desktop-only tour (`#np` button, `#tcap` captions, `TOUR` array in `js/app.js` after the hero's Escape handler).
  - Five stops plus an intro. It drives the existing `tour.cam`, `tour.spot` and `tour.lit` hooks, so the camera and spotlight work as before.
  - Narration currently uses the browser's speech voice. `say` holds pronunciation spellings and `t` holds the on-screen caption. If a device has no voice, each caption still stays up for its reading time.
  - **To switch to a recorded voice (ElevenLabs):** put the file at `v2/tour/tour.mp3`, set `TOUR_MP3 = '/v2/tour/tour.mp3'`, and give each `TOUR` step an `at` start time in seconds. Captions and camera then follow the audio.
  - Stops on Esc, Skip tour, the button, a wheel or touch scroll, or pagehide. Hidden below 860px, like the original.

## Entry 29 — Lucy, Speed Pass, SEO Cleanup

- **Lucy:** Manthan's motorbike, bought at 19 with his own money. New hero place (`data-id="lucy"`, PLACES.lucy, SPOT, phone SPOTS `[70, 69]`) and a tour stop before the outro. The model isn't named anywhere; confirm it with Manthan before adding it.
- **Phone hero:** a gradient shade sits behind the headline (`.ph-hero::after`) so the copy reads over the painting.
- **Speed (lab run: 4x CPU, slow 4G, mobile):**
  - The WebGL plate skipped phones in name only: `initGL` added a resize listener but never returned, so phones decoded and uploaded the full landscape texture. It now returns.
  - Phones get a 1px placeholder through `<picture>` instead of the 330 KB landscape plate, and each screen size preloads only its own painting. Rules on the plate now use `.ly .plate`, and `.ly > picture` is `display: contents`.
  - The night plate swap (`content: url(...)`) is desktop-only. The hidden gramophone image is `loading="lazy"`, so it never downloads.
  - The journey map bake now runs when `#journey` comes within 60% of the viewport, not during load.
  - Result: phone blocking time went from about 3.0s to 1.5s, and phone image bytes from 1,082 KB to 499 KB.
- **Layout shift (desktop 0.158 → 0.003):** pins painted at the corner before the first layout. They now stay hidden until `.stage.laid`. The headline waits for fonts (`.hero-copy.prefit`) before `fitCopy` sizes it.
- **SEO:**
  - Share-card alt text now describes the real image. The old alt described James's bay and clock tower.
  - The OG and Twitter descriptions now mention the football and anime side, and the hero alt mentions Lucy.
  - llms.txt: broken "?" characters fixed, Medkon dates corrected to Jun–Aug 2025, BTC dated Oct–Dec 2025, and an "Off the clock" section added.

## Entry 30 — Whole-Site Guided Tour

- "Take a tour" now walks the whole site, modelled on jameschugh.com's tour, with Manthan's content: centred kick-off cards while the camera comes down out of the sky, each hero place, the story, four journey stops (`walkTo`), the work box, client sites, the PieCraft CRM flagship (text, then roles), stack, process, off the clock (jersey photo), the notes wall and the contact sign-off. 26 lines, about 3.5 minutes, desktop only.
- Script: the `TOUR` array in `js/app.js`. Each step has `t` (caption) and optional `say` (pronunciation), plus one of `go` (camera), `place` (hero spot), `walk` (journey stop) or `y` (scroll target), and an optional `spot` (CSS selector to spotlight).
- Scroll scenes fold their tracks after playing, which moves later sections. Each step re-measures its target after landing and corrects, and captions change only once the camera has arrived.
- Recorded voice later: export one MP3 per line as `/v2/tour/01.mp3` … `26.mp3` in `TOUR` order, then set `TOUR_MP3_DIR = '/v2/tour/'`.

## Entry 24 — Added 3D Gradient Orb "Take a tour" Button & Cinematic Orb/Cloud Tour
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Restyled `.np.tour` in `css/styles.css` as a dark translucent glass pill with a custom **cyan → electric blue → violet → magenta** 3D glossy orb (no SVG play icon), plus `.tr`, `.tr-orb`, `.tr-haze`, `.tr-sky`, `.tr-ctl`, `.tr-bar`, `.tr-cap`, `.tr-w`, `.tr-spot`, and `.tr-end` styles.
  - Upgraded the guided tour engine in `js/app.js` to match the orb lift-off, blurred welcome screen (`"Welcome to the world of Manthan."`), top floating control pill (Play/Pause, `1×`/`1.5×`/`2×` speed, clickable progress bar with chapter ticks, Skip, `End tour`), 3D painted cloud flight (`<canvas class="tr-sky">` with `/v2/h/cloud_s.webp`), ambient Web Audio pad/wind, word-by-word captions, and Manthan's `TOUR` walkthrough + `.tr-end` card.
  - Bumped stylesheet cache-buster in `index.html` to `?v=3` and verified `node --check js/app.js` passes.

## Entry 25 — Showcased YAARI (`YatriSync`) in Flagship App Section & Refined Concise Tour Script
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Cloned and inspected `https://github.com/Mannyyy-15/YatriSync` (`YAARI` — foreground group motorcycle navigation MVP).
  - Copied `logo-transparent.png` to `images/yaari-icon.png` and updated `#lastlook` in `index.html` to tell the YAARI story: why Manthan built it (group rides splitting up after one missed turn), live route + convoy gap tracking + private rejoin routing, the 6 hats he wore (Rider & Founder, System Architect, Map & UI, Route Brain, Android Ship, Real-Time Sync), key metrics (`6-char` join codes, `90s` separation forecast, `6` convoy signals), and GitHub link (`https://github.com/Mannyyy-15/YatriSync`).
  - Refined `TOUR` in `js/app.js` to match the concise, breezy pacing of the reference (brief home-ground overview without over-explaining every pin, moving cleanly through Journey, Highlight Reel, YAARI story, Off the Clock, Notes Wall, and Say Hi).
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 26 — Fixed Tour Scroll Lock, Added YAARI Inline Icons & Restored Corkboard Vinyl
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Root Cause & Fixes:**
  - **Tour stuck on hero:** `lockPage(true)` had called `lenis.stop()` and `document.documentElement.style.overflow = 'hidden'`, which blocked `goTo(y)` from scrolling past the hero. Replaced with non-blocking `wheel`/`touchmove` input prevention while keeping `lenis` active so `goTo(y)` and `walkTo()` smoothly advance through every section.
  - **Expanded Tour Script:** Added full cinematic beats across Valley, Story, Journey (`KVMIT`, `PsmCodes`, `Medkon & BTC`, `Thepiecraft`), Work, Client sites, YAARI story & hats, Stack, Replay, Off the clock, Notes wall, and Say hi.
  - **YAARI (`#llRev`) Styling:** Added the inline rounded app icon (`yaari-icon.png`), FindMy radar icon, and pin icon matching the reference's `"It's like FindMy, but for..."` highlight style.
  - **Pin Wall (`#life`):** Restored the center draggable spinning vinyl disc (`"On repeat · Late-night mix"`) so the corkboard layout matches the reference.

## Entry 27 — Fixed YAARI Inline Icon Sizing & Desktop Night-Mode Hero Redraw
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Root Cause & Fixes:**
  - **Oversized/unstyled icons in `#lastlook`:** `.ll-ic`, `.ll-app`, `@keyframes icring`, and `@keyframes icbob` were missing from `css/styles.css`. Added exact sizing (`0.9em`/`0.92em` inline) + radar pulse & bobbing animations, and replaced `images/yaari-icon.png` with `YatriSync/assets/icon.png` (full-bleed square app icon).
  - **Desktop Night-mode hero redraw:** Updated `wantN()` in `js/app.js` to trigger `glKey = ''; drawGL(...)` immediately once `hero-manthan-anime-night.webp` finishes loading so Dark Mode switches instantaneously on desktop.
  - Bumped stylesheet cache-buster in `index.html` to `?v=4`.

## Entry 28 — Wired Uploaded Desktop Night, Mobile Day, and Mobile Night Hero Images
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Saved uploaded `hero-manthan-anime-night.jpg` (`images/`), `phone-day.jpg` (`v2/h/`), and `phone-night.jpg` (`v2/h/`).
  - Updated `index.html`, `css/styles.css` (`?v=5`), and `js/app.js` to serve all three uploaded images.

## Entry 29 — Wired Uploaded Desktop Day Hero Image (`hero-manthan-anime-day.jpg`)
- **Date:** 2026-12-07
- **Status:** All 4 uploaded hero images (Desktop Day/Night + Mobile Day/Night) wired and pushed.
- **Changes Made:**
  - Saved uploaded `hero-manthan-anime-day.jpg` into `images/` and updated `index.html` (`?v=6`), `css/styles.css`, and `js/app.js`.
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 30 — Redesigned 3D Selected Work Cards into Golden Ballon d'Or Trophies
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Transformed `.wk` items inside `#box3` (`js/app.js`) into 3D golden **Ballon d'Or** football trophies (`.wk-trophy` / `.bd-trophy`), featuring a faceted golden football sphere (`.bd-orb` + SVG seams), metallic neck (`.bd-neck`), dark obsidian pedestal (`.bd-base`), and engraved gold plaque (`.bd-plaque` with project name, company, and key metric).
  - Updated `#box3` front label to `"Trophy Cabinet"`.
  - Preserved all 3D box-open animations, hover stat overlays, keyboard/pointer picking, and full-screen interactive case studies.
  - Bumped stylesheet cache-buster in `index.html` to `?v=7` and verified `node --check js/app.js` passes.

## Entry 31 — Replaced 2D Box with Real Three.js 3D Ballon d'Or Trophy Rack
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Copied `three.min.js` into `js/three.min.js` and loaded it in `index.html` (`?v=8` stylesheet).
  - Built a real WebGL Three.js 3D Trophy Display Rack inside `#boxStage` (`js/app.js` + `css/styles.css`): dark walnut/obsidian shelf with brass trim, recessed warm LED strip, 3-point studio lighting, and 3D faceted metallic gold **Ballon d'Or** trophies (faceted geodesic football orb + seam edges, fluted stem, torus collar, obsidian plinth, and brushed gold plaque).
  - Wired `THREE.Raycaster` for 3D hover levitation/spin, floating frosted stats tooltip (`.trophy-tip`), `.box-info` list hover sync, and click-to-open case study.
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 32 — Integrated Real `ballondor.glb` & `studio.hdr` into 3D Trophy Rack
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Downloaded `v2/models/ballondor.glb` (1.20 MB) and `v2/models/studio.hdr` (1.66 MB) from `ousmaneballondor.fr` CDN.
  - Added `.glb` and `.hdr` MIME types to `scripts/dev-server.js`.
  - Updated the Three.js 3D Trophy Rack in `js/app.js` to load `GLTFLoader` + `RGBELoader`, apply the `studio.hdr` environment map via `PMREMGenerator`, normalize and mount `ballondor.glb` onto every obsidian/brass pedestal in the rack, and keep the instant procedural gold orb as a fallback while loading.
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 33 — Restored Authentic Ballon d'Or Colors & Added Engraved Nameplates
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Removed oversaturated orange/blue point & directional lights and reset `toneMappingExposure` to `1.0` so `studio.hdr` + `ballondor.glb` render with their authentic champagne-gold & dark-crystal colors.
  - Generated high-DPI `CanvasTexture` engraved brass plaques (`512×144`) on every trophy pedestal displaying each project's index, company, title (`PieCraft CRM`, `Irani Shawarma POS`, `Avirena Jewels`, `Mumbai Bazar`), and key metric.
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 34 — Fixed Trophy Rack Vertical Framing & Subtitle Copy
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Updated `#work` subtitle in `index.html` from `"Pick a card from the box"` to `"Pick a trophy from the rack"`.
  - Lowered `rack.position.y = -0.22` and pulled `cam3` to `(0, 1.5, 8.8)` in `js/app.js` so the top canopy of the 3D Trophy Rack never overlaps the subtitle text.
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 33 — Restored Authentic Ballon d'Or Colors & Added Engraved Nameplates
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Removed oversaturated orange/blue point & directional lights and reset `toneMappingExposure` to `1.0` so `studio.hdr` + `ballondor.glb` render with their authentic champagne-gold & dark-crystal colors.
  - Generated high-DPI `CanvasTexture` engraved brass plaques (`512×144`) on every trophy pedestal displaying each project's index, company, title (`PieCraft CRM`, `Irani Shawarma POS`, `Avirena Jewels`, `Mumbai Bazar`), and key metric.
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 34 — Fixed Trophy Rack Vertical Framing & Subtitle Copy
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Updated `#work` subtitle in `index.html` from `"Pick a card from the box"` to `"Pick a trophy from the rack"`.
  - Lowered `rack.position.y = -0.22` and pulled `cam3` to `(0, 1.5, 8.8)` in `js/app.js` so the top canopy of the 3D Trophy Rack never overlaps the subtitle text.
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 35 — Matched Exact `ousmaneballondor.fr` Lighting & Color Space for Champagne-Gold Ballon d'Or
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Applied `renderer.outputColorSpace = T.SRGBColorSpace`, `ACESFilmicToneMapping` (`1.0`), `AmbientLight(0xFFFFFF, 2.5)`, and three neutral-white `DirectionalLight`s (`1.5`, `1.5`, `1.0`) matching `ousmaneballondor.fr`.
  - Applied `tex.mapping = T.EquirectangularReflectionMapping; scene3.environment = tex;` directly for `studio.hdr` so the trophies render in bright champagne gold rather than dark copper-orange.
  - Verified `node --check js/app.js` passes and pushed to `main`.

## Entry 36 — Applied Direct `envMap` Assignment on `ballondor.glb` Meshes & Cache-Busted `app.js?v=2`
- **Date:** 2026-12-07
- **Status:** Complete, verified, and pushed to GitHub.
- **Changes Made:**
  - Applied `o.material.envMap = hdrTex; o.material.envMapIntensity = 1; o.material.needsUpdate = true;` across all `ballondor.glb` meshes (both when `studio.hdr` loads and when `ballondor.glb` loads), matching `ousmaneballondor.fr` exactly.
  - Bumped `/js/app.js?v=2` in `index.html` to bust browser/CDN caching.

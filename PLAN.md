# Reverse-Engineering Plan: jameschugh.com

## Goal
Reconstruct and organize the downloaded `https://www.jameschugh.com/` snapshot into a clean, maintainable, locally runnable web project, preserving all visual, interactive, and asset fidelity.

## Phases
1. **Reconnaissance & Audit**
   - Inspect `index.html` vs `index_1.html` to determine which is the canonical/complete snapshot.
   - Audit all local assets (`images/`, `fonts/`, `js/`) and external `https://` references.
   - Check for UTF-8 encoding issues (e.g. `â€™`) and missing resources.

2. **Code Extraction & Organization**
   - Extract inline `<style>` blocks from `index.html` into `css/styles.css`.
   - Extract inline `<script>` blocks from `index.html` into `js/app.js` (keeping `js/lenis.min.js` and `js/script.js` intact).
   - Clean up `index.html` to reference the extracted CSS/JS files cleanly.
   - Fix any UTF-8 encoding artifacts.

3. **Project Setup**
   - Add `package.json` with a local dev server script (`npm start` / `npm run dev`).
   - Add `.gitignore` for `node_modules` and OS/editor files.

4. **Verification**
   - Serve the site locally and verify all assets, scripts, and styles load without 404s or console errors.
   - Update `HANDOFF.md` after each major milestone.

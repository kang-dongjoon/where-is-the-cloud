# Codex handoff — Where Is the Cloud?

## Project summary

Create and publish a Vite React web prototype titled **Where Is the Cloud?**.

The work investigates the gap between the light, immaterial feeling of cloud interfaces and the physical conditions that support digital data. The front screen should look like a clean corporate cloud-service landing page. When the user drags it, the apparently flat page rotates in 3D and reveals many stacked sheets behind it. These sheets represent material and infrastructural layers: directory, log, metadata, cache, backup, cookie, routing, packet, CDN, authentication, queue, database, mirror, server, disk, rack, etc.

The core idea is:

> A web page seems flat and weightless, but it is made from many hidden layers of data, storage, routing, energy, machines, and traces.

## Current implementation

The project is a Vite + React + Tailwind prototype.

Important files:

```txt
src/App.jsx              main prototype
src/main.jsx             React entry
src/index.css            Tailwind entry + base CSS
vite.config.js           Vite config, base: "./"
tailwind.config.js       Tailwind config, custom grid cols/rows
.github/workflows/deploy.yml  GitHub Pages deploy workflow
```

## Current interaction behavior

1. The surface page is fixed in x/y position and acts as the main handle.
2. Dragging the front surface rotates the whole stack.
3. Inner sheets can be dragged individually.
4. Individual sheet dragging only changes x/y offset, not z-depth.
5. Reset returns the rotation and every sheet offset to the aligned state.

## Design direction

Keep this direction:

- first page: corporate, clean, SaaS/cloud-service tone
- hidden layers: archival, technical, slightly raw, but not too colorful
- color palette: white, black, light gray, mint, lime, small orange accents
- avoid the earlier red/blue primary-color combination
- avoid closed cube geometry
- do not make a box with side walls
- it should feel like many thin full-screen web pages stacked with empty space between them

## Things to improve next

1. Improve responsiveness on small screens.
2. Add clearer cursor/hover states for draggable inner sheets.
3. Add a small instruction that says: “Drag front page to rotate. Drag inner sheets to offset.”
4. Consider adding keyboard reset: `R` key.
5. Consider adding a permalink or export state later, but not needed for first deploy.
6. Replace placeholder technical content with researched project terms later.
7. Test on Chrome and Safari.

## Local commands

```bash
npm install
npm run dev
npm run build
```

## GitHub commit/push request

Please create a Git repository, commit all files, push to GitHub, and enable GitHub Pages deployment through GitHub Actions.

Suggested commands:

```bash
git init
git add .
git commit -m "Initial Where Is the Cloud prototype"
git branch -M main
git remote add origin <REPLACE_WITH_GITHUB_REPO_URL>
git push -u origin main
```

After pushing, set GitHub Pages source to **GitHub Actions** in repository settings.

## Acceptance check

The deployed site is working when:

- the first page fills most of the screen and reads as a normal cloud-service website;
- dragging the first page rotates the whole stack;
- multiple sheets are visible behind the surface during rotation;
- dragging an inner sheet shifts only that sheet horizontally/vertically;
- the reset button aligns everything again.


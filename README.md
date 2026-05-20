# Where Is the Cloud?

Interactive web prototype for the project **Where Is the Cloud?**

At first, the page appears as a clean corporate cloud-service interface. When the user drags the surface, the flat web page rotates and reveals that it is made of stacked sheets: logs, metadata, cache, routing, CDN, server, disk, cooling, power, and other material layers.

## Interaction

- Drag the front surface: rotate the whole layered web object.
- Drag inner sheets: move only that sheet on the x/y plane. The z-depth stays fixed.
- Reset: return rotation and all sheet offsets to the initial aligned state.

## Local setup

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This project includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

After pushing to GitHub:

1. Open the repository on GitHub.
2. Go to Settings → Pages.
3. Set Source to GitHub Actions.
4. Push to the `main` branch.
5. The action will build the Vite app and deploy the `dist` folder.

## Main file

The prototype is implemented in:

```txt
src/App.jsx
```

Most visual and interaction parameters are at the top of that file:

```js
const SHEET_COUNT = 16;
const SHEET_GAP = 42;
const MAX_SHEET_OFFSET = 90;
```


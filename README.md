# Worker Rights Zine

A single-page, zine-style site that educates workers about employment rights: FMLA, Pennsylvania civic duty protections, the NLRA, and whistleblower laws. Built with **Vite**, **Tailwind CSS**, and **vanilla JavaScript**.

## Features

- Punk-zine aesthetic: bold type, newsprint background, offset shadows, taped navigation
- Four rights sections with accordion quick facts
- Interactive checklist with progress bar (`localStorage`)
- Six-question quiz with score and explanations
- Responsive asymmetric layout; accessible skip link, focus states, reduced-motion support

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Print version (one page, no quiz/checklist)

All **four laws on one letter-size sheet** — zine colors, 2×2 grid, short bullets.

- Open **`/print.html`** → **Print / Save PDF**
- Paper: **Letter**, portrait. Enable **Background graphics** for accent colors.

## Build & preview

```bash
npm run build
npm run preview
```

Static output is in `dist/` — deploy to Netlify, Vercel, GitHub Pages, or any static host.

## Project structure

```
index.html          # Page markup and copy
src/
  main.js           # App bootstrap
  styles/main.css   # Tailwind + zine utilities
  js/
    nav.js          # Sticky nav + scroll spy
    accordion.js    # Quick-facts toggles
    checklist.js    # Checklist + persistence
    quiz.js         # Quiz scoring
public/noise.svg    # Grain texture tile
```

## Disclaimer

This project is for worker education only. It is not legal advice.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (Vite, localhost:5173)
npm run build     # Production build to dist/
npm run preview   # Preview production build locally
```

## Architecture

Personal portfolio SPA for Jan Dexter N. Diaz, built with React + Vite + Tailwind CSS.

**Navigation:** Not React Router-based despite the import — navigation is anchor-based smooth scrolling. `src/utils/scrollToSection.js` scrolls to section `id`s (`#home`, `#about`, `#education`, `#experience`, `#projects`, `#skills`) with a 110px header offset. The `Header` uses Intersection Observer to track which section is currently in view.

**Layout:** `App.jsx` renders all sections sequentially as a single long page. Each section component (`Hero`, `About`, `Projects`, `Education`, `Experience`, `Skills`) is self-contained with its own data and styling.

**Styling:** Tailwind CSS with a custom color palette defined in `tailwind.config.js`:
- `primary-blue` (#5883EF), `dark-blue` (#221F8C), `primary-yellow` (#F7CC47)
- `text-dark` (#161F39), `bg-cream` (#FFFCDF)
- Fonts: Poppins (body) and Montserrat (headings) via Google Fonts CDN

**Icons:** Font Awesome 6.5.1 loaded via CDN in `index.html`, not npm.

**Images:** Stored in `public/img/`, referenced as `/img/filename.ext` at runtime.

**Deployment:** GitHub Actions (`.github/workflows/node.js.yml`) builds and deploys to GitHub Pages on push to `main`. `vercel.json` rewrites all routes to `index.html` for Vercel SPA support.

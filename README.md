# Jan Dexter Diaz — Portfolio

Personal portfolio SPA for Jan Dexter N. Diaz. Built with React, Vite, and Tailwind CSS. Deployed on GitHub Pages with a Vercel fallback for SPA routing.

## Commands

```bash
npm run dev       # Start dev server (Vite, localhost:5173)
npm run build     # Production build to dist/
npm run preview   # Preview production build locally
```

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx          # Fixed nav with active section tracking + contact modal trigger
│   ├── ContactModal.jsx    # Web3Forms-powered inquiry modal with draft caching
│   ├── Hero.jsx            # Landing section with stats and social links
│   ├── About.jsx           # Instagram-style photo slideshow + bio
│   ├── Experience.jsx
│   ├── Insights.jsx        # Speaking engagements
│   ├── Projects.jsx        # Filterable project grid
│   ├── Skills.jsx
│   ├── Education.jsx
│   └── ScrollToTopButton.jsx
├── utils/
│   └── scrollToSection.js  # Anchor-based smooth scroll with 110px header offset
├── App.jsx
├── main.jsx
└── index.css
public/
└── img/
    ├── slideshow/          # About section photos
    └── project images/     # Project cover images
```

## Architecture

Single-page app — all sections render sequentially in `App.jsx`. Navigation uses anchor-based smooth scrolling (not React Router). The `Header` uses Intersection Observer to highlight the active section.

**Color palette** (defined in `tailwind.config.js`):

- `primary-blue` #5883EF — `dark-blue` #221F8C — `primary-yellow` #F7CC47
- `text-dark` #161F39 — `bg-cream` #FFFCDF

**Fonts:** Poppins (headings) + Montserrat (body) via Google Fonts CDN

**Icons:** Font Awesome 6.5.1 via CDN in `index.html`

## Contact Form

The "Let's Connect" button opens a modal backed by [Web3Forms](https://web3forms.com). Submissions are sent directly to email without redirecting the user. Features:

- Inline success/error feedback
- Draft auto-saved to `localStorage`, restored on next open
- Honeypot spam protection

## Deployment

**GitHub Pages** — GitHub Actions (`.github/workflows/node.js.yml`) builds and deploys on push to `main`.

**Vercel** — `vercel.json` rewrites all routes to `index.html` for SPA support.

## License

© 2025 Jan Dexter N. Diaz. All rights reserved.
